import * as T from 'three'
import {distance,radius as pathRadius,slope} from './route.js'

const {sin,cos,atan2,hypot,abs,max,min,PI,exp}=Math,TAU=PI*2
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z)
const smooth=T.MathUtils.smoothstep
const lerp=T.MathUtils.lerp
const clamp=T.MathUtils.clamp

// 云龙湖统一水平湖面：低于全环湖路最低点 slope minY (-0.011)，保证驳岸高差真实可信
export const LAKE_LEVEL=-0.22
// 湖心岛中心（水族馆坐落其上）
const ISLAND_CENTER=[-0.38,-0.52]
// 云龙山峰顶（放鹤亭坐落其上）
const SUMMIT_POS=[-5.18,-5.18]

// 苏宁广场五塔（东北角，标志性收分椭圆玻璃塔楼）
const SUNING_TOWERS=[
 {x:1.72,z:-5.92,h:2.82,rx:.44,rz:.37,rot:-.08,slant:.06},
 {x:2.92,z:-5.78,h:4.85,rx:.58,rz:.47,rot:-.12,slant:.16},
 {x:4.16,z:-5.92,h:3.42,rx:.46,rz:.38,rot:-.15,slant:.09},
 {x:5.12,z:-4.96,h:2.35,rx:.41,rz:.35,rot:-.24,slant:.05},
 {x:3.96,z:-4.90,h:1.96,rx:.40,rz:.33,rot:-.18,slant:.04}
]

// 城市背景楼群（后排天际线层次，避开道路走廊）
const SKYLINE_BUILDINGS=[
 {x:-1.55,z:-6.18,w:.68,d:.48,h:1.45},
 {x:-0.65,z:-6.22,w:.58,d:.44,h:1.78},
 {x:0.22,z:-6.15,w:.66,d:.46,h:1.58},
 {x:0.98,z:-6.08,w:.54,d:.44,h:2.05},
 {x:5.58,z:-5.78,w:.62,d:.52,h:1.62},
 {x:5.95,z:-4.12,w:.58,d:.54,h:1.38},
 {x:6.02,z:-2.95,w:.52,d:.48,h:1.12}
]

// 回龙窝传统青砖院落（东南前角，含阶梯马头墙与四面窗细节）
const COURTYARDS=[
 {x:5.18,z:2.42,w:.88,d:.74,h:.78,rot:-.15,gable:true},
 {x:6.05,z:2.68,w:.76,d:.70,h:.92,rot:-.20,gable:false},
 {x:5.12,z:3.52,w:.84,d:.76,h:.86,rot:.08,gable:true},
 {x:6.08,z:3.72,w:.78,d:.72,h:.76,rot:.04,gable:true},
 {x:5.08,z:4.58,w:.82,d:.72,h:.82,rot:.12,gable:false},
 {x:6.02,z:4.78,w:.80,d:.74,h:.94,rot:.06,gable:true}
]

// 牌坊位置（回龙窝东南角主入口）
const GATE_POS=[5.48,5.96]

function fbm(x,z){
 return sin(x*.9+.4*sin(z*1.1))*.5+cos(z*1.25-.35*x)*.32+sin(x*2.4+z*1.9)*.18
}

// 统一徐州地形与顶点色真值函数
export function xuzhouTerrain(x,z){
 const a=atan2(x,z),r=hypot(x,z),pr=pathRadius(a),d=abs(r-pr),s=slope(x,z)
 const n=fbm(x,z)

 // 1. 云龙山（西北角多层次石灰岩山脊，平滑隆起至 ~2.42）
 const mx=(x-SUMMIT_POS[0])/2.15,mz=(z-SUMMIT_POS[1])/2.25
 const ridgeMain=2.22*exp(-(mx*mx+mz*mz)*1.05)
 const ridgeSub=1.08*exp(-(((x+3.15)/1.75)**2+((z+5.55)/1.25)**2))
 const ridgeWest=0.92*exp(-(((x+5.85)/1.25)**2+((z+2.95)/1.75)**2))
 const hillMask=smooth(r-pr,.62,1.55)*smooth(-x,-0.4,2.8)*smooth(-z,-0.2,2.8)
 const mountainAdd=max(ridgeMain,ridgeSub,ridgeWest)*hillMask*(.94+.12*n)

 // 2. 云龙湖盆地（路圈内部，下切至 ~-0.78）
 const innerMask=1-smooth(r-pr,-1.18,-.72)
 const lakeDist=max(0,pr-.72-r)
 const lakeFloor=lerp(-0.44,-0.84,smooth(lakeDist,0,1.05))+.04*sin(x*1.6+z*1.2)+.03*cos(z*2.1-x*1.4)

 // 3. 湖心岛（水族馆坐落）
 const id=hypot((x-ISLAND_CENTER[0])/1.44,(z-ISLAND_CENTER[1])/0.74)
 const islandMask=1-smooth(id,.72,1.08)
 const islandTop=0.22+.05*fbm(x*2.4,z*2.4)

 // 4. 外侧城市台基（东北苏宁、东南回龙窝平缓地台）
 const outerMask=smooth(r-pr,.68,1.35)
 const cityPad=(.38+.04*n)*outerMask*(1-smooth(-x,1.5,3.5)*smooth(-z,1.2,3.2))
 const outerBase=s+outerMask*(.28+.08*n)

 // 合成高程
 let y=lerp(s,outerBase,outerMask)
 y=max(y,cityPad)
 y+=mountainAdd
 // 内湖下挖 + 湖心岛隆起
 y=lerp(y,lakeFloor,innerMask)
 y=lerp(y,max(y,islandTop),islandMask*innerMask)

 // 严格锁定环湖车道高度，确保双轮精准接地
 const roadLock=1-smooth(d,.58,.82)
 y=lerp(y,s,roadLock)

 // 计算夜景自然地貌与城市地台色彩
 const c=new T.Color()
 const depth=LAKE_LEVEL-y
 const roadMask=1-smooth(d,.52,.84)
 if(depth>0){
  // 湖底：近岸青灰石沙 -> 深蓝黑水底
  c.set(0x28485a).lerp(new T.Color(0x0c1e33),smooth(depth,0,.45))
 }else{
  const parkDark=new T.Color(0x254238)
  const autumnMoss=new T.Color(0x3a4d34)
  const cliffRock=new T.Color(0x4b4e52)
  const plazaStone=new T.Color(0x444b58)
  c.copy(parkDark).lerp(autumnMoss,smooth(n,-.3,.4))
  // 山坡高处与陡坡偏青灰岩
  c.lerp(cliffRock,smooth(y,1.05,2.25)*.62)
  // 苏宁与回龙窝片区为深青石广场地面
  const eastCity=smooth(x,1.0,2.8)*outerMask
  const nePlaza=smooth(x,0.8,2.2)*smooth(-z,4.1,5.2)
  const seLane=smooth(x,3.8,4.9)*smooth(z,1.5,2.6)
  c.lerp(plazaStone,max(nePlaza,seLane,eastCity*.35)*.85)
  // 环湖岸石与路缘过渡
  c.lerp(new T.Color(0x5d6266),roadMask*.82)
  // 湖心岛青草岸
  c.lerp(new T.Color(0x335a44),islandMask*.8)
 }
 c.multiplyScalar(.88+.16*n+.04*sin(x*3.4+z*2.7))
 return {y,color:c,depth}
}

// 同步重构徐州地块侧壁（严格贴合西北云龙山崖顶与四周地台，提亮岩层层次）
export function buildXuzhouCliff(originalCliff,edgeFn){
 const geo=originalCliff.clone()
 const pos=geo.attributes.position
 const rgb=geo.attributes.color
 const c=new T.Color()
 const strata=[0x666d74,0x5a626a,0x4e5560,0x424854,0x383e4a,0x303642,0x292f3b,0x242a36]
 for(let side=0;side<4;side++)for(let i=0;i<=240;i++){
  const u=i/240*14-7
  let x=[u,7,-u,-7][side],z=[-7,u,7,-u][side]
  ;[x,z]=edgeFn(x,z)
  const topY=xuzhouTerrain(x,z).y
  const baseIdx=(side*241+i)*8
  let prevY=topY
  for(let j=0;j<8;j++){
   const rib=j===0?0:(.010*sin(x*4.2+z*3.7+j*1.5)+.006*cos(x*8.5-z*6.8))
   const k=j===0?1:1-.003*j-.012*sin(x*2.0+z*1.7)*j/7+rib-(j===7?.015:0)
   const target=j===0?topY:lerp(topY,-1.65,j/7)+.038*sin(x*2.9-z*2.1+j*.5)*(j<7?1:0)
   const y=j===0?topY:min(prevY-.02,target)
   prevY=y
   pos.setXYZ(baseIdx+j,x*k,y,z*k)
   c.set(strata[j])
   const band=.88+.16*sin(x*1.7+z*2.1+j*1.3)
   c.multiplyScalar(band)
   rgb.setXYZ(baseIdx+j,c.r,c.g,c.b)
  }
 }
 pos.needsUpdate=true;rgb.needsUpdate=true
 geo.computeVertexNormals()
 return geo
}

// 供自动化测试校验环湖路与所有建筑实体零穿插
export function xuzhouObstacles(){
 const obs=[]
 for(const tw of SUNING_TOWERS)obs.push({kind:'suning',x:tw.x,z:tw.z,r:max(tw.rx,tw.rz)+.08})
 for(const bd of SKYLINE_BUILDINGS)obs.push({kind:'skyline',x:bd.x,z:bd.z,r:max(bd.w,bd.d)*.5})
 for(const ct of COURTYARDS)obs.push({kind:'courtyard',x:ct.x,z:ct.z,r:max(ct.w,ct.d)*.5})
 obs.push({kind:'gate',x:GATE_POS[0],z:GATE_POS[1],r:.82})
 obs.push({kind:'pavilion',x:SUMMIT_POS[0],z:SUMMIT_POS[1],r:.95})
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
 // 非周期哈希，彻底消除 r*c 带来的摩尔/斑马纹
 const hash=(r,c)=>{const v=sin(r*12.9898+c*78.233)*43758.5453;return v-Math.floor(v)}
 // 苏宁玻璃幕墙（512×512 高清深蓝幕墙 + 银灰避难层 + 自然随机暖/冷亮灯窗）
 const facadeMap=makeTex(512,512,(ctx,w,h)=>{
  ctx.fillStyle='#1c3554';ctx.fillRect(0,0,w,h)
  const cols=16,rows=28,cw=w/cols,rh=h/rows
  for(let r=0;r<rows;r++){
   if(r%9===0){
    ctx.fillStyle='#7e94a8';ctx.fillRect(0,r*rh,w,rh*.52)
    continue
   }
   for(let c=0;c<cols;c++){
    const hval=hash(r,c)
    if(hval<0.26)ctx.fillStyle='#ffd78a'
    else if(hval<0.44)ctx.fillStyle='#99d4ff'
    else if(hval<0.58)ctx.fillStyle='#3d6f98'
    else ctx.fillStyle='#182d46'
    ctx.fillRect(c*cw+2,r*rh+2,cw-4,rh-4)
   }
  }
 },[1,1],true)
 const facadeEmit=makeTex(512,512,(ctx,w,h)=>{
  ctx.fillStyle='#000';ctx.fillRect(0,0,w,h)
  const cols=16,rows=28,cw=w/cols,rh=h/rows
  for(let r=0;r<rows;r++){
   if(r%9===0)continue
   for(let c=0;c<cols;c++){
    const hval=hash(r,c)
    if(hval<0.26)ctx.fillStyle='#ffbf5a'
    else if(hval<0.42)ctx.fillStyle='#68b4ff'
    else continue
    ctx.fillRect(c*cw+2,r*rh+2,cw-4,rh-4)
   }
  }
 },[1,1],true)
 // 回龙窝青砖纹理（提亮至夜景清晰可辨的暖青灰砖色）
 const brickMap=makeTex(256,256,(ctx,w,h)=>{
  ctx.fillStyle='#a8aeb4';ctx.fillRect(0,0,w,h)
  const rows=12,rh=h/rows
  for(let r=0;r<rows;r++){
   let x=(r%2)*-16
   while(x<w){
    const bw=32
    const v=142+((r*19+Math.abs(x)*7)%30)
    ctx.fillStyle=`rgb(${v-2},${v+2},${v+8})`
    ctx.fillRect(x+1.5,r*rh+1.5,bw-3,rh-3)
    x+=bw
   }
  }
 },[2,1.5],true)
 // 黛瓦屋面纹理（清晰青灰瓦垄高光与阴影对比）
 const roofMap=makeTex(256,256,(ctx,w,h)=>{
  ctx.fillStyle='#3b485c';ctx.fillRect(0,0,w,h)
  const cols=18,cw=w/cols
  for(let c=0;c<cols;c++){
   const g=ctx.createLinearGradient(c*cw,0,(c+1)*cw,0)
   g.addColorStop(0,'#263040')
   g.addColorStop(.48,'#687c96')
   g.addColorStop(1,'#263040')
   ctx.fillStyle=g;ctx.fillRect(c*cw,0,cw,h)
  }
  const rows=12,rh=h/rows
  for(let r=0;r<rows;r++){
   ctx.fillStyle='rgba(20,26,36,0.35)';ctx.fillRect(0,r*rh,w,2)
  }
 },[2,1.5],true)
 // 环湖石缘沥青路
 const roadMap=makeTex(256,256,(ctx,w,h)=>{
  ctx.fillStyle='#3c434f';ctx.fillRect(0,0,w,h)
  for(let i=0;i<700;i++){
   const x=(i*73)%w,y=(i*137)%h
   ctx.fillStyle=i%2?'rgba(255,255,255,0.035)':'rgba(0,0,0,0.08)'
   ctx.fillRect(x,y,4,3)
  }
  // 两侧浅色石路缘与暖色自行车道虚线
  ctx.fillStyle='#a8aab0';ctx.fillRect(0,0,w,16);ctx.fillRect(0,h-16,w,16)
  ctx.fillStyle='#e5c176';for(let x=0;x<w;x+=36)ctx.fillRect(x,h*.5-2,18,4)
 },[20,1],true)
 // 高清回龙窝牌匾
 const plaqueTex=makeTex(512,160,(ctx,w,h)=>{
  ctx.fillStyle='#1f191d';ctx.fillRect(0,0,w,h)
  ctx.strokeStyle='#f5c36b';ctx.lineWidth=8;ctx.strokeRect(8,8,w-16,h-16)
  ctx.strokeStyle='#9b6b28';ctx.lineWidth=2;ctx.strokeRect(18,18,w-36,h-36)
  ctx.fillStyle='#ffe192'
  ctx.font='bold 104px "Microsoft YaHei","STKaiti",serif'
  ctx.textAlign='center';ctx.textBaseline='middle'
  ctx.fillText('回龙窝',w/2,h/2+4)
 },[1,1],true)
 return {facadeMap,facadeEmit,brickMap,roofMap,roadMap,plaqueTex}
}

// 批量 InstancedMesh 构建器（严格显式 sx,sy,sz，杜绝漏传参数变形）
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
   m.name='xuzhou-'+key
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

export function xuzhou(root,_baseHeight,rnd,edgeFn){
 const tex=buildTextures()
 const B=makeBatcher(root)

 // 基础共享几何体
 const gBox=new T.BoxGeometry(1,1,1)
 const gCyl=new T.CylinderGeometry(1,1,1,24)
 const gCyl8=new T.CylinderGeometry(1,1,1,8)
 const gCone8=new T.ConeGeometry(1,1,8)
 const gLeaf=new T.IcosahedronGeometry(1,0)
 const gSphere=new T.SphereGeometry(1,16,12)

 // 夜景区分材质
 const mGlass=new T.MeshStandardMaterial({
  map:tex.facadeMap,emissive:0xffffff,emissiveMap:tex.facadeEmit,emissiveIntensity:.85,
  roughness:.24,metalness:.62
 })
 const mBrick=new T.MeshStandardMaterial({map:tex.brickMap,roughness:.88,metalness:.02})
 const mRoof=new T.MeshStandardMaterial({map:tex.roofMap,roughness:.76,metalness:.08})
 const mStone=new T.MeshStandardMaterial({roughness:.88,metalness:.04})
 const mWood=new T.MeshStandardMaterial({roughness:.82,metalness:.02})
 const mSteel=new T.MeshStandardMaterial({roughness:.36,metalness:.75})
 const mLeaf=new T.MeshStandardMaterial({roughness:.86,metalness:0,flatShading:true})
 const mLit=new T.MeshBasicMaterial()

 const box=(k,col,x,y,z,sx,sy,sz,rot=0)=>B.add(k,gBox,k==='glass'?mGlass:k==='brick'?mBrick:k==='roof'?mRoof:k==='stone'?mStone:k==='wood'?mWood:k==='steel'?mSteel:mLit,col,x,y,z,sx,sy,sz,rot,k!=='lit')
 const cyl=(k,col,x,y,z,rx,h,rz=rx,rot=0)=>B.add(k+'-c',k==='stone'?gCyl8:gCyl,k==='glass'?mGlass:k==='stone'?mStone:k==='wood'?mWood:k==='steel'?mSteel:mLit,col,x,y,z,rx,h,rz,rot,k!=='lit')
 const leaf=(col,x,y,z,sx,sy,sz,rot=0)=>B.add('leaf',gLeaf,mLeaf,col,x,y,z,sx,sy,sz,rot,true)
 const rod=(k,col,a,b,r)=>B.rod(k+'-c',gCyl,k==='steel'?mSteel:mWood,col,a,b,r,true)

 // ------------------------------------------------------------------
 // 1. 云龙湖统一水平夜景水面（clipping + 深度渐变 + 城市灯光倒影波光）
 // ------------------------------------------------------------------
 const clock={value:0}
 const lakeGeo=new T.PlaneGeometry(9.6,9.6,96,96).rotateX(-PI/2)
 const lp=lakeGeo.attributes.position
 const lDepth=new Float32Array(lp.count)
 for(let i=0;i<lp.count;i++){
  const x=lp.getX(i),z=lp.getZ(i)
  lDepth[i]=LAKE_LEVEL-xuzhouTerrain(x,z).y
  lp.setY(i,LAKE_LEVEL)
 }
 const oldIdx=lakeGeo.index.array,kept=[]
 for(let i=0;i<oldIdx.length;i+=3){
  const a=oldIdx[i],b=oldIdx[i+1],c=oldIdx[i+2]
  if(lDepth[a]>-0.08||lDepth[b]>-0.08||lDepth[c]>-0.08)kept.push(a,b,c)
 }
 lakeGeo.setIndex(kept)
 lakeGeo.setAttribute('aDepth',new T.BufferAttribute(lDepth,1))
 lakeGeo.computeVertexNormals()

 const lakeMat=new T.ShaderMaterial({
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
   p.y+=sin(p.x*3.2+clock*1.4)*0.008*smoothstep(0.,0.22,aDepth);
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
   float r1=sin(p.x*8.5+p.y*5.2+clock*1.8);
   float r2=cos(p.x*6.1-p.y*9.3-clock*1.4);
   float wave=(r1+r2*.75)*.5;
   // 蓝调夜景湖色：近岸青蓝 -> 湖心深靛
   vec3 col=mix(vec3(.08,.34,.48),vec3(.022,.095,.22),smoothstep(.04,.46,d));
   // 倒映东北苏宁五塔的细腻破碎横向波纹金蓝光影
   float rippleBand=sin(p.y*28.+clock*1.9+r1*1.4)*.5+.5;
   float fineWave=pow(max(0.,sin(p.y*42.-r2*1.8-clock*2.2)),3.0);
   float towerGlow=exp(-pow((p.x-1.15)/.78,2.0))*smoothstep(-2.3,.85,-p.y);
   col+=vec3(.92,.64,.26)*towerGlow*rippleBand*(.16+.34*fineWave);
   col+=vec3(.42,.74,.96)*towerGlow*(1.-rippleBand)*.12;
   // 湖心水族馆冰蓝柔光倒影
   float aqDist=length((p-vec2(-0.38,-0.52))/vec2(1.45,.88));
   float aqGlow=exp(-pow(max(0.,aqDist-.72)/.42,2.0));
   col+=vec3(.28,.64,.90)*aqGlow*(.14+.16*rippleBand);
   // 柔和岸边反光高光
   col+=vec3(.32,.54,.76)*smoothstep(.68,.98,wave)*.12;
   float edgeFoam=exp(-pow((d-.022)/.022,2.0));
   col=mix(col,vec3(.58,.76,.90),edgeFoam*.32);
   float alpha=mix(.72,.96,smoothstep(0.01,.28,d));
   alpha*=smoothstep(-0.015,.02,vDepth);
   if(alpha<.02)discard;
   gl_FragColor=vec4(col,alpha);
  }`
 })
 const lakeMesh=new T.Mesh(lakeGeo,lakeMat)
 lakeMesh.name='xuzhou-lake'
 lakeMesh.renderOrder=2
 root.add(lakeMesh)

 // ------------------------------------------------------------------
 // 2. 环湖路、连续石砌驳岸与亲水木栈道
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
  map:tex.roadMap,color:tex.roadMap?0xffffff:0x424a58,roughness:.84,metalness:.05,
  polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2
 })
 const roadMesh=new T.Mesh(roadGeo,roadMat)
 roadMesh.name='xuzhou-road';roadMesh.receiveShadow=true;root.add(roadMesh)

 const curvePt=a=>{const r=pathRadius(a);return [r*sin(a),r*cos(a)]}
 const curveYaw=a=>{const [x0,z0]=curvePt(a-.015),[x1,z1]=curvePt(a+.015);return atan2(x1-x0,z1-z0)}
 // 连续石砌驳岸 + 亲水木栈道 + 滨湖低矮暖光柱灯
 const quaySegs=84
 for(let i=0;i<quaySegs;i++){
  const a=(i+.5)/quaySegs*TAU,pr=pathRadius(a),yaw=curveYaw(a)+PI/2
  const segLen=pr*(TAU/quaySegs)*1.28
  const ir=pr-.88,ix=ir*sin(a),iz=ir*cos(a),iy=slope(ix,iz)
  const h=max(.38,iy-(LAKE_LEVEL-.55))
  box('stone',i%2?0x5e656f:0x666d78,ix,iy-h*.5+.01,iz,segLen,h,.26,yaw)
  box('wood',0x8d6342,ix,iy+.03,iz,segLen+.02,.045,.34,yaw)
  if(i%6===0){
   const lx=(pr-.90)*sin(a),lz=(pr-.90)*cos(a),ly=slope(lx,lz)
   cyl('steel',0x1e2c3a,lx,ly+.28,lz,.024,.50)
   box('lit',0xffcd72,lx,ly+.56,lz,.065,.09,.065,yaw)
   cyl('steel',0x1e2c3a,lx,ly+.62,lz,.055,.03)
  }
  // 环湖外侧暖光装饰矮灯（南侧与东侧）
  if(i%5===0&&iz>-2.6){
   const lx=(pr+.96)*sin(a),lz=(pr+.96)*cos(a),ly=slope(lx,lz)
   cyl('steel',0x1f2d3c,lx,ly+.26,lz,.022,.46)
   box('lit',0xffc264,lx,ly+.52,lz,.06,.085,.06,yaw)
  }
 }

 // ------------------------------------------------------------------
 // 3. 苏宁广场五塔 + 商业发光裙楼 + 背景天际线
 // ------------------------------------------------------------------
 // 商业发光裙楼与下沉广场台基
 box('stone',0x465264,3.55,0.45,-5.52,4.45,.82,1.65,-.12)
 box('glass',0xffffff,3.55,0.92,-5.42,4.05,.52,1.25,-.12)
 box('steel',0x253549,3.55,1.20,-5.42,4.10,.05,1.30,-.12)
 box('lit',0xffca74,3.55,1.21,-4.80,3.95,.05,.04,-.12)

 for(const tw of SUNING_TOWERS){
  const ty=xuzhouTerrain(tw.x,tw.z).y-.12
  // 深埋基座
  cyl('stone',0x4c5a6d,tw.x,ty-.25,tw.z,tw.rx*1.06,.75,tw.rz*1.06,tw.rot)
  // 标志性收分椭圆玻璃主塔（三段微收形成挺拔剪影，纯白实例色避免贴图变暗）
  const segs=3
  for(let k=0;k<segs;k++){
   const f=k/segs,sh=tw.h/segs,sc=lerp(1,.86,f)
   cyl('glass',0xffffff,tw.x,ty+sh*(k+.5),tw.z,tw.rx*sc,sh+.02,tw.rz*sc,tw.rot)
   // 避难层亮银腰线
   cyl('steel',0xb6c8d6,tw.x,ty+sh*(k+1),tw.z,tw.rx*sc*1.03,.04,tw.rz*sc*1.03,tw.rot)
  }
  // 垂直暖金轮廓灯带（主塔更鲜明）
  for(let j=0;j<4;j++){
   const ang=tw.rot+j*PI/2
   const vx=tw.x+sin(ang)*tw.rx*.94,vz=tw.z+cos(ang)*tw.rz*.94
   box('lit',j%2?0xffbe5b:0x8fd2ff,vx,ty+tw.h*.5,vz,.028,tw.h*.94,.028,ang)
  }
  // 发光冠顶光环与斜切塔冠
  for(let j=0;j<3;j++){
   cyl('lit',j===2?0xfff1c4:0xffb054,tw.x,ty+tw.h-.14+j*.07,tw.z,tw.rx*.89,.036,tw.rz*.89,tw.rot)
  }
  cyl('steel',0x223348,tw.x,ty+tw.h+.08,tw.z,tw.rx*.76,tw.slant+.12,tw.rz*.76,tw.rot)
  // 主塔顶针避雷尖顶
  if(tw.h>4.2){
   rod('steel',0xc8d8e6,[tw.x,ty+tw.h+.22,tw.z],[tw.x,ty+tw.h+.72,tw.z],.022)
   B.add('lit',gSphere,mLit,0xffd782,tw.x,ty+tw.h+.73,tw.z,.045,.045,.045,0,false)
  }
 }
 // 背景城市天际线楼群（顶部盖深钢板，避免屋顶出现发光黄块）
 for(const bd of SKYLINE_BUILDINGS){
  const ty=xuzhouTerrain(bd.x,bd.z).y-.15
  box('stone',0x36465c,bd.x,ty-.2,bd.z,bd.w*1.04,.55,bd.d*1.04,0)
  box('glass',0xffffff,bd.x,ty+bd.h*.5,bd.z,bd.w,bd.h,bd.d,0)
  box('steel',0x243448,bd.x,ty+bd.h+.04,bd.z,bd.w*1.02,.08,bd.d*1.02,0)
  box('lit',0xffca72,bd.x,ty+bd.h+.09,bd.z,bd.w*.86,.028,bd.d*.86,0)
 }

 // ------------------------------------------------------------------
 // 4. 云龙山放鹤亭、山道石阶与桁架观光索道
 // ------------------------------------------------------------------
 const [px,pz]=SUMMIT_POS,py=xuzhouTerrain(px,pz).y
 // 汉白玉石台基 + 护栏柱
 cyl('stone',0x8d8882,px,py-.22,pz,.92,.58,.92,PI/8)
 cyl('stone',0xcbc5ba,px,py+.08,pz,.88,.12,.88,PI/8)
 for(let j=0;j<8;j++){
  const ang=j*PI/4+PI/8
  box('stone',0xdcd6cb,px+sin(ang)*.79,py+.22,pz+cos(ang)*.79,.08,.22,.08,ang)
 }
 // 八角重檐飞檐放鹤亭
 for(let layer=0;layer<2;layer++){
  const ly=py+.14+layer*.56,rr=.86-layer*.20
  for(let j=0;j<8;j++){
   const ang=j*PI/4
   box('wood',0xb83522,px+sin(ang)*rr*.56,ly+.26,pz+cos(ang)*rr*.56,.065,.54,.065,ang)
   // 檐下暖金轮廓灯带
   for(let k=0;k<3;k++){
    const ba=ang+(k-1)*.22
    box('lit',0xffbc58,px+sin(ba)*rr*.92,ly+.52+.05*cos(8*ba),pz+cos(ba)*rr*.92,.14,.032,.045,ba)
   }
  }
  // 挑出深黛攒尖瓦顶（独立批次键 roof-cone，避免覆盖 box('roof') 矩形坡顶）
  B.add('roof-cone',gCone8,mRoof,0xffffff,px,ly+.68,pz,rr*1.08,.44,rr*1.08,PI/8,true)
  // 檐下小红灯笼
  if(layer===0){
   for(let j=0;j<4;j++){
    const la=j*PI/2+PI/4
    box('lit',0xff542c,px+sin(la)*rr*.82,ly+.40,pz+cos(la)*rr*.82,.075,.11,.075,la)
   }
  }
  cyl('lit',0xff9f38,px,ly+.26,pz,.24,.32,.24,0)
 }
 // 铜质宝顶
 cyl('lit',0xf5c868,px,py+1.66,pz,.07,.16,.07,0)
 rod('steel',0xd2a44e,[px,py+1.72,pz],[px,py+1.94,pz],.02)

 // 蜿蜒山道石阶与暖光步阶灯
 for(let j=0;j<30;j++){
  const f=j/29,sx=-5.28+.48*sin(f*5.2),sz=-4.55+3.35*f,sy=xuzhouTerrain(sx,sz).y
  box('stone',j%2?0xb8b2a6:0xa7a195,sx,sy+.04,sz,.48,.10,.16,0)
  if(j%4===0)box('lit',0xffdf99,sx+.26,sy+.14,sz,.045,.10,.045,0)
 }

 // 升级观光索道：下站亭 + 钢桁架塔架 + 双线缆绳 + 8 辆双色缆车
 const cable=(a,side)=>V(px+.62+4.35*a,py+.52-2.08*a-.34*sin(PI*a),-5.02+side*.20)
 for(const side of [-1,1]){
  for(let j=0;j<28;j++)rod('steel',0x25364a,cable(j/28,side).toArray(),cable((j+1)/28,side).toArray(),.018)
 }
 for(const f of [0,.5,1]){
  const pt=cable(f,0),gy=xuzhouTerrain(pt.x,pt.z).y-.12
  for(const side of [-1,1]){
   rod('steel',0x364a60,[pt.x+side*.18,gy,pt.z+side*.14],[pt.x,pt.y,pt.z+side*.08],.042)
  }
  box('steel',0x2c3f52,pt.x,pt.y,pt.z,.10,.075,.58,0)
 }
 // 索道下站小木亭
 const stPt=cable(1,0),stY=xuzhouTerrain(stPt.x,stPt.z).y
 box('wood',0x6c432b,stPt.x,stY+.26,stPt.z,.58,.48,.68,0)
 box('roof',0x242e3c,stPt.x,stY+.56,stPt.z,.76,.08,.86,0)
 box('lit',0xffc970,stPt.x,stY+.51,stPt.z+.42,.74,.032,.03,0)
 const seats=[]
 for(let j=0;j<8;j++){
  const seat=new T.Group()
  const hanger=new T.Mesh(new T.BoxGeometry(.022,.28,.022),mSteel);hanger.position.y=-.14;seat.add(hanger)
  const cab=new T.Mesh(new T.BoxGeometry(.17,.14,.22),new T.MeshStandardMaterial({color:j%2?0xe84824:0xf2ae28,roughness:.5}))
  cab.position.y=-.29;seat.add(cab)
  const canopy=new T.Mesh(new T.BoxGeometry(.22,.034,.26),new T.MeshStandardMaterial({color:0xf8ecd2,roughness:.8}))
  canopy.position.y=-.18;seat.add(canopy)
  root.add(seat);seats.push(seat)
 }

 // ------------------------------------------------------------------
 // 5. 云龙湖湖心岛、流线肋拱水族馆、曲桥与双层画舫游船
 // ------------------------------------------------------------------
 const [ix0,iz0]=ISLAND_CENTER
 // 环岛石砌驳岸
 for(let j=0;j<32;j++){
  const a=j*TAU/32,bx=ix0+1.42*cos(a),bz=iz0+.72*sin(a)
  box('stone',0x7c828a,bx,LAKE_LEVEL-.10,bz,.28,.54,.16,-a)
 }
 // 流线型水族馆：弧形白色壳顶 + 发光通透玻璃幕墙 + 白色肋拱
 const aqBaseY=0.22
 cyl('stone',0x3d556c,ix0,aqBaseY+.08,iz0,1.22,.16,.50,0)
 B.add('aqGlass',gCyl,mLit,0x9edcff,ix0,aqBaseY+.24,iz0,1.12,.18,.44,0,false)
 // 分层弧形白色壳顶
 for(let j=0;j<3;j++){
  B.add('aqShell',gSphere,new T.MeshStandardMaterial({color:0xf0f6fa,roughness:.38,metalness:.1}),0xf2f7fb,
   ix0-.04+j*.05,aqBaseY+.32+j*.08,iz0,1.24-j*.14,.16+j*.09,.48-j*.06,0,true)
 }
 // 标志性白色流线尾鳍拱肋
 for(let j=0;j<7;j++){
  const f=j/6,rx=ix0-.42-f*.24,ry=aqBaseY+.68+f*.46
  B.add('aqFin',gSphere,mStone,0xf6fbff,rx,ry,iz0,.28*(1-f*.55),.075,.075,0,true)
 }
 // 西岸亲水木曲桥
 for(let j=0;j<20;j++){
  const f=j/19,bx=lerp(-1.58,-2.88,f),bz=lerp(-.48,-.36+.14*sin(f*PI),f)
  box('wood',j%2?0x9e714c:0x8e6341,bx,LAKE_LEVEL+.26,bz,.08,.055,.26,0)
  if(j%4===0){
   box('stone',0x58626e,bx,LAKE_LEVEL-.05,bz,.06,.60,.16,0)
   box('lit',0xffcd74,bx,LAKE_LEVEL+.40,bz+.12,.04,.06,.04,0)
  }
 }

 // 双层精修中式画舫游船（纯时间函数巡游）
 const boat=new T.Group();boat.name='xuzhou-boat'
 function bPart(col,x,y,z,w,h,d,emit=false){
  const m=new T.Mesh(new T.BoxGeometry(w,h,d),emit?new T.MeshBasicMaterial({color:col}):new T.MeshStandardMaterial({color:col,roughness:.7}))
  m.position.set(x,y,z);boat.add(m);return m
 }
 bPart(0x7d351e,0,0,0,.82,.11,.30)
 bPart(0x9a4424,-.42,.06,0,.16,.07,.24).rotation.z=-.35
 bPart(0x9a4424,.42,.06,0,.16,.07,.24).rotation.z=.35
 bPart(0xffbc58,0,.15,0,.52,.17,.25,true)
 for(const x of [-.24,-.08,.08,.24])bPart(0x6c2818,x,.15,0,.03,.19,.27)
 bPart(0x223042,0,.27,0,.66,.065,.38)
 bPart(0xfad072,0,.35,0,.36,.10,.20,true)
 bPart(0x1f2b3c,0,.43,0,.48,.055,.28)
 root.add(boat)

 // ------------------------------------------------------------------
 // 6. 回龙窝历史文化街区（亮青砖粉墙马头墙 + 精比例三间四柱牌坊）
 // ------------------------------------------------------------------
 for(const ct of COURTYARDS){
  const ty=xuzhouTerrain(ct.x,ct.z).y,yaw=ct.rot
  const sn=sin(yaw),cs=cos(yaw)
  const local=(u,v,n)=>[ct.x+u*cs+n*sn,ty+v,ct.z-u*sn+n*cs]
  // 深埋基座 + 明亮青砖主体（纯白实例色避免贴图二次变暗）
  box('stone',0x6c727a,...local(0,-.18,0),ct.w*1.04,.46,ct.d*1.04,yaw)
  box('brick',0xffffff,...local(0,ct.h*.5,0),ct.w,ct.h,ct.d,yaw)
  // 阶梯状高明度粉墙马头墙（徽苏民居标志性剪影）
  if(ct.gable){
   for(const sx of [-1,1]){
    for(let l=0;l<3;l++){
     box('stone',0xe6e1d6,...local(sx*ct.w*.5,ct.h+.08+l*.10,0),.058,.11,ct.d*(.94-l*.28),yaw)
     box('roof',0xffffff,...local(sx*ct.w*.5,ct.h+.14+l*.10,0),.09,.034,ct.d*(.98-l*.28),yaw)
    }
   }
  }
  // 双坡黛瓦屋面 + 暖金檐下灯带
  for(const side of [-1,1]){
   const q=new T.Quaternion().setFromAxisAngle(V(0,1,0),yaw).multiply(new T.Quaternion().setFromAxisAngle(V(1,0,0),side*.48))
   box('roof',0xffffff,...local(0,ct.h+.16,side*ct.d*.26),ct.w+.18,.07,ct.d*.64,q)
   box('lit',0xffca68,...local(0,ct.h+.02,side*(ct.d*.5+.04)),ct.w+.14,.036,.036,yaw)
  }
  box('roof',0xd0dce8,...local(0,ct.h+.33,0),ct.w+.2,.06,.07,yaw)
  // 四面暖光木格花窗（正/背/侧均完整发光）
  for(const face of [1,-1]){
   for(const wx of [-.26,0,.26]){
    box('wood',0x6c3e26,...local(wx*ct.w,ct.h*.44,face*(ct.d*.5+.012)),.16,.28,.025,yaw)
    box('lit',0xffc966,...local(wx*ct.w,ct.h*.44,face*(ct.d*.5+.026)),.125,.22,.022,yaw)
   }
  }
  for(const side of [-1,1]){
   box('wood',0x6c3e26,...local(side*(ct.w*.5+.012),ct.h*.44,0),.025,.26,.18,yaw)
   box('lit',0xffc966,...local(side*(ct.w*.5+.026),ct.h*.44,0),.022,.20,.14,yaw)
  }
 }

 // 三间四柱重檐牌坊（精敛比例，金字牌匾清晰无遮挡）
 const [gx,gz]=GATE_POS,gy=xuzhouTerrain(gx,gz).y
 for(const dx of [-.74,-.30,.30,.74]){
  const outer=abs(dx)>.5
  box('stone',0x9a938a,gx+dx,gy+.10,gz,.18,.36,.18,0)
  box('wood',0xa83622,gx+dx,gy+(outer?.68:.84),gz,outer?.09:.11,outer?1.24:1.58,outer?.09:.11,0)
  box('lit',0xff582c,gx+dx,gy+(outer?.88:1.06),gz+.11,.095,.14,.095,0)
 }
 // 额枋 + 高清「回龙窝」牌匾（前移至 gz+0.14 避免被檐口遮挡）
 box('wood',0x7a2b1c,gx,gy+1.26,gz,1.64,.34,.18,0)
 for(const k of [-1,1]){
  const q=new T.Quaternion().setFromAxisAngle(V(1,0,0),k*.50)
  box('roof',0xffffff,gx,gy+1.58,gz+k*.17,1.88,.08,.40,q)
  box('roof',0xffffff,gx-.82,gy+1.22,gz+k*.14,.52,.06,.30,q)
  box('roof',0xffffff,gx+.82,gy+1.22,gz+k*.14,.52,.06,.30,q)
 }
 box('lit',0xffc968,gx,gy+1.45,gz+.33,1.84,.034,.036,0)
 if(tex.plaqueTex){
  const sign=new T.Mesh(new T.PlaneGeometry(1.06,.32),new T.MeshBasicMaterial({map:tex.plaqueTex}))
  sign.position.set(gx,gy+1.26,gz+.15);root.add(sign)
 }

 // ------------------------------------------------------------------
 // 7. 葱郁混合夜景林木（约 750 组多团簇树冠，沿云龙山与环湖公园成片分布）
 // ------------------------------------------------------------------
 for(let j=0;j<760;j++){
  const tx=rnd()*13.0-6.5,tz=rnd()*13.0-6.5
  if(distance(tx,tz)<.98)continue
  const info=xuzhouTerrain(tx,tz)
  if(info.depth>-0.08)continue
  // 避开苏宁、回龙窝广场核心及牌坊
  if(tx>.95&&tz<-4.1)continue
  if(tx>4.35&&tz>1.8)continue
  if(hypot(tx-SUMMIT_POS[0],tz-SUMMIT_POS[1])<1.06)continue
  const h=.24+rnd()*.58
  const pal=[0x225c4a,0x317254,0x468256,0x738a42,0xb86430]
  const col=pal[Math.floor(rnd()*pal.length)]
  leaf(col,tx,info.y+h*.38,tz,h*.48,h*.60,h*.48,rnd()*6)
  if(j%3===0){
   leaf(pal[(Math.floor(rnd()*pal.length)+1)%pal.length],tx+.14*(rnd()-.5),info.y+h*.62,tz+.14*(rnd()-.5),h*.32,h*.36,h*.32,rnd()*6)
  }
 }
 // 湖心岛点缀垂柳
 for(const [wx,wz] of [[-1.18,-.48],[.38,-.52],[.12,-.18]]){
  const wy=xuzhouTerrain(wx,wz).y
  rod('wood',0x4d3a2c,[wx,wy-.04,wz],[wx+.06,wy+.55,wz],.038)
  for(let k=0;k<5;k++)leaf(0x2d6448,wx+.06+sin(k*1.2)*.14,wy+.52+rnd()*.12,wz+cos(k*1.2)*.14,.16,.20,.16,k)
 }

 // 批量刷新所有静态实例
 B.flush()

 // ------------------------------------------------------------------
 // 8. 动态微光萤火粒子（纯函数，暂停定格）
 // ------------------------------------------------------------------
 const n=72,seeds=Array.from({length:n},()=>[rnd()*11.5-5.75,.5+rnd()*4.2,rnd()*11.5-5.75])
 const fireflies=new T.InstancedMesh(new T.IcosahedronGeometry(.024,0),new T.MeshBasicMaterial({color:0xffdf88}),n)
 fireflies.name='xuzhou-fireflies';fireflies.frustumCulled=false;root.add(fireflies)
 const o=new T.Object3D()

 return t=>{
  clock.value=t
  // 画舫游船沿湖心南侧柔缓巡游与摇曳
  boat.position.set(.24+.92*sin(.42*t),LAKE_LEVEL+.045+.015*cos(2*t),1.18+.26*sin(.84*t))
  boat.rotation.set(.025*sin(1.8*t),.26*cos(.42*t),.03*cos(2.1*t))
  // 索道缆车双线往返
  seats.forEach((seat,j)=>{
   const a=(t*.065+j/4)%2
   seat.position.copy(cable(a<1?a:2-a,a<1?1:-1))
  })
  // 微光粒子缓慢浮动
  for(let j=0;j<n;j++){
   const [x,y,z]=seeds[j]
   o.position.set(x+.35*sin(t*.7+j),y+.25*sin(t*1.1+j*1.7),z+.35*cos(t*.6+j))
   o.scale.setScalar(.65+.55*sin(t*2.4+j))
   o.updateMatrix();fireflies.setMatrixAt(j,o.matrix)
  }
  fireflies.instanceMatrix.needsUpdate=true
 }
}
