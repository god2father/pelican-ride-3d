(()=>{var _s={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},xs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Wf=0,Th=1,jf=2;var Wu=1,gc=2,yi=3,ri=0,Sn=1,Ne=2,Hi=0,zs=1,wh=2,Ah=3,Eh=4,Xf=5,us=100,Yf=101,qf=102,Zf=103,Kf=104,Jf=200,$f=201,Qf=202,td=203,nl=204,il=205,ed=206,nd=207,id=208,sd=209,rd=210,od=211,ad=212,ld=213,cd=214,sl=0,rl=1,ol=2,Ws=3,al=4,ll=5,cl=6,hl=7,_c=0,hd=1,ud=2,Wi=0,fd=1,dd=2,pd=3,md=4,gd=5,_d=6,xd=7,Rh="attached",yd="detached",ju=300,js=301,Xs=302,ul=303,fl=304,aa=306,bi=1e3,vi=1001,Cr=1002,hn=1003,xc=1004;var Fs=1005;var Mn=1006,wr=1007;var si=1008;var Kn=1009,Xu=1010,Yu=1011,Ir=1012,yc=1013,ps=1014,qn=1015,ys=1016,vc=1017,Mc=1018,Ys=1020,qu=35902,Zu=1021,Ku=1022,On=1023,Ju=1024,$u=1025,Gs=1026,qs=1027,Sc=1028,bc=1029,Qu=1030,Tc=1031;var wc=1033,Ao=33776,Eo=33777,Ro=33778,Co=33779,dl=35840,pl=35841,ml=35842,gl=35843,_l=36196,xl=37492,yl=37496,vl=37808,Ml=37809,Sl=37810,bl=37811,Tl=37812,wl=37813,Al=37814,El=37815,Rl=37816,Cl=37817,Il=37818,Pl=37819,Ll=37820,Dl=37821,Io=36492,Ul=36494,Nl=36495,tf=36283,kl=36284,Ol=36285,Fl=36286;var Zs=2300,Ks=2301,Ma=2302,Ch=2400,Ih=2401,Ph=2402,vd=2500;var ef=0,la=1,zr=2,Md=3200,Sd=3201;var Ac=0,bd=1,Gi="",Ge="srgb",un="srgb-linear",ca="linear",Ee="srgb";var bs=7680;var Lh=519,Td=512,wd=513,Ad=514,nf=515,Ed=516,Rd=517,Cd=518,Id=519,Bl=35044;var Dh="300 es",Mi=2e3,Po=2001,Ti=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Uh=1234567,Ar=Math.PI/180,Js=180/Math.PI;function Zn(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]+"-"+ln[t&255]+ln[t>>8&255]+"-"+ln[t>>16&15|64]+ln[t>>24&255]+"-"+ln[e&63|128]+ln[e>>8&255]+"-"+ln[e>>16&255]+ln[e>>24&255]+ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function qe(i,t,e){return Math.max(t,Math.min(e,i))}function Ec(i,t){return(i%t+t)%t}function Pd(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Ld(i,t,e){return i!==t?(e-i)/(t-i):0}function Er(i,t,e){return(1-e)*i+e*t}function Dd(i,t,e,n){return Er(i,t,1-Math.exp(-e*n))}function Ud(i,t=1){return t-Math.abs(Ec(i,t*2)-t)}function Nd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function kd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Od(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Fd(i,t){return i+Math.random()*(t-i)}function Bd(i){return i*(.5-Math.random())}function zd(i){i!==void 0&&(Uh=i);let t=Uh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Gd(i){return i*Ar}function Vd(i){return i*Js}function Hd(i){return(i&i-1)===0&&i!==0}function Wd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function jd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Xd(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Yn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function we(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ve={DEG2RAD:Ar,RAD2DEG:Js,generateUUID:Zn,clamp:qe,euclideanModulo:Ec,mapLinear:Pd,inverseLerp:Ld,lerp:Er,damp:Dd,pingpong:Ud,smoothstep:Nd,smootherstep:kd,randInt:Od,randFloat:Fd,randFloatSpread:Bd,seededRandom:zd,degToRad:Gd,radToDeg:Vd,isPowerOfTwo:Hd,ceilPowerOfTwo:Wd,floorPowerOfTwo:jd,setQuaternionFromProperEuler:Xd,normalize:we,denormalize:Yn},Ft=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},se=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=s[0],m=s[3],p=s[6],S=s[1],T=s[4],v=s[7],B=s[2],P=s[5],L=s[8];return r[0]=o*x+a*S+l*B,r[3]=o*m+a*T+l*P,r[6]=o*p+a*v+l*L,r[1]=c*x+h*S+u*B,r[4]=c*m+h*T+u*P,r[7]=c*p+h*v+u*L,r[2]=f*x+d*S+g*B,r[5]=f*m+d*T+g*P,r[8]=f*p+d*v+g*L,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Sa.makeScale(t,e)),this}rotate(t){return this.premultiply(Sa.makeRotation(-t)),this}translate(t,e){return this.premultiply(Sa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Sa=new se;function sf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Pr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Yd(){let i=Pr("canvas");return i.style.display="block",i}var Nh={};function br(i){i in Nh||(Nh[i]=!0,console.warn(i))}function qd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Zd(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Kd(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var pe={enabled:!0,workingColorSpace:un,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ee&&(i.r=Si(i.r),i.g=Si(i.g),i.b=Si(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ee&&(i.r=Vs(i.r),i.g=Vs(i.g),i.b=Vs(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Gi?ca:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Si(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Vs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var kh=[.64,.33,.3,.6,.15,.06],Oh=[.2126,.7152,.0722],Fh=[.3127,.329],Bh=new se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zh=new se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);pe.define({[un]:{primaries:kh,whitePoint:Fh,transfer:ca,toXYZ:Bh,fromXYZ:zh,luminanceCoefficients:Oh,workingColorSpaceConfig:{unpackColorSpace:Ge},outputColorSpaceConfig:{drawingBufferColorSpace:Ge}},[Ge]:{primaries:kh,whitePoint:Fh,transfer:Ee,toXYZ:Bh,fromXYZ:zh,luminanceCoefficients:Oh,outputColorSpaceConfig:{drawingBufferColorSpace:Ge}}});var Ts,zl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ts===void 0&&(Ts=Pr("canvas")),Ts.width=t.width,Ts.height=t.height;let n=Ts.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ts}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Pr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Si(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Si(e[n]/255)*255):e[n]=Si(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Jd=0,Lo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=Zn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ba(s[o].image)):r.push(ba(s[o]))}else r=ba(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ba(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?zl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var $d=0,en=class i extends Ti{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=vi,s=vi,r=Mn,o=si,a=On,l=Kn,c=i.DEFAULT_ANISOTROPY,h=Gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=Zn(),this.name="",this.source=new Lo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ft(0,0),this.repeat=new Ft(1,1),this.center=new Ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ju)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case bi:t.x=t.x-Math.floor(t.x);break;case vi:t.x=t.x<0?0:1;break;case Cr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case bi:t.y=t.y-Math.floor(t.y);break;case vi:t.y=t.y<0?0:1;break;case Cr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=ju;en.DEFAULT_ANISOTROPY=1;var ve=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,v=(d+1)/2,B=(p+1)/2,P=(h+f)/4,L=(u+x)/4,k=(g+m)/4;return T>v&&T>B?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=P/n,r=L/n):v>B?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=P/s,r=k/s):B<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(B),n=L/r,s=k/r),this.set(n,s,r,e),this}let S=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(u-x)/S,this.z=(f-h)/S,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Gl=class extends Ti{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new en(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Lo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jn=class extends Gl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Do=class extends en{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Vl=class extends en{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var be=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==f||c!==d||h!==g){let m=1-a,p=l*f+c*d+h*g+u*x,S=p>=0?1:-1,T=1-p*p;if(T>Number.EPSILON){let B=Math.sqrt(T),P=Math.atan2(B,p*S);m=Math.sin(m*P)/B,a=Math.sin(a*P)/B}let v=a*S;if(l=l*m+f*v,c=c*m+d*v,h=h*m+g*v,u=u*m+x*v,m===1-a){let B=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=B,c*=B,h*=B,u*=B}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-a*d,t[e+2]=c*g+h*d+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Gh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Gh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ta.copy(this).projectOnVector(t),this.sub(Ta)}reflect(t){return this.sub(Ta.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ta=new F,Gh=new be,Fn=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Wn):Wn.fromBufferAttribute(r,o),Wn.applyMatrix4(t.matrixWorld),this.expandByPoint(Wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Jr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Jr.copy(n.boundingBox)),Jr.applyMatrix4(t.matrixWorld),this.union(Jr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Wn),Wn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(mr),$r.subVectors(this.max,mr),ws.subVectors(t.a,mr),As.subVectors(t.b,mr),Es.subVectors(t.c,mr),Ni.subVectors(As,ws),ki.subVectors(Es,As),ss.subVectors(ws,Es);let e=[0,-Ni.z,Ni.y,0,-ki.z,ki.y,0,-ss.z,ss.y,Ni.z,0,-Ni.x,ki.z,0,-ki.x,ss.z,0,-ss.x,-Ni.y,Ni.x,0,-ki.y,ki.x,0,-ss.y,ss.x,0];return!wa(e,ws,As,Es,$r)||(e=[1,0,0,0,1,0,0,0,1],!wa(e,ws,As,Es,$r))?!1:(Qr.crossVectors(Ni,ki),e=[Qr.x,Qr.y,Qr.z],wa(e,ws,As,Es,$r))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(di),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},di=[new F,new F,new F,new F,new F,new F,new F,new F],Wn=new F,Jr=new Fn,ws=new F,As=new F,Es=new F,Ni=new F,ki=new F,ss=new F,mr=new F,$r=new F,Qr=new F,rs=new F;function wa(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){rs.fromArray(i,r);let a=s.x*Math.abs(rs.x)+s.y*Math.abs(rs.y)+s.z*Math.abs(rs.z),l=t.dot(rs),c=e.dot(rs),h=n.dot(rs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Qd=new Fn,gr=new F,Aa=new F,In=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Qd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;gr.subVectors(t,this.center);let e=gr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(gr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Aa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(gr.copy(t.center).add(Aa)),this.expandByPoint(gr.copy(t.center).sub(Aa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},pi=new F,Ea=new F,to=new F,Oi=new F,Ra=new F,eo=new F,Ca=new F,ji=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(pi.copy(this.origin).addScaledVector(this.direction,e),pi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ea.copy(t).add(e).multiplyScalar(.5),to.copy(e).sub(t).normalize(),Oi.copy(this.origin).sub(Ea);let r=t.distanceTo(e)*.5,o=-this.direction.dot(to),a=Oi.dot(this.direction),l=-Oi.dot(to),c=Oi.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ea).addScaledVector(to,f),d}intersectSphere(t,e){pi.subVectors(t.center,this.origin);let n=pi.dot(this.direction),s=pi.dot(pi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,pi)!==null}intersectTriangle(t,e,n,s,r){Ra.subVectors(e,t),eo.subVectors(n,t),Ca.crossVectors(Ra,eo);let o=this.direction.dot(Ca),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Oi.subVectors(this.origin,t);let l=a*this.direction.dot(eo.crossVectors(Oi,eo));if(l<0)return null;let c=a*this.direction.dot(Ra.cross(Oi));if(c<0||l+c>o)return null;let h=-a*Oi.dot(Ca);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ne=class i{constructor(t,e,n,s,r,o,a,l,c,h,u,f,d,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,f,d,g,x,m)}set(t,e,n,s,r,o,a,l,c,h,u,f,d,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Rs.setFromMatrixColumn(t,0).length(),r=1/Rs.setFromMatrixColumn(t,1).length(),o=1/Rs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,g=c*h,x=c*u;e[0]=f+x*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,g=c*h,x=c*u;e[0]=f-x*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*l,d=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(tp,t,ep)}lookAt(t,e,n){let s=this.elements;return En.subVectors(t,e),En.lengthSq()===0&&(En.z=1),En.normalize(),Fi.crossVectors(n,En),Fi.lengthSq()===0&&(Math.abs(n.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),Fi.crossVectors(n,En)),Fi.normalize(),no.crossVectors(En,Fi),s[0]=Fi.x,s[4]=no.x,s[8]=En.x,s[1]=Fi.y,s[5]=no.y,s[9]=En.y,s[2]=Fi.z,s[6]=no.z,s[10]=En.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],S=n[3],T=n[7],v=n[11],B=n[15],P=s[0],L=s[4],k=s[8],_=s[12],y=s[1],E=s[5],D=s[9],O=s[13],H=s[2],Y=s[6],Z=s[10],ut=s[14],nt=s[3],yt=s[7],bt=s[11],It=s[15];return r[0]=o*P+a*y+l*H+c*nt,r[4]=o*L+a*E+l*Y+c*yt,r[8]=o*k+a*D+l*Z+c*bt,r[12]=o*_+a*O+l*ut+c*It,r[1]=h*P+u*y+f*H+d*nt,r[5]=h*L+u*E+f*Y+d*yt,r[9]=h*k+u*D+f*Z+d*bt,r[13]=h*_+u*O+f*ut+d*It,r[2]=g*P+x*y+m*H+p*nt,r[6]=g*L+x*E+m*Y+p*yt,r[10]=g*k+x*D+m*Z+p*bt,r[14]=g*_+x*O+m*ut+p*It,r[3]=S*P+T*y+v*H+B*nt,r[7]=S*L+T*E+v*Y+B*yt,r[11]=S*k+T*D+v*Z+B*bt,r[15]=S*_+T*O+v*ut+B*It,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*d-n*l*d)+x*(+e*l*d-e*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+m*(+e*c*u-e*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+p*(-s*a*h-e*l*u+e*a*f+s*o*u-n*o*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],S=u*m*c-x*f*c+x*l*d-a*m*d-u*l*p+a*f*p,T=g*f*c-h*m*c-g*l*d+o*m*d+h*l*p-o*f*p,v=h*x*c-g*u*c+g*a*d-o*x*d-h*a*p+o*u*p,B=g*u*l-h*x*l-g*a*f+o*x*f+h*a*m-o*u*m,P=e*S+n*T+s*v+r*B;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/P;return t[0]=S*L,t[1]=(x*f*r-u*m*r-x*s*d+n*m*d+u*s*p-n*f*p)*L,t[2]=(a*m*r-x*l*r+x*s*c-n*m*c-a*s*p+n*l*p)*L,t[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*d-n*l*d)*L,t[4]=T*L,t[5]=(h*m*r-g*f*r+g*s*d-e*m*d-h*s*p+e*f*p)*L,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*L,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*d+e*l*d)*L,t[8]=v*L,t[9]=(g*u*r-h*x*r-g*n*d+e*x*d+h*n*p-e*u*p)*L,t[10]=(o*x*r-g*a*r+g*n*c-e*x*c-o*n*p+e*a*p)*L,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*d-e*a*d)*L,t[12]=B*L,t[13]=(h*x*s-g*u*s+g*n*f-e*x*f-h*n*m+e*u*m)*L,t[14]=(g*a*s-o*x*s-g*n*l+e*x*l+o*n*m-e*a*m)*L,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*f+e*a*f)*L,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,g=r*u,x=o*h,m=o*u,p=a*u,S=l*c,T=l*h,v=l*u,B=n.x,P=n.y,L=n.z;return s[0]=(1-(x+p))*B,s[1]=(d+v)*B,s[2]=(g-T)*B,s[3]=0,s[4]=(d-v)*P,s[5]=(1-(f+p))*P,s[6]=(m+S)*P,s[7]=0,s[8]=(g+T)*L,s[9]=(m-S)*L,s[10]=(1-(f+x))*L,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Rs.set(s[0],s[1],s[2]).length(),o=Rs.set(s[4],s[5],s[6]).length(),a=Rs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],jn.copy(this);let c=1/r,h=1/o,u=1/a;return jn.elements[0]*=c,jn.elements[1]*=c,jn.elements[2]*=c,jn.elements[4]*=h,jn.elements[5]*=h,jn.elements[6]*=h,jn.elements[8]*=u,jn.elements[9]*=u,jn.elements[10]*=u,e.setFromRotationMatrix(jn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Mi){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),d,g;if(a===Mi)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Po)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Mi){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(o-r),f=(e+t)*c,d=(n+s)*h,g,x;if(a===Mi)g=(o+r)*u,x=-2*u;else if(a===Po)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Rs=new F,jn=new ne,tp=new F(0,0,0),ep=new F(1,1,1),Fi=new F,no=new F,En=new F,Vh=new ne,Hh=new be,$n=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(qe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Vh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Vh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Hh.setFromEuler(this),this.setFromQuaternion(Hh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$n.DEFAULT_ORDER="XYZ";var Uo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},np=0,Wh=new F,Cs=new be,mi=new ne,io=new F,_r=new F,ip=new F,sp=new be,jh=new F(1,0,0),Xh=new F(0,1,0),Yh=new F(0,0,1),qh={type:"added"},rp={type:"removed"},Is={type:"childadded",child:null},Ia={type:"childremoved",child:null},me=class i extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=Zn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new $n,n=new be,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ne},normalMatrix:{value:new se}}),this.matrix=new ne,this.matrixWorld=new ne,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Uo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Cs.setFromAxisAngle(t,e),this.quaternion.multiply(Cs),this}rotateOnWorldAxis(t,e){return Cs.setFromAxisAngle(t,e),this.quaternion.premultiply(Cs),this}rotateX(t){return this.rotateOnAxis(jh,t)}rotateY(t){return this.rotateOnAxis(Xh,t)}rotateZ(t){return this.rotateOnAxis(Yh,t)}translateOnAxis(t,e){return Wh.copy(t).applyQuaternion(this.quaternion),this.position.add(Wh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(jh,t)}translateY(t){return this.translateOnAxis(Xh,t)}translateZ(t){return this.translateOnAxis(Yh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?io.copy(t):io.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),_r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(_r,io,this.up):mi.lookAt(io,_r,this.up),this.quaternion.setFromRotationMatrix(mi),s&&(mi.extractRotation(s.matrixWorld),Cs.setFromRotationMatrix(mi),this.quaternion.premultiply(Cs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(qh),Is.child=t,this.dispatchEvent(Is),Is.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(rp),Ia.child=t,this.dispatchEvent(Ia),Ia.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),mi.multiply(t.parent.matrixWorld)),t.applyMatrix4(mi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(qh),Is.child=t,this.dispatchEvent(Is),Is.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,t,ip),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,sp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};me.DEFAULT_UP=new F(0,1,0);me.DEFAULT_MATRIX_AUTO_UPDATE=!0;me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xn=new F,gi=new F,Pa=new F,_i=new F,Ps=new F,Ls=new F,Zh=new F,La=new F,Da=new F,Ua=new F,Na=new ve,ka=new ve,Oa=new ve,fs=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Xn.subVectors(t,e),s.cross(Xn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Xn.subVectors(s,e),gi.subVectors(n,e),Pa.subVectors(t,e);let o=Xn.dot(Xn),a=Xn.dot(gi),l=Xn.dot(Pa),c=gi.dot(gi),h=gi.dot(Pa),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,_i)===null?!1:_i.x>=0&&_i.y>=0&&_i.x+_i.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,_i)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,_i.x),l.addScaledVector(o,_i.y),l.addScaledVector(a,_i.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Na.setScalar(0),ka.setScalar(0),Oa.setScalar(0),Na.fromBufferAttribute(t,e),ka.fromBufferAttribute(t,n),Oa.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Na,r.x),o.addScaledVector(ka,r.y),o.addScaledVector(Oa,r.z),o}static isFrontFacing(t,e,n,s){return Xn.subVectors(n,e),gi.subVectors(t,e),Xn.cross(gi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Xn.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),Xn.cross(gi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ps.subVectors(s,n),Ls.subVectors(r,n),La.subVectors(t,n);let l=Ps.dot(La),c=Ls.dot(La);if(l<=0&&c<=0)return e.copy(n);Da.subVectors(t,s);let h=Ps.dot(Da),u=Ls.dot(Da);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Ps,o);Ua.subVectors(t,r);let d=Ps.dot(Ua),g=Ls.dot(Ua);if(g>=0&&d<=g)return e.copy(r);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Ls,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Zh.subVectors(r,s),a=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(Zh,a);let p=1/(m+x+f);return o=x*p,a=f*p,e.copy(n).addScaledVector(Ps,o).addScaledVector(Ls,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},rf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bi={h:0,s:0,l:0},so={h:0,s:0,l:0};function Fa(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var _t=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,pe.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=pe.workingColorSpace){if(t=Ec(t,1),e=qe(e,0,1),n=qe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Fa(o,r,t+1/3),this.g=Fa(o,r,t),this.b=Fa(o,r,t-1/3)}return pe.toWorkingColorSpace(this,s),this}setStyle(t,e=Ge){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ge){let n=rf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Si(t.r),this.g=Si(t.g),this.b=Si(t.b),this}copyLinearToSRGB(t){return this.r=Vs(t.r),this.g=Vs(t.g),this.b=Vs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ge){return pe.fromWorkingColorSpace(cn.copy(this),t),Math.round(qe(cn.r*255,0,255))*65536+Math.round(qe(cn.g*255,0,255))*256+Math.round(qe(cn.b*255,0,255))}getHexString(t=Ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.fromWorkingColorSpace(cn.copy(this),e);let n=cn.r,s=cn.g,r=cn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=pe.workingColorSpace){return pe.fromWorkingColorSpace(cn.copy(this),e),t.r=cn.r,t.g=cn.g,t.b=cn.b,t}getStyle(t=Ge){pe.fromWorkingColorSpace(cn.copy(this),t);let e=cn.r,n=cn.g,s=cn.b;return t!==Ge?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Bi),this.setHSL(Bi.h+t,Bi.s+e,Bi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Bi),t.getHSL(so);let n=Er(Bi.h,so.h,e),s=Er(Bi.s,so.s,e),r=Er(Bi.l,so.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new _t;_t.NAMES=rf;var op=0,bn=class extends Ti{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=Zn(),this.name="",this.blending=zs,this.side=ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nl,this.blendDst=il,this.blendEquation=us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _t(0,0,0),this.blendAlpha=0,this.depthFunc=Ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bs,this.stencilZFail=bs,this.stencilZPass=bs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==zs&&(n.blending=this.blending),this.side!==ri&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==nl&&(n.blendSrc=this.blendSrc),this.blendDst!==il&&(n.blendDst=this.blendDst),this.blendEquation!==us&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ws&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Lh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==bs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==bs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==bs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ce=class extends bn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new _t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=_c,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var je=new F,ro=new Ft,ke=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Bl,this.updateRanges=[],this.gpuType=qn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ro.fromBufferAttribute(this,e),ro.applyMatrix3(t),this.setXY(e,ro.x,ro.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix3(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Yn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=we(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Yn(e,this.array)),e}setX(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Yn(e,this.array)),e}setY(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Yn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Yn(e,this.array)),e}setW(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=we(e,this.array),n=we(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=we(e,this.array),n=we(n,this.array),s=we(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=we(e,this.array),n=we(n,this.array),s=we(s,this.array),r=we(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Bl&&(t.usage=this.usage),t}};var No=class extends ke{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ko=class extends ke{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Kt=class extends ke{constructor(t,e,n){super(new Float32Array(t),e,n)}},ap=0,kn=new ne,Ba=new me,Ds=new F,Rn=new Fn,xr=new Fn,tn=new F,Te=class i extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=Zn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(sf(t)?ko:No)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new se().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return kn.makeRotationFromQuaternion(t),this.applyMatrix4(kn),this}rotateX(t){return kn.makeRotationX(t),this.applyMatrix4(kn),this}rotateY(t){return kn.makeRotationY(t),this.applyMatrix4(kn),this}rotateZ(t){return kn.makeRotationZ(t),this.applyMatrix4(kn),this}translate(t,e,n){return kn.makeTranslation(t,e,n),this.applyMatrix4(kn),this}scale(t,e,n){return kn.makeScale(t,e,n),this.applyMatrix4(kn),this}lookAt(t){return Ba.lookAt(t),Ba.updateMatrix(),this.applyMatrix4(Ba.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ds).negate(),this.translate(Ds.x,Ds.y,Ds.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Kt(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new In);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(Rn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];xr.setFromBufferAttribute(a),this.morphTargetsRelative?(tn.addVectors(Rn.min,xr.min),Rn.expandByPoint(tn),tn.addVectors(Rn.max,xr.max),Rn.expandByPoint(tn)):(Rn.expandByPoint(xr.min),Rn.expandByPoint(xr.max))}Rn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)tn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(tn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)tn.fromBufferAttribute(a,c),l&&(Ds.fromBufferAttribute(t,c),tn.add(Ds)),s=Math.max(s,n.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ke(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let k=0;k<n.count;k++)a[k]=new F,l[k]=new F;let c=new F,h=new F,u=new F,f=new Ft,d=new Ft,g=new Ft,x=new F,m=new F;function p(k,_,y){c.fromBufferAttribute(n,k),h.fromBufferAttribute(n,_),u.fromBufferAttribute(n,y),f.fromBufferAttribute(r,k),d.fromBufferAttribute(r,_),g.fromBufferAttribute(r,y),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let E=1/(d.x*g.y-g.x*d.y);isFinite(E)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(E),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(E),a[k].add(x),a[_].add(x),a[y].add(x),l[k].add(m),l[_].add(m),l[y].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let k=0,_=S.length;k<_;++k){let y=S[k],E=y.start,D=y.count;for(let O=E,H=E+D;O<H;O+=3)p(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let T=new F,v=new F,B=new F,P=new F;function L(k){B.fromBufferAttribute(s,k),P.copy(B);let _=a[k];T.copy(_),T.sub(B.multiplyScalar(B.dot(_))).normalize(),v.crossVectors(P,_);let E=v.dot(l[k])<0?-1:1;o.setXYZW(k,T.x,T.y,T.z,E)}for(let k=0,_=S.length;k<_;++k){let y=S[k],E=y.start,D=y.count;for(let O=E,H=E+D;O<H;O+=3)L(t.getX(O+0)),L(t.getX(O+1)),L(t.getX(O+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ke(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new F,r=new F,o=new F,a=new F,l=new F,c=new F,h=new F,u=new F;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)tn.fromBufferAttribute(t,e),tn.normalize(),t.setXYZ(e,tn.x,tn.y,tn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new ke(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kh=new ne,os=new ji,oo=new In,Jh=new F,ao=new F,lo=new F,co=new F,za=new F,ho=new F,$h=new F,uo=new F,qt=class extends me{constructor(t=new Te,e=new Ce){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ho.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(za.fromBufferAttribute(u,t),o?ho.addScaledVector(za,h):ho.addScaledVector(za.sub(e),h))}e.add(ho)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),oo.copy(n.boundingSphere),oo.applyMatrix4(r),os.copy(t.ray).recast(t.near),!(oo.containsPoint(os.origin)===!1&&(os.intersectSphere(oo,Jh)===null||os.origin.distanceToSquared(Jh)>(t.far-t.near)**2))&&(Kh.copy(r).invert(),os.copy(t.ray).applyMatrix4(Kh),!(n.boundingBox!==null&&os.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,os)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],S=Math.max(m.start,d.start),T=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=S,B=T;v<B;v+=3){let P=a.getX(v),L=a.getX(v+1),k=a.getX(v+2);s=fo(this,p,t,n,c,h,u,P,L,k),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let S=a.getX(m),T=a.getX(m+1),v=a.getX(m+2);s=fo(this,o,t,n,c,h,u,S,T,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],S=Math.max(m.start,d.start),T=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=S,B=T;v<B;v+=3){let P=v,L=v+1,k=v+2;s=fo(this,p,t,n,c,h,u,P,L,k),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let S=m,T=m+1,v=m+2;s=fo(this,o,t,n,c,h,u,S,T,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function lp(i,t,e,n,s,r,o,a){let l;if(t.side===Sn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===ri,a),l===null)return null;uo.copy(a),uo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(uo);return c<e.near||c>e.far?null:{distance:c,point:uo.clone(),object:i}}function fo(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,ao),i.getVertexPosition(l,lo),i.getVertexPosition(c,co);let h=lp(i,t,e,n,ao,lo,co,$h);if(h){let u=new F;fs.getBarycoord($h,ao,lo,co,u),s&&(h.uv=fs.getInterpolatedAttribute(s,a,l,c,u,new Ft)),r&&(h.uv1=fs.getInterpolatedAttribute(r,a,l,c,u,new Ft)),o&&(h.normal=fs.getInterpolatedAttribute(o,a,l,c,u,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new F,materialIndex:0};fs.getNormal(ao,lo,co,f.normal),h.face=f,h.barycoord=u}return h}var Be=class i extends Te{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(u,2));function g(x,m,p,S,T,v,B,P,L,k,_){let y=v/L,E=B/k,D=v/2,O=B/2,H=P/2,Y=L+1,Z=k+1,ut=0,nt=0,yt=new F;for(let bt=0;bt<Z;bt++){let It=bt*E-O;for(let lt=0;lt<Y;lt++){let J=lt*y-D;yt[x]=J*S,yt[m]=It*T,yt[p]=H,c.push(yt.x,yt.y,yt.z),yt[x]=0,yt[m]=0,yt[p]=P>0?1:-1,h.push(yt.x,yt.y,yt.z),u.push(lt/L),u.push(1-bt/k),ut+=1}}for(let bt=0;bt<k;bt++)for(let It=0;It<L;It++){let lt=f+It+Y*bt,J=f+It+Y*(bt+1),A=f+(It+1)+Y*(bt+1),C=f+(It+1)+Y*bt;l.push(lt,J,C),l.push(J,A,C),nt+=6}a.addGroup(d,nt,_),d+=nt,f+=ut}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function $s(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function pn(i){let t={};for(let e=0;e<i.length;e++){let n=$s(i[e]);for(let s in n)t[s]=n[s]}return t}function cp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function of(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}var hp={clone:$s,merge:pn},up=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,nn=class extends bn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=up,this.fragmentShader=fp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=$s(t.uniforms),this.uniformsGroups=cp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Oo=class extends me{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ne,this.projectionMatrix=new ne,this.projectionMatrixInverse=new ne,this.coordinateSystem=Mi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},zi=new F,Qh=new Ft,tu=new Ft,Ze=class extends Oo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Js*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ar*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Js*2*Math.atan(Math.tan(Ar*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(zi.x,zi.y).multiplyScalar(-t/zi.z),zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zi.x,zi.y).multiplyScalar(-t/zi.z)}getViewSize(t,e){return this.getViewBounds(t,Qh,tu),e.subVectors(tu,Qh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ar*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Us=-90,Ns=1,Hl=class extends me{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ze(Us,Ns,t,e);s.layers=this.layers,this.add(s);let r=new Ze(Us,Ns,t,e);r.layers=this.layers,this.add(r);let o=new Ze(Us,Ns,t,e);o.layers=this.layers,this.add(o);let a=new Ze(Us,Ns,t,e);a.layers=this.layers,this.add(a);let l=new Ze(Us,Ns,t,e);l.layers=this.layers,this.add(l);let c=new Ze(Us,Ns,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Mi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Po)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Fo=class extends en{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:js,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Wl=class extends Jn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Fo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Mn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Be(5,5,5),r=new nn({name:"CubemapFromEquirect",uniforms:$s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Sn,blending:Hi});r.uniforms.tEquirect.value=e;let o=new qt(s,r),a=e.minFilter;return e.minFilter===si&&(e.minFilter=Mn),new Hl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Ga=new F,dp=new F,pp=new se,Cn=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ga.subVectors(n,e).cross(dp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ga),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||pp.getNormalMatrix(t),s=this.coplanarPoint(Ga).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},as=new In,po=new F,Lr=class{constructor(t=new Cn,e=new Cn,n=new Cn,s=new Cn,r=new Cn,o=new Cn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Mi){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],x=s[10],m=s[11],p=s[12],S=s[13],T=s[14],v=s[15];if(n[0].setComponents(l-r,f-c,m-d,v-p).normalize(),n[1].setComponents(l+r,f+c,m+d,v+p).normalize(),n[2].setComponents(l+o,f+h,m+g,v+S).normalize(),n[3].setComponents(l-o,f-h,m-g,v-S).normalize(),n[4].setComponents(l-a,f-u,m-x,v-T).normalize(),e===Mi)n[5].setComponents(l+a,f+u,m+x,v+T).normalize();else if(e===Po)n[5].setComponents(a,u,x,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),as.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),as.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(as)}intersectsSprite(t){return as.center.set(0,0,0),as.radius=.7071067811865476,as.applyMatrix4(t.matrixWorld),this.intersectsSphere(as)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(po.x=s.normal.x>0?t.max.x:t.min.x,po.y=s.normal.y>0?t.max.y:t.min.y,po.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(po)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function af(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function mp(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Tn=class i extends Te{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let S=p*f-o;for(let T=0;T<c;T++){let v=T*u-r;g.push(v,-S,0),x.push(0,0,1),m.push(T/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<a;S++){let T=S+c*p,v=S+c*(p+1),B=S+1+c*(p+1),P=S+1+c*p;d.push(T,v,P),d.push(v,B,P)}this.setIndex(d),this.setAttribute("position",new Kt(g,3)),this.setAttribute("normal",new Kt(x,3)),this.setAttribute("uv",new Kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},gp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_p=`#ifdef USE_ALPHAHASH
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
#endif`,xp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sp=`#ifdef USE_AOMAP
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
#endif`,bp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tp=`#ifdef USE_BATCHING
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
#endif`,wp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ap=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ep=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cp=`#ifdef USE_IRIDESCENCE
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
#endif`,Ip=`#ifdef USE_BUMPMAP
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
#endif`,Pp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Up=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Np=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,kp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Op=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Fp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Bp=`#define PI 3.141592653589793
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
} // validated`,zp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Gp=`vec3 transformedNormal = objectNormal;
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
#endif`,Vp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qp=`#ifdef USE_ENVMAP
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
#endif`,Zp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Kp=`#ifdef USE_ENVMAP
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
#endif`,Jp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$p=`#ifdef USE_ENVMAP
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
#endif`,Qp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,em=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,im=`#ifdef USE_GRADIENTMAP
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
}`,sm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,am=`uniform bool receiveShadow;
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
#endif`,lm=`#ifdef USE_ENVMAP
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
#endif`,cm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,um=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dm=`PhysicalMaterial material;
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
#endif`,pm=`struct PhysicalMaterial {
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
}`,mm=`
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
#endif`,gm=`#if defined( RE_IndirectDiffuse )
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
#endif`,_m=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ym=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wm=`#if defined( USE_POINTS_UV )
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
#endif`,Am=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Em=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Im=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pm=`#ifdef USE_MORPHTARGETS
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
#endif`,Lm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Um=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Nm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,km=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Om=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Fm=`#ifdef USE_NORMALMAP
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
#endif`,Bm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ym=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Km=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$m=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tg=`float getShadowMask() {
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
}`,eg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ng=`#ifdef USE_SKINNING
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
#endif`,ig=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sg=`#ifdef USE_SKINNING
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
#endif`,rg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,og=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ag=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cg=`#ifdef USE_TRANSMISSION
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
#endif`,hg=`#ifdef USE_TRANSMISSION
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
#endif`,ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,mg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gg=`uniform sampler2D t2D;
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
}`,_g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mg=`#include <common>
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
}`,Sg=`#if DEPTH_PACKING == 3200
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
}`,bg=`#define DISTANCE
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
}`,Tg=`#define DISTANCE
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
}`,wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ag=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Eg=`uniform float scale;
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
}`,Rg=`uniform vec3 diffuse;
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
}`,Cg=`#include <common>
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
}`,Ig=`uniform vec3 diffuse;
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
}`,Pg=`#define LAMBERT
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
}`,Lg=`#define LAMBERT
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
}`,Dg=`#define MATCAP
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
}`,Ug=`#define MATCAP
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
}`,Ng=`#define NORMAL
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
}`,kg=`#define NORMAL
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
}`,Og=`#define PHONG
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
}`,Fg=`#define PHONG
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
}`,Bg=`#define STANDARD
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
}`,zg=`#define STANDARD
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
}`,Gg=`#define TOON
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
}`,Vg=`#define TOON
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
}`,Hg=`uniform float size;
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
}`,Wg=`uniform vec3 diffuse;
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
}`,jg=`#include <common>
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
}`,Xg=`uniform vec3 color;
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
}`,Yg=`uniform float rotation;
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
}`,qg=`uniform vec3 diffuse;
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
}`,re={alphahash_fragment:gp,alphahash_pars_fragment:_p,alphamap_fragment:xp,alphamap_pars_fragment:yp,alphatest_fragment:vp,alphatest_pars_fragment:Mp,aomap_fragment:Sp,aomap_pars_fragment:bp,batching_pars_vertex:Tp,batching_vertex:wp,begin_vertex:Ap,beginnormal_vertex:Ep,bsdfs:Rp,iridescence_fragment:Cp,bumpmap_pars_fragment:Ip,clipping_planes_fragment:Pp,clipping_planes_pars_fragment:Lp,clipping_planes_pars_vertex:Dp,clipping_planes_vertex:Up,color_fragment:Np,color_pars_fragment:kp,color_pars_vertex:Op,color_vertex:Fp,common:Bp,cube_uv_reflection_fragment:zp,defaultnormal_vertex:Gp,displacementmap_pars_vertex:Vp,displacementmap_vertex:Hp,emissivemap_fragment:Wp,emissivemap_pars_fragment:jp,colorspace_fragment:Xp,colorspace_pars_fragment:Yp,envmap_fragment:qp,envmap_common_pars_fragment:Zp,envmap_pars_fragment:Kp,envmap_pars_vertex:Jp,envmap_physical_pars_fragment:lm,envmap_vertex:$p,fog_vertex:Qp,fog_pars_vertex:tm,fog_fragment:em,fog_pars_fragment:nm,gradientmap_pars_fragment:im,lightmap_pars_fragment:sm,lights_lambert_fragment:rm,lights_lambert_pars_fragment:om,lights_pars_begin:am,lights_toon_fragment:cm,lights_toon_pars_fragment:hm,lights_phong_fragment:um,lights_phong_pars_fragment:fm,lights_physical_fragment:dm,lights_physical_pars_fragment:pm,lights_fragment_begin:mm,lights_fragment_maps:gm,lights_fragment_end:_m,logdepthbuf_fragment:xm,logdepthbuf_pars_fragment:ym,logdepthbuf_pars_vertex:vm,logdepthbuf_vertex:Mm,map_fragment:Sm,map_pars_fragment:bm,map_particle_fragment:Tm,map_particle_pars_fragment:wm,metalnessmap_fragment:Am,metalnessmap_pars_fragment:Em,morphinstance_vertex:Rm,morphcolor_vertex:Cm,morphnormal_vertex:Im,morphtarget_pars_vertex:Pm,morphtarget_vertex:Lm,normal_fragment_begin:Dm,normal_fragment_maps:Um,normal_pars_fragment:Nm,normal_pars_vertex:km,normal_vertex:Om,normalmap_pars_fragment:Fm,clearcoat_normal_fragment_begin:Bm,clearcoat_normal_fragment_maps:zm,clearcoat_pars_fragment:Gm,iridescence_pars_fragment:Vm,opaque_fragment:Hm,packing:Wm,premultiplied_alpha_fragment:jm,project_vertex:Xm,dithering_fragment:Ym,dithering_pars_fragment:qm,roughnessmap_fragment:Zm,roughnessmap_pars_fragment:Km,shadowmap_pars_fragment:Jm,shadowmap_pars_vertex:$m,shadowmap_vertex:Qm,shadowmask_pars_fragment:tg,skinbase_vertex:eg,skinning_pars_vertex:ng,skinning_vertex:ig,skinnormal_vertex:sg,specularmap_fragment:rg,specularmap_pars_fragment:og,tonemapping_fragment:ag,tonemapping_pars_fragment:lg,transmission_fragment:cg,transmission_pars_fragment:hg,uv_pars_fragment:ug,uv_pars_vertex:fg,uv_vertex:dg,worldpos_vertex:pg,background_vert:mg,background_frag:gg,backgroundCube_vert:_g,backgroundCube_frag:xg,cube_vert:yg,cube_frag:vg,depth_vert:Mg,depth_frag:Sg,distanceRGBA_vert:bg,distanceRGBA_frag:Tg,equirect_vert:wg,equirect_frag:Ag,linedashed_vert:Eg,linedashed_frag:Rg,meshbasic_vert:Cg,meshbasic_frag:Ig,meshlambert_vert:Pg,meshlambert_frag:Lg,meshmatcap_vert:Dg,meshmatcap_frag:Ug,meshnormal_vert:Ng,meshnormal_frag:kg,meshphong_vert:Og,meshphong_frag:Fg,meshphysical_vert:Bg,meshphysical_frag:zg,meshtoon_vert:Gg,meshtoon_frag:Vg,points_vert:Hg,points_frag:Wg,shadow_vert:jg,shadow_frag:Xg,sprite_vert:Yg,sprite_frag:qg},Ct={common:{diffuse:{value:new _t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new Ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new _t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new _t(16777215)},opacity:{value:1},center:{value:new Ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},ii={basic:{uniforms:pn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:pn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new _t(0)}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:pn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new _t(0)},specular:{value:new _t(1118481)},shininess:{value:30}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:pn([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new _t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:pn([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new _t(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:pn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:pn([Ct.points,Ct.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:pn([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:pn([Ct.common,Ct.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:pn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:pn([Ct.sprite,Ct.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distanceRGBA:{uniforms:pn([Ct.common,Ct.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distanceRGBA_vert,fragmentShader:re.distanceRGBA_frag},shadow:{uniforms:pn([Ct.lights,Ct.fog,{color:{value:new _t(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};ii.physical={uniforms:pn([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new Ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new _t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new Ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new _t(0)},specularColor:{value:new _t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new Ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};var mo={r:0,b:0,g:0},ls=new $n,Zg=new ne;function Kg(i,t,e,n,s,r,o){let a=new _t(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(S){let T=S.isScene===!0?S.background:null;return T&&T.isTexture&&(T=(S.backgroundBlurriness>0?e:t).get(T)),T}function x(S){let T=!1,v=g(S);v===null?p(a,l):v&&v.isColor&&(p(v,1),T=!0);let B=i.xr.getEnvironmentBlendMode();B==="additive"?n.buffers.color.setClear(0,0,0,1,o):B==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||T)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(S,T){let v=g(T);v&&(v.isCubeTexture||v.mapping===aa)?(h===void 0&&(h=new qt(new Be(1,1,1),new nn({name:"BackgroundCubeMaterial",uniforms:$s(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(B,P,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ls.copy(T.backgroundRotation),ls.x*=-1,ls.y*=-1,ls.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ls.y*=-1,ls.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Zg.makeRotationFromEuler(ls)),h.material.toneMapped=pe.getTransfer(v.colorSpace)!==Ee,(u!==v||f!==v.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=v,f=v.version,d=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new qt(new Tn(2,2),new nn({name:"BackgroundMaterial",uniforms:$s(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=pe.getTransfer(v.colorSpace)!==Ee,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,f=v.version,d=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function p(S,T){S.getRGB(mo,of(i)),n.buffers.color.setClear(mo.r,mo.g,mo.b,T,o)}return{getClearColor:function(){return a},setClearColor:function(S,T=1){a.set(S),l=T,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,p(a,l)},render:x,addToRenderList:m}}function Jg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(y,E,D,O,H){let Y=!1,Z=u(O,D,E);r!==Z&&(r=Z,c(r.object)),Y=d(y,O,D,H),Y&&g(y,O,D,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,v(y,E,D,O),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,E,D){let O=D.wireframe===!0,H=n[y.id];H===void 0&&(H={},n[y.id]=H);let Y=H[E.id];Y===void 0&&(Y={},H[E.id]=Y);let Z=Y[O];return Z===void 0&&(Z=f(l()),Y[O]=Z),Z}function f(y){let E=[],D=[],O=[];for(let H=0;H<e;H++)E[H]=0,D[H]=0,O[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:D,attributeDivisors:O,object:y,attributes:{},index:null}}function d(y,E,D,O){let H=r.attributes,Y=E.attributes,Z=0,ut=D.getAttributes();for(let nt in ut)if(ut[nt].location>=0){let bt=H[nt],It=Y[nt];if(It===void 0&&(nt==="instanceMatrix"&&y.instanceMatrix&&(It=y.instanceMatrix),nt==="instanceColor"&&y.instanceColor&&(It=y.instanceColor)),bt===void 0||bt.attribute!==It||It&&bt.data!==It.data)return!0;Z++}return r.attributesNum!==Z||r.index!==O}function g(y,E,D,O){let H={},Y=E.attributes,Z=0,ut=D.getAttributes();for(let nt in ut)if(ut[nt].location>=0){let bt=Y[nt];bt===void 0&&(nt==="instanceMatrix"&&y.instanceMatrix&&(bt=y.instanceMatrix),nt==="instanceColor"&&y.instanceColor&&(bt=y.instanceColor));let It={};It.attribute=bt,bt&&bt.data&&(It.data=bt.data),H[nt]=It,Z++}r.attributes=H,r.attributesNum=Z,r.index=O}function x(){let y=r.newAttributes;for(let E=0,D=y.length;E<D;E++)y[E]=0}function m(y){p(y,0)}function p(y,E){let D=r.newAttributes,O=r.enabledAttributes,H=r.attributeDivisors;D[y]=1,O[y]===0&&(i.enableVertexAttribArray(y),O[y]=1),H[y]!==E&&(i.vertexAttribDivisor(y,E),H[y]=E)}function S(){let y=r.newAttributes,E=r.enabledAttributes;for(let D=0,O=E.length;D<O;D++)E[D]!==y[D]&&(i.disableVertexAttribArray(D),E[D]=0)}function T(y,E,D,O,H,Y,Z){Z===!0?i.vertexAttribIPointer(y,E,D,H,Y):i.vertexAttribPointer(y,E,D,O,H,Y)}function v(y,E,D,O){x();let H=O.attributes,Y=D.getAttributes(),Z=E.defaultAttributeValues;for(let ut in Y){let nt=Y[ut];if(nt.location>=0){let yt=H[ut];if(yt===void 0&&(ut==="instanceMatrix"&&y.instanceMatrix&&(yt=y.instanceMatrix),ut==="instanceColor"&&y.instanceColor&&(yt=y.instanceColor)),yt!==void 0){let bt=yt.normalized,It=yt.itemSize,lt=t.get(yt);if(lt===void 0)continue;let J=lt.buffer,A=lt.type,C=lt.bytesPerElement,N=A===i.INT||A===i.UNSIGNED_INT||yt.gpuType===yc;if(yt.isInterleavedBufferAttribute){let R=yt.data,G=R.stride,K=yt.offset;if(R.isInstancedInterleavedBuffer){for(let et=0;et<nt.locationSize;et++)p(nt.location+et,R.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=R.meshPerAttribute*R.count)}else for(let et=0;et<nt.locationSize;et++)m(nt.location+et);i.bindBuffer(i.ARRAY_BUFFER,J);for(let et=0;et<nt.locationSize;et++)T(nt.location+et,It/nt.locationSize,A,bt,G*C,(K+It/nt.locationSize*et)*C,N)}else{if(yt.isInstancedBufferAttribute){for(let R=0;R<nt.locationSize;R++)p(nt.location+R,yt.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let R=0;R<nt.locationSize;R++)m(nt.location+R);i.bindBuffer(i.ARRAY_BUFFER,J);for(let R=0;R<nt.locationSize;R++)T(nt.location+R,It/nt.locationSize,A,bt,It*C,It/nt.locationSize*R*C,N)}}else if(Z!==void 0){let bt=Z[ut];if(bt!==void 0)switch(bt.length){case 2:i.vertexAttrib2fv(nt.location,bt);break;case 3:i.vertexAttrib3fv(nt.location,bt);break;case 4:i.vertexAttrib4fv(nt.location,bt);break;default:i.vertexAttrib1fv(nt.location,bt)}}}}S()}function B(){k();for(let y in n){let E=n[y];for(let D in E){let O=E[D];for(let H in O)h(O[H].object),delete O[H];delete E[D]}delete n[y]}}function P(y){if(n[y.id]===void 0)return;let E=n[y.id];for(let D in E){let O=E[D];for(let H in O)h(O[H].object),delete O[H];delete E[D]}delete n[y.id]}function L(y){for(let E in n){let D=n[E];if(D[y.id]===void 0)continue;let O=D[y.id];for(let H in O)h(O[H].object),delete O[H];delete D[y.id]}}function k(){_(),o=!0,r!==s&&(r=s,c(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:k,resetDefaultState:_,dispose:B,releaseStatesOfGeometry:P,releaseStatesOfProgram:L,initAttributes:x,enableAttribute:m,disableUnusedAttributes:S}}function $g(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Qg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let L=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(L){return!(L!==On&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(L){let k=L===ys&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(L!==Kn&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==qn&&!k)}function l(L){if(L==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),B=g>0,P=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:T,maxFragmentUniforms:v,vertexTextures:B,maxSamples:P}}function t0(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Cn,a=new se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let S=r?0:n,T=S*4,v=p.clippingState||null;l.value=v,v=h(g,f,T,d);for(let B=0;B!==T;++B)v[B]=e[B];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=d+x*4,S=f.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let T=0,v=d;T!==x;++T,v+=4)o.copy(u[T]).applyMatrix4(S,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function e0(i){let t=new WeakMap;function e(o,a){return a===ul?o.mapping=js:a===fl&&(o.mapping=Xs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ul||a===fl)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Wl(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Xi=class extends Oo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Bs=4,eu=[.125,.215,.35,.446,.526,.582],ds=20,Va=new Xi,nu=new _t,Ha=null,Wa=0,ja=0,Xa=!1,hs=(1+Math.sqrt(5))/2,ks=1/hs,iu=[new F(-hs,ks,0),new F(hs,ks,0),new F(-ks,0,hs),new F(ks,0,hs),new F(0,hs,-ks),new F(0,hs,ks),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],Bo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Ha=this._renderer.getRenderTarget(),Wa=this._renderer.getActiveCubeFace(),ja=this._renderer.getActiveMipmapLevel(),Xa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ou(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ru(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ha,Wa,ja),this._renderer.xr.enabled=Xa,t.scissorTest=!1,go(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===js||t.mapping===Xs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ha=this._renderer.getRenderTarget(),Wa=this._renderer.getActiveCubeFace(),ja=this._renderer.getActiveMipmapLevel(),Xa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Mn,minFilter:Mn,generateMipmaps:!1,type:ys,format:On,colorSpace:un,depthBuffer:!1},s=su(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=su(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=n0(r)),this._blurMaterial=i0(r,t,e)}return s}_compileMaterial(t){let e=new qt(this._lodPlanes[0],t);this._renderer.compile(e,Va)}_sceneToCubeUV(t,e,n,s){let a=new Ze(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(nu),h.toneMapping=Wi,h.autoClear=!1;let d=new Ce({name:"PMREM.Background",side:Sn,depthWrite:!1,depthTest:!1}),g=new qt(new Be,d),x=!1,m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,x=!0):(d.color.copy(nu),x=!0);for(let p=0;p<6;p++){let S=p%3;S===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):S===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let T=this._cubeSize;go(s,S*T,p>2?T:0,T,T),h.setRenderTarget(s),x&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===js||t.mapping===Xs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ou()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ru());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new qt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;go(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Va)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=iu[(s-r-1)%iu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new qt(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ds-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):ds;m>ds&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ds}`);let p=[],S=0;for(let L=0;L<ds;++L){let k=L/x,_=Math.exp(-k*k/2);p.push(_),L===0?S+=_:L<m&&(S+=2*_)}for(let L=0;L<p.length;L++)p[L]=p[L]/S;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:T}=this;f.dTheta.value=g,f.mipInt.value=T-n;let v=this._sizeLods[s],B=3*v*(s>T-Bs?s-T+Bs:0),P=4*(this._cubeSize-v);go(e,B,P,3*v,2*v),l.setRenderTarget(e),l.render(u,Va)}};function n0(i){let t=[],e=[],n=[],s=i,r=i-Bs+1+eu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Bs?l=eu[o-i+Bs-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,S=new Float32Array(x*g*d),T=new Float32Array(m*g*d),v=new Float32Array(p*g*d);for(let P=0;P<d;P++){let L=P%3*2/3-1,k=P>2?0:-1,_=[L,k,0,L+2/3,k,0,L+2/3,k+1,0,L,k,0,L+2/3,k+1,0,L,k+1,0];S.set(_,x*g*P),T.set(f,m*g*P);let y=[P,P,P,P,P,P];v.set(y,p*g*P)}let B=new Te;B.setAttribute("position",new ke(S,x)),B.setAttribute("uv",new ke(T,m)),B.setAttribute("faceIndex",new ke(v,p)),t.push(B),s>Bs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function su(i,t,e){let n=new Jn(i,t,e);return n.texture.mapping=aa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function go(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function i0(i,t,e){let n=new Float32Array(ds),s=new F(0,1,0);return new nn({name:"SphericalGaussianBlur",defines:{n:ds,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Rc(),fragmentShader:`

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
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function ru(){return new nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rc(),fragmentShader:`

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
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function ou(){return new nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function Rc(){return`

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
	`}function s0(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===ul||l===fl,h=l===js||l===Xs;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Bo(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Bo(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function r0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&br("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function o0(i,t,e,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)t.update(f[g],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let x=d[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],i.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let S=d.array;x=d.version;for(let T=0,v=S.length;T<v;T+=3){let B=S[T+0],P=S[T+1],L=S[T+2];f.push(B,P,P,L,L,B)}}else if(g!==void 0){let S=g.array;x=g.version;for(let T=0,v=S.length/3-1;T<v;T+=3){let B=T+0,P=T+1,L=T+2;f.push(B,P,P,L,L,B)}}else return;let m=new(sf(f)?ko:No)(f,1);m.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function a0(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function u(f,d,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,g);let p=0;for(let S=0;S<g;S++)p+=d[S]*x[S];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function l0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function c0(i,t,e){let n=new WeakMap,s=new ve;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let _=function(){L.dispose(),n.delete(a),a.removeEventListener("dispose",_)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],T=0;d===!0&&(T=1),g===!0&&(T=2),x===!0&&(T=3);let v=a.attributes.position.count*T,B=1;v>t.maxTextureSize&&(B=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let P=new Float32Array(v*B*4*u),L=new Do(P,v,B,u);L.type=qn,L.needsUpdate=!0;let k=T*4;for(let y=0;y<u;y++){let E=m[y],D=p[y],O=S[y],H=v*B*4*y;for(let Y=0;Y<E.count;Y++){let Z=Y*k;d===!0&&(s.fromBufferAttribute(E,Y),P[H+Z+0]=s.x,P[H+Z+1]=s.y,P[H+Z+2]=s.z,P[H+Z+3]=0),g===!0&&(s.fromBufferAttribute(D,Y),P[H+Z+4]=s.x,P[H+Z+5]=s.y,P[H+Z+6]=s.z,P[H+Z+7]=0),x===!0&&(s.fromBufferAttribute(O,Y),P[H+Z+8]=s.x,P[H+Z+9]=s.y,P[H+Z+10]=s.z,P[H+Z+11]=O.itemSize===4?s.w:1)}}f={count:u,texture:L,size:new Ft(v,B)},n.set(a,f),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function h0(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Qs=class extends en{constructor(t,e,n,s,r,o,a,l,c,h=Gs){if(h!==Gs&&h!==qs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Gs&&(n=ps),n===void 0&&h===qs&&(n=Ys),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:hn,this.minFilter=l!==void 0?l:hn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},lf=new en,au=new Qs(1,1),cf=new Do,hf=new Vl,uf=new Fo,lu=[],cu=[],hu=new Float32Array(16),uu=new Float32Array(9),fu=new Float32Array(4);function rr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=lu[s];if(r===void 0&&(r=new Float32Array(s),lu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ha(i,t){let e=cu[t];e===void 0&&(e=new Int32Array(t),cu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function u0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function f0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2fv(this.addr,t),Je(e,t)}}function d0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;i.uniform3fv(this.addr,t),Je(e,t)}}function p0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4fv(this.addr,t),Je(e,t)}}function m0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Je(e,t)}else{if(Ke(e,n))return;fu.set(n),i.uniformMatrix2fv(this.addr,!1,fu),Je(e,n)}}function g0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Je(e,t)}else{if(Ke(e,n))return;uu.set(n),i.uniformMatrix3fv(this.addr,!1,uu),Je(e,n)}}function _0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Je(e,t)}else{if(Ke(e,n))return;hu.set(n),i.uniformMatrix4fv(this.addr,!1,hu),Je(e,n)}}function x0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function y0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2iv(this.addr,t),Je(e,t)}}function v0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3iv(this.addr,t),Je(e,t)}}function M0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4iv(this.addr,t),Je(e,t)}}function S0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function b0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2uiv(this.addr,t),Je(e,t)}}function T0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3uiv(this.addr,t),Je(e,t)}}function w0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4uiv(this.addr,t),Je(e,t)}}function A0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(au.compareFunction=nf,r=au):r=lf,e.setTexture2D(t||r,s)}function E0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||hf,s)}function R0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||uf,s)}function C0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||cf,s)}function I0(i){switch(i){case 5126:return u0;case 35664:return f0;case 35665:return d0;case 35666:return p0;case 35674:return m0;case 35675:return g0;case 35676:return _0;case 5124:case 35670:return x0;case 35667:case 35671:return y0;case 35668:case 35672:return v0;case 35669:case 35673:return M0;case 5125:return S0;case 36294:return b0;case 36295:return T0;case 36296:return w0;case 35678:case 36198:case 36298:case 36306:case 35682:return A0;case 35679:case 36299:case 36307:return E0;case 35680:case 36300:case 36308:case 36293:return R0;case 36289:case 36303:case 36311:case 36292:return C0}}function P0(i,t){i.uniform1fv(this.addr,t)}function L0(i,t){let e=rr(t,this.size,2);i.uniform2fv(this.addr,e)}function D0(i,t){let e=rr(t,this.size,3);i.uniform3fv(this.addr,e)}function U0(i,t){let e=rr(t,this.size,4);i.uniform4fv(this.addr,e)}function N0(i,t){let e=rr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function k0(i,t){let e=rr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function O0(i,t){let e=rr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function F0(i,t){i.uniform1iv(this.addr,t)}function B0(i,t){i.uniform2iv(this.addr,t)}function z0(i,t){i.uniform3iv(this.addr,t)}function G0(i,t){i.uniform4iv(this.addr,t)}function V0(i,t){i.uniform1uiv(this.addr,t)}function H0(i,t){i.uniform2uiv(this.addr,t)}function W0(i,t){i.uniform3uiv(this.addr,t)}function j0(i,t){i.uniform4uiv(this.addr,t)}function X0(i,t,e){let n=this.cache,s=t.length,r=ha(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||lf,r[o])}function Y0(i,t,e){let n=this.cache,s=t.length,r=ha(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||hf,r[o])}function q0(i,t,e){let n=this.cache,s=t.length,r=ha(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||uf,r[o])}function Z0(i,t,e){let n=this.cache,s=t.length,r=ha(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||cf,r[o])}function K0(i){switch(i){case 5126:return P0;case 35664:return L0;case 35665:return D0;case 35666:return U0;case 35674:return N0;case 35675:return k0;case 35676:return O0;case 5124:case 35670:return F0;case 35667:case 35671:return B0;case 35668:case 35672:return z0;case 35669:case 35673:return G0;case 5125:return V0;case 36294:return H0;case 36295:return W0;case 36296:return j0;case 35678:case 36198:case 36298:case 36306:case 35682:return X0;case 35679:case 36299:case 36307:return Y0;case 35680:case 36300:case 36308:case 36293:return q0;case 36289:case 36303:case 36311:case 36292:return Z0}}var jl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=I0(e.type)}},Xl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=K0(e.type)}},Yl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Ya=/(\w+)(\])?(\[|\.)?/g;function du(i,t){i.seq.push(t),i.map[t.id]=t}function J0(i,t,e){let n=i.name,s=n.length;for(Ya.lastIndex=0;;){let r=Ya.exec(n),o=Ya.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){du(e,c===void 0?new jl(a,i,t):new Xl(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Yl(a),du(e,u)),e=u}}}var Hs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);J0(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function pu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var $0=37297,Q0=0;function t_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var mu=new se;function e_(i){pe._getMatrix(mu,pe.workingColorSpace,i);let t=`mat3( ${mu.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(i)){case ca:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function gu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+t_(i.getShaderSource(t),o)}else return s}function n_(i,t){let e=e_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function i_(i,t){let e;switch(t){case fd:e="Linear";break;case dd:e="Reinhard";break;case pd:e="Cineon";break;case md:e="ACESFilmic";break;case _d:e="AgX";break;case xd:e="Neutral";break;case gd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var _o=new F;function s_(){pe.getLuminanceCoefficients(_o);let i=_o.x.toFixed(4),t=_o.y.toFixed(4),e=_o.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function r_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Tr).join(`
`)}function o_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function a_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Tr(i){return i!==""}function _u(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function xu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var l_=/^[ \t]*#include +<([\w\d./]+)>/gm;function ql(i){return i.replace(l_,h_)}var c_=new Map;function h_(i,t){let e=re[t];if(e===void 0){let n=c_.get(t);if(n!==void 0)e=re[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ql(e)}var u_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yu(i){return i.replace(u_,f_)}function f_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function d_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Wu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===gc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===yi&&(t="SHADOWMAP_TYPE_VSM"),t}function p_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case js:case Xs:t="ENVMAP_TYPE_CUBE";break;case aa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function m_(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Xs&&(t="ENVMAP_MODE_REFRACTION"),t}function g_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case _c:t="ENVMAP_BLENDING_MULTIPLY";break;case hd:t="ENVMAP_BLENDING_MIX";break;case ud:t="ENVMAP_BLENDING_ADD";break}return t}function __(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function x_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=d_(e),c=p_(e),h=m_(e),u=g_(e),f=__(e),d=r_(e),g=o_(r),x=s.createProgram(),m,p,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Tr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Tr).join(`
`),p.length>0&&(p+=`
`)):(m=[vu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Tr).join(`
`),p=[vu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Wi?"#define TONE_MAPPING":"",e.toneMapping!==Wi?re.tonemapping_pars_fragment:"",e.toneMapping!==Wi?i_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,n_("linearToOutputTexel",e.outputColorSpace),s_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Tr).join(`
`)),o=ql(o),o=_u(o,e),o=xu(o,e),a=ql(a),a=_u(a,e),a=xu(a,e),o=yu(o),a=yu(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Dh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Dh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let T=S+m+o,v=S+p+a,B=pu(s,s.VERTEX_SHADER,T),P=pu(s,s.FRAGMENT_SHADER,v);s.attachShader(x,B),s.attachShader(x,P),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function L(E){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(x).trim(),O=s.getShaderInfoLog(B).trim(),H=s.getShaderInfoLog(P).trim(),Y=!0,Z=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,B,P);else{let ut=gu(s,B,"vertex"),nt=gu(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+D+`
`+ut+`
`+nt)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(O===""||H==="")&&(Z=!1);Z&&(E.diagnostics={runnable:Y,programLog:D,vertexShader:{log:O,prefix:m},fragmentShader:{log:H,prefix:p}})}s.deleteShader(B),s.deleteShader(P),k=new Hs(s,x),_=a_(s,x)}let k;this.getUniforms=function(){return k===void 0&&L(this),k};let _;this.getAttributes=function(){return _===void 0&&L(this),_};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(x,$0)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Q0++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=B,this.fragmentShader=P,this}var y_=0,Zl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Kl(t),e.set(t,n)),n}},Kl=class{constructor(t){this.id=y_++,this.code=t,this.usedTimes=0}};function v_(i,t,e,n,s,r,o){let a=new Uo,l=new Zl,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return c.add(_),_===0?"uv":`uv${_}`}function m(_,y,E,D,O){let H=D.fog,Y=O.geometry,Z=_.isMeshStandardMaterial?D.environment:null,ut=(_.isMeshStandardMaterial?e:t).get(_.envMap||Z),nt=ut&&ut.mapping===aa?ut.image.height:null,yt=g[_.type];_.precision!==null&&(d=s.getMaxPrecision(_.precision),d!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",d,"instead."));let bt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,It=bt!==void 0?bt.length:0,lt=0;Y.morphAttributes.position!==void 0&&(lt=1),Y.morphAttributes.normal!==void 0&&(lt=2),Y.morphAttributes.color!==void 0&&(lt=3);let J,A,C,N;if(yt){let ge=ii[yt];J=ge.vertexShader,A=ge.fragmentShader}else J=_.vertexShader,A=_.fragmentShader,l.update(_),C=l.getVertexShaderID(_),N=l.getFragmentShaderID(_);let R=i.getRenderTarget(),G=i.state.buffers.depth.getReversed(),K=O.isInstancedMesh===!0,et=O.isBatchedMesh===!0,dt=!!_.map,it=!!_.matcap,Dt=!!ut,z=!!_.aoMap,ce=!!_.lightMap,Yt=!!_.bumpMap,Bt=!!_.normalMap,Rt=!!_.displacementMap,he=!!_.emissiveMap,jt=!!_.metalnessMap,I=!!_.roughnessMap,b=_.anisotropy>0,Q=_.clearcoat>0,ct=_.dispersion>0,ft=_.iridescence>0,ot=_.sheen>0,zt=_.transmission>0,wt=b&&!!_.anisotropyMap,kt=Q&&!!_.clearcoatMap,ae=Q&&!!_.clearcoatNormalMap,gt=Q&&!!_.clearcoatRoughnessMap,xt=ft&&!!_.iridescenceMap,Lt=ft&&!!_.iridescenceThicknessMap,Zt=ot&&!!_.sheenColorMap,At=ot&&!!_.sheenRoughnessMap,ue=!!_.specularMap,$t=!!_.specularColorMap,Qt=!!_.specularIntensityMap,W=zt&&!!_.transmissionMap,Et=zt&&!!_.thicknessMap,st=!!_.gradientMap,ht=!!_.alphaMap,Tt=_.alphaTest>0,Pt=!!_.alphaHash,te=!!_.extensions,Ie=Wi;_.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Ie=i.toneMapping);let We={shaderID:yt,shaderType:_.type,shaderName:_.name,vertexShader:J,fragmentShader:A,defines:_.defines,customVertexShaderID:C,customFragmentShaderID:N,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:d,batching:et,batchingColor:et&&O._colorsTexture!==null,instancing:K,instancingColor:K&&O.instanceColor!==null,instancingMorph:K&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:R===null?i.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:un,alphaToCoverage:!!_.alphaToCoverage,map:dt,matcap:it,envMap:Dt,envMapMode:Dt&&ut.mapping,envMapCubeUVHeight:nt,aoMap:z,lightMap:ce,bumpMap:Yt,normalMap:Bt,displacementMap:f&&Rt,emissiveMap:he,normalMapObjectSpace:Bt&&_.normalMapType===bd,normalMapTangentSpace:Bt&&_.normalMapType===Ac,metalnessMap:jt,roughnessMap:I,anisotropy:b,anisotropyMap:wt,clearcoat:Q,clearcoatMap:kt,clearcoatNormalMap:ae,clearcoatRoughnessMap:gt,dispersion:ct,iridescence:ft,iridescenceMap:xt,iridescenceThicknessMap:Lt,sheen:ot,sheenColorMap:Zt,sheenRoughnessMap:At,specularMap:ue,specularColorMap:$t,specularIntensityMap:Qt,transmission:zt,transmissionMap:W,thicknessMap:Et,gradientMap:st,opaque:_.transparent===!1&&_.blending===zs&&_.alphaToCoverage===!1,alphaMap:ht,alphaTest:Tt,alphaHash:Pt,combine:_.combine,mapUv:dt&&x(_.map.channel),aoMapUv:z&&x(_.aoMap.channel),lightMapUv:ce&&x(_.lightMap.channel),bumpMapUv:Yt&&x(_.bumpMap.channel),normalMapUv:Bt&&x(_.normalMap.channel),displacementMapUv:Rt&&x(_.displacementMap.channel),emissiveMapUv:he&&x(_.emissiveMap.channel),metalnessMapUv:jt&&x(_.metalnessMap.channel),roughnessMapUv:I&&x(_.roughnessMap.channel),anisotropyMapUv:wt&&x(_.anisotropyMap.channel),clearcoatMapUv:kt&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:ae&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:gt&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:xt&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:Zt&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:At&&x(_.sheenRoughnessMap.channel),specularMapUv:ue&&x(_.specularMap.channel),specularColorMapUv:$t&&x(_.specularColorMap.channel),specularIntensityMapUv:Qt&&x(_.specularIntensityMap.channel),transmissionMapUv:W&&x(_.transmissionMap.channel),thicknessMapUv:Et&&x(_.thicknessMap.channel),alphaMapUv:ht&&x(_.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(Bt||b),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!Y.attributes.uv&&(dt||ht),fog:!!H,useFog:_.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:G,skinning:O.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:It,morphTextureStride:lt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ie,decodeVideoTexture:dt&&_.map.isVideoTexture===!0&&pe.getTransfer(_.map.colorSpace)===Ee,decodeVideoTextureEmissive:he&&_.emissiveMap.isVideoTexture===!0&&pe.getTransfer(_.emissiveMap.colorSpace)===Ee,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ne,flipSided:_.side===Sn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:te&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&_.extensions.multiDraw===!0||et)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return We.vertexUv1s=c.has(1),We.vertexUv2s=c.has(2),We.vertexUv3s=c.has(3),c.clear(),We}function p(_){let y=[];if(_.shaderID?y.push(_.shaderID):(y.push(_.customVertexShaderID),y.push(_.customFragmentShaderID)),_.defines!==void 0)for(let E in _.defines)y.push(E),y.push(_.defines[E]);return _.isRawShaderMaterial===!1&&(S(y,_),T(y,_),y.push(i.outputColorSpace)),y.push(_.customProgramCacheKey),y.join()}function S(_,y){_.push(y.precision),_.push(y.outputColorSpace),_.push(y.envMapMode),_.push(y.envMapCubeUVHeight),_.push(y.mapUv),_.push(y.alphaMapUv),_.push(y.lightMapUv),_.push(y.aoMapUv),_.push(y.bumpMapUv),_.push(y.normalMapUv),_.push(y.displacementMapUv),_.push(y.emissiveMapUv),_.push(y.metalnessMapUv),_.push(y.roughnessMapUv),_.push(y.anisotropyMapUv),_.push(y.clearcoatMapUv),_.push(y.clearcoatNormalMapUv),_.push(y.clearcoatRoughnessMapUv),_.push(y.iridescenceMapUv),_.push(y.iridescenceThicknessMapUv),_.push(y.sheenColorMapUv),_.push(y.sheenRoughnessMapUv),_.push(y.specularMapUv),_.push(y.specularColorMapUv),_.push(y.specularIntensityMapUv),_.push(y.transmissionMapUv),_.push(y.thicknessMapUv),_.push(y.combine),_.push(y.fogExp2),_.push(y.sizeAttenuation),_.push(y.morphTargetsCount),_.push(y.morphAttributeCount),_.push(y.numDirLights),_.push(y.numPointLights),_.push(y.numSpotLights),_.push(y.numSpotLightMaps),_.push(y.numHemiLights),_.push(y.numRectAreaLights),_.push(y.numDirLightShadows),_.push(y.numPointLightShadows),_.push(y.numSpotLightShadows),_.push(y.numSpotLightShadowsWithMaps),_.push(y.numLightProbes),_.push(y.shadowMapType),_.push(y.toneMapping),_.push(y.numClippingPlanes),_.push(y.numClipIntersection),_.push(y.depthPacking)}function T(_,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),_.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),_.push(a.mask)}function v(_){let y=g[_.type],E;if(y){let D=ii[y];E=hp.clone(D.uniforms)}else E=_.uniforms;return E}function B(_,y){let E;for(let D=0,O=h.length;D<O;D++){let H=h[D];if(H.cacheKey===y){E=H,++E.usedTimes;break}}return E===void 0&&(E=new x_(i,y,_,r),h.push(E)),E}function P(_){if(--_.usedTimes===0){let y=h.indexOf(_);h[y]=h[h.length-1],h.pop(),_.destroy()}}function L(_){l.remove(_)}function k(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:B,releaseProgram:P,releaseShaderCache:L,programs:h,dispose:k}}function M_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function S_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Mu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Su(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,d,g,x,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function a(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||S_),n.length>1&&n.sort(f||Mu),s.length>1&&s.sort(f||Mu)}function h(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function b_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Su,i.set(n,[o])):s>=r.length?(o=new Su,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function T_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new _t};break;case"SpotLight":e={position:new F,direction:new F,color:new _t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new _t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new _t,groundColor:new _t};break;case"RectAreaLight":e={color:new _t,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function w_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var A_=0;function E_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function R_(i){let t=new T_,e=w_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);let s=new F,r=new ne,o=new ne;function a(c){let h=0,u=0,f=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,S=0,T=0,v=0,B=0,P=0,L=0;c.sort(E_);for(let _=0,y=c.length;_<y;_++){let E=c[_],D=E.color,O=E.intensity,H=E.distance,Y=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=D.r*O,u+=D.g*O,f+=D.b*O;else if(E.isLightProbe){for(let Z=0;Z<9;Z++)n.probe[Z].addScaledVector(E.sh.coefficients[Z],O);L++}else if(E.isDirectionalLight){let Z=t.get(E);if(Z.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let ut=E.shadow,nt=e.get(E);nt.shadowIntensity=ut.intensity,nt.shadowBias=ut.bias,nt.shadowNormalBias=ut.normalBias,nt.shadowRadius=ut.radius,nt.shadowMapSize=ut.mapSize,n.directionalShadow[d]=nt,n.directionalShadowMap[d]=Y,n.directionalShadowMatrix[d]=E.shadow.matrix,S++}n.directional[d]=Z,d++}else if(E.isSpotLight){let Z=t.get(E);Z.position.setFromMatrixPosition(E.matrixWorld),Z.color.copy(D).multiplyScalar(O),Z.distance=H,Z.coneCos=Math.cos(E.angle),Z.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),Z.decay=E.decay,n.spot[x]=Z;let ut=E.shadow;if(E.map&&(n.spotLightMap[B]=E.map,B++,ut.updateMatrices(E),E.castShadow&&P++),n.spotLightMatrix[x]=ut.matrix,E.castShadow){let nt=e.get(E);nt.shadowIntensity=ut.intensity,nt.shadowBias=ut.bias,nt.shadowNormalBias=ut.normalBias,nt.shadowRadius=ut.radius,nt.shadowMapSize=ut.mapSize,n.spotShadow[x]=nt,n.spotShadowMap[x]=Y,v++}x++}else if(E.isRectAreaLight){let Z=t.get(E);Z.color.copy(D).multiplyScalar(O),Z.halfWidth.set(E.width*.5,0,0),Z.halfHeight.set(0,E.height*.5,0),n.rectArea[m]=Z,m++}else if(E.isPointLight){let Z=t.get(E);if(Z.color.copy(E.color).multiplyScalar(E.intensity),Z.distance=E.distance,Z.decay=E.decay,E.castShadow){let ut=E.shadow,nt=e.get(E);nt.shadowIntensity=ut.intensity,nt.shadowBias=ut.bias,nt.shadowNormalBias=ut.normalBias,nt.shadowRadius=ut.radius,nt.shadowMapSize=ut.mapSize,nt.shadowCameraNear=ut.camera.near,nt.shadowCameraFar=ut.camera.far,n.pointShadow[g]=nt,n.pointShadowMap[g]=Y,n.pointShadowMatrix[g]=E.shadow.matrix,T++}n.point[g]=Z,g++}else if(E.isHemisphereLight){let Z=t.get(E);Z.skyColor.copy(E.color).multiplyScalar(O),Z.groundColor.copy(E.groundColor).multiplyScalar(O),n.hemi[p]=Z,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ct.LTC_FLOAT_1,n.rectAreaLTC2=Ct.LTC_FLOAT_2):(n.rectAreaLTC1=Ct.LTC_HALF_1,n.rectAreaLTC2=Ct.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let k=n.hash;(k.directionalLength!==d||k.pointLength!==g||k.spotLength!==x||k.rectAreaLength!==m||k.hemiLength!==p||k.numDirectionalShadows!==S||k.numPointShadows!==T||k.numSpotShadows!==v||k.numSpotMaps!==B||k.numLightProbes!==L)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=v+B-P,n.spotLightMap.length=B,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=L,k.directionalLength=d,k.pointLength=g,k.spotLength=x,k.rectAreaLength=m,k.hemiLength=p,k.numDirectionalShadows=S,k.numPointShadows=T,k.numSpotShadows=v,k.numSpotMaps=B,k.numLightProbes=L,n.version=A_++)}function l(c,h){let u=0,f=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,S=c.length;p<S;p++){let T=c[p];if(T.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(T.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(T.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(T.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(T.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(T.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(T.width*.5,0,0),v.halfHeight.set(0,T.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(T.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(T.matrixWorld),v.position.applyMatrix4(m),f++}else if(T.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(T.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function bu(i){let t=new R_(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function C_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new bu(i),t.set(s,[a])):r>=o.length?(a=new bu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Jl=class extends bn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Md,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},$l=class extends bn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},I_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,P_=`uniform sampler2D shadow_pass;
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
}`;function L_(i,t,e){let n=new Lr,s=new Ft,r=new Ft,o=new ve,a=new Jl({depthPacking:Sd}),l=new $l,c={},h=e.maxTextureSize,u={[ri]:Sn,[Sn]:ri,[Ne]:Ne},f=new nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ft},radius:{value:4}},vertexShader:I_,fragmentShader:P_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Te;g.setAttribute("position",new ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new qt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wu;let p=this.type;this.render=function(P,L,k){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||P.length===0)return;let _=i.getRenderTarget(),y=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Hi),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let O=p!==yi&&this.type===yi,H=p===yi&&this.type!==yi;for(let Y=0,Z=P.length;Y<Z;Y++){let ut=P[Y],nt=ut.shadow;if(nt===void 0){console.warn("THREE.WebGLShadowMap:",ut,"has no shadow.");continue}if(nt.autoUpdate===!1&&nt.needsUpdate===!1)continue;s.copy(nt.mapSize);let yt=nt.getFrameExtents();if(s.multiply(yt),r.copy(nt.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/yt.x),s.x=r.x*yt.x,nt.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/yt.y),s.y=r.y*yt.y,nt.mapSize.y=r.y)),nt.map===null||O===!0||H===!0){let It=this.type!==yi?{minFilter:hn,magFilter:hn}:{};nt.map!==null&&nt.map.dispose(),nt.map=new Jn(s.x,s.y,It),nt.map.texture.name=ut.name+".shadowMap",nt.camera.updateProjectionMatrix()}i.setRenderTarget(nt.map),i.clear();let bt=nt.getViewportCount();for(let It=0;It<bt;It++){let lt=nt.getViewport(It);o.set(r.x*lt.x,r.y*lt.y,r.x*lt.z,r.y*lt.w),D.viewport(o),nt.updateMatrices(ut,It),n=nt.getFrustum(),v(L,k,nt.camera,ut,this.type)}nt.isPointLightShadow!==!0&&this.type===yi&&S(nt,k),nt.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(_,y,E)};function S(P,L){let k=t.update(x);f.defines.VSM_SAMPLES!==P.blurSamples&&(f.defines.VSM_SAMPLES=P.blurSamples,d.defines.VSM_SAMPLES=P.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new Jn(s.x,s.y)),f.uniforms.shadow_pass.value=P.map.texture,f.uniforms.resolution.value=P.mapSize,f.uniforms.radius.value=P.radius,i.setRenderTarget(P.mapPass),i.clear(),i.renderBufferDirect(L,null,k,f,x,null),d.uniforms.shadow_pass.value=P.mapPass.texture,d.uniforms.resolution.value=P.mapSize,d.uniforms.radius.value=P.radius,i.setRenderTarget(P.map),i.clear(),i.renderBufferDirect(L,null,k,d,x,null)}function T(P,L,k,_){let y=null,E=k.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(E!==void 0)y=E;else if(y=k.isPointLight===!0?l:a,i.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){let D=y.uuid,O=L.uuid,H=c[D];H===void 0&&(H={},c[D]=H);let Y=H[O];Y===void 0&&(Y=y.clone(),H[O]=Y,L.addEventListener("dispose",B)),y=Y}if(y.visible=L.visible,y.wireframe=L.wireframe,_===yi?y.side=L.shadowSide!==null?L.shadowSide:L.side:y.side=L.shadowSide!==null?L.shadowSide:u[L.side],y.alphaMap=L.alphaMap,y.alphaTest=L.alphaTest,y.map=L.map,y.clipShadows=L.clipShadows,y.clippingPlanes=L.clippingPlanes,y.clipIntersection=L.clipIntersection,y.displacementMap=L.displacementMap,y.displacementScale=L.displacementScale,y.displacementBias=L.displacementBias,y.wireframeLinewidth=L.wireframeLinewidth,y.linewidth=L.linewidth,k.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let D=i.properties.get(y);D.light=k}return y}function v(P,L,k,_,y){if(P.visible===!1)return;if(P.layers.test(L.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&y===yi)&&(!P.frustumCulled||n.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,P.matrixWorld);let O=t.update(P),H=P.material;if(Array.isArray(H)){let Y=O.groups;for(let Z=0,ut=Y.length;Z<ut;Z++){let nt=Y[Z],yt=H[nt.materialIndex];if(yt&&yt.visible){let bt=T(P,yt,_,y);P.onBeforeShadow(i,P,L,k,O,bt,nt),i.renderBufferDirect(k,null,O,bt,P,nt),P.onAfterShadow(i,P,L,k,O,bt,nt)}}}else if(H.visible){let Y=T(P,H,_,y);P.onBeforeShadow(i,P,L,k,O,Y,null),i.renderBufferDirect(k,null,O,Y,P,null),P.onAfterShadow(i,P,L,k,O,Y,null)}}let D=P.children;for(let O=0,H=D.length;O<H;O++)v(D[O],L,k,_,y)}function B(P){P.target.removeEventListener("dispose",B);for(let k in c){let _=c[k],y=P.target.uuid;y in _&&(_[y].dispose(),delete _[y])}}}var D_={[sl]:rl,[ol]:cl,[al]:hl,[Ws]:ll,[rl]:sl,[cl]:ol,[hl]:al,[ll]:Ws};function U_(i,t){function e(){let W=!1,Et=new ve,st=null,ht=new ve(0,0,0,0);return{setMask:function(Tt){st!==Tt&&!W&&(i.colorMask(Tt,Tt,Tt,Tt),st=Tt)},setLocked:function(Tt){W=Tt},setClear:function(Tt,Pt,te,Ie,We){We===!0&&(Tt*=Ie,Pt*=Ie,te*=Ie),Et.set(Tt,Pt,te,Ie),ht.equals(Et)===!1&&(i.clearColor(Tt,Pt,te,Ie),ht.copy(Et))},reset:function(){W=!1,st=null,ht.set(-1,0,0,0)}}}function n(){let W=!1,Et=!1,st=null,ht=null,Tt=null;return{setReversed:function(Pt){if(Et!==Pt){let te=t.get("EXT_clip_control");Et?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT);let Ie=Tt;Tt=null,this.setClear(Ie)}Et=Pt},getReversed:function(){return Et},setTest:function(Pt){Pt?R(i.DEPTH_TEST):G(i.DEPTH_TEST)},setMask:function(Pt){st!==Pt&&!W&&(i.depthMask(Pt),st=Pt)},setFunc:function(Pt){if(Et&&(Pt=D_[Pt]),ht!==Pt){switch(Pt){case sl:i.depthFunc(i.NEVER);break;case rl:i.depthFunc(i.ALWAYS);break;case ol:i.depthFunc(i.LESS);break;case Ws:i.depthFunc(i.LEQUAL);break;case al:i.depthFunc(i.EQUAL);break;case ll:i.depthFunc(i.GEQUAL);break;case cl:i.depthFunc(i.GREATER);break;case hl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ht=Pt}},setLocked:function(Pt){W=Pt},setClear:function(Pt){Tt!==Pt&&(Et&&(Pt=1-Pt),i.clearDepth(Pt),Tt=Pt)},reset:function(){W=!1,st=null,ht=null,Tt=null,Et=!1}}}function s(){let W=!1,Et=null,st=null,ht=null,Tt=null,Pt=null,te=null,Ie=null,We=null;return{setTest:function(ge){W||(ge?R(i.STENCIL_TEST):G(i.STENCIL_TEST))},setMask:function(ge){Et!==ge&&!W&&(i.stencilMask(ge),Et=ge)},setFunc:function(ge,xn,yn){(st!==ge||ht!==xn||Tt!==yn)&&(i.stencilFunc(ge,xn,yn),st=ge,ht=xn,Tt=yn)},setOp:function(ge,xn,yn){(Pt!==ge||te!==xn||Ie!==yn)&&(i.stencilOp(ge,xn,yn),Pt=ge,te=xn,Ie=yn)},setLocked:function(ge){W=ge},setClear:function(ge){We!==ge&&(i.clearStencil(ge),We=ge)},reset:function(){W=!1,Et=null,st=null,ht=null,Tt=null,Pt=null,te=null,Ie=null,We=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,S=null,T=null,v=null,B=null,P=null,L=new _t(0,0,0),k=0,_=!1,y=null,E=null,D=null,O=null,H=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,ut=0,nt=i.getParameter(i.VERSION);nt.indexOf("WebGL")!==-1?(ut=parseFloat(/^WebGL (\d)/.exec(nt)[1]),Z=ut>=1):nt.indexOf("OpenGL ES")!==-1&&(ut=parseFloat(/^OpenGL ES (\d)/.exec(nt)[1]),Z=ut>=2);let yt=null,bt={},It=i.getParameter(i.SCISSOR_BOX),lt=i.getParameter(i.VIEWPORT),J=new ve().fromArray(It),A=new ve().fromArray(lt);function C(W,Et,st,ht){let Tt=new Uint8Array(4),Pt=i.createTexture();i.bindTexture(W,Pt),i.texParameteri(W,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(W,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let te=0;te<st;te++)W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?i.texImage3D(Et,0,i.RGBA,1,1,ht,0,i.RGBA,i.UNSIGNED_BYTE,Tt):i.texImage2D(Et+te,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Tt);return Pt}let N={};N[i.TEXTURE_2D]=C(i.TEXTURE_2D,i.TEXTURE_2D,1),N[i.TEXTURE_CUBE_MAP]=C(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),N[i.TEXTURE_2D_ARRAY]=C(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),N[i.TEXTURE_3D]=C(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),R(i.DEPTH_TEST),o.setFunc(Ws),Yt(!1),Bt(Th),R(i.CULL_FACE),z(Hi);function R(W){h[W]!==!0&&(i.enable(W),h[W]=!0)}function G(W){h[W]!==!1&&(i.disable(W),h[W]=!1)}function K(W,Et){return u[W]!==Et?(i.bindFramebuffer(W,Et),u[W]=Et,W===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Et),W===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Et),!0):!1}function et(W,Et){let st=d,ht=!1;if(W){st=f.get(Et),st===void 0&&(st=[],f.set(Et,st));let Tt=W.textures;if(st.length!==Tt.length||st[0]!==i.COLOR_ATTACHMENT0){for(let Pt=0,te=Tt.length;Pt<te;Pt++)st[Pt]=i.COLOR_ATTACHMENT0+Pt;st.length=Tt.length,ht=!0}}else st[0]!==i.BACK&&(st[0]=i.BACK,ht=!0);ht&&i.drawBuffers(st)}function dt(W){return g!==W?(i.useProgram(W),g=W,!0):!1}let it={[us]:i.FUNC_ADD,[Yf]:i.FUNC_SUBTRACT,[qf]:i.FUNC_REVERSE_SUBTRACT};it[Zf]=i.MIN,it[Kf]=i.MAX;let Dt={[Jf]:i.ZERO,[$f]:i.ONE,[Qf]:i.SRC_COLOR,[nl]:i.SRC_ALPHA,[rd]:i.SRC_ALPHA_SATURATE,[id]:i.DST_COLOR,[ed]:i.DST_ALPHA,[td]:i.ONE_MINUS_SRC_COLOR,[il]:i.ONE_MINUS_SRC_ALPHA,[sd]:i.ONE_MINUS_DST_COLOR,[nd]:i.ONE_MINUS_DST_ALPHA,[od]:i.CONSTANT_COLOR,[ad]:i.ONE_MINUS_CONSTANT_COLOR,[ld]:i.CONSTANT_ALPHA,[cd]:i.ONE_MINUS_CONSTANT_ALPHA};function z(W,Et,st,ht,Tt,Pt,te,Ie,We,ge){if(W===Hi){x===!0&&(G(i.BLEND),x=!1);return}if(x===!1&&(R(i.BLEND),x=!0),W!==Xf){if(W!==m||ge!==_){if((p!==us||v!==us)&&(i.blendEquation(i.FUNC_ADD),p=us,v=us),ge)switch(W){case zs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wh:i.blendFunc(i.ONE,i.ONE);break;case Ah:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Eh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case zs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wh:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ah:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Eh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}S=null,T=null,B=null,P=null,L.set(0,0,0),k=0,m=W,_=ge}return}Tt=Tt||Et,Pt=Pt||st,te=te||ht,(Et!==p||Tt!==v)&&(i.blendEquationSeparate(it[Et],it[Tt]),p=Et,v=Tt),(st!==S||ht!==T||Pt!==B||te!==P)&&(i.blendFuncSeparate(Dt[st],Dt[ht],Dt[Pt],Dt[te]),S=st,T=ht,B=Pt,P=te),(Ie.equals(L)===!1||We!==k)&&(i.blendColor(Ie.r,Ie.g,Ie.b,We),L.copy(Ie),k=We),m=W,_=!1}function ce(W,Et){W.side===Ne?G(i.CULL_FACE):R(i.CULL_FACE);let st=W.side===Sn;Et&&(st=!st),Yt(st),W.blending===zs&&W.transparent===!1?z(Hi):z(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),r.setMask(W.colorWrite);let ht=W.stencilWrite;a.setTest(ht),ht&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),he(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?R(i.SAMPLE_ALPHA_TO_COVERAGE):G(i.SAMPLE_ALPHA_TO_COVERAGE)}function Yt(W){y!==W&&(W?i.frontFace(i.CW):i.frontFace(i.CCW),y=W)}function Bt(W){W!==Wf?(R(i.CULL_FACE),W!==E&&(W===Th?i.cullFace(i.BACK):W===jf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):G(i.CULL_FACE),E=W}function Rt(W){W!==D&&(Z&&i.lineWidth(W),D=W)}function he(W,Et,st){W?(R(i.POLYGON_OFFSET_FILL),(O!==Et||H!==st)&&(i.polygonOffset(Et,st),O=Et,H=st)):G(i.POLYGON_OFFSET_FILL)}function jt(W){W?R(i.SCISSOR_TEST):G(i.SCISSOR_TEST)}function I(W){W===void 0&&(W=i.TEXTURE0+Y-1),yt!==W&&(i.activeTexture(W),yt=W)}function b(W,Et,st){st===void 0&&(yt===null?st=i.TEXTURE0+Y-1:st=yt);let ht=bt[st];ht===void 0&&(ht={type:void 0,texture:void 0},bt[st]=ht),(ht.type!==W||ht.texture!==Et)&&(yt!==st&&(i.activeTexture(st),yt=st),i.bindTexture(W,Et||N[W]),ht.type=W,ht.texture=Et)}function Q(){let W=bt[yt];W!==void 0&&W.type!==void 0&&(i.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function ct(){try{i.compressedTexImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ft(){try{i.compressedTexImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ot(){try{i.texSubImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function zt(){try{i.texSubImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function wt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function kt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ae(){try{i.texStorage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function gt(){try{i.texStorage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function xt(){try{i.texImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Lt(){try{i.texImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Zt(W){J.equals(W)===!1&&(i.scissor(W.x,W.y,W.z,W.w),J.copy(W))}function At(W){A.equals(W)===!1&&(i.viewport(W.x,W.y,W.z,W.w),A.copy(W))}function ue(W,Et){let st=c.get(Et);st===void 0&&(st=new WeakMap,c.set(Et,st));let ht=st.get(W);ht===void 0&&(ht=i.getUniformBlockIndex(Et,W.name),st.set(W,ht))}function $t(W,Et){let ht=c.get(Et).get(W);l.get(Et)!==ht&&(i.uniformBlockBinding(Et,ht,W.__bindingPointIndex),l.set(Et,ht))}function Qt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},yt=null,bt={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,S=null,T=null,v=null,B=null,P=null,L=new _t(0,0,0),k=0,_=!1,y=null,E=null,D=null,O=null,H=null,J.set(0,0,i.canvas.width,i.canvas.height),A.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:R,disable:G,bindFramebuffer:K,drawBuffers:et,useProgram:dt,setBlending:z,setMaterial:ce,setFlipSided:Yt,setCullFace:Bt,setLineWidth:Rt,setPolygonOffset:he,setScissorTest:jt,activeTexture:I,bindTexture:b,unbindTexture:Q,compressedTexImage2D:ct,compressedTexImage3D:ft,texImage2D:xt,texImage3D:Lt,updateUBOMapping:ue,uniformBlockBinding:$t,texStorage2D:ae,texStorage3D:gt,texSubImage2D:ot,texSubImage3D:zt,compressedTexSubImage2D:wt,compressedTexSubImage3D:kt,scissor:Zt,viewport:At,reset:Qt}}function Tu(i,t,e,n){let s=N_(n);switch(e){case Zu:return i*t;case Ju:return i*t;case $u:return i*t*2;case Sc:return i*t/s.components*s.byteLength;case bc:return i*t/s.components*s.byteLength;case Qu:return i*t*2/s.components*s.byteLength;case Tc:return i*t*2/s.components*s.byteLength;case Ku:return i*t*3/s.components*s.byteLength;case On:return i*t*4/s.components*s.byteLength;case wc:return i*t*4/s.components*s.byteLength;case Ao:case Eo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ro:case Co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case pl:case gl:return Math.max(i,16)*Math.max(t,8)/4;case dl:case ml:return Math.max(i,8)*Math.max(t,8)/2;case _l:case xl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case yl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ml:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Sl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case bl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Tl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case wl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Al:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case El:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Rl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Cl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Il:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ll:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Dl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Io:case Ul:case Nl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case tf:case kl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ol:case Fl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function N_(i){switch(i){case Kn:case Xu:return{byteLength:1,components:1};case Ir:case Yu:case ys:return{byteLength:2,components:1};case vc:case Mc:return{byteLength:2,components:4};case ps:case yc:case qn:return{byteLength:4,components:1};case qu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function k_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ft,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,b){return d?new OffscreenCanvas(I,b):Pr("canvas")}function x(I,b,Q){let ct=1,ft=jt(I);if((ft.width>Q||ft.height>Q)&&(ct=Q/Math.max(ft.width,ft.height)),ct<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ot=Math.floor(ct*ft.width),zt=Math.floor(ct*ft.height);u===void 0&&(u=g(ot,zt));let wt=b?g(ot,zt):u;return wt.width=ot,wt.height=zt,wt.getContext("2d").drawImage(I,0,0,ot,zt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+ot+"x"+zt+")."),wt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){i.generateMipmap(I)}function S(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(I,b,Q,ct,ft=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ot=b;if(b===i.RED&&(Q===i.FLOAT&&(ot=i.R32F),Q===i.HALF_FLOAT&&(ot=i.R16F),Q===i.UNSIGNED_BYTE&&(ot=i.R8)),b===i.RED_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ot=i.R8UI),Q===i.UNSIGNED_SHORT&&(ot=i.R16UI),Q===i.UNSIGNED_INT&&(ot=i.R32UI),Q===i.BYTE&&(ot=i.R8I),Q===i.SHORT&&(ot=i.R16I),Q===i.INT&&(ot=i.R32I)),b===i.RG&&(Q===i.FLOAT&&(ot=i.RG32F),Q===i.HALF_FLOAT&&(ot=i.RG16F),Q===i.UNSIGNED_BYTE&&(ot=i.RG8)),b===i.RG_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ot=i.RG8UI),Q===i.UNSIGNED_SHORT&&(ot=i.RG16UI),Q===i.UNSIGNED_INT&&(ot=i.RG32UI),Q===i.BYTE&&(ot=i.RG8I),Q===i.SHORT&&(ot=i.RG16I),Q===i.INT&&(ot=i.RG32I)),b===i.RGB_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ot=i.RGB8UI),Q===i.UNSIGNED_SHORT&&(ot=i.RGB16UI),Q===i.UNSIGNED_INT&&(ot=i.RGB32UI),Q===i.BYTE&&(ot=i.RGB8I),Q===i.SHORT&&(ot=i.RGB16I),Q===i.INT&&(ot=i.RGB32I)),b===i.RGBA_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ot=i.RGBA8UI),Q===i.UNSIGNED_SHORT&&(ot=i.RGBA16UI),Q===i.UNSIGNED_INT&&(ot=i.RGBA32UI),Q===i.BYTE&&(ot=i.RGBA8I),Q===i.SHORT&&(ot=i.RGBA16I),Q===i.INT&&(ot=i.RGBA32I)),b===i.RGB&&Q===i.UNSIGNED_INT_5_9_9_9_REV&&(ot=i.RGB9_E5),b===i.RGBA){let zt=ft?ca:pe.getTransfer(ct);Q===i.FLOAT&&(ot=i.RGBA32F),Q===i.HALF_FLOAT&&(ot=i.RGBA16F),Q===i.UNSIGNED_BYTE&&(ot=zt===Ee?i.SRGB8_ALPHA8:i.RGBA8),Q===i.UNSIGNED_SHORT_4_4_4_4&&(ot=i.RGBA4),Q===i.UNSIGNED_SHORT_5_5_5_1&&(ot=i.RGB5_A1)}return(ot===i.R16F||ot===i.R32F||ot===i.RG16F||ot===i.RG32F||ot===i.RGBA16F||ot===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function v(I,b){let Q;return I?b===null||b===ps||b===Ys?Q=i.DEPTH24_STENCIL8:b===qn?Q=i.DEPTH32F_STENCIL8:b===Ir&&(Q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ps||b===Ys?Q=i.DEPTH_COMPONENT24:b===qn?Q=i.DEPTH_COMPONENT32F:b===Ir&&(Q=i.DEPTH_COMPONENT16),Q}function B(I,b){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==hn&&I.minFilter!==Mn?Math.log2(Math.max(b.width,b.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?b.mipmaps.length:1}function P(I){let b=I.target;b.removeEventListener("dispose",P),k(b),b.isVideoTexture&&h.delete(b)}function L(I){let b=I.target;b.removeEventListener("dispose",L),y(b)}function k(I){let b=n.get(I);if(b.__webglInit===void 0)return;let Q=I.source,ct=f.get(Q);if(ct){let ft=ct[b.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&_(I),Object.keys(ct).length===0&&f.delete(Q)}n.remove(I)}function _(I){let b=n.get(I);i.deleteTexture(b.__webglTexture);let Q=I.source,ct=f.get(Q);delete ct[b.__cacheKey],o.memory.textures--}function y(I){let b=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(b.__webglFramebuffer[ct]))for(let ft=0;ft<b.__webglFramebuffer[ct].length;ft++)i.deleteFramebuffer(b.__webglFramebuffer[ct][ft]);else i.deleteFramebuffer(b.__webglFramebuffer[ct]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[ct])}else{if(Array.isArray(b.__webglFramebuffer))for(let ct=0;ct<b.__webglFramebuffer.length;ct++)i.deleteFramebuffer(b.__webglFramebuffer[ct]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ct=0;ct<b.__webglColorRenderbuffer.length;ct++)b.__webglColorRenderbuffer[ct]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[ct]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let Q=I.textures;for(let ct=0,ft=Q.length;ct<ft;ct++){let ot=n.get(Q[ct]);ot.__webglTexture&&(i.deleteTexture(ot.__webglTexture),o.memory.textures--),n.remove(Q[ct])}n.remove(I)}let E=0;function D(){E=0}function O(){let I=E;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),E+=1,I}function H(I){let b=[];return b.push(I.wrapS),b.push(I.wrapT),b.push(I.wrapR||0),b.push(I.magFilter),b.push(I.minFilter),b.push(I.anisotropy),b.push(I.internalFormat),b.push(I.format),b.push(I.type),b.push(I.generateMipmaps),b.push(I.premultiplyAlpha),b.push(I.flipY),b.push(I.unpackAlignment),b.push(I.colorSpace),b.join()}function Y(I,b){let Q=n.get(I);if(I.isVideoTexture&&Rt(I),I.isRenderTargetTexture===!1&&I.version>0&&Q.__version!==I.version){let ct=I.image;if(ct===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{A(Q,I,b);return}}e.bindTexture(i.TEXTURE_2D,Q.__webglTexture,i.TEXTURE0+b)}function Z(I,b){let Q=n.get(I);if(I.version>0&&Q.__version!==I.version){A(Q,I,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Q.__webglTexture,i.TEXTURE0+b)}function ut(I,b){let Q=n.get(I);if(I.version>0&&Q.__version!==I.version){A(Q,I,b);return}e.bindTexture(i.TEXTURE_3D,Q.__webglTexture,i.TEXTURE0+b)}function nt(I,b){let Q=n.get(I);if(I.version>0&&Q.__version!==I.version){C(Q,I,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+b)}let yt={[bi]:i.REPEAT,[vi]:i.CLAMP_TO_EDGE,[Cr]:i.MIRRORED_REPEAT},bt={[hn]:i.NEAREST,[xc]:i.NEAREST_MIPMAP_NEAREST,[Fs]:i.NEAREST_MIPMAP_LINEAR,[Mn]:i.LINEAR,[wr]:i.LINEAR_MIPMAP_NEAREST,[si]:i.LINEAR_MIPMAP_LINEAR},It={[Td]:i.NEVER,[Id]:i.ALWAYS,[wd]:i.LESS,[nf]:i.LEQUAL,[Ad]:i.EQUAL,[Cd]:i.GEQUAL,[Ed]:i.GREATER,[Rd]:i.NOTEQUAL};function lt(I,b){if(b.type===qn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Mn||b.magFilter===wr||b.magFilter===Fs||b.magFilter===si||b.minFilter===Mn||b.minFilter===wr||b.minFilter===Fs||b.minFilter===si)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,yt[b.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,yt[b.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,yt[b.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,bt[b.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,bt[b.minFilter]),b.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,It[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===hn||b.minFilter!==Fs&&b.minFilter!==si||b.type===qn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function J(I,b){let Q=!1;I.__webglInit===void 0&&(I.__webglInit=!0,b.addEventListener("dispose",P));let ct=b.source,ft=f.get(ct);ft===void 0&&(ft={},f.set(ct,ft));let ot=H(b);if(ot!==I.__cacheKey){ft[ot]===void 0&&(ft[ot]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),ft[ot].usedTimes++;let zt=ft[I.__cacheKey];zt!==void 0&&(ft[I.__cacheKey].usedTimes--,zt.usedTimes===0&&_(b)),I.__cacheKey=ot,I.__webglTexture=ft[ot].texture}return Q}function A(I,b,Q){let ct=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ct=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ct=i.TEXTURE_3D);let ft=J(I,b),ot=b.source;e.bindTexture(ct,I.__webglTexture,i.TEXTURE0+Q);let zt=n.get(ot);if(ot.version!==zt.__version||ft===!0){e.activeTexture(i.TEXTURE0+Q);let wt=pe.getPrimaries(pe.workingColorSpace),kt=b.colorSpace===Gi?null:pe.getPrimaries(b.colorSpace),ae=b.colorSpace===Gi||wt===kt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let gt=x(b.image,!1,s.maxTextureSize);gt=he(b,gt);let xt=r.convert(b.format,b.colorSpace),Lt=r.convert(b.type),Zt=T(b.internalFormat,xt,Lt,b.colorSpace,b.isVideoTexture);lt(ct,b);let At,ue=b.mipmaps,$t=b.isVideoTexture!==!0,Qt=zt.__version===void 0||ft===!0,W=ot.dataReady,Et=B(b,gt);if(b.isDepthTexture)Zt=v(b.format===qs,b.type),Qt&&($t?e.texStorage2D(i.TEXTURE_2D,1,Zt,gt.width,gt.height):e.texImage2D(i.TEXTURE_2D,0,Zt,gt.width,gt.height,0,xt,Lt,null));else if(b.isDataTexture)if(ue.length>0){$t&&Qt&&e.texStorage2D(i.TEXTURE_2D,Et,Zt,ue[0].width,ue[0].height);for(let st=0,ht=ue.length;st<ht;st++)At=ue[st],$t?W&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,At.width,At.height,xt,Lt,At.data):e.texImage2D(i.TEXTURE_2D,st,Zt,At.width,At.height,0,xt,Lt,At.data);b.generateMipmaps=!1}else $t?(Qt&&e.texStorage2D(i.TEXTURE_2D,Et,Zt,gt.width,gt.height),W&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt.width,gt.height,xt,Lt,gt.data)):e.texImage2D(i.TEXTURE_2D,0,Zt,gt.width,gt.height,0,xt,Lt,gt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){$t&&Qt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Et,Zt,ue[0].width,ue[0].height,gt.depth);for(let st=0,ht=ue.length;st<ht;st++)if(At=ue[st],b.format!==On)if(xt!==null)if($t){if(W)if(b.layerUpdates.size>0){let Tt=Tu(At.width,At.height,b.format,b.type);for(let Pt of b.layerUpdates){let te=At.data.subarray(Pt*Tt/At.data.BYTES_PER_ELEMENT,(Pt+1)*Tt/At.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,Pt,At.width,At.height,1,xt,te)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,At.width,At.height,gt.depth,xt,At.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,st,Zt,At.width,At.height,gt.depth,0,At.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $t?W&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,At.width,At.height,gt.depth,xt,Lt,At.data):e.texImage3D(i.TEXTURE_2D_ARRAY,st,Zt,At.width,At.height,gt.depth,0,xt,Lt,At.data)}else{$t&&Qt&&e.texStorage2D(i.TEXTURE_2D,Et,Zt,ue[0].width,ue[0].height);for(let st=0,ht=ue.length;st<ht;st++)At=ue[st],b.format!==On?xt!==null?$t?W&&e.compressedTexSubImage2D(i.TEXTURE_2D,st,0,0,At.width,At.height,xt,At.data):e.compressedTexImage2D(i.TEXTURE_2D,st,Zt,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$t?W&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,At.width,At.height,xt,Lt,At.data):e.texImage2D(i.TEXTURE_2D,st,Zt,At.width,At.height,0,xt,Lt,At.data)}else if(b.isDataArrayTexture)if($t){if(Qt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Et,Zt,gt.width,gt.height,gt.depth),W)if(b.layerUpdates.size>0){let st=Tu(gt.width,gt.height,b.format,b.type);for(let ht of b.layerUpdates){let Tt=gt.data.subarray(ht*st/gt.data.BYTES_PER_ELEMENT,(ht+1)*st/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ht,gt.width,gt.height,1,xt,Lt,Tt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,xt,Lt,gt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Zt,gt.width,gt.height,gt.depth,0,xt,Lt,gt.data);else if(b.isData3DTexture)$t?(Qt&&e.texStorage3D(i.TEXTURE_3D,Et,Zt,gt.width,gt.height,gt.depth),W&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,xt,Lt,gt.data)):e.texImage3D(i.TEXTURE_3D,0,Zt,gt.width,gt.height,gt.depth,0,xt,Lt,gt.data);else if(b.isFramebufferTexture){if(Qt)if($t)e.texStorage2D(i.TEXTURE_2D,Et,Zt,gt.width,gt.height);else{let st=gt.width,ht=gt.height;for(let Tt=0;Tt<Et;Tt++)e.texImage2D(i.TEXTURE_2D,Tt,Zt,st,ht,0,xt,Lt,null),st>>=1,ht>>=1}}else if(ue.length>0){if($t&&Qt){let st=jt(ue[0]);e.texStorage2D(i.TEXTURE_2D,Et,Zt,st.width,st.height)}for(let st=0,ht=ue.length;st<ht;st++)At=ue[st],$t?W&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,xt,Lt,At):e.texImage2D(i.TEXTURE_2D,st,Zt,xt,Lt,At);b.generateMipmaps=!1}else if($t){if(Qt){let st=jt(gt);e.texStorage2D(i.TEXTURE_2D,Et,Zt,st.width,st.height)}W&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt,Lt,gt)}else e.texImage2D(i.TEXTURE_2D,0,Zt,xt,Lt,gt);m(b)&&p(ct),zt.__version=ot.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function C(I,b,Q){if(b.image.length!==6)return;let ct=J(I,b),ft=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+Q);let ot=n.get(ft);if(ft.version!==ot.__version||ct===!0){e.activeTexture(i.TEXTURE0+Q);let zt=pe.getPrimaries(pe.workingColorSpace),wt=b.colorSpace===Gi?null:pe.getPrimaries(b.colorSpace),kt=b.colorSpace===Gi||zt===wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt);let ae=b.isCompressedTexture||b.image[0].isCompressedTexture,gt=b.image[0]&&b.image[0].isDataTexture,xt=[];for(let ht=0;ht<6;ht++)!ae&&!gt?xt[ht]=x(b.image[ht],!0,s.maxCubemapSize):xt[ht]=gt?b.image[ht].image:b.image[ht],xt[ht]=he(b,xt[ht]);let Lt=xt[0],Zt=r.convert(b.format,b.colorSpace),At=r.convert(b.type),ue=T(b.internalFormat,Zt,At,b.colorSpace),$t=b.isVideoTexture!==!0,Qt=ot.__version===void 0||ct===!0,W=ft.dataReady,Et=B(b,Lt);lt(i.TEXTURE_CUBE_MAP,b);let st;if(ae){$t&&Qt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Et,ue,Lt.width,Lt.height);for(let ht=0;ht<6;ht++){st=xt[ht].mipmaps;for(let Tt=0;Tt<st.length;Tt++){let Pt=st[Tt];b.format!==On?Zt!==null?$t?W&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Tt,0,0,Pt.width,Pt.height,Zt,Pt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Tt,ue,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$t?W&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Tt,0,0,Pt.width,Pt.height,Zt,At,Pt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Tt,ue,Pt.width,Pt.height,0,Zt,At,Pt.data)}}}else{if(st=b.mipmaps,$t&&Qt){st.length>0&&Et++;let ht=jt(xt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Et,ue,ht.width,ht.height)}for(let ht=0;ht<6;ht++)if(gt){$t?W&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,xt[ht].width,xt[ht].height,Zt,At,xt[ht].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,ue,xt[ht].width,xt[ht].height,0,Zt,At,xt[ht].data);for(let Tt=0;Tt<st.length;Tt++){let te=st[Tt].image[ht].image;$t?W&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Tt+1,0,0,te.width,te.height,Zt,At,te.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Tt+1,ue,te.width,te.height,0,Zt,At,te.data)}}else{$t?W&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,Zt,At,xt[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,ue,Zt,At,xt[ht]);for(let Tt=0;Tt<st.length;Tt++){let Pt=st[Tt];$t?W&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Tt+1,0,0,Zt,At,Pt.image[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Tt+1,ue,Zt,At,Pt.image[ht])}}}m(b)&&p(i.TEXTURE_CUBE_MAP),ot.__version=ft.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function N(I,b,Q,ct,ft,ot){let zt=r.convert(Q.format,Q.colorSpace),wt=r.convert(Q.type),kt=T(Q.internalFormat,zt,wt,Q.colorSpace),ae=n.get(b),gt=n.get(Q);if(gt.__renderTarget=b,!ae.__hasExternalTextures){let xt=Math.max(1,b.width>>ot),Lt=Math.max(1,b.height>>ot);ft===i.TEXTURE_3D||ft===i.TEXTURE_2D_ARRAY?e.texImage3D(ft,ot,kt,xt,Lt,b.depth,0,zt,wt,null):e.texImage2D(ft,ot,kt,xt,Lt,0,zt,wt,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),Bt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,ft,gt.__webglTexture,0,Yt(b)):(ft===i.TEXTURE_2D||ft>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ct,ft,gt.__webglTexture,ot),e.bindFramebuffer(i.FRAMEBUFFER,null)}function R(I,b,Q){if(i.bindRenderbuffer(i.RENDERBUFFER,I),b.depthBuffer){let ct=b.depthTexture,ft=ct&&ct.isDepthTexture?ct.type:null,ot=v(b.stencilBuffer,ft),zt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=Yt(b);Bt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt,ot,b.width,b.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt,ot,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ot,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,zt,i.RENDERBUFFER,I)}else{let ct=b.textures;for(let ft=0;ft<ct.length;ft++){let ot=ct[ft],zt=r.convert(ot.format,ot.colorSpace),wt=r.convert(ot.type),kt=T(ot.internalFormat,zt,wt,ot.colorSpace),ae=Yt(b);Q&&Bt(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae,kt,b.width,b.height):Bt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae,kt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,kt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function G(I,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ct=n.get(b.depthTexture);ct.__renderTarget=b,(!ct.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),Y(b.depthTexture,0);let ft=ct.__webglTexture,ot=Yt(b);if(b.depthTexture.format===Gs)Bt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ft,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ft,0);else if(b.depthTexture.format===qs)Bt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ft,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ft,0);else throw new Error("Unknown depthTexture format")}function K(I){let b=n.get(I),Q=I.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==I.depthTexture){let ct=I.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ct){let ft=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ct.removeEventListener("dispose",ft)};ct.addEventListener("dispose",ft),b.__depthDisposeCallback=ft}b.__boundDepthTexture=ct}if(I.depthTexture&&!b.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");G(b.__webglFramebuffer,I)}else if(Q){b.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[ct]),b.__webglDepthbuffer[ct]===void 0)b.__webglDepthbuffer[ct]=i.createRenderbuffer(),R(b.__webglDepthbuffer[ct],I,!1);else{let ft=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=b.__webglDepthbuffer[ct];i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,ot)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),R(b.__webglDepthbuffer,I,!1);else{let ct=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,ft)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function et(I,b,Q){let ct=n.get(I);b!==void 0&&N(ct.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Q!==void 0&&K(I)}function dt(I){let b=I.texture,Q=n.get(I),ct=n.get(b);I.addEventListener("dispose",L);let ft=I.textures,ot=I.isWebGLCubeRenderTarget===!0,zt=ft.length>1;if(zt||(ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture()),ct.__version=b.version,o.memory.textures++),ot){Q.__webglFramebuffer=[];for(let wt=0;wt<6;wt++)if(b.mipmaps&&b.mipmaps.length>0){Q.__webglFramebuffer[wt]=[];for(let kt=0;kt<b.mipmaps.length;kt++)Q.__webglFramebuffer[wt][kt]=i.createFramebuffer()}else Q.__webglFramebuffer[wt]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){Q.__webglFramebuffer=[];for(let wt=0;wt<b.mipmaps.length;wt++)Q.__webglFramebuffer[wt]=i.createFramebuffer()}else Q.__webglFramebuffer=i.createFramebuffer();if(zt)for(let wt=0,kt=ft.length;wt<kt;wt++){let ae=n.get(ft[wt]);ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&Bt(I)===!1){Q.__webglMultisampledFramebuffer=i.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let wt=0;wt<ft.length;wt++){let kt=ft[wt];Q.__webglColorRenderbuffer[wt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Q.__webglColorRenderbuffer[wt]);let ae=r.convert(kt.format,kt.colorSpace),gt=r.convert(kt.type),xt=T(kt.internalFormat,ae,gt,kt.colorSpace,I.isXRRenderTarget===!0),Lt=Yt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt,xt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,Q.__webglColorRenderbuffer[wt])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(Q.__webglDepthRenderbuffer=i.createRenderbuffer(),R(Q.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ot){e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture),lt(i.TEXTURE_CUBE_MAP,b);for(let wt=0;wt<6;wt++)if(b.mipmaps&&b.mipmaps.length>0)for(let kt=0;kt<b.mipmaps.length;kt++)N(Q.__webglFramebuffer[wt][kt],I,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,kt);else N(Q.__webglFramebuffer[wt],I,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0);m(b)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(zt){for(let wt=0,kt=ft.length;wt<kt;wt++){let ae=ft[wt],gt=n.get(ae);e.bindTexture(i.TEXTURE_2D,gt.__webglTexture),lt(i.TEXTURE_2D,ae),N(Q.__webglFramebuffer,I,ae,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,0),m(ae)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let wt=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(wt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(wt,ct.__webglTexture),lt(wt,b),b.mipmaps&&b.mipmaps.length>0)for(let kt=0;kt<b.mipmaps.length;kt++)N(Q.__webglFramebuffer[kt],I,b,i.COLOR_ATTACHMENT0,wt,kt);else N(Q.__webglFramebuffer,I,b,i.COLOR_ATTACHMENT0,wt,0);m(b)&&p(wt),e.unbindTexture()}I.depthBuffer&&K(I)}function it(I){let b=I.textures;for(let Q=0,ct=b.length;Q<ct;Q++){let ft=b[Q];if(m(ft)){let ot=S(I),zt=n.get(ft).__webglTexture;e.bindTexture(ot,zt),p(ot),e.unbindTexture()}}}let Dt=[],z=[];function ce(I){if(I.samples>0){if(Bt(I)===!1){let b=I.textures,Q=I.width,ct=I.height,ft=i.COLOR_BUFFER_BIT,ot=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,zt=n.get(I),wt=b.length>1;if(wt)for(let kt=0;kt<b.length;kt++)e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,zt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let kt=0;kt<b.length;kt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ft|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ft|=i.STENCIL_BUFFER_BIT)),wt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,zt.__webglColorRenderbuffer[kt]);let ae=n.get(b[kt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ae,0)}i.blitFramebuffer(0,0,Q,ct,0,0,Q,ct,ft,i.NEAREST),l===!0&&(Dt.length=0,z.length=0,Dt.push(i.COLOR_ATTACHMENT0+kt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Dt.push(ot),z.push(ot),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,z)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Dt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),wt)for(let kt=0;kt<b.length;kt++){e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.RENDERBUFFER,zt.__webglColorRenderbuffer[kt]);let ae=n.get(b[kt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.TEXTURE_2D,ae,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let b=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Yt(I){return Math.min(s.maxSamples,I.samples)}function Bt(I){let b=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Rt(I){let b=o.render.frame;h.get(I)!==b&&(h.set(I,b),I.update())}function he(I,b){let Q=I.colorSpace,ct=I.format,ft=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Q!==un&&Q!==Gi&&(pe.getTransfer(Q)===Ee?(ct!==On||ft!==Kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),b}function jt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=D,this.setTexture2D=Y,this.setTexture2DArray=Z,this.setTexture3D=ut,this.setTextureCube=nt,this.rebindTextures=et,this.setupRenderTarget=dt,this.updateRenderTargetMipmap=it,this.updateMultisampleRenderTarget=ce,this.setupDepthRenderbuffer=K,this.setupFrameBufferTexture=N,this.useMultisampledRTT=Bt}function O_(i,t){function e(n,s=Gi){let r,o=pe.getTransfer(s);if(n===Kn)return i.UNSIGNED_BYTE;if(n===vc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Mc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===qu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Xu)return i.BYTE;if(n===Yu)return i.SHORT;if(n===Ir)return i.UNSIGNED_SHORT;if(n===yc)return i.INT;if(n===ps)return i.UNSIGNED_INT;if(n===qn)return i.FLOAT;if(n===ys)return i.HALF_FLOAT;if(n===Zu)return i.ALPHA;if(n===Ku)return i.RGB;if(n===On)return i.RGBA;if(n===Ju)return i.LUMINANCE;if(n===$u)return i.LUMINANCE_ALPHA;if(n===Gs)return i.DEPTH_COMPONENT;if(n===qs)return i.DEPTH_STENCIL;if(n===Sc)return i.RED;if(n===bc)return i.RED_INTEGER;if(n===Qu)return i.RG;if(n===Tc)return i.RG_INTEGER;if(n===wc)return i.RGBA_INTEGER;if(n===Ao||n===Eo||n===Ro||n===Co)if(o===Ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ao)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ao)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Co)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===dl||n===pl||n===ml||n===gl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===dl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===pl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ml)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===gl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_l||n===xl||n===yl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===_l||n===xl)return o===Ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===yl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===vl||n===Ml||n===Sl||n===bl||n===Tl||n===wl||n===Al||n===El||n===Rl||n===Cl||n===Il||n===Pl||n===Ll||n===Dl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===vl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ml)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Sl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===bl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Tl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===wl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Al)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===El)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Rl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Cl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Il)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Pl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ll)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Dl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Io||n===Ul||n===Nl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Io)return o===Ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ul)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Nl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===tf||n===kl||n===Ol||n===Fl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Io)return r.COMPRESSED_RED_RGTC1_EXT;if(n===kl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ol)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ys?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Ql=class extends Ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ae=class extends me{constructor(){super(),this.isGroup=!0,this.type="Group"}},F_={type:"move"},Rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(F_)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ae;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},B_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,z_=`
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

}`,tc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new en,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new nn({vertexShader:B_,fragmentShader:z_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new qt(new Tn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ec=class extends Ti{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,x=new tc,m=e.getContextAttributes(),p=null,S=null,T=[],v=[],B=new Ft,P=null,L=new Ze;L.viewport=new ve;let k=new Ze;k.viewport=new ve;let _=[L,k],y=new Ql,E=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(A){let C=T[A];return C===void 0&&(C=new Rr,T[A]=C),C.getTargetRaySpace()},this.getControllerGrip=function(A){let C=T[A];return C===void 0&&(C=new Rr,T[A]=C),C.getGripSpace()},this.getHand=function(A){let C=T[A];return C===void 0&&(C=new Rr,T[A]=C),C.getHandSpace()};function O(A){let C=v.indexOf(A.inputSource);if(C===-1)return;let N=T[C];N!==void 0&&(N.update(A.inputSource,A.frame,c||o),N.dispatchEvent({type:A.type,data:A.inputSource}))}function H(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",Y);for(let A=0;A<T.length;A++){let C=v[A];C!==null&&(v[A]=null,T[A].disconnect(C))}E=null,D=null,x.reset(),t.setRenderTarget(p),d=null,f=null,u=null,s=null,S=null,J.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(B.width,B.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(A){r=A,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(A){a=A,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(A){c=A},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(A){if(s=A,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",H),s.addEventListener("inputsourceschange",Y),m.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(B),s.renderState.layers===void 0){let C={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,C),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new Jn(d.framebufferWidth,d.framebufferHeight,{format:On,type:Kn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let C=null,N=null,R=null;m.depth&&(R=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,C=m.stencil?qs:Gs,N=m.stencil?Ys:ps);let G={colorFormat:e.RGBA8,depthFormat:R,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(G),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),S=new Jn(f.textureWidth,f.textureHeight,{format:On,type:Kn,depthTexture:new Qs(f.textureWidth,f.textureHeight,N,void 0,void 0,void 0,void 0,void 0,void 0,C),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),J.setContext(s),J.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Y(A){for(let C=0;C<A.removed.length;C++){let N=A.removed[C],R=v.indexOf(N);R>=0&&(v[R]=null,T[R].disconnect(N))}for(let C=0;C<A.added.length;C++){let N=A.added[C],R=v.indexOf(N);if(R===-1){for(let K=0;K<T.length;K++)if(K>=v.length){v.push(N),R=K;break}else if(v[K]===null){v[K]=N,R=K;break}if(R===-1)break}let G=T[R];G&&G.connect(N)}}let Z=new F,ut=new F;function nt(A,C,N){Z.setFromMatrixPosition(C.matrixWorld),ut.setFromMatrixPosition(N.matrixWorld);let R=Z.distanceTo(ut),G=C.projectionMatrix.elements,K=N.projectionMatrix.elements,et=G[14]/(G[10]-1),dt=G[14]/(G[10]+1),it=(G[9]+1)/G[5],Dt=(G[9]-1)/G[5],z=(G[8]-1)/G[0],ce=(K[8]+1)/K[0],Yt=et*z,Bt=et*ce,Rt=R/(-z+ce),he=Rt*-z;if(C.matrixWorld.decompose(A.position,A.quaternion,A.scale),A.translateX(he),A.translateZ(Rt),A.matrixWorld.compose(A.position,A.quaternion,A.scale),A.matrixWorldInverse.copy(A.matrixWorld).invert(),G[10]===-1)A.projectionMatrix.copy(C.projectionMatrix),A.projectionMatrixInverse.copy(C.projectionMatrixInverse);else{let jt=et+Rt,I=dt+Rt,b=Yt-he,Q=Bt+(R-he),ct=it*dt/I*jt,ft=Dt*dt/I*jt;A.projectionMatrix.makePerspective(b,Q,ct,ft,jt,I),A.projectionMatrixInverse.copy(A.projectionMatrix).invert()}}function yt(A,C){C===null?A.matrixWorld.copy(A.matrix):A.matrixWorld.multiplyMatrices(C.matrixWorld,A.matrix),A.matrixWorldInverse.copy(A.matrixWorld).invert()}this.updateCamera=function(A){if(s===null)return;let C=A.near,N=A.far;x.texture!==null&&(x.depthNear>0&&(C=x.depthNear),x.depthFar>0&&(N=x.depthFar)),y.near=k.near=L.near=C,y.far=k.far=L.far=N,(E!==y.near||D!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),E=y.near,D=y.far),L.layers.mask=A.layers.mask|2,k.layers.mask=A.layers.mask|4,y.layers.mask=L.layers.mask|k.layers.mask;let R=A.parent,G=y.cameras;yt(y,R);for(let K=0;K<G.length;K++)yt(G[K],R);G.length===2?nt(y,L,k):y.projectionMatrix.copy(L.projectionMatrix),bt(A,y,R)};function bt(A,C,N){N===null?A.matrix.copy(C.matrixWorld):(A.matrix.copy(N.matrixWorld),A.matrix.invert(),A.matrix.multiply(C.matrixWorld)),A.matrix.decompose(A.position,A.quaternion,A.scale),A.updateMatrixWorld(!0),A.projectionMatrix.copy(C.projectionMatrix),A.projectionMatrixInverse.copy(C.projectionMatrixInverse),A.isPerspectiveCamera&&(A.fov=Js*2*Math.atan(1/A.projectionMatrix.elements[5]),A.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(A){l=A,f!==null&&(f.fixedFoveation=A),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=A)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let It=null;function lt(A,C){if(h=C.getViewerPose(c||o),g=C,h!==null){let N=h.views;d!==null&&(t.setRenderTargetFramebuffer(S,d.framebuffer),t.setRenderTarget(S));let R=!1;N.length!==y.cameras.length&&(y.cameras.length=0,R=!0);for(let K=0;K<N.length;K++){let et=N[K],dt=null;if(d!==null)dt=d.getViewport(et);else{let Dt=u.getViewSubImage(f,et);dt=Dt.viewport,K===0&&(t.setRenderTargetTextures(S,Dt.colorTexture,f.ignoreDepthValues?void 0:Dt.depthStencilTexture),t.setRenderTarget(S))}let it=_[K];it===void 0&&(it=new Ze,it.layers.enable(K),it.viewport=new ve,_[K]=it),it.matrix.fromArray(et.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(et.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(dt.x,dt.y,dt.width,dt.height),K===0&&(y.matrix.copy(it.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),R===!0&&y.cameras.push(it)}let G=s.enabledFeatures;if(G&&G.includes("depth-sensing")){let K=u.getDepthInformation(N[0]);K&&K.isValid&&K.texture&&x.init(t,K,s.renderState)}}for(let N=0;N<T.length;N++){let R=v[N],G=T[N];R!==null&&G!==void 0&&G.update(R,C,c||o)}It&&It(A,C),C.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:C}),g=null}let J=new af;J.setAnimationLoop(lt),this.setAnimationLoop=function(A){It=A},this.dispose=function(){}}},cs=new $n,G_=new ne;function V_(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,of(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,S,T,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,S,T):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Sn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Sn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let S=t.get(p),T=S.envMap,v=S.envMapRotation;T&&(m.envMap.value=T,cs.copy(v),cs.x*=-1,cs.y*=-1,cs.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(cs.y*=-1,cs.z*=-1),m.envMapRotation.value.setFromMatrix4(G_.makeRotationFromEuler(cs)),m.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,S,T){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=T*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Sn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let S=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function H_(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,T){let v=T.program;n.uniformBlockBinding(S,v)}function c(S,T){let v=s[S.id];v===void 0&&(g(S),v=h(S),s[S.id]=v,S.addEventListener("dispose",m));let B=T.program;n.updateUBOMapping(S,B);let P=t.render.frame;r[S.id]!==P&&(f(S),r[S.id]=P)}function h(S){let T=u();S.__bindingPointIndex=T;let v=i.createBuffer(),B=S.__size,P=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,B,P),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,v),v}function u(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){let T=s[S.id],v=S.uniforms,B=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let P=0,L=v.length;P<L;P++){let k=Array.isArray(v[P])?v[P]:[v[P]];for(let _=0,y=k.length;_<y;_++){let E=k[_];if(d(E,P,_,B)===!0){let D=E.__offset,O=Array.isArray(E.value)?E.value:[E.value],H=0;for(let Y=0;Y<O.length;Y++){let Z=O[Y],ut=x(Z);typeof Z=="number"||typeof Z=="boolean"?(E.__data[0]=Z,i.bufferSubData(i.UNIFORM_BUFFER,D+H,E.__data)):Z.isMatrix3?(E.__data[0]=Z.elements[0],E.__data[1]=Z.elements[1],E.__data[2]=Z.elements[2],E.__data[3]=0,E.__data[4]=Z.elements[3],E.__data[5]=Z.elements[4],E.__data[6]=Z.elements[5],E.__data[7]=0,E.__data[8]=Z.elements[6],E.__data[9]=Z.elements[7],E.__data[10]=Z.elements[8],E.__data[11]=0):(Z.toArray(E.__data,H),H+=ut.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(S,T,v,B){let P=S.value,L=T+"_"+v;if(B[L]===void 0)return typeof P=="number"||typeof P=="boolean"?B[L]=P:B[L]=P.clone(),!0;{let k=B[L];if(typeof P=="number"||typeof P=="boolean"){if(k!==P)return B[L]=P,!0}else if(k.equals(P)===!1)return k.copy(P),!0}return!1}function g(S){let T=S.uniforms,v=0,B=16;for(let L=0,k=T.length;L<k;L++){let _=Array.isArray(T[L])?T[L]:[T[L]];for(let y=0,E=_.length;y<E;y++){let D=_[y],O=Array.isArray(D.value)?D.value:[D.value];for(let H=0,Y=O.length;H<Y;H++){let Z=O[H],ut=x(Z),nt=v%B,yt=nt%ut.boundary,bt=nt+yt;v+=yt,bt!==0&&B-bt<ut.storage&&(v+=B-bt),D.__data=new Float32Array(ut.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=v,v+=ut.storage}}}let P=v%B;return P>0&&(v+=B-P),S.__size=v,S.__cache={},this}function x(S){let T={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(T.boundary=4,T.storage=4):S.isVector2?(T.boundary=8,T.storage=8):S.isVector3||S.isColor?(T.boundary=16,T.storage=12):S.isVector4?(T.boundary=16,T.storage=16):S.isMatrix3?(T.boundary=48,T.storage=48):S.isMatrix4?(T.boundary=64,T.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),T}function m(S){let T=S.target;T.removeEventListener("dispose",m);let v=o.indexOf(T.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function p(){for(let S in s)i.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var zo=class{constructor(t={}){let{canvas:e=Yd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,S=[],T=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ge,this.toneMapping=Wi,this.toneMappingExposure=1;let v=this,B=!1,P=0,L=0,k=null,_=-1,y=null,E=new ve,D=new ve,O=null,H=new _t(0),Y=0,Z=e.width,ut=e.height,nt=1,yt=null,bt=null,It=new ve(0,0,Z,ut),lt=new ve(0,0,Z,ut),J=!1,A=new Lr,C=!1,N=!1,R=new ne,G=new ne,K=new F,et=new ve,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},it=!1;function Dt(){return k===null?nt:1}let z=n;function ce(M,V){return e.getContext(M,V)}try{let M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",ht,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",Pt,!1),z===null){let V="webgl2";if(z=ce(V,M),z===null)throw ce(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let Yt,Bt,Rt,he,jt,I,b,Q,ct,ft,ot,zt,wt,kt,ae,gt,xt,Lt,Zt,At,ue,$t,Qt,W;function Et(){Yt=new r0(z),Yt.init(),$t=new O_(z,Yt),Bt=new Qg(z,Yt,t,$t),Rt=new U_(z,Yt),Bt.reverseDepthBuffer&&f&&Rt.buffers.depth.setReversed(!0),he=new l0(z),jt=new M_,I=new k_(z,Yt,Rt,jt,Bt,$t,he),b=new e0(v),Q=new s0(v),ct=new mp(z),Qt=new Jg(z,ct),ft=new o0(z,ct,he,Qt),ot=new h0(z,ft,ct,he),Zt=new c0(z,Bt,I),gt=new t0(jt),zt=new v_(v,b,Q,Yt,Bt,Qt,gt),wt=new V_(v,jt),kt=new b_,ae=new C_(Yt),Lt=new Kg(v,b,Q,Rt,ot,d,l),xt=new L_(v,ot,Bt),W=new H_(z,he,Bt,Rt),At=new $g(z,Yt,he),ue=new a0(z,Yt,he),he.programs=zt.programs,v.capabilities=Bt,v.extensions=Yt,v.properties=jt,v.renderLists=kt,v.shadowMap=xt,v.state=Rt,v.info=he}Et();let st=new ec(v,z);this.xr=st,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let M=Yt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Yt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return nt},this.setPixelRatio=function(M){M!==void 0&&(nt=M,this.setSize(Z,ut,!1))},this.getSize=function(M){return M.set(Z,ut)},this.setSize=function(M,V,$=!0){if(st.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Z=M,ut=V,e.width=Math.floor(M*nt),e.height=Math.floor(V*nt),$===!0&&(e.style.width=M+"px",e.style.height=V+"px"),this.setViewport(0,0,M,V)},this.getDrawingBufferSize=function(M){return M.set(Z*nt,ut*nt).floor()},this.setDrawingBufferSize=function(M,V,$){Z=M,ut=V,nt=$,e.width=Math.floor(M*$),e.height=Math.floor(V*$),this.setViewport(0,0,M,V)},this.getCurrentViewport=function(M){return M.copy(E)},this.getViewport=function(M){return M.copy(It)},this.setViewport=function(M,V,$,tt){M.isVector4?It.set(M.x,M.y,M.z,M.w):It.set(M,V,$,tt),Rt.viewport(E.copy(It).multiplyScalar(nt).round())},this.getScissor=function(M){return M.copy(lt)},this.setScissor=function(M,V,$,tt){M.isVector4?lt.set(M.x,M.y,M.z,M.w):lt.set(M,V,$,tt),Rt.scissor(D.copy(lt).multiplyScalar(nt).round())},this.getScissorTest=function(){return J},this.setScissorTest=function(M){Rt.setScissorTest(J=M)},this.setOpaqueSort=function(M){yt=M},this.setTransparentSort=function(M){bt=M},this.getClearColor=function(M){return M.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor.apply(Lt,arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha.apply(Lt,arguments)},this.clear=function(M=!0,V=!0,$=!0){let tt=0;if(M){let j=!1;if(k!==null){let mt=k.texture.format;j=mt===wc||mt===Tc||mt===bc}if(j){let mt=k.texture.type,Ut=mt===Kn||mt===ps||mt===Ir||mt===Ys||mt===vc||mt===Mc,Gt=Lt.getClearColor(),Vt=Lt.getClearAlpha(),ee=Gt.r,ie=Gt.g,Ht=Gt.b;Ut?(g[0]=ee,g[1]=ie,g[2]=Ht,g[3]=Vt,z.clearBufferuiv(z.COLOR,0,g)):(x[0]=ee,x[1]=ie,x[2]=Ht,x[3]=Vt,z.clearBufferiv(z.COLOR,0,x))}else tt|=z.COLOR_BUFFER_BIT}V&&(tt|=z.DEPTH_BUFFER_BIT),$&&(tt|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ht,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),kt.dispose(),ae.dispose(),jt.dispose(),b.dispose(),Q.dispose(),ot.dispose(),Qt.dispose(),W.dispose(),zt.dispose(),st.dispose(),st.removeEventListener("sessionstart",fr),st.removeEventListener("sessionend",U),q.stop()};function ht(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),B=!0}function Tt(){console.log("THREE.WebGLRenderer: Context Restored."),B=!1;let M=he.autoReset,V=xt.enabled,$=xt.autoUpdate,tt=xt.needsUpdate,j=xt.type;Et(),he.autoReset=M,xt.enabled=V,xt.autoUpdate=$,xt.needsUpdate=tt,xt.type=j}function Pt(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function te(M){let V=M.target;V.removeEventListener("dispose",te),Ie(V)}function Ie(M){We(M),jt.remove(M)}function We(M){let V=jt.get(M).programs;V!==void 0&&(V.forEach(function($){zt.releaseProgram($)}),M.isShaderMaterial&&zt.releaseShaderCache(M))}this.renderBufferDirect=function(M,V,$,tt,j,mt){V===null&&(V=dt);let Ut=j.isMesh&&j.matrixWorld.determinant()<0,Gt=vt(M,V,$,tt,j);Rt.setMaterial(tt,Ut);let Vt=$.index,ee=1;if(tt.wireframe===!0){if(Vt=ft.getWireframeAttribute($),Vt===void 0)return;ee=2}let ie=$.drawRange,Ht=$.attributes.position,_e=ie.start*ee,Pe=(ie.start+ie.count)*ee;mt!==null&&(_e=Math.max(_e,mt.start*ee),Pe=Math.min(Pe,(mt.start+mt.count)*ee)),Vt!==null?(_e=Math.max(_e,0),Pe=Math.min(Pe,Vt.count)):Ht!=null&&(_e=Math.max(_e,0),Pe=Math.min(Pe,Ht.count));let De=Pe-_e;if(De<0||De===1/0)return;Qt.setup(j,tt,Gt,$,Vt);let vn,Me=At;if(Vt!==null&&(vn=ct.get(Vt),Me=ue,Me.setIndex(vn)),j.isMesh)tt.wireframe===!0?(Rt.setLineWidth(tt.wireframeLinewidth*Dt()),Me.setMode(z.LINES)):Me.setMode(z.TRIANGLES);else if(j.isLine){let Xt=tt.linewidth;Xt===void 0&&(Xt=1),Rt.setLineWidth(Xt*Dt()),j.isLineSegments?Me.setMode(z.LINES):j.isLineLoop?Me.setMode(z.LINE_LOOP):Me.setMode(z.LINE_STRIP)}else j.isPoints?Me.setMode(z.POINTS):j.isSprite&&Me.setMode(z.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)Me.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(Yt.get("WEBGL_multi_draw"))Me.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let Xt=j._multiDrawStarts,fi=j._multiDrawCounts,Se=j._multiDrawCount,Hn=Vt?ct.get(Vt).bytesPerElement:1,Ss=jt.get(tt).currentProgram.getUniforms();for(let An=0;An<Se;An++)Ss.setValue(z,"_gl_DrawID",An),Me.render(Xt[An]/Hn,fi[An])}else if(j.isInstancedMesh)Me.renderInstances(_e,De,j.count);else if($.isInstancedBufferGeometry){let Xt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,fi=Math.min($.instanceCount,Xt);Me.renderInstances(_e,De,fi)}else Me.render(_e,De)};function ge(M,V,$){M.transparent===!0&&M.side===Ne&&M.forceSinglePass===!1?(M.side=Sn,M.needsUpdate=!0,Nt(M,V,$),M.side=ri,M.needsUpdate=!0,Nt(M,V,$),M.side=Ne):Nt(M,V,$)}this.compile=function(M,V,$=null){$===null&&($=M),p=ae.get($),p.init(V),T.push(p),$.traverseVisible(function(j){j.isLight&&j.layers.test(V.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),M!==$&&M.traverseVisible(function(j){j.isLight&&j.layers.test(V.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),p.setupLights();let tt=new Set;return M.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let mt=j.material;if(mt)if(Array.isArray(mt))for(let Ut=0;Ut<mt.length;Ut++){let Gt=mt[Ut];ge(Gt,$,j),tt.add(Gt)}else ge(mt,$,j),tt.add(mt)}),T.pop(),p=null,tt},this.compileAsync=function(M,V,$=null){let tt=this.compile(M,V,$);return new Promise(j=>{function mt(){if(tt.forEach(function(Ut){jt.get(Ut).currentProgram.isReady()&&tt.delete(Ut)}),tt.size===0){j(M);return}setTimeout(mt,10)}Yt.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let xn=null;function yn(M){xn&&xn(M)}function fr(){q.stop()}function U(){q.start()}let q=new af;q.setAnimationLoop(yn),typeof self<"u"&&q.setContext(self),this.setAnimationLoop=function(M){xn=M,st.setAnimationLoop(M),M===null?q.stop():q.start()},st.addEventListener("sessionstart",fr),st.addEventListener("sessionend",U),this.render=function(M,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(st.cameraAutoUpdate===!0&&st.updateCamera(V),V=st.getCamera()),M.isScene===!0&&M.onBeforeRender(v,M,V,k),p=ae.get(M,T.length),p.init(V),T.push(p),G.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),A.setFromProjectionMatrix(G),N=this.localClippingEnabled,C=gt.init(this.clippingPlanes,N),m=kt.get(M,S.length),m.init(),S.push(m),st.enabled===!0&&st.isPresenting===!0){let mt=v.xr.getDepthSensingMesh();mt!==null&&w(mt,V,-1/0,v.sortObjects)}w(M,V,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(yt,bt),it=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,it&&Lt.addToRenderList(m,M),this.info.render.frame++,C===!0&&gt.beginShadows();let $=p.state.shadowsArray;xt.render($,M,V),C===!0&&gt.endShadows(),this.info.autoReset===!0&&this.info.reset();let tt=m.opaque,j=m.transmissive;if(p.setupLights(),V.isArrayCamera){let mt=V.cameras;if(j.length>0)for(let Ut=0,Gt=mt.length;Ut<Gt;Ut++){let Vt=mt[Ut];pt(tt,j,M,Vt)}it&&Lt.render(M);for(let Ut=0,Gt=mt.length;Ut<Gt;Ut++){let Vt=mt[Ut];X(m,M,Vt,Vt.viewport)}}else j.length>0&&pt(tt,j,M,V),it&&Lt.render(M),X(m,M,V);k!==null&&(I.updateMultisampleRenderTarget(k),I.updateRenderTargetMipmap(k)),M.isScene===!0&&M.onAfterRender(v,M,V),Qt.resetDefaultState(),_=-1,y=null,T.pop(),T.length>0?(p=T[T.length-1],C===!0&&gt.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function w(M,V,$,tt){if(M.visible===!1)return;if(M.layers.test(V.layers)){if(M.isGroup)$=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(V);else if(M.isLight)p.pushLight(M),M.castShadow&&p.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||A.intersectsSprite(M)){tt&&et.setFromMatrixPosition(M.matrixWorld).applyMatrix4(G);let Ut=ot.update(M),Gt=M.material;Gt.visible&&m.push(M,Ut,Gt,$,et.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||A.intersectsObject(M))){let Ut=ot.update(M),Gt=M.material;if(tt&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),et.copy(M.boundingSphere.center)):(Ut.boundingSphere===null&&Ut.computeBoundingSphere(),et.copy(Ut.boundingSphere.center)),et.applyMatrix4(M.matrixWorld).applyMatrix4(G)),Array.isArray(Gt)){let Vt=Ut.groups;for(let ee=0,ie=Vt.length;ee<ie;ee++){let Ht=Vt[ee],_e=Gt[Ht.materialIndex];_e&&_e.visible&&m.push(M,Ut,_e,$,et.z,Ht)}}else Gt.visible&&m.push(M,Ut,Gt,$,et.z,null)}}let mt=M.children;for(let Ut=0,Gt=mt.length;Ut<Gt;Ut++)w(mt[Ut],V,$,tt)}function X(M,V,$,tt){let j=M.opaque,mt=M.transmissive,Ut=M.transparent;p.setupLightsView($),C===!0&&gt.setGlobalState(v.clippingPlanes,$),tt&&Rt.viewport(E.copy(tt)),j.length>0&&at(j,V,$),mt.length>0&&at(mt,V,$),Ut.length>0&&at(Ut,V,$),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function pt(M,V,$,tt){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[tt.id]===void 0&&(p.state.transmissionRenderTarget[tt.id]=new Jn(1,1,{generateMipmaps:!0,type:Yt.has("EXT_color_buffer_half_float")||Yt.has("EXT_color_buffer_float")?ys:Kn,minFilter:si,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pe.workingColorSpace}));let mt=p.state.transmissionRenderTarget[tt.id],Ut=tt.viewport||E;mt.setSize(Ut.z,Ut.w);let Gt=v.getRenderTarget();v.setRenderTarget(mt),v.getClearColor(H),Y=v.getClearAlpha(),Y<1&&v.setClearColor(16777215,.5),v.clear(),it&&Lt.render($);let Vt=v.toneMapping;v.toneMapping=Wi;let ee=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),p.setupLightsView(tt),C===!0&&gt.setGlobalState(v.clippingPlanes,tt),at(M,$,tt),I.updateMultisampleRenderTarget(mt),I.updateRenderTargetMipmap(mt),Yt.has("WEBGL_multisampled_render_to_texture")===!1){let ie=!1;for(let Ht=0,_e=V.length;Ht<_e;Ht++){let Pe=V[Ht],De=Pe.object,vn=Pe.geometry,Me=Pe.material,Xt=Pe.group;if(Me.side===Ne&&De.layers.test(tt.layers)){let fi=Me.side;Me.side=Sn,Me.needsUpdate=!0,rt(De,$,tt,vn,Me,Xt),Me.side=fi,Me.needsUpdate=!0,ie=!0}}ie===!0&&(I.updateMultisampleRenderTarget(mt),I.updateRenderTargetMipmap(mt))}v.setRenderTarget(Gt),v.setClearColor(H,Y),ee!==void 0&&(tt.viewport=ee),v.toneMapping=Vt}function at(M,V,$){let tt=V.isScene===!0?V.overrideMaterial:null;for(let j=0,mt=M.length;j<mt;j++){let Ut=M[j],Gt=Ut.object,Vt=Ut.geometry,ee=tt===null?Ut.material:tt,ie=Ut.group;Gt.layers.test($.layers)&&rt(Gt,V,$,Vt,ee,ie)}}function rt(M,V,$,tt,j,mt){M.onBeforeRender(v,V,$,tt,j,mt),M.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),j.onBeforeRender(v,V,$,tt,M,mt),j.transparent===!0&&j.side===Ne&&j.forceSinglePass===!1?(j.side=Sn,j.needsUpdate=!0,v.renderBufferDirect($,V,tt,j,M,mt),j.side=ri,j.needsUpdate=!0,v.renderBufferDirect($,V,tt,j,M,mt),j.side=Ne):v.renderBufferDirect($,V,tt,j,M,mt),M.onAfterRender(v,V,$,tt,j,mt)}function Nt(M,V,$){V.isScene!==!0&&(V=dt);let tt=jt.get(M),j=p.state.lights,mt=p.state.shadowsArray,Ut=j.state.version,Gt=zt.getParameters(M,j.state,mt,V,$),Vt=zt.getProgramCacheKey(Gt),ee=tt.programs;tt.environment=M.isMeshStandardMaterial?V.environment:null,tt.fog=V.fog,tt.envMap=(M.isMeshStandardMaterial?Q:b).get(M.envMap||tt.environment),tt.envMapRotation=tt.environment!==null&&M.envMap===null?V.environmentRotation:M.envMapRotation,ee===void 0&&(M.addEventListener("dispose",te),ee=new Map,tt.programs=ee);let ie=ee.get(Vt);if(ie!==void 0){if(tt.currentProgram===ie&&tt.lightsStateVersion===Ut)return Mt(M,Gt),ie}else Gt.uniforms=zt.getUniforms(M),M.onBeforeCompile(Gt,v),ie=zt.acquireProgram(Gt,Vt),ee.set(Vt,ie),tt.uniforms=Gt.uniforms;let Ht=tt.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Ht.clippingPlanes=gt.uniform),Mt(M,Gt),tt.needsLights=de(M),tt.lightsStateVersion=Ut,tt.needsLights&&(Ht.ambientLightColor.value=j.state.ambient,Ht.lightProbe.value=j.state.probe,Ht.directionalLights.value=j.state.directional,Ht.directionalLightShadows.value=j.state.directionalShadow,Ht.spotLights.value=j.state.spot,Ht.spotLightShadows.value=j.state.spotShadow,Ht.rectAreaLights.value=j.state.rectArea,Ht.ltc_1.value=j.state.rectAreaLTC1,Ht.ltc_2.value=j.state.rectAreaLTC2,Ht.pointLights.value=j.state.point,Ht.pointLightShadows.value=j.state.pointShadow,Ht.hemisphereLights.value=j.state.hemi,Ht.directionalShadowMap.value=j.state.directionalShadowMap,Ht.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Ht.spotShadowMap.value=j.state.spotShadowMap,Ht.spotLightMatrix.value=j.state.spotLightMatrix,Ht.spotLightMap.value=j.state.spotLightMap,Ht.pointShadowMap.value=j.state.pointShadowMap,Ht.pointShadowMatrix.value=j.state.pointShadowMatrix),tt.currentProgram=ie,tt.uniformsList=null,ie}function St(M){if(M.uniformsList===null){let V=M.currentProgram.getUniforms();M.uniformsList=Hs.seqWithValue(V.seq,M.uniforms)}return M.uniformsList}function Mt(M,V){let $=jt.get(M);$.outputColorSpace=V.outputColorSpace,$.batching=V.batching,$.batchingColor=V.batchingColor,$.instancing=V.instancing,$.instancingColor=V.instancingColor,$.instancingMorph=V.instancingMorph,$.skinning=V.skinning,$.morphTargets=V.morphTargets,$.morphNormals=V.morphNormals,$.morphColors=V.morphColors,$.morphTargetsCount=V.morphTargetsCount,$.numClippingPlanes=V.numClippingPlanes,$.numIntersection=V.numClipIntersection,$.vertexAlphas=V.vertexAlphas,$.vertexTangents=V.vertexTangents,$.toneMapping=V.toneMapping}function vt(M,V,$,tt,j){V.isScene!==!0&&(V=dt),I.resetTextureUnits();let mt=V.fog,Ut=tt.isMeshStandardMaterial?V.environment:null,Gt=k===null?v.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:un,Vt=(tt.isMeshStandardMaterial?Q:b).get(tt.envMap||Ut),ee=tt.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,ie=!!$.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),Ht=!!$.morphAttributes.position,_e=!!$.morphAttributes.normal,Pe=!!$.morphAttributes.color,De=Wi;tt.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(De=v.toneMapping);let vn=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Me=vn!==void 0?vn.length:0,Xt=jt.get(tt),fi=p.state.lights;if(C===!0&&(N===!0||M!==y)){let Nn=M===y&&tt.id===_;gt.setState(tt,M,Nn)}let Se=!1;tt.version===Xt.__version?(Xt.needsLights&&Xt.lightsStateVersion!==fi.state.version||Xt.outputColorSpace!==Gt||j.isBatchedMesh&&Xt.batching===!1||!j.isBatchedMesh&&Xt.batching===!0||j.isBatchedMesh&&Xt.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&Xt.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&Xt.instancing===!1||!j.isInstancedMesh&&Xt.instancing===!0||j.isSkinnedMesh&&Xt.skinning===!1||!j.isSkinnedMesh&&Xt.skinning===!0||j.isInstancedMesh&&Xt.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Xt.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Xt.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Xt.instancingMorph===!1&&j.morphTexture!==null||Xt.envMap!==Vt||tt.fog===!0&&Xt.fog!==mt||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==gt.numPlanes||Xt.numIntersection!==gt.numIntersection)||Xt.vertexAlphas!==ee||Xt.vertexTangents!==ie||Xt.morphTargets!==Ht||Xt.morphNormals!==_e||Xt.morphColors!==Pe||Xt.toneMapping!==De||Xt.morphTargetsCount!==Me)&&(Se=!0):(Se=!0,Xt.__version=tt.version);let Hn=Xt.currentProgram;Se===!0&&(Hn=Nt(tt,V,j));let Ss=!1,An=!1,dr=!1,Ue=Hn.getUniforms(),ni=Xt.uniforms;if(Rt.useProgram(Hn.program)&&(Ss=!0,An=!0,dr=!0),tt.id!==_&&(_=tt.id,An=!0),Ss||y!==M){Rt.buffers.depth.getReversed()?(R.copy(M.projectionMatrix),Zd(R),Kd(R),Ue.setValue(z,"projectionMatrix",R)):Ue.setValue(z,"projectionMatrix",M.projectionMatrix),Ue.setValue(z,"viewMatrix",M.matrixWorldInverse);let Di=Ue.map.cameraPosition;Di!==void 0&&Di.setValue(z,K.setFromMatrixPosition(M.matrixWorld)),Bt.logarithmicDepthBuffer&&Ue.setValue(z,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&Ue.setValue(z,"isOrthographic",M.isOrthographicCamera===!0),y!==M&&(y=M,An=!0,dr=!0)}if(j.isSkinnedMesh){Ue.setOptional(z,j,"bindMatrix"),Ue.setOptional(z,j,"bindMatrixInverse");let Nn=j.skeleton;Nn&&(Nn.boneTexture===null&&Nn.computeBoneTexture(),Ue.setValue(z,"boneTexture",Nn.boneTexture,I))}j.isBatchedMesh&&(Ue.setOptional(z,j,"batchingTexture"),Ue.setValue(z,"batchingTexture",j._matricesTexture,I),Ue.setOptional(z,j,"batchingIdTexture"),Ue.setValue(z,"batchingIdTexture",j._indirectTexture,I),Ue.setOptional(z,j,"batchingColorTexture"),j._colorsTexture!==null&&Ue.setValue(z,"batchingColorTexture",j._colorsTexture,I));let pr=$.morphAttributes;if((pr.position!==void 0||pr.normal!==void 0||pr.color!==void 0)&&Zt.update(j,$,Hn),(An||Xt.receiveShadow!==j.receiveShadow)&&(Xt.receiveShadow=j.receiveShadow,Ue.setValue(z,"receiveShadow",j.receiveShadow)),tt.isMeshGouraudMaterial&&tt.envMap!==null&&(ni.envMap.value=Vt,ni.flipEnvMap.value=Vt.isCubeTexture&&Vt.isRenderTargetTexture===!1?-1:1),tt.isMeshStandardMaterial&&tt.envMap===null&&V.environment!==null&&(ni.envMapIntensity.value=V.environmentIntensity),An&&(Ue.setValue(z,"toneMappingExposure",v.toneMappingExposure),Xt.needsLights&&Ot(ni,dr),mt&&tt.fog===!0&&wt.refreshFogUniforms(ni,mt),wt.refreshMaterialUniforms(ni,tt,nt,ut,p.state.transmissionRenderTarget[M.id]),Hs.upload(z,St(Xt),ni,I)),tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(Hs.upload(z,St(Xt),ni,I),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&Ue.setValue(z,"center",j.center),Ue.setValue(z,"modelViewMatrix",j.modelViewMatrix),Ue.setValue(z,"normalMatrix",j.normalMatrix),Ue.setValue(z,"modelMatrix",j.matrixWorld),tt.isShaderMaterial||tt.isRawShaderMaterial){let Nn=tt.uniformsGroups;for(let Di=0,Ui=Nn.length;Di<Ui;Di++){let bh=Nn[Di];W.update(bh,Hn),W.bind(bh,Hn)}}return Hn}function Ot(M,V){M.ambientLightColor.needsUpdate=V,M.lightProbe.needsUpdate=V,M.directionalLights.needsUpdate=V,M.directionalLightShadows.needsUpdate=V,M.pointLights.needsUpdate=V,M.pointLightShadows.needsUpdate=V,M.spotLights.needsUpdate=V,M.spotLightShadows.needsUpdate=V,M.rectAreaLights.needsUpdate=V,M.hemisphereLights.needsUpdate=V}function de(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(M,V,$){jt.get(M.texture).__webglTexture=V,jt.get(M.depthTexture).__webglTexture=$;let tt=jt.get(M);tt.__hasExternalTextures=!0,tt.__autoAllocateDepthBuffer=$===void 0,tt.__autoAllocateDepthBuffer||Yt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),tt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(M,V){let $=jt.get(M);$.__webglFramebuffer=V,$.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(M,V=0,$=0){k=M,P=V,L=$;let tt=!0,j=null,mt=!1,Ut=!1;if(M){let Vt=jt.get(M);if(Vt.__useDefaultFramebuffer!==void 0)Rt.bindFramebuffer(z.FRAMEBUFFER,null),tt=!1;else if(Vt.__webglFramebuffer===void 0)I.setupRenderTarget(M);else if(Vt.__hasExternalTextures)I.rebindTextures(M,jt.get(M.texture).__webglTexture,jt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Ht=M.depthTexture;if(Vt.__boundDepthTexture!==Ht){if(Ht!==null&&jt.has(Ht)&&(M.width!==Ht.image.width||M.height!==Ht.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(M)}}let ee=M.texture;(ee.isData3DTexture||ee.isDataArrayTexture||ee.isCompressedArrayTexture)&&(Ut=!0);let ie=jt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(ie[V])?j=ie[V][$]:j=ie[V],mt=!0):M.samples>0&&I.useMultisampledRTT(M)===!1?j=jt.get(M).__webglMultisampledFramebuffer:Array.isArray(ie)?j=ie[$]:j=ie,E.copy(M.viewport),D.copy(M.scissor),O=M.scissorTest}else E.copy(It).multiplyScalar(nt).floor(),D.copy(lt).multiplyScalar(nt).floor(),O=J;if(Rt.bindFramebuffer(z.FRAMEBUFFER,j)&&tt&&Rt.drawBuffers(M,j),Rt.viewport(E),Rt.scissor(D),Rt.setScissorTest(O),mt){let Vt=jt.get(M.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+V,Vt.__webglTexture,$)}else if(Ut){let Vt=jt.get(M.texture),ee=V||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,Vt.__webglTexture,$||0,ee)}_=-1},this.readRenderTargetPixels=function(M,V,$,tt,j,mt,Ut){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Gt=jt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ut!==void 0&&(Gt=Gt[Ut]),Gt){Rt.bindFramebuffer(z.FRAMEBUFFER,Gt);try{let Vt=M.texture,ee=Vt.format,ie=Vt.type;if(!Bt.textureFormatReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Bt.textureTypeReadable(ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=M.width-tt&&$>=0&&$<=M.height-j&&z.readPixels(V,$,tt,j,$t.convert(ee),$t.convert(ie),mt)}finally{let Vt=k!==null?jt.get(k).__webglFramebuffer:null;Rt.bindFramebuffer(z.FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(M,V,$,tt,j,mt,Ut){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Gt=jt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ut!==void 0&&(Gt=Gt[Ut]),Gt){let Vt=M.texture,ee=Vt.format,ie=Vt.type;if(!Bt.textureFormatReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Bt.textureTypeReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=M.width-tt&&$>=0&&$<=M.height-j){Rt.bindFramebuffer(z.FRAMEBUFFER,Gt);let Ht=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Ht),z.bufferData(z.PIXEL_PACK_BUFFER,mt.byteLength,z.STREAM_READ),z.readPixels(V,$,tt,j,$t.convert(ee),$t.convert(ie),0);let _e=k!==null?jt.get(k).__webglFramebuffer:null;Rt.bindFramebuffer(z.FRAMEBUFFER,_e);let Pe=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await qd(z,Pe,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Ht),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,mt),z.deleteBuffer(Ht),z.deleteSync(Pe),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(M,V=null,$=0){M.isTexture!==!0&&(br("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,M=arguments[1]);let tt=Math.pow(2,-$),j=Math.floor(M.image.width*tt),mt=Math.floor(M.image.height*tt),Ut=V!==null?V.x:0,Gt=V!==null?V.y:0;I.setTexture2D(M,0),z.copyTexSubImage2D(z.TEXTURE_2D,$,0,0,Ut,Gt,j,mt),Rt.unbindTexture()},this.copyTextureToTexture=function(M,V,$=null,tt=null,j=0){M.isTexture!==!0&&(br("WebGLRenderer: copyTextureToTexture function signature has changed."),tt=arguments[0]||null,M=arguments[1],V=arguments[2],j=arguments[3]||0,$=null);let mt,Ut,Gt,Vt,ee,ie,Ht,_e,Pe,De=M.isCompressedTexture?M.mipmaps[j]:M.image;$!==null?(mt=$.max.x-$.min.x,Ut=$.max.y-$.min.y,Gt=$.isBox3?$.max.z-$.min.z:1,Vt=$.min.x,ee=$.min.y,ie=$.isBox3?$.min.z:0):(mt=De.width,Ut=De.height,Gt=De.depth||1,Vt=0,ee=0,ie=0),tt!==null?(Ht=tt.x,_e=tt.y,Pe=tt.z):(Ht=0,_e=0,Pe=0);let vn=$t.convert(V.format),Me=$t.convert(V.type),Xt;V.isData3DTexture?(I.setTexture3D(V,0),Xt=z.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(I.setTexture2DArray(V,0),Xt=z.TEXTURE_2D_ARRAY):(I.setTexture2D(V,0),Xt=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,V.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,V.unpackAlignment);let fi=z.getParameter(z.UNPACK_ROW_LENGTH),Se=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Hn=z.getParameter(z.UNPACK_SKIP_PIXELS),Ss=z.getParameter(z.UNPACK_SKIP_ROWS),An=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,De.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,De.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Vt),z.pixelStorei(z.UNPACK_SKIP_ROWS,ee),z.pixelStorei(z.UNPACK_SKIP_IMAGES,ie);let dr=M.isDataArrayTexture||M.isData3DTexture,Ue=V.isDataArrayTexture||V.isData3DTexture;if(M.isRenderTargetTexture||M.isDepthTexture){let ni=jt.get(M),pr=jt.get(V),Nn=jt.get(ni.__renderTarget),Di=jt.get(pr.__renderTarget);Rt.bindFramebuffer(z.READ_FRAMEBUFFER,Nn.__webglFramebuffer),Rt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Di.__webglFramebuffer);for(let Ui=0;Ui<Gt;Ui++)dr&&z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,jt.get(M).__webglTexture,j,ie+Ui),M.isDepthTexture?(Ue&&z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,jt.get(V).__webglTexture,j,Pe+Ui),z.blitFramebuffer(Vt,ee,mt,Ut,Ht,_e,mt,Ut,z.DEPTH_BUFFER_BIT,z.NEAREST)):Ue?z.copyTexSubImage3D(Xt,j,Ht,_e,Pe+Ui,Vt,ee,mt,Ut):z.copyTexSubImage2D(Xt,j,Ht,_e,Pe+Ui,Vt,ee,mt,Ut);Rt.bindFramebuffer(z.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Ue?M.isDataTexture||M.isData3DTexture?z.texSubImage3D(Xt,j,Ht,_e,Pe,mt,Ut,Gt,vn,Me,De.data):V.isCompressedArrayTexture?z.compressedTexSubImage3D(Xt,j,Ht,_e,Pe,mt,Ut,Gt,vn,De.data):z.texSubImage3D(Xt,j,Ht,_e,Pe,mt,Ut,Gt,vn,Me,De):M.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,j,Ht,_e,mt,Ut,vn,Me,De.data):M.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,j,Ht,_e,De.width,De.height,vn,De.data):z.texSubImage2D(z.TEXTURE_2D,j,Ht,_e,mt,Ut,vn,Me,De);z.pixelStorei(z.UNPACK_ROW_LENGTH,fi),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Se),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Hn),z.pixelStorei(z.UNPACK_SKIP_ROWS,Ss),z.pixelStorei(z.UNPACK_SKIP_IMAGES,An),j===0&&V.generateMipmaps&&z.generateMipmap(Xt),Rt.unbindTexture()},this.copyTextureToTexture3D=function(M,V,$=null,tt=null,j=0){return M.isTexture!==!0&&(br("WebGLRenderer: copyTextureToTexture3D function signature has changed."),$=arguments[0]||null,tt=arguments[1]||null,M=arguments[2],V=arguments[3],j=arguments[4]||0),br('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(M,V,$,tt,j)},this.initRenderTarget=function(M){jt.get(M).__webglFramebuffer===void 0&&I.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?I.setTextureCube(M,0):M.isData3DTexture?I.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?I.setTexture2DArray(M,0):I.setTexture2D(M,0),Rt.unbindTexture()},this.resetState=function(){P=0,L=0,k=null,Rt.reset(),Qt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}},Go=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new _t(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var tr=class extends me{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $n,this.environmentIntensity=1,this.environmentRotation=new $n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Dr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Bl,this.updateRanges=[],this.version=0,this.uuid=Zn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},dn=new F,Ur=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix4(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyNormalMatrix(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.transformDirection(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Yn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=we(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Yn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Yn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Yn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Yn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=we(e,this.array),n=we(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=we(e,this.array),n=we(n,this.array),s=we(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=we(e,this.array),n=we(n,this.array),s=we(s,this.array),r=we(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ke(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var wu=new F,Au=new ve,Eu=new ve,W_=new F,Ru=new ne,xo=new F,qa=new In,Cu=new ne,Za=new ji,Vo=class extends qt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Rh,this.bindMatrix=new ne,this.bindMatrixInverse=new ne,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Fn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,xo),this.boundingBox.expandByPoint(xo)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new In),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,xo),this.boundingSphere.expandByPoint(xo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qa.copy(this.boundingSphere),qa.applyMatrix4(s),t.ray.intersectsSphere(qa)!==!1&&(Cu.copy(s).invert(),Za.copy(t.ray).applyMatrix4(Cu),!(this.boundingBox!==null&&Za.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Za)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ve,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Rh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===yd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Au.fromBufferAttribute(s.attributes.skinIndex,t),Eu.fromBufferAttribute(s.attributes.skinWeight,t),wu.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=Eu.getComponent(r);if(o!==0){let a=Au.getComponent(r);Ru.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(W_.copy(wu).applyMatrix4(Ru),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},Nr=class extends me{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ho=class extends en{constructor(t=null,e=1,n=1,s,r,o,a,l,c=hn,h=hn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Iu=new ne,j_=new ne,Wo=class i{constructor(t=[],e=[]){this.uuid=Zn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ne)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new ne;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:j_;Iu.multiplyMatrices(a,e[r]),Iu.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Ho(e,t,t,On,qn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Nr),this.bones.push(o),this.boneInverses.push(new ne().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},ms=class extends ke{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Os=new ne,Pu=new ne,yo=[],Lu=new Fn,X_=new ne,yr=new qt,vr=new In,sn=class extends qt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ms(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,X_)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Fn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Os),Lu.copy(t.boundingBox).applyMatrix4(Os),this.boundingBox.union(Lu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new In),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Os),vr.copy(t.boundingSphere).applyMatrix4(Os),this.boundingSphere.union(vr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(yr.geometry=this.geometry,yr.material=this.material,yr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vr.copy(this.boundingSphere),vr.applyMatrix4(n),t.ray.intersectsSphere(vr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Os),Pu.multiplyMatrices(n,Os),yr.matrixWorld=Pu,yr.raycast(t,yo);for(let o=0,a=yo.length;o<a;o++){let l=yo[o];l.instanceId=r,l.object=this,e.push(l)}yo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ms(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ho(new Float32Array(s*this.count),s,this.count,Sc,qn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var kr=class extends bn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new _t(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},jo=new F,Xo=new F,Du=new ne,Mr=new ji,vo=new In,Ka=new F,Uu=new F,er=class extends me{constructor(t=new Te,e=new kr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)jo.fromBufferAttribute(e,s-1),Xo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=jo.distanceTo(Xo);t.setAttribute("lineDistance",new Kt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vo.copy(n.boundingSphere),vo.applyMatrix4(s),vo.radius+=r,t.ray.intersectsSphere(vo)===!1)return;Du.copy(s).invert(),Mr.copy(t.ray).applyMatrix4(Du);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=c){let p=h.getX(x),S=h.getX(x+1),T=Mo(this,t,Mr,l,p,S);T&&e.push(T)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(d),p=Mo(this,t,Mr,l,x,m);p&&e.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=c){let p=Mo(this,t,Mr,l,x,x+1);p&&e.push(p)}if(this.isLineLoop){let x=Mo(this,t,Mr,l,g-1,d);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Mo(i,t,e,n,s,r){let o=i.geometry.attributes.position;if(jo.fromBufferAttribute(o,s),Xo.fromBufferAttribute(o,r),e.distanceSqToSegment(jo,Xo,Ka,Uu)>n)return;Ka.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Ka);if(!(l<t.near||l>t.far))return{distance:l,point:Uu.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Nu=new F,ku=new F,Yo=class extends er{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Nu.fromBufferAttribute(e,s),ku.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Nu.distanceTo(ku);t.setAttribute("lineDistance",new Kt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},qo=class extends er{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},gs=class extends bn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new _t(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ou=new ne,nc=new ji,So=new In,bo=new F,nr=class extends me{constructor(t=new Te,e=new gs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),So.copy(n.boundingSphere),So.applyMatrix4(s),So.radius+=r,t.ray.intersectsSphere(So)===!1)return;Ou.copy(s).invert(),nc.copy(t.ray).applyMatrix4(Ou);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,x=d;g<x;g++){let m=c.getX(g);bo.fromBufferAttribute(u,m),Fu(bo,m,l,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,x=d;g<x;g++)bo.fromBufferAttribute(u,g),Fu(bo,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Fu(i,t,e,n,s,r,o){let a=nc.distanceSqToPoint(i);if(a<e){let l=new F;nc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ir=class extends en{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ic=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Ft:new F);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new F,s=[],r=[],o=[],a=new F,l=new ne;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new F)}r[0]=new F,o[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(qe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(qe(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};function Cc(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var To=new F,Ja=new Cc,$a=new Cc,Qa=new Cc,Zo=class extends ic{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new F){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(To.subVectors(s[0],s[1]).add(s[0]),c=To);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(To.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=To),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Ja.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,x,m),$a.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,x,m),Qa.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Ja.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),$a.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Qa.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Ja.calc(l),$a.calc(l),Qa.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var Yi=class i extends Te{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new F,h=new Ft;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Kt(o,3)),this.setAttribute("normal",new Kt(a,3)),this.setAttribute("uv",new Kt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},rn=class i extends Te{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,x=[],m=n/2,p=0;S(),o===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new Kt(u,3)),this.setAttribute("normal",new Kt(f,3)),this.setAttribute("uv",new Kt(d,2));function S(){let v=new F,B=new F,P=0,L=(e-t)/n;for(let k=0;k<=r;k++){let _=[],y=k/r,E=y*(e-t)+t;for(let D=0;D<=s;D++){let O=D/s,H=O*l+a,Y=Math.sin(H),Z=Math.cos(H);B.x=E*Y,B.y=-y*n+m,B.z=E*Z,u.push(B.x,B.y,B.z),v.set(Y,L,Z).normalize(),f.push(v.x,v.y,v.z),d.push(O,1-y),_.push(g++)}x.push(_)}for(let k=0;k<s;k++)for(let _=0;_<r;_++){let y=x[_][k],E=x[_+1][k],D=x[_+1][k+1],O=x[_][k+1];(t>0||_!==0)&&(h.push(y,E,O),P+=3),(e>0||_!==r-1)&&(h.push(E,D,O),P+=3)}c.addGroup(p,P,0),p+=P}function T(v){let B=g,P=new Ft,L=new F,k=0,_=v===!0?t:e,y=v===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,m*y,0),f.push(0,y,0),d.push(.5,.5),g++;let E=g;for(let D=0;D<=s;D++){let H=D/s*l+a,Y=Math.cos(H),Z=Math.sin(H);L.x=_*Z,L.y=m*y,L.z=_*Y,u.push(L.x,L.y,L.z),f.push(0,y,0),P.x=Y*.5+.5,P.y=Z*.5*y+.5,d.push(P.x,P.y),g++}for(let D=0;D<s;D++){let O=B+D,H=E+D;v===!0?h.push(H,H+1,O):h.push(H+1,H,O),k+=3}c.addGroup(p,k,v===!0?1:2),p+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},wi=class i extends rn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},sc=class i extends Te{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Kt(r,3)),this.setAttribute("normal",new Kt(r.slice(),3)),this.setAttribute("uv",new Kt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){let T=new F,v=new F,B=new F;for(let P=0;P<e.length;P+=3)d(e[P+0],T),d(e[P+1],v),d(e[P+2],B),l(T,v,B,S)}function l(S,T,v,B){let P=B+1,L=[];for(let k=0;k<=P;k++){L[k]=[];let _=S.clone().lerp(v,k/P),y=T.clone().lerp(v,k/P),E=P-k;for(let D=0;D<=E;D++)D===0&&k===P?L[k][D]=_:L[k][D]=_.clone().lerp(y,D/E)}for(let k=0;k<P;k++)for(let _=0;_<2*(P-k)-1;_++){let y=Math.floor(_/2);_%2===0?(f(L[k][y+1]),f(L[k+1][y]),f(L[k][y])):(f(L[k][y+1]),f(L[k+1][y+1]),f(L[k+1][y]))}}function c(S){let T=new F;for(let v=0;v<r.length;v+=3)T.x=r[v+0],T.y=r[v+1],T.z=r[v+2],T.normalize().multiplyScalar(S),r[v+0]=T.x,r[v+1]=T.y,r[v+2]=T.z}function h(){let S=new F;for(let T=0;T<r.length;T+=3){S.x=r[T+0],S.y=r[T+1],S.z=r[T+2];let v=m(S)/2/Math.PI+.5,B=p(S)/Math.PI+.5;o.push(v,1-B)}g(),u()}function u(){for(let S=0;S<o.length;S+=6){let T=o[S+0],v=o[S+2],B=o[S+4],P=Math.max(T,v,B),L=Math.min(T,v,B);P>.9&&L<.1&&(T<.2&&(o[S+0]+=1),v<.2&&(o[S+2]+=1),B<.2&&(o[S+4]+=1))}}function f(S){r.push(S.x,S.y,S.z)}function d(S,T){let v=S*3;T.x=t[v+0],T.y=t[v+1],T.z=t[v+2]}function g(){let S=new F,T=new F,v=new F,B=new F,P=new Ft,L=new Ft,k=new Ft;for(let _=0,y=0;_<r.length;_+=9,y+=6){S.set(r[_+0],r[_+1],r[_+2]),T.set(r[_+3],r[_+4],r[_+5]),v.set(r[_+6],r[_+7],r[_+8]),P.set(o[y+0],o[y+1]),L.set(o[y+2],o[y+3]),k.set(o[y+4],o[y+5]),B.copy(S).add(T).add(v).divideScalar(3);let E=m(B);x(P,y+0,S,E),x(L,y+2,T,E),x(k,y+4,v,E)}}function x(S,T,v,B){B<0&&S.x===1&&(o[T]=S.x-1),v.x===0&&v.z===0&&(o[T]=B/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var mn=class i extends sc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var gn=class i extends Te{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new F,f=new F,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let S=[],T=p/n,v=0;p===0&&o===0?v=.5/e:p===n&&l===Math.PI&&(v=-.5/e);for(let B=0;B<=e;B++){let P=B/e;u.x=-t*Math.cos(s+P*r)*Math.sin(o+T*a),u.y=t*Math.cos(o+T*a),u.z=t*Math.sin(s+P*r)*Math.sin(o+T*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(P+v,1-T),S.push(c++)}h.push(S)}for(let p=0;p<n;p++)for(let S=0;S<e;S++){let T=h[p][S+1],v=h[p][S],B=h[p+1][S],P=h[p+1][S+1];(p!==0||o>0)&&d.push(T,v,P),(p!==n-1||l<Math.PI)&&d.push(v,B,P)}this.setIndex(d),this.setAttribute("position",new Kt(g,3)),this.setAttribute("normal",new Kt(x,3)),this.setAttribute("uv",new Kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ko=class i extends Te{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new F,u=new F,f=new F;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let x=g/s*r,m=d/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let x=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,S=(s+1)*d+g;o.push(x,m,S),o.push(m,p,S)}this.setIndex(o),this.setAttribute("position",new Kt(a,3)),this.setAttribute("normal",new Kt(l,3)),this.setAttribute("uv",new Kt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var le=class extends bn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new _t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ac,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Pn=class extends le{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ft(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new _t(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new _t(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new _t(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Jo=class extends bn{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new _t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ac,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=_c,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function wo(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Y_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function q_(i){function t(s,r){return i[s]-i[r]}let e=i.length,n=new Array(e);for(let s=0;s!==e;++s)n[s]=s;return n.sort(t),n}function Bu(i,t,e){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=e[r]*t;for(let l=0;l!==t;++l)s[o++]=i[a+l]}return s}function ff(i,t,e,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(t.push(r.time),e.push.apply(e,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(t.push(r.time),o.toArray(e,e.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(t.push(r.time),e.push(o)),r=i[s++];while(r!==void 0)}var qi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},rc=class extends qi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ch,endingEnd:Ch}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ih:r=t,a=2*e-n;break;case Ph:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ih:o=t,l=2*n-e;break;case Ph:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,S=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,T=(-1-d)*m+(1.5+d)*x+.5*g,v=d*m-d*x;for(let B=0;B!==a;++B)r[B]=p*o[h+B]+S*o[c+B]+T*o[l+B]+v*o[u+B];return r}},oc=class extends qi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},ac=class extends qi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Bn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=wo(e,this.TimeBufferType),this.values=wo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:wo(t.times,Array),values:wo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ac(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new oc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new rc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Zs:e=this.InterpolantFactoryMethodDiscrete;break;case Ks:e=this.InterpolantFactoryMethodLinear;break;case Ma:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zs;case this.InterpolantFactoryMethodLinear:return Ks;case this.InterpolantFactoryMethodSmooth:return Ma}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Y_(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ma,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[f+g]||x!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=Ks;var Zi=class extends Bn{constructor(t,e,n){super(t,e,n)}};Zi.prototype.ValueTypeName="bool";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=Zs;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var $o=class extends Bn{};$o.prototype.ValueTypeName="color";var Ai=class extends Bn{};Ai.prototype.ValueTypeName="number";var lc=class extends qi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)be.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ei=class extends Bn{InterpolantFactoryMethodLinear(t){return new lc(this.times,this.values,this.getValueSize(),t)}};Ei.prototype.ValueTypeName="quaternion";Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var Ki=class extends Bn{constructor(t,e,n){super(t,e,n)}};Ki.prototype.ValueTypeName="string";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=Zs;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Ri=class extends Bn{};Ri.prototype.ValueTypeName="vector";var Qo=class{constructor(t="",e=-1,n=[],s=vd){this.name=t,this.tracks=n,this.duration=e,this.blendMode=s,this.uuid=Zn(),this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,s=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(K_(n[o]).scale(s));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r}static toJSON(t){let e=[],n=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let r=0,o=n.length;r!==o;++r)e.push(Bn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(t,e,n,s){let r=e.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=q_(l);l=Bu(l,1,h),c=Bu(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Ai(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let s=t;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===e)return n[s];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){let c=t[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],e,n));return o}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,g,x){if(d.length!==0){let m=[],p=[];ff(d,m,p,g),m.length!==0&&x.push(new u(f,m,p))}},s=[],r=t.name||"default",o=t.fps||30,a=t.blendMode,l=t.length||-1,c=t.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let x=0;x<f[g].morphTargets.length;x++)d[f[g].morphTargets[x]]=-1;for(let x in d){let m=[],p=[];for(let S=0;S!==f[g].morphTargets.length;++S){let T=f[g];m.push(T.time),p.push(T.morphTarget===x?1:0)}s.push(new Ai(".morphTargetInfluence["+x+"]",m,p))}l=d.length*o}else{let d=".bones["+e[u].name+"]";n(Ri,d+".position",f,"pos",s),n(Ei,d+".quaternion",f,"rot",s),n(Ri,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let t=this.tracks,e=0;for(let n=0,s=t.length;n!==s;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Z_(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ai;case"vector":case"vector2":case"vector3":case"vector4":return Ri;case"color":return $o;case"quaternion":return Ei;case"bool":case"boolean":return Zi;case"string":return Ki}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function K_(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=Z_(i.type);if(i.times===void 0){let e=[],n=[];ff(i.keys,e,n,"value"),i.times=e,i.values=n}return t.parse!==void 0?t.parse(i):new t(i.name,i.times,i.values,i.interpolation)}var Vi={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},cc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},J_=new cc,Ci=class{constructor(t){this.manager=t!==void 0?t:J_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Ci.DEFAULT_MATERIAL_NAME="__DEFAULT";var xi={},hc=class extends Error{constructor(t,e){super(t),this.response=e}},Or=class extends Ci{constructor(t){super(t)}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Vi.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(xi[t]!==void 0){xi[t].push({onLoad:e,onProgress:n,onError:s});return}xi[t]=[],xi[t].push({onLoad:e,onProgress:n,onError:s});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=xi[t],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,x=0,m=new ReadableStream({start(p){S();function S(){u.read().then(({done:T,value:v})=>{if(T)p.close();else{x+=v.byteLength;let B=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:d});for(let P=0,L=h.length;P<L;P++){let k=h[P];k.onProgress&&k.onProgress(B)}p.enqueue(v),S()}},T=>{p.error(T)})}}});return new Response(m)}else throw new hc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{Vi.add(t,c);let h=xi[t];delete xi[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=xi[t];if(h===void 0)throw this.manager.itemError(t),c;delete xi[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}};var uc=class extends Ci{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Vi.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=Pr("img");function l(){h(),Vi.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var ta=class extends Ci{constructor(t){super(t)}load(t,e,n,s){let r=new en,o=new uc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},sr=class extends me{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new _t(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ea=class extends sr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(me.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},tl=new ne,zu=new F,Gu=new F,Fr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ft(512,512),this.map=null,this.mapPass=null,this.matrix=new ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Lr,this._frameExtents=new Ft(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;zu.setFromMatrixPosition(t.matrixWorld),e.position.copy(zu),Gu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Gu),e.updateMatrixWorld(),tl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(tl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(tl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},fc=class extends Fr{constructor(){super(new Ze(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=Js*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},na=class extends sr{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(me.DEFAULT_UP),this.updateMatrix(),this.target=new me,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new fc}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Vu=new ne,Sr=new F,el=new F,dc=class extends Fr{constructor(){super(new Ze(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ft(4,2),this._viewportCount=6,this._viewports=[new ve(2,1,1,1),new ve(0,1,1,1),new ve(3,1,1,1),new ve(1,1,1,1),new ve(3,0,1,1),new ve(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Sr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Sr),el.copy(n.position),el.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(el),n.updateMatrixWorld(),s.makeTranslation(-Sr.x,-Sr.y,-Sr.z),Vu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vu)}},ia=class extends sr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new dc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},pc=class extends Fr{constructor(){super(new Xi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ji=class extends sr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(me.DEFAULT_UP),this.updateMatrix(),this.target=new me,this.shadow=new pc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var $i=class{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,s=t.length;n<s;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}};var sa=class extends Ci{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Vi.get(t);if(o!==void 0){if(r.manager.itemStart(t),o.then){o.then(c=>{e&&e(c),r.manager.itemEnd(t)}).catch(c=>{s&&s(c)});return}return setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(t,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Vi.add(t,c),e&&e(c),r.manager.itemEnd(t),c}).catch(function(c){s&&s(c),Vi.remove(t),r.manager.itemError(t),r.manager.itemEnd(t)});Vi.add(t,l),r.manager.itemStart(t)}};var ra=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Hu(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=Hu();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function Hu(){return performance.now()}var Ic="\\[\\]\\.:\\/",$_=new RegExp("["+Ic+"]","g"),Pc="[^"+Ic+"]",Q_="[^"+Ic.replace("\\.","")+"]",tx=/((?:WC+[\/:])*)/.source.replace("WC",Pc),ex=/(WCOD+)?/.source.replace("WCOD",Q_),nx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pc),ix=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pc),sx=new RegExp("^"+tx+ex+nx+ix+"$"),rx=["material","materials","bones","map"],mc=class{constructor(t,e,n){let s=n||Le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Le=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace($_,"")}static parseTrackName(t){let e=sx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);rx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Le.Composite=mc;Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray];Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Jx=new Float32Array(1);var Br=class{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(qe(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var oa=class extends Ti{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var df={type:"change"},Dc={type:"start"},mf={type:"end"},ua=new ji,pf=new Cn,ox=Math.cos(70*Ve.DEG2RAD),$e=new F,wn=2*Math.PI,Re={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Lc=1e-6,fa=class extends oa{constructor(t,e=null){super(t,e),this.state=Re.NONE,this.enabled=!0,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:_s.ROTATE,MIDDLE:_s.DOLLY,RIGHT:_s.PAN},this.touches={ONE:xs.ROTATE,TWO:xs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new F,this._lastQuaternion=new be,this._lastTargetPosition=new F,this._quat=new be().setFromUnitVectors(t.up,new F(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Br,this._sphericalDelta=new Br,this._scale=1,this._panOffset=new F,this._rotateStart=new Ft,this._rotateEnd=new Ft,this._rotateDelta=new Ft,this._panStart=new Ft,this._panEnd=new Ft,this._panDelta=new Ft,this._dollyStart=new Ft,this._dollyEnd=new Ft,this._dollyDelta=new Ft,this._dollyDirection=new F,this._mouse=new Ft,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=lx.bind(this),this._onPointerDown=ax.bind(this),this._onPointerUp=cx.bind(this),this._onContextMenu=gx.bind(this),this._onMouseWheel=fx.bind(this),this._onKeyDown=dx.bind(this),this._onTouchStart=px.bind(this),this._onTouchMove=mx.bind(this),this._onMouseDown=hx.bind(this),this._onMouseMove=ux.bind(this),this._interceptControlDown=_x.bind(this),this._interceptControlUp=xx.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(df),this.update(),this.state=Re.NONE}update(t=null){let e=this.object.position;$e.copy(e).sub(this.target),$e.applyQuaternion(this._quat),this._spherical.setFromVector3($e),this.autoRotate&&this.state===Re.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=wn:n>Math.PI&&(n-=wn),s<-Math.PI?s+=wn:s>Math.PI&&(s-=wn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if($e.setFromSpherical(this._spherical),$e.applyQuaternion(this._quatInverse),e.copy(this.target).add($e),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=$e.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new F(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new F(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=$e.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(ua.origin.copy(this.object.position),ua.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ua.direction))<ox?this.object.lookAt(this.target):(pf.setFromNormalAndCoplanarPoint(this.object.up,this.target),ua.intersectPlane(pf,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Lc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Lc||this._lastTargetPosition.distanceToSquared(this.target)>Lc?(this.dispatchEvent(df),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?wn/60*this.autoRotateSpeed*t:wn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){$e.setFromMatrixColumn(e,0),$e.multiplyScalar(-t),this._panOffset.add($e)}_panUp(t,e){this.screenSpacePanning===!0?$e.setFromMatrixColumn(e,1):($e.setFromMatrixColumn(e,0),$e.crossVectors(this.object.up,$e)),$e.multiplyScalar(t),this._panOffset.add($e)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;$e.copy(s).sub(this.target);let r=$e.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(wn*this._rotateDelta.x/e.clientHeight),this._rotateUp(wn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(wn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-wn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(wn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-wn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(wn*this._rotateDelta.x/e.clientHeight),this._rotateUp(wn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Ft,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function ax(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function lx(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function cx(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(mf),this.state=Re.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function hx(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case _s.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Re.DOLLY;break;case _s.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Re.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Re.ROTATE}break;case _s.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Re.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Re.PAN}break;default:this.state=Re.NONE}this.state!==Re.NONE&&this.dispatchEvent(Dc)}function ux(i){switch(this.state){case Re.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Re.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Re.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function fx(i){this.enabled===!1||this.enableZoom===!1||this.state!==Re.NONE||(i.preventDefault(),this.dispatchEvent(Dc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(mf))}function dx(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function px(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case xs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Re.TOUCH_ROTATE;break;case xs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Re.TOUCH_PAN;break;default:this.state=Re.NONE}break;case 2:switch(this.touches.TWO){case xs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Re.TOUCH_DOLLY_PAN;break;case xs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Re.TOUCH_DOLLY_ROTATE;break;default:this.state=Re.NONE}break;default:this.state=Re.NONE}this.state!==Re.NONE&&this.dispatchEvent(Dc)}function mx(i){switch(this._trackPointer(i),this.state){case Re.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Re.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Re.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Re.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Re.NONE}}function gx(i){this.enabled!==!1&&i.preventDefault()}function _x(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function xx(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var gf=Uint8Array.fromBase64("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vhR7vwAAAADCxUc+vhR7vwAAAADCxUc+6s5fogAAgL9pa7Si6s5fogAAgL9pa7SiAACAvwAAAAAAAACAAACAvwAAAAAAAACA6s5fogAAgL9pa7SivhR7vwAAAADCxUe+6s5fogAAgL9pa7SiwsVHvgAAAAC+FHu/Fe/DvgAAAABeg2y/Fe/DvgAAAABeg2y/2jkOvwAAAAAx21S/6s5fogAAgL9pa7Si6s5fogAAgL9pa7SiucASCQAAgD9qddWFucASCQAAgD9qddWFucASCQAAgD9qddWFucASCQAAgD9qddWFucASCQAAgD9qddWFucASCQAAgD9qddWFucASCQAAgD9qddWFvhR7vwAAAADCxUe+ucASCQAAgD9qddWFucASCQAAgD9qddWFucASCQAAgD9qddWFucASCQAAgD9qddWFucASCQAAgD9qddWF6s5fogAAgL9pa7Si6s5fogAAgL9pa7SiucASCQAAgD9qddWFucASCQAAgD9qddWFucASCQAAgD9qddWFucASCQAAgD9qddWFucASCQAAgD9qddWF2jkOvwAAAAAx21S/ucASCQAAgD9qddWF8wQ1vwAAAADzBDW/8wQ1vwAAAADzBDW/ucASCQAAgD9qddWFucASCQAAgD9qddWFucASCQAAgD9qddWF6s5fogAAgL9pa7Si6s5fogAAgL9pa7Si6s5fogAAgL9pa7Si6s5fogAAgL9pa7SiucASCQAAgD9qddWFucASCQAAgD9qddWFMdtUvwAAAADaOQ6/6s5fogAAgL9pa7Si6s5fogAAgL9pa7Si6s5fogAAgL9pa7Si6s5fogAAgL9pa7Si6s5fogAAgL9pa7SiMdtUvwAAAADaOQ6/ucASCQAAgD9qddWFMdtUvwAAAADaOQ4/6s5fogAAgL9pa7Si6s5fogAAgL9pa7Si6s5fogAAgL9pa7Si6s5fogAAgL9pa7Si6s5fogAAgL9pa7Si6s5fogAAgL9pa7SiXoNsvwAAAAAV78O+6s5fogAAgL9pa7SiXoNsvwAAAAAV78O+ucASCQAAgD9qddWFucASCQAAgD9qddWFXoNsvwAAAAAV78M+XoNsvwAAAAAV78M+6s5fogAAgL9pa7SiucASCQAAgD9qddWFvhR7vwAAAADCxUe+6s5fogAAgL9pa7SivhR7vwAAAADCxUe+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AAADAAQAAAAEAAUABgAHAAgABgAJAAcACgALAAwACgANAAsACgAOAA0ACgAPAA4ACgAQABEACgARABIACgATAA8ACgAUABMACgASABUACgAVABYACgAWABcACgAXABgACgAZABQACgAYABkAGgAbABwAGgAcAB0AGgAdAB4AGgAeAB8AGgAfACAAGgAgACEAGgAiACMAGgAhACIAJAAlACYAJwAoACkAKAAqACkAJgArACwAKQAqAC0AKwAuACwAKgAvAC0ALAAuADAALQAvADEALgAyADAALwAzADEAMAAyADQAMgA1ADQAMwA2ADEAMQA2ADcANAA1ADgANwA2ADkANQA6ADgANgA7ADkAPAA9AD4APgA/AEAAOAA6AEEAOQA7AEIAQABDAEQAOgBFAEEARgBHAEgAOwBJAEIASABHAEoARABLAEwAEwAUAE0AIABOACEAQQBFAE8AUABRAFIAQgBJAFMAIABUAE4ASQBVAFMAEwBNAFYARQBXAE8ASABYAFkASABKAFgATABaAFsAXABdAF4AWgBfAFsATwBXAGAAUQBhAFIAUwBVAGIAVABjAE4AWQBYAGQAVQBlAGIAVgBNAGYAWQBkAGcAWwBfAGgAaQBqAGsAXgBsAG0AVwBuAGAAWQBvAHAAWQBnAG8AawBqAHEAawBxAHIAawByAHMAawBzAHQAawB0AHUAYwB2AE4AcABvAHcAYABuAHgAYQB5AFIAYgBlAHoAYwB7AHYAXwB8AGgAZQB9AHoAZgBNAH4AbgB/AHgAcAB3AIAAgAB3AIEAewCCAHYAegB9AIMAewCEAIIAaAB8AIUAFwCGABgAbQCHAIgAfQCJAIMAfgCKAIsAfgBNAIoAeAB/AIwAeQCNAI4AeQCOAFIAfwCPAIwAgACQAJEAgACBAJAAfACSAIUAIgAhAJMAgwCJAJQAhACVAIIAiwCKAJYAjACPAJcAjQCYAJkAjQCZAI4AiQCaAJQAiwCWAJsAjwCcAJcAkQCQAJ0AnQCQAJ4AmACfAJkAmwCWAJ8AlQCgAIIAlwCcAKEAmACiAJ8AlACaAKMAlQCkAKAAnACjAKEAnQCgAKQAnQCeAKAAmgChAKMAmwCfAKIAhQCSAKUAhgCmABgAkwAhAKcAkgCoAKUAkwCnAKkAqgCrAIgAiACrAKwApQCoAK0ApgCuABgAqQCnAK8ArACrALAAqACxAK0AqQCvALIAsgCvALMArQCxALQArgC1ABgAsAC2ALcAsQC4ALQAsgCzALkAtwC6ALsAuAC8ALQAuQCzAL0AvgC/AMAAvgDAAMEAvgDCAL8AwADDAMEAtAC8AMQAtQDFABgAvwDCAMYAwQDDAMcAwwDIAMcAwgDJAMYAxwDIAMoAyADLAMoAyQDMAMYAyQDNAMwAxQDOABgAuwDPANAAdQDRANIAygDLANMAygDTANQAzQDVAMwAzQDWANUAvADXAMQAvQCzANgAzwDZANAA2gDbANwAxADXAN0AxQDeAN8AxQDfAM4A3ADbAOAA0wDhAOIA1gDjANUA1QDjAOQA3gDlAN8A2ACzAOYA0ADZAOcA0QDoANIA3gDpAOUA3gDqAOkA3QDXAOsA3gDsAO0A3gDuAOoA3gDtAO8A3gDvAO4A2QDwAOcA3ADgAPEA1wDyAOsA2ADmAPMA4QD0APUA4wD2AOQA4wD3APYA8wDmAPgA8QDgAPkA6wDyAPoA7AD7APwA7AD8AO0A5wDwAP0A6AD+ANIA8wD4AP8A8AAAAf0A8QABAQIB8QADAQEB8QD5AAMB8gAEAfoA8wAFAQYB8wD/AAUB9AAHAQgB9wAJAfYA9wAKAQkBBgEFAQsBBgEMAQ0BBgEOAQwBBgEPAQ4BBgELAQ8B+gAEARAB+wARARIB+wASAfwA/QAAARMB/gAUAdIABAEVARABBgENARYBAAEXARMBAgEBARgBFgENARkBEAEVARoBEQEbAQEBEQEBARIBEwEXARwBFAEdARkBFAEZAdIAFQEcARoBFgEZAR0BFwEaARwBGAEBARsBBwEeAR8BCgEgAQkBCgEhASABHgEiASMBWAAkASUBWABKACQBIQEmASABIQEnASYBIgEoASkBJQEkASoBJwErASYBJwEsASsBLQEuAS8BLgEtATABLgExAS8BLQEyATABLwExATMBMQE0ATMBMgE1ATABLAE2ASsBLAE3ATYBKAE4ATkBKgEkAToBMwE0ATsBNAE8ATsBNQE9AT4BOAE/AUABOgFBAUIBOgEkAUEBNwFDATYBNwFEAUMBOwE8AUUBPgE9AUYBPAFHAUUBDgEPAUgBPQFJAUYBQAE/AUoBSwFMAU0BSwFNAU4BSwFOAU8BSwFPAVABPwFRAUoBQgFBAVIBRAFTAUMB7gDvAFQBRAFVAVMB7gBWAVcB7gBUAVgB7gBYAVkB7gBZAVoB7gBaAVYBRQFHAVsBSgFRAVwBTAFdAU0BUQFeAVwBUgFfAWABUgFBAV8BVQFhAVMBVQFiAWEBVwFWAWMBDwFkAUgBDwFlAWYBDwFnAWQBDwFoAWcBDwFpAWgBDwFmAWoBDwFqAWkBRwFrAVsBSQFsAW0BXAFeAW4BXQFvAU0BXgFwAW4BYAFxAXIBYAFfAXEBYgFzAWEBYgF0AXMBYwFWAXUBZQF2AWYBcAF3AW4BcAF4AXcBcgFmAXkBcgFxAWYBbwF6AXsBbwF7AU0BdAF4AXMBdAF3AXgBdQF7AXoBdQFWAXsBdgF5AWYBWwFrAXwBawF9AXwBfAF9AX4BfQF/AX4BfgF/AYABWQGBAVoBfwGCAYABaAFpAYMBgQGEAVoBgwFpAYUBgAGCAYYBgQGHAYQBggGIAYYBgwGFAYkBhwGKAYQBiQGFAYsBjAGNAY4BjQGMAY8BjQGQAY4BjAGRAY8BjgGQAZIBkQGTAY8BhgGIAZQBhwGVAYoBjwGTAZYBkAGXAZIBlgGTAZgBkgGXAZkBiAGaAZQBiQGLAZsBlwGcAZkBkwGdAZgBlQGeAYoBmwGLAZ8BmAGdAaABmQGcAaEBlAGaAaIBlQGjAZ4BnAGkAaEBnQGlAaABoAGlAaYBoQGkAacBmgGoAaIBmwGpAaoBmwGfAakBowGrAZ4BpQGsAaYBpAGtAacBrgGvAbABqAGxAaIBqgGpAbIBogGxAbMBowG0AbUBowG2AasBowG1AbYBpwGtAbcBsgGpAbgBswGxAbkBtAG6AbUBsAG7AbwBrAG9Ab4BrQG/AbcBsQHAAbkBsgG4AcEBwQG4AcIBuQHAAcMBugHEAbUBwAHFAcMBwQHCAcYBtwG/AccBxAHIAbUBxgHCAckBvQHKAcsBvwHMAccBwwHFAc0BxAHOAcgBzwHQAdEB0gHTAdQBxQHVAc0BxgHJAdYBzgHXAcgB1gHJAdgB0wHZAdQBzQHVAdoBzgHbAdcB0QHcAd0B0wHeAdkB1QHdAdoB1gHYAd4B3AHaAd0B3wHgAdsB2wHgAdcB3gHYAdkBxwHMAeEBzAHiAeEB4QHiAeMB5AHlAeYB4gHnAeMB4wHnAegB5wHpAegB6AHpAeoB6QHrAeoB6gHrAewB6wHtAewB7AHtAe4B7wHwAVAA8QEAAAUA8gHzAfQB9QHxAQUA9gH1AQUABQBQAPYBUADwAfYBUABSAPcB+AH5AfIB+gFGAAkA+wH8AQkA/AH6AQkARgD6Af0BRgD9Af4BRgD+Af8BRgD/AQACRgAAAgECAQICAkcAAwIEAkcARwBGAAECBQIGAgcCBgIIAgcCBwIIAgkCCAIKAgkC9AELAlIACQIKAgwCCgINAgwCDAINAg4CDQIPAg4CDgIPAhACDwIRAhACEAIRAhICEwIUAhUCEQIWAhIC9wHvAVAAEgIWAhcCFAIYAhkCFgIaAhcCGwL3AVIAFwIaAhwCAgIdAkcAHQIDAkcAGgIeAhwCCwIbAlIAHAIeAh8CAgIgAiECAgIhAh0CHgIiAh8C8wELAvQBHwIiAiMCJAIlAiACIgImAiMC+QHzAfIBJwIoAikCKgIrAvgBJQIhAiACJQIsAiECIwImAi0CJAIuAiUCJgIvAi0CKwL5AfgBKgIwAisC1ADTAOIAMQIyAjACMwI0AjUCNgI3AjgCLQIvAjkCLgI6AiUCOwIyAjECPAI9AjsCSwE+AjwCPwJAAjACMgI/AjACNAJBAjUCKAJCAikCLwJDAjkCQAIrAjAC4gDhAPUAQAI/AkQCNwJFAjgCOQJDAkYCOgJHAiUCQQJIAjUCKAInAkkCQwJKAkYCQAJEAksCNQJIAkwCTQJOAk8CTwJFAk0CRQI3Ak0CSQInAlACSwJEAlECRwJSAiUC9QD0AAgBRgJKAlMCRwJUAlUCRwJVAlICSAJWAkwCSQJQAlcCSgJYAlMCSwJRAlkCTAJWAloCTgJbAk8CWQJRAlsCVwJQAlwCUwJYAl0CVAJeAlwCVAJcAlUCWgJWAl8CTgJgAlsCVgJdAl8CVwJcAl4CWAJfAl0CWQJbAmACCAEHAR8BHwEeASMBJQJSAmECJQJhAmICJQJiAiwCIwEiASkBYwJkAmUCZAJjAmYCYwJnAmYCZAJoAmUCZgJnAmkCZQJoAmoCZwJrAmkCaAJsAmoCKQEoATkBaQJrAm0CagJsAm4CawJvAm0CbAJwAm4COQE4AUABbQJvAnECbgJwAnICbwJzAnECcAJ0AnICPQIyAjsCPgI9AjwCSwF1Aj4CSwF2AnUCSwFQAXYCdwJ4AlABcgJ0AnkCdAJ6AnkCegJ7AnkCeQJ7AnwCfAJ7An0CewJ+An0CfQJ+An8CfgKAAn8CgQKCAoMCfwKAAoQCBAKFAkcAggKGAoMCgAKHAoQCiAJ2AlABhQKJAkcAhAKHAooCiwKMAo0CiQKLAkcAhwKOAooCeAKIAlABhgKPAoMCgwKPApACkQKSAncCigKOApMCjAKUAo0CjgKVApMCkgJ4AncCkQKWApcCmAKZApYCpgGsAb4BlQKaApMCkgKRApcCkwKaApsCjAKcApQCmwKaAp0CnAKeApQCmgKfAp0CmQKXApYCvgG9AcsBnQKfAqACnAKhAp4CnwKiAqACmQKYAqMCowKYAqQCoAKiAqUCogKmAqUCowKkAqcCpwKkAqgCpQKmAqkCpgKqAqkCpwKoAqsCrAKpAqoCqwKoAq0CywHKAeYBygHkAeYB5gHlAa4CiwKNAkcArgLlAa8CrwKwArECsgKzAt8BtAK1ArYCtwK4ArkCuQK6ArcCrAK7AqkCvAKeAr0CvQKeAr4CvgKeAr8CoQLAAr8CngKhAr8CwQLCAuABswLgAd8BwwLSAdQB5QGwAq8CngLEAsUCngK8AsYCngLGAscCngLHAsQCsALIArECxQLEAskCyALKAssCyQLEAswCzQLOAsQCzwKyAt8BswLBAuAB0ALRAtIC0gHTAtQC0gHDAtMCywLKAtUC1gLXAtgC1gLYAtkC1gLZAtoCygLbAtUC3ALMAsQC7QHdAu4B3gLfAtEC4ALhAuIC4gLhAuMC1QLbAuQC1wLlAtgC2wLmAuQCzgLcAsQC5wLoAs0C3QLpAu4B3QLqAukC0QLrAtICugLsArcC5ALmAu0C5QLuAtgC5gLvAu0CzQLwAs4C6gLxAukC6gLyAvEC4QLQAuMCugLzAuwC7QLvAvQC7QL0AvUC9gLYAvcC2ALuAvcC+AL5AucC8gL0AvEC8gL1AvQC4QLgAvcC4AL2AvcCugL6AvMCzgLwAvoC+wL8Av0C/AL7Av4C/AL/Av0C+wIAA/4C/QL/AgED/wICAwED0gIDA9ACtgIEA9QBAQMCAwUD3wLrAtEC4AEGA94CAgMHAwUDCAPDAtQBBQMHAwkDBgPfAt4CwgIKA+ABBwMLAwkDBAMMA9QBCQMLAw0DCgMOA+ABCwMPAw0DEAMIA9QBDgMGA+ABDQMPAxEDCgMSAw4DDwMTAxEDDAMUA9QBFQMWAxQDFAMWA9QBFgMQA9QBFQMUAxcDEQMTAxgDGQMaAxIDEwMbAxgDFQMXAxwDFwMdAxwDHAMdAx4DGgMOAxIDGQMfAxoDGQMgAx8DGAMbAyEDGQMiAyADGwMjAyEDHAMeAyQDIQMjAyUDIgMmAyADIwMnAyUDJAMeAygDKQMqAysDKQMrAywDLQMuAy8DMAMxAzIDMQMwAzMDLQM0AzUDMQM2AzIDMAM3AzMDMgM2AzgDMwM3AzkDNAM6AzUDNgM7AzgDPAMEA7YCLwM9Az4DNwM/AzkDuAJAA7kCQQM6A0IDPgM9A0MDOAM7A0QDAwNFA9ACOQM/A0YDOgNHA0IDPQNIA0MDOwNJA0QDtQI8A7YCPwNKA0YDQAO0ArkCSwNMA00DQgNHA04DRANJA08DRQPjAtACQwNIA1ADHQNRAx4DRgNKA1IDTQNMA1MDVANVA1YDVANXA1UDWANZA1oDLAMrA1sDIANcAx8DIANdA1wDHgNRA14DKwNfA1sDSANgA1ADYQNiA2MDSQNkA08DZQO1ArQCSgNmA1IDRwNnA04DQANoA7QCTgNnA2kDUgNmA2oDUgNqA2sDZwNsA2kDZANtA08DaANlA7QCUANgA24DbwNwA3EDbwNyA3ADYANzA24DYwNiA3QDdQN2A2IDTwNtA3cDRQN4A3kDRQN5A+MCcANyA3oDcAN7A3EDaANAA3wDcQN7A30DcgN+A3oDfwPzAvoCegN+A4ADewOBA30DdwNtA4IDeAODA3kDgAN+A4QDfQOBA4UDbgNzA4YDcwOHA4YDdgN0A2IDbQOIA4IDaAN8A4kDfgOKA4QD8AJ/A/oCgQOLA4UDiQN8A4wDhAOKA40DhQOLA44DigOPA40D6ALwAs0CiwOQA44DggOIA5EDeAOSA4MDhwOTA4YDdgN1A5QDiAOVA5EDiQOMA5YDjgOQA5cDhgOTA5gDlAN1A5kDkgOaA4MDjwObA40D+QLoAucCjQObA5wDkAOdA5cDmAOTA54DkQOVA58DkgOgA5oDmAOeA6EDogOjA6QD+AKjA/kCowP4AqQDjAOlA5YDlwOdA6YDpwOoA6UDlAOZA6kDmQOqA6kDlQOrA58DqAOWA6UDoAOsA5oDrQOuA68DrQOvA7ADsQOyA7MDswOyA7QDnAObA7UDmwO2A7UDnQO3A6YDtQO2A7gDtgO5A7gDtwO6A6YDpgO6A7sDvAPaAL0DvgO/A8ADwQPaALwDwgPbAMEDwwPEA8IDxQPGA8cDugDPALsAxgPIA8kDxgPJA8cD2wDaAMEDyAPDA8kD2gDKA70DywPMA80DzAPOA80DzQPOA88DzgPQA88DvwPRA8ADzwPQA9ID0APTA9IDvwO+A9QD0gPTA9UD0wPWA9UD1AO+A9cD1QPWA9gD1gPZA9gDvgPaA9cD2APZA9sDxwPcA8UD2QPdA9sD2gPeA9cD2gPfA94D2wPdA+AD3APhA8UD3QPiA+AD4wPkA+UD4APiA+YD3APnA+ED6APpA+oD6wPqA+wD4gPtA+YD5QPrA+wD5gPtA+4D5wPvA+ED7QPwA+4D6QPsA+oD7gPwA/ED5wPyA+8D8APzA/ED6QPoA/QD9QP2A/cD9QP3A/gDSQFtAUYB3gP5A+MDbAH6A20BbAH7A/oDwgPEA9sA3wP5A94D/AP9A/4D/gP9A/8D/wP9AwAE+wMBBPoDyAMCBMMDAgTEA8MD+wMDBAEE5APrA+UDBAQFBN8D/QMGBAAEAAQGBAcEBgQIBAcEBwQIBAkEyAMKBAIECAQLBAkE+QPkA+MDCQQLBAwEDQQCBA4EAgQKBA4EDwQQBAQECwQRBAwE+QPfAxIEDgQTBA0EFAQVBA8EDAQRBBYEDgQXBBMEEQQYBBYEBQQSBN8DAwQZBAEEAwQaBBkEDgQbBBcEHAQdBBQEDgQeBBsEHwQdBBwEGAQgBBYEEAQFBAQEFgQgBCEEDgQiBCMEDgQjBB4EIQQgBCQEIgQlBCMEIAQmBCQEJwQQBA8EJAQmBCgEJQQpBCMEGgQqBBkEGgQrBCoEJgQsBCgEFQQnBA8EKAQsBC0EKQQuBC8ELAQwBC0EMQQVBBQELgQyBDMEHQQxBBQELQQwBDQEMgQ1BDMEMAQ2BDQEMQQdBDcENAQ2BDgEMgQ5BDUEKwQ6BCoEKwQ7BDoENgQ8BDgENwQdBD0EOAQ8BD4EOQQ/BDUEPARABD4EPQQdBEEEQgRDBEQEQgREBEUEOwSuAToEOwSvAa4BRQREBEYENQRHBDMENQRIBEcEMwQvBC4ELwRJBCkEHQQfBEoEHQRLBEwEHQRNBEsERAROBEYEHQRPBE0EHQRQBE8EHQRKBFAErwG7AbABUQRSBFMEUgRRBFQEUgRUBFUEUgRWBFMEUwRWBFcEVgRYBFcESQQjBCkEIwRJBFkEIwRZBFoEuwFbBLwBIwRcBF0EIwRaBF4EIwReBF8EIwRfBGAEIwRgBFwEVwRYBGEEWARiBGEETwRQBGMEYQRiBGQEYgRlBGQEYwRQBGYEZARlBGcEZgRQBGgEZQRpBGcEWwTPAbwBWwTQAc8BagRrBGwEbQRuBFwEagQjBF0EagRdBG8EagRvBGsEUARwBGgEUATSAXEEUARyBHAEUARzBHIEUAR0BHMEUAR1BHQEdgR3BHQEdQR2BHQEUAR4BHUEUARxBHgEZwRpBHkEaQR6BHkEeQR6BHsE0AHcAdEBawR8BGwE0gF9BHEE0gF+BH0E0gF/BH4E0gHUAn8EgASBBNQCegSCBHsEfATfAWwE3wF8BIME3wGDBIQEhASFBM8CzwLfAYQEewSCBIYEggSHBIYEhgSHBIgEhwSJBIgEiQSKBIgEiASKBIsEiwSKBIwEbQSNBI4EbgRdBFwEbQSOBG4EdwR2BI8EigSQBIwEdwSPBJEEjQSSBI4EkQSPBJMEjASQBJQEjQSVBJIEkASWBJQEkQSTBJcEkwSYBJcElQSZBJIEmgSbBJwEmgScBJ0EngSfBKAEnwSeBKEEnwSiBKAEngSjBKEEoASiBKQEoQSjBKUEogSmBKQEowSnBKUEpwSoBKUEpQSoBKkEpASmBKoEpgSrBKoEqwSsBKoEqgSsBK0ErQSsBK4ErASvBK4ErgSvBLAErwSxBLAEsASxBLIEhQSzBM8CsQS0BLIEgQR/BNQCsgS0BLUEhQS2BLMEtAS3BLUEgQSABLgEtQS3BLkEugS7BLYEtwS8BLkEgAS9BLgEuwSzBLYEvQS+BLgEugS/BLsEvgS9BMAEuQS8BMEEuQTBBMIEugTDBL8EvgTABMQEwgTBBMUEwwTGBMcEwwTHBL8EwQTIBMUExATJBMoExATABMkEywTMBM0EywTNBM4EAAPPBP4CAAPQBM8E0ATRBM8E0ATSBNEE0gTTBNEE0QTTBNQECgDVBNYECgDWBNcECgDXBNgE2QQQANgE2gTbBBAAEAAKANgEEADZBNoE3ATdBN4EGgDfBOAEGgDhBN8EGgDiBOEE4wTkBBoAGgAjAOME5QTmBOcE5wTmBOgE6ATmBOkE5gTqBOkE6QTqBOsE6gTsBOsE6wTsBO0E7ATuBO0E5ATiBBoA7QTuBO8E2wTwBBAA7gTxBO8E5ATyBOIE8wT0BPUE9AT2BPUE7wTxBPcE8AT4BBAA+QT6BPsE/AT9BP4E+QT/BPoE8QQABfcE5AQBBfIEAgUDBQQF/AT+BAUF/wQGBfoE/wQHBQYFBwUIBQYFBwUJBQgFCgULBQwFBAUDBQ0FCQUOBQ8FBQX+BBAFDAURBRIFEgUTBRQF9wQABRUF8AQWBfgECQUPBQgFFAUXBRgFAAUZBRUFAQUaBfIEAwUbBQ0FBQUQBRwFDgUXBQ8FDQUbBR0FDgUeBRgFDgUYBRcFHAUQBR8FHgUgBRgFFQUZBSEFFgUiBfgEHQUbBSMFIAUkBRgFGQUlBSEFAQUmBRoFGwUnBSMFHAUfBSgFKAUfBSkFIQUlBSoFIgUrBfgEIwUnBSwFIAUmBSQFJQUsBSoFJgUBBSQFJwUqBSwFKAUpBSIFIgUpBSsFKwUtBfgELgUvBTAFLgUwBTEFMQUwBTIFMAUzBTIFMgUzBTQFMwU1BTQFNAU1BTYFNQU3BTYFNgU3BTgFNwU5BTgFOAU5BToFKwU7BS0FOQU8BToFPQUXBRQFOgU8BT4FOwU/BS0FPAVABT4FEwU9BRQFPgVABUEFQgVDBT8FQAVEBUEFEQUTBRIFQQVEBUUFRgVHBUIFRAVIBUUFSQURBQwFSgVLBUwFTQVOBU8FUAVRBVIFTQVTBU4FUAVSBVQFVQVWBVcFVgVYBVcFRQVIBVkFWgVHBUYFTgVTBVsFVgVcBVgFSAVdBVkFCwVJBQwFUwVeBVsFSwVfBUwFYAVhBWIFCwUKBWMFXAVkBVgFWQVdBWUFYgVmBWAFWwVeBWcFXAVoBWQFZAVoBWMFXwVmBUwFXQVnBWUFaAULBWMFXgVlBWcFZgVfBWAFaQVqBWsFagVsBWsFQwUtBT8FawVsBW0FRwVDBUIFYQVaBWIFbAVuBW0FYQVvBVoFbQVuBXAFYQVxBW8FbwVHBVoFbgVyBXAFcAVyBXMFdAV1BXEFcQV1BW8FcgV2BXMFYwUKBXcFcwV2BXgFcQV5BXoFcQV6BXQFPAB7BT0APAB8BXsFPQA/AD4AdgV9BXgFdwUKBX4FPwBDAEAAfAV/BXsFfAWABX8FeAV9BYEFeQWCBXoFQwBLAEQAgAWDBX8FgAWEBYMFfQWFBYEFCgVpAH4FgQWFBYYFggWHBXoFhQWIBYYFaQCJBX4FSwBaAEwAhAVcAIMFhAVdAFwAhgWIBYoFhwWLBXoFiAWMBYoFaQCNBYkFigWMBY4FiwWPBXoFjAWQBY4FaQCRBY0FjgWQBZIFjwWTBXoFaQCUBZEFkAWVBZIFXQBsAF4AaQCWBZQFaQBrAJYFkgWVBZcFmAWZBZoFmQWbBZoFlQWcBZcFlgVrAJ0FngWfBaAFngWgBaEFlwWcBaIFmgWjBZgFnAWkBaIFnQVrAKUFpgWiBacFqAWYBaMFpwWiBaQFqQWlBWsAbACHAG0AoQWgBaoFmAWrBawFmAWsBZkFmwV6BZMFmwWTBZoFmwWtBXoFoAWuBaoFawCvBbAFawCxBa8FawCyBbEFawCzBbIFawDAA7MF0gC0BXUAtAXAA3UAwANrAHUAhwCqAIgAtQW2BbcFtgW4BbcFtwW4BbkFuAW6BbkFuQW6BbsFugW8BbsFuwW8Bb0FrQW+BXoFvAW/Bb0FrQXABb4FvQW/BcEFvgXABcIFwwXEBcIFqwC2ALAAxAW+BcIFwwXFBcoDvwXGBcEFswXAA8cFwQXGBcgFxgXJBcgFxwXAA8oFyAXJBcsFyQXMBcsFygXAA80FzgXKA8UFxAXDBcoDtgC6ALcAywXMBc8FzAXQBc8FzQXAA9EFzwXQBdIF0AXTBdIFwAPRA9EF0gXTBdQF1QXWBc4F0wXXBdQF0QPYBdEF1gW9A84F1AXXBdkF2gXbBdUF1wXcBdkF0QPdBdgF2QXcBd4F3wXgBdoFvQPKA84F3AXhBd4F4gXjBeQF4wXdBeQF3gXhBeUF2wXWBdUF5AXmBeIF4AXbBdoF5gXnBeIF3wXoBeAF5wXmBekF6gXoBesF6AXfBesF4QXsBeUF5wXpBe0F6QXuBe0F7wXwBfEF7wXxBfIF8wX0BfUF8wX1BfYF9gX1BfcF9gX3BfgF+AX3BfkF9wX6BfkF+QX6BcsD+gXMA8sD3QXjBdgFMAE1AfsFNQE+AfsF/AX9Bf4F/wUABgEGAgYDBgQG/wUBBgUGBgYHBggGBAYDBgkGCgYLBgwGDQYOBg8GEAYRBhIGDQYTBg4GEAYSBhQGFQYWBhcG/QUYBv4FCAYHBhkGDAYLBhoGFgYbBhcGBQYBBhwG/QUdBhgGDgYTBh4GFgYfBhsGIAYhBiIGIwYkBiUGAQYmBhwGCAYZBicGEwYoBh4GDAYaBikGIQYqBiIGJAYrBiUGHAYmBiwGLQYuBh0GHgYoBi8GHwYwBjEGGQYyBicGJgYzBiwGGgY0BikGKAY1Bi8GNgY3Bi0GOAY5BjYGMgY6BicGNAY7BikGPAY9BjAGPgY/BjwGOQY3BjYGQAZBBkIGQwZEBkUGPwY9BjwGLAYzBkYGLwY1BkcGMwZIBkYGMgZJBjoGNQZKBkcGNAZLBjsGKgZMBiIGKgZNBkwGLgYYBh0GTgZPBjkGQgZBBkkGSQZBBjoGJQYrBlAGJQZQBlEGRQZEBksGSwZEBjsGGwYfBjEGUgZTBj8GRgZIBlQGNgZVBjgGRwZKBlYGPAZXBj4GUQZQBlgGSwZZBkUGSQZaBkIGWwZcBlIGSAZdBlQGQQZABl4GSgZfBlYGRAZDBmAGTQZhBkwGNwYuBi0GUAZiBlgGPQYxBjAGVAZdBmMGVQZkBjgGVgZfBmUGVwZmBj4GTAZhBmcGaAZCBmkGQgZaBmkGXQZqBmMGXgZABmsGXwZsBmUGYAZDBm0GZAZuBjgGawZABm8GbQZDBm4GZgZvBj4GYwZqBnAGZAZxBm4GZQZsBnIGZgZzBm8GagZyBnAGawZvBnMGbAZwBnIGbQZuBnEGdAZ1BtwEdAbcBHYGdwZ4BnkGdwZ6BngGewZ8Bn0GfgZ/BgAAZwZhBoAGaQaBBmgGWAZiBoIGWQaDBkUGhAaFBoYGhwaIBhoAfAaJBn0GigYGAIsGYgaMBoIGjQY9Bj8GYQaOBoAGjwY3BjkGhQaQBoYGkQYKAJIGfwaTBgAAfQaJBpQGgAaOBpUGgQaWBmgGggaMBpcGgwaYBkUGiAaZBhoAhgaQBpoGegabBngGAACTBpwGnQaeBgEAAACfBqAGAAChBp8GAACiBqEGAADxAaIGAQCcBp0GAQAAAJwGowakBvEBBgClBosGBgCmBqUGBgAIAKYGeAabBqcGBgCoBqkGBgCpBqoGBgCqBqsGqwasBgkACACtBqYGCQAGAKsGdgbcBN4ECgCuBpIGCgCvBq4GCgAMAK8GmAawBrEGsQayBgwAGgCZBrMGswa0BhsAGwAaALMGiQa1BpQGjAa2BpcGUwaNBj8Gjga3BpUGTwaPBjkGkAa4BpoGlAa1BrkGlQa3BroGlga7BmgGlwa2BrwGgwa9BpgGmga4Br4GtQa/BrkGtwbABroGTwZOBsEGtgbCBrwGwwZTBlIGuAbEBr4GuQa/BsUGngbGBgEAugbABscGlgbIBrsGvAbCBskGvQawBpgGvgbEBsoGtAbLBhsAvwbMBsUGpgatBs0GwAbOBscGwQZOBs8GwgbQBskGXAbDBlIGxAbRBsoG0gavBgwAxQbMBtMGngbPBsYGxwbOBtQGyAatBrsGyQbQBtUGsAayBrEGygbRBtYGywZbBhsAzAbUBtMGzQatBsgGzgbTBtQGzwZOBsYG0AbWBtUGXAZbBssG0QbVBtYGsgbSBgwA1wbYBtkG2AbaBtkG2QbaBtsG2gbcBtsG2wbcBt0G3AbeBt0G3QbeBt8GrAbgBgkA3gbhBt8G4gaiBvEB3wbhBuMG4AbkBgkA4QblBuMG5gbiBvEB4wblBucG5Ab7AQkA5QboBucGpAbmBvEB5wboBukG5AbqBvsB6wbsBu0G+wHqBusG6AbuBukGpAajBu8G8AbxBvIG6QbuBvMG6gb0BusG7gb1BvMGowbxBu8G9gb3BvgG8Ab5BvEG8wb1BvoG9AbsBusG9wb6BvgG9Qb4BvoG8Qb5Bu8G+wb8Bv0G+wb+BvwG+wb/Bv4G/AYAB/0G/QYABwEHAAcCBwEH/wYDB/4G/wYEBwMHAQcCBwUHAgcGBwUHBAcHBwMHBAcIBwcHBQcGByUABQclACQACAcnAAcHCAcoACcAJQArACYACQcKBwsHCQcFAgoHCQcGAgUCCgcMBwsHDQcOBw8HEAcRBxIHEwcUBxUHEwcVBxYHDgcXBw8HGAcZBxoHEgcRBxsHGAccBxkHDwcXBx0HHgcfBxQHFwcgBx0HGQchBxoHHQcgB/YGIgcjBx4HIAf3BvYGIQckBxoH8gYlB/AGHwcVBxQHIwcfBx4HIgcmByMHJgciB/AGJwcoB+wGIQcpByQHKQcnByQHJwcpBygHKAcqB+wGKwcsBy0HKwcuBywHLgcvBywHLgcwBy8HLwcwBzEHMAcyBzEHMQcyBzMHMgc0BzMHMwc0BzUHKgftBuwGNAc2BzUHJQcmB/AGNQc2BzcHKgc4B+0GNgc5BzcHJQfyBjoHNwc5BzsHOAc8B+0GOQc9BzsHOgfyBj4HPgfyBj8HPAdAB+0GPQdBBzsHPgc/B0IHOwdBB0MHPAdEB0AHQgc/B0UHRAdGB0AHQwdBB0cHRAdIB0YHQQdJB0cHQgdFB0oHSwdMB00HTgdPB1AHUQdSB1MHTgdQB1QHVQdWB1cHUwdSB1gHTAdZB00HVwdWB1oHVAdQB1sHTAdcB1kHRwdJB10HSAdeB0YHUAdfB1sHVwdaB2AHSQdhB10HSgdFB2IHYgdFB1kHWwdfB2MHXAdkB1kHXQdhB2UHZgdgB2cHZwdoB2YHXwdlB2MHYAdaB2cHYQdjB2UHYgdZB2QHaQdqB2sHagdsB2sHawdsB20HaAdeB2YHbAduB20HWQdFB28HcAdxB0UHcgdGB14HbgdzB20Hbgd0B3MHcQdvB0UHdQd2B3AHaAd3B3IHaAdyB14HeAd5B3UHcwd0B3oHewdyB3wHcgd3B3wHdAd9B3oHcQdwB34Hegd9B38HfAeAB3sHgQeCB3gHCwcMB4MHDAeEB4MHfQeFB38Hdgd+B3AHhgeHB4EHfweFB4gHgAeJB3sHgweEB4oHhAeLB4oHhQeMB4gHjQd2B3UHiAeMB44HiQePB3sHjAeQB44HeQeNB3UHigeLB5EHiweSB5EHjgeQB5MHiQeUB48HkAeVB5MHlgd5B3gHkweVB5cHlAeYB48HlQeZB5cHggeWB3gHlweZB5oHmwecB5gHmQedB5oHngeCB4EHkQeSB58HkQefB6AHoQeeB4EHmweiB6MHmgedB6QHpQemB6IHnQenB6QHngehB6gHqQeqB6sHqAehB6sHrAetB64HrAevB60HsAexB7IHswe0B6oHpAenB7UHoge2B6UHsQe1B7IHtwelB7YHpweyB7UHqAeqB7QHqgeoB6sHoAefBxUCnwcTAhUCrwe4B60HqgepB7kHnAePB5gHrQe4B7oHpQe7B7wHpQe8B6YHowecB5sHpgejB6IHowe9B5wHFQIUAr4HvwfAB8EHwAfCB8EHwQfCB8MHvgcUAhkCwgfEB8MHwwfEB8UHxAfGB8UHxQfGB8cHvQfIB5wHxgfJB8cHhwehB4EHvQfKB8gHxwfJB8sHGQIYAswHhgfNB4cHhgfOB80HhgfPB84H0AfRB9IHzwfTB84HzwfSB9MHyAfKB9QH1QfWB9QHGALXB8wH1gfIB9QH1QfYB9kHyQfaB8sHywfaB9sH2gfcB9sH2wfcB90H3AfeB90HzAfXB98H0gfgB9AH4QfZB9gH1gfVB9kH1wfiB98H3QfeB+MH3gfkB+MH4wfkB+UH5AfmB+UH0gfRB9MH5QfmB+cH6AfpB+EH5gfqB+cH0AfrB+wH7QfuB+8H7wfwB/EH6wfxB+wH6QfyB+EH6AfzB+kH5wfqB/QH6Af1B/MH6gf2B/QH8AfsB/EH9Qf3B/MH9Af2B/gH9Qf5B/cH3wfiB/oH0gf7B+AH4AfrB9AH4gf8B/oH2QfyB/0H8gfZB+EH9gf+B/gH7gfwB+8H+Qf/B/cH+Af+BwAI+AcACAEI+QcCCP8H7gftBwMI7QcECAMIBQgGCAcIBwgGCAgIAggJCP8H+gf8BzMCNgIKCPsH/Ac0AjMC8gcLCP0HCgjgB/sHNgIMCAoINgINCAwINgI4Ag0ICwhCAv0HQgILCA4IQgIOCA8IQgIPCCkCEAgRCBIIEAgTCBEIEQgTCBQIEwgVCBQIFAgVCBYIFQgXCBYIFggXCBgIFwgZCBgIGQgaCBgIGAgaCBsIGggcCBsIGggdCBwIHAgdCB4IHQgfCB4IHggfCCAIDgghCA8IHwgiCCAIDAgNCCMIIwgNCCQIIQglCA8IIAgiCCYIIQgnCCUIIggoCCYIIwgkCCkIKQgkCCoIJwgrCCUIJggoCCwIKAgtCCwIcQJzAi4IcwIvCC4ILggvCDAILwgxCDAIKQgqCDIIJwgzCCsILQg0CCwILQg1CDQIMgg2CDcIOAg5CDoIKgg2CDIIOgg7CDwIPQg+CD8IPghACD8IPghBCEAIQQgzCEAINQhCCDQINQhDCEIIOwg3CDwIPwhECD0IQwhFCEIIQwhGCEUIOQg7CDoIRAhHCD0IRghICEUIOQg4CEkIRQhICEoIRAhLCEcITAhNCE4ITghNCE8IUAhRCFIIUghRCFMIUwhRCFQIMAgxCFUINgg8CDcIKghWCDYIQQgrCDMIKwhBCFcIMQhYCFUIUQhZCFQIWQhaCFQIWQhbCFoIWghbCFwIQQhdCFcIWwheCFwINghWCF8IYAhhCFYIXAheCGIIYwhkCFcIVwhdCGMIXghlCGIIZghfCFYIYghlCGcIZAhoCFcIZQhpCGcIaghmCFYIVQhYCIECWAiCAoECZwhpCGsIaAhsCFcIaQhtCGsIYQhqCFYIawhtCG4IaAhvCGwIbQhwCG4IYQhgCHEIbwhyCGwIbghwCHMIYAh0CHEIYAh1CHQIdQh2CHQIdgh1CHcIcgh4CHkIegh7CHgIbAhyCHkIcAh8CHMIcwh8CH0IfAh+CH0IfQh+CH8IgAh7CHoIfgiBCH8IdwiCCHYIfwiBCIMIegiECIAIhQiGCHUIhwh5CHgIgQiICIMIiQiKCIsIgwiICIwIgwiMCI0IhAiOCIAIiwiKCI8IkAiRCJIIkAiTCJEIkAKPApQIggiJCHYIlQiWCJcIhgh3CHUIhQiYCIYIhQiZCJgIhQiVCJkIlQiaCJkIlQiXCJoIhwibCHkIjwKcCJQInQieCJ8ImwidCHkInQibCKAInQigCJ4IngihCJ8IoQiiCJ8IowikCKIIkwilCJEIigimCKcIigiCCKYIggiKCIkIgAioCHsIgAipCKgIkQilCKoIewiHCHgIlAicCKsIrAitCJYIlgitCJcInAiuCKsIpAifCKIIowivCKQIsAixCLIIsQiwCLMIsQi0CLIIsAi1CLMIswi1CLYItQi3CLYIqwiuCLgIuQi6CJYIrgi7CLgIrwi8CKQItgi3CL0Itwi+CL0IvQi+CL8IvgjACL8IvwjACMEIwAjCCMEIuAi7CMMIxAjFCLkIugisCJYIuwjGCMMIvAjHCKQIyAjJCK8IwQjCCMoIwgjLCMoIygjLCMwIwwjGCKwCzQjOCMQIxgi7AqwCvAjPCMcIywjQCMwIrQLRCKsCugjSCKwIqwLTCM0I1AjVCNYIzwjXCMcI1wjYCMcI1wjUCNgI1AjWCNgI1QjZCNYIzAjQCNoI0AjbCNoI2gjbCNwI2wjdCNwI3QjeCNwI3QjfCN4I3wjgCN4I3wjhCOAI4gjjCMgI5AjlCNYC4AjhCOYI2gJhA9YC5QjnCNYC5witAtYC5wjoCK0C6QjqCOsI6gjSCOsI6QjrCOwI0gjqCKwI7Qi6CLkIxQjtCLkI4AjmCO4I4gjvCPAIyQi8CK8I4wjJCMgI4gjwCOMI6QjsCPEI7AjyCPEI8wj0CPUI7wj2CPAI9Qj0CPcI+Aj5CPoI+Qj4CPsI+Qj8CPoI+Aj9CPsI+gj8CP4I+wj9CP8I/AgACf4I/QgBCf8I/ggACQIJAAkDCQIJ/wgBCQQJAQkFCQQJBAkFCQYJBQkHCQYJzgjFCMQIBgkHCQgJ2QjAAtYICQkKCcACCgkLCcACBwkMCQgJDQnOCM0IsQLIAssCDgkJCcACCAkMCQ8J2QgQCcACDAkRCQ8J0QgSCasCEAkOCcACDwkRCRMJ2QgUCRAJEQkVCRMJEgkWCasCYgNhA9oCEwkVCRcJGAkZCRQJFQkaCRcJFgkbCasCFwkaCRwJHQkeCRgJGgkfCRwJIAkhCSIJIAkjCSQJIwkbCSQJIAkkCSEJIwnTCBsJGwnTCKsCIgkhCSUJGQkQCRQJHgkZCRgJHAkfCSYJHQknCSgJHQkoCR4JHwkpCSYJIgklCSoJKQkrCSYJKgksCS0JKgklCSwJJgkrCS4JLwkwCScJMQkyCTMJMAkoCScJMwkyCTQJNQk2CTcJNgk1CTgJNgk5CTcJNQk6CTgJNwk5CTsJOAk6CTwJOQk9CTsJOgk+CTwJOwk9CT8JPAk+CUAJPQlBCT8JPglCCUAJ0wgNCc0IPwlBCUMJQAlCCUQJCwm/AsACQQlFCUMJQglGCUQJRwnRCK0CRglICUQJSQlHCa0CRAlICUoJCwlLCb8CSglICUwJSwlNCb8CSAlOCUwJ6AhJCa0CTAlOCU8JTQlQCb8C6AhRCUkJTglSCU8JUQlTCVQJUQnoCFMJUwlLA1QJVANWA1AJTwlSCVUJUAlWCVQDUglXCVUJVAlNA1gJVQlXCVkJVQlZCVoJVglbCVQDWAlNA1wJXQlYA14JXQlfCVgDLgMtAzUDLgNgCS8DNQM6A0EDYAk9Ay8DSwNNA1QJVgO/AlAJYQPkCNYCXwlZA1gD");function Uc(i,t){if(t===ef)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(t===zr||t===la){let e=i.getIndex();if(e===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);i.setIndex(o),e=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=e.count-2,s=[];if(t===zr)for(let o=1;o<=n;o++)s.push(e.getX(0)),s.push(e.getX(o)),s.push(e.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(e.getX(o)),s.push(e.getX(o+1)),s.push(e.getX(o+2))):(s.push(e.getX(o+2)),s.push(e.getX(o+1)),s.push(e.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),i}var da=class extends Ci{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new Gc(e)}),this.register(function(e){return new Vc(e)}),this.register(function(e){return new Jc(e)}),this.register(function(e){return new $c(e)}),this.register(function(e){return new Qc(e)}),this.register(function(e){return new Wc(e)}),this.register(function(e){return new jc(e)}),this.register(function(e){return new Xc(e)}),this.register(function(e){return new Yc(e)}),this.register(function(e){return new zc(e)}),this.register(function(e){return new qc(e)}),this.register(function(e){return new Hc(e)}),this.register(function(e){return new Kc(e)}),this.register(function(e){return new Zc(e)}),this.register(function(e){return new Fc(e)}),this.register(function(e){return new th(e)}),this.register(function(e){return new eh(e)})}load(t,e,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=$i.extractUrlBase(t);o=$i.resolveURL(c,this.path)}else o=$i.extractUrlBase(t);this.manager.itemStart(t);let a=function(c){s?s(c):console.error(c),r.manager.itemError(t),r.manager.itemEnd(t)},l=new Or(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{r.parse(c,o,function(h){e(h),r.manager.itemEnd(t)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,s){let r,o={},a={},l=new TextDecoder;if(typeof t=="string")r=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===Mf){try{o[fe.KHR_BINARY_GLTF]=new nh(t)}catch(u){s&&s(u);return}r=JSON.parse(o[fe.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(t));else r=t;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new ch(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case fe.KHR_MATERIALS_UNLIT:o[u]=new Bc;break;case fe.KHR_DRACO_MESH_COMPRESSION:o[u]=new ih(r,this.dracoLoader);break;case fe.KHR_TEXTURE_TRANSFORM:o[u]=new sh;break;case fe.KHR_MESH_QUANTIZATION:o[u]=new rh;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(t,e){let n=this;return new Promise(function(s,r){n.parse(t,e,s,r)})}};function vx(){let i={};return{get:function(t){return i[t]},add:function(t,e){i[t]=e},remove:function(t){delete i[t]},removeAll:function(){i={}}}}var fe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Fc=class{constructor(t){this.parser=t,this.name=fe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,e=this.parser.json.nodes||[];for(let n=0,s=e.length;n<s;n++){let r=e[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){let e=this.parser,n="light:"+t,s=e.cache.get(n);if(s)return s;let r=e.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[t],c,h=new _t(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],un);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ji(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ia(h),c.distance=u;break;case"spot":c=new na(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Ii(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=e.createUniqueName(l.name||"light_"+t),s=Promise.resolve(c),e.cache.add(n,s),s}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){let e=this,n=this.parser,r=n.json.nodes[t],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(e.cache,a,l)})}},Bc=class{constructor(){this.name=fe.KHR_MATERIALS_UNLIT}getMaterialType(){return Ce}extendParams(t,e,n){let s=[];t.color=new _t(1,1,1),t.opacity=1;let r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],un),t.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(t,"map",r.baseColorTexture,Ge))}return Promise.all(s)}},zc=class{constructor(t){this.parser=t,this.name=fe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(e.emissiveIntensity=r),Promise.resolve()}},Gc=class{constructor(t){this.parser=t,this.name=fe.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(e.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(e,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new Ft(a,a)}return Promise.all(r)}},Vc=class{constructor(t){this.parser=t,this.name=fe.KHR_MATERIALS_DISPERSION}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(t,e){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return e.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Hc=class{constructor(t){this.parser=t,this.name=fe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(e.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(e.iridescenceIOR=o.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Wc=class{constructor(t){this.parser=t,this.name=fe.KHR_MATERIALS_SHEEN}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];e.sheenColor=new _t(0,0,0),e.sheenRoughness=0,e.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],un)}return o.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(e,"sheenColorMap",o.sheenColorTexture,Ge)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},jc=class{constructor(t){this.parser=t,this.name=fe.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(e.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(e,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Xc=class{constructor(t){this.parser=t,this.name=fe.KHR_MATERIALS_VOLUME}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];e.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(e,"thicknessMap",o.thicknessTexture)),e.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return e.attenuationColor=new _t().setRGB(a[0],a[1],a[2],un),Promise.all(r)}},Yc=class{constructor(t){this.parser=t,this.name=fe.KHR_MATERIALS_IOR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(t,e){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return e.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},qc=class{constructor(t){this.parser=t,this.name=fe.KHR_MATERIALS_SPECULAR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];e.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(e,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return e.specularColor=new _t().setRGB(a[0],a[1],a[2],un),o.specularColorTexture!==void 0&&r.push(n.assignTexture(e,"specularColorMap",o.specularColorTexture,Ge)),Promise.all(r)}},Zc=class{constructor(t){this.parser=t,this.name=fe.EXT_MATERIALS_BUMP}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return e.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(e,"bumpMap",o.bumpTexture)),Promise.all(r)}},Kc=class{constructor(t){this.parser=t,this.name=fe.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(e.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(e.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(e,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Jc=class{constructor(t){this.parser=t,this.name=fe.KHR_TEXTURE_BASISU}loadTexture(t){let e=this.parser,n=e.json,s=n.textures[t];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,r.source,o)}},$c=class{constructor(t){this.parser=t,this.name=fe.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){let e=this.name,n=this.parser,s=n.json,r=s.textures[t];if(!r.extensions||!r.extensions[e])return null;let o=r.extensions[e],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(t,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){let e=new Image;e.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}},Qc=class{constructor(t){this.parser=t,this.name=fe.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){let e=this.name,n=this.parser,s=n.json,r=s.textures[t];if(!r.extensions||!r.extensions[e])return null;let o=r.extensions[e],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(t,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){let e=new Image;e.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}},th=class{constructor(t){this.name=fe.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){let e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},eh=class{constructor(t){this.name=fe.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=e.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==zn.TRIANGLES&&c.mode!==zn.TRIANGLE_STRIP&&c.mode!==zn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let g of u){let x=new ne,m=new F,p=new be,S=new F(1,1,1),T=new sn(g.geometry,g.material,f);for(let v=0;v<f;v++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,v),l.SCALE&&S.fromBufferAttribute(l.SCALE,v),T.setMatrixAt(v,x.compose(m,p,S));for(let v in l)if(v==="_COLOR_0"){let B=l[v];T.instanceColor=new ms(B.array,B.itemSize,B.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&g.geometry.setAttribute(v,l[v]);me.prototype.copy.call(T,g),this.parser.assignFinalMaterial(T),d.push(T)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},Mf="glTF",Gr=12,_f={JSON:1313821514,BIN:5130562},nh=class{constructor(t){this.name=fe.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(t,0,Gr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Mf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Gr,r=new DataView(t,Gr),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===_f.JSON){let c=new Uint8Array(t,Gr+o,a);this.content=n.decode(c)}else if(l===_f.BIN){let c=Gr+o;this.body=t.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},ih=class{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=fe.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){let n=this.json,s=this.dracoLoader,r=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=ah[h]||h.toLowerCase();a[u]=o[h]}for(let h in t.attributes){let u=ah[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[t.attributes[h]],d=or[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return e.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let g in d.attributes){let x=d.attributes[g],m=l[g];m!==void 0&&(x.normalized=m)}u(d)},a,c,un,f)})})}},sh=class{constructor(){this.name=fe.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}},rh=class{constructor(){this.name=fe.KHR_MESH_QUANTIZATION}},pa=class extends qi{constructor(t,e,n,s){super(t,e,n,s)}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s*3+s;for(let o=0;o!==s;o++)e[o]=n[r+o];return e}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-e,u=(n-e)/h,f=u*u,d=f*u,g=t*c,x=g-c,m=-2*d+3*f,p=d-f,S=1-m,T=p-f+u;for(let v=0;v!==a;v++){let B=o[x+v+a],P=o[x+v+l]*h,L=o[g+v+a],k=o[g+v]*h;r[v]=S*B+T*P+m*L+p*k}return r}},Mx=new be,oh=class extends pa{interpolate_(t,e,n,s){let r=super.interpolate_(t,e,n,s);return Mx.fromArray(r).normalize().toArray(r),r}},zn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},or={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},xf={9728:hn,9729:Mn,9984:xc,9985:wr,9986:Fs,9987:si},yf={33071:vi,33648:Cr,10497:bi},Nc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ah={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Qi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Sx={CUBICSPLINE:void 0,LINEAR:Ks,STEP:Zs},kc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function bx(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new le({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ri})),i.DefaultMaterial}function vs(i,t,e){for(let n in e.extensions)i[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function Ii(i,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(i.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function Tx(i,t,e){let n=!1,s=!1,r=!1;for(let c=0,h=t.length;c<h;c++){let u=t[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,h=t.length;c<h;c++){let u=t[c];if(n){let f=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){let f=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function wx(i,t){if(i.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)i.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){let e=t.extras.targetNames;if(i.morphTargetInfluences.length===e.length){i.morphTargetDictionary={};for(let n=0,s=e.length;n<s;n++)i.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Ax(i){let t,e=i.extensions&&i.extensions[fe.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+Oc(e.attributes):t=i.indices+":"+Oc(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)t+=":"+Oc(i.targets[n]);return t}function Oc(i){let t="",e=Object.keys(i).sort();for(let n=0,s=e.length;n<s;n++)t+=e[n]+":"+i[e[n]]+";";return t}function lh(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Ex(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Rx=new ne,ch=class{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new vx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new ta(this.options.manager):this.textureLoader=new sa(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Or(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return vs(r,a,s),Ii(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){let t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=e.length;s<r;s++){let o=e[s].joints;for(let a=0,l=o.length;a<l;a++)t[o[a]].isBone=!0}for(let s=0,r=t.length;s<r;s++){let o=t[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,s),s.name+="_instance_"+t.uses[e]++,s}_invokeOne(t){let e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){let s=t(e[n]);if(s)return s}return null}_invokeAll(t){let e=Object.values(this.plugins);e.unshift(this);let n=[];for(let s=0;s<e.length;s++){let r=t(e[s]);r&&n.push(r)}return n}getDependency(t,e){let n=t+":"+e,s=this.cache.get(n);if(!s){switch(t){case"scene":s=this.loadScene(e);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":s=this.loadAccessor(e);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":s=this.loadBuffer(e);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":s=this.loadSkin(e);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":s=this.loadCamera(e);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(t,e)}),!s)throw new Error("Unknown type: "+t);break}this.cache.add(n,s)}return s}getDependencies(t){let e=this.cache.get(t);if(!e){let n=this,s=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(s.map(function(r,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){let e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[fe.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load($i.resolveURL(e.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){let e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){let s=e.byteLength||0,r=e.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(t){let e=this,n=this.json,s=this.json.accessors[t];if(s.bufferView===void 0&&s.sparse===void 0){let o=Nc[s.type],a=or[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new ke(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Nc[s.type],c=or[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,x,m;if(d&&d!==u){let p=Math.floor(f/d),S="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,T=e.cache.get(S);T||(x=new c(a,p*d,s.count*d/h),T=new Dr(x,d/h),e.cache.add(S,T)),m=new Ur(T,l,f%d/h,g)}else a===null?x=new c(s.count*l):x=new c(a,f,s.count*l),m=new ke(x,l,g);if(s.sparse!==void 0){let p=Nc.SCALAR,S=or[s.sparse.indices.componentType],T=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,B=new S(o[1],T,s.sparse.count*p),P=new c(o[2],v,s.sparse.count*l);a!==null&&(m=new ke(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let L=0,k=B.length;L<k;L++){let _=B[L];if(m.setX(_,P[L*l]),l>=2&&m.setY(_,P[L*l+1]),l>=3&&m.setZ(_,P[L*l+2]),l>=4&&m.setW(_,P[L*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(t){let e=this.json,n=this.options,r=e.textures[t].source,o=e.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(t,r,a)}loadTextureImage(t,e,n){let s=this,r=this.json,o=r.textures[t],a=r.images[e],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=xf[f.magFilter]||Mn,h.minFilter=xf[f.minFilter]||si,h.wrapS=yf[f.wrapS]||bi,h.wrapT=yf[f.wrapT]||bi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==hn&&h.minFilter!==Mn,s.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,e){let n=this,s=this.json,r=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());let o=s.images[t],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let g=f;e.isImageBitmapLoader===!0&&(g=function(x){let m=new en(x);m.needsUpdate=!0,f(m)}),e.load($i.resolveURL(u,r.path),g,void 0,d)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),Ii(u,o),u.userData.mimeType=o.mimeType||Ex(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[t]=h,h}assignTexture(t,e,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[fe.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[fe.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[fe.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),t[e]=o,o})}assignFinalMaterial(t){let e=t.geometry,n=t.material,s=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new gs,bn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(t.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new kr,bn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}t.material=n}getMaterialType(){return le}loadMaterial(t){let e=this,n=this.json,s=this.extensions,r=n.materials[t],o,a={},l=r.extensions||{},c=[];if(l[fe.KHR_MATERIALS_UNLIT]){let u=s[fe.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,e))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new _t(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],un),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(e.assignTexture(a,"map",u.baseColorTexture,Ge)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(e.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(t,a)})))}r.doubleSided===!0&&(a.side=Ne);let h=r.alphaMode||kc.OPAQUE;if(h===kc.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===kc.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Ce&&(c.push(e.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Ft(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Ce&&(c.push(e.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Ce){let u=r.emissiveFactor;a.emissive=new _t().setRGB(u[0],u[1],u[2],un)}return r.emissiveTexture!==void 0&&o!==Ce&&c.push(e.assignTexture(a,"emissiveMap",r.emissiveTexture,Ge)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Ii(u,r),e.associations.set(u,{materials:t}),r.extensions&&vs(s,u,r),u})}createUniqueName(t){let e=Le.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){let e=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[fe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(l){return vf(l,a,e)})}let o=[];for(let a=0,l=t.length;a<l;a++){let c=t[a],h=Ax(c),u=s[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[fe.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=vf(new Te,c,e),s[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(t){let e=this,n=this.json,s=this.extensions,r=n.meshes[t],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?bx(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(e.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,g=h.length;d<g;d++){let x=h[d],m=o[d],p,S=c[d];if(m.mode===zn.TRIANGLES||m.mode===zn.TRIANGLE_STRIP||m.mode===zn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new Vo(x,S):new qt(x,S),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===zn.TRIANGLE_STRIP?p.geometry=Uc(p.geometry,la):m.mode===zn.TRIANGLE_FAN&&(p.geometry=Uc(p.geometry,zr));else if(m.mode===zn.LINES)p=new Yo(x,S);else if(m.mode===zn.LINE_STRIP)p=new er(x,S);else if(m.mode===zn.LINE_LOOP)p=new qo(x,S);else if(m.mode===zn.POINTS)p=new nr(x,S);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&wx(p,r),p.name=e.createUniqueName(r.name||"mesh_"+t),Ii(p,r),m.extensions&&vs(s,p,m),e.assignFinalMaterial(p),u.push(p)}for(let d=0,g=u.length;d<g;d++)e.associations.set(u[d],{meshes:t,primitives:d});if(u.length===1)return r.extensions&&vs(s,u[0],r),u[0];let f=new Ae;r.extensions&&vs(s,f,r),e.associations.set(f,{meshes:t});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(t){let e,n=this.json.cameras[t],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new Ze(Ve.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(e=new Xi(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),Ii(e,n),Promise.resolve(e)}loadSkin(t){let e=this.json.skins[t],n=[];for(let s=0,r=e.joints.length;s<r;s++)n.push(this._loadNodeShallow(e.joints[s]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let f=new ne;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new Wo(a,l)})}loadAnimation(t){let e=this.json,n=this,s=e.animations[t],r=s.name?s.name:"animation_"+t,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],g=s.samplers[d.sampler],x=d.target,m=x.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,S=s.parameters!==void 0?s.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",S)),c.push(g),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],g=u[2],x=u[3],m=u[4],p=[];for(let S=0,T=f.length;S<T;S++){let v=f[S],B=d[S],P=g[S],L=x[S],k=m[S];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();let _=n._createAnimationTracks(v,B,P,L,k);if(_)for(let y=0;y<_.length;y++)p.push(_[y])}return new Qo(r,void 0,p)})}createNodeMesh(t){let e=this.json,n=this,s=e.nodes[t];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(t){let e=this.json,n=this,s=e.nodes[t],r=n._loadNodeShallow(t),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,Rx)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}_loadNodeShallow(t){let e=this.json,n=this.extensions,s=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let r=e.nodes[t],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){a.push(c)}),this.nodeCache[t]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new Nr:c.length>1?h=new Ae:c.length===1?h=c[0]:h=new me,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Ii(h,r),r.extensions&&vs(n,h,r),r.matrix!==void 0){let u=new ne;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){let e=this.extensions,n=this.json.scenes[t],s=this,r=new Ae;n.name&&(r.name=s.createUniqueName(n.name)),Ii(r,n),n.extensions&&vs(e,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof bn||f instanceof en)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=c(r),r})}_createAnimationTracks(t,e,n,s,r){let o=[],a=t.name?t.name:t.uuid,l=[];Qi[r.path]===Qi.weights?t.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(Qi[r.path]){case Qi.weights:c=Ai;break;case Qi.rotation:c=Ei;break;case Qi.position:case Qi.scale:c=Ri;break;default:n.itemSize===1?c=Ai:c=Ri;break}let h=s.interpolation!==void 0?Sx[s.interpolation]:Ks,u=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let g=new c(l[f]+"."+Qi[r.path],e.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){let n=lh(e.constructor),s=new Float32Array(e.length);for(let r=0,o=e.length;r<o;r++)s[r]=e[r]*n;e=s}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){let s=this instanceof Ei?oh:pa;return new s(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Cx(i,t,e){let n=t.attributes,s=new Fn;if(n.POSITION!==void 0){let a=e.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new F(l[0],l[1],l[2]),new F(c[0],c[1],c[2])),a.normalized){let h=lh(or[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=t.targets;if(r!==void 0){let a=new F,l=new F;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=e.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let x=lh(or[f.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new In;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function vf(i,t,e){let n=t.attributes,s=[];function r(o,a){return e.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=ah[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(t.indices!==void 0&&!i.index){let o=e.getDependency("accessor",t.indices).then(function(a){i.setIndex(a)});s.push(o)}return pe.workingColorSpace!==un&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${pe.workingColorSpace}" not supported.`),Ii(i,t),Cx(i,t,e),Promise.all(s).then(function(){return t.targets!==void 0?Tx(i,t.targets,e):i})}var{sin:ma,cos:bf,atan2:Tf,hypot:Ix,abs:Px}=Math;function on(i){return 4.29+.44*ma(3*i+.6)+.25*bf(2*i)+.14*ma(5*i)}var ze=(i,t)=>Px(Ix(i,t)-on(Tf(i,t))),Ln=(i,t)=>.19-.041*t+.08*ma(i*.8+t*.25),hh=new Zo(Array.from({length:128},(i,t)=>{let e=t*Math.PI/64,n=on(e);return new F(n*ma(e),0,n*bf(e))}),!0);hh.arcLengthDivisions=2048;var Lx=hh.getLength(),Sf=i=>hh.getPointAt((i/Lx%1+1)%1);function wf(i,t){let e=Sf(t),n=2.635,s;for(let o=0;o<5;o++){s=Sf(t+n);for(let a of[s,e])a.y=Ln(a.x,a.z);n+=2.635-s.distanceTo(e)}i.position.lerpVectors(e,s,.5),i.position.y+=.012;let r=s.sub(e).normalize();i.rotation.set(0,Tf(-r.z,r.x),Math.asin(r.y),"YZX")}function Af(i,t,e){let n=new Ae;i.add(n);let s=[],r=[],o=[];for(let[f,d,g,x]of[[-3.3,5.44,-4.5,3.7],[2.6,5.85,-5.4,3.1],[4.3,4.95,-3.6,1.8]]){let m=[],p=[],S=[];for(let v=0;v<166;v++){let B=t()*1.9-.95,P=.13+t()*.5,L=(t()-.5)*1.05,k=t()*1.45,_=.009+.042*t();for(let y=0;y<=16;y++){let E=y/16,D=B+P*(E-.5),O=m.length/3,H=d+.68+.25*Math.sin(D*5)+.15*Math.cos(D*8+L)+L*(1-D*D)+.11*Math.sin(D*12+k*3),Y=_*Math.sin(E*Math.PI);for(let Z of[-1,1])m.push(f+D*x,H+Z*Y,g+k+.24*Math.sin(D*6)+Z*Y*.64),S.push(.72+L,.82+L*.6,1);y&&p.push(O-2,O-1,O,O,O-1,O+1)}}let T=new Te;T.setAttribute("position",new Kt(m,3)),T.setAttribute("color",new Kt(S,3)),T.setIndex(p),n.add(new qt(T,new Ce({vertexColors:!0,side:Ne,transparent:!0,opacity:.27,depthWrite:!1})))}for(let f=0;f<11;f++){let d=new Ae,g,x;do g=t()*12-6,x=t()*12-6;while(ze(g,x)<1.3);for(let m of[-1,1]){let p=new Yi(.088,7);p.scale(1,.64,1),p.translate(m*.087,0,0),d.add(new qt(p,new Ce({color:[16751388,9887743,16775100][f%3],side:Ne})))}i.add(d),r.push({fly:d,x:g,z:x})}let a=new Te,l=new Float32Array(495);a.setAttribute("position",new ke(l,3));let c=new nr(a,new gs({color:16772523,size:.043,transparent:!0,opacity:.76,depthWrite:!1}));c.frustumCulled=!1,i.add(c);for(let f=0;f<165;f++)s.push([12*t()-6,4*t(),12*t()-6]);let h=new sn(new mn(1,0),new Ce({color:16768932,transparent:!0,opacity:.105,depthWrite:!1}),28);h.frustumCulled=!1,i.add(h);let u=new me;return(f,d)=>{n.position.set(.39*Math.sin(.26*f),.12*Math.cos(.6*f),.17*Math.cos(f*.3)),r.forEach(({fly:g,x,z:m},p)=>{let S=f*1.6+p*9;g.position.set(x+.45*Math.sin(S),e(x,m)+1.18+.21*Math.sin(S*2),m+.38*Math.cos(S)),g.rotation.y=S,g.children.forEach((T,v)=>T.rotation.y=(v?1:-1)*(.75+.64*Math.sin(f*28+p)))}),s.forEach(([g,x,m],p)=>{l[3*p]=g+.78*Math.sin(.8*f+p),l[3*p+1]=x+.44*Math.cos(f+p),l[3*p+2]=m+.44*Math.sin(.6*f+p)}),a.attributes.position.needsUpdate=!0;for(let g=0;g<28;g++){let x=(f*1.75+g/28)%1;(!o[g]||x<o[g].age)&&(o[g]={v:new F(-1.55,.036,0).applyQuaternion(d.quaternion).multiplyScalar(.85).add(d.position)}),o[g].age=x,u.position.copy(o[g].v),u.position.y+=x*.34,u.position.z+=x*.23*Math.sin(g),u.scale.setScalar(.105*Math.sin(Math.PI*x)),u.updateMatrix(),h.setMatrixAt(g,u.matrix)}h.instanceMatrix.needsUpdate=!0}}function Vr(i,t){let{max:e,min:n,abs:s,sin:r,cos:o}=Math,a=Ve.smoothstep(e(s(i),s(t)),6.12,7),l=.052*Ve.smoothstep(n(s(i),s(t)),5.96,7)+.009*r(3*i+2*t)+.005*o(7*i-t);return[i*(1-l*a),t*(1-l*a)]}function Ef(i,t){let e=47,n=()=>(e=e*16807%2147483647)/2147483647,{sin:s,cos:r,hypot:o,abs:a,max:l,min:c,PI:h}=Math,u=lt=>new _t(lt),f=Ve.smoothstep,d=(lt,J)=>s(lt*1.12+.55*s(J*2)+J*.61)+.58*r(J*1.73-lt*.31)+.22*s(3*lt+J*3),g=(lt,J)=>Ln(lt,J)+f(ze(lt,J),.86,2.1)*(.51-.042*J+.18*s(lt*.88+J)+.15*r(1.3*J)+.07*d(lt,J)+.04*s(5*lt)*r(4*J));function x(lt,J,A=!0){let C=new qt(lt,J);return C.receiveShadow=!0,C.castShadow=A,i.add(C),C}let m=new Tn(14,14,240,240).rotateX(-h/2),p=m.attributes.position,S=[];for(let lt=0;lt<p.count;lt++){let J=p.getX(lt),A=p.getZ(lt),C=ze(J,A),N=d(J,A);[J,A]=Vr(J,A),C=ze(J,A),p.setXYZ(lt,J,g(J,A),A);let R=u(5531698).lerp(u(11695650),f(N,-.4,.1));u(15252601).lerp(u(11170367),.45*(1-f(a(C-.32),.025,.1))).lerp(R,f(C+.05*N+.09*n(),.63+.06*s(J+A),.97)).multiplyScalar(.83+.24*n()+.05*N).toArray(S,lt*3)}m.setAttribute("color",new Kt(S,3)),m.computeVertexNormals();let T=()=>new le({vertexColors:!0,flatShading:!0,side:Ne}),v=x(m,T()),B=[],P=[],L=[];for(let lt=0;lt<4;lt++)for(let J=0;J<=240;J++){let A=J/240*14-7,C=[A,7,-A,-7][lt],N=[-7,A,7,-A][lt],R=B.length/3;[C,N]=Vr(C,N),[g(C,N),-.09,-.26,-.62,-.72,-1.02,-1.41,-1.65].forEach((K,et)=>{let dt=et===0?1:1-.004*et-.009*n()-.018*s(C*2+N)*et/7-(et===7?.017:0);if(B.push(C*dt,K+(et?.05*s(2*C+N)+.026*r(4*N-C)+.03*n():0),N*dt),u([7700534,5788466,8541237,6373684,10121296,5521469,3944760,2498349][et]).multiplyScalar(.72+.43*n()).toArray(P,(R+et)*3),J&&et){let it=R+et;L.push(it-9,it-8,it,it-9,it,it-1)}})}let k=new Te;k.setAttribute("position",new Kt(B,3)),k.setAttribute("color",new Kt(P,3)),k.setIndex(L);let _=x(k,T()),y=x(new Be(12.14,.12,12.14),new le({color:3417909}));y.position.y=-1.56;let E=new sn(new mn(1,0),new le,16500),D=new me,O=0;function H(lt,J,A,C,N,R,G){D.position.set(lt,J,A),D.scale.set(C,N,R),D.rotation.set(.3*n(),n()*6,.55*n()-.28),D.updateMatrix(),E.setMatrixAt(O,D.matrix),E.setColorAt(O++,u(G).multiplyScalar(.66+.55*n()))}for(let[lt,J,A]of[[-5.65,-4.8,4.4],[-4.9,-5.4,2.9],[4.85,-5.46,3.15],[-1.36,-1.45,2.8],[-.72,-1.72,1.9],[-5.94,3.55,2.1],[6,4.9,1.6]]){let C=g(lt,J);H(lt,C+.45,J,.11,.65,.11,4796448);for(let N=0;N<870;N++){let R=n(),G=n()*6.283,K=.14*A*(1-R**1.65)*Math.sqrt(n()),et=r(G)*K;H(lt+et+.17*s(R*5+lt)*R+.07*s(R*7),C+.25+A*R,J+s(G)*K,.115,.24,.12,et<-.12&&n()<.47?6848569:n()<.52?1525048:930350)}}for(let lt=0;lt<3200;lt++){let J=n()*13.84-6.92,A=n()*13.84-6.92,C=ze(J,A),N=g(J,A);if(!(c(a(J),a(A))>6.54)){if(C<.94){(C>.48||n()<.15)&&H(J,N+.004,A,.045,.016,.028,12223564);continue}if(d(J,A)<-.32&&n()<.62&&s(J*2.1)*r(A*2.6)>.08){let R=[16730406,16774335,7505151,16762150][Math.floor(a(J+A)*1.25)%4];for(let G=0;G<5;G++)H(J+.044*s(G*1.257),N+.39,A+.044*r(G*1.257),.039,.027,.04,R);H(J,N+.413,A,.033,.024,.033,15706903)}}}for(let lt=0;lt<44;lt++){let J=n()*12.6-6.3,A=n()*12.6-6.3;if(!(ze(J,A)<1.54||d(J,A)>.15))for(let C=0;C<74;C++){let N=n()*6.28,R=n()*.51;H(J+r(N)*R,g(J,A)+.22+.46*(.52-R)+n()*.16,A+s(N)*R,.144,.18,.15,n()<.35?9808702:4285227)}}for(let lt=0;lt<240;lt++){let J=n()*12.4-6.2,A=6.82+n()*.1,C=[J,A,-J,-A][lt%4],N=[-A,J,A,-J][lt%4],R=.07+n()*.23;H(C,-.4-n()*.94,N,R,.68*R,R,6705481)}E.count=O,E.castShadow=E.receiveShadow=!0,i.add(E);let Y={value:0},Z={value:new Ft},ut=Af(i,n,g);function nt(lt){lt.uniforms.skyTime=Y,lt.vertexShader=`uniform float skyTime;
`+lt.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
 vec2 groundXZ=position.xz;
 #ifdef USE_INSTANCING
 groundXZ=instanceMatrix[3].xz;
 #endif
 float cover=sin(groundXZ.x*.63+skyTime*.32+sin(groundXZ.y*.72))+.53*cos(groundXZ.y*.97-skyTime*.27);
 vColor.rgb*=mix(.63,1.06,smoothstep(-1.25,.42,cover));`)}v.material.onBeforeCompile=nt,E.material.onBeforeCompile=nt;function yt(lt){let J=[],A=[],C=[];function N(dt,it,Dt,z){let ce=J.length/3;J.push(dt-Dt,it,0,dt+Dt,it,0),C.push(z,z,z,z,z,z),ce&&A.push(ce-2,ce-1,ce,ce,ce-1,ce+1)}if(N(0,0,lt?.022:.068,.19),N(.02,.45,lt?.018:.045,.61),lt?(N(.04,.63,.014,.8),N(.05,.7,.058,.86),N(.075,.87,.05,1),N(.11,1,.003,1.22)):N(.19,1,.002,1.15),lt){let dt=function(it,Dt,z,ce,Yt,Bt){let Rt=J.length/3;J.push(it-Yt,Dt,0,it+Yt,Dt,0,it+z,Dt+ce,.035),A.push(Rt,Rt+1,Rt+2);for(let he=0;he<9;he++)C.push(Bt)};for(let it of[-1,1]){dt(.02,.23,it*.19,.23,.026,.56);for(let Dt=0;Dt<3;Dt++)dt(.05,.67+Dt*.064,.097*it,.102,.035,1.08);dt(.082,.86,.08*it,.22,.01,1.25)}}let R=new Te;R.setAttribute("position",new Kt(J,3)),R.setAttribute("color",new Kt(C,3)),R.setIndex(A),R.computeVertexNormals();let G=new Jo({vertexColors:!0,side:Ne});G.onBeforeCompile=dt=>{nt(dt),dt.uniforms.breeze=Y,dt.uniforms.rider=Z,dt.vertexShader=`uniform float breeze;uniform vec2 rider;
`+dt.vertexShader.replace("#include <project_vertex>",`
 vec4 mvPosition=instanceMatrix*vec4(transformed,1.);
 vec2 patchXZ=instanceMatrix[3].xz;
 float gust=sin(patchXZ.x*1.9+patchXZ.y*.85-breeze*2.)+.4*sin(patchXZ.y*3.1+patchXZ.x*3.4-breeze*3.1);
 gust+=.19*sin(dot(patchXZ,vec2(7.,5.))+5.*breeze)+.58*sin(.72*patchXZ.x-breeze*1.12);
 vec2 delta=patchXZ-rider;
 mvPosition.xz+=delta*.29*(1.-smoothstep(.3,1.65,length(delta)))*position.y;
 vColor.rgb*=1.+.22*gust*position.y;
 mvPosition.xz+=vec2(.105,.043)*position.y*position.y*(.55+gust);
 mvPosition=modelViewMatrix*mvPosition;
 gl_Position=projectionMatrix*mvPosition;`)};let K=new sn(R,G,58e3),et=0;for(let dt=0;dt<58e3;dt++){let it=n()*13.78-6.89,Dt=n()*13.78-6.89,z=ze(it,Dt),ce=d(it,Dt);if(c(a(it),a(Dt))>6.54||z<.84+n()*.16||ce>-.16!==lt)continue;let Yt=(lt?.57+.1*ce:.23)+n()*.19;D.position.set(it,g(it,Dt)-.022,Dt),D.scale.set(.75+n()*.45,Yt,1),D.rotation.set(0,n()*h,.27*n()-.13),D.updateMatrix(),K.setMatrixAt(et,D.matrix),K.setColorAt(et++,u(lt?15239444:4354863).lerp(u(lt?16768854:12242245),n()*.7+.14+.13*s(3*it+Dt)))}K.count=et,K.receiveShadow=!0,i.add(K)}yt(!0),yt(!1),t.position.set(-10,7,-4),t.color.set(16769709),t.intensity=3.05;let bt=i.children.find(lt=>lt.isHemisphereLight);bt.color.set(13886975),bt.groundColor.set(15904137),bt.intensity=1.48;let It=new Ji(16773050,1.25);return It.position.set(2,4,-8),i.add(It),{height:g,groundMesh:v,cliffMesh:_,weather:(lt,J)=>{Y.value+=lt,Z.value.set(J.position.x,J.position.z),ut(Y.value,J)}}}var{sin:Jt,cos:xe,PI:ai,hypot:uh,abs:Hr}=Math,Dn=ai*2,Wr=(...i)=>new F(...i);function Rf(i,t,e,n){let s=i===1,r=i===2,o=i===3,a=i===4,l=i===5,c={},h=new me,u=Wr(0,1,0),f=[],d=A=>A[Math.floor(n()*A.length)],g=6698014,x=2240581,m=11874342,p=16773326,S=16186367,T=16760664;function v(A,C,N,R,G,K,et,dt=K,it=0){h.position.set(N,R,G),h.scale.set(K,et,dt),typeof it=="number"?h.rotation.set(0,it,0):h.quaternion.copy(it),h.updateMatrix(),(c[A]??=[]).push([C,h.matrix.clone()])}let B=A=>(...C)=>v(A,...C),P=B("rock"),L=B("orb"),k=B("box"),_=B("pole"),y=B("glow"),E=B("bulb"),D=B("cone");function O(A,C,N,R,G="pole"){let K=Wr(...C),et=Wr(...N),dt=et.clone().sub(K);v(G,A,...K.lerp(et,.5).toArray(),R,dt.length(),R,new be().setFromUnitVectors(u,dt.normalize()))}let H=A=>new be().setFromAxisAngle(Wr(1,0,0),A);function Y(A,C,N,R,G){let K={value:0},et=new qt(new Yi(1,96),new nn({clipping:!0,uniforms:{clock:K,deep:{value:new _t(a?8504036:l?1069206:r?27287:2131576)},shallow:{value:new _t(a?15006463:l?6796510:r?4843998:8114096)}},vertexShader:`#include <clipping_planes_pars_vertex>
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
  gl_FragColor=vec4(col,1.);}`}));et.rotation.x=-ai/2,et.scale.set(R,G,1),et.position.set(A,C,N),t.add(et),f.push(dt=>K.value=a?0:dt)}function Z(A,C,N){let R=e(A,C),G=o?5518115:5649464,K=[A+.12,R+N*.54,C];O(G,[A,R-.12,C],K,.058*N);let et=s?[15161735,16751033,16764890,16772587]:d([[9316119,13514775,16737061,16750376],[13130763,15701011,16760087,16768596]]);for(let dt=0;dt<8;dt++){let it=dt*2.4,Dt=(.2+n()*.14)*N,z=[A+Dt*Jt(it),R+N*(.72+dt*.042),C+Dt*xe(it)];O(G,K,z,.026*N);for(let ce=0;ce<38;ce++){let Yt=n(),Bt=n()*Dn,Rt=N*(.045+n()*.076);P(et[Math.min(3,Math.floor(Yt*2.6+n()*1.4))],z[0]+.37*N*(n()-.5),z[1]+(Yt-.5)*N*.2,z[2]+.18*N*Jt(Bt)*n(),Rt*1.42,Rt*.91,Rt*1.3,Bt)}}}function ut(A,C,N){let R=e(A,C);_(g,A,R+.25*N,C,.046*N,.58*N);for(let G=0;G<6;G++){let K=N*(.285-.036*G),et=R+N*(.28+.127*G);D(l?1652585:1330770,A,et,C,K,.39*N);for(let dt=0;dt<10;dt++){let it=dt*.628+G*1.2,Dt=K*(.65+.32*n());P(d(a?[14215934,16777215,15924218]:[1587291,1660010,2314374]),A+Dt*.6*Jt(it),et-.048*N,C+Dt*.6*xe(it),.32*K,.21*K,.61*K,it)}a&&D(S,A,et+.056*N,C,K*.91,.35*N)}}function nt(A,C,N,R){let G=a?7553836:9454883;k(5915965,A,N-.27*R,C,2.12*R,.74*R,1.64*R);for(let et=0;et<10;et++){k(et%2?G:11363640,A,N+R*(et+.5)*.123,C,2.03*R,.119*R,1.53*R);for(let dt of[-1,1])L(15050596,A+dt*.94*R,N+R*(et+.5)*.123,C+.77*R,.055*R,.055*R,.042*R)}for(let et=0;et<9;et++)k(G,A,N+(1.24+et*.09)*R,C,R*(1.96-et*.21),.093*R,1.53*R);for(let et of[-1,1]){let dt=new be().setFromAxisAngle(Wr(0,0,1),-et*.7);k(x,A+et*.62*R,N+1.59*R,C,1.69*R,.15*R,2*R,dt);for(let it=0;it<17;it++)k(a?S:d([6498850,8927274,11882030]),A+et*.62*R,N+1.69*R,C+R*(it-8)*.121,1.69*R,.109*R,.116*R,dt)}k(g,A-.42*R,N+.5*R,C+.788*R,.53*R,1.01*R,.09*R),E(T,A-.27*R,N+.47*R,C+.85*R,.042*R,.042*R);for(let[et,dt,it]of[[.43,.67,.56],[0,1.5,.32]]){k(g,A+et*R,N+dt*R,C+.78*R,(it+.1)*R,(it+.1)*R,.07*R);for(let Dt of[-1,1])for(let z of[-1,1])y(T,A+(et+Dt*it*.25)*R,N+(dt+z*it*.25)*R,C+.83*R,it*.43*R,it*.43*R,.028*R)}k(6631979,A+.59*R,N+1.96*R,C-.29*R,.31*R,.96*R,.32*R),k(a?S:x,A+.59*R,N+2.44*R,C-.29*R,.4*R,.12*R,.42*R);for(let et=0;et<4;et++)k(8541759,A-.41*R,N-.06*R*et,C+(.93+.17*et)*R,.76*R,.13*R,.21*R);let K=new sn(new mn(1,1),new Ce({color:16772577,transparent:!0,opacity:.14,depthWrite:!1}),12);K.frustumCulled=!1,t.add(K),f.push(et=>{for(let dt=0;dt<12;dt++){let it=(et*.36+dt/12)%1;h.position.set(A+(.59+.6*it*it+.12*Jt(it*8+et))*R,N+(2.5+it*1.72)*R,C-.29*R),h.scale.setScalar(R*(.09+.16*Jt(it*ai))*(1-it**5)),h.updateMatrix(),K.setMatrixAt(dt,h.matrix)}K.instanceMatrix.needsUpdate=!0})}let yt=[[-5.68,-5.18,3.48],[-4.39,-5.91,2.61],[5.21,-5.45,3.09],[6,-4.2,2.32],[-5.7,4.91,1.65],[5.79,5.39,1.57]];if(s){for(let[A,C,N]of[...yt,[-1.48,-1.31,2.68],[.83,-1.83,1.69]])Z(A,C,N);Y(.07,.73,.47,1.63,.76);for(let A=-10;A<=10;A++){let C=.47+A*.128,N=1.25-.0034*A*A;k(12208683,.07,N,C,.81,.085,.121);for(let R of[-1,1]){let G=.07+.382*R;A%2===0&&(_(m,G,N+.178,C,.032,.45),E(T,G,N+.422,C,.041,.054)),k(m,G,N+.34,C,.055,.058,.144,H(A*.052))}}for(let A=0;A<56;A++){let C=n()*Dn,N=.41+.48*n(),R=.07+1.63*Jt(C)*N,G=.47+.76*xe(C)*N;Hr(R-.07)<.5||(L(4621390,R,.749,G,.115,.014,.084,C),A%3===0&&L(16753603,R,.79,G,.056,.048))}for(let A=0;A<110;A++){let C=A*Dn/110;P(7569523,.07+1.61*Jt(C),.77,.47+.76*xe(C),.128,.063+n()*.08,.11)}}if(r){let R=function(G,K,et,dt){let it=new qt(G,new le({color:K,side:Ne}));return it.position.set(et,dt,0),N.add(it),it};Y(0,.78,0,2.38,2.23);let A=-.87,C=-.51;for(let G=0;G<74;G++){let K=G*2.4,et=.96*n();P(d([3426647,7240057,5396578]),A+Jt(K)*et,.87,C+xe(K)*et,.29,.29+n()*.25,.29)}for(let G=0;G<8;G++){let K=.59-G*.036,et=1.39+G*.348;_(G%4<2?p:m,A,et,C,K,.359),G%2&&k(x,A,et,C+K,.124,.21,.04)}k(g,A,1.62,C+.6,.29,.55,.065);for(let G=0;G<2;G++)_(x,A,4.01+G*.73,C,.57,.088);for(let G=0;G<24;G++){let K=G*Dn/24;_(x,A+.535*Jt(K),4.16,C+.535*xe(K),.014,.28),O(x,[A+.535*Jt(K),4.29,C+.535*xe(K)],[A+.535*Jt(K+Dn/24),4.29,C+.535*xe(K+Dn/24)],.017),G%3===0&&_(x,A+.32*Jt(K),4.37,C+.32*xe(K),.022,.72)}E(16770971,A,4.37,C,.295,.34),D(m,A,5.01,C,.55,.49),_(x,A,5.35,C,.025,.33);let N=new Ae;t.add(N),R(new gn(1,20,10),10044723,0,0).scale.set(.53,.14,.18),R(new rn(.015,.019,1.28),g,0,.64);for(let G of[-1,1]){let K=new Te;K.setAttribute("position",new Kt([G*.032,.2,0,G*.45,.25,0,G*.032,G===1?1.21:1,.01],3)),K.computeVertexNormals(),R(K,G===1?S:16748855,0,0)}f.push(G=>{N.position.set(.98+.22*Jt(.57*G),.858+.026*Jt(2*G),.67+.16*xe(G*.57)),N.rotation.set(.07*Jt(2*G),-.36+.14*Jt(G*.57),.045*Jt(G*2.4))});for(let[G,K,et]of yt){let dt=e(G,K);L(15977603,G,dt+.016,K,.61,.225,.62);for(let it=0;it<21;it++){let Dt=Dn*it/21;P(it%3?5661552:8751236,G+.55*Jt(Dt),dt+.048,K+.55*xe(Dt),.162,.085+.18*n(),.157)}O(9720619,[G,dt+.06,K],[G+.22,dt+et*.83,K],.097);for(let it=0;it<12;it++){let Dt=it*2.4,z=.64+n()*.51;for(let ce=0;ce<8;ce++){let Yt=ce/8;P(it%2?1995077:6790456,G+.22+Yt*z*Jt(Dt),dt+et*.83+.26*Jt(ai*Yt)-Yt*Yt*.39,K+Yt*z*xe(Dt),.14*(1-Yt*.68),.061,.21,Dt)}}}}if(o||a||l){for(let[A,C,N]of yt)if(!(a&&C<0&&A>0))for(let R=0;R<4;R++){let G=A+.69*Jt(R*1.6),K=C+.67*xe(R*1.6);ze(G,K)>1.38&&(o?Z:ut)(G,K,N*(R?.51+n()*.31:1.2))}}if(o||a){nt(-.85,-.91,1.07,1.02),a&&nt(5.21,-5.45,e(5.21,-5.45)+.13,.84);for(let[A,C,N]of[[1.58,-1.26,2.94],[-2.17,.36,1.75],[1.98,.07,1.6]])(a?ut:Z)(A,C,N);for(let A=0;A<21;A++){let C=1.9+A*.073,N=on(C)+1.06,R=N*Jt(C),G=N*xe(C),K=e(R,G);if(k(g,R,K+.25,G,.091,.59,.091),A){let et=C-.073,dt=on(et)+1.06,it=dt*Jt(et),Dt=dt*xe(et);for(let z of[.22,.46])O(12223828,[R,K+z,G],[it,e(it,Dt)+z,Dt],.035)}}if(a){let N=e(.95,1.06);L(S,.95,N+.34,1.06,.39,.41),L(S,.95,N+.88,1.06,.285,.29),_(m,.95,N+.65,1.06,.306,.109),k(m,.95-.16,N+.49,1.06+.31,.106,.34,.086),_(x,.95,N+1.15,1.06,.37,.049),_(x,.95,N+1.29,1.06,.245,.29);for(let R of[-1,1])L(x,.95+R*.1,N+.94,1.06+.253,.036,.036),O(g,[.95,N+.43,1.06],[.95+.62*R,N+.77,1.06],.032);O(16347915,[.95,N+.84,1.06+.23],[.95,N+.84,1.06+.51],.058)}else for(let A=0;A<21;A++){let C=n()*2.22-.89,N=.31+n()*.99,R=e(C,N),G=.102+n()*.13;for(let K=0;K<7;K++)P(15227657,C+G*.5*Jt(K*.9),R+G*.68,N+G*.5*xe(K*.9),.61*G,.83*G,.61*G);_(5334052,C,R+G*1.54,N,.024,.14)}}if(l){Y(.54,.78,.59,1.35,.93);let A=-1.14,C=-1.08;_(5531527,A,1.54,C,1.03,1.37);for(let N=0;N<20;N++){let R=N*ai/10;y(N%3?T:9692671,A+1.027*Jt(R),1.78,C+1.027*xe(R),.159,.31,.036,R)}_(x,A,2.27,C,1.17,.15),L(10788565,A,2.29,C,1.04,.98);for(let N=0;N<16;N++){let R=N*ai/8;for(let G=0;G<8;G++){let K=et=>[A+1.06*Jt(R)*xe(et),2.3+Jt(et),C+1.06*xe(R)*xe(et)];O(5396097,K(G*.19),K((G+1)*.19),.014)}}O(x,[A,2.57,C],[A+.95,3.97,C+.7],.21),O(T,[A+.89,3.86,C+.65],[A+.99,4.04,C+.74],.249),E(16772266,2.13,5.67,-4.25,.839,.839);for(let N=0;N<400;N++){let R=n()*15-7.5,G=3.3+n()*3.85,K=.006+.022*n()**3;E(N%3?16382975:16696954,R,G,-6.4+n()*1.42,K,K),N%17===0&&(y(S,R,G,-5.47,.012,.155,.009),y(S,R,G,-5.47,.111,.012,.009))}for(let N=0;N<3;N++){let R=new Tn(1,1,84,1),G=R.attributes.position,K=[];for(let dt=0;dt<170;dt++){let it=dt%85/84;K.push(1,1,1,(dt<85?.015:.43)*Jt(ai*it)*(.67+.32*Jt(it*125+N)))}R.setAttribute("color",new Kt(K,4));let et=new qt(R,new Ce({color:[2555849,6468095,11176959][N],transparent:!0,vertexColors:!0,opacity:1,depthWrite:!1,side:Ne}));et.frustumCulled=!1,t.add(et),f.push(dt=>{for(let it=0;it<G.count;it++){let Dt=it%85/84;G.setXYZ(it,13*Dt-6.5,5.1+N*.26+.58*Jt(8*Dt+dt*.31+N*.38)+.29*xe(Dt*16-dt*.33)+(it<85?(1.3+.45*xe(35*Dt+dt))*Jt(ai*Dt):0),-5.75+.45*Jt(Dt*6))}G.needsUpdate=!0})}}if(l){_(2307668,-1.14,.94,-1.08,1.16,.73);for(let A=0;A<22;A++){let C=A*Dn/22,N=-1.14+1.106*Jt(C),R=-1.08+1.106*xe(C);_(T,N,2.42,R,.016,.28),O(p,[N,2.57,R],[-1.14+1.106*Jt(C+Dn/22),2.57,-1.08+1.106*xe(C+Dn/22)],.012)}for(let A=0;A<40;A++){let C=A*Dn/40;P(4020628,.54+1.34*Jt(C),.82,.59+.95*xe(C),.135,n()*.14+.05,.125)}}if(o||a)for(let A=0;A<5;A++){let C=3.59+A*.29,N=on(C)+1.09,R=N*Jt(C),G=N*xe(C),K=e(R,G);_(x,R,K+.59,G,.042,1.21),y(T,R,K+1.23,G,.153,.251,.152),D(x,R,K+1.424,G,.18,.19),a&&D(S,R,K+1.473,G,.142,.15)}if(s||o)for(let A=0;A<185;A++){let C=n()*Dn,N=on(C)+.8+n()*.71,R=N*Jt(C),G=N*xe(C);if(Hr(R)>6.38||Hr(G)>6.38)continue;let K=e(R,G);if(s)for(let et=0;et<8;et++)P(d([5340982,7510594,9813854]),R+.112*Jt(et),K+.106,G+.112*xe(et),.095,.081+n()*.136,.109);else _(15385489,R,K+.078,G,.023,.17),L(13321767,R,K+.172,G,.093,.062),E(16773320,R+.031,K+.225,G,.018,.012)}for(let A=0;A<12500;A++){let C=n()*13.5-6.75,N=n()*13.5-6.75,R=ze(C,N),G=uh(C,N);if(R<.81||r&&G<2.55||s&&uh((C-.07)/1.78,(N-.47)/.89)<1||l&&uh((C-.54)/1.46,(N-.59)/1.09)<1||Math.min(Hr(C),Hr(N))>6.51)continue;let K=e(C,N),et=Jt(C*2+Jt(N*2))+xe(N*3),dt=n()*6.28;if(r&&G>on(Math.atan2(C,N))+1.38){A%5===0&&P(16056301,C,K+.019,N,.078,.014,.023,dt);continue}if(a){A%13===0&&P(16382975,C,K-.04,N,.26,.083+n()*.06,.214);continue}if(o)P(d([11483417,9973786,16757558,13593122]),C,K+.035,N,.075,.03,.042,dt),A%8===0&&et>0&&P(9850910,C,K+.09,N,.119,.119,.146);else{let it=.105+n()*.18;if(r&&et<.43)continue;if(D(d(r?[8165176,11777108]:l?[2704521,3302787,6703774]:[4683058,8170045,9942592]),C,K+it*.39,N,.062,it,.037,dt),et>.43&&A%3===0){let Dt=l?7518974:r?p:et>1.2?16737429:16773831;for(let z=0;z<4;z++)P(Dt,C+.039*Jt(z*ai/2),K+it,N+.039*xe(z*ai/2),.044,.032,.045);E(T,C,K+it+.03,N,.021,.019)}}}for(let A=0;A<1250;A++){let C=n()*Dn,N=on(C)+(n()>.5?-1:1)*(.58+n()*.31),R=N*Jt(C),G=N*xe(C);P(a?14609916:10056266,R,e(R,G)+.007,G,.047,.012,.021,C)}let bt={rock:new mn(1,0),orb:new gn(1,16,10),bulb:new gn(1,10,8),glow:new Be,box:new Be,pole:new rn(1,1,1,16),cone:new wi(1,1,7)};for(let[A,C]of Object.entries(c)){let N=A==="bulb"||A==="glow",R=new sn(bt[A],N?new Ce:new le,C.length);C.forEach(([G,K],et)=>{R.setMatrixAt(et,K),R.setColorAt(et,new _t(G))}),R.castShadow=R.receiveShadow=!N,t.add(R)}let It=a?680:r?63:218,lt=new sn(new mn(1,0),new Ce({color:[0,16762584,16776166,16748832,15398655,16772471][i]}),It);lt.frustumCulled=!1,t.add(lt);let J=Array.from({length:It},()=>[n()*12.4-6.2,n()*6.2,n()*12.4-6.2]);return A=>{for(let C of f)C(A);J.forEach(([C,N,R],G)=>{let K=(N-A*[0,.83,.09,1.17,1.36,0][i]%6.2+6.2)%6.2;h.position.set(C+.58*Jt(A+G),l?.61+.35*Jt(A*1.37+G)+N*.36:K+.26,R+.55*xe(.67*A+G)),h.rotation.set(A+G,A*1.7,G);let et=[0,.067,.019,.085,.029,.024+.021*Jt(A*2+G)][i];h.scale.set(et,et*(a||l?1:.39),et*.82),h.updateMatrix(),lt.setMatrixAt(G,h.matrix)}),lt.instanceMatrix.needsUpdate=!0}}function Cf(i,t,e){let n=i.geometry.clone(),s=new Ft,r=new WeakMap,o=n.attributes.position,a=n.attributes.color,l=new Float32Array(o.count),c=e?e.geometry.clone():null,h=c?.attributes.position,u=c?.attributes.color,f=h?new Float32Array(h.count):null;function d(x){if(r.has(x))return r.get(x);let m=new Cn(new F(1,0,0),100);return x.traverse(p=>{if(!p.material)return;let S=Array.isArray(p.material)?p.material:[p.material];for(let T of S)T.clippingPlanes=[m],T.clipShadows=!0,T.needsUpdate=!0}),r.set(x,m),m}let g;return(x,m,p,S)=>{g&&S>=1&&(g!==t?g.removeFromParent():t.visible=!1,g=null,i.geometry=p.geometry,e&&p.cliffGeometry&&(e.geometry=p.cliffGeometry));let T=p.isSummer?t:p.extra,v=d(T);if(S>=1){v.constant=100,e&&p.cliffGeometry&&e.geometry!==p.cliffGeometry&&(e.geometry=p.cliffGeometry);return}if(!g){g=m.isSummer?t:m.extra,g!==t&&i.parent.add(g),g.visible=!0;let y=x?.matrixWorld.elements;s.set(y?y[0]:1,y?y[2]:0).normalize();for(let E=0;E<o.count;E++)l[E]=o.getX(E)*s.x+o.getZ(E)*s.y;if(h)for(let E=0;E<h.count;E++)f[E]=h.getX(E)*s.x+h.getZ(E)*s.y}let B=d(g),L=(7*(Math.abs(s.x)+Math.abs(s.y))+.45)*(1-2*S);v.normal.set(s.x,0,s.y),v.constant=-L,B.normal.copy(v.normal).negate(),B.constant=L,i.geometry=n;let k=m.geometry.attributes,_=p.geometry.attributes;for(let y=0;y<o.count;y++){let E=Ve.smoothstep(l[y]-L,-.78,.78),D=y*3;o.array[D+1]=k.position.array[D+1]*(1-E)+_.position.array[D+1]*E;for(let O=D;O<D+3;O++)a.array[O]=k.color.array[O]*(1-E)+_.color.array[O]*E,n.attributes.normal.array[O]=k.normal.array[O]*(1-E)+_.normal.array[O]*E}if(n.attributes.normal.needsUpdate=o.needsUpdate=a.needsUpdate=!0,e&&m.cliffGeometry&&p.cliffGeometry)if(m.cliffGeometry===p.cliffGeometry)e.geometry=p.cliffGeometry;else{e.geometry=c;let y=m.cliffGeometry.attributes,E=p.cliffGeometry.attributes;for(let D=0;D<h.count;D++){let O=Ve.smoothstep(f[D]-L,-.78,.78),H=D*3;h.array[H+1]=y.position.array[H+1]*(1-O)+E.position.array[H+1]*O;for(let Y=H;Y<H+3;Y++)u.array[Y]=y.color.array[Y]*(1-O)+E.color.array[Y]*O}h.needsUpdate=u.needsUpdate=!0}}}var{sin:Gn,cos:Qn,PI:Pi,hypot:Dx}=Math;function If(i,t,e){let n={},s=new me,r=(..._)=>new F(..._);function o(_,y,E,D,O,H,Y,Z,ut=0){s.position.set(E,D,O),s.scale.set(H,Y,Z),s.rotation.set(0,ut,0),typeof ut!="number"&&s.quaternion.copy(ut),s.updateMatrix(),(n[_]??=[]).push([y,s.matrix.clone()])}let a=(..._)=>o("box",..._),l=(..._)=>o("orb",..._),c=(..._)=>o("lit",..._);function h(_,y,E,D){let O=r(..._),H=r(...y),Y=O.clone().lerp(H,.5);a(D,...Y.toArray(),E,O.distanceTo(H),E,new be().setFromUnitVectors(r(0,1,0),H.sub(O).normalize()))}let u=16759897,f=16772031,d=1651787;for(let[_,y,E,D]of[[1.7,-5.96,2.85,.43],[2.91,-5.79,4.95,.57],[4.14,-5.96,3.46,.46],[4.98,-5,2.33,.4],[3.85,-4.93,1.92,.41]]){let O=t(_,y)-.15;o("tower",2641524,_,O+E/2,y,D,E,D*.83);for(let H=0;H<32;H++){let Y=H*Pi/16;for(let Z=0;Z<E-.17;Z+=.149)e()<.48||c(e()<.28?u:9754618,_+Gn(Y)*D,O+Z+.1,y+Qn(Y)*D*.83,.062,.044,.018,Y)}for(let H=0;H<E;H+=.296)o("tower",9678270,_,O+H,y,D*1.025,.023,D*.85);for(let H=0;H<3;H++)o("ring",H===2?f:16755541,_,O+E-.14+H*.077,y,D*1.035,.04,D*.86);o("tower",d,_,O+E+.04,y,D*.83,.11,D*.69)}for(let _=0;_<42;_++){let y=e()*12-6,E=-6.49+e()*.66;if(y<-2||ze(y,E)<1)continue;let D=.55+e()*1.28,O=t(y,E);a(3425639,y,O+D*.36,E,.44,D,.31);for(let H=0;H<D*.78;H+=.21)c(H>.7?16166248:10342904,y,O+H,E+.16,.34,.034,.012)}for(let _=0;_<3800;_++){let y=e()*12.98-6.49,E=e()*12.98-6.49;if(ze(y,E)<1.13||Dx(y,E)<3||E<-4.45&&y>1||E<-5&&y<-4.65&&y>-5.9)continue;let D=t(y,E),O=(.11+e()**3*.71)*(E>3?.68:1);o("leaf",[1658701,3176029,5015909,7835208,12412210][Math.floor(e()*4.23)],y,D+O*.38,E,O*.49,O*.69,O*.49)}let g=-5.27,x=-5.21,m=t(g,x);o("tower",7626838,g,m-.22,x,.75,.57,.75);for(let _=0;_<2;_++){let y=m+.05+_*.56,E=.9-_*.18;for(let D=0;D<8;D++){let O=D*Pi/4;a(12335138,g+Gn(O)*E*.54,y+.25,x+Qn(O)*E*.54,.065,.57,.065);for(let H=0;H<7;H++){let Y=O+H*Pi/28;c(u,g+Gn(Y)*E*.89,y+.53+.09*Qn(8*Y),x+Qn(Y)*E*.89,.1,.034,.05,Y)}}o("roof",d,g,y+.69,x,E,.48,E),o("ring",16748589,g,y+.27,x,.27,.35,.27)}let p=(_,y)=>r(g+.54+4.5*_,m+.56-2.27*_-.36*Gn(Pi*_),-5.15+y*.21),S=[];for(let _ of[-1,1])for(let y=0;y<32;y++)h(p(y/32,_).toArray(),p((y+1)/32,_).toArray(),.019,d);for(let _ of[0,.54,1]){let y=p(_,0);h([y.x,t(y.x,y.z)-.1,y.z],y.toArray(),.064,d),a(d,y.x,y.y,y.z,.085,.07,.62)}for(let _=0;_<8;_++){let y=new Ae;i.add(y),S.push(y);for(let[E,D,O,H,Y]of[[-.15,.02,.31,.021,d],[-.31,.16,.13,.23,_%2?16729375:16759586],[-.2,.22,.034,.27,f]]){let Z=new qt(new Be(D,O,H),new le({color:Y}));Z.position.y=E,y.add(Z)}}let T={value:0},v=new qt(new Yi(1,100),new nn({clipping:!0,uniforms:{clock:T},vertexShader:`#include <clipping_planes_pars_vertex>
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
 }`}));v.rotation.x=-Pi/2,v.scale.set(2.56,2.28,1),v.position.set(.16,.81,.16),i.add(v),l(5470570,-.32,.79,-.61,1.66,.19,.75),l(1921905,-.35,1.09,-.58,1.33,.32,.52);for(let _=0;_<3;_++)l(_===2?16120831:11983597,-.4+_*.08,1.26+_*.082,-.58,1.46-_*.13,.115+_*.11,.55-_*.061);for(let _=0;_<38;_++){let y=_*Pi/19;c(f,-.35+1.29*Qn(y),1.13,-.58+.515*Gn(y),.034,.134,.03)}for(let _=0;_<12;_++)l(16056319,-.65-_*.026,1.65+_*.046,-.58,.31*(1-_/12),.084,.074);for(let _=0;_<26;_++){let y=-1-_*.073;a(11699545,y,.99,-.51,.081,.077,.25),_%4===0&&a(d,y,.762,-.51,.05,.44,.14)}for(let _=0;_<260;_++){let y=_*Pi/130,E=.96+.065*e();o("leaf",6583416,.16+2.56*E*Gn(y),.828,.16+2.28*E*Qn(y),.1,.04+e()*.09,.098)}for(let _=0;_<2;_++)for(let y=0;y<5;y++){let E=5.13+_*.94,D=2.58+y*.9,O=t(E,D);if(!(ze(E,D)<.88)){a(14268305,E,O+.19,D,.86,.82,.78);for(let H of[-1,1])a(d,E,O+.73,D+H*.246,1.03,.09,.59,new be().setFromAxisAngle(r(1,0,0),H*.51)),c(u,E,O+.563,D+H*.515,1,.033,.034);for(let H=-1;H<=1;H++)c(16751927,E+H*.24,O+.31,D+.395,.14,.27,.026);a(d,E,O+.89,D,1.12,.064,.07)}}for(let _=0;_<96;_++){let y=_*Pi/48,E=6.37*Gn(y),D=6.37*Qn(y);if(ze(E,D)<.94||D<-3)continue;let O=t(E,D);a(d,E,O+.23,D,.028,.55,.028),c(u,E,O+.53,D,.083,.135,.083)}let B=t(5.58,6.02);for(let _ of[4.79,6.37])a(8727835,_,B+.72,6.24,.107,1.68,.11),a(7693909,_,B+.08,6.24,.21,.42,.21),c(16730400,_,B+.91,6.39,.152,.21,.144);a(6497303,5.58,B+1.35,6.24,1.95,.44,.19);for(let _ of[-1,1])a(d,5.58,B+1.68,6.24+.175*_,2.14,.092,.46,new be().setFromAxisAngle(r(1,0,0),_*.51));if(c(u,5.58,B+1.545,6.59,2.12,.037,.04),typeof document.createElement("canvas").getContext=="function"){let _=document.createElement("canvas");_.width=512,_.height=160;let y=_.getContext("2d");y.fillStyle="#231e24",y.fillRect(0,0,512,160),y.strokeStyle="#f5c16f",y.lineWidth=6,y.strokeRect(6,6,500,148),y.fillStyle="#ffde8c",y.font='bold 122px "Microsoft YaHei",serif',y.textAlign="center",y.fillText("\u56DE\u9F99\u7A9D",256,122);let E=new ir(_);E.colorSpace=Ge;let D=new qt(new Tn(1.33,.416),new Ce({map:E}));D.position.set(5.58,B+1.34,6.35),i.add(D)}for(let _=0;_<102;_++){let y=-1.18+_*.022,E=.16+2.43*Gn(y),D=.16+2.16*Qn(y);a(_%3?11235401:11631954,E,.929,D,.049,.066,.26,y),_%5===0&&(a(6307378,E,.934,D,.038,.452,.038),c(u,E,1.172,D,.055,.047,.055))}for(let _=0;_<36;_++){let y=_/35,E=-5.35+.55*Gn(y*6),D=-4.77+3.63*y,O=t(E,D);a(12563361,E,O+.067,D,.51,.144,.128),_%4===0&&c(f,E+.252,O+.14,D,.041,.092,.043)}let P=new Ae;i.add(P);function L(_,y,E,D,O,H,Y,Z=!1){let ut=new qt(new Be(O,H,Y),Z?new Ce({color:_}):new le({color:_}));ut.position.set(y,E,D),P.add(ut)}L(9255457,0,0,0,.734,.105,.278),L(16495443,0,.14,0,.456,.171,.235,!0),L(2179666,0,.266,0,.598,.071,.36);for(let _ of[-.216,-.07,.07,.216])L(7418401,_,.151,0,.028,.185,.255);for(let _=0;_<80;_++){let y=_*Pi/40;c(_%4?16755775:f,.16+2.56*Gn(y),.953,.16+2.267*Qn(y),.036,.039,.036)}let k={box:new Be,lit:new Be,tower:new rn(1,1,1,32),ring:new rn(1,1,1,32),roof:new wi(1,1,8),orb:new gn(1,28,15),leaf:new mn(1,0)};for(let[_,y]of Object.entries(n)){let E=_==="lit"||_==="ring",D=new sn(k[_],E?new Ce:new le,y.length);y.forEach(([O,H],Y)=>{D.setColorAt(Y,new _t(O)),D.setMatrixAt(Y,H)}),D.castShadow=D.receiveShadow=!E,i.add(D)}return _=>{T.value=_,P.position.set(.21+.92*Gn(.43*_),.868+.015*Qn(2*_),1.13+.19*Gn(.86*_)),P.rotation.y=.25*Qn(.43*_),S.forEach((y,E)=>{let D=(_*.065+E/4)%2;y.position.copy(p(D<1?D:2-D,D<1?1:-1))})}}var{sin:Wt,cos:oe,atan2:ga,hypot:Xr,abs:jr,max:Ye,min:ar,PI:Oe,sqrt:yy,exp:Yr,floor:vy}=Math,Vn=Oe*2,li=(i=0,t=0,e=0)=>new F(i,t,e),ye=Ve.smoothstep,Fe=Ve.lerp,Ux=Ve.clamp,Xe=-.34,dh=.96,_a=.25,qr=[-1.15,-.65],ph=[{x:-3.92,z:5.32,r:.72,h:.48},{x:-.88,z:6.05,r:.64,h:.42},{x:4.68,z:5.12,r:.82,h:.5},{x:5.62,z:2.45,r:.68,h:.44},{x:5.78,z:-2.25,r:.74,h:.46},{x:1.38,z:-1.92,r:.52,h:.4}],Nx=[{type:"C",x:-5.65,z:-1.05,rot:1.25,s:.78,wall:15250023,shutter:3301976,roof:11029297,awning:12992302},{type:"A",x:-5.52,z:-2.48,rot:.95,s:.72,wall:14250834,shutter:2972510,roof:9846824},{type:"B",x:-4.45,z:-3.68,rot:.62,s:.74,wall:15783586,shutter:3694192,roof:11621942},{type:"C",x:-1.95,z:-5.62,rot:.14,s:.8,wall:15112072,shutter:2774614,roof:10175531,awning:2846335},{type:"A",x:-.42,z:-5.65,rot:-.04,s:.74,wall:15517820,shutter:3564634,roof:10898223},{type:"B",x:1.18,z:-5.82,rot:-.18,s:.78,wall:15983816,shutter:3037300,roof:11555636},{type:"C",x:3.32,z:-5.48,rot:-.48,s:.76,wall:14187350,shutter:3826770,roof:9977383,awning:13732405},{type:"A",x:-5.78,z:-4.12,rot:.78,s:.74,wall:15848616,shutter:2905700,roof:10372395},{type:"D",x:-4.58,z:-5.48,rot:.48,s:.88,wall:16050386,shutter:4871522,roof:11029809},{type:"A",x:-3.18,z:-6.02,rot:.28,s:.68,wall:14582370,shutter:3169620,roof:9846824},{type:"B",x:.42,z:-6.22,rot:-.1,s:.66,wall:15052125,shutter:2972520,roof:10372653},{type:"A",x:2.28,z:-6.16,rot:-.3,s:.68,wall:15784373,shutter:3893588,roof:11556149}],kx=[{kind:"cypress",x:-5.95,z:-.15,h:1.85},{kind:"cypress",x:-5.92,z:-3.25,h:2.15},{kind:"cypress",x:-3.68,z:-4.62,h:2.05},{kind:"cypress",x:-2.78,z:-5.22,h:1.75},{kind:"cypress",x:1.88,z:-5.48,h:1.95},{kind:"cypress",x:4.45,z:-4.92,h:1.78},{kind:"pine",x:-5.52,z:1.12,h:1.52},{kind:"pine",x:-3.85,z:-5.95,h:1.68},{kind:"pine",x:4.18,z:-5.88,h:1.55},{kind:"pine",x:5.62,z:-4.15,h:1.48},{kind:"pine",x:5.25,z:-5.65,h:1.62},{kind:"pine",x:-2.25,z:-.25,h:1.32}];function Ox(i,t){let e=((i-t+Oe)%Vn+Vn)%Vn-Oe;return jr(e)}function fh(i,t){return Wt(i*.91+.42*Wt(t*1.12))*.5+oe(t*1.23-.35*i)*.32+Wt(i*2.4+t*1.9)*.18}function mh(i){return 1-ye(Ox(i,dh),_a-.07,_a+.09)}function _n(i,t){let e=ga(i,t),n=Xr(i,t),s=on(e),r=jr(n-s),o=Ln(i,t),a=fh(i,t),l=mh(e),c=ye(-t,1,2.85),h=ye(-i,2.55,4.15)*ye(-t,-1.35,.55),u=Ye(c,h)*ye(n-s,.55,1.08),f=1-ye(i,2.6,5.2)*ye(t,-3.8,-1.2),d=u*(1-l)*f,g=ye(n-s,.78,1.38),x=ye(Ye(-t-4.05,(-i-4.25)*.92-.55+a*.18),0,1.25),m=Yr(-(((i+4.58)/1.45)**2+((t+5.48)/1.35)**2)),p=Ye(g*(.98+.14*a),0),S=Ye(x*(1.76+.18*a),m*2.25),T=Ye(o+.14,Fe(p,Ye(p,S),Ye(x,m))),v=1-ye(n-s,-1.18,-.74),B=Ye(0,s-.74-n),P=Fe(-.56,-1.04,ye(B,0,1.15))+.07*Wt(i*1.4+t*.9)+.04*oe(t*2.3-i*1.1),L=Xr((i-qr[0])/1.08,(t-qr[1])/.96),k=Yr(-L*L*1.35),_=Yr(-(((t+.55+(i+2.05)*.22)/.42)**2))*ye(i,-3.35,-2.45)*(1-ye(i,-1.25,-.95)),y=Fe(-.78,.44+.09*fh(i*2.8,t*2.8),ye(k,.12,.72)),E=ye(n-s,.72,1.22)*(1-d*.96),D=Ye(0,n-s-.72),O=Fe(-.42,-.94,ye(D,0,2.35))+.06*Wt(i*1.3-t*.8)+.04*oe(i*2.7+t*2.1),H=-10;for(let A of ph){let C=Xr(i-A.x,t-A.z)/A.r;if(C<1.45){let N=A.h*(1-ye(C,.15,1.18))+.06*fh(i*3.9,t*3.9);H=Ye(H,-.46+N)}}let Y=o;Y=Fe(Y,P,v);let ut=ye(k,.1,.75)*v;Y=Fe(Y,Ye(Y,y),ut),Y=Fe(Y,Ye(Y,-.12),_*.85*v),Y=Fe(Y,T,d),Y=Fe(Y,O,E),H>-.9&&(Y=Ye(Y,H));let nt=l*ye(jr(n-s),0,1.45)*(1-ye(jr(n-s),1.05,1.55)),yt=-.92+.05*Wt(i*2.2+t*1.8);Y=Fe(Y,yt,nt*.98);let bt=(1-l)*(1-ye(r,.64,.82));Y=Fe(Y,o,bt);let It=new _t,lt=Xe-Y,J=(1-l)*(1-ye(r,.55,.82));if(lt>0){let A=new _t(13812634),C=new _t(10208438),N=new _t(2050399);It.copy(A).lerp(C,ye(lt,0,.22)).lerp(N,ye(lt,.18,.62));let R=ye(H,-.45,-.1)*.45;It.lerp(new _t(5200469),R)}else{let A=new _t(7106153),C=new _t(12958372),N=new _t(10914157),R=new _t(7243076),G=new _t(11969640),K=R.clone().lerp(G,ye(a,-.35,.35)),et=C.clone().lerp(N,ye(a,-.25,.45));It.copy(A).lerp(et,ye(-lt,0,.18));let dt=ye(Y,.52,1.02)*ye(n-s,.88,1.55)*(1-ye(jr(a-.1),.28,.55)*.3);It.lerp(K,dt*.68),It.lerp(et,ut*.85),It.lerp(new _t(14010283),J*.92)}return It.multiplyScalar(.9+.12*a+.04*Wt(i*3.7+t*2.9)),{y:Y,color:It,depth:lt,landMask:d,channelMask:l}}function Pf(i,t){let e=i.clone(),n=e.attributes.position,s=e.attributes.color,r=new _t,o=[13352357,11638910,9403753,6973282,5068379,3621710,2568766,1778733];for(let a=0;a<4;a++)for(let l=0;l<=240;l++){let c=l/240*14-7,h=[c,7,-c,-7][a],u=[-7,c,7,-c][a];[h,u]=t(h,u);let f=_n(h,u).y,d=(a*241+l)*8,g=[f,f-.18,f-.42,-.66,-.9,-1.18,-1.44,-1.65],x=f;for(let m=0;m<8;m++){let p=m===0?0:.012*Wt(h*4.7+u*3.9+m*1.7)+.007*oe(h*9.2-u*7.3),S=m===0?1:1-.003*m-.012*Wt(h*2.1+u*1.7)*m/7+p-(m===7?.015:0),T=m===0?f:ar(x-.02,Fe(f,-1.65,m/7)+.042*Wt(h*3.2-u*2.4+m*.6)*(m<7?1:0)),v=m===0?f:ar(g[m],x-.015);x=ar(v,T),n.setXYZ(d+m,h*S,m===0?f:x,u*S),r.set(o[m]),m<=2&&f<Xe&&r.lerp(new _t(2973298),.48);let B=.86+.18*Wt(h*1.9+u*2.3+m*1.6)+.08*oe(h*6.1-u*4.7);r.multiplyScalar(B),s.setXYZ(d+m,r.r,r.g,r.b)}}return n.needsUpdate=!0,s.needsUpdate=!0,e.computeVertexNormals(),e}function ts(i,t,e,n=[1,1],s=!0){if(typeof document>"u"||typeof document.createElement!="function")return null;let r=document.createElement("canvas");if(!r?.getContext)return null;r.width=i,r.height=t;let o=r.getContext("2d");if(!o)return null;e(o,i,t);let a=new ir(r);return a.wrapS=a.wrapT=bi,a.repeat.set(n[0],n[1]),s&&(a.colorSpace=Ge),a.needsUpdate=!0,a}function Fx(){let i=ts(256,256,(l,c,h)=>{l.fillStyle="#f3efe8",l.fillRect(0,0,c,h);for(let f=0;f<900;f++){let d=f*73%c,g=f*137%h,x=4+f%14;l.fillStyle=f%2?"rgba(255,255,255,0.08)":"rgba(90,72,58,0.06)",l.fillRect(d,g,x,x*.8)}let u=l.createLinearGradient(0,h*.72,0,h);u.addColorStop(0,"rgba(70,58,48,0)"),u.addColorStop(1,"rgba(70,58,48,0.22)"),l.fillStyle=u,l.fillRect(0,h*.72,c,h*.28)},[1,1],!0),t=ts(256,256,(l,c,h)=>{l.fillStyle="#808080",l.fillRect(0,0,c,h);for(let u=0;u<1600;u++){let f=u*97%c,d=u*53%h,g=105+u*29%50;l.fillStyle=`rgb(${g},${g},${g})`,l.fillRect(f,d,3+u%6,2+u%4)}},[2,2],!1),e=ts(256,256,(l,c,h)=>{l.fillStyle="#a84c31",l.fillRect(0,0,c,h);let u=16,f=c/u;for(let x=0;x<u;x++){let m=l.createLinearGradient(x*f,0,(x+1)*f,0);m.addColorStop(0,"rgba(40,12,8,0.42)"),m.addColorStop(.42,"rgba(245,165,120,0.24)"),m.addColorStop(1,"rgba(40,12,8,0.45)"),l.fillStyle=m,l.fillRect(x*f,0,f,h)}let d=12,g=h/d;for(let x=0;x<d;x++){l.fillStyle="rgba(35,14,10,0.28)",l.fillRect(0,x*g,c,2.2);for(let m=0;m<u;m++)(x*7+m*13)%5===0?(l.fillStyle="rgba(255,210,165,0.14)",l.fillRect(m*f+1,x*g+2,f-2,g-3)):(x*3+m*11)%7===0&&(l.fillStyle="rgba(65,25,18,0.16)",l.fillRect(m*f+1,x*g+2,f-2,g-3))}},[2,1.5],!0),n=ts(256,256,(l,c,h)=>{l.fillStyle="#808080",l.fillRect(0,0,c,h);let u=16,f=c/u;for(let x=0;x<u;x++){let m=l.createLinearGradient(x*f,0,(x+1)*f,0);m.addColorStop(0,"#222"),m.addColorStop(.5,"#eee"),m.addColorStop(1,"#222"),l.fillStyle=m,l.fillRect(x*f,0,f,h)}let d=12,g=h/d;for(let x=0;x<d;x++)l.fillStyle="#181818",l.fillRect(0,x*g,c,2)},[2,1.5],!1),s=ts(256,256,(l,c,h)=>{l.fillStyle="#8f887b",l.fillRect(0,0,c,h);let u=8,f=h/u;for(let d=0;d<u;d++){let g=d%2*-18;for(;g<c;){let x=32+(d*17+Math.abs(g)*3)%26,m=168+(d*29+Math.abs(g)*7)%46;l.fillStyle=`rgb(${m},${m-8},${m-20})`,l.fillRect(g+2,d*f+2,x-3,f-3),g+=x}}},[2,1],!0),r=ts(256,256,(l,c,h)=>{l.fillStyle="#353535",l.fillRect(0,0,c,h);let u=8,f=h/u;for(let d=0;d<u;d++){let g=d%2*-18;for(;g<c;){let x=32+(d*17+Math.abs(g)*3)%26;l.fillStyle="#d4d4d4",l.fillRect(g+2,d*f+2,x-3,f-3),g+=x}}},[2,1],!1),o=ts(256,256,(l,c,h)=>{l.fillStyle="#cfc4af",l.fillRect(0,0,c,h);let u=10,f=h/u;for(let d=0;d<u;d++){let g=d%2*-14;for(;g<c;){let x=28+(d*13+Math.abs(g)*5)%22,m=202+(d*19+Math.abs(g)*11)%30;l.fillStyle=`rgb(${m},${m-9},${m-22})`,l.fillRect(g+1.5,d*f+1.5,x-3,f-3),g+=x}}l.fillStyle="rgba(255,250,235,0.22)",l.fillRect(0,0,c,10),l.fillRect(0,h-10,c,10)},[18,1],!0),a=ts(128,128,(l,c,h)=>{l.fillStyle="#785038",l.fillRect(0,0,c,h);for(let u=0;u<36;u++)l.fillStyle=u%2?"rgba(45,25,15,0.22)":"rgba(215,175,130,0.12)",l.fillRect(0,u*(h/36),c,2)},[1,1],!0);return{plasterMap:i,plasterBump:t,tileMap:e,tileBump:n,stoneMap:s,stoneBump:r,roadMap:o,woodMap:a}}function Bx(i){let t=new Map,e=new me,n=li(0,1,0);function s(a,l,c,h,u,f,d,g,x,m,p=0,S=!0){let T=t.get(a);T||(T={geo:l,mat:c,items:[],cast:S},t.set(a,T)),e.position.set(u,f,d),e.scale.set(g,x,m),typeof p=="number"?e.rotation.set(0,p,0):e.quaternion.copy(p),e.updateMatrix(),T.items.push([h,e.matrix.clone()])}function r(a,l,c,h,u,f,d,g=!0){let x=li(...u),m=li(...f),p=m.clone().sub(x),S=p.length();if(S<1e-4)return;let T=new be().setFromUnitVectors(n,p.normalize());s(a,l,c,h,(x.x+m.x)*.5,(x.y+m.y)*.5,(x.z+m.z)*.5,d,S,d,T,g)}function o(){let a=[];for(let[l,c]of t){if(!c.items.length)continue;let h=new sn(c.geo,c.mat,c.items.length);h.name="coast-"+l;let u=new _t;c.items.forEach(([f,d],g)=>{h.setMatrixAt(g,d),u.set(f),h.setColorAt(g,u)}),h.castShadow=c.cast,h.receiveShadow=!0,i.add(h),a.push(h)}return a}return{add:s,rod:r,flush:o}}function Lf(i,t,e,n){let s=Fx(),r=Bx(i),o=[],a=new Be(1,1,1),l=new rn(1,1,1,16),c=new rn(1,1,1,8),h=new wi(1,1,12),u=new wi(1,1,8),f=new mn(1,1),d=new mn(1,0),g=new gn(1,14,10),x=new le({map:s.plasterMap,bumpMap:s.plasterBump,bumpScale:.018,roughness:.88,metalness:0}),m=new le({map:s.tileMap,bumpMap:s.tileBump,bumpScale:.03,roughness:.74,metalness:0}),p=new le({map:s.stoneMap,bumpMap:s.stoneBump,bumpScale:.028,roughness:.92,metalness:.02}),S=new le({bumpMap:s.stoneBump,bumpScale:.025,roughness:.94,metalness:.02,flatShading:!0}),T=new le({map:s.woodMap,roughness:.82,metalness:0}),v=new le({roughness:.38,metalness:.78}),B=new le({roughness:.44,metalness:.52}),P=new le({roughness:.86,metalness:0,flatShading:!0}),L=new le({roughness:.9,metalness:0}),k=new Ce,_=(U,q,w,X,pt,at,rt,Nt,St=0)=>r.add(U,a,U==="plaster"?x:U==="roof"?m:U==="stone"?p:U==="wood"?T:U==="iron"?v:U==="fabric"?L:U==="glow"?k:B,q,w,X,pt,at,rt,Nt,St,U!=="glow"),y=(U,q,w,X,pt,at,rt,Nt=at,St=0)=>r.add(U+"-c",U==="stone"?c:l,U==="plaster"?x:U==="stone"?p:U==="wood"?T:U==="iron"?v:U==="copper"?B:k,q,w,X,pt,at,rt,Nt,St,U!=="glow"),E=(U,q,w,X,pt,at,rt,Nt=0)=>r.add("rock",f,S,U,q,w,X,pt,at,rt,Nt,!0),D=(U,q,w,X,pt,at,rt,Nt=0)=>r.add("leaf",d,P,U,q,w,X,pt,at,rt,Nt,!0),O=(U,q,w,X,pt)=>r.rod(U+"-c",l,U==="wood"?T:U==="iron"?v:L,q,w,X,pt,!0),H={value:0},Y=112,Z=new Tn(14,14,Y,Y).rotateX(-Oe/2),ut=Z.attributes.position,nt=new Float32Array(ut.count),yt=new Float32Array(ut.count);for(let U=0;U<ut.count;U++){let q=ut.getX(U),w=ut.getZ(U);[q,w]=n(q,w);let X=_n(q,w).y,pt=Xe-X;ut.setXYZ(U,q,Xe,w),nt[U]=pt;let at=0;for(let Nt of ph){let St=Xr(q-Nt.x,w-Nt.z);at=Ye(at,Yr(-(((St-Nt.r*.72)/.26)**2)))}let rt=Xr((q-qr[0])/1.08,(w-qr[1])/.96);at=Ye(at,Yr(-(((rt-.98)/.22)**2))),yt[U]=at}let bt=Z.index.array,It=[];for(let U=0;U<bt.length;U+=3){let q=bt[U],w=bt[U+1],X=bt[U+2];(nt[q]>-.08||nt[w]>-.08||nt[X]>-.08)&&It.push(q,w,X)}Z.setIndex(It),Z.setAttribute("aDepth",new ke(nt,1)),Z.setAttribute("aFoam",new ke(yt,1)),Z.computeVertexNormals();let lt=new nn({clipping:!0,transparent:!0,depthWrite:!1,side:Ne,uniforms:{clock:H,sunDir:{value:li(-8.8,8.6,6.2).normalize()},shallow:{value:new _t(5432020)},mid:{value:new _t(821421)},deep:{value:new _t(407139)}},vertexShader:`#include <clipping_planes_pars_vertex>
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
  }`}),J=new qt(Z,lt);J.name="coast-sea",J.renderOrder=2,i.add(J);let A=[],C=[],N=[],R=new _t(4114628),G=new _t(737897),K=new _t;for(let U=0;U<4;U++){let w=A.length/3;for(let X=0;X<=160;X++){let pt=X/160*14-7,at=[pt,7,-pt,-7][U],rt=[-7,pt,7,-pt][U];[at,rt]=n(at,rt);let Nt=_n(at,rt).y,St=ar(Xe,Nt-.01),Mt=Ye(Xe,St);A.push(at,Mt,rt,at,St,rt);let vt=Ux(Xe-Nt,0,1);if(K.copy(R).lerp(G,.18),C.push(K.r,K.g,K.b),K.copy(R).lerp(G,ye(vt,0,.6)),C.push(K.r,K.g,K.b),X>0){let Ot=w+X*2;N.push(Ot-2,Ot-1,Ot,Ot-1,Ot+1,Ot)}}}let et=new Te;et.setAttribute("position",new Kt(A,3)),et.setAttribute("color",new Kt(C,3)),et.setIndex(N);let dt=new Ce({vertexColors:!0,transparent:!0,opacity:.68,side:Ne,depthWrite:!1}),it=new qt(et,dt);it.name="coast-sea-walls",it.renderOrder=3,i.add(it);let Dt=200,z=[],ce=[],Yt=[],Bt=.66;for(let U=0;U<=Dt;U++){let q=U/Dt*Vn,w=on(q),X=Wt(q),pt=oe(q);for(let at of[-1,1]){let rt=w+at*Bt,Nt=rt*X,St=rt*pt,Mt=Ln(Nt,St)+.011;z.push(Nt,Mt,St),ce.push(U/Dt,at<0?0:1)}if(U>0){let at=U*2;Yt.push(at-2,at-1,at,at-1,at+1,at)}}let Rt=new Te;Rt.setAttribute("position",new Kt(z,3)),Rt.setAttribute("uv",new Kt(ce,2)),Rt.setIndex(Yt),Rt.computeVertexNormals();let he=new le({map:s.roadMap,bumpMap:s.stoneBump,bumpScale:.012,color:s.roadMap?16777215:14076856,roughness:.85,metalness:0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),jt=new qt(Rt,he);jt.name="coast-road",jt.receiveShadow=!0,i.add(jt);let I=dh-_a-.06,b=dh+_a+.06,Q=U=>{let q=on(U);return[q*Wt(U),q*oe(U)]},ct=U=>{let[q,w]=Q(U-.015),[X,pt]=Q(U+.015);return ga(X-q,pt-w)},ft=24,ot=null,zt=null;for(let U=0;U<=ft;U++){let q=U/ft,w=Fe(I,b,q),X=on(w),[pt,at]=Q(w),rt=Ln(pt,at),Nt=ct(w)+Oe/2,St=X*(b-I)/ft*1.28;_("stone",13813681,pt,rt-.068,at,St,.085,1.62,Nt);for(let Mt of[-1,1]){let vt=(X+Mt*.84)*Wt(w),Ot=(X+Mt*.84)*oe(w);_("stone",13353130,vt,rt+.16,Ot,St+.03,.32,.11,Nt),_("plaster",15656403,vt,rt+.33,Ot,St+.04,.055,.15,Nt)}if(q>.08&&q<.92){let Mt=Wt(q*Oe),vt=Fe(-.24,rt-.13,Mt*.92+.06);for(let Ot of[-1,1]){let de=(X+Ot*.72)*Wt(w),M=(X+Ot*.72)*oe(w);_("stone",U===12?15458766:11313290,de,vt,M,St+.02,.085,.2,Nt)}}}for(let U of[I+.01,b-.01]){let q=on(U),w=ct(U)+Oe/2;for(let X of[-1,1]){let pt=(q+X*.7)*Wt(U),at=(q+X*.7)*oe(U),rt=Ln(pt,at),Nt=rt+1.02;_("stone",10129793,pt,rt-Nt*.5,at,.44,Nt,.42,w),X===1&&(y("iron",2635071,pt,rt+.6,at,.028,.64),_("glow",16769953,pt,rt+.96,at,.085,.12,.085,w),y("iron",2635071,pt,rt+1.05,at,.07,.04))}}let wt=96;for(let U=0;U<wt;U++){let q=U/wt*Vn,w=(U+1)/wt*Vn,X=(q+w)*.5;if(mh(X)>.1)continue;let pt=on(X),at=ct(X)+Oe/2,rt=pt*(Vn/wt)*1.28,Nt=pt-.9,St=Nt*Wt(X),Mt=Nt*oe(X),vt=Ln(St,Mt),Ot=_n(St,Mt).y,de=Ye(.28,vt-ar(Ot,Xe-.22)+.06);_("stone",U%2?10918793:11576723,St,vt-de*.5+.01,Mt,rt,de,.26,at),_("plaster",14866629,St,vt+.03,Mt,rt+.02,.055,.32,at);let M=pt+.94,V=M*Wt(X),$=M*oe(X),tt=Ln(V,$),j=_n(V,$);if(j.landMask>.26){let mt=Ye(.58,j.y-tt+.42);_("stone",U%2?11707019:11049089,V,tt+mt*.5-.16,$,rt+.06,mt,.32,at),_("plaster",14866112,V,tt+mt-.13,$,rt+.06,.06,.38,at),U%8===0&&_("stone",10062968,V-.14*Wt(X),tt+mt*.46-.14,$-.14*oe(X),.22,mt*.94,.2,at)}else{let mt=Ye(.34,tt-ar(j.y,Xe-.22)+.06);_("stone",U%2?10327173:10985103,V,tt-mt*.5+.01,$,rt+.04,mt,.28,at),_("plaster",14735042,V,tt+.03,$,rt+.05,.055,.34,at)}}let kt=32,ae=null,gt=null;for(let U=0;U<kt;U++){let q=U/kt*Vn,w=on(q);if(mh(q)>.14){ae=gt=null;continue}let X=w-.9,pt=X*Wt(q),at=X*oe(q),rt=Ln(pt,at);_("stone",14471870,pt,rt+.18,at,.12,.3,.12,q),ae&&O("wood",12888704,ae,[pt,rt+.26,at],.019),ae=[pt,rt+.26,at];let Nt=w+.94,St=Nt*Wt(q),Mt=Nt*oe(q),vt=Ln(St,Mt);if(_n(St,Mt).landMask<=.26?(_("stone",14998214,St,vt+.18,Mt,.13,.3,.13,q),gt&&O("wood",12099448,gt,[St,vt+.26,Mt],.02),gt=[St,vt+.26,Mt]):gt=null,U%4===0){let Ot=(w-.92)*Wt(q),de=(w-.92)*oe(q),M=Ln(Ot,de);y("iron",2437693,Ot,M+.62,de,.026,1.06),_("glow",16768921,Ot,M+1.2,de,.08,.125,.08,q),y("iron",2437693,Ot,M+1.28,de,.075,.04)}}let[xt,Lt]=qr;for(let U=0;U<28;U++){let q=U*2.399,w=.35+e()*.68,X=xt+Wt(q)*w,pt=Lt+oe(q)*w,at=_n(X,pt).y;E(U%3===0?4805464:U%3===1?8290684:11050896,X,Fe(Xe-.15,Ye(Xe+.06,at+.06),e()),pt,.22+e()*.2,.16+e()*.16,.2+e()*.18,q)}y("stone",9275517,xt,.45,Lt,.88,.92),y("stone",13353131,xt,.92,Lt,.76,.28);for(let U=0;U<5;U++){let q=.45+U*.18;_("stone",13813941,xt+Wt(q)*.78,.68+U*.075,Lt+oe(q)*.78,.28,.08,.22,q)}_("stone",14668993,xt+.04,1.34,Lt+.62,.38,.58,.12,0),_("wood",5190434,xt+.04,1.31,Lt+.67,.26,.48,.05,0),_("glow",16768146,xt+.28,1.52,Lt+.69,.055,.085,.055,0);let Zt=8;for(let U=0;U<Zt;U++){let q=U/Zt,w=Fe(.56,.37,q),X=1.22+U*.33;if(y("plaster",U%4<2?16117216:12075057,xt,X,Lt,w,.34),U>=1&&U<=6){let pt=U*.75+.2;_("iron",1912123,xt+Wt(pt)*(w-.01),X,Lt+oe(pt)*(w-.01),.1,.18,.045,pt),_("glow",16769958,xt+Wt(pt)*(w+.005),X,Lt+oe(pt)*(w+.005),.06,.12,.03,pt)}}let At=3.74;for(let U=0;U<12;U++){let q=U*Vn/12;_("stone",14669251,xt+Wt(q)*.42,At-.12,Lt+oe(q)*.42,.08,.16,.18,q)}y("stone",15064267,xt,At,Lt,.54,.09);for(let U=0;U<24;U++){let q=U*Vn/24,w=q+Vn/24;O("iron",2240572,[xt+Wt(q)*.51,At+.04,Lt+oe(q)*.51],[xt+Wt(q)*.51,At+.28,Lt+oe(q)*.51],.012),O("iron",2240572,[xt+Wt(q)*.51,At+.28,Lt+oe(q)*.51],[xt+Wt(w)*.51,At+.28,Lt+oe(w)*.51],.014)}let ue=new le({color:16773572,emissive:16764006,emissiveIntensity:1.15,roughness:.2,metalness:.1}),$t=new qt(new rn(.24,.24,.46,16),ue);$t.name="coast-lighthouse-lamp",$t.position.set(xt,At+.29,Lt),i.add($t);for(let U=0;U<8;U++){let q=U*Vn/8;O("iron",2240572,[xt+Wt(q)*.31,At+.05,Lt+oe(q)*.31],[xt+Wt(q)*.31,At+.53,Lt+oe(q)*.31],.016)}y("iron",2240572,xt,At+.54,Lt,.36,.07),r.add("copper",h,B,4818038,xt,At+.76,Lt,.38,.4,.38,0,!0),O("iron",2043192,[xt,At+.94,Lt],[xt,At+1.26,Lt],.016),r.add("iron",g,v,14461266,xt,At+1.27,Lt,.04,.04,.04,0,!1);for(let U=0;U<14;U++){let q=U/13,w=Fe(-1.95,-3.22,q),X=Fe(-.48,-.12+.22*Wt(q*Oe),q),pt=.82;_("stone",U%2?10787724:12103325,w,Xe-.44+pt*.5,X,.34,pt,.42,-.2),_("plaster",14866629,w,Xe+.4,X,.36,.055,.46,-.2),U%4===1&&y("iron",2701122,w,Xe+.48,X+.12,.04,.11)}for(let U=0;U<11;U++){let q=-.12+U*.14,w=-.98+U*.055;if(_("wood",U%2?9726537:11041877,q,Xe+.18,w,.12,.045,.52,.35),U%4===0)for(let X of[-1,1])y("wood",6242862,q+X*.05,Xe-.14,w+X*.21,.034,.74)}_("wood",9265470,.55,Xe+.27,-.72,.17,.14,.15,.4),_("wood",11107404,.72,Xe+.26,-.64,.14,.12,.14,-.25);for(let U of ph)for(let q=0;q<14;q++){let w=q*2.4+U.x,X=e()*U.r*.78,pt=U.x+Wt(w)*X,at=U.z+oe(w)*X,rt=_n(pt,at).y,Nt=.14+e()*.18;E(q%3===0?5266013:q%3===1?9078654:11774619,pt,rt-.03,at,Nt*1.3,Nt*.72,Nt*1.1,w)}function Qt(U,q,w,X,pt,at,rt,Nt=.35){let St=Wt(X),Mt=oe(X),vt=(Ot,de,M)=>[U+Ot*Mt+M*St,q+de,w-Ot*St+M*Mt];_("stone",15459026,...vt(0,0,.012),pt+.07,at+.07,.035,X),_("stone",14471614,...vt(0,-at*.5-.025,.038),pt+.11,.035,.075,X),_("iron",2242120,...vt(0,0,.028),pt-.02,at-.02,.015,X);for(let Ot of[-1,1])_("wood",rt,...vt(Ot*(pt*.5+pt*.23),0,.032+.015*Nt),pt*.44,at+.01,.022,X+Ot*Nt*.32)}function W(U,q,w,X,pt,at){let rt=Wt(X),Nt=oe(X),St=(vt,Ot,de)=>[U+vt*Nt+de*rt,q+Ot,w-vt*rt+de*Nt];for(let vt of[-1,1])_("stone",14076854,...St(vt*(pt*.34),-.07,at*.42),.06,.14,at*.75,X);_("stone",15392974,...St(0,0,at*.5),pt,.05,at,X);let Mt=.22;_("iron",2503744,...St(0,Mt,at*.94),pt,.02,.02,X);for(let vt=-2;vt<=2;vt++)O("iron",2503744,St(vt*pt*.22,.02,at*.94),St(vt*pt*.22,Mt,at*.94),.01);for(let vt of[-1,1])O("iron",2503744,St(vt*pt*.48,Mt,0),St(vt*pt*.48,Mt,at*.94),.01),O("iron",2503744,St(vt*pt*.48,.02,at*.5),St(vt*pt*.48,Mt,at*.5),.01);_("roof",11029553,...St(0,.07,at*.78),pt*.62,.085,.1,X);for(let vt=-2;vt<=2;vt++)D(vt%2?3829048:4948031,...St(vt*pt*.11,.13,at*.78),.055,.04,.045,X),vt%2===0&&D(14698558,...St(vt*pt*.11,.17,at*.78),.034,.032,.034,X)}function Et(U,q,w,X,pt,at,rt,Nt=.36){let St=Wt(X),Mt=oe(X),vt=(V,$,tt)=>[U+V*Mt+tt*St,q+$,w-V*St+tt*Mt],Ot=at*.5/oe(Nt)+.14,de=new be().setFromAxisAngle(li(0,1,0),X);for(let V of[-1,1]){let $=new be().setFromAxisAngle(li(1,0,0),V*Nt),tt=de.clone().multiply($);_("roof",rt,...vt(0,at*.25*Math.tan(Nt)-.01,V*at*.26),pt+.22,.075,Ot,tt);for(let j=-2;j<=2;j++)_("wood",6438955,...vt(j*pt*.19,-.03,V*(at*.5+.07)),.045,.045,.12,X)}_("roof",8205344,...vt(0,at*.5*Math.tan(Nt)+.03,0),pt+.24,.065,.09,X);for(let V=0;V<3;V++){let $=V/3;_("plaster",15261387,...vt(0,.02+$*at*.34*Math.tan(Nt),0),pt-.06,.065,at*(.84-$*.62),X)}let M=vt(pt*.28,at*.5*Math.tan(Nt)+.18,-at*.16);_("plaster",15129802,...M,.15,.36,.15,X),_("roof",9255460,M[0],M[1]+.2,M[2],.19,.045,.19,X)}let st=[];for(let U of Nx){let q=_n(U.x,U.z).y,w=U.s,X=U.rot,pt=Wt(X),at=oe(X),rt=(St,Mt,vt)=>[U.x+St*at+vt*pt,q+Mt,U.z-St*pt+vt*at],Nt=1.45*w;if(_("stone",10129793,...rt(0,-Nt*.5+.12*w,0),1.05*w,Nt,.92*w,X),U.type==="A"){let St=.92*w,Mt=.78*w,vt=1.88*w;_("plaster",U.wall,...rt(0,vt*.5+.08*w,0),St,vt,Mt,X),_("stone",15064008,...rt(0,.34*w,Mt*.5+.01),.34*w,.52*w,.04*w,X),_("wood",5913126,...rt(0,.3*w,Mt*.5+.03),.25*w,.45*w,.04*w,X),Qt(...rt(-.24*w,1.02*w,Mt*.5),X,.19*w,.28*w,U.shutter,.4),Qt(...rt(.24*w,1.02*w,Mt*.5),X,.19*w,.28*w,U.shutter,.2),W(...rt(0,.82*w,Mt*.5),X,.62*w,.24*w),Qt(...rt(-.22*w,1.52*w,Mt*.5),X,.18*w,.25*w,U.shutter,.15),Qt(...rt(.22*w,1.52*w,Mt*.5),X,.18*w,.25*w,U.shutter,.55),Qt(...rt(-.2*w,.98*w,-Mt*.5),X+Oe,.18*w,.24*w,U.shutter,.3),Qt(...rt(.2*w,1.48*w,-Mt*.5),X+Oe,.18*w,.24*w,U.shutter,.15),_("wood",6044711,...rt(0,.32*w,-Mt*.5-.02),.22*w,.42*w,.04*w,X+Oe),Et(...rt(0,vt+.08*w,0),X,St,Mt,U.roof,.34),st.push([U.x,q+vt*.78,U.z])}else if(U.type==="B"){let St=1.18*w,Mt=.86*w,vt=.82*w,Ot=.78*w;_("plaster",U.wall,...rt(0,vt*.5+.08*w,0),St,vt,Mt,X),_("plaster",U.wall,...rt(-.18*w,vt+Ot*.5+.08*w,-.06*w),St*.68,Ot,Mt*.84,X);let de=rt(.34*w,vt+.08*w,.04*w);_("stone",15261387,de[0],de[1],de[2],.48*w,.05*w,.76*w,X);for(let M of[-.18,.18])for(let V of[-.28,.28])O("wood",7096366,rt(.34*w+M*w,vt+.1*w,.04*w+V*w),rt(.34*w+M*w,vt+.62*w,.04*w+V*w),.022*w);for(let M=0;M<4;M++)O("wood",7096366,rt(.16*w,vt+.62*w,(-.26+M*.18)*w),rt(.52*w,vt+.62*w,(-.26+M*.18)*w),.018*w),D(M%2?4552762:14241400,...rt((.22+M*.09)*w,vt+.66*w,(-.2+M*.14)*w),.12*w,.07*w,.11*w,X);Qt(...rt(-.32*w,.52*w,Mt*.5),X,.21*w,.26*w,U.shutter,.3),Qt(...rt(.26*w,.52*w,Mt*.5),X,.21*w,.26*w,U.shutter,.45),Qt(...rt(-.18*w,vt+.46*w,.36*w),X,.2*w,.26*w,U.shutter,.2),Qt(...rt(-.24*w,vt+.45*w,-.42*w),X+Oe,.19*w,.24*w,U.shutter,.25),Qt(...rt(.22*w,.48*w,-Mt*.5),X+Oe,.2*w,.25*w,U.shutter,.3),Et(...rt(-.18*w,vt+Ot+.08*w,-.06*w),X,St*.68,Mt*.84,U.roof,.35),st.push([U.x,q+vt+Ot*.45,U.z])}else if(U.type==="C"){let St=1.08*w,Mt=.82*w,vt=1.32*w;_("plaster",U.wall,...rt(0,vt*.5+.08*w,0),St,vt,Mt,X);for(let de of[-.24,.24])_("stone",15129800,...rt(de*w,.32*w,Mt*.5+.01),.34*w,.48*w,.04*w,X),_("wood",4599071,...rt(de*w,.29*w,Mt*.5+.03),.24*w,.42*w,.035*w,X);let Ot=new be().setFromAxisAngle(li(0,1,0),X).multiply(new be().setFromAxisAngle(li(1,0,0),.42));for(let de=-3;de<=3;de++)_("fabric",de%2?16183264:U.awning,...rt(de*.135*w,.63*w,Mt*.5+.18*w),.135*w,.03*w,.38*w,Ot);Qt(...rt(-.25*w,1*w,Mt*.5),X,.19*w,.27*w,U.shutter,.35),Qt(...rt(.25*w,1*w,Mt*.5),X,.19*w,.27*w,U.shutter,.2),W(...rt(0,.81*w,Mt*.5),X,.52*w,.18*w),Qt(...rt(-.2*w,.94*w,-Mt*.5),X+Oe,.19*w,.24*w,U.shutter,.25),Qt(...rt(.2*w,.46*w,-Mt*.5),X+Oe,.19*w,.24*w,U.shutter,.4),Et(...rt(0,vt+.08*w,0),X,St,Mt,U.roof,.34),st.push([U.x,q+vt*.74,U.z])}else{let St=1.08*w,Mt=1.28*w,vt=1.18*w;_("plaster",U.wall,...rt(0,vt*.5+.08*w,0),St,vt,Mt,X),_("stone",14537406,...rt(0,.34*w,Mt*.5+.01),.38*w,.52*w,.05*w,X),_("wood",5058849,...rt(0,.3*w,Mt*.5+.03),.26*w,.44*w,.04*w,X),y("iron",3886429,...rt(0,.82*w,Mt*.5+.02),.16*w,.04*w,.16*w,new be().setFromAxisAngle(li(0,1,0),X).multiply(new be().setFromAxisAngle(li(1,0,0),Oe/2))),Qt(...rt(-.24*w,.62*w,-Mt*.5),X+Oe,.16*w,.38*w,U.shutter,.08),Qt(...rt(.24*w,.62*w,-Mt*.5),X+Oe,.16*w,.38*w,U.shutter,.08);for(let de of[-.48,.48])_("stone",14471614,...rt(de*w,.48*w,-Mt*.5-.05),.12*w,.92*w,.14*w,X);Et(...rt(0,vt+.08*w,0),X,St,Mt,U.roof,.42);let Ot=rt(.44*w,1.18*w,-.32*w);_("plaster",U.wall,Ot[0],Ot[1],Ot[2],.44*w,2.24*w,.44*w,X),_("stone",14998214,Ot[0],Ot[1]+.75*w,Ot[2],.49*w,.06*w,.49*w,X);for(let de=0;de<4;de++){let M=X+de*Oe/2;_("iron",2437693,Ot[0]+Wt(M)*.225*w,Ot[1]+.92*w,Ot[2]+oe(M)*.225*w,.14*w,.24*w,.04*w,M)}_("stone",14998214,Ot[0],Ot[1]+1.13*w,Ot[2],.52*w,.06*w,.52*w,X),r.add("copper",u,B,4818038,Ot[0],Ot[1]+1.46*w,Ot[2],.3*w,.62*w,.3*w,X+Oe/8),O("iron",14461266,[Ot[0],Ot[1]+1.75*w,Ot[2]],[Ot[0],Ot[1]+1.98*w,Ot[2]],.016*w)}}for(let[U,q,w,X]of[[-4.85,-2.85,-4.25,-4.85],[-1.15,-5.15,-1.28,-6.05],[2.42,-5.05,2.65,-5.95]])for(let at=0;at<9;at++){let rt=at/8,Nt=Fe(U,w,rt),St=Fe(q,X,rt),Mt=_n(Nt,St).y;_("stone",at%2?14142904:13155751,Nt,Mt+.03,St,.46,.08,.19,ga(w-U,X-q))}let ht=[];for(let[U,q]of[[0,1],[3,4],[4,5]]){let w=st[U],X=st[q];if(!w||!X)continue;O("wood",7103836,w,X,.01);let pt=[],at=[16183526,14701122,4756148,15911262,6200436];for(let rt=1;rt<=4;rt++){let Nt=rt/5,St=new qt(new Be(.13,.16,.018),new le({color:at[(U+rt)%at.length],roughness:.9}));St.position.set(Fe(w[0],X[0],Nt),Fe(w[1],X[1],Nt)-.09,Fe(w[2],X[2],Nt)),St.rotation.y=ga(X[0]-w[0],X[2]-w[2]),St.castShadow=!0,i.add(St),pt.push({m:St,phase:rt*1.3+U})}ht.push(...pt)}for(let U of kx){let q=_n(U.x,U.z).y;if(U.kind==="cypress"){y("wood",6044968,U.x,q+.18,U.z,.05,.55);for(let w=0;w<8;w++){let X=w/7,pt=Fe(.21,.05,X**1.35)*(.85+.25*Wt(X*Oe));D(w%2?2970422:4024126,U.x,q+.36+X*U.h*.78,U.z,pt,.26,pt,w*.8)}}else{let w=U.x+.1,X=U.z-.06,pt=q+U.h*.54;O("wood",7031346,[U.x,q-.1,U.z],[w,pt,X],.078),D(5405246,U.x-.08,q+.07,U.z+.1,.18,.11,.16,.4),D(6589252,U.x+.14,q+.06,U.z-.08,.14,.09,.15,1.2);for(let at=0;at<4;at++){let rt=at*1.57+.35,Nt=w+Wt(rt)*.36,St=X+oe(rt)*.36,Mt=pt+.19;O("wood",7031346,[w,pt-.1,X],[Nt,Mt,St],.036);for(let vt=0;vt<7;vt++){let Ot=vt*.9+rt;D(vt%2?4353849:6261058,Nt+Wt(Ot)*.19,Mt+.09+e()*.11,St+oe(Ot)*.19,.26+e()*.08,.13,.24,Ot)}}D(5668926,w,pt+.34,X,.42,.15,.38,0)}}for(let U=0;U<58;U++){let q=e()*12.6-6.3,w=e()*12.6-6.3,X=_n(q,w);X.depth>-.08||ze(q,w)<1.08||X.y>2.38||Wt(q*1.8+w*1.3)<0||(D(U%3?5274686:7443782,q,X.y+.06,w,.15+e()*.09,.09+e()*.05,.14+e()*.08,e()*6),U%5===0&&D(14901882,q+.05,X.y+.13,w+.03,.055,.045,.055,0),U%7===0&&E(11116689,q+.12,X.y-.02,w-.1,.16,.11,.14,e()*6))}for(let[U,q,w]of[[5.85,-4.95,.34],[6.12,-4.12,.28],[5.48,-3.35,.26],[6.22,-5.68,.32],[4.88,-5.95,.25]]){let X=_n(U,q).y;E(10458759,U,X-.06,q,w*1.4,w*.8,w*1.2,U+q)}r.flush();let Tt=new Ae;Tt.name="coast-sailboat";let Pt=new qt(new gn(1,22,12),new le({color:9190441,roughness:.7}));Pt.scale.set(.56,.15,.21),Pt.castShadow=!0,Tt.add(Pt);let te=new qt(new Be(.96,.045,.34),new le({color:16051680,roughness:.8}));te.position.y=.08,Tt.add(te);let Ie=new qt(new rn(.016,.022,1.32,10),T);Ie.position.set(.04,.68,0),Ie.castShadow=!0,Tt.add(Ie);let We=new qt(new rn(.012,.012,.58,8),T);We.rotation.z=Oe/2,We.position.set(-.25,.24,0),Tt.add(We);function ge(U,q){let w=new Te;w.setAttribute("position",new Kt(U,3)),w.computeVertexNormals();let X=new qt(w,new le({color:q,side:Ne,roughness:.88}));X.castShadow=!0,Tt.add(X)}ge([.03,.24,0,-.49,.26,-.06,.03,1.26,0],16644074),ge([.06,.24,0,.48,.22,.05,.06,1.08,0],14904124),i.add(Tt);let xn=[];for(let[U,q,w,X,pt]of[[.12,-.38,.85,2846353,0],[-.82,.72,.28,13191734,2.1]]){let at=new Ae,rt=new qt(new gn(1,16,10),new le({color:X,roughness:.68}));rt.scale.set(.34,.1,.15),rt.castShadow=!0,at.add(rt);let Nt=new qt(new Be(.54,.032,.22),T);Nt.position.y=.05,at.add(Nt);let St=new qt(new Be(.09,.03,.2),new le({color:15984850,roughness:.8}));St.position.set(.05,.08,0),at.add(St),i.add(at),xn.push({g:at,bx:U,bz:q,rot:w,phase:pt})}let yn=new Te;yn.setAttribute("position",new Kt([0,0,.042,0,0,-.042,.14,.025,.018,0,0,-.042,.14,.025,-.032,.14,.025,.018,.14,.025,.018,.14,.025,-.032,.27,-.01,-.015],3)),yn.computeVertexNormals();let fr=[];for(let U=0;U<6;U++){let q=new Ae,w=new Ce({color:16579574,side:Ne}),X=new qt(yn,w);X.scale.x=-1,q.add(X);let pt=new qt(yn,w);q.add(pt);let at=new qt(new gn(.032,6,5),w);at.scale.set(1.6,.8,.8),q.add(at),i.add(q),fr.push({gull:q,wl:X,wr:pt,rad:1.9+U*.58,height:3.6+e()*1.6,speed:.32+U%3*.11,phase:U*1.12})}return U=>{H.value=U,Tt.position.set(1.05+.22*Wt(.48*U),Xe+.06+.022*Wt(1.9*U),.85+.18*oe(.48*U)),Tt.rotation.set(.055*Wt(1.8*U),-.48+.18*Wt(.48*U),.04*Wt(2.1*U));for(let q of xn)q.g.position.set(q.bx,Xe+.04+.018*Wt(1.7*U+q.phase),q.bz),q.g.rotation.set(.045*Wt(1.5*U+q.phase),q.rot+.04*Wt(.7*U+q.phase),.055*oe(1.9*U+q.phase));for(let q of fr){let w=U*q.speed+q.phase;q.gull.position.set(Wt(w)*q.rad,q.height+.24*Wt(w*2.2),oe(w)*q.rad-.4),q.gull.rotation.y=w+Oe/2;let X=.38*Wt(U*5.4+q.phase*2.1);q.wl.rotation.z=X,q.wr.rotation.z=-X}for(let q of ht)q.m.rotation.z=.09*Wt(U*2.1+q.phase);ue.emissiveIntensity=1+.35*Wt(U*1.9)}}var Df=["\u91D1\u8272\u9EA6\u7530","\u6625\u65E5\u82B1\u56ED","\u6D77\u6EE8\u516C\u8DEF","\u79CB\u65E5\u68EE\u6797","\u51AC\u65E5\u96EA\u539F","\u661F\u7A7A\u4E4B\u591C","\u5F90\u5DDE\u5370\u8C61"],gh=["#2b4258","#906579","#24759c","#92482a","#557793","#192366","#364982"],zx=[0,8761172,14337936,11887654,15005439,2377334,4284507],Gx=[[-10,7,-4],[-10,7,-4],[-8.8,8.6,6.2],[-10,7,-4],[-10,7,-4],[-10,7,-4],[-10,7,-4]],Vx=[13886975,13886975,12576511,13886975,13886975,13886975,13886975],Hx=[15904137,15904137,15253909,15904137,15904137,15904137,15904137],{sin:Uf,cos:Cy,PI:Iy}=Math;function Nf(i,t,e,n){let s=new Ae,r=new Ae;i.add(s),s.add(r);let o=new Set(i.children),{height:a,groundMesh:l,cliffMesh:c,weather:h}=e(i,t);for(let J of[...i.children])!o.has(J)&&!J.isLight&&(J===l||!J.isInstancedMesh&&J.isMesh&&!J.isPoints?s:r).add(J);let u=l.geometry,f=u.attributes.color,d=u.attributes.position,g=c?.geometry,x=i.children.find(J=>J.isHemisphereLight),m=i.children.at(-1),p=document.querySelector("nav"),S=document.querySelector("select"),T=document.querySelector("small"),v=-1,B=0,P=1,L=0,k=0,_=Df.map((J,A)=>{let C=document.createElement("button");return C.textContent=J,C.onclick=()=>y(A),p.append(C),S.add(new Option(J,A)),C});function y(J){B=J,S.value=J,_.forEach((A,C)=>A.setAttribute("aria-pressed",C===J))}S.onchange=()=>y(+S.value);let E=Cf(l,r,c),D=new Map([[0,{isSummer:!0,geometry:u,cliffGeometry:g,extra:new Ae,animate:()=>{}}]]),O=(J,A)=>Ve.smoothstep(ze(J,A),.92,2.04)*2.18*Math.exp(-((J+5.25)**2/3.6+(A+5.1)**2/4.3));function H(J){if(D.has(J))return D.get(J);let A=new Ae,C=73+J,N=()=>(C=C*16807%2147483647)/2147483647,R=new _t(12047082),G=f.clone(),K=new _t(zx[J]),et=new _t,dt=u.clone(),it=dt.attributes.position,Dt=J===1?[[.07,.47,1.63,.76]]:J===6?[[.16,.16,2.56,2.28]]:J===5?[[.54,.59,1.35,.93]]:[];for(let Bt=0;Bt<it.count;Bt++){let Rt=it.getX(Bt),he=it.getZ(Bt),jt=ze(Rt,he);if(J===2){let I=_n(Rt,he);it.setY(Bt,I.y),G.setXYZ(Bt,I.color.r,I.color.g,I.color.b);continue}for(let[I,b,Q,ct]of Dt){let ft=Math.hypot((Rt-I)/Q,(he-b)/ct);if(ft<1.2){let ot=Ve.smoothstep(ft,.84,1.02),zt=it.getY(Bt),wt=J===1?.73:J===5?.78:.81;it.setY(Bt,Ve.lerp(wt-.31+.39*ot,zt,Ve.smoothstep(ft,1.02,1.2)))}}et.fromBufferAttribute(f,Bt),J===6&&jt>.92&&Rt<0&&he<0&&it.setY(Bt,it.getY(Bt)+O(Rt,he)),J===4&&et.lerp(R,.63),et.lerp(K,Ve.smoothstep(jt,.61,.98)).multiplyScalar(.91+.13*N()+.09*Uf(Rt*2+Uf(he*3))),G.setXYZ(Bt,et.r,et.g,et.b)}it.needsUpdate=!0,dt.computeVertexNormals(),dt.setAttribute("color",G);let z=J===2&&g?Pf(g,Vr):g,ce=J===6?If(A,(Bt,Rt)=>a(Bt,Rt)+(ze(Bt,Rt)>.92&&Bt<0&&Rt<0?O(Bt,Rt):0),N):J===2?Lf(A,a,N,Vr):Rf(J,A,a,N),Yt={geometry:dt,cliffGeometry:z,extra:A,animate:ce};return D.set(J,Yt),Yt}let Y,Z;function ut(J){let A=H(J);if(Y===A)return;Y&&s.remove(Y.extra),Y=A,s.add(A.extra),l.geometry=A.geometry,c&&A.cliffGeometry&&(c.geometry=A.cliffGeometry),r.visible=J===0,Z={color:t.color.clone(),sun:t.intensity,sky:x.intensity,rim:m?.intensity??1.25,sunPos:t.position.clone(),hemiCol:x.color.clone(),hemiGnd:x.groundColor.clone()},t.color.set([16769709,16772062,16771522,16762235,14740479,9612799,16764324][J]),t.intensity=[3.05,3,3.25,3,2.4,1.45,2.65][J],x.intensity=J===5?.68:J===6?.96:J===2?1.52:1.48;let C=J===5?.43:J===2?1.15:1.25;m&&(m.intensity=C),Z.to={color:t.color.clone(),sun:t.intensity,sky:x.intensity,rim:C,sunPos:new F(...Gx[J]),hemiCol:new _t(Vx[J]),hemiGnd:new _t(Hx[J])}}let nt=[6,1,2,3,4,5];function yt(){if(!nt.length)return;let J=()=>{H(nt.shift()),yt()};globalThis.requestIdleCallback?requestIdleCallback(J,{timeout:800}):typeof window<"u"&&setTimeout(J,140)}let bt=globalThis.location?.search?.includes("instant=1"),It=globalThis.location?.search?.match(/sweep=([0-9.]+)/),lt=It?Math.max(0,Math.min(1,parseFloat(It[1]))):null;return yt(),y(0),(J,A,C)=>{A.parent!==s&&s.add(A),(v<0||P>1&&B!==v)&&(k=v,v=B,H(v),P=k<0||bt||globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches?1:0,T.textContent=Df[v]+" \xB7 \u62D6\u52A8\u65CB\u8F6C\u89C6\u89D2"),L+=J;let N=lt!==null&&k>=0&&v!==k?lt:Math.min(1,P);(v===0||k===0&&N<1)&&h(J,A),N<1&&H(k).animate(L),H(v).animate(L),ut(v);let R=N;E(n,D.get(k),D.get(v),R);let G=et=>Ve.lerp(Z[et],Z.to[et],R);t.color.lerpColors(Z.color,Z.to.color,R),t.position.lerpVectors(Z.sunPos,Z.to.sunPos,R),x.color.lerpColors(Z.hemiCol,Z.to.hemiCol,R),x.groundColor.lerpColors(Z.hemiGnd,Z.to.hemiGnd,R),t.intensity=G("sun"),x.intensity=G("sky"),m&&(m.intensity=G("rim"));let K=P<1&&B!==v?.18:2.65;return P=P>=1?2:Math.min(1,P+C/K),{progress:R,old:gh[k]||gh[v],next:gh[v]}}}function kf(i,t,e,n){let s=new Jn(1,1,{depthTexture:new Qs(1,1),type:i.extensions.has("EXT_color_buffer_float")?ys:Kn}),r={value:1},o={value:new _t},a={value:new _t},l=new tr,c=new Xi(-1,1,1,-1,0,1),h=new Ft,u={value:20};l.add(new qt(new Tn(2,2),new nn({uniforms:{wipe:r,before:o,after:a,photo:{value:s.texture},depthMap:{value:s.depthTexture},resolution:{value:h},focus:u},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
 }`})));let f=new F;return d=>{i.getDrawingBufferSize(h),s.setSize(h.x,h.y),e.updateMatrixWorld(),u.value=-f.copy(n.position).applyMatrix4(e.matrixWorldInverse).z,r.value=d.progress,o.value.set(d.old),a.value.set(d.next),i.setRenderTarget(s),i.render(t,e),i.setRenderTarget(null),i.render(l,c)}}var ti=i=>document.querySelector(i),is=new zo({canvas:ti("canvas"),antialias:!0,alpha:!0}),ui=new tr,Un=new Ze(36,1,.1,100),fn=new fa(Un,is.domElement);is.localClippingEnabled=!0;is.setPixelRatio(Math.min(devicePixelRatio,1.5));is.shadowMap.enabled=!0;is.shadowMap.type=gc;ui.background=new _t(10083322);ui.fog=new Go(12446463,.036);Un.position.set(4,3.6,10);fn.target.set(0,2.4,0);fn.enablePan=!1;fn.maxPolarAngle=1.56;fn.minDistance=6;fn.maxDistance=17;fn.enableDamping=!0;window.onresize=()=>{Un.aspect=innerWidth/innerHeight,Un.fov=Math.max(39,2*Math.atan(.41/Un.aspect)*57.3),Un.updateProjectionMatrix(),is.setSize(innerWidth,innerHeight,!1)};window.onresize();ui.add(new ea(16775935,16768970,1.85));var Li=new Ji(16773074,2.25);Li.position.set(5,9,4);Li.castShadow=!0;Li.shadow.mapSize.set(1536,1536);Li.shadow.normalBias=.018;ui.add(Li);var ci=1386558,Ms=16775920,ur=14952992,lr=16749586,Wx=10140361,_h=(...i)=>new F(...i);function zf(i,t,e,n,s){return i.add(t),t.position.set(e,n,s),t}function hr(i,...t){return zf(i,new Ae,...t)}function va(i,t,e,...n){let s=zf(i,new qt(t,new le({color:e,roughness:.55})),...n);return s.castShadow=s.receiveShadow=!0,s}var jx=new gn(1,36,24);function Qe(i,t,e,n,s,r,o,a){let l=va(i,jx,t,e,n,s);return l.scale.set(r,o,a),l}function Of(i,t,e,n,s,r,o,a){return va(i,new Be(r,o,a),t,e,n,s)}function xa(i,t,e){let n=_h(...t),s=_h(...e);return i.position.lerpVectors(n,s,.5),i.scale.y=n.distanceTo(s),i.quaternion.setFromUnitVectors(_h(0,1,0),s.sub(n).normalize()),i}function es(i,t,e,n,s=.055){return xa(va(i,new rn(s,s,1,16),t,0,0,0),e,n)}function vh(i,t,e,n,s,r,o){return va(i,new Ko(r,o,14,72),t,e,n,s)}var He=hr(ui,0,0,0),an=hr(He,0,0,0),Gf=[],Mh=[];for(let i of[-1,1]){let t=hr(He,i*1.55,1,0);Gf.push(t),vh(t,ci,0,0,0,.91,.09),vh(t,Ms,0,0,0,.833,.032),Qe(t,ci,0,0,0,.12,.12,.18);for(let s=0;s<18;s++){let r=s*Math.PI/9;es(t,Wx,[0,0,.06*(-1)**s],[.82*Math.cos(r),.82*Math.sin(r),0],.013)}Of(t,lr,0,.68,0,.075,.16,.05);for(let s of[[-1.55,1,-.43,2.08],[-1.55,1,0,.94],[1.55,1,1.1,2.19]])es(He,ur,[s[0],s[1],i*.136],[s[2],s[3],0],.048);let e=i*.35;Mh.push([i,es(He,lr,[0,0,0],[1,0,0],.09),es(He,lr,[0,0,0],[1,0,0],.072),es(He,ci,[0,0,0],[1,0,0],.045),hr(He,0,0,e)]);let n=Mh.at(-1)[4];Of(n,ci,0,0,0,.36,.07,.27);for(let s=-1;s<=1;s++)Qe(n,lr,.075,.096,s*.075,.24,.075,.085).rotation.y=-s*.2}for(let[i,t,e,n]of[[0,.94,-.55,2.42],[0,.94,1.1,2.12],[-.44,2.07,1.1,2.12],[1.19,1.94,.99,2.57]])es(He,ur,[i,t,0],[e,n,0],.078);var Sh=hr(He,0,.94,.164),Xx=vh(Sh,ci,0,0,0,.215,.045);new da().parseAsync(gf.buffer,"").then(({scene:i})=>{i.rotation.x=Math.PI/2,i.traverse(t=>{t.isMesh&&(t.material=new le({color:14192946,metalness:.54,roughness:.33}),t.castShadow=t.receiveShadow=!0)}),Sh.add(i),Xx.visible=!1}).catch(console.error);es(He,ci,[0,.94,-.23],[0,.94,.23],.043);Qe(He,ci,-.58,2.42,0,.49,.11,.31);es(He,ci,[.99,2.57,-.63],[.99,2.57,.63]);Qe(He,lr,1,2.68,.24,.105,.1,.105);Qe(an,Ms,-.46,2.97,0,1.03,.66,.63).rotation.z=.19;Qe(an,Ms,.05,3.59,0,.446,.87,.43).rotation.z=-.18;Qe(an,Ms,.26,4.24,0,.65,.63,.6);Qe(an,16745248,1.12,3.88,0,1.01,.36,.415).rotation.z=.19;Qe(an,lr,1.38,4.16,0,1.08,.14,.46).rotation.z=-.055;Qe(an,ur,.17,4.67,0,.65,.36,.61);Qe(an,ur,.71,4.63,0,.54,.062,.54);Qe(an,Ms,.15,5.02,0,.085,.065,.085);Qe(an,ur,.032,3.55,0,.54,.185,.51);var Vf=hr(an,-.32,3.6,0);for(let i=0;i<14;i++)Qe(Vf,ur,-i*.115,0,0,.155,.135,.062);for(let i of[-1,1]){Qe(an,ci,.55,4.39,i*.513,.105,.14,.07),Qe(an,Ms,.59,4.44,i*.562,.036,.041,.027),Qe(an,ci,-1.36,3.04,i*.19,.58,.16,.21).rotation.z=-.32,Qe(an,15003638,.075,2.99,i*.54,1.04,.276,.206).rotation.z=-.38;for(let t=0;t<3;t++)Qe(an,Ms,-.34+t*.22,3.03-t*.08,i*.694,.29,.094,.072).rotation.z=-.39}ui.background=null;ui.fog=null;Un.position.set(12,13,21);fn.target.set(0,1.65,0);fn.maxDistance=45;fn.minDistance=9;Li.position.set(8,13,6);Object.assign(Li.shadow.camera,{left:-11,right:11,top:11,bottom:-11,near:.1,far:40});Li.shadow.camera.updateProjectionMatrix();He.scale.setScalar(.85);var Yx=Nf(ui,Li,Ef,Un);var qx=kf(is,ui,Un,He),ns=0,hi=!0,Zr;ti("input").oninput=i=>ti("output").value=i.target.value+" km/h";ti("#play").onclick=function(){hi=!hi,this.textContent=hi?"\u2161":"\u25B6",this.ariaLabel=hi?"\u6682\u505C":"\u7EE7\u7EED"};ti("#bell").onclick=()=>{Zr??=new AudioContext;for(let i of[0,.14]){let t=Zr.createOscillator(),e=Zr.createGain(),n=Zr.currentTime+i;t.frequency.value=i?1520:1890,e.gain.setValueAtTime(.13,n),e.gain.exponentialRampToValueAtTime(1e-4,n+.8),t.connect(e).connect(Zr.destination),t.start(n),t.stop(n+.81)}};var Zx=new ra,ei=new URLSearchParams(location.search),Hf=ei.get("bench"),ya=performance.now(),Ff=ya,Kr=[],xh=0,yh=0,Bf=ya,Kx=performance.memory?.usedJSHeapSize||0,cr=null;Hf&&(cr=document.createElement("div"),cr.style.cssText="position:fixed;top:10px;left:50%;transform:translateX(-50%);background:rgba(11,25,45,.88);color:#ffdf89;font:12px monospace;padding:6px 12px;border-radius:12px;border:1px solid #ffffff45;z-index:99;pointer-events:none;white-space:nowrap",document.body.append(cr));is.setAnimationLoop(()=>{let i=Math.min(.05,Zx.getDelta());hi&&(ns+=i*ti("input").value*.27);let t=ns*.65;Sh.rotation.z=-t,wf(He,ns*.85);let e=Yx(hi?i:0,He,i);Gf.forEach(n=>n.rotation.z=-ns),an.position.y=.035*Math.sin(2*t),Vf.children.forEach((n,s)=>n.position.y=s*.013+.08*Math.sin(ns*2-s*.49));for(let[n,s,r,o,a]of Mh){let l=n*.34*Math.cos(t),c=.94-n*.34*Math.sin(t),h=n*.35;a.position.set(l,c,h);let u=[-.4,2.54+an.position.y,h],f=[l-.09,c+.12,h],d=f[0]-u[0],g=f[1]-u[1],x=Math.hypot(d,g),m=Math.sqrt(.99**2-x*x/4)/x,p=[u[0]+d/2-g*m,u[1]+g/2+d*m,h];xa(s,u,p),xa(r,p,f),xa(o,[0,.94,n*.21],[l,c,n*.24])}if(fn.update(),qx(e),cr){let n=performance.now(),s=n-Ff;if(Ff=n,n-ya>3e3){Kr.push(s),Kr.length>120&&Kr.shift(),s>xh&&(xh=s);let r=[...Kr].sort((h,u)=>h-u),o=r[r.length>>1]||s,a=o>0?(1e3/o).toFixed(1):"0.0",l=performance.memory?.usedJSHeapSize||0,c=l?` | heap ${(l/1048576).toFixed(1)}MB (\u0394${((l-Kx)/1048576).toFixed(1)})`:"";cr.textContent=`FPS\u4E2D\u4F4D ${a} | \u4E2D\u4F4D ${o.toFixed(1)}ms | \u6700\u957F ${xh.toFixed(1)}ms | \u91C7\u6837 ${Kr.length}${c}`}else cr.textContent=`\u9884\u70ED\u4E2D... ${((n-ya)/1e3).toFixed(1)}s`;if(Hf==="cycle"&&yh<21&&n-Bf>1200){Bf=n,yh++;let r=ti("select");r.value=String(yh%7),r.onchange?.()}}});globalThis.__pelican={cam:Un,ctrl:fn,bike:He,scene:ui,setTime(i){ns=i},setPaused(i){hi=!i;let t=ti("#play");t.textContent=hi?"\u2161":"\u25B6",t.ariaLabel=hi?"\u6682\u505C":"\u7EE7\u7EED"},setRiderVisible(i){He.visible=i},setCamera(i,t){Un.position.set(...i),fn.target.set(...t),fn.update()},getState:()=>({t:ns,run:hi,speed:+ti("input").value,camPos:Un.position.toArray(),target:fn.target.toArray(),bikePos:He.position.toArray(),sceneLabel:ti("small").textContent})};ei.has("t")&&(ns=parseFloat(ei.get("t"))||0);ei.get("paused")==="1"&&globalThis.__pelican.setPaused(!0);ei.get("rider")==="0"&&(He.visible=!1);if(ei.has("cam")){let i=ei.get("cam").split(",").map(Number);i.length===3&&i.every(Number.isFinite)&&Un.position.set(...i)}if(ei.has("target")){let i=ei.get("target").split(",").map(Number);i.length===3&&i.every(Number.isFinite)&&fn.target.set(...i)}fn.update();if(ei.has("scene")){let i=parseInt(ei.get("scene"),10);if(i>=0&&i<=6){let t=ti("select");t.value=String(i),t.onchange?.()}}})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
