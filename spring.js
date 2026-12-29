import * as T from 'three'
import {distance,radius as pathRadius,slope} from './route.js'

const {sin,cos,atan2,hypot,abs,max,min,PI,exp}=Math,TAU=PI*2
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z)
const smooth=T.MathUtils.smoothstep
const lerp=T.MathUtils.lerp

// 翡翠锦鲤池统一水平面：低于全环园路最低点 slope minY (-0.011)，保证驳岸与拱桥净空真实可信
export const POND_LEVEL=-0.18
// 后左赏樱茶亭与月洞门粉墙院落
const PAVILION_POS=[-3.15,-5.52]
// 后右二层花窗茶楼
const TEAHOUSE_POS=[3.18,-5.56]
// 东南紫藤花廊中心（避开车道）
const PERGOLA_CENTER=[5.48,2.95]

// 雕塑感古樱花树（环绕庭院与后山台地，严格避开道路走廊）
const CHERRY_TREES=[
 {x:-5.62,z:-3.65,h:2.55,tone:'deep'},
 {x:-5.35,z:-1.45,h:2.18,tone:'soft'},
 {x:-5.78,z:2.45,h:1.92,tone:'white'},
 {x:5.38,z:-3.95,h:2.35,tone:'soft'},
 {x:5.62,z:-1.62,h:2.05,tone:'deep'},
 {x:-0.92,z:-5.92,h:2.28,tone:'white'},
 {x:0.95,z:-5.88,h:2.08,tone:'soft'},
 {x:5.42,z:5.32,h:1.78,tone:'deep'},
 {x:-5.28,z:5.25,h:1.82,tone:'soft'}
]

// 翠竹丛（位于月洞门院墙后方与西北角）
const BAMBOO_GROVES=[
 [-4.85,-5.92],[-4.45,-6.18],[-3.85,-6.22],[-2.15,-6.20],[-1.65,-6.02],[4.65,-6.12],[5.08,-5.98]
]

function fbm(x,z){
 return sin(x*.88+.42*sin(z*1.12))*.5+cos(z*1.21-.34*x)*.32+sin(x*2.3+z*1.8)*.18
}

// 统一春日庭院地形与色彩真值函数
export function springTerrain(x,z){
 const a=atan2(x,z),r=hypot(x,z),pr=pathRadius(a),d=abs(r-pr),s=slope(x,z)
 const n=fbm(x,z)

 // 1. 下沉式翡翠锦鲤池（路圈内部，池底平滑下切至 -0.74）
 const innerMask=1-smooth(r-pr,-1.18,-.72)
 const pondDist=max(0,pr-.72-r)
 const pondFloor=lerp(-0.36,-0.74,smooth(pondDist,0,1.15))+.04*sin(x*1.7+z*1.3)+.03*cos(z*2.2-x*1.5)

 // 2. 后侧两级微坡园林台地（承载赏樱茶亭、月洞门与花窗茶楼）
 const outerMask=smooth(r-pr,.68,1.35)
 const backZone=smooth(-z,2.4,4.8)*outerMask
 const t1=(.62+.08*n)*backZone
 const t2=(1.28+.10*n)*smooth(-z,4.8,6.1)*outerMask
 const gardenSlope=s+outerMask*(.16+.08*n)

 let y=max(gardenSlope,max(t1,t2))
 y=lerp(y,pondFloor,innerMask)

 // 严格锁定环园车道高度，确保双轮精准接地
 const roadLock=1-smooth(d,.58,.82)
 y=lerp(y,s,roadLock)

 const c=new T.Color()
 const depth=POND_LEVEL-y
 const roadMask=1-smooth(d,.52,.84)
 if(depth>0){
  // 清澈池底：暖米卵石浅滩 -> 碧绿鹅卵石池心
  c.set(0xc9d8c2).lerp(new T.Color(0x5a8c7d),smooth(depth,0,.42))
 }else{
  const springGrass=new T.Color(0x7fb45a)
  const freshMoss=new T.Color(0x5b964c)
  const warmSoil=new T.Color(0xcab693)
  const courtyardStone=new T.Color(0xd2cfc4)
  c.copy(springGrass).lerp(freshMoss,smooth(n,-.35,.35))
  // 后侧院落与紫藤廊铺装青石庭院地台
  const backCourt=smooth(-z,4.55,5.35)*outerMask
  const seCourt=smooth(x,4.45,5.15)*smooth(z,1.1,2.0)*smooth(4.8,3.9,z)
  c.lerp(courtyardStone,max(backCourt,seCourt)*.78)
  // 路缘暖石砾过渡
  c.lerp(warmSoil,roadMask*.72)
  // 湿润青苔池沿
  c.lerp(new T.Color(0x5e7d52),smooth(-depth,.14,0)*.52)
 }
 c.multiplyScalar(.92+.12*n+.04*sin(x*3.1+z*2.7))
 return {y,color:c,depth}
}

// 同步构建春日花园地块侧壁（暖褐壤土 / 苔藓草缘 / 浅灰石灰岩层理，无裂缝）
export function buildSpringCliff(originalCliff,edgeFn){
 const geo=originalCliff.clone()
 const pos=geo.attributes.position
 const rgb=geo.attributes.color
 const c=new T.Color()
 const strata=[0x729652,0x8f7958,0x7d654b,0x998874,0x7b746b,0x5f5c59,0x494749,0x37363b]
 for(let side=0;side<4;side++)for(let i=0;i<=240;i++){
  const u=i/240*14-7
  let x=[u,7,-u,-7][side],z=[-7,u,7,-u][side]
  ;[x,z]=edgeFn(x,z)
  const topY=springTerrain(x,z).y
  const baseIdx=(side*241+i)*8
  let prevY=topY
  for(let j=0;j<8;j++){
   const rib=j===0?0:(.009*sin(x*4.4+z*3.6+j*1.6)+.006*cos(x*8.2-z*6.4))
   const k=j===0?1:1-.003*j-.011*sin(x*2.0+z*1.7)*j/7+rib-(j===7?.015:0)
   const target=j===0?topY:lerp(topY,-1.65,j/7)+.036*sin(x*3.0-z*2.1+j*.5)*(j<7?1:0)
   const y=j===0?topY:min(prevY-.02,target)
   prevY=y
   pos.setXYZ(baseIdx+j,x*k,y,z*k)
   c.set(strata[j])
   c.multiplyScalar(.88+.16*sin(x*1.8+z*2.2+j*1.3))
   rgb.setXYZ(baseIdx+j,c.r,c.g,c.b)
  }
 }
 pos.needsUpdate=true;rgb.needsUpdate=true
 geo.computeVertexNormals()
 return geo
}

// 供自动化测试校验环园车道与所有实体障碍零穿插
export function springObstacles(){
 const obs=[
  {kind:'pavilion',x:PAVILION_POS[0],z:PAVILION_POS[1],r:.95},
  {kind:'teahouse',x:TEAHOUSE_POS[0],z:TEAHOUSE_POS[1],r:1.05},
  {kind:'pergola',x:PERGOLA_CENTER[0],z:PERGOLA_CENTER[1],r:.68}
 ]
 for(const t of CHERRY_TREES)obs.push({kind:'cherry',x:t.x,z:t.z,r:.22})
 return obs
}

// ---------------- 程序化 Canvas PBR 纹理（Node 下安全降级） ----------------
function makeTex(w,h,draw,repeat=[1,1],isColor=true){
 if(typeof document==='undefined'||typeof document.createElement!=='function')return null
 const cv=document.createElement('canvas')
 if(!cv?.getContext)return null
 cv.width=w;cv.height=h
 const ctx=cv.getContext('2d')
 if(!ctx)return null
 draw(ctx,w,h)
 const tex=new T.CanvasTexture(cv)
 tex.wrapS=tex.wrapT=T.RepeatWrapping
 tex.repeat.set(repeat[0],repeat[1])
 if(isColor)tex.colorSpace=T.SRGBColorSpace
 tex.needsUpdate=true
 return tex
}

function buildTextures(){
 // 青灰庭院石板路纹理（暖灰大石板 + 细微青苔缝隙）
 const roadMap=makeTex(256,256,(ctx,w,h)=>{
  ctx.fillStyle='#b8b4a6';ctx.fillRect(0,0,w,h)
  const rows=10,rh=h/rows
  for(let r=0;r<rows;r++){
   let x=(r%2)*-16
   while(x<w){
    const bw=32+((r*17+Math.abs(x)*5)%20)
    const v=210+((r*19+Math.abs(x)*7)%24)
    ctx.fillStyle=`rgb(${v},${v-4},${v-12})`
    ctx.fillRect(x+2,r*rh+2,bw-3,rh-3)
    x+=bw
   }
  }
  ctx.fillStyle='rgba(110,145,88,0.28)';ctx.fillRect(0,0,w,12);ctx.fillRect(0,h-12,w,12)
 },[18,1],true)
 // 温润粉墙纹理（米白灰泥 + 轻微岁月肌理 + 底部微苔）
 const wallMap=makeTex(256,256,(ctx,w,h)=>{
  ctx.fillStyle='#f6f1e6';ctx.fillRect(0,0,w,h)
  for(let i=0;i<600;i++){
   const x=(i*79)%w,y=(i*131)%h
   ctx.fillStyle=i%2?'rgba(255,255,255,0.14)':'rgba(130,120,104,0.06)'
   ctx.fillRect(x,y,6+(i%10),4+(i%8))
  }
  const g=ctx.createLinearGradient(0,h*.75,0,h)
  g.addColorStop(0,'rgba(92,118,74,0)');g.addColorStop(1,'rgba(92,118,74,0.20)')
  ctx.fillStyle=g;ctx.fillRect(0,h*.75,w,h*.25)
 },[1,1],true)
 // 江南黛瓦波纹屋面纹理
 const roofMap=makeTex(256,256,(ctx,w,h)=>{
  ctx.fillStyle='#3b4756';ctx.fillRect(0,0,w,h)
  const cols=18,cw=w/cols
  for(let c=0;c<cols;c++){
   const g=ctx.createLinearGradient(c*cw,0,(c+1)*cw,0)
   g.addColorStop(0,'#262f3c')
   g.addColorStop(.5,'#6b7e96')
   g.addColorStop(1,'#262f3c')
   ctx.fillStyle=g;ctx.fillRect(c*cw,0,cw,h)
  }
  const rows=12,rh=h/rows
  for(let r=0;r<rows;r++){
   ctx.fillStyle='rgba(20,25,32,0.32)';ctx.fillRect(0,r*rh,w,2)
  }
 },[2,1.5],true)
 // 温润原木纹理
 const woodMap=makeTex(128,128,(ctx,w,h)=>{
  ctx.fillStyle='#8c5b3b';ctx.fillRect(0,0,w,h)
  for(let i=0;i<32;i++){
   ctx.fillStyle=i%2?'rgba(52,28,14,0.18)':'rgba(225,185,140,0.12)'
   ctx.fillRect(0,i*(h/32),w,2)
  }
 },[1,1],true)
 return {roadMap,wallMap,roofMap,woodMap}
}

// 批量 InstancedMesh 构建器（严格独立批次键 + 显式 sx,sy,sz）
function makeBatcher(root){
 const groups=new Map(),o=new T.Object3D(),up=V(0,1,0)
 function add(key,geo,mat,color,x,y,z,sx,sy,sz,rot=0,cast=true){
  let b=groups.get(key)
  if(!b){b={geo,mat,items:[],cast};groups.set(key,b)}
  o.position.set(x,y,z);o.scale.set(sx,sy,sz)
  if(typeof rot==='number')o.rotation.set(0,rot,0)
  else o.quaternion.copy(rot)
  o.updateMatrix()
  b.items.push([color,o.matrix.clone()])
 }
 function rod(key,geo,mat,color,a,b,r,cast=true){
  const u=V(...a),v=V(...b),d=v.clone().sub(u),len=d.length()
  if(len<1e-4)return
  const q=new T.Quaternion().setFromUnitVectors(up,d.normalize())
  add(key,geo,mat,color,(u.x+v.x)*.5,(u.y+v.y)*.5,(u.z+v.z)*.5,r,len,r,q,cast)
 }
 function flush(){
  for(const [key,b] of groups){
   if(!b.items.length)continue
   const m=new T.InstancedMesh(b.geo,b.mat,b.items.length)
   m.name='spring-'+key
   const col=new T.Color()
   b.items.forEach(([k,mat],i)=>{
    m.setMatrixAt(i,mat)
    col.set(k)
    m.setColorAt(i,col)
   })
   m.castShadow=b.cast
   m.receiveShadow=true
   root.add(m)
  }
 }
 return {add,rod,flush}
}

export function spring(root,_baseHeight,rnd){
 const tex=buildTextures()
 const B=makeBatcher(root)

 // 共享基础几何体
 const gBox=new T.BoxGeometry(1,1,1)
 const gCyl=new T.CylinderGeometry(1,1,1,16)
 const gCyl8=new T.CylinderGeometry(1,1,1,8)
 const gCone8=new T.ConeGeometry(1,1,8)
 const gRock=new T.IcosahedronGeometry(1,1)
 const gLeaf=new T.IcosahedronGeometry(1,0)
 const gSphere=new T.SphereGeometry(1,12,8)

 // 共享材质（带彩色贴图时使用白色实例色，杜绝二次变暗）
 const mWall=new T.MeshStandardMaterial({map:tex.wallMap,roughness:.88,metalness:0})
 const mRoof=new T.MeshStandardMaterial({map:tex.roofMap,roughness:.76,metalness:.06})
 const mWood=new T.MeshStandardMaterial({map:tex.woodMap,roughness:.78,metalness:0})
 const mLacquer=new T.MeshStandardMaterial({roughness:.42,metalness:.05})
 const mStone=new T.MeshStandardMaterial({roughness:.90,metalness:.02})
 const mRock=new T.MeshStandardMaterial({roughness:.92,metalness:.02,flatShading:true})
 const mLeaf=new T.MeshStandardMaterial({roughness:.86,metalness:0,flatShading:true})
 const mGold=new T.MeshStandardMaterial({roughness:.32,metalness:.72})
 const mLit=new T.MeshBasicMaterial()

 // 严格区分几何体批次键（绝不混用 box 与 cone/cyl）
 const box=(k,col,x,y,z,sx,sy,sz,rot=0)=>B.add(k+'-box',gBox,k==='wall'?mWall:k==='roof'?mRoof:k==='wood'?mWood:k==='red'?mLacquer:k==='stone'?mStone:k==='gold'?mGold:mLit,col,x,y,z,sx,sy,sz,rot,k!=='lit')
 const cyl=(k,col,x,y,z,rx,h,rz=rx,rot=0)=>B.add(k+'-cyl',k==='stone'?gCyl8:gCyl,k==='stone'?mStone:k==='wood'?mWood:k==='red'?mLacquer:k==='gold'?mGold:k==='leaf'?mLeaf:mLit,col,x,y,z,rx,h,rz,rot,k!=='lit')
 const rock=(col,x,y,z,sx,sy,sz,rot=0)=>B.add('rock',gRock,mRock,col,x,y,z,sx,sy,sz,rot,true)
 const leaf=(col,x,y,z,sx,sy,sz,rot=0)=>B.add('leaf',gLeaf,mLeaf,col,x,y,z,sx,sy,sz,rot,true)
 const rod=(k,col,a,b,r)=>B.rod(k+'-cyl',gCyl,k==='wood'?mWood:k==='red'?mLacquer:k==='leaf'?mLeaf:mStone,col,a,b,r,true)

 // ------------------------------------------------------------------
 // 1. 清透翡翠锦鲤池水面（高透明浅翠透出池底卵石与水下游弋锦鲤）
 // ------------------------------------------------------------------
 const clock={value:0}
 const pondGeo=new T.PlaneGeometry(9.2,9.2,96,96).rotateX(-PI/2)
 const pp=pondGeo.attributes.position
 const pDepth=new Float32Array(pp.count)
 for(let i=0;i<pp.count;i++){
  const x=pp.getX(i),z=pp.getZ(i)
  pDepth[i]=POND_LEVEL-springTerrain(x,z).y
  pp.setY(i,POND_LEVEL)
 }
 const oldIdx=pondGeo.index.array,kept=[]
 for(let i=0;i<oldIdx.length;i+=3){
  const a=oldIdx[i],b=oldIdx[i+1],c=oldIdx[i+2]
  if(pDepth[a]>-0.08||pDepth[b]>-0.08||pDepth[c]>-0.08)kept.push(a,b,c)
 }
 pondGeo.setIndex(kept)
 pondGeo.setAttribute('aDepth',new T.BufferAttribute(pDepth,1))
 pondGeo.computeVertexNormals()

 const pondMat=new T.ShaderMaterial({
  clipping:true,
  transparent:true,
  depthWrite:false,
  side:T.DoubleSide,
  uniforms:{clock},
  vertexShader:`#include <clipping_planes_pars_vertex>
  attribute float aDepth;
  uniform float clock;
  varying float vDepth;
  varying vec3 vWorld;
  void main(){
   vDepth=aDepth;
   vec3 p=position;
   p.y+=sin(p.x*3.6+clock*1.5)*0.007*smoothstep(0.,0.22,aDepth);
   vec4 wp=modelMatrix*vec4(p,1.);
   vWorld=wp.xyz;
   vec4 mvPosition=viewMatrix*wp;
   #include <clipping_planes_vertex>
   gl_Position=projectionMatrix*mvPosition;
  }`,
  fragmentShader:`#include <clipping_planes_pars_fragment>
  uniform float clock;
  varying float vDepth;
  varying vec3 vWorld;
  void main(){
   #include <clipping_planes_fragment>
   float d=max(0.,vDepth);
   vec2 p=vWorld.xz;
   float r1=sin(p.x*7.2+p.y*4.5+clock*1.6);
   float r2=cos(p.x*5.4-p.y*8.1-clock*1.3);
   float wave=(r1+r2*.7)*.5;
   // 浅翠碧绿 -> 翡翠池心
   vec3 col=mix(vec3(.38,.86,.72),vec3(.09,.48,.43),smoothstep(.04,.46,d));
   // 柔和阳光焦散斑纹
   float caustics=pow(max(0.,sin(p.x*9.5+r2*.8+clock*.7)*sin(p.y*9.1-r1*.7-clock*.6)),3.0);
   col+=vec3(.24,.36,.28)*caustics*(1.-smoothstep(.05,.44,d));
   // 微弱樱花粉色天光倒影
   col+=vec3(.96,.78,.84)*smoothstep(.65,.98,wave)*.14;
   // 岸边柔和白沫水痕
   float edgeFoam=exp(-pow((d-.02)/.022,2.0));
   col=mix(col,vec3(.92,.98,.95),edgeFoam*.45);
   // 保持足够透明度以清晰看到水下摆尾锦鲤！
   float alpha=mix(.36,.68,smoothstep(0.02,.42,d));
   alpha*=smoothstep(-0.015,.02,vDepth);
   if(alpha<.02)discard;
   gl_FragColor=vec4(col,alpha);
  }`
 })
 const pondMesh=new T.Mesh(pondGeo,pondMat)
 pondMesh.name='spring-pond'
 pondMesh.renderOrder=4
 root.add(pondMesh)

 // ------------------------------------------------------------------
 // 2. 环园青石板车道与连续池岸石驳岸
 // ------------------------------------------------------------------
 const roadSegs=200,rPos=[],rUv=[],rIdx=[]
 for(let i=0;i<=roadSegs;i++){
  const a=i/roadSegs*TAU,pr=pathRadius(a)
  for(const k of [-1,1]){
   const rr=pr+k*.64,x=rr*sin(a),z=rr*cos(a),y=slope(x,z)+.011
   rPos.push(x,y,z);rUv.push(i/roadSegs,k<0?0:1)
  }
  if(i>0){const b=i*2;rIdx.push(b-2,b-1,b,b-1,b+1,b)}
 }
 const roadGeo=new T.BufferGeometry()
 roadGeo.setAttribute('position',new T.Float32BufferAttribute(rPos,3))
 roadGeo.setAttribute('uv',new T.Float32BufferAttribute(rUv,2))
 roadGeo.setIndex(rIdx);roadGeo.computeVertexNormals()
 const roadMat=new T.MeshStandardMaterial({
  map:tex.roadMap,color:tex.roadMap?0xffffff:0xcbc6b8,roughness:.85,metalness:0,
  polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2
 })
 const roadMesh=new T.Mesh(roadGeo,roadMat)
 roadMesh.name='spring-road';roadMesh.receiveShadow=true;root.add(roadMesh)

 const curvePt=a=>{const r=pathRadius(a);return [r*sin(a),r*cos(a)]}
 const curveYaw=a=>{const [x0,z0]=curvePt(a-.015),[x1,z1]=curvePt(a+.015);return atan2(x1-x0,z1-z0)}
 // 连续石砌池岸驳岸 + 暖色矮石栏
 const quaySegs=76
 for(let i=0;i<quaySegs;i++){
  const a=(i+.5)/quaySegs*TAU,pr=pathRadius(a),yaw=curveYaw(a)+PI/2
  const segLen=pr*(TAU/quaySegs)*1.28
  const ir=pr-.88,ix=ir*sin(a),iz=ir*cos(a),iy=slope(ix,iz)
  const h=max(.36,iy-(POND_LEVEL-.52))
  box('stone',i%2?0x9ea398:0xa8ada2,ix,iy-h*.5+.01,iz,segLen,h,.26,yaw)
  box('stone',0xdcd8cc,ix,iy+.03,iz,segLen+.02,.05,.32,yaw)
  // 池沿点缀石灯笼与太湖石叠石
  if(i%12===2){
   rock(0x7c847d,ix-.26*sin(a),POND_LEVEL-.05,iz-.26*cos(a),.28,.22,.24,a)
   rock(0x98a098,ix-.12*sin(a),POND_LEVEL+.08,iz-.12*cos(a),.18,.15,.16,a+1)
  }
  if(i%15===0){
   const lx=(pr-.96)*sin(a),lz=(pr-.96)*cos(a),ly=slope(lx,lz)
   cyl('stone',0x9a9c94,lx,ly+.16,lz,.07,.28)
   box('lit',0xffe39e,lx,ly+.36,lz,.11,.14,.11,yaw)
   B.add('lantern-cap',gCone8,mStone,0x7c807a,lx,ly+.49,lz,.17,.12,.17,PI/8,true)
  }
 }

 // ------------------------------------------------------------------
 // 3. 中央朱红木拱桥（横跨锦鲤池，桥下通透可见锦鲤游弋）
 // ------------------------------------------------------------------
 const bridgeSegs=22
 for(let i=0;i<=bridgeSegs;i++){
  const f=i/bridgeSegs,z=lerp(-2.45,2.45,f)
  const arch=sin(f*PI),y=POND_LEVEL+.12+.68*arch
  const pitch=atan2(.68*PI*cos(f*PI),4.9)
  const q=new T.Quaternion().setFromAxisAngle(V(1,0,0),-pitch)
  box('wood',i%2?0xffffff:0xf2e6d6,0,y,z,.88,.075,.28,q)
  for(const side of [-1,1]){
   const bx=side*.41
   if(i%2===0){
    cyl('red',0xc4362a,bx,y+.22,z,.034,.42)
    B.add('gold-orb',gSphere,mGold,0xf0c254,bx,y+.45,z,.042,.042,.042,0,false)
   }
   box('red',0xc4362a,bx,y+.34,z,.055,.05,.29,q)
  }
 }
 // 南北石桥台深扎池底
 for(const bz of [-2.45,2.45]){
  box('stone',0xa9a69b,0,POND_LEVEL-.22,bz,1.06,.78,.42,0)
 }

 // ------------------------------------------------------------------
 // 4. 池面睡莲荷叶、粉红荷花与池底鹅卵石（在透明水面下方清晰可见）
 // ------------------------------------------------------------------
 for(let j=0;j<32;j++){
  const a=rnd()*TAU,rr=.68+rnd()*1.65,x=rr*sin(a),z=rr*cos(a)
  if(abs(x)<.72)continue
  if(distance(x,z)<.98)continue
  const lsz=.11+rnd()*.08
  cyl('leaf',j%3?0x45804e:0x589458,x,POND_LEVEL+.015,z,lsz,.018,lsz*.88,a)
  if(j%3===0){
   B.add('lotus',gSphere,mLacquer,j%2?0xff8eb0:0xffb8cf,x,POND_LEVEL+.05,z,.062,.042,.062,0,false)
   B.add('lotus-core',gSphere,mLit,0xffe678,x,POND_LEVEL+.08,z,.024,.02,.024,0,false)
  }
 }
 // 池底彩色鹅卵石
 for(let j=0;j<48;j++){
  const a=rnd()*TAU,rr=.45+rnd()*1.95,x=rr*sin(a),z=rr*cos(a)
  if(distance(x,z)<.96)continue
  const py=springTerrain(x,z).y
  rock([0xb4afa0,0x8c968d,0xcdbca4,0x6d7d74][j%4],x,py+.02,z,.12+rnd()*.09,.06+rnd()*.04,.10+rnd()*.08,a)
 }

 // ------------------------------------------------------------------
 // 5. 后左赏樱茶亭 + 粉墙黛瓦月洞门院墙 + 后右二层花窗茶楼 + 紫藤花廊
 // ------------------------------------------------------------------
 // A. 粉墙黛瓦曲折院墙与镂空圆形月洞门
 const wallY=springTerrain(-1.95,-5.52).y
 box('stone',0x9a9890,-3.85,wallY-.08,-5.78,1.85,.38,.18,0)
 box('wall',0xffffff,-3.85,wallY+.45,-5.78,1.82,.88,.14,0)
 box('roof',0xffffff,-3.85,wallY+.92,-5.78,1.94,.08,.28,0)
 // 月洞门：用 12 段拱圈围成真实镂空圆洞
 const mx=-1.92,mz=-5.48,my=springTerrain(mx,mz).y
 for(let side of [-1,1]){
  box('wall',0xffffff,mx+side*.68,my+.45,mz,.52,.92,.16,0)
 }
 box('wall',0xffffff,mx,my+.96,mz,1.88,.22,.16,0)
 box('roof',0xffffff,mx,my+1.10,mz,2.04,.09,.30,0)
 for(let j=0;j<14;j++){
  const ang=j*TAU/14
  box('stone',0x8a8c86,mx+cos(ang)*.42,my+.48+sin(ang)*.42,mz,.12,.09,.19,ang+PI/2)
 }

 // B. 赏樱茶亭（白石台基 + 朱红立柱 + 黛瓦攒尖顶 + 暖灯笼 + 茶几）
 const [px,pz]=PAVILION_POS,py=springTerrain(px,pz).y
 cyl('stone',0xddd8cc,px,py-.14,pz,.96,.52,.96,PI/8)
 cyl('stone',0xeee9dd,px,py+.14,pz,.88,.08,.88,PI/8)
 for(let j=0;j<6;j++){
  const ang=j*TAU/6
  cyl('red',0xbe3628,px+sin(ang)*.64,py+.56,pz+cos(ang)*.64,.045,.82)
  if(j%2===0)box('lit',0xffe096,px+sin(ang)*.72,py+.82,pz+cos(ang)*.72,.08,.12,.08,ang)
 }
 B.add('roof-cone',gCone8,mRoof,0xffffff,px,py+1.18,pz,1.16,.52,1.16,PI/8,true)
 B.add('gold-finial',gSphere,mGold,0xf0c254,px,py+1.47,pz,.07,.07,.07,0,false)
 // 亭内矮茶几
 box('wood',0xffffff,px,py+.29,pz,.40,.14,.28,0)
 box('stone',0x72b6a2,px-.06,py+.39,pz,.06,.06,.06,0)

 // C. 后右二层花窗茶楼（深埋石基 + 挑出木廊 + 美人靠 + 完整背面）
 const [tx,tz]=TEAHOUSE_POS,ty=springTerrain(tx,tz).y,tYaw=-.18
 const tsn=sin(tYaw),tcs=cos(tYaw)
 const tloc=(u,v,n)=>[tx+u*tcs+n*tsn,ty+v,tz-u*tsn+n*tcs]
 box('stone',0x9a978c,...tloc(0,-.18,0),1.82,.56,1.26,tYaw)
 box('wall',0xffffff,...tloc(0,.42,0),1.68,.78,1.12,tYaw)
 box('wall',0xffffff,...tloc(0,1.16,0),1.54,.72,1.04,tYaw)
 // 一二层腰檐与双坡黛瓦顶
 box('roof',0xffffff,...tloc(0,.82,0),1.98,.08,1.38,tYaw)
 for(const side of [-1,1]){
  const q=new T.Quaternion().setFromAxisAngle(V(0,1,0),tYaw).multiply(new T.Quaternion().setFromAxisAngle(V(1,0,0),side*.44))
  box('roof',0xffffff,...tloc(0,1.68,side*.32),1.92,.08,.82,q)
 }
 box('roof',0xffffff,...tloc(0,1.86,0),1.96,.06,.08,tYaw)
 // 前后暖光木格花窗 + 二层朱红栏杆
 for(const face of [1,-1]){
  for(const wx of [-.46,0,.46]){
   box('wood',0x8d5232,...tloc(wx,.42,face*.57),.26,.42,.04,tYaw)
   box('lit',0xffe0a2,...tloc(wx,.42,face*.585),.20,.34,.025,tYaw)
   box('wood',0x8d5232,...tloc(wx,1.18,face*.53),.24,.36,.04,tYaw)
   box('lit',0xffe0a2,...tloc(wx,1.18,face*.545),.18,.28,.025,tYaw)
  }
 }
 box('red',0xbe3628,...tloc(0,1.02,.62),1.58,.05,.05,tYaw)
 for(let k=-3;k<=3;k++)box('red',0xbe3628,...tloc(k*.24,.92,.62),.035,.18,.035,tYaw)

 // D. 东南紫藤花廊（垂挂成串淡紫/深紫紫藤花瀑）
 const [gx,gz]=PERGOLA_CENTER,gy=springTerrain(gx,gz).y
 for(const dz of [-1.25,-.42,.42,1.25]){
  for(const dx of [-.48,.48]){
   cyl('wood',0x8d5b3b,gx+dx,gy+.56,gz+dz,.048,1.16)
  }
  box('wood',0x8d5b3b,gx,gy+1.16,gz+dz,1.26,.08,.09,0)
 }
 for(const dx of [-.42,-.14,.14,.42]){
  box('wood',0x8d5b3b,gx+dx,gy+1.22,gz,.06,.06,2.82,0)
 }
 // 垂挂紫藤花串
 for(let j=0;j<28;j++){
  const wx=gx+(rnd()-.5)*.92,wz=gz+(rnd()-.5)*2.45
  const len=.28+rnd()*.32
  leaf(j%2?0x9c72d6:0xc29ef0,wx,gy+1.10-len*.5,wz,.065,len*.55,.065,j)
  if(j%3===0)leaf(0x528848,wx,gy+1.26,wz,.16,.07,.18,j)
 }
 // 廊下石桌石凳
 cyl('stone',0xdcd8cc,gx,gy+.22,gz,.24,.06)
 cyl('stone',0xa8a69d,gx,gy+.11,gz,.09,.18)

 // ------------------------------------------------------------------
 // 6. 雕塑感古樱花树、翠竹林与花丛
 // ------------------------------------------------------------------
 for(const t of CHERRY_TREES){
  const ty=springTerrain(t.x,t.z).y
  const topX=t.x+.16,topZ=t.z-.10,topY=ty+t.h*.48
  rod('wood',0x5c3e34,[t.x,ty-.08,t.z],[topX,topY,topZ],.085)
  const pal=t.tone==='deep'?[0xe86b94,0xff9cb9,0xffcfe0]:t.tone==='white'?[0xffe8ef,0xfff6f8,0xffc7da]:[0xff94b5,0xffbdd2,0xffe4ec]
  for(let b=0;b<5;b++){
   const ang=b*1.25+.3,bx=topX+sin(ang)*.42,bz=topZ+cos(ang)*.42,by=topY+.34+rnd()*.22
   rod('wood',0x5c3e34,[topX,topY-.08,topZ],[bx,by,bz],.038)
   for(let k=0;k<8;k++){
    const ca=k*.78+ang,cr=.16+rnd()*.26
    leaf(pal[k%3],bx+sin(ca)*cr,by+.08+rnd()*.24,bz+cos(ca)*cr,.22+rnd()*.10,.15+rnd()*.08,.21+rnd()*.10,ca)
   }
  }
  leaf(pal[1],topX,topY+.56,topZ,.38,.20,.36,0)
 }
 // 翠竹林
 for(const [bx,bz] of BAMBOO_GROVES){
  const by=springTerrain(bx,bz).y
  for(let s=0;s<4;s++){
   const ox=bx+(rnd()-.5)*.45,oz=bz+(rnd()-.5)*.45,h=1.65+rnd()*.95
   cyl('leaf',s%2?0x488246:0x609950,ox,by+h*.5,oz,.026,h)
   for(let l=0;l<3;l++){
    leaf(l%2?0x508e48:0x6fa856,ox+(rnd()-.5)*.22,by+h*(.68+l*.13),oz+(rnd()-.5)*.22,.16,.07,.12,rnd()*6)
   }
  }
 }
 // 路缘与坡地花灌木（杜鹃/迎春花）
 for(let j=0;j<95;j++){
  const sx=rnd()*12.8-6.4,sz=rnd()*12.8-6.4
  if(distance(sx,sz)<.98)continue
  const info=springTerrain(sx,sz)
  if(info.depth>-0.08)continue
  if(hypot(sx-PAVILION_POS[0],sz-PAVILION_POS[1])<1.08)continue
  if(hypot(sx-TEAHOUSE_POS[0],sz-TEAHOUSE_POS[1])<1.15)continue
  leaf(j%3?0x528e48:0x76b056,sx,info.y+.08,sz,.14+rnd()*.08,.10+rnd()*.06,.14+rnd()*.08,rnd()*6)
  if(j%2===0)leaf([0xff6e9a,0xffdc5e,0xffb4cc][j%3],sx,info.y+.15,sz,.07,.05,.07,0)
 }

 // 刷新所有静态实例化批次
 B.flush()

 // ------------------------------------------------------------------
 // 7. 春日灵动动态：8 条摆尾锦鲤、220 片旋落樱花瓣、6 只翩翩彩蝶
 // ------------------------------------------------------------------
 const koiGroup=new T.Group();koiGroup.name='spring-koi';root.add(koiGroup)
 const koiList=[]
 const koiColors=[0xff5a2c,0xffd048,0xfaf8f2,0xe83b24,0xff8c28,0xf4f2ee,0xffbe38,0xd9382a]
 for(let j=0;j<8;j++){
  const fish=new T.Group()
  const bodyMat=new T.MeshBasicMaterial({color:koiColors[j]})
  const head=new T.Mesh(new T.SphereGeometry(.085,10,8),bodyMat);head.scale.set(1.6,.52,.65);fish.add(head)
  const mid=new T.Mesh(new T.SphereGeometry(.065,8,6),new T.MeshBasicMaterial({color:j%2?0xfcfaf5:0xff5e28}))
  mid.position.x=-.11;mid.scale.set(1.4,.45,.55);fish.add(mid)
  const tail=new T.Mesh(new T.ConeGeometry(.068,.16,4),bodyMat)
  tail.rotation.z=PI/2;tail.position.x=-.22;tail.scale.set(.5,1,1.1);fish.add(tail)
  fish.renderOrder=2
  koiGroup.add(fish)
  koiList.push({fish,mid,tail,rad:.95+(j%3)*.48,speed:.28+(j%4)*.07,phase:j*.85,side:j%2?1:-1,y:POND_LEVEL-.05-(j%3)*.018})
 }

 const petalCount=220
 const petalSeeds=Array.from({length:petalCount},()=>[rnd()*12.4-6.2,rnd()*5.8,rnd()*12.4-6.2,rnd()*6.28])
 const petals=new T.InstancedMesh(new T.PlaneGeometry(.08,.05),new T.MeshBasicMaterial({color:0xffd4e2,side:T.DoubleSide}),petalCount)
 petals.name='spring-petals';petals.frustumCulled=false;root.add(petals)
 const o=new T.Object3D()

 const butterflies=[]
 for(let j=0;j<6;j++){
  const bf=new T.Group()
  const bMat=new T.MeshBasicMaterial({color:[0xffd44e,0xff9cc2,0x8fd4ff][j%3],side:T.DoubleSide})
  const wl=new T.Mesh(new T.CircleGeometry(.065,7),bMat);wl.position.x=-.055;bf.add(wl)
  const wr=new T.Mesh(new T.CircleGeometry(.065,7),bMat);wr.position.x=.055;bf.add(wr)
  root.add(bf)
  butterflies.push({bf,wl,wr,cx:(j-2.5)*1.8,cz:j%2?3.2:-3.2,phase:j*1.1})
 }

 return t=>{
  clock.value=t
  // 锦鲤沿清澈水面下悠游并摆尾
  for(const k of koiList){
   const a=t*k.speed*k.side+k.phase
   const x=k.side*.65+sin(a)*k.rad*.92,z=cos(a)*k.rad*1.18
   const nx=k.side*.65+sin(a+.06*k.side)*k.rad*.92,nz=cos(a+.06*k.side)*k.rad*1.18
   k.fish.position.set(x,k.y,z)
   k.fish.rotation.y=-atan2(nz-z,nx-x)
   const wag=sin(t*7.5+k.phase*3)
   k.mid.position.z=wag*.015
   k.tail.position.z=wag*.038
   k.tail.rotation.y=wag*.45
  }
  // 樱花花瓣随风旋落
  for(let j=0;j<petalCount;j++){
   const [x,y0,z,ph]=petalSeeds[j]
   const y=((y0-t*.68)%5.8+5.8)%5.8+.15
   o.position.set(x+.55*sin(t*.9+ph),y,z+.48*cos(t*.7+ph))
   o.rotation.set(t*1.6+ph,t*1.1+j,ph)
   o.scale.setScalar(.85+.35*sin(j))
   o.updateMatrix();petals.setMatrixAt(j,o.matrix)
  }
  petals.instanceMatrix.needsUpdate=true
  // 彩蝶绕花廊与花丛飞舞
  for(const b of butterflies){
   const a=t*1.5+b.phase
   b.bf.position.set(b.cx+.52*sin(a),1.15+.22*sin(a*2.2),b.cz+.44*cos(a))
   b.bf.rotation.y=a
   const fl=.85*sin(t*18+b.phase)
   b.wl.rotation.y=fl;b.wr.rotation.y=-fl
  }
 }
}
