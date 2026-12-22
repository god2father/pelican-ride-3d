import * as T from 'three'
import {distance,radius} from './route.js'
const {sin,cos,PI,hypot,abs}=Math,TAU=PI*2
const V=(...v)=>new T.Vector3(...v)
export function seasons(i,root,height,rnd){
 const spring=i===1,sea=i===2,fall=i===3,snow=i===4,night=i===5
 const batches={},o=new T.Object3D(),up=V(0,1,0),updates=[]
 const pick=a=>a[Math.floor(rnd()*a.length)]
 const wood=0x66341e,dark=0x223045,red=0xb53026,ivory=0xfff0ce,white=0xf6fbff,gold=0xffbf58
 function item(type,k,x,y,z,w,h,d=w,rot=0){
  o.position.set(x,y,z);o.scale.set(w,h,d)
  if(typeof rot==='number')o.rotation.set(0,rot,0)
  else o.quaternion.copy(rot)
  o.updateMatrix();(batches[type]??=[]).push([k,o.matrix.clone()])
 }
 const make=t=>(...a)=>item(t,...a),rock=make('rock'),orb=make('orb'),box=make('box'),pole=make('pole'),glow=make('glow'),bulb=make('bulb'),cone=make('cone')
 function rod(k,a,b,r,type='pole'){
  let p=V(...a),q=V(...b),dir=q.clone().sub(p)
  item(type,k,...p.lerp(q,.5).toArray(),r,dir.length(),r,new T.Quaternion().setFromUnitVectors(up,dir.normalize()))
 }
 const rx=a=>new T.Quaternion().setFromAxisAngle(V(1,0,0),a)
 function water(x,y,z,w,d){
  const clock={value:0}
  const m=new T.Mesh(new T.CircleGeometry(1,96),new T.ShaderMaterial({clipping:true,uniforms:{clock,deep:{value:new T.Color(snow?0x81c2e4:night?0x105096:sea?0x006a97:0x208678)},shallow:{value:new T.Color(snow?0xe4faff:night?0x67b4de:sea?0x49e9de:0x7bcfb0)}},
  vertexShader:`#include <clipping_planes_pars_vertex>
  varying vec2 uv0;void main(){uv0=position.xy;vec4 mvPosition=modelViewMatrix*vec4(position,1.);
  #include <clipping_planes_vertex>
  gl_Position=projectionMatrix*mvPosition;}`,
  fragmentShader:`#include <clipping_planes_pars_fragment>
  varying vec2 uv0;uniform vec3 shallow,deep;uniform float clock;
  void main(){
  #include <clipping_planes_fragment>
  vec2 p=uv0;float wave=sin(p.y*88.+clock*2.+sin(23.*p.x+clock))+sin(p.y*116.-p.x*19.-clock);
  float edge=length(p)+wave*.014;
  vec3 col=mix(deep,shallow,smoothstep(.2,1.,edge)+.08*wave);
  col+=vec3(.59,.71,.86)*smoothstep(1.6,1.98,wave)+.31*smoothstep(.92,.96,edge);
  gl_FragColor=vec4(col,1.);}`}))
  m.rotation.x=-PI/2;m.scale.set(w,d,1);m.position.set(x,y,z);root.add(m)
  updates.push(t=>clock.value=snow?0:t)
 }
 function deciduous(x,z,h){
  let y=height(x,z),k=fall?0x543323:0x563438
  const trunk=[x+.12,y+h*.54,z]
  rod(k,[x,y-.12,z],trunk,.058*h)
  const palette=spring?[0xe75987,0xff99b9,0xffcfda,0xffedeb]:pick([[0x8e2717,0xce3817,0xff6325,0xff9728],[0xc85c0b,0xef9413,0xffbd17,0xffde54]])
  for(let b=0;b<8;b++){
   let a=b*2.4,r=(.2+rnd()*.14)*h,top=[x+r*sin(a),y+h*(.72+b*.042),z+r*cos(a)]
   rod(k,trunk,top,.026*h)
   for(let j=0;j<38;j++){
    let f=rnd(),u=rnd()*TAU,s=h*(.045+rnd()*.076)
    rock(palette[Math.min(3,Math.floor(f*2.6+rnd()*1.4))],top[0]+.37*h*(rnd()-.5),top[1]+(f-.5)*h*.2,top[2]+.18*h*sin(u)*rnd(),s*1.42,s*.91,s*1.3,u)
   }
  }
 }
 function fir(x,z,h){
  let y=height(x,z)
  pole(wood,x,y+.25*h,z,.046*h,.58*h)
  for(let j=0;j<6;j++){
   let r=h*(.285-.036*j),b=y+h*(.28+.127*j)
   cone(night?0x193769:0x144e52,x,b,z,r,.39*h)
   for(let k=0;k<10;k++){
    let a=k*.628+j*1.2,l=r*(.65+.32*rnd())
    rock(snow?pick([0xd8eafe,0xffffff,0xf2fbfa]):pick([0x18385b,0x19546a,0x235086]),x+l*.6*sin(a),b-.048*h,z+l*.6*cos(a),.32*r,.21*r,.61*r,a)
   }
   if(snow)cone(white,x,b+.056*h,z,r*.91,.35*h)
  }
 }
 function cottage(x,z,y,s){
  const wall=snow?0x73432c:0x904523
  box(0x5a453d,x,y-.27*s,z,2.12*s,.74*s,1.64*s)
  for(let j=0;j<10;j++){
   box(j%2?wall:0xad6538,x,y+s*(j+.5)*.123,z,2.03*s,.119*s,1.53*s)
   for(let k of [-1,1])orb(0xe5a764,x+k*.94*s,y+s*(j+.5)*.123,z+.77*s,.055*s,.055*s,.042*s)
  }
  for(let j=0;j<9;j++)box(wall,x,y+(1.24+j*.09)*s,z,s*(1.96-j*.21),.093*s,1.53*s)
  for(let k of [-1,1]){
   let rot=new T.Quaternion().setFromAxisAngle(V(0,0,1),-k*.7)
   box(dark,x+k*.62*s,y+1.59*s,z,1.69*s,.15*s,2*s,rot)
   for(let j=0;j<17;j++)box(snow?white:pick([0x632a22,0x88382a,0xb54e2e]),x+k*.62*s,y+1.69*s,z+s*(j-8)*.121,1.69*s,.109*s,.116*s,rot)
  }
  box(wood,x-.42*s,y+.5*s,z+.788*s,.53*s,1.01*s,.09*s)
  bulb(gold,x-.27*s,y+.47*s,z+.85*s,.042*s,.042*s)
  for(let [u,v,q] of [[.43,.67,.56],[0,1.5,.32]]){
   box(wood,x+u*s,y+v*s,z+.78*s,(q+.1)*s,(q+.1)*s,.07*s)
   for(let a of [-1,1])for(let b of [-1,1])glow(gold,x+(u+a*q*.25)*s,y+(v+b*q*.25)*s,z+.83*s,q*.43*s,q*.43*s,.028*s)
  }
  box(0x65322b,x+.59*s,y+1.96*s,z-.29*s,.31*s,.96*s,.32*s)
  box(snow?white:dark,x+.59*s,y+2.44*s,z-.29*s,.4*s,.12*s,.42*s)
  for(let j=0;j<4;j++)box(0x82563f,x-.41*s,y-.06*s*j,z+(.93+.17*j)*s,.76*s,.13*s,.21*s)
  const smoke=new T.InstancedMesh(new T.IcosahedronGeometry(1,1),new T.MeshBasicMaterial({color:0xffede1,transparent:true,opacity:.14,depthWrite:false}),12)
  smoke.frustumCulled=false;root.add(smoke)
  updates.push(t=>{
   for(let j=0;j<12;j++){
    let f=(t*.36+j/12)%1
    o.position.set(x+(.59+.6*f*f+.12*sin(f*8+t))*s,y+(2.5+f*1.72)*s,z-.29*s)
    o.scale.setScalar(s*(.09+.16*sin(f*PI))*(1-f**5));o.updateMatrix();smoke.setMatrixAt(j,o.matrix)
   }
   smoke.instanceMatrix.needsUpdate=true
  })
 }
 const points=[[-5.68,-5.18,3.48],[-4.39,-5.91,2.61],[5.21,-5.45,3.09],[6,-4.2,2.32],[-5.7,4.91,1.65],[5.79,5.39,1.57]]
 if(spring){
  for(const [x,z,h] of [...points,[-1.48,-1.31,2.68],[.83,-1.83,1.69]])deciduous(x,z,h)
  water(.07,.73,.47,1.63,.76)
  for(let j=-10;j<=10;j++){
   let z=.47+j*.128,y=1.25-.0034*j*j
   box(0xba4a2b,.07,y,z,.81,.085,.121)
   for(let side of [-1,1]){
    const x=.07+.382*side
    if(j%2===0){pole(red,x,y+.178,z,.032,.45);bulb(gold,x,y+.422,z,.041,.054)}
    box(red,x,y+.34,z,.055,.058,.144,rx(j*.052))
   }
  }
  for(let j=0;j<56;j++){
   let a=rnd()*TAU,u=.41+.48*rnd(),x=.07+1.63*sin(a)*u,z=.47+.76*cos(a)*u
   if(abs(x-.07)<.5)continue
   orb(0x46844e,x,.749,z,.115,.014,.084,a)
   if(j%3===0)orb(0xffa3c3,x,.79,z,.056,.048)
  }
  for(let j=0;j<110;j++){
   let a=j*TAU/110
   rock(0x738073,.07+1.61*sin(a),.77,.47+.76*cos(a),.128,.063+rnd()*.08,.11)
  }
 }
 if(sea){
  water(0,.78,0,2.38,2.23)
  const x=-.87,z=-.51
  for(let j=0;j<74;j++){
   let a=j*2.4,d=.96*rnd()
   rock(pick([0x344957,0x6e7979,0x525862]),x+sin(a)*d,.87,z+cos(a)*d,.29,.29+rnd()*.25,.29)
  }
  for(let j=0;j<8;j++){
   let r=.59-j*.036,y=1.39+j*.348
   pole(j%4<2?ivory:red,x,y,z,r,.359)
   if(j%2)box(dark,x,y,z+r,.124,.21,.04)
  }
  box(wood,x,1.62,z+.6,.29,.55,.065)
  for(let j=0;j<2;j++)pole(dark,x,4.01+j*.73,z,.57,.088)
  for(let j=0;j<24;j++){
   let a=j*TAU/24
   pole(dark,x+.535*sin(a),4.16,z+.535*cos(a),.014,.28)
   rod(dark,[x+.535*sin(a),4.29,z+.535*cos(a)],[x+.535*sin(a+TAU/24),4.29,z+.535*cos(a+TAU/24)],.017)
   if(j%3===0)pole(dark,x+.32*sin(a),4.37,z+.32*cos(a),.022,.72)
  }
  bulb(0xffe79b,x,4.37,z,.295,.34)
  cone(red,x,5.01,z,.55,.49);pole(dark,x,5.35,z,.025,.33)
  const ship=new T.Group();root.add(ship)
  function sail(g,k,x,y){
   const m=new T.Mesh(g,new T.MeshStandardMaterial({color:k,side:T.DoubleSide}));m.position.set(x,y,0);ship.add(m);return m
  }
  sail(new T.SphereGeometry(1,20,10),0x994533,0,0).scale.set(.53,.14,.18)
  sail(new T.CylinderGeometry(.015,.019,1.28),wood,0,.64)
  for(let k of [-1,1]){
   let g=new T.BufferGeometry()
   g.setAttribute('position',new T.Float32BufferAttribute([k*.032,.2,0,k*.45,.25,0,k*.032,k===1?1.21:1,.01],3));g.computeVertexNormals()
   sail(g,k===1?white:0xff9137,0,0)
  }
  updates.push(t=>{ship.position.set(.98+.22*sin(.57*t),.858+.026*sin(2*t),.67+.16*cos(t*.57));ship.rotation.set(.07*sin(2*t),-.36+.14*sin(t*.57),.045*sin(t*2.4))})
  for(let [x,z,h] of points){
   const y=height(x,z)
   orb(0xf3cc83,x,y+.016,z,.61,.225,.62)
   for(let j=0;j<21;j++){
    let a=TAU*j/21
    rock(j%3?0x566370:0x858884,x+.55*sin(a),y+.048,z+.55*cos(a),.162,.085+.18*rnd(),.157)
   }
   rod(0x94532b,[x,y+.06,z],[x+.22,y+h*.83,z],.097)
   for(let j=0;j<12;j++){
    const a=j*2.4,l=.64+rnd()*.51
    for(let k=0;k<8;k++){
     let u=k/8
     rock(j%2?0x1e7145:0x679d38,x+.22+u*l*sin(a),y+h*.83+.26*sin(PI*u)-u*u*.39,z+u*l*cos(a),.14*(1-u*.68),.061,.21,a)
    }
   }
  }
 }
 if(fall||snow||night){
  for(let [x,z,h] of points){
   if(snow&&z<0&&x>0)continue
   for(let j=0;j<4;j++){
    let X=x+.69*sin(j*1.6),Z=z+.67*cos(j*1.6)
    if(distance(X,Z)>1.38)(fall?deciduous:fir)(X,Z,h*(j?.51+rnd()*.31:1.2))
   }
  }
 }
 if(fall||snow){
  cottage(-.85,-.91,1.07,1.02)
  if(snow)cottage(5.21,-5.45,height(5.21,-5.45)+.13,.84)
  for(let [x,z,h] of [[1.58,-1.26,2.94],[-2.17,.36,1.75],[1.98,.07,1.6]])(snow?fir:deciduous)(x,z,h)
  for(let j=0;j<21;j++){
   let a=1.9+j*.073,r=radius(a)+1.06,x=r*sin(a),z=r*cos(a),y=height(x,z)
   box(wood,x,y+.25,z,.091,.59,.091)
   if(j){
    const b=a-.073,s=radius(b)+1.06,u=s*sin(b),v=s*cos(b)
    for(let l of [.22,.46])rod(0xba8554,[x,y+l,z],[u,height(u,v)+l,v],.035)
   }
  }
  if(snow){
   const x=.95,z=1.06,y=height(x,z)
   orb(white,x,y+.34,z,.39,.41);orb(white,x,y+.88,z,.285,.29)
   pole(red,x,y+.65,z,.306,.109);box(red,x-.16,y+.49,z+.31,.106,.34,.086)
   pole(dark,x,y+1.15,z,.37,.049);pole(dark,x,y+1.29,z,.245,.29)
   for(let k of [-1,1]){
    orb(dark,x+k*.1,y+.94,z+.253,.036,.036)
    rod(wood,[x,y+.43,z],[x+.62*k,y+.77,z],.032)
   }
   rod(0xf9730b,[x,y+.84,z+.23],[x,y+.84,z+.51],.058)
  }else for(let j=0;j<21;j++){
   let x=rnd()*2.22-.89,z=.31+rnd()*.99,y=height(x,z),r=.102+rnd()*.13
   for(let k=0;k<7;k++)rock(0xe85b09,x+r*.5*sin(k*.9),y+r*.68,z+r*.5*cos(k*.9),.61*r,.83*r,.61*r)
   pole(0x516424,x,y+r*1.54,z,.024,.14)
  }
 }
 if(night){
  water(.54,.78,.59,1.35,.93)
  const x=-1.14,z=-1.08
  pole(0x546787,x,1.54,z,1.03,1.37)
  for(let j=0;j<20;j++){
   const a=j*PI/10
   glow(j%3?gold:0x93e5ff,x+1.027*sin(a),1.78,z+1.027*cos(a),.159,.31,.036,a)
  }
  pole(dark,x,2.27,z,1.17,.15);orb(0xa49ed5,x,2.29,z,1.04,.98)
  for(let j=0;j<16;j++){
   let a=j*PI/8
   for(let k=0;k<8;k++){
    const pt=f=>[x+1.06*sin(a)*cos(f),2.3+sin(f),z+1.06*cos(a)*cos(f)]
    rod(0x525681,pt(k*.19),pt((k+1)*.19),.014)
   }
  }
  rod(dark,[x,2.57,z],[x+.95,3.97,z+.7],.21)
  rod(gold,[x+.89,3.86,z+.65],[x+.99,4.04,z+.74],.249)
  bulb(0xffecaa,2.13,5.67,-4.25,.839,.839)
  for(let j=0;j<400;j++){
   let u=rnd()*15-7.5,v=3.3+rnd()*3.85,r=.006+.022*rnd()**3
   bulb(j%3?0xf9fbff:0xfec67a,u,v,-6.4+rnd()*1.42,r,r)
   if(j%17===0){glow(white,u,v,-5.47,.012,.155,.009);glow(white,u,v,-5.47,.111,.012,.009)}
  }
  for(let n=0;n<3;n++){
   let g=new T.PlaneGeometry(1,1,84,1),p=g.attributes.position
   const intensity=[]
   for(let j=0;j<170;j++){
    let f=j%85/84
    intensity.push(1,1,1,(j<85?.015:.43)*sin(PI*f)*(.67+.32*sin(f*125+n)))
   }
   g.setAttribute('color',new T.Float32BufferAttribute(intensity,4))
   let m=new T.Mesh(g,new T.MeshBasicMaterial({color:[0x26ffc9,0x62b1ff,0xaa8bff][n],transparent:true,vertexColors:true,opacity:1,depthWrite:false,side:T.DoubleSide}))
   m.frustumCulled=false;root.add(m)
   updates.push(t=>{
    for(let j=0;j<p.count;j++){
     let u=j%85/84
     p.setXYZ(j,13*u-6.5,5.1+n*.26+.58*sin(8*u+t*.31+n*.38)+.29*cos(u*16-t*.33)+(j<85?(1.3+.45*cos(35*u+t))*sin(PI*u):0),-5.75+.45*sin(u*6))
    }
    p.needsUpdate=true
   })
  }
 }

 if(night){
  pole(0x233654,-1.14,.94,-1.08,1.16,.73)
  for(let j=0;j<22;j++){
   const a=j*TAU/22,x=-1.14+1.106*sin(a),z=-1.08+1.106*cos(a)
   pole(gold,x,2.42,z,.016,.28)
   rod(ivory,[x,2.57,z],[-1.14+1.106*sin(a+TAU/22),2.57,-1.08+1.106*cos(a+TAU/22)],.012)
  }
  for(let j=0;j<40;j++){
   const a=j*TAU/40
   rock(0x3d5994,.54+1.34*sin(a),.82,.59+.95*cos(a),.135,rnd()*.14+.05,.125)
  }
 }
 if(fall||snow){
  for(let j=0;j<5;j++){
   let a=3.59+j*.29,r=radius(a)+1.09,x=r*sin(a),z=r*cos(a),y=height(x,z)
   pole(dark,x,y+.59,z,.042,1.21)
   glow(gold,x,y+1.23,z,.153,.251,.152)
   cone(dark,x,y+1.424,z,.18,.19)
   if(snow)cone(white,x,y+1.473,z,.142,.15)
  }
 }
 if(spring||fall){
  for(let j=0;j<185;j++){
   let a=rnd()*TAU,r=radius(a)+.8+rnd()*.71,x=r*sin(a),z=r*cos(a)
   if(abs(x)>6.38||abs(z)>6.38)continue
   let y=height(x,z)
   if(spring){
    for(let b=0;b<8;b++)rock(pick([0x517f36,0x729a42,0x95bf5e]),x+.112*sin(b),y+.106,z+.112*cos(b),.095,.081+rnd()*.136,.109)
   }else{
    pole(0xeac391,x,y+.078,z,.023,.17)
    orb(0xcb4627,x,y+.172,z,.093,.062)
    bulb(0xfff0c8,x+.031,y+.225,z,.018,.012)
   }
  }
 }
 // Mixed understory, wind-shaped tufts, stones and grouped wildflowers
 for(let j=0;j<12500;j++){
  let x=rnd()*13.5-6.75,z=rnd()*13.5-6.75,d=distance(x,z),r=hypot(x,z)
  if(d<.81||(sea&&r<2.55||spring&&hypot((x-.07)/1.78,(z-.47)/.89)<1||night&&hypot((x-.54)/1.46,(z-.59)/1.09)<1)||Math.min(abs(x),abs(z))>6.51)continue
  let y=height(x,z),q=sin(x*2+sin(z*2))+cos(z*3),a=rnd()*6.28
  if(sea&&r>radius(Math.atan2(x,z))+1.38){
   if(j%5===0)rock(0xf4ffed,x,y+.019,z,.078,.014,.023,a)
   continue
  }
  if(snow){
   if(j%13===0)rock(0xf9fbff,x,y-.04,z,.26,.083+rnd()*.06,.214)
   continue
  }
  if(fall){
   rock(pick([0xaf3919,0x98301a,0xffb336,0xcf6a22]),x,y+.035,z,.075,.03,.042,a)
   if(j%8===0&&q>0)rock(0x96501e,x,y+.09,z,.119,.119,.146)
  }else{
   let h=.105+rnd()*.18
   if(sea&&q<.43)continue
   cone(pick(sea?[0x7c9738,0xb3b454]:night?[0x294489,0x326583,0x664a9e]:[0x477532,0x7caa3d,0x97b640]),x,y+h*.39,z,.062,h,.037,a)
   if(q>.43&&j%3===0){
    const col=night?0x72bafe:sea?ivory:q>1.2?0xff6495:0xfff2c7
    for(let k=0;k<4;k++)rock(col,x+.039*sin(k*PI/2),y+h,z+.039*cos(k*PI/2),.044,.032,.045)
    bulb(gold,x,y+h+.03,z,.021,.019)
   }
  }
 }
 for(let j=0;j<1250;j++){
  let a=rnd()*TAU,r=radius(a)+(rnd()>.5?-1:1)*(.58+rnd()*.31),x=r*sin(a),z=r*cos(a)
  rock(snow?0xdeedfc:0x99724a,x,height(x,z)+.007,z,.047,.012,.021,a)
 }
 const geo={rock:new T.IcosahedronGeometry(1,0),orb:new T.SphereGeometry(1,16,10),bulb:new T.SphereGeometry(1,10,8),glow:new T.BoxGeometry(),box:new T.BoxGeometry(),pole:new T.CylinderGeometry(1,1,1,16),cone:new T.ConeGeometry(1,1,7)}
 for(const [key,data] of Object.entries(batches)){
  const lit=key==='bulb'||key==='glow'
  const mesh=new T.InstancedMesh(geo[key],lit?new T.MeshBasicMaterial():new T.MeshStandardMaterial(),data.length)
  data.forEach(([k,m],j)=>{mesh.setMatrixAt(j,m);mesh.setColorAt(j,new T.Color(k))})
  mesh.castShadow=mesh.receiveShadow=!lit;root.add(mesh)
 }
 const n=snow?680:sea?63:218
 const particles=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),new T.MeshBasicMaterial({color:[0,0xffc6d8,0xfffbe6,0xff9120,0xeaf6ff,0xffed77][i]}),n)
 particles.frustumCulled=false;root.add(particles)
 const seeds=Array.from({length:n},()=>[rnd()*12.4-6.2,rnd()*6.2,rnd()*12.4-6.2])
 return t=>{
  for(const update of updates)update(t)
  seeds.forEach(([x,y,z],j)=>{
   let f=(y-t*[0,.83,.09,1.17,1.36,0][i]%6.2+6.2)%6.2
   o.position.set(x+.58*sin(t+j),night?.61+.35*sin(t*1.37+j)+y*.36:f+.26,z+.55*cos(.67*t+j))
   o.rotation.set(t+j,t*1.7,j)
   const r=[0,.067,.019,.085,.029,.024+.021*sin(t*2+j)][i]
   o.scale.set(r,r*(snow||night?1:.39),r*.82);o.updateMatrix();particles.setMatrixAt(j,o.matrix)
  })
  particles.instanceMatrix.needsUpdate=true
 }
}


