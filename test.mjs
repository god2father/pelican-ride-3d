import assert from 'node:assert/strict'
import * as T from 'three'
import {landscape} from './landscape.js'
import {worlds} from './worlds.js'
import {ride,radius as pathRadius,slope} from './route.js'
import {SEA_LEVEL,coastObstacles,coastTerrain} from './coast.js'
import {LAKE_LEVEL,xuzhouObstacles,xuzhouTerrain} from './xuzhou.js'
import {POND_LEVEL,springObstacles,springTerrain} from './spring.js'

const el=()=>({add(){},append(){},setAttribute(){}})
const ui={nav:el(),select:el(),small:el()}
globalThis.document={createElement:el,querySelector:k=>ui[k],body:{style:{}}}
globalThis.Option=class{}

const scene=new T.Scene(),sun=new T.DirectionalLight(),cam=new T.PerspectiveCamera(45,16/9,.1,100)
scene.add(sun,new T.HemisphereLight())
let update=worlds(scene,sun,landscape,cam),bike=new T.Group()

for(let i of [0,1,2,3,4,5,6,0]){
 ui.select.value=i;ui.select.onchange()
 for(let j=0;j<62;j++)update(.05,bike,.05)
 const group=scene.children[2].children.at(-1)
 assert.ok(ui.small.textContent.startsWith(['金色麦田','春日花园','海滨公路','秋日森林','冬日雪原','星空之夜','徐州印象'][i]))
  let foundSea=false,foundWalls=false,foundIronOrb=false,foundXzLake=false,foundSpPond=false,seaClock=null,wallClock=null
  group.traverse(m=>{
   if(m.isInstancedMesh)assert.ok(m.instanceMatrix.array.every(Number.isFinite))
   if(i===1){
    if(m.name==='spring-pond'){
     foundSpPond=true
     assert.equal(m.material.clipping,true,'spring-pond 必须启用 clipping')
     assert.ok(m.geometry.attributes.aDepth.array.every(Number.isFinite))
     assert.ok(m.geometry.attributes.position.array.every((v,idx)=>idx%3!==1||Math.abs(v-POND_LEVEL)<1e-6))
    }
   }else if(i===2){
    if(m.isInstancedMesh&&m.name==='coast-iron-orb')foundIronOrb=true
    if(m.isInstancedMesh&&m.name==='coast-iron-c'){
     // 确保铸铁细柱/路灯没有因漏传 sz 而变成 1 米宽的黑色矩形片
     const v=new T.Vector3(),q=new T.Quaternion(),s=new T.Vector3()
     for(let k=0;k<m.count;k++){
      const mat=new T.Matrix4().fromArray(m.instanceMatrix.array,k*16)
      mat.decompose(v,q,s)
      assert.ok(s.x<0.45&&s.z<0.45,`coast-iron-c 柱体缩放异常: idx=${k} scale=(${s.x.toFixed(3)},${s.y.toFixed(3)},${s.z.toFixed(3)})`)
     }
    }
    if(m.name==='coast-sea'){
     foundSea=true
     seaClock=m.material.uniforms?.clock
     assert.equal(m.material.clipping,true,'coast-sea 必须启用 clipping')
     assert.ok(m.geometry.attributes.aDepth.array.every(Number.isFinite))
     assert.ok(m.geometry.attributes.aShore&&m.geometry.attributes.aHarbor,'coast-sea 缺少拍岸浪距离场属性')
     assert.ok(m.geometry.attributes.position.array.every((v,idx)=>idx%3!==1||Math.abs(v-SEA_LEVEL)<1e-6))
    }
    if(m.name==='coast-sea-walls'){
     foundWalls=true
     wallClock=m.material.uniforms?.clock
     assert.equal(m.material.clipping,true,'coast-sea-walls 必须启用 clipping')
     assert.ok(m.material.clippingPlanes?.length===1,'coast-sea-walls 必须绑定裁剪平面')
     assert.ok(m.geometry.attributes.aTop&&m.geometry.attributes.aDepth&&m.geometry.attributes.aShore&&m.geometry.attributes.aHarbor,'coast-sea-walls 缺少海浪同步属性')
    }
   }else if(i===6){
    if(m.name==='xuzhou-lake'){
     foundXzLake=true
     assert.equal(m.material.clipping,true,'xuzhou-lake 必须启用 clipping')
     assert.ok(m.geometry.attributes.aDepth.array.every(Number.isFinite))
     assert.ok(m.geometry.attributes.position.array.every((v,idx)=>idx%3!==1||Math.abs(v-LAKE_LEVEL)<1e-6))
    }
   }else if(m.geometry?.type==='CircleGeometry'){
    const lake=[m.position.x,m.position.y,m.position.z,m.scale.x,m.scale.y]
    assert.deepEqual(lake,({5:[.54,.78,.59,1.35,.93]})[i])
   }
  })
  if(i===1){
   assert.ok(foundSpPond,'春日花园缺少独立水平锦鲤池 spring-pond')
  }
  if(i===2){
   assert.ok(foundSea,'海滨公路缺少独立水平海面 coast-sea')
   assert.ok(foundWalls,'海滨公路缺少水体断面壁 coast-sea-walls')
   assert.ok(foundIronOrb,'海滨公路缺少灯塔顶球 coast-iron-orb（batcher 键冲突回归）')
   assert.ok(seaClock&&seaClock===wallClock,'海滨海面与水墙必须共享同一 clock uniform 以同步海浪')
  }
  if(i===6){
   assert.ok(foundXzLake,'徐州印象缺少独立水平云龙湖 xuzhou-lake')
  }
 console.log('OK',ui.small.textContent)
}

// 验证暂停定格：时间 dt=0 时所有动态对象位置保持不变（含帆船、Sculta 立体浪花、沫晕与飞溅水珠）
ui.select.value=2;ui.select.onchange()
for(let j=0;j<62;j++)update(.05,bike,.05)
const coastGroup=scene.children[2].children.at(-1)
const sail=coastGroup.getObjectByName('coast-sailboat')
const waveA=coastGroup.getObjectByName('coast-wave-a')
const waveB=coastGroup.getObjectByName('coast-wave-b')
const waveHalos=coastGroup.getObjectByName('coast-wave-halos')
const sprayDrops=coastGroup.getObjectByName('coast-spray-drops')
assert.ok(sail,'海滨公路缺少主帆船')
assert.ok(waveA&&waveA.count>=12&&waveA.material.clipping===true,'海滨公路缺少 Sculta 外海浪花 coast-wave-a 或未启用 clipping')
assert.ok(waveB&&waveB.count>=8&&waveB.material.clipping===true,'海滨公路缺少 Sculta 拍礁浪花 coast-wave-b 或未启用 clipping')
assert.ok(waveHalos&&waveHalos.material.clipping===true,'海滨公路缺少水面羽化沫晕 coast-wave-halos 或未启用 clipping')
assert.ok(sprayDrops&&sprayDrops.count>=12,'海滨公路缺少撞礁飞溅水珠 coast-spray-drops')
const p0=sail.position.clone()
const a0=waveA.instanceMatrix.array.slice(0,16),fa0=Array.from(waveA.geometry.attributes.aFade.array)
const b0=waveB.instanceMatrix.array.slice(0,16),fb0=Array.from(waveB.geometry.attributes.aFade.array)
const h0=waveHalos.instanceMatrix.array.slice(0,16),fh0=Array.from(waveHalos.geometry.attributes.aFade.array)
const d0=sprayDrops.instanceMatrix.array.slice(0,16)
const seaMeshObj=coastGroup.getObjectByName('coast-sea')
const c0=seaMeshObj.material.uniforms.clock.value
update(0,bike,.05)
assert.ok(sail.position.distanceTo(p0)<1e-9,'暂停后海滨帆船仍发生位移')
assert.equal(seaMeshObj.material.uniforms.clock.value,c0,'暂停后 seaClock 仍推进')
assert.deepEqual(Array.from(waveA.instanceMatrix.array.slice(0,16)),Array.from(a0),'暂停后 coast-wave-a 仍发生位移')
assert.deepEqual(Array.from(waveA.geometry.attributes.aFade.array),fa0,'暂停后 coast-wave-a aFade 仍变化')
assert.deepEqual(Array.from(waveB.instanceMatrix.array.slice(0,16)),Array.from(b0),'暂停后 coast-wave-b 仍发生位移')
assert.deepEqual(Array.from(waveB.geometry.attributes.aFade.array),fb0,'暂停后 coast-wave-b aFade 仍变化')
assert.deepEqual(Array.from(waveHalos.instanceMatrix.array.slice(0,16)),Array.from(h0),'暂停后 coast-wave-halos 仍发生位移')
assert.deepEqual(Array.from(waveHalos.geometry.attributes.aFade.array),fh0,'暂停后 coast-wave-halos aFade 仍变化')
assert.deepEqual(Array.from(sprayDrops.instanceMatrix.array.slice(0,16)),Array.from(d0),'暂停后 coast-spray-drops 仍发生位移')
// 校验所有浪花实例位置严守方形水体边界内
const tmpV=new T.Vector3(),tmpQ=new T.Quaternion(),tmpS=new T.Vector3(),tmpM=new T.Matrix4()
for(const [nm,wm] of [['coast-wave-a',waveA],['coast-wave-b',waveB]]){
 for(let k=0;k<wm.count;k++){
  tmpM.fromArray(wm.instanceMatrix.array,k*16).decompose(tmpV,tmpQ,tmpS)
  assert.ok(Math.abs(tmpV.x)<6.42&&Math.abs(tmpV.z)<6.42,`${nm}[${k}] 超出水体断面安全界: (${tmpV.x.toFixed(2)}, ${tmpV.z.toFixed(2)})`)
 }
}
update(.25,bike,.05)
assert.ok(sail.position.distanceTo(p0)>1e-4,'恢复后海滨帆船应继续运动')
assert.ok(seaMeshObj.material.uniforms.clock.value>c0,'恢复后 seaClock 应推进')
assert.notDeepEqual(Array.from(waveA.geometry.attributes.aFade.array),fa0,'恢复后 coast-wave-a 应继续起伏')
assert.notDeepEqual(Array.from(waveB.geometry.attributes.aFade.array),fb0,'恢复后 coast-wave-b 应继续起伏')
console.log(`OK 海滨暂停定格与恢复连续（Sculta 浪花 A=${waveA.count}, B=${waveB.count}, Halos=${waveHalos.count}, Drops=${sprayDrops.count}）`)

// 骑行接地、边界与障碍零穿插校验（4 与 36 km/h 各 2 圈，采样 >= 1200 个位置）
const testBike=new T.Group()
testBike.scale.setScalar(.85)
const obstacles=coastObstacles()
let samples=0
for(const speed of [4,36]){
 let s=0
 const step=speed===4?.055:.095
 const totalLen=2*27.5
 while(s<totalLen){
  ride(testBike,s)
  const {x,z}=testBike.position
  // 整车包围盒必须在悬浮地块 [-7, 7] 内
  assert.ok(Math.abs(x)<5.8&&Math.abs(z)<5.8,`车辆接近或超出边界 (${x.toFixed(2)}, ${z.toFixed(2)})`)
  // 验证前后轮接地（沿车体轴向 ±1.3175 偏移）
  const dir=new T.Vector3(1,0,0).applyEuler(testBike.rotation)
  const back=testBike.position.clone().addScaledVector(dir,-1.3175)
  const front=testBike.position.clone().addScaledVector(dir,1.3175)
  assert.ok(Math.abs(back.y-0.012-slope(back.x,back.z))<.02,'后轮未贴合路面高度')
  assert.ok(Math.abs(front.y-0.012-slope(front.x,front.z))<.02,'前轮未贴合路面高度')
  // 检查道路走廊半宽 0.85 与所有房屋/灯塔/树干零穿插
  for(const ob of obstacles){
   const d=Math.hypot(x-ob.x,z-ob.z)
   assert.ok(d>ob.r+.52,`车辆与 ${ob.kind} 发生穿插 (d=${d.toFixed(2)}, min=${(ob.r+.52).toFixed(2)})`)
  }
  s+=step;samples++
 }
}
// 检查全环路非水道口地表高程与 slope 一致，且全路高于海平面
for(let i=0;i<360;i++){
 const a=i*Math.PI/180,r=pathRadius(a),x=r*Math.sin(a),z=r*Math.cos(a)
 const sy=slope(x,z)
 assert.ok(sy>SEA_LEVEL+.25,`道路最低处距海面净空不足: a=${a.toFixed(2)} y=${sy.toFixed(3)}`)
 const info=coastTerrain(x,z)
 if(info.channelMask<.05){
  assert.ok(Math.abs(info.y-sy)<.025,`非水道口路面偏离 slope: a=${a.toFixed(2)}`)
 }
}
// 海滨物件互检：校验所有树木处于干陆、不穿插灯塔且不与房屋重叠
const lhOb=obstacles.find(o=>o.kind==='lighthouse')
const houseObs=obstacles.filter(o=>o.kind.startsWith('house-'))
for(const tr of obstacles.filter(o=>o.kind.startsWith('tree-'))){
 assert.ok(coastTerrain(tr.x,tr.z).depth<-0.15,`树木未落在干陆上: (${tr.x},${tr.z})`)
 assert.ok(Math.hypot(tr.x-lhOb.x,tr.z-lhOb.z)>1.75,`树木过于接近或穿插灯塔: (${tr.x},${tr.z})`)
 for(const h of houseObs){
  assert.ok(Math.hypot(tr.x-h.x,tr.z-h.z)>h.r+tr.r,`树木与房屋 ${h.kind} 重叠: (${tr.x},${tr.z})`)
 }
}
console.log(`OK 骑行接地、边界与障碍零穿插 (${samples} samples)`)

// 验证快速连点收敛：0 -> 1 -> 3 -> 2 最终稳定落在海滨公路且标题一致
ui.select.value=0;ui.select.onchange()
for(let j=0;j<62;j++)update(.05,bike,.05)
for(const idx of [1,3,2]){
 ui.select.value=idx;ui.select.onchange()
 update(.05,bike,.05)
}
for(let j=0;j<70;j++)update(.05,bike,.05)
assert.ok(ui.small.textContent.startsWith('海滨公路'),`快速连点后应落在海滨公路，实际为: ${ui.small.textContent}`)
console.log('OK 快速连点切换收敛至最后目标主题')

// 验证 prefers-reduced-motion: reduce 立即切换
globalThis.matchMedia=q=>({matches:q.includes('prefers-reduced-motion')})
ui.select.value=6;ui.select.onchange()
const reducedTr=update(.05,bike,.05)
assert.equal(reducedTr.progress,1,'减少动态效果模式下应立即完成切换')
assert.ok(ui.small.textContent.startsWith('徐州印象'),'减少动态效果模式下标题应立即更新为徐州印象')
delete globalThis.matchMedia
console.log('OK prefers-reduced-motion 立即切换')

// 徐州印象专项校验：暂停定格 + 环湖路接地与地标零穿插
ui.select.value=6;ui.select.onchange()
for(let j=0;j<62;j++)update(.05,bike,.05)
const xzGroup=scene.children[2].children.at(-1)
const xzBoat=xzGroup.getObjectByName('xuzhou-boat')
assert.ok(xzBoat,'徐州印象缺少画舫游船')
const bp0=xzBoat.position.clone()
update(0,bike,.05)
assert.ok(xzBoat.position.distanceTo(bp0)<1e-9,'暂停后徐州画舫仍发生位移')
update(.2,bike,.05)
assert.ok(xzBoat.position.distanceTo(bp0)>1e-4,'恢复后徐州画舫应继续巡游')
const xzObs=xuzhouObstacles()
let xzSamples=0
for(let i=0;i<360;i++){
 const a=i*Math.PI/180,r=pathRadius(a),x=r*Math.sin(a),z=r*Math.cos(a)
 const sy=slope(x,z)
 assert.ok(sy>LAKE_LEVEL+.18,`徐州道路距云龙湖净空不足: a=${a.toFixed(2)} y=${sy.toFixed(3)}`)
 assert.ok(Math.abs(xuzhouTerrain(x,z).y-sy)<.025,`徐州路面偏离 slope: a=${a.toFixed(2)}`)
 for(const ob of xzObs){
  const d=Math.hypot(x-ob.x,z-ob.z)
  assert.ok(d>ob.r+.42,`徐州道路与 ${ob.kind} 发生穿插 (d=${d.toFixed(2)}, min=${(ob.r+.42).toFixed(2)})`)
 }
 xzSamples++
}
console.log(`OK 徐州印象暂停定格、湖面净空与地标零穿插 (${xzSamples} samples)`)

// 春日花园专项校验：暂停定格 + 锦鲤与花瓣恢复连续 + 环园路净空与障碍零穿插
ui.select.value=1;ui.select.onchange()
for(let j=0;j<62;j++)update(.05,bike,.05)
const spGroup=scene.children[2].children.at(-1)
const spKoi=spGroup.getObjectByName('spring-koi')
const spPetals=spGroup.getObjectByName('spring-petals')
assert.ok(spKoi&&spKoi.children.length===8,'春日花园缺少 8 条锦鲤')
assert.ok(spPetals,'春日花园缺少樱花花瓣粒子')
const kp0=spKoi.children[0].position.clone()
update(0,bike,.05)
assert.ok(spKoi.children[0].position.distanceTo(kp0)<1e-9,'暂停后春日锦鲤仍发生位移')
update(.2,bike,.05)
assert.ok(spKoi.children[0].position.distanceTo(kp0)>1e-4,'恢复后春日锦鲤应继续游动')
const spObs=springObstacles()
let spSamples=0
for(let i=0;i<360;i++){
 const a=i*Math.PI/180,r=pathRadius(a),x=r*Math.sin(a),z=r*Math.cos(a)
 const sy=slope(x,z)
 assert.ok(sy>POND_LEVEL+.14,`春日道路距锦鲤池净空不足: a=${a.toFixed(2)} y=${sy.toFixed(3)}`)
 assert.ok(Math.abs(springTerrain(x,z).y-sy)<.025,`春日路面偏离 slope: a=${a.toFixed(2)}`)
 for(const ob of spObs){
  const d=Math.hypot(x-ob.x,z-ob.z)
  assert.ok(d>ob.r+.42,`春日道路与 ${ob.kind} 发生穿插 (d=${d.toFixed(2)}, min=${(ob.r+.42).toFixed(2)})`)
 }
 spSamples++
}
console.log(`OK 春日花园暂停定格、池面净空与地标零穿插 (${spSamples} samples)`)
