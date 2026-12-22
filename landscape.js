import {distance,slope} from './route.js'
import {atmosphere} from './atmosphere.js'
import * as T from 'three'
export function edge(x,z){
 const {max,min,abs,sin,cos}=Math
 const k=T.MathUtils.smoothstep(max(abs(x),abs(z)),6.12,7)
 const cut=.052*T.MathUtils.smoothstep(min(abs(x),abs(z)),5.96,7)+.009*sin(3*x+2*z)+.005*cos(7*x-z)
 return [x*(1-cut*k),z*(1-cut*k)]
}
export function landscape(scene,sun){
let seed=47
const rnd=()=> (seed=seed*16807%2147483647)/2147483647
const {sin,cos,hypot,abs,max,min,PI}=Math,C=k=>new T.Color(k),smooth=T.MathUtils.smoothstep
const wave=(x,z)=>sin(x*1.12+.55*sin(z*2)+z*.61)+.58*cos(z*1.73-x*.31)+.22*sin(3*x+z*3)
const height=(x,z)=>slope(x,z)+smooth(distance(x,z),.86,2.1)*(.51-.042*z+.18*sin(x*.88+z)+.15*cos(1.3*z)+.07*wave(x,z)+.04*sin(5*x)*cos(4*z))
function add(g,m,cast=true){
 let mesh=new T.Mesh(g,m);mesh.receiveShadow=true;mesh.castShadow=cast;scene.add(mesh);return mesh
}
const ground=new T.PlaneGeometry(14,14,240,240).rotateX(-PI/2),p=ground.attributes.position,colors=[]
for(let i=0;i<p.count;i++){
 let x=p.getX(i),z=p.getZ(i),d=distance(x,z),f=wave(x,z)
 ;[x,z]=edge(x,z);d=distance(x,z);p.setXYZ(i,x,height(x,z),z)
 let soil=C(0x546832).lerp(C(0xb27622),smooth(f,-.4,.1))
 let sand=C(0xe8bc79).lerp(C(0xaa723f),.45*(1-smooth(abs(d-.32),.025,.1)))
 sand.lerp(soil,smooth(d+.05*f+.09*rnd(),.63+.06*sin(x+z),.97)).multiplyScalar(.83+.24*rnd()+.05*f).toArray(colors,i*3)
}
ground.setAttribute('color',new T.Float32BufferAttribute(colors,3));ground.computeVertexNormals()
const mat=()=>new T.MeshStandardMaterial({vertexColors:true,flatShading:true,side:T.DoubleSide})
const groundMesh=add(ground,mat())
// Continuous stratified cliff around the four edges
let pos=[],rgb=[],idx=[]
for(let side=0;side<4;side++)for(let i=0;i<=240;i++){
 let u=i/240*14-7,x=[u,7,-u,-7][side],z=[-7,u,7,-u][side],n=pos.length/3
 ;[x,z]=edge(x,z)
 let depth=[height(x,z),-.09,-.26,-.62,-.72,-1.02,-1.41,-1.65]
 depth.forEach((y,j)=>{
 let k=j===0?1:1-.004*j-.009*rnd()-.018*sin(x*2+z)*j/7-(j===7?.017:0)
 pos.push(x*k,y+(j?(.05*sin(2*x+z)+.026*cos(4*z-x)+.03*rnd()):0),z*k)
 C([0x758036,0x585332,0x825435,0x614134,0x9a7050,0x54403d,0x3c3138,0x261f2d][j]).multiplyScalar(.72+.43*rnd()).toArray(rgb,(n+j)*3)
 if(i&&j){let b=n+j;idx.push(b-9,b-8,b,b-9,b,b-1)}
 })
}
let cliff=new T.BufferGeometry()
cliff.setAttribute('position',new T.Float32BufferAttribute(pos,3));cliff.setAttribute('color',new T.Float32BufferAttribute(rgb,3));cliff.setIndex(idx);const cliffMesh=add(cliff,mat())
let base=add(new T.BoxGeometry(12.14,.12,12.14),new T.MeshStandardMaterial({color:0x342735}));base.position.y=-1.56
let inst=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),new T.MeshStandardMaterial(),16500),o=new T.Object3D(),count=0
function dot(x,y,z,a,b,d,k){
 o.position.set(x,y,z);o.scale.set(a,b,d);o.rotation.set(.3*rnd(),rnd()*6,.55*rnd()-.28);o.updateMatrix()
 inst.setMatrixAt(count,o.matrix);inst.setColorAt(count++,C(k).multiplyScalar(.66+.55*rnd()))
}
for(let [x,z,h] of [[-5.65,-4.8,4.4],[-4.9,-5.4,2.9],[4.85,-5.46,3.15],[-1.36,-1.45,2.8],[-.72,-1.72,1.9],[-5.94,3.55,2.1],[6,4.9,1.6]]){
 let y=height(x,z)
 dot(x,y+.45,z,.11,.65,.11,0x493020)
 for(let i=0;i<870;i++){
 let f=rnd(),a=rnd()*6.283,b=.14*h*(1-f**1.65)*Math.sqrt(rnd()),dx=cos(a)*b
 dot(x+dx+.17*sin(f*5+x)*f+.07*sin(f*7),y+.25+h*f,z+sin(a)*b,.115,.24,.12,dx<-.12&&rnd()<.47?0x688039:rnd()<.52?0x174538:0x0e322e)
 }
}
for(let i=0;i<3200;i++){
 let x=rnd()*13.84-6.92,z=rnd()*13.84-6.92,d=distance(x,z),y=height(x,z)
 if(min(abs(x),abs(z))>6.54)continue
 if(d<.94){if(d>.48||rnd()<.15)dot(x,y+.004,z,.045,.016,.028,0xba844c);continue}
 if(wave(x,z)<-.32&&rnd()<.62&&sin(x*2.1)*cos(z*2.6)>.08){
 let col=[0xff4926,0xfff4bf,0x7284ff,0xffc526][Math.floor(abs(x+z)*1.25)%4]
 for(let j=0;j<5;j++)dot(x+.044*sin(j*1.257),y+.39,z+.044*cos(j*1.257),.039,.027,.04,col)
 dot(x,y+.413,z,.033,.024,.033,0xefab17)
 }
}
for(let i=0;i<44;i++){
 let x=rnd()*12.6-6.3,z=rnd()*12.6-6.3
 if(distance(x,z)<1.54||wave(x,z)>.15)continue
 for(let j=0;j<74;j++){
 const a=rnd()*6.28,d=rnd()*.51
 dot(x+cos(a)*d,height(x,z)+.22+.46*(.52-d)+rnd()*.16,z+sin(a)*d,.144,.18,.15,rnd()<.35?0x95ab3e:0x41632b)
 }
}
for(let i=0;i<240;i++){
 let u=rnd()*12.4-6.2,b=6.82+rnd()*.1,x=[u,b,-u,-b][i%4],z=[-b,u,b,-u][i%4]
 let a=.07+rnd()*.23
 dot(x,-.4-rnd()*.94,z,a,.68*a,a,0x665149)
}
inst.count=count;inst.castShadow=inst.receiveShadow=true;scene.add(inst)
const clock={value:0},rider={value:new T.Vector2()}
const weather=atmosphere(scene,rnd,height)
function clouds(shader){
 shader.uniforms.skyTime=clock
 shader.vertexShader='uniform float skyTime;\n'+shader.vertexShader.replace('#include <color_vertex>',`#include <color_vertex>
 vec2 groundXZ=position.xz;
 #ifdef USE_INSTANCING
 groundXZ=instanceMatrix[3].xz;
 #endif
 float cover=sin(groundXZ.x*.63+skyTime*.32+sin(groundXZ.y*.72))+.53*cos(groundXZ.y*.97-skyTime*.27);
 vColor.rgb*=mix(.63,1.06,smoothstep(-1.25,.42,cover));`)
}
groundMesh.material.onBeforeCompile=clouds
inst.material.onBeforeCompile=clouds
function crop(wheat){
 let v=[],faces=[],shade=[]
 function strip(x,y,r,k){
 let i=v.length/3
 v.push(x-r,y,0,x+r,y,0);shade.push(k,k,k,k,k,k)
 if(i)faces.push(i-2,i-1,i,i,i-1,i+1)
 }
 strip(0,0,wheat?.022:.068,.19);strip(.02,.45,wheat?.018:.045,.61)
 if(wheat){strip(.04,.63,.014,.8);strip(.05,.7,.058,.86);strip(.075,.87,.05,1);strip(.11,1,.003,1.22)}
 else strip(.19,1,.002,1.15)
 if(wheat){
  function blade(x,y,dx,dy,width,tone){
   let i=v.length/3
   v.push(x-width,y,0,x+width,y,0,x+dx,y+dy,.035)
   faces.push(i,i+1,i+2)
   for(let q=0;q<9;q++)shade.push(tone)
  }
  for(let side of [-1,1]){
   blade(.02,.23,side*.19,.23,.026,.56)
   for(let j=0;j<3;j++)blade(.05,.67+j*.064,.097*side,.102,.035,1.08)
   blade(.082,.86,.08*side,.22,.01,1.25)
  }
 }
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('color',new T.Float32BufferAttribute(shade,3));g.setIndex(faces);g.computeVertexNormals()
 let m=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
 m.onBeforeCompile=s=>{
 clouds(s);s.uniforms.breeze=clock;s.uniforms.rider=rider
 s.vertexShader='uniform float breeze;uniform vec2 rider;\n'+s.vertexShader.replace('#include <project_vertex>',`
 vec4 mvPosition=instanceMatrix*vec4(transformed,1.);
 vec2 patchXZ=instanceMatrix[3].xz;
 float gust=sin(patchXZ.x*1.9+patchXZ.y*.85-breeze*2.)+.4*sin(patchXZ.y*3.1+patchXZ.x*3.4-breeze*3.1);
 gust+=.19*sin(dot(patchXZ,vec2(7.,5.))+5.*breeze)+.58*sin(.72*patchXZ.x-breeze*1.12);
 vec2 delta=patchXZ-rider;
 mvPosition.xz+=delta*.29*(1.-smoothstep(.3,1.65,length(delta)))*position.y;
 vColor.rgb*=1.+.22*gust*position.y;
 mvPosition.xz+=vec2(.105,.043)*position.y*position.y*(.55+gust);
 mvPosition=modelViewMatrix*mvPosition;
 gl_Position=projectionMatrix*mvPosition;`)
 }
 let plants=new T.InstancedMesh(g,m,58000),n=0
 for(let i=0;i<58000;i++){
 let x=rnd()*13.78-6.89,z=rnd()*13.78-6.89,d=distance(x,z),f=wave(x,z)
 if(min(abs(x),abs(z))>6.54)continue
 if(d<.84+rnd()*.16||(f>-.16)!==wheat)continue
 let h=(wheat?.57+.1*f:.23)+rnd()*.19
 o.position.set(x,height(x,z)-.022,z);o.scale.set(.75+rnd()*.45,h,1);o.rotation.set(0,rnd()*PI,.27*rnd()-.13);o.updateMatrix()
 plants.setMatrixAt(n,o.matrix)
 plants.setColorAt(n++,C(wheat?0xe88914:0x42732f).lerp(C(wheat?0xffdf56:0xbacd45),rnd()*.7+.14+.13*sin(3*x+z)))
 }
 plants.count=n;plants.receiveShadow=true;scene.add(plants)
}
crop(true);crop(false)
sun.position.set(-10,7,-4);sun.color.set(0xffe2ad);sun.intensity=3.05
const sky=scene.children.find(m=>m.isHemisphereLight);sky.color.set(0xd3e5ff);sky.groundColor.set(0xf2ad89);sky.intensity=1.48
let rim=new T.DirectionalLight(0xffefba,1.25);rim.position.set(2,4,-8);scene.add(rim)
return {height,groundMesh,cliffMesh,weather:(dt,bike)=>{clock.value+=dt;rider.value.set(bike.position.x,bike.position.z);weather(clock.value,bike)}}
}
