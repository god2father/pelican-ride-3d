import * as T from 'three'
import {distance} from './route.js'
const {sin,cos,PI,hypot}=Math
export function xuzhou(root,height,rnd){
 const pieces={},o=new T.Object3D(),V=(...a)=>new T.Vector3(...a)
 function add(type,color,x,y,z,w,h,d,rot=0){
  o.position.set(x,y,z);o.scale.set(w,h,d);o.rotation.set(0,rot,0)
  if(typeof rot!=='number')o.quaternion.copy(rot)
  o.updateMatrix();(pieces[type]??=[]).push([color,o.matrix.clone()])
 }
 const box=(...a)=>add('box',...a),orb=(...a)=>add('orb',...a),lit=(...a)=>add('lit',...a)
 function beam(a,b,r,k){
  const u=V(...a),v=V(...b),mid=u.clone().lerp(v,.5)
  box(k,...mid.toArray(),r,u.distanceTo(v),r,new T.Quaternion().setFromUnitVectors(V(0,1,0),v.sub(u).normalize()))
 }
 const amber=0xffbc59,cream=0xffebbf,slate=0x19344b
 // Curved glass facades, stacked bands and illuminated crowns
 for(const [x,z,h,r] of [[1.7,-5.96,2.85,.43],[2.91,-5.79,4.95,.57],[4.14,-5.96,3.46,.46],[4.98,-5,2.33,.4],[3.85,-4.93,1.92,.41]]){
  const y=height(x,z)-.15
  add('tower',0x284e74,x,y+h/2,z,r,h,r*.83)
  for(let j=0;j<32;j++){
   const a=j*PI/16
   for(let k=0;k<h-.17;k+=.149){
    if(rnd()<.48)continue
    lit(rnd()<.28?amber:0x94d7fa,x+sin(a)*r,y+k+.1,z+cos(a)*r*.83,.062,.044,.018,a)
   }
  }
  for(let k=0;k<h;k+=.296)add('tower',0x93adbe,x,y+k,z,r*1.025,.023,r*.85)
  for(let j=0;j<3;j++)add('ring',j===2?cream:0xffab55,x,y+h-.14+j*.077,z,r*1.035,.04,r*.86)
  add('tower',slate,x,y+h+.04,z,r*.83,.11,r*.69)
 }
 for(let j=0;j<42;j++){
  let x=rnd()*12-6,z=-6.49+rnd()*.66
  if(x< -2||distance(x,z)<1)continue
  let h=.55+rnd()*1.28,y=height(x,z)
  box(0x344567,x,y+h*.36,z,.44,h,.31)
  for(let k=0;k<h*.78;k+=.21)lit(k>.7?0xf6ad68:0x9dd1f8,x,y+k,z+.16,.34,.034,.012)
 }
 // Wooded ridge and summit pavilion
 for(let j=0;j<3800;j++){
  const x=rnd()*12.98-6.49,z=rnd()*12.98-6.49
  if(distance(x,z)<1.13||hypot(x,z)<3||z< -4.45&&x>1||z< -5&&x< -4.65&&x> -5.9)continue
  const y=height(x,z),h=(.11+rnd()**3*.71)*(z>3?.68:1)
  add('leaf',[0x194f4d,0x30765d,0x4c8965,0x778e48,0xbd6532][Math.floor(rnd()*4.23)],x,y+h*.38,z,h*.49,h*.69,h*.49)
 }
 const px=-5.27,pz=-5.21,py=height(px,pz)
 add('tower',0x746056,px,py-.22,pz,.75,.57,.75)
 for(let layer=0;layer<2;layer++){
  const y=py+.05+layer*.56,r=.9-layer*.18
  for(let j=0;j<8;j++){
   let a=j*PI/4
   box(0xbc3822,px+sin(a)*r*.54,y+.25,pz+cos(a)*r*.54,.065,.57,.065)
   for(let k=0;k<7;k++){
    let b=a+k*PI/28
    lit(amber,px+sin(b)*r*.89,y+.53+.09*cos(8*b),pz+cos(b)*r*.89,.1,.034,.05,b)
   }
  }
  add('roof',slate,px,y+.69,pz,r,.48,r)
  add('ring',0xff902d,px,y+.27,pz,.27,.35,.27)
 }
 // Moving open chairlift
 const cable=(a,side)=>V(px+.54+4.5*a,py+.56-2.27*a-.36*sin(PI*a),-5.15+side*.21)
 const seats=[]
 for(const side of [-1,1])for(let j=0;j<32;j++)beam(cable(j/32,side).toArray(),cable((j+1)/32,side).toArray(),.019,slate)
 for(let j of [0,.54,1]){
  let p=cable(j,0)
  beam([p.x,height(p.x,p.z)-.1,p.z],p.toArray(),.064,slate)
  box(slate,p.x,p.y,p.z,.085,.07,.62)
 }
 for(let j=0;j<8;j++){
  const seat=new T.Group();root.add(seat);seats.push(seat)
  for(let [y,w,h,d,k] of [[-.15,.02,.31,.021,slate],[-.31,.16,.13,.23,j%2?0xff451f:0xffbb22],[-.2,.22,.034,.27,cream]]){
   let m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshStandardMaterial({color:k}));m.position.y=y;seat.add(m)
  }
 }
 // Yunlong Lake and island aquarium
 const clock={value:0}
 const lake=new T.Mesh(new T.CircleGeometry(1,100),new T.ShaderMaterial({clipping:true,uniforms:{clock},vertexShader:`#include <clipping_planes_pars_vertex>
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
 }`}))
 lake.rotation.x=-PI/2;lake.scale.set(2.56,2.28,1);lake.position.set(.16,.81,.16);root.add(lake)
 orb(0x53796a,-.32,.79,-.61,1.66,.19,.75)
 orb(0x1d5371,-.35,1.09,-.58,1.33,.32,.52)
 for(let j=0;j<3;j++)orb(j===2?0xf5fbff:0xb6daed,-.4+j*.08,1.26+j*.082,-.58,1.46-j*.13,.115+j*.11,.55-j*.061)
 for(let j=0;j<38;j++){
  let a=j*PI/19
  lit(cream,-.35+1.29*cos(a),1.13,-.58+.515*sin(a),.034,.134,.03)
 }
 for(let j=0;j<12;j++)orb(0xf4ffff,-.65-j*.026,1.65+j*.046,-.58,.31*(1-j/12),.084,.074)
 for(let j=0;j<26;j++){
  const x=-1-j*.073
  box(0xb28559,x,.99,-.51,.081,.077,.25)
  if(j%4===0)box(slate,x,.762,-.51,.05,.44,.14)
 }
 for(let j=0;j<260;j++){
  let a=j*PI/130,r=.96+.065*rnd()
  add('leaf',0x647478,.16+2.56*r*sin(a),.828,.16+2.28*r*cos(a),.1,.04+rnd()*.09,.098)
 }
 // Traditional tiled lanes and amber eaves
 for(let row=0;row<2;row++)for(let j=0;j<5;j++){
  let x=5.13+row*.94,z=2.58+j*.9,y=height(x,z)
  if(distance(x,z)<.88)continue
  box(0xd9b791,x,y+.19,z,.86,.82,.78)
  for(let side of [-1,1]){
   box(slate,x,y+.73,z+side*.246,1.03,.09,.59,new T.Quaternion().setFromAxisAngle(V(1,0,0),side*.51))
   lit(amber,x,y+.563,z+side*.515,1,.033,.034)
  }
  for(let k=-1;k<=1;k++)lit(0xff9d37,x+k*.24,y+.31,z+.395,.14,.27,.026)
  box(slate,x,y+.89,z,1.12,.064,.07)
 }
 for(let j=0;j<96;j++){
  const a=j*PI/48,x=6.37*sin(a),z=6.37*cos(a)
  if(distance(x,z)<.94||z< -3)continue
  let y=height(x,z)
  box(slate,x,y+.23,z,.028,.55,.028);lit(amber,x,y+.53,z,.083,.135,.083)
 }

 // Hui Long Wo gateway facing the front corner
 const sy=height(5.58,6.02)
 for(const x of [4.79,6.37]){
  box(0x852d1b,x,sy+.72,6.24,.107,1.68,.11)
  box(0x756655,x,sy+.08,6.24,.21,.42,.21)
  lit(0xff4920,x,sy+.91,6.39,.152,.21,.144)
 }
 box(0x632417,5.58,sy+1.35,6.24,1.95,.44,.19)
 for(let k of [-1,1])box(slate,5.58,sy+1.68,6.24+.175*k,2.14,.092,.46,new T.Quaternion().setFromAxisAngle(V(1,0,0),k*.51))
 lit(amber,5.58,sy+1.545,6.59,2.12,.037,.04)
 if(typeof document.createElement('canvas').getContext==='function'){
  const plaque=document.createElement('canvas');plaque.width=512;plaque.height=160
  const ctx=plaque.getContext('2d');ctx.fillStyle='#231e24';ctx.fillRect(0,0,512,160)
  ctx.strokeStyle='#f5c16f';ctx.lineWidth=6;ctx.strokeRect(6,6,500,148)
  ctx.fillStyle='#ffde8c';ctx.font='bold 122px "Microsoft YaHei",serif';ctx.textAlign='center';ctx.fillText('回龙窝',256,122)
  let tex=new T.CanvasTexture(plaque);tex.colorSpace=T.SRGBColorSpace
  const sign=new T.Mesh(new T.PlaneGeometry(1.33,.416),new T.MeshBasicMaterial({map:tex}))
  sign.position.set(5.58,sy+1.34,6.35);root.add(sign)
 }

 // Lakeside timber promenade and stone steps
 for(let j=0;j<102;j++){
  const a=-1.18+j*.022,x=.16+2.43*sin(a),z=.16+2.16*cos(a)
  box(j%3?0xab7049:0xb17d52,x,.929,z,.049,.066,.26,a)
  if(j%5===0){
   box(0x603e32,x,.934,z,.038,.452,.038)
   lit(amber,x,1.172,z,.055,.047,.055)
  }
 }
 for(let j=0;j<36;j++){
  const f=j/35,x=-5.35+.55*sin(f*6),z=-4.77+3.63*f,y=height(x,z)
  box(0xbfb3a1,x,y+.067,z,.51,.144,.128)
  if(j%4===0)lit(cream,x+.252,y+.14,z,.041,.092,.043)
 }
 const boat=new T.Group();root.add(boat)
 function hull(k,x,y,z,w,h,d,emit=false){
  const part=new T.Mesh(new T.BoxGeometry(w,h,d),emit?new T.MeshBasicMaterial({color:k}):new T.MeshStandardMaterial({color:k}))
  part.position.set(x,y,z);boat.add(part)
 }
 hull(0x8d3a21,0,0,0,.734,.105,.278)
 hull(0xfbb353,0,.14,0,.456,.171,.235,true)
 hull(0x214252,0,.266,0,.598,.071,.36)
 for(let x of [-.216,-.07,.07,.216])hull(0x713221,x,.151,0,.028,.185,.255)
 for(let j=0;j<80;j++){
  const a=j*PI/40
  lit(j%4?0xffac3f:cream,.16+2.56*sin(a),.953,.16+2.267*cos(a),.036,.039,.036)
 }
 const geo={box:new T.BoxGeometry(),lit:new T.BoxGeometry(),tower:new T.CylinderGeometry(1,1,1,32),ring:new T.CylinderGeometry(1,1,1,32),roof:new T.ConeGeometry(1,1,8),orb:new T.SphereGeometry(1,28,15),leaf:new T.IcosahedronGeometry(1,0)}
 for(const [type,list] of Object.entries(pieces)){
  let glow=type==='lit'||type==='ring'
  const m=new T.InstancedMesh(geo[type],glow?new T.MeshBasicMaterial():new T.MeshStandardMaterial(),list.length)
  list.forEach(([k,mat],j)=>{m.setColorAt(j,new T.Color(k));m.setMatrixAt(j,mat)})
  m.castShadow=m.receiveShadow=!glow;root.add(m)
 }
 return t=>{
  clock.value=t;boat.position.set(.21+.92*sin(.43*t),.868+.015*cos(2*t),1.13+.19*sin(.86*t));boat.rotation.y=.25*cos(.43*t)
  seats.forEach((seat,j)=>{
   let a=(t*.065+j/4)%2
   seat.position.copy(cable(a<1?a:2-a,a<1?1:-1))
  })
 }
}

