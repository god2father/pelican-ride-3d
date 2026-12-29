import * as T from 'three'
import {distance,radius as pathRadius,slope} from './route.js'
import {makeBatcher} from './batcher.js'
import {WAVE_A,WAVE_B} from './wave_meshes.js'

const {sin,cos,atan2,hypot,abs,max,min,PI,sqrt,exp,floor,pow}=Math,TAU=PI*2
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z)
const smooth=T.MathUtils.smoothstep
const lerp=T.MathUtils.lerp
const clamp=T.MathUtils.clamp

// 统一海平面：低于全路网最低点 slope minY (-0.011)，保证石拱桥下通航净空充足
export const SEA_LEVEL=-0.34
// 水道口中心角度（rad），位于前右中景，使中央港湾与外海视觉贯通
const CHANNEL_ANGLE=0.96
const CHANNEL_HALF=0.25
// 灯塔岬角中心
const LIGHTHOUSE_POS=[-1.15,-0.65]
// 前景低矮出露礁石群（不遮挡骑手）
const REEF_CLUSTERS=[
 {x:-3.92,z:5.32,r:.72,h:.48},
 {x:-0.88,z:6.05,r:.64,h:.42},
 {x:4.68,z:5.12,r:.82,h:.50},
 {x:5.62,z:2.45,r:.68,h:.44},
 {x:5.78,z:-2.25,r:.74,h:.46},
 {x:1.38,z:-1.92,r:.52,h:.40}
]
// 五渔村与山顶教堂布局（两级台地错层，保留完整四面与背面细节）
const HOUSES=[
 // 一级台地（临路挡土墙上方，y ~ 0.92–1.18，偏后侧不遮挡骑手）
 {type:'C',x:-5.65,z:-1.05,rot:1.25,s:.78,wall:0xe8b267,shutter:0x326258,roof:0xa84b31,awning:0xc63f2e},
 {type:'A',x:-5.52,z:-2.48,rot:.95,s:.72,wall:0xd97352,shutter:0x2d5b5e,roof:0x964028},
 {type:'B',x:-4.45,z:-3.68,rot:.62,s:.74,wall:0xf0d6a2,shutter:0x385e70,roof:0xb15636},
 {type:'C',x:-1.95,z:-5.62,rot:.14,s:.80,wall:0xe69788,shutter:0x2a5656,roof:0x9b442b,awning:0x2b6e7f},
 {type:'A',x:-0.42,z:-5.65,rot:-.04,s:.74,wall:0xecc87c,shutter:0x36645a,roof:0xa64b2f},
 {type:'B',x:1.18,z:-5.82,rot:-.18,s:.78,wall:0xf3e4c8,shutter:0x2e5874,roof:0xb05334},
 {type:'C',x:3.32,z:-5.48,rot:-.48,s:.76,wall:0xd87b56,shutter:0x3a6452,roof:0x983e27,awning:0xd18a35},
 // 二级高台（后排 cliff ridge，y ~ 1.78–2.45）
 {type:'A',x:-5.78,z:-4.12,rot:.78,s:.74,wall:0xf1d4a8,shutter:0x2c5664,roof:0x9e452b},
 {type:'D',x:-4.58,z:-5.48,rot:.48,s:.88,wall:0xf4e8d2,shutter:0x4a5562,roof:0xa84d31},
 {type:'A',x:-3.18,z:-6.02,rot:.28,s:.68,wall:0xde8262,shutter:0x305d54,roof:0x964028},
 {type:'B',x:0.42,z:-6.22,rot:-.1,s:.66,wall:0xe5ad5d,shutter:0x2d5b68,roof:0x9e462d},
 {type:'A',x:2.28,z:-6.16,rot:-.3,s:.68,wall:0xf0d9b5,shutter:0x3b6954,roof:0xb05535}
]
// 树木清单（意大利柏树 + 地中海伞松/橄榄树）
const TREES=[
 {kind:'cypress',x:-5.95,z:-0.15,h:1.85},
 {kind:'cypress',x:-5.92,z:-3.25,h:2.15},
 {kind:'cypress',x:-3.68,z:-4.62,h:2.05},
 {kind:'cypress',x:-2.78,z:-5.22,h:1.75},
 {kind:'cypress',x:1.88,z:-5.48,h:1.95},
 {kind:'cypress',x:4.45,z:-4.92,h:1.78},
 {kind:'pine',x:-5.75,z:-5.35,h:1.52},
 {kind:'pine',x:-3.88,z:-6.32,h:1.68},
 {kind:'pine',x:4.18,z:-5.88,h:1.55},
 {kind:'pine',x:5.62,z:-4.15,h:1.48},
 {kind:'pine',x:5.25,z:-5.65,h:1.62},
 {kind:'pine',x:-1.25,z:-6.28,h:1.58}
]

function angDiff(a,b){
 let d=((a-b+PI)%TAU+TAU)%TAU-PI
 return abs(d)
}

function fbm(x,z){
 return sin(x*.91+.42*sin(z*1.12))*.5+cos(z*1.23-.35*x)*.32+sin(x*2.4+z*1.9)*.18
}

// 计算某一角度是否位于水道口
export function channelFactor(a){
 return 1-smooth(angDiff(a,CHANNEL_ANGLE),CHANNEL_HALF-.07,CHANNEL_HALF+.09)
}

// 统一海滨地形与色彩真值函数
export function coastTerrain(x,z){
 const a=atan2(x,z),r=hypot(x,z),pr=pathRadius(a),d=abs(r-pr),s=slope(x,z)
 const n=fbm(x,z),ch=channelFactor(a)

 // 后侧与左后侧陆地台地权重（五渔村两级高差）
 const rearZone=smooth(-z,1.0,2.85)
 const westZone=smooth(-x,2.55,4.15)*smooth(-z,-1.35,.55)
 const landBase=max(rearZone,westZone)*smooth(r-pr,.55,1.08)
 // 限制右侧（水道口附近及东侧）保持开阔海面，右后侧柔和入海形成自然海崖岬角
 const eastCut=1-smooth(x,2.6,5.2)*smooth(z,-3.8,-1.2)
 const cliffMask=landBase*(1-ch)*eastCut

 // 两级台地高度（平滑阶梯）
 const t1=smooth(r-pr,.78,1.38)
 const t2=smooth(max(-z-4.05,(-x-4.25)*.92-.55+(n*.18)),0.0,1.25)
 // 确保西北角高台足够托起教堂
 const chapelPad=exp(-(((x+4.58)/1.45)**2+((z+5.48)/1.35)**2))
 const villagePad=max(t1*(.98+.14*n),0)
 const upperPad=max(t2*(1.76+.18*n),chapelPad*2.25)
 const landTarget=max(s+.14,lerp(villagePad,max(villagePad,upperPad),max(t2,chapelPad)))

 // 中央港湾（路圈内部，加深中心海底让浅绿->靛蓝层次通透可见）
 const innerMask=1-smooth(r-pr,-1.18,-.74)
 const harborDist=max(0,pr-.74-r)
 const harborFloor=lerp(-0.56,-1.04,smooth(harborDist,0,1.15))+.07*sin(x*1.4+z*.9)+.04*cos(z*2.3-x*1.1)

 // 灯塔岩石岬角（(-1.15,-0.65)）与西侧防波堤礁脊
 const lhDist=hypot((x-LIGHTHOUSE_POS[0])/1.08,(z-LIGHTHOUSE_POS[1])/0.96)
 const lhRocky=exp(-lhDist*lhDist*1.35)
 const breakwaterSpine=exp(-(((z+0.55+(x+2.05)*.22)/.42)**2))*smooth(x,-3.35,-2.45)*(1-smooth(x,-1.25,-.95))
 const capeY=lerp(-0.78,0.44+.09*fbm(x*2.8,z*2.8),smooth(lhRocky,.12,.72))

 // 外海海底（随离岸距离渐深）
 const outerSeaMask=smooth(r-pr,.72,1.22)*(1-cliffMask*.96)
 const seaOff=max(0,r-pr-.72)
 const outerFloor=lerp(-0.42,-0.94,smooth(seaOff,0,2.35))+.06*sin(x*1.3-z*.8)+.04*cos(x*2.7+z*2.1)

 // 前景低矮出露礁石基底
 let reefLift=-10
 for(const rf of REEF_CLUSTERS){
  const rd=hypot(x-rf.x,z-rf.z)/rf.r
  if(rd<1.45){
   const bump=rf.h*(1-smooth(rd,.15,1.18))+.06*fbm(x*3.9,z*3.9)
   reefLift=max(reefLift,-0.46+bump)
  }
 }

 // 合成陆地与水体高程
 let y=s
 // 车道内侧港湾
 const innerBlend=innerMask
 y=lerp(y,harborFloor,innerBlend)
 // 灯塔岬角突出于港湾之上
 const capeMask=smooth(lhRocky,.1,.75)*innerMask
 y=lerp(y,max(y,capeY),capeMask)
 // 防波堤基座
 y=lerp(y,max(y,-0.12),breakwaterSpine*.85*innerMask)

 // 外侧陆地（后山两级台地）
 y=lerp(y,landTarget,cliffMask)
 // 外海下沉
 y=lerp(y,outerFloor,outerSeaMask)
 // 礁石隆起
 if(reefLift>-0.9)y=max(y,reefLift)

 // 强制水道口切穿道路下方（形成真实海峡）
 const chRoad=ch*smooth(abs(r-pr),0,1.45)*(1-smooth(abs(r-pr),1.05,1.55))
 const chDeep=-0.92+.05*sin(x*2.2+z*1.8)
 y=lerp(y,chDeep,chRoad*.98)

 // 严格锁定非水道口车道高度，确保双轮接地精度
 const roadLock=(1-ch)*(1-smooth(d,.64,.82))
 y=lerp(y,s,roadLock)

 // 计算海滨自然地貌顶点色（不含假蓝海面！海底为浅沙/海藻深岩）
 const c=new T.Color()
 const depth=SEA_LEVEL-y
 const roadMask=(1-ch)*(1-smooth(d,.55,.82))
 if(depth>0){
  // 水下砂石 -> 深蓝青暗礁底色
  const wetSand=new T.Color(0xd2c39a)
  const shallowBed=new T.Color(0x9bc4b6)
  const deepBed=new T.Color(0x1f495f)
  c.copy(wetSand).lerp(shallowBed,smooth(depth,0,.22)).lerp(deepBed,smooth(depth,.18,.62))
  // 潮湿礁石基底
  const algae=smooth(reefLift,-0.45,-0.1)*0.45
  c.lerp(new T.Color(0x4f5a55),algae)
 }else{
  // 陆地：海岸石灰岩 / 潮湿岩脚 / 地中海暖草坡 / 碎石土
  const wetRock=new T.Color(0x6c6e69)
  const limestone=new T.Color(0xc5baa4)
  const warmCliff=new T.Color(0xa6896d)
  const oliveGrass=new T.Color(0x6e8544)
  const dryGrass=new T.Color(0xb6a468)
  const grass=oliveGrass.clone().lerp(dryGrass,smooth(n,-.35,.35))
  const rock=limestone.clone().lerp(warmCliff,smooth(n,-.25,.45))
  // 潮湿岸线
  c.copy(wetRock).lerp(rock,smooth(-depth,0,.18))
  // 较平缓的高台铺橄榄草坡
  const grassBand=smooth(y,.52,1.02)*smooth(r-pr,.88,1.55)*(1-smooth(abs(n-.1),.28,.55)*.3)
  c.lerp(grass,grassBand*.68)
  // 灯塔岩岬保留灰岩质感
  c.lerp(rock,capeMask*.85)
  // 车道边缘砂砾过渡
  c.lerp(new T.Color(0xd5c7ab),roadMask*.92)
 }
 // 微妙自然明暗肌理
 c.multiplyScalar(.9+.12*n+.04*sin(x*3.7+z*2.9))
 return {y,color:c,depth,landMask:cliffMask,channelMask:ch}
}

// 同步重构海滨地块侧壁，消除裂缝与断面错位并强化岩层肌理
export function buildCoastCliff(originalCliff,edgeFn){
 const geo=originalCliff.clone()
 const pos=geo.attributes.position
 const rgb=geo.attributes.color
 const c=new T.Color()
 const strata=[0xcbbda5,0xb1987e,0x8f7d69,0x6a6762,0x4d565b,0x37434e,0x27323e,0x1b242d]
 for(let side=0;side<4;side++)for(let i=0;i<=240;i++){
  const u=i/240*14-7
  let x=[u,7,-u,-7][side],z=[-7,u,7,-u][side]
  ;[x,z]=edgeFn(x,z)
  const topY=coastTerrain(x,z).y
  const baseIdx=(side*241+i)*8
  const depthTargets=[topY,topY-.18,topY-.42,-.66,-.90,-1.18,-1.44,-1.65]
  let prevY=topY
  for(let j=0;j<8;j++){
   const rib=j===0?0:(.012*sin(x*4.7+z*3.9+j*1.7)+.007*cos(x*9.2-z*7.3))
   const k=j===0?1:1-.003*j-.012*sin(x*2.1+z*1.7)*j/7+rib-(j===7?.015:0)
   const ny=j===0?topY:min(prevY-.02,lerp(topY,-1.65,j/7)+.042*sin(x*3.2-z*2.4+j*.6)*(j<7?1:0))
   const y=j===0?topY:min(depthTargets[j],prevY-.015)
   prevY=min(y,ny)
   pos.setXYZ(baseIdx+j,x*k,j===0?topY:prevY,z*k)
   c.set(strata[j])
   if(j<=2&&topY<SEA_LEVEL)c.lerp(new T.Color(0x2d5e72),.48)
   const band=.86+.18*sin(x*1.9+z*2.3+j*1.6)+.08*cos(x*6.1-z*4.7)
   c.multiplyScalar(band)
   rgb.setXYZ(baseIdx+j,c.r,c.g,c.b)
  }
 }
 pos.needsUpdate=true;rgb.needsUpdate=true
 geo.computeVertexNormals()
 return geo
}

// 供自动化测试校验道路与所有实体障碍零穿插
export function coastObstacles(){
 const obs=[]
 for(const h of HOUSES){
  const rr=h.type==='D'?0.68:h.type==='B'?0.66:0.56
  obs.push({kind:'house-'+h.type,x:h.x,z:h.z,r:rr*h.s})
 }
 obs.push({kind:'lighthouse',x:LIGHTHOUSE_POS[0],z:LIGHTHOUSE_POS[1],r:.72})
 for(const t of TREES){
  obs.push({kind:'tree-'+t.kind,x:t.x,z:t.z,r:t.kind==='cypress'?.18:.24})
 }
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
 // 灰泥墙面凹凸 + 轻微斑驳
 const plasterMap=makeTex(256,256,(ctx,w,h)=>{
  ctx.fillStyle='#f3efe8';ctx.fillRect(0,0,w,h)
  for(let i=0;i<900;i++){
   const x=(i*73)%w,y=(i*137)%h,s=4+(i%14)
   ctx.fillStyle=i%2?'rgba(255,255,255,0.08)':'rgba(90,72,58,0.06)'
   ctx.fillRect(x,y,s,s*.8)
  }
  // 底部轻微潮蚀/接触暗化
  const g=ctx.createLinearGradient(0,h*.72,0,h)
  g.addColorStop(0,'rgba(70,58,48,0)');g.addColorStop(1,'rgba(70,58,48,0.22)')
  ctx.fillStyle=g;ctx.fillRect(0,h*.72,w,h*.28)
 },[1,1],true)
 const plasterBump=makeTex(256,256,(ctx,w,h)=>{
  ctx.fillStyle='#808080';ctx.fillRect(0,0,w,h)
  for(let i=0;i<1600;i++){
   const x=(i*97)%w,y=(i*53)%h,v=105+((i*29)%50)
   ctx.fillStyle=`rgb(${v},${v},${v})`;ctx.fillRect(x,y,3+(i%6),2+(i%4))
  }
 },[2,2],false)
 // 陶瓦屋面纹理（波纹瓦垄与窑变色差）
 const tileMap=makeTex(256,256,(ctx,w,h)=>{
  ctx.fillStyle='#a84c31';ctx.fillRect(0,0,w,h)
  const cols=16,cw=w/cols
  for(let c=0;c<cols;c++){
   const g=ctx.createLinearGradient(c*cw,0,(c+1)*cw,0)
   g.addColorStop(0,'rgba(40,12,8,0.42)')
   g.addColorStop(.42,'rgba(245,165,120,0.24)')
   g.addColorStop(1,'rgba(40,12,8,0.45)')
   ctx.fillStyle=g;ctx.fillRect(c*cw,0,cw,h)
  }
  const rows=12,rh=h/rows
  for(let r=0;r<rows;r++){
   ctx.fillStyle='rgba(35,14,10,0.28)';ctx.fillRect(0,r*rh,w,2.2)
   for(let c=0;c<cols;c++){
    if((r*7+c*13)%5===0){
     ctx.fillStyle='rgba(255,210,165,0.14)';ctx.fillRect(c*cw+1,r*rh+2,cw-2,rh-3)
    }else if((r*3+c*11)%7===0){
     ctx.fillStyle='rgba(65,25,18,0.16)';ctx.fillRect(c*cw+1,r*rh+2,cw-2,rh-3)
    }
   }
  }
 },[2,1.5],true)
 const tileBump=makeTex(256,256,(ctx,w,h)=>{
  ctx.fillStyle='#808080';ctx.fillRect(0,0,w,h)
  const cols=16,cw=w/cols
  for(let c=0;c<cols;c++){
   const g=ctx.createLinearGradient(c*cw,0,(c+1)*cw,0)
   g.addColorStop(0,'#222');g.addColorStop(.5,'#eee');g.addColorStop(1,'#222')
   ctx.fillStyle=g;ctx.fillRect(c*cw,0,cw,h)
  }
  const rows=12,rh=h/rows
  for(let r=0;r<rows;r++){ctx.fillStyle='#181818';ctx.fillRect(0,r*rh,w,2)}
 },[2,1.5],false)
 // 毛石砌体纹理
 const stoneMap=makeTex(256,256,(ctx,w,h)=>{
  ctx.fillStyle='#8f887b';ctx.fillRect(0,0,w,h)
  const rows=8,rh=h/rows
  for(let r=0;r<rows;r++){
   let x=(r%2)*-18
   while(x<w){
    const bw=32+((r*17+Math.abs(x)*3)%26)
    const lum=168+((r*29+Math.abs(x)*7)%46)
    ctx.fillStyle=`rgb(${lum},${lum-8},${lum-20})`
    ctx.fillRect(x+2,r*rh+2,bw-3,rh-3)
    x+=bw
   }
  }
 },[2,1],true)
 const stoneBump=makeTex(256,256,(ctx,w,h)=>{
  ctx.fillStyle='#353535';ctx.fillRect(0,0,w,h)
  const rows=8,rh=h/rows
  for(let r=0;r<rows;r++){
   let x=(r%2)*-18
   while(x<w){
    const bw=32+((r*17+Math.abs(x)*3)%26)
    ctx.fillStyle='#d4d4d4'
    ctx.fillRect(x+2,r*rh+2,bw-3,rh-3)
    x+=bw
   }
  }
 },[2,1],false)
 // 石板路纹理
 const roadMap=makeTex(256,256,(ctx,w,h)=>{
  ctx.fillStyle='#cfc4af';ctx.fillRect(0,0,w,h)
  const rows=10,rh=h/rows
  for(let r=0;r<rows;r++){
   let x=(r%2)*-14
   while(x<w){
    const bw=28+((r*13+Math.abs(x)*5)%22)
    const v=202+((r*19+Math.abs(x)*11)%30)
    ctx.fillStyle=`rgb(${v},${v-9},${v-22})`
    ctx.fillRect(x+1.5,r*rh+1.5,bw-3,rh-3)
    x+=bw
   }
  }
  ctx.fillStyle='rgba(255,250,235,0.22)';ctx.fillRect(0,0,w,10);ctx.fillRect(0,h-10,w,10)
 },[18,1],true)
 // 风化木材纹理
 const woodMap=makeTex(128,128,(ctx,w,h)=>{
  ctx.fillStyle='#785038';ctx.fillRect(0,0,w,h)
  for(let i=0;i<36;i++){
   ctx.fillStyle=i%2?'rgba(45,25,15,0.22)':'rgba(215,175,130,0.12)'
   ctx.fillRect(0,i*(h/36),w,2)
  }
 },[1,1],true)
 return {plasterMap,plasterBump,tileMap,tileBump,stoneMap,stoneBump,roadMap,woodMap}
}

export function coast(root,_baseHeight,rnd,edgeFn){
 const tex=buildTextures()
 const B=makeBatcher(root,'coast')
 const updates=[]

 // 共享基础几何体
 const gBox=new T.BoxGeometry(1,1,1)
 const gCyl=new T.CylinderGeometry(1,1,1,16)
 const gCyl8=new T.CylinderGeometry(1,1,1,8)
 const gCone=new T.ConeGeometry(1,1,12)
 const gCone8=new T.ConeGeometry(1,1,8)
 const gRock=new T.IcosahedronGeometry(1,1)
 const gLeaf=new T.IcosahedronGeometry(1,0)
 const gSphere=new T.SphereGeometry(1,14,10)

 // 共享 PBR 材质（按材质类型区分粗糙度与凹凸）
 const mPlaster=new T.MeshStandardMaterial({map:tex.plasterMap,bumpMap:tex.plasterBump,bumpScale:.018,roughness:.88,metalness:0})
 const mRoof=new T.MeshStandardMaterial({map:tex.tileMap,bumpMap:tex.tileBump,bumpScale:.03,roughness:.74,metalness:0})
 const mStone=new T.MeshStandardMaterial({map:tex.stoneMap,bumpMap:tex.stoneBump,bumpScale:.028,roughness:.92,metalness:.02})
 const mRock=new T.MeshStandardMaterial({bumpMap:tex.stoneBump,bumpScale:.025,roughness:.94,metalness:.02,flatShading:true})
 const mWood=new T.MeshStandardMaterial({map:tex.woodMap,roughness:.82,metalness:0})
 const mIron=new T.MeshStandardMaterial({roughness:.38,metalness:.78})
 const mCopper=new T.MeshStandardMaterial({roughness:.44,metalness:.52})
 const mLeaf=new T.MeshStandardMaterial({roughness:.86,metalness:0,flatShading:true})
 const mFabric=new T.MeshStandardMaterial({roughness:.9,metalness:0})
 const mGlow=new T.MeshBasicMaterial()

 const box=(k,col,x,y,z,sx,sy,sz,rot=0)=>B.add(k,gBox,k==='plaster'?mPlaster:k==='roof'?mRoof:k==='stone'?mStone:k==='wood'?mWood:k==='iron'?mIron:k==='fabric'?mFabric:k==='glow'?mGlow:mCopper,col,x,y,z,sx,sy,sz,rot,k!=='glow')
 const cyl=(k,col,x,y,z,rx,h,rz=rx,rot=0)=>B.add(k+'-c',k==='stone'?gCyl8:gCyl,k==='plaster'?mPlaster:k==='stone'?mStone:k==='wood'?mWood:k==='iron'?mIron:k==='copper'?mCopper:mGlow,col,x,y,z,rx,h,rz,rot,k!=='glow')
 const rock=(col,x,y,z,sx,sy,sz,rot=0)=>B.add('rock',gRock,mRock,col,x,y,z,sx,sy,sz,rot,true)
 const leaf=(col,x,y,z,sx,sy,sz,rot=0)=>B.add('leaf',gLeaf,mLeaf,col,x,y,z,sx,sy,sz,rot,true)
 const rod=(k,col,a,b,r)=>B.rod(k+'-c',gCyl,k==='wood'?mWood:k==='iron'?mIron:mFabric,col,a,b,r,true)

 // ------------------------------------------------------------------
 // 1. 清澈地中海海面、舒缓涌动与同步水墙
 // ------------------------------------------------------------------
 const seaClock={value:0}
 const seaGrid=136
 const seaGeo=new T.PlaneGeometry(14,14,seaGrid,seaGrid).rotateX(-PI/2)
 const sp=seaGeo.attributes.position
 const sDepth=new Float32Array(sp.count)
 const sFoam=new Float32Array(sp.count)
 const sShore=new Float32Array(sp.count)
 const sHarbor=new Float32Array(sp.count)
 const calcShore=(x,z)=>{
  const a=atan2(x,z),r=hypot(x,z),pr=pathRadius(a)
  const warp=.14*sin(3*a+.6)+.08*cos(5*a-.3)
  return max(0,r-(pr+.88)+warp)
 }
 const calcHarbor=(x,z)=>{
  const a=atan2(x,z),r=hypot(x,z),pr=pathRadius(a)
  return 1-smooth(r-(pr-.72),-.35,.65)
 }
 for(let i=0;i<sp.count;i++){
  let x=sp.getX(i),z=sp.getZ(i)
  ;[x,z]=edgeFn(x,z)
  const ty=coastTerrain(x,z).y
  const depth=SEA_LEVEL-ty
  sp.setXYZ(i,x,SEA_LEVEL,z)
  sDepth[i]=depth
  sShore[i]=calcShore(x,z)
  sHarbor[i]=calcHarbor(x,z)
  // 靠近礁石/灯塔岬角的拍礁浪花权重
  let foam=0
  for(const rf of REEF_CLUSTERS){
   const d=hypot(x-rf.x,z-rf.z)
   foam=max(foam,exp(-(((d-rf.r*.68)/.24)**2)))
  }
  const lhd=hypot((x-LIGHTHOUSE_POS[0])/1.08,(z-LIGHTHOUSE_POS[1])/.96)
  foam=max(foam,exp(-(((lhd-.96)/.22)**2)))
  sFoam[i]=foam
 }
 // 裁剪完全深埋于陆地内部的三角形，避免水陆 Z-fighting 并减少渲染量
 const oldIdx=seaGeo.index.array,kept=[]
 for(let i=0;i<oldIdx.length;i+=3){
  const a=oldIdx[i],b=oldIdx[i+1],c=oldIdx[i+2]
  if(sDepth[a]>-0.08||sDepth[b]>-0.08||sDepth[c]>-0.08)kept.push(a,b,c)
 }
 seaGeo.setIndex(kept)
 seaGeo.setAttribute('aDepth',new T.BufferAttribute(sDepth,1))
 seaGeo.setAttribute('aFoam',new T.BufferAttribute(sFoam,1))
 seaGeo.setAttribute('aShore',new T.BufferAttribute(sShore,1))
 seaGeo.setAttribute('aHarbor',new T.BufferAttribute(sHarbor,1))
 seaGeo.computeVertexNormals()

 // 共用的 GLSL 舒缓涌动波形（彻底去除连线白浪，把视觉主角让给一朵朵立体浪花）
 const WAVE_GLSL=`
  struct WaveRes { vec3 disp; float ridge; float phase; };
  WaveRes evalCoastalWave(vec2 xz, float depth, float shore, float harbor, float clock){
   float a=atan(xz.x,xz.y);
   float wobble=0.35*sin(a*3.0+clock*0.45)+0.16*cos(a*5.0-clock*0.32);
   float phase=shore*3.4+clock*1.95+wobble;
   float s=0.5+0.5*sin(phase);
   float ridge=pow(s,2.0);
   float outerAmp=smoothstep(0.0,0.22,depth)*(1.0-harbor*0.78);
   float h=(ridge-0.35)*0.068*outerAmp;
   h+=sin(xz.x*2.1+xz.y*1.7-clock*1.4)*0.014*outerAmp;
   h+=sin(xz.x*2.4+xz.y*1.9-clock*1.5)*0.010*harbor*smoothstep(0.0,0.18,depth);
   float edgeH=1.0-smoothstep(5.6,6.55,max(abs(xz.x),abs(xz.y)));
   vec2 toShore=-normalize(xz+vec2(0.0001));
   float lean=(ridge-0.35)*0.032*outerAmp*edgeH;
   WaveRes res;
   res.disp=vec3(toShore.x*lean,h,toShore.y*lean);
   res.ridge=ridge;
   res.phase=phase;
   return res;
  }
 `

 const seaMat=new T.ShaderMaterial({
  clipping:true,
  transparent:true,
  depthWrite:false,
  side:T.DoubleSide,
  uniforms:{
   clock:seaClock,
   sunDir:{value:V(-8.8,8.6,6.2).normalize()},
   shallow:{value:new T.Color(0x5bf0e0)},
   mid:{value:new T.Color(0x18a6ce)},
   deep:{value:new T.Color(0x0b589c)}
  },
  vertexShader:`#include <clipping_planes_pars_vertex>
  attribute float aDepth;
  attribute float aFoam;
  attribute float aShore;
  attribute float aHarbor;
  uniform float clock;
  varying float vDepth;
  varying float vFoam;
  varying float vShore;
  varying float vHarbor;
  varying float vRidge;
  varying float vPhase;
  varying vec3 vWorld;
  ${WAVE_GLSL}
  void main(){
   vDepth=aDepth;vFoam=aFoam;vShore=aShore;vHarbor=aHarbor;
   WaveRes w=evalCoastalWave(position.xz,aDepth,aShore,aHarbor,clock);
   vec3 p=position+w.disp;
   vRidge=w.ridge;
   vPhase=w.phase;
   vec4 wp=modelMatrix*vec4(p,1.);
   vWorld=wp.xyz;
   vec4 mvPosition=viewMatrix*wp;
   #include <clipping_planes_vertex>
   gl_Position=projectionMatrix*mvPosition;
  }`,
  fragmentShader:`#include <clipping_planes_pars_fragment>
  uniform float clock;
  uniform vec3 sunDir,shallow,mid,deep;
  varying float vDepth;
  varying float vFoam;
  varying float vShore;
  varying float vHarbor;
  varying float vRidge;
  varying float vPhase;
  varying vec3 vWorld;
  void main(){
   #include <clipping_planes_fragment>
   float d=max(0.,vDepth);
   vec2 p=vWorld.xz;
   float outer=1.0-vHarbor;

   // 清澈明快地中海/宫崎骏水色（浅滩薄荷绿 -> 蔚蓝 -> 钴蓝，完全去掉连线白带与蕾丝网）
   vec3 col=mix(shallow,mid,smoothstep(0.05,0.34,d));
   col=mix(col,deep,smoothstep(0.26,0.72,d));
   // 轻微起伏的明暗透光层次，清澈不浑浊
   float ridgeLight=smoothstep(0.28,0.88,vRidge)*outer;
   col=mix(col*0.92,col+vec3(0.07,0.22,0.22),ridgeLight*0.65+0.12*vHarbor);

   // 清澈水波纹与浅滩焦散微光
   float r1=sin(p.x*6.0+p.y*3.9+clock*1.5);
   float r2=cos(p.x*4.7-p.y*6.8-clock*1.2);
   float caustics=pow(max(0.,sin(p.x*7.6+r2*.6+clock*.6)*sin(p.y*7.4-r1*.6-clock*.5)),3.0);
   col+=vec3(.16,.28,.26)*caustics*(1.-smoothstep(0.04,0.40,d));

   // 柔和阳光闪烁高光
   vec3 V=normalize(cameraPosition-vWorld);
   vec3 N=normalize(vec3(r1*0.045,1.0,r2*0.045));
   vec3 H=normalize(sunDir+V);
   float spec=pow(max(dot(N,H),0.),72.0);
   col+=vec3(1.,.98,.90)*spec*0.68;

   // 仅在紧贴岸线/礁石极窄处保留极其柔和淡雅的浅绿水晕（弱化礁石同心圆晕避免双层碟环）
   float shoreGlow=exp(-pow((d-0.02)/0.032,2.0));
   float reefBreak=0.55+0.45*sin(p.x*5.2+p.y*4.1+clock*0.9);
   col=mix(col,vec3(.78,.98,.96),shoreGlow*0.24+vFoam*0.06*reefBreak);

   // 透明度：近岸透出海底浅沙，中央港湾清澈静谧
   float alpha=mix(0.58,0.92,smoothstep(0.02,0.42,d));
   alpha*=smoothstep(-0.01,0.025,vDepth);
   if(alpha<0.02)discard;
   gl_FragColor=vec4(col,alpha);
  }`
 })
 const seaMesh=new T.Mesh(seaGeo,seaMat)
 seaMesh.name='coast-sea'
 seaMesh.renderOrder=2
 root.add(seaMesh)

 // 四周半透明水体断面侧壁（顶缘与海面起伏严格同步）
 const wPos=[],wCol=[],wTop=[],wDep=[],wShore=[],wHarbor=[],wIdx=[]
 const cTop=new T.Color(0x4be3da),cBot=new T.Color(0x0b528c),tc=new T.Color()
 for(let side=0;side<4;side++){
  const segs=180,baseVert=wPos.length/3
  for(let i=0;i<=segs;i++){
   const u=i/segs*14-7
   let x=[u,7,-u,-7][side],z=[-7,u,7,-u][side]
   ;[x,z]=edgeFn(x,z)
   const ty=coastTerrain(x,z).y
   const bot=min(SEA_LEVEL,ty-.01)
   const top=max(SEA_LEVEL,bot)
   const dp=clamp(SEA_LEVEL-ty,0,1)
   const sh=calcShore(x,z),hb=calcHarbor(x,z)
   wPos.push(x,top,z,x,bot,z)
   wTop.push(top>bot?1:0,0)
   wDep.push(dp,dp)
   wShore.push(sh,sh)
   wHarbor.push(hb,hb)
   tc.copy(cTop).lerp(cBot,.10)
   wCol.push(tc.r,tc.g,tc.b)
   tc.copy(cTop).lerp(cBot,smooth(dp,0,.6))
   wCol.push(tc.r,tc.g,tc.b)
   if(i>0){
    const b=baseVert+i*2
    wIdx.push(b-2,b-1,b,b-1,b+1,b)
   }
  }
 }
 const wallGeo=new T.BufferGeometry()
 wallGeo.setAttribute('position',new T.Float32BufferAttribute(wPos,3))
 wallGeo.setAttribute('color',new T.Float32BufferAttribute(wCol,3))
 wallGeo.setAttribute('aTop',new T.Float32BufferAttribute(wTop,1))
 wallGeo.setAttribute('aDepth',new T.Float32BufferAttribute(wDep,1))
 wallGeo.setAttribute('aShore',new T.Float32BufferAttribute(wShore,1))
 wallGeo.setAttribute('aHarbor',new T.Float32BufferAttribute(wHarbor,1))
 wallGeo.setIndex(wIdx)
 const wallMat=new T.ShaderMaterial({
  clipping:true,
  transparent:true,
  depthWrite:false,
  side:T.DoubleSide,
  uniforms:{clock:seaClock},
  vertexShader:`#include <clipping_planes_pars_vertex>
  attribute vec3 color;
  attribute float aTop;
  attribute float aDepth;
  attribute float aShore;
  attribute float aHarbor;
  uniform float clock;
  varying vec3 vColor;
  varying float vTop;
  varying float vDepth;
  ${WAVE_GLSL}
  void main(){
   vColor=color;vTop=aTop;vDepth=aDepth;
   vec3 p=position;
   if(aTop>0.5){
    WaveRes w=evalCoastalWave(position.xz,aDepth,aShore,aHarbor,clock);
    p.y+=w.disp.y;
   }
   vec4 mvPosition=modelViewMatrix*vec4(p,1.);
   #include <clipping_planes_vertex>
   gl_Position=projectionMatrix*mvPosition;
  }`,
  fragmentShader:`#include <clipping_planes_pars_fragment>
  varying vec3 vColor;
  varying float vTop;
  varying float vDepth;
  void main(){
   #include <clipping_planes_fragment>
   if(vDepth<0.01)discard;
   float rim=smoothstep(0.90,1.0,vTop);
   vec3 col=mix(vColor,vec3(.72,.94,.95),rim*0.24);
   float alpha=mix(0.72,0.84,rim);
   gl_FragColor=vec4(col,alpha);
  }`
 })
 const seaWalls=new T.Mesh(wallGeo,wallMat)
 seaWalls.name='coast-sea-walls'
 seaWalls.renderOrder=3
 root.add(seaWalls)

 // ------------------------------------------------------------------
 // 2. 海滨石板公路、路缘石、石拱短桥与海事护栏
 // ------------------------------------------------------------------
 const roadSegs=200,rPos=[],rUv=[],rIdx=[]
 const halfRoad=0.66
 for(let i=0;i<=roadSegs;i++){
  const a=i/roadSegs*TAU,pr=pathRadius(a)
  const sinA=sin(a),cosA=cos(a)
  for(let k of [-1,1]){
   const rr=pr+k*halfRoad,x=rr*sinA,z=rr*cosA,y=slope(x,z)+0.011
   rPos.push(x,y,z)
   rUv.push(i/roadSegs,k<0?0:1)
  }
  if(i>0){const b=i*2;rIdx.push(b-2,b-1,b,b-1,b+1,b)}
 }
 const roadGeo=new T.BufferGeometry()
 roadGeo.setAttribute('position',new T.Float32BufferAttribute(rPos,3))
 roadGeo.setAttribute('uv',new T.Float32BufferAttribute(rUv,2))
 roadGeo.setIndex(rIdx);roadGeo.computeVertexNormals()
 const roadMat=new T.MeshStandardMaterial({
  map:tex.roadMap,bumpMap:tex.stoneBump,bumpScale:.012,
  color:tex.roadMap?0xffffff:0xd6cbb8,roughness:.85,metalness:0,
  polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2
 })
 const roadMesh=new T.Mesh(roadGeo,roadMat)
 roadMesh.name='coast-road'
 roadMesh.receiveShadow=true
 root.add(roadMesh)

 // 石拱短桥（跨越海峡水道口，真实切线对齐 + 低石缘镂空铁艺栏杆，直视桥下海峡蓝水）
 const bridgeStart=CHANNEL_ANGLE-CHANNEL_HALF-.06
 const bridgeEnd=CHANNEL_ANGLE+CHANNEL_HALF+.06
 const curvePt=a=>{const r=pathRadius(a);return [r*sin(a),r*cos(a)]}
 const curveYaw=a=>{
  const [x0,z0]=curvePt(a-.015),[x1,z1]=curvePt(a+.015)
  return atan2(x1-x0,z1-z0)
 }
 const bridgeSteps=24
 let prevRailL=null,prevRailR=null
 for(let i=0;i<=bridgeSteps;i++){
  const f=i/bridgeSteps,a=lerp(bridgeStart,bridgeEnd,f),pr=pathRadius(a)
  const [x,z]=curvePt(a),y=slope(x,z),yaw=curveYaw(a)+PI/2
  const segLen=pr*(bridgeEnd-bridgeStart)/bridgeSteps*1.28
  // 桥面收薄石板（下沉 0.025 避免与 coast-road Z-fighting，留出更充足桥下净空）
  box('stone',0xd2c7b1,x,y-.060,z,segLen,.068,1.62,yaw)
  // 两侧低矮 0.10m 石路缘 + 镂空复古铸铁护栏（绝不遮挡海峡水面视线）
  for(const side of [-1,1]){
   const rx=(pr+side*.84)*sin(a),rz=(pr+side*.84)*cos(a)
   box('stone',0xd5cab4,rx,y+.045,rz,segLen+.03,.10,.11,yaw)
   const topPt=[rx,y+.34,rz],midPt=[rx,y+.21,rz]
   if(i%2===0){
    rod('iron',0x283642,[rx,y+.09,rz],topPt,.013)
   }
   if(side===-1){
    if(prevRailL){
     rod('iron',0x283642,prevRailL[0],topPt,.015)
     rod('iron',0x354654,prevRailL[1],midPt,.010)
    }
    prevRailL=[topPt,midPt]
   }else{
    if(prevRailR){
     rod('iron',0x283642,prevRailR[0],topPt,.015)
     rod('iron',0x354654,prevRailR[1],midPt,.010)
    }
    prevRailR=[topPt,midPt]
   }
  }
  // 通透圆拱券（抬高拱圈顶点进一步增加海峡蓝水通航视野）
  if(f>.08&&f<.92){
   const arch=sin(f*PI)
   const archY=lerp(-0.18,y-.09,arch*.92+.06)
   for(const side of [-1,1]){
    const ax=(pr+side*.72)*sin(a),az=(pr+side*.72)*cos(a)
    box('stone',i===12?0xebe1ce:0xaca08a,ax,archY,az,segLen+.02,.075,.20,yaw)
   }
  }
 }
 // 桥墩深扎海底 + 桥头收头石柱与港灯（自然衔接铁艺栏杆与木绳护堤）
 for(const a of [bridgeStart+.01,bridgeEnd-.01]){
  const pr=pathRadius(a),yaw=curveYaw(a)+PI/2
  for(const side of [-1,1]){
   const px=(pr+side*.70)*sin(a),pz=(pr+side*.70)*cos(a),py=slope(px,pz)
   const h=py+1.02
   box('stone',0x9a9181,px,py-h*.5,pz,.44,h,.42,yaw)
   box('stone',0xdcd2be,(pr+side*.84)*sin(a),py+.20,(pr+side*.84)*cos(a),.18,.38,.18,yaw)
   if(side===1){
    cyl('iron',0x28353f,px,py+.60,pz,.028,.64)
    box('glow',0xffe3a1,px,py+.96,pz,.085,.12,.085,yaw)
    cyl('iron',0x28353f,px,py+1.05,pz,.07,.04)
   }
  }
 }

 // 沿路连续无缝石护岸（内港护岸 + 外海挡堤 + 后山毛石挡土墙，杜绝琴键缝隙）
 const wallSegs=96
 for(let i=0;i<wallSegs;i++){
  const a=i/wallSegs*TAU,aNext=(i+1)/wallSegs*TAU,aMid=(a+aNext)*.5
  if(channelFactor(aMid)>.10)continue
  const pr=pathRadius(aMid),yaw=curveYaw(aMid)+PI/2
  const segLen=pr*(TAU/wallSegs)*1.28
  // 内港一侧连续实心护岸 + 顶部压顶石
  const ir=pr-.90,ix=ir*sin(aMid),iz=ir*cos(aMid),iy=slope(ix,iz)
  const tyIn=coastTerrain(ix,iz).y
  const inBaseH=max(.28,iy-min(tyIn,SEA_LEVEL-.22)+.06)
  box('stone',i%2?0xa69b89:0xb0a593,ix,iy-inBaseH*.5+.01,iz,segLen,inBaseH,.26,yaw)
  box('plaster',0xe2d8c5,ix,iy+.03,iz,segLen+.02,.055,.32,yaw)
  // 外侧：后山为连续毛石挡土墙，临海为连续实心护堤
  const or=pr+.94,ox=or*sin(aMid),oz=or*cos(aMid),oy=slope(ox,oz)
  const outerTerrain=coastTerrain(ox,oz)
  if(outerTerrain.landMask>.26){
   const wh=max(.58,outerTerrain.y-oy+.42)
   box('stone',i%2?0xb2a28b:0xa89881,ox,oy+wh*.5-.16,oz,segLen+.06,wh,.32,yaw)
   box('plaster',0xe2d6c0,ox,oy+wh-.13,oz,segLen+.06,.06,.38,yaw)
    // 每隔 4 段增加一座石砌扶壁；三角梅错落跳过部分段以打破机械等距感
    if(i%4===0){
     box('stone',0x998c78,ox-.14*sin(aMid),oy+wh*.46-.14,oz-.14*cos(aMid),.22,wh*.94,.20,yaw)
     if(i%12!==4){
      const vx=ox-.19*sin(aMid),vz=oz-.19*cos(aMid),vy=oy+wh-.16
      const vs=0.82+0.36*abs(sin(i*1.7))
      leaf(i%8===0?0x48763c:0x588642,vx,vy,vz,.16*vs,.09*vs,.12*vs,yaw)
      leaf(i%8===0?0xd84c7c:0xe26890,vx-.04*sin(aMid),vy-.10,vz-.04*cos(aMid),.13*vs,.08*vs,.10*vs,yaw+.4)
      if(wh>.85&&i%3!==1){
       leaf(0x467438,vx-.03*sin(aMid),vy-.26,vz-.03*cos(aMid),.11*vs,.13*vs,.09*vs,yaw-.3)
       leaf(0xd24676,vx-.06*sin(aMid),vy-.36,vz-.06*cos(aMid),.09*vs,.07*vs,.08*vs,yaw+.2)
      }
     }
    }
  }else{
   const seaBaseH=max(.34,oy-min(outerTerrain.y,SEA_LEVEL-.22)+.06)
   box('stone',i%2?0x9d9485:0xa79e8f,ox,oy-seaBaseH*.5+.01,oz,segLen+.04,seaBaseH,.28,yaw)
   box('plaster',0xe0d6c2,ox,oy+.03,oz,segLen+.05,.055,.34,yaw)
  }
 }

 // 护岸顶部的石护墩、麻绳栏杆与复古铸铁街灯（坐在实心压顶石上）
 const postCount=32
 let prevInner=null,prevOuter=null
 for(let i=0;i<postCount;i++){
  const a=i/postCount*TAU,pr=pathRadius(a)
  if(channelFactor(a)>.14){prevInner=prevOuter=null;continue}
  const ir=pr-.90,ix=ir*sin(a),iz=ir*cos(a),iy=slope(ix,iz)
  box('stone',0xdcd2be,ix,iy+.18,iz,.12,.30,.12,a)
  if(prevInner)rod('wood',0xc4aa80,prevInner,[ix,iy+.26,iz],.019)
  prevInner=[ix,iy+.26,iz]

  const or=pr+.94,ox=or*sin(a),oz=or*cos(a),oy=slope(ox,oz)
  if(coastTerrain(ox,oz).landMask<=.26){
   box('stone',0xe4dac6,ox,oy+.18,oz,.13,.30,.13,a)
   if(prevOuter)rod('wood',0xb89f78,prevOuter,[ox,oy+.26,oz],.02)
   prevOuter=[ox,oy+.26,oz]
  }else{
   prevOuter=null
  }
  if(i%4===0){
   const lx=(pr-.92)*sin(a),lz=(pr-.92)*cos(a),ly=slope(lx,lz)
   cyl('iron',0x25323d,lx,ly+.62,lz,.026,1.06)
   box('glow',0xffdf99,lx,ly+1.20,lz,.08,.125,.08,a)
   cyl('iron',0x25323d,lx,ly+1.28,lz,.075,.04)
  }
 }

 // ------------------------------------------------------------------
 // 3. 中景灯塔岬角、灯塔细节、毛石防波堤与木栈码头
 // ------------------------------------------------------------------
 const [lx,lz]=LIGHTHOUSE_POS
 // 层状潮汐岩基（从海底延伸至 y=0.58）
 for(let j=0;j<28;j++){
  const ang=j*2.399,rr=.35+rnd()*.68
  const rx=lx+sin(ang)*rr,rz=lz+cos(ang)*rr
  const wy=coastTerrain(rx,rz).y
  rock(j%3===0?0x495358:j%3===1?0x7e817c:0xa89f90,rx,lerp(SEA_LEVEL-.15,max(SEA_LEVEL+.06,wy+.06),rnd()),rz,.22+rnd()*.2,.16+rnd()*.16,.2+rnd()*.18,ang)
 }
 // 八角石基座 + 湿润下段
 cyl('stone',0x8d887d,lx,0.45,lz,.88,.92)
 cyl('stone',0xcbc0ab,lx,0.92,lz,.76,.28)
 // 弧形登塔石阶
 for(let j=0;j<5;j++){
  const sa=.45+j*.18
  box('stone',0xd2c8b5,lx+sin(sa)*.78,0.68+j*.075,lz+cos(sa)*.78,.28,.08,.22,sa)
 }
 // 凹陷木门检修入口 + 门楣 + 暖壁灯
 box('stone',0xdfd4c1,lx+.04,1.34,lz+.62,.38,.58,.12,0)
 box('wood',0x4f3322,lx+.04,1.31,lz+.67,.26,.48,.05,0)
 box('glow',0xffdc92,lx+.28,1.52,lz+.69,.055,.085,.055,0)
 // 红白/米红条纹收分塔身 + 螺旋窄窗
 const lhTiers=8
 for(let j=0;j<lhTiers;j++){
  const f=j/lhTiers,rr=lerp(.56,.37,f),yy=1.22+j*.33
  cyl('plaster',j%4<2?0xf5ede0:0xb84031,lx,yy,lz,rr,.34)
  // 螺旋窄窗与石窗台
  if(j>=1&&j<=6){
   const wa=j*.75+.2
   box('iron',0x1d2d3b,lx+sin(wa)*(rr-.01),yy,lz+cos(wa)*(rr-.01),.1,.18,.045,wa)
   box('glow',0xffe3a6,lx+sin(wa)*(rr+.005),yy,lz+cos(wa)*(rr+.005),.06,.12,.03,wa)
  }
 }
 // 挑出观景平台与12个石托架
 const galY=3.74
 for(let j=0;j<12;j++){
  const ang=j*TAU/12
  box('stone',0xdfd5c3,lx+sin(ang)*.42,galY-.12,lz+cos(ang)*.42,.08,.16,.18,ang)
 }
 cyl('stone',0xe5dccb,lx,galY,lz,.54,.09)
 // 铁艺护栏（24 根细立柱 + 环形扶手）
 for(let j=0;j<24;j++){
  const ang=j*TAU/24,next=ang+TAU/24
  rod('iron',0x22303c,[lx+sin(ang)*.51,galY+.04,lz+cos(ang)*.51],[lx+sin(ang)*.51,galY+.28,lz+cos(ang)*.51],.012)
  rod('iron',0x22303c,[lx+sin(ang)*.51,galY+.28,lz+cos(ang)*.51],[lx+sin(next)*.51,galY+.28,lz+cos(next)*.51],.014)
 }
 // 玻璃灯室与发光菲涅尔灯芯
 const lanternMat=new T.MeshStandardMaterial({color:0xfff1c4,emissive:0xffcc66,emissiveIntensity:1.15,roughness:.2,metalness:.1})
 const lanternCore=new T.Mesh(new T.CylinderGeometry(.24,.24,.46,16),lanternMat)
 lanternCore.name='coast-lighthouse-lamp'
 lanternCore.position.set(lx,galY+.29,lz)
 root.add(lanternCore)
 for(let j=0;j<8;j++){
  const ang=j*TAU/8
  rod('iron',0x22303c,[lx+sin(ang)*.31,galY+.05,lz+cos(ang)*.31],[lx+sin(ang)*.31,galY+.53,lz+cos(ang)*.31],.016)
 }
 cyl('iron',0x22303c,lx,galY+.54,lz,.36,.07)
 // 铜绿穹顶与避雷针
 B.add('copper',gCone,mCopper,0x498476,lx,galY+.76,lz,.38,.40,.38,0,true)
 rod('iron',0x1f2d38,[lx,galY+.94,lz],[lx,galY+1.26,lz],.016)
 B.add('iron-orb',gSphere,mIron,0xdca952,lx,galY+1.27,lz,.04,.04,.04,0,false)

 // 弯曲毛石防波堤（西侧）+ 稳固连接灯塔岩岬东麓的木栈码头
 for(let j=0;j<14;j++){
  const f=j/13
  const bx=lerp(-1.95,-3.22,f),bz=lerp(-.48,-.12+.22*sin(f*PI),f)
  const h=0.82
  box('stone',j%2?0xa49b8c:0xb8ae9d,bx,SEA_LEVEL-.44+h*.5,bz,.34,h,.42,-.2)
  box('plaster',0xe2d8c5,bx,SEA_LEVEL+.40,bz,.36,.055,.46,-.2)
  if(j%4===1)cyl('iron',0x293742,bx,SEA_LEVEL+.48,bz+.12,.04,.11)
 }
 // 码头木栈桥（起点实接灯塔岩岬东侧石基 (-0.46,-0.78)，伸入港湾至 (+0.52,-0.58)）
 const pierA=[-0.46,-0.78],pierB=[0.52,-0.58]
 const pierYaw=atan2(pierB[0]-pierA[0],pierB[1]-pierA[1])
 const pierDirX=sin(pierYaw),pierDirZ=cos(pierYaw)
 const pierNrmX=-pierDirZ,pierNrmZ=pierDirX
 const pierY=SEA_LEVEL+.20
 for(const side of [-1,1]){
  rod('wood',0x66462e,
   [pierA[0]+pierNrmX*side*.18,pierY-.045,pierA[1]+pierNrmZ*side*.18],
   [pierB[0]+pierNrmX*side*.18,pierY-.045,pierB[1]+pierNrmZ*side*.18],.032)
 }
 for(let j=0;j<10;j++){
  const f=j/9
  const px=lerp(pierA[0],pierB[0],f),pz=lerp(pierA[1],pierB[1],f)
  box('wood',j%2?0x946a49:0xa87c55,px,pierY,pz,.115,.045,.48,pierYaw+PI/2)
  if(j===2||j===5||j===9){
   for(const s of [-1,1]){
    const mx=px+pierNrmX*s*.21,mz=pz+pierNrmZ*s*.21
    cyl('wood',0x5a3e2b,mx,SEA_LEVEL-.10,mz,.036,.88)
   }
  }
 }
 // 末端加宽系泊平台 + 系缆桩 + 稳坐板面的木箱
 box('wood',0x9a6f4c,pierB[0]+pierDirX*.12,pierY,pierB[1]+pierDirZ*.12,.30,.048,.66,pierYaw+PI/2)
 cyl('iron',0x283642,pierB[0]+pierDirX*.22+pierNrmX*.22,pierY+.08,pierB[1]+pierDirZ*.22+pierNrmZ*.22,.032,.11)
 box('wood',0x8d613e,pierB[0]+pierDirX*.06-pierNrmX*.14,pierY+.09,pierB[1]+pierDirZ*.06-pierNrmZ*.14,.16,.13,.15,.4)
 box('wood',0xa97c4c,pierB[0]+pierDirX*.18-pierNrmX*.04,pierY+.08,pierB[1]+pierDirZ*.18-pierNrmZ*.04,.13,.11,.13,-.25)

 // 前景浅滩低矮出露礁石群（贴合真实海底地形）
 for(const rf of REEF_CLUSTERS){
  for(let j=0;j<14;j++){
   const ang=j*2.4+rf.x,dist=rnd()*rf.r*.78
   const rx=rf.x+sin(ang)*dist,rz=rf.z+cos(ang)*dist
   const ry=coastTerrain(rx,rz).y
   const sc=.14+rnd()*.18
   rock(j%3===0?0x505a5d:j%3===1?0x8a877e:0xb3aa9b,rx,ry-.03,rz,sc*1.3,sc*.72,sc*1.1,ang)
  }
 }

 // ------------------------------------------------------------------
 // 4. 五渔村错层民居群（A 塔楼 / B 退台露台 / C 拱廊小店 / D 钟楼教堂）
 // ------------------------------------------------------------------
 function addWindow(cx,cy,cz,rot,w,h,shutterCol,openAmt=.35){
  const sn=sin(rot),cs=cos(rot)
  const local=(u,v,n)=>[cx+u*cs+n*sn,cy+v,cz-u*sn+n*cs]
  // 石窗套与凸窗台
  box('stone',0xebe2d2,...local(0,0,.012),w+.07,h+.07,.035,rot)
  box('stone',0xdcd1be,...local(0,-h*.5-.025,.038),w+.11,.035,.075,rot)
  // 深色内凹玻璃
  box('iron',0x223648,...local(0,0,.028),w-.02,h-.02,.015,rot)
  // 双扇百叶窗（部分微开形成立体阴影）
  for(const side of [-1,1]){
   box('wood',shutterCol,...local(side*(w*.5+w*.23),0,.032+.015*openAmt),w*.44,h+.01,.022,rot+side*openAmt*.32)
  }
 }

 function addBalcony(cx,cy,cz,rot,w,d){
  const sn=sin(rot),cs=cos(rot)
  const local=(u,v,n)=>[cx+u*cs+n*sn,cy+v,cz-u*sn+n*cs]
  // 石托架
  for(const side of [-1,1]){
   box('stone',0xd6cbb6,...local(side*(w*.34),-.07,d*.42),.06,.14,d*.75,rot)
  }
  // 阳台板
  box('stone',0xeae0ce,...local(0,0,d*.5),w,.05,d,rot)
  // 铁艺栏杆
  const hy=.22
  box('iron',0x263440,...local(0,hy,d*.94),w,.02,.02,rot)
  for(let k=-2;k<=2;k++){
   rod('iron',0x263440,local(k*w*.22,.02,d*.94),local(k*w*.22,hy,d*.94),.01)
  }
  for(const side of [-1,1]){
   rod('iron',0x263440,local(side*w*.48,hy,0),local(side*w*.48,hy,d*.94),.01)
   rod('iron',0x263440,local(side*w*.48,.02,d*.5),local(side*w*.48,hy,d*.5),.01)
  }
  // 红天竺葵花箱
  box('roof',0xa84c31,...local(0,.07,d*.78),w*.62,.085,.10,rot)
  for(let k=-2;k<=2;k++){
   leaf(k%2?0x3a6d38:0x4b803f,...local(k*w*.11,.13,d*.78),.055,.04,.045,rot)
   if(k%2===0)leaf(0xe0483e,...local(k*w*.11,.17,d*.78),.034,.032,.034,rot)
  }
 }

 function addGableRoof(cx,cy,cz,rot,w,d,roofCol,pitch=.36){
  const sn=sin(rot),cs=cos(rot)
  const local=(u,v,n)=>[cx+u*cs+n*sn,cy+v,cz-u*sn+n*cs]
  const slopeLen=d*.5/cos(pitch)+.14
  const qBase=new T.Quaternion().setFromAxisAngle(V(0,1,0),rot)
  for(const side of [-1,1]){
   const qTilt=new T.Quaternion().setFromAxisAngle(V(1,0,0),side*pitch)
   const q=qBase.clone().multiply(qTilt)
   box('roof',roofCol,...local(0,d*.25*Math.tan(pitch)-.01,side*d*.26),w+.22,.075,slopeLen,q)
   // 檐口木椽头细节
   for(let k=-2;k<=2;k++){
    box('wood',0x62402b,...local(k*w*.19,-.03,side*(d*.5+.07)),.045,.045,.12,rot)
   }
  }
  // 屋脊瓦
  box('roof',0x7d3420,...local(0,d*.5*Math.tan(pitch)+.03,0),w+.24,.065,.09,rot)
  // 山墙三角形填充（内缩至坡顶以下，绝不穿透红瓦屋面）
  for(let l=0;l<3;l++){
   const f=l/3
   box('plaster',0xe8decb,...local(0,.02+f*d*.34*Math.tan(pitch),0),w-.06,.065,d*(.84-f*.62),rot)
  }
  // 石烟囱
  const chx=local(w*.28,d*.5*Math.tan(pitch)+.18,-d*.16)
  box('plaster',0xe6dcca,...chx,.15,.36,.15,rot)
  box('roof',0x8d3a24,chx[0],chx[1]+.2,chx[2],.19,.045,.19,rot)
 }

 const doorCoords=[]
 for(const h of HOUSES){
  const ty=coastTerrain(h.x,h.z).y
  const s=h.s,rot=h.rot,sn=sin(rot),cs=cos(rot)
  const local=(u,v,n)=>[h.x+u*cs+n*sn,ty+v,h.z-u*sn+n*cs]
  // 深埋毛石基座（完全贴合斜坡岩壁，杜绝悬浮）
  const baseH=1.45*s
  box('stone',0x9a9181,...local(0,-baseH*.5+.12*s,0),1.05*s,baseH,0.92*s,rot)

  if(h.type==='A'){
   // A 型：窄高三层塔楼民居
   const W=.92*s,D=.78*s,H=1.88*s
   box('plaster',h.wall,...local(0,H*.5+.08*s,0),W,H,D,rot)
   // 底层拱门与两侧百叶窗
   box('stone',0xe5dbc8,...local(0,.34*s,D*.5+.01),.34*s,.52*s,.04*s,rot)
   box('wood',0x5a3a26,...local(0,.30*s,D*.5+.03),.25*s,.45*s,.04*s,rot)
   // 二层与三层前立面
   addWindow(...local(-.24*s,1.02*s,D*.5),rot,.19*s,.28*s,h.shutter,.4)
   addWindow(...local(.24*s,1.02*s,D*.5),rot,.19*s,.28*s,h.shutter,.2)
   addBalcony(...local(0,.82*s,D*.5),rot,.62*s,.24*s)
   addWindow(...local(-.22*s,1.52*s,D*.5),rot,.18*s,.25*s,h.shutter,.15)
   addWindow(...local(.22*s,1.52*s,D*.5),rot,.18*s,.25*s,h.shutter,.55)
   // 背面完整立面细节
   addWindow(...local(-.2*s,.98*s,-D*.5),rot+PI,.18*s,.24*s,h.shutter,.3)
   addWindow(...local(.2*s,1.48*s,-D*.5),rot+PI,.18*s,.24*s,h.shutter,.15)
   box('wood',0x5c3c27,...local(0,.32*s,-D*.5-.02),.22*s,.42*s,.04*s,rot+PI)
   // 左右山墙侧面小百叶窗与铜质落水管
   addWindow(...local(W*.5,1.16*s,0),rot+PI/2,.15*s,.22*s,h.shutter,.2)
   addWindow(...local(-W*.5,1.42*s,0),rot-PI/2,.15*s,.22*s,h.shutter,.3)
   rod('iron',0x4f786c,local(W*.5+.025,.08*s,D*.46),local(W*.5+.025,H+.08*s,D*.46),.016*s)
   addGableRoof(...local(0,H+.08*s,0),rot,W,D,h.roof,.34)
   doorCoords.push([h.x,ty+H*.78,h.z])
  }else if(h.type==='B'){
   // B 型：退台露台花架民居
   const W=1.18*s,D=.86*s,H1=.82*s,H2=.78*s
   box('plaster',h.wall,...local(0,H1*.5+.08*s,0),W,H1,D,rot)
   // 退台二层
   box('plaster',h.wall,...local(-.18*s,H1+H2*.5+.08*s,-.06*s),W*.68,H2,D*.84,rot)
   // 露台木花架与三角梅
   const tx=local(.34*s,H1+.08*s,.04*s)
   box('stone',0xe8decb,tx[0],tx[1],tx[2],.48*s,.05*s,.76*s,rot)
   for(const px of [-.18,.18])for(const pz of [-.28,.28]){
    rod('wood',0x6c482e,local(.34*s+px*s,H1+.1*s,.04*s+pz*s),local(.34*s+px*s,H1+.62*s,.04*s+pz*s),.022*s)
   }
   for(let k=0;k<4;k++){
    rod('wood',0x6c482e,local(.16*s,H1+.62*s,(-0.26+k*.18)*s),local(.52*s,H1+.62*s,(-0.26+k*.18)*s),.018*s)
    leaf(k%2?0x45783a:0xd94e78,...local((.22+k*.09)*s,H1+.66*s,(-0.2+k*.14)*s),.12*s,.07*s,.11*s,rot)
   }
   addWindow(...local(-.32*s,.52*s,D*.5),rot,.21*s,.26*s,h.shutter,.3)
   addWindow(...local(.26*s,.52*s,D*.5),rot,.21*s,.26*s,h.shutter,.45)
   addWindow(...local(-.18*s,H1+.46*s,.36*s),rot,.2*s,.26*s,h.shutter,.2)
   // 背面细节与山墙侧窗
   addWindow(...local(-.24*s,H1+.45*s,-.42*s),rot+PI,.19*s,.24*s,h.shutter,.25)
   addWindow(...local(.22*s,.48*s,-D*.5),rot+PI,.2*s,.25*s,h.shutter,.3)
   addWindow(...local(-W*.5,.54*s,0),rot-PI/2,.16*s,.21*s,h.shutter,.2)
   addWindow(...local(W*.5,.52*s,0),rot+PI/2,.16*s,.21*s,h.shutter,.35)
   addGableRoof(...local(-.18*s,H1+H2+.08*s,-.06*s),rot,W*.68,D*.84,h.roof,.35)
   doorCoords.push([h.x,ty+H1+H2*.45,h.z])
  }else if(h.type==='C'){
   // C 型：临街拱廊咖啡屋/船屋 + 条纹遮阳棚
   const W=1.08*s,D=.82*s,H=1.32*s
   box('plaster',h.wall,...local(0,H*.5+.08*s,0),W,H,D,rot)
   // 底层拱廊暗门洞
   for(const ox of [-.24,.24]){
    box('stone',0xe6dcc8,...local(ox*s,.32*s,D*.5+.01),.34*s,.48*s,.04*s,rot)
    box('wood',0x462d1f,...local(ox*s,.29*s,D*.5+.03),.24*s,.42*s,.035*s,rot)
   }
   // 倾斜条纹帆布遮阳棚
   const qAw=new T.Quaternion().setFromAxisAngle(V(0,1,0),rot).multiply(new T.Quaternion().setFromAxisAngle(V(1,0,0),.42))
   for(let k=-3;k<=3;k++){
    box('fabric',k%2?0xf6efe0:h.awning,...local(k*.135*s,.63*s,D*.5+.18*s),.135*s,.03*s,.38*s,qAw)
   }
   // 二层朱丽叶小阳台与百叶窗
   addWindow(...local(-.25*s,1.0*s,D*.5),rot,.19*s,.27*s,h.shutter,.35)
   addWindow(...local(.25*s,1.0*s,D*.5),rot,.19*s,.27*s,h.shutter,.2)
   addBalcony(...local(0,.81*s,D*.5),rot,.52*s,.18*s)
   // 背面细节、山墙侧窗与落水管
   addWindow(...local(-.2*s,.94*s,-D*.5),rot+PI,.19*s,.24*s,h.shutter,.25)
   addWindow(...local(.2*s,.46*s,-D*.5),rot+PI,.19*s,.24*s,h.shutter,.4)
   addWindow(...local(W*.5,.92*s,0),rot+PI/2,.15*s,.22*s,h.shutter,.25)
   addWindow(...local(-W*.5,.92*s,0),rot-PI/2,.15*s,.22*s,h.shutter,.2)
   rod('iron',0x4f786c,local(-W*.5-.025,.08*s,D*.45),local(-W*.5-.025,H+.08*s,D*.45),.016*s)
   addGableRoof(...local(0,H+.08*s,0),rot,W,D,h.roof,.34)
   doorCoords.push([h.x,ty+H*.74,h.z])
  }else{
   // D 型：山顶钟楼小教堂（高台视觉重心）
   const W=1.08*s,D=1.28*s,H=1.18*s
   box('plaster',h.wall,...local(0,H*.5+.08*s,0),W,H,D,rot)
   // 正门与玫瑰花窗
   box('stone',0xddd2be,...local(0,.34*s,D*.5+.01),.38*s,.52*s,.05*s,rot)
   box('wood',0x4d3121,...local(0,.30*s,D*.5+.03),.26*s,.44*s,.04*s,rot)
   cyl('iron',0x3b4d5d,...local(0,.82*s,D*.5+.02),.16*s,.04*s,.16*s,new T.Quaternion().setFromAxisAngle(V(0,1,0),rot).multiply(new T.Quaternion().setFromAxisAngle(V(1,0,0),PI/2)))
   // 教堂背面完整立面（高窄拱窗 + 石扶壁）
   addWindow(...local(-.24*s,.62*s,-D*.5),rot+PI,.16*s,.38*s,h.shutter,.08)
   addWindow(...local(.24*s,.62*s,-D*.5),rot+PI,.16*s,.38*s,h.shutter,.08)
   for(const sx of [-.48,.48])box('stone',0xdcd1be,...local(sx*s,.48*s,-D*.5-.05),.12*s,.92*s,.14*s,rot)
   addGableRoof(...local(0,H+.08*s,0),rot,W,D,h.roof,.42)
   // 瘦高方形钟楼 + 拱形钟室 + 铜绿尖顶
   const bpos=local(.44*s,1.18*s,-.32*s)
   box('plaster',h.wall,bpos[0],bpos[1],bpos[2],.44*s,2.24*s,.44*s,rot)
   box('stone',0xe4dac6,bpos[0],bpos[1]+.75*s,bpos[2],.49*s,.06*s,.49*s,rot)
   // 钟室四向暗窗洞
   for(let k=0;k<4;k++){
    const wa=rot+k*PI/2
    box('iron',0x25323d,bpos[0]+sin(wa)*.225*s,bpos[1]+.92*s,bpos[2]+cos(wa)*.225*s,.14*s,.24*s,.04*s,wa)
   }
   box('stone',0xe4dac6,bpos[0],bpos[1]+1.13*s,bpos[2],.52*s,.06*s,.52*s,rot)
   B.add('copper-spire',gCone8,mCopper,0x498476,bpos[0],bpos[1]+1.46*s,bpos[2],.30*s,.62*s,.30*s,rot+PI/8)
   rod('iron',0xdca952,[bpos[0],bpos[1]+1.75*s,bpos[2]],[bpos[0],bpos[1]+1.98*s,bpos[2]],.016*s)
  }
 }

 // 村落间石阶小巷
 for(const [x0,z0,x1,z1] of [[-4.85,-2.85,-4.25,-4.85],[-1.15,-5.15,-1.28,-6.05],[2.42,-5.05,2.65,-5.95]]){
  const steps=9
  for(let j=0;j<steps;j++){
   const f=j/(steps-1),sx=lerp(x0,x1,f),sz=lerp(z0,z1,f),sy=coastTerrain(sx,sz).y
   box('stone',j%2?0xd7cdb8:0xc8bda7,sx,sy+.03,sz,.46,.08,.19,atan2(x1-x0,z1-z0))
  }
 }

 // 楼间晾衣绳（共享衣物几何体，带彩色衣物微风摆动动画）
 const laundryGroups=[]
 const gCloth=new T.BoxGeometry(.13,.16,.018)
 for(const [i0,i1] of [[0,1],[3,4],[4,5]]){
  const a=doorCoords[i0],b=doorCoords[i1]
  if(!a||!b)continue
  rod('wood',0x6c655c,a,b,.01)
  const items=[]
  const cols=[0xf6f0e6,0xe05242,0x4892b4,0xf2c95e,0x5e9c74]
  for(let k=1;k<=4;k++){
   const f=k/5
   const m=new T.Mesh(gCloth,new T.MeshStandardMaterial({color:cols[(i0+k)%cols.length],roughness:.9}))
   m.position.set(lerp(a[0],b[0],f),lerp(a[1],b[1],f)-.09,lerp(a[2],b[2],f))
   m.rotation.y=atan2(b[0]-a[0],b[2]-a[2])
   m.castShadow=true
   root.add(m);items.push({m,phase:k*1.3+i0})
  }
  laundryGroups.push(...items)
 }

 // ------------------------------------------------------------------
 // 5. 地中海植物（意大利柏树、伞松/橄榄树、海岸灌木）
 // ------------------------------------------------------------------
 for(const t of TREES){
  const ty=coastTerrain(t.x,t.z).y
  if(t.kind==='cypress'){
   // 瘦长分层柏树，底部木干深埋土中
   cyl('wood',0x5c3d28,t.x,ty+.18,t.z,.05,.55)
   for(let j=0;j<8;j++){
    const f=j/7,rr=lerp(.21,.05,f**1.35)*(0.85+0.25*sin(f*PI))
    leaf(j%2?0x2d5336:0x3d673e,t.x,ty+.36+f*t.h*.78,t.z,rr,.26,rr,j*.8)
   }
  }else{
   // 弯曲树干 + 丰满三层宽冠地中海伞松 + 树下橄榄灌丛
   const topX=t.x+.10,topZ=t.z-.06,topY=ty+t.h*.54
   rod('wood',0x6b4a32,[t.x,ty-.10,t.z],[topX,topY,topZ],.078)
   leaf(0x527a3e,t.x-.08,ty+.07,t.z+.1,.18,.11,.16,.4)
   leaf(0x648b44,t.x+.14,ty+.06,t.z-.08,.14,.09,.15,1.2)
   for(let j=0;j<4;j++){
    const ba=j*1.57+.35,bx=topX+sin(ba)*.36,bz=topZ+cos(ba)*.36,by=topY+.19
    rod('wood',0x6b4a32,[topX,topY-.1,topZ],[bx,by,bz],.036)
    for(let k=0;k<7;k++){
     const ca=k*.9+ba
     leaf(k%2?0x426f39:0x5f8942,bx+sin(ca)*.19,by+.09+rnd()*.11,bz+cos(ca)*.19,.26+rnd()*.08,.13,.24,ca)
    }
   }
   leaf(0x56803e,topX,topY+.34,topZ,.42,.15,.38,0)
  }
 }
 // 海岸低矮灌木花丛 + 右侧海崖角石块点缀
 for(let j=0;j<58;j++){
  const sx=rnd()*12.6-6.3,sz=rnd()*12.6-6.3
  const info=coastTerrain(sx,sz)
  if(info.depth>-0.08||distance(sx,sz)<1.08||info.y>2.38)continue
  if(sin(sx*1.8+sz*1.3)<.0)continue
  leaf(j%3?0x507c3e:0x719546,sx,info.y+.06,sz,.15+rnd()*.09,.09+rnd()*.05,.14+rnd()*.08,rnd()*6)
  if(j%5===0)leaf(0xe3627a,sx+.05,info.y+.13,sz+.03,.055,.045,.055,0)
  if(j%7===0)rock(0xa9a091,sx+.12,info.y-.02,sz-.1,.16,.11,.14,rnd()*6)
 }
 // 右侧台地边缘自然岩块群
 for(const [rx,rz,sc] of [[5.85,-4.95,.34],[6.12,-4.12,.28],[5.48,-3.35,.26],[6.22,-5.68,.32],[4.88,-5.95,.25]]){
  const ry=coastTerrain(rx,rz).y
  rock(0x9f9687,rx,ry-.06,rz,sc*1.4,sc*.8,sc*1.2,rx+rz)
 }

 // 刷新所有静态实例化批次
 B.flush()

 // ------------------------------------------------------------------
 // 6. 动态要素（纯时间函数 t，暂停定格、恢复零跳变）
 // ------------------------------------------------------------------
 // A. 中央港湾精修主帆船
 const sailboat=new T.Group();sailboat.name='coast-sailboat'
 const hullShape=new T.Mesh(new T.SphereGeometry(1,22,12),new T.MeshStandardMaterial({color:0x8c3c29,roughness:.7}))
 hullShape.scale.set(.56,.15,.21);hullShape.castShadow=true;sailboat.add(hullShape)
 const trim=new T.Mesh(new T.BoxGeometry(.96,.045,.34),new T.MeshStandardMaterial({color:0xf4ede0,roughness:.8}))
 trim.position.y=.08;sailboat.add(trim)
 const mast=new T.Mesh(new T.CylinderGeometry(.016,.022,1.32,10),mWood)
 mast.position.set(.04,.68,0);mast.castShadow=true;sailboat.add(mast)
 const boom=new T.Mesh(new T.CylinderGeometry(.012,.012,.58,8),mWood)
 boom.rotation.z=PI/2;boom.position.set(-.25,.24,0);sailboat.add(boom)
 // 主帆与前三角帆
 function addSail(pts,col){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(pts,3));g.computeVertexNormals()
  const m=new T.Mesh(g,new T.MeshStandardMaterial({color:col,side:T.DoubleSide,roughness:.88}))
  m.castShadow=true;sailboat.add(m)
 }
 addSail([.03,.24,0,-.49,.26,-.06,.03,1.26,0],0xfdf7ea)
 addSail([.06,.24,0,.48,.22,.05,.06,1.08,0],0xe36b3c)
 root.add(sailboat)

 // B. 2 艘系泊意式小渔船（Gozzo，蓝船紧靠木栈码头南侧，红船泊于港湾西侧）
 const boats=[]
 for(const [bx,bz,rot,col,phase] of [[.32,-.22,.22,0x2b6e91,0],[-.82,.72,.28,0xc94a36,2.1]]){
  const g=new T.Group()
  const h=new T.Mesh(new T.SphereGeometry(1,16,10),new T.MeshStandardMaterial({color:col,roughness:.68}))
  h.scale.set(.34,.10,.15);h.castShadow=true;g.add(h)
  const deck=new T.Mesh(new T.BoxGeometry(.54,.032,.22),mWood)
  deck.position.y=.05;g.add(deck)
  const seat=new T.Mesh(new T.BoxGeometry(.09,.03,.20),new T.MeshStandardMaterial({color:0xf3e8d2,roughness:.8}))
  seat.position.set(.05,.08,0);g.add(seat)
  root.add(g);boats.push({g,bx,bz,rot,phase})
 }

 // C. 6 只展翅海鸥（渐窄海鸥翼轮廓，纯函数盘旋与扇翅）
 const gullWingShape=new T.BufferGeometry()
 gullWingShape.setAttribute('position',new T.Float32BufferAttribute([
  0,0,.042, 0,0,-.042, .14,.025,.018,
  0,0,-.042, .14,.025,-.032, .14,.025,.018,
  .14,.025,.018, .14,.025,-.032, .27,-.01,-.015
 ],3))
 gullWingShape.computeVertexNormals()
 const gulls=[]
 for(let j=0;j<6;j++){
  const gull=new T.Group()
  const wMat=new T.MeshBasicMaterial({color:0xfcfbf6,side:T.DoubleSide})
  const wl=new T.Mesh(gullWingShape,wMat);wl.scale.x=-1;gull.add(wl)
  const wr=new T.Mesh(gullWingShape,wMat);gull.add(wr)
  const gb=new T.Mesh(new T.SphereGeometry(.032,6,5),wMat);gb.scale.set(1.6,.8,.8);gull.add(gb)
  root.add(gull)
  gulls.push({gull,wl,wr,rad:1.9+j*.58,height:3.6+rnd()*1.6,speed:.32+(j%3)*.11,phase:j*1.12})
 }

 // D. Sculta (Rust/WASM) 一体雕塑「一朵朵」立体浪花 + 水面羽化沫晕 + 晶亮飞溅水珠（纯时间函数 t）
 function buildWaveGeo(data){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(data.pos,3))
  if(data.nrm&&data.nrm.length===data.pos.length)g.setAttribute('normal',new T.Float32BufferAttribute(data.nrm,3))
  g.setIndex(data.idx)
  if(!g.attributes.normal)g.computeVertexNormals()
  g.computeBoundingBox()
  return {geo:g,maxY:data.maxY||g.boundingBox.max.y||.25}
 }
 const waveAData=buildWaveGeo(WAVE_A)
 const waveBData=buildWaveGeo(WAVE_B)

 const makeFoamMat=maxY=>new T.ShaderMaterial({
  clipping:true,
  transparent:true,
  depthWrite:false,
  side:T.DoubleSide,
  uniforms:{
   uClock:seaClock,
   uMaxY:{value:maxY},
   uSunDir:{value:V(-8.8,8.6,6.2).normalize()}
  },
  vertexShader:`#include <clipping_planes_pars_vertex>
  attribute float aFade;
  uniform float uMaxY;
  varying float vH;
  varying float vFade;
  varying vec3 vLocal;
  varying vec3 vN;
  varying vec3 vWorld;
  void main(){
   vLocal=position;
   vH=clamp(position.y/max(uMaxY,0.01),0.0,1.0);
   vFade=aFade;
   vec4 lp=vec4(position,1.0);
   vec3 ln=normal;
   #ifdef USE_INSTANCING
    lp=instanceMatrix*lp;
    ln=mat3(instanceMatrix)*ln;
   #endif
   vec4 wp=modelMatrix*lp;
   vWorld=wp.xyz;
   vN=normalize(mat3(modelMatrix)*ln);
   vec4 mvPosition=viewMatrix*wp;
   #include <clipping_planes_vertex>
   gl_Position=projectionMatrix*mvPosition;
  }`,
  fragmentShader:`#include <clipping_planes_pars_fragment>
  uniform float uClock;
  uniform vec3 uSunDir;
  varying float vH;
  varying float vFade;
  varying vec3 vLocal;
  varying vec3 vN;
  varying vec3 vWorld;
  void main(){
   #include <clipping_planes_fragment>
   vec3 n=normalize(gl_FrontFacing?vN:-vN);
   float ndl=dot(n,uSunDir);
   // 翼端柔和渐隐（彻底消除月牙饺子尖角硬切边）
   float wing=1.0-smoothstep(0.20,0.46,abs(vLocal.x));
   // 局部 + 世界双频柔和泡沫蕾丝噪声，营造碎裂蓬松水沫而非实心硬糖片
   float n1=0.5+0.5*sin(vLocal.x*16.0+vWorld.z*7.5+uClock*1.5)*cos(vLocal.z*19.0-vWorld.x*6.2-uClock*1.1);
   float n2=0.5+0.5*sin(vLocal.x*29.0-vLocal.z*24.0+vH*9.0+uClock*1.9);
   float lace=mix(n1,n2,0.42);
   // 下部水体透出细腻泡沫破洞，浪唇保留连续轻盈浪白
   float erode=smoothstep(0.16,0.68,lace+vH*0.58);
   // 柔和阳光包裹光照 + 薄荷绿海玻璃向洁白浪唇自然过渡
   float wrap=clamp(ndl*0.36+0.74,0.64,1.0);
   vec3 mintBase=vec3(0.28,0.88,0.88);
   vec3 aquaMid=vec3(0.72,0.96,0.98);
   vec3 crestWhite=vec3(1.0,1.0,1.0);
   vec3 col=mix(mintBase,aquaMid,smoothstep(0.05,0.62,vH+lace*0.18));
   col=mix(col,crestWhite,smoothstep(0.58,0.94,vH+lace*0.12));
   col*=mix(0.88,1.06,wrap);
   // 视角菲涅尔软化，边缘自然溶入海水
   vec3 viewDir=normalize(cameraPosition-vWorld);
   float ndv=abs(dot(n,viewDir));
   float edgeSoft=smoothstep(0.06,0.45,ndv)*0.32+0.68;
   float a=smoothstep(0.02,0.34,vH)*erode*wing*edgeSoft*0.72;
   a*=vFade;
   if(a<0.02)discard;
   gl_FragColor=vec4(col,clamp(a,0.0,0.70));
  }`
 })

 // 校验浪花完整包络（中心 + 左右翼端）均在方形水体安全界内且位于水体之上，杜绝戳出断面或硬切石墙
 function waveInWater(bx,bz,ang,s,minDepth){
  const cs=cos(ang),sn=sin(ang)
  for(const u of [-0.44*s,-0.22*s,0,0.22*s,0.44*s]){
   const wx=bx+u*cs,wz=bz-u*sn
   if(abs(wx)>6.32||abs(wz)>6.32)return false
   if(SEA_LEVEL-coastTerrain(wx,wz).y<minDepth)return false
  }
  return true
 }

 // 1) 外海精选 20 朵轻盈卷曲白浪花（严守边界内缩与最小间距 >= 0.96m，留出大片清澈松石蓝—钴蓝呼吸感）
 const waveAItems=[]
 for(let tries=0;tries<2200&&waveAItems.length<20;tries++){
  const bx=rnd()*12.2-6.1,bz=rnd()*12.2-6.1
  const s=.54+rnd()*.30
  const ang=atan2(bx,bz)
  if(calcHarbor(bx,bz)>0.18||!waveInWater(bx,bz,ang,s,0.12))continue
  if(waveAItems.some(w=>hypot(w.x-bx,w.z-bz)<0.96))continue
  waveAItems.push({x:bx,z:bz,ang,s,period:2.6+rnd()*1.2,phase:rnd()*TAU})
 }

 // 2) 外海拍礁/拍岸浪花冠（外推至礁石迎浪外缘与护堤外侧，严格检验翼端不切墙不戳断面）
 const waveBItems=[]
 for(const rf of REEF_CLUSTERS){
  if(calcHarbor(rf.x,rf.z)>0.45)continue
  const outAng=atan2(rf.x,rf.z)
  for(let k=0;k<3;k++){
   const ang=outAng+(k-1)*.85+(rnd()-.5)*.22
   const s=.50+rnd()*.24
   const rr=rf.r*1.16+rnd()*.14
   const bx=rf.x+sin(ang)*rr,bz=rf.z+cos(ang)*rr
   const ry=atan2(bx-rf.x,bz-rf.z)
   if(!waveInWater(bx,bz,ry,s,0.03))continue
   waveBItems.push({kind:'reef',x:bx,z:bz,ang:ry,s,period:2.1+rnd()*1.0,phase:rnd()*TAU})
  }
 }
 // 桥墩/外海护堤外侧精选拍岸浪花（严守完整包络不入墙、不出水界）
 for(const a of [0.16,0.52,0.82,1.30,1.72,2.18,4.95,5.38]){
  if(channelFactor(a)>.14)continue
  const s=.50+rnd()*.22
  const rr=pathRadius(a)+1.38
  const bx=rr*sin(a),bz=rr*cos(a)
  const ry=atan2(bx,bz)
  if(!waveInWater(bx,bz,ry,s,0.04))continue
  waveBItems.push({kind:'shore',x:bx,z:bz,ang:ry,s,period:2.2+rnd()*1.1,phase:rnd()*TAU})
 }

 const fadeA=new Float32Array(waveAItems.length)
 waveAData.geo.setAttribute('aFade',new T.InstancedBufferAttribute(fadeA,1))
 const waveAMesh=new T.InstancedMesh(waveAData.geo,makeFoamMat(waveAData.maxY),waveAItems.length)
 waveAMesh.name='coast-wave-a'
 waveAMesh.frustumCulled=false
 waveAMesh.renderOrder=5
 root.add(waveAMesh)

 const fadeB=new Float32Array(waveBItems.length)
 waveBData.geo.setAttribute('aFade',new T.InstancedBufferAttribute(fadeB,1))
 const waveBMesh=new T.InstancedMesh(waveBData.geo,makeFoamMat(waveBData.maxY),waveBItems.length)
 waveBMesh.name='coast-wave-b'
 waveBMesh.frustumCulled=false
 waveBMesh.renderOrder=5
 root.add(waveBMesh)

 // 3) 水面月牙形碎泡沫拖尾（去除规整青白圆碟/荷包蛋，改为沿 -Z 方向衰减打散的有机水纹）
 const allHalos=[...waveAItems,...waveBItems]
 const haloGeo=new T.PlaneGeometry(1,1).rotateX(-PI/2)
 const fadeHalo=new Float32Array(allHalos.length)
 haloGeo.setAttribute('aFade',new T.InstancedBufferAttribute(fadeHalo,1))
 const haloMat=new T.ShaderMaterial({
  clipping:true,
  transparent:true,
  depthWrite:false,
  side:T.DoubleSide,
  uniforms:{uClock:seaClock},
  vertexShader:`#include <clipping_planes_pars_vertex>
  attribute float aFade;
  varying vec2 vUv;
  varying float vFade;
  void main(){
   vUv=uv;vFade=aFade;
   vec4 lp=vec4(position,1.0);
   #ifdef USE_INSTANCING
    lp=instanceMatrix*lp;
   #endif
   vec4 mvPosition=viewMatrix*modelMatrix*lp;
   #include <clipping_planes_vertex>
   gl_Position=projectionMatrix*mvPosition;
  }`,
  fragmentShader:`#include <clipping_planes_pars_fragment>
  uniform float uClock;
  varying vec2 vUv;
  varying float vFade;
  void main(){
   #include <clipping_planes_fragment>
   vec2 p=(vUv-0.5)*2.0;
   // 沿局部 +Z 后方拖出轻盈弯曲月牙尾沫，无闭合外环
   float curve=p.x*p.x*0.65;
   float front=p.y+0.12-curve;
   float wake=smoothstep(-0.85,-0.15,front)*(1.0-smoothstep(0.0,0.48,front));
   float width=1.0-smoothstep(0.22,0.92,abs(p.x));
   float n=0.5+0.5*sin(p.x*11.5+p.y*9.0+uClock*1.2)*cos(p.x*7.2-p.y*13.0-uClock*0.9);
   float lace=smoothstep(0.32,0.78,n);
   float alpha=wake*width*lace*0.26*vFade;
   if(alpha<0.015)discard;
   vec3 col=mix(vec3(0.45,0.92,0.92),vec3(0.96,1.0,1.0),smoothstep(0.0,0.55,wake*lace));
   gl_FragColor=vec4(col,clamp(alpha,0.0,0.28));
  }`
 })
 const haloMesh=new T.InstancedMesh(haloGeo,haloMat,allHalos.length)
 haloMesh.name='coast-wave-halos'
 haloMesh.frustumCulled=false
 haloMesh.renderOrder=4
 root.add(haloMesh)

 // 4) 撞礁浪花同步跃起的细腻晶亮小水珠（支持裁剪平面）
 const dropBlossoms=waveBItems.filter(b=>b.kind==='reef')
 const dropsPer=3
 const dropMat=new T.MeshBasicMaterial({color:0xf4fdff,transparent:true,opacity:0.88,clippingPlanes:[]})
 const dropMesh=new T.InstancedMesh(new T.SphereGeometry(1,7,6),dropMat,dropBlossoms.length*dropsPer)
 dropMesh.name='coast-spray-drops'
 dropMesh.frustumCulled=false
 dropMesh.renderOrder=6
 root.add(dropMesh)
 const oSpray=new T.Object3D()

 return t=>{
  seaClock.value=t
  // 帆船沿港湾柔缓游弋与摇摆
  sailboat.position.set(1.05+.22*sin(.48*t),SEA_LEVEL+.06+.022*sin(1.9*t),.85+.18*cos(.48*t))
  sailboat.rotation.set(.055*sin(1.8*t),-.48+.18*sin(.48*t),.04*sin(2.1*t))
  // 系泊小渔船各自独立起伏
  for(const b of boats){
   b.g.position.set(b.bx,SEA_LEVEL+.04+.018*sin(1.7*t+b.phase),b.bz)
   b.g.rotation.set(.045*sin(1.5*t+b.phase),b.rot+.04*sin(.7*t+b.phase),.055*cos(1.9*t+b.phase))
  }
  // 海鸥盘旋与扇翅
  for(const gl of gulls){
   const a=t*gl.speed+gl.phase
   gl.gull.position.set(sin(a)*gl.rad,gl.height+.24*sin(a*2.2),cos(a)*gl.rad-.4)
   gl.gull.rotation.y=a+PI/2
   const flap=.38*sin(t*5.4+gl.phase*2.1)
   gl.wl.rotation.z=flap
   gl.wr.rotation.z=-flap
  }
  // 晾衣绳微风轻摆
  for(const item of laundryGroups){
   item.m.rotation.z=.09*sin(t*2.1+item.phase)
  }
  // 灯塔暖光轻柔脉动
  lanternMat.emissiveIntensity=1.0+.35*sin(t*1.9)

  // 更新外海卷曲白浪花（顺势抬升 -> 向前微倾卷曲 -> 柔和溶回海面）
  for(let i=0;i<waveAItems.length;i++){
   const b=waveAItems[i]
   const life=((t/b.period+b.phase/TAU)%1+1)%1
   const bloom=sin(life*PI)
   const fade=pow(bloom,0.65)
   const scX=b.s*(0.82+0.34*bloom)
   const scY=b.s*(0.16+0.56*pow(bloom,0.78))
   const scZ=b.s*(0.72+0.32*bloom)
   const drift=(life-.5)*0.42
   oSpray.position.set(b.x-sin(b.ang)*drift,SEA_LEVEL-0.012+0.022*bloom,b.z-cos(b.ang)*drift)
   oSpray.rotation.set(-0.14*(life-0.35),b.ang,0)
   oSpray.scale.set(scX,scY,scZ)
   oSpray.updateMatrix()
   waveAMesh.setMatrixAt(i,oSpray.matrix)
   fadeA[i]=fade

   // 同步水面淡雅羽化泡沫光晕
   const hSc=b.s*(0.78+0.44*life)
   oSpray.position.set(b.x-sin(b.ang)*(drift*0.85),SEA_LEVEL+0.022,b.z-cos(b.ang)*(drift*0.85))
   oSpray.rotation.set(0,b.ang,0)
   oSpray.scale.set(hSc*1.08,1,hSc*0.72)
   oSpray.updateMatrix()
   haloMesh.setMatrixAt(i,oSpray.matrix)
   fadeHalo[i]=bloom*0.65
  }
  waveAMesh.instanceMatrix.needsUpdate=true
  waveAData.geo.attributes.aFade.needsUpdate=true

  // 更新拍礁/拍岸飞卷浪花冠
  const hOff=waveAItems.length
  for(let i=0;i<waveBItems.length;i++){
   const b=waveBItems[i]
   const life=((t/b.period+b.phase/TAU)%1+1)%1
   const bloom=sin(life*PI)
   const fade=pow(bloom,0.58)
   const scX=b.s*(0.80+0.30*bloom)
   const scY=b.s*(0.18+0.64*pow(bloom,0.72))
   const scZ=b.s*(0.74+0.30*bloom)
   const drift=(life-.5)*0.18
   oSpray.position.set(b.x-sin(b.ang)*drift,SEA_LEVEL-0.010+0.028*bloom,b.z-cos(b.ang)*drift)
   oSpray.rotation.set(-0.18*(life-0.25),b.ang,0)
   oSpray.scale.set(scX,scY,scZ)
   oSpray.updateMatrix()
   waveBMesh.setMatrixAt(i,oSpray.matrix)
   fadeB[i]=fade

   const hSc=b.s*(0.78+0.42*life)
   oSpray.position.set(b.x-sin(b.ang)*(drift*0.7),SEA_LEVEL+0.024,b.z-cos(b.ang)*(drift*0.7))
   oSpray.rotation.set(0,b.ang,0)
   oSpray.scale.set(hSc*0.96,1,hSc*0.72)
   oSpray.updateMatrix()
   haloMesh.setMatrixAt(hOff+i,oSpray.matrix)
   fadeHalo[hOff+i]=bloom*0.72
  }
  waveBMesh.instanceMatrix.needsUpdate=true
  waveBData.geo.attributes.aFade.needsUpdate=true
  haloMesh.instanceMatrix.needsUpdate=true
  haloGeo.attributes.aFade.needsUpdate=true

  // 更新撞礁飞溅的细腻小水珠
  for(let i=0;i<dropBlossoms.length;i++){
   const b=dropBlossoms[i]
   const life=((t/b.period+b.phase/TAU)%1+1)%1
   for(let k=0;k<dropsPer;k++){
    const f=((life*1.2+k*.22)%1+1)%1
    const arc=sin(f*PI)
    const ang=b.ang+PI+(k-0.5)*.78
    const dist=.06+f*.24
    const sz=.020*b.s*arc
    oSpray.position.set(b.x+sin(ang)*dist,SEA_LEVEL+.06+arc*(.22+k*.06)*b.s,b.z+cos(ang)*dist)
    oSpray.rotation.set(0,0,0)
    oSpray.scale.setScalar(max(.001,sz))
    oSpray.updateMatrix()
    dropMesh.setMatrixAt(i*dropsPer+k,oSpray.matrix)
   }
  }
  dropMesh.instanceMatrix.needsUpdate=true
 }
}
