import {seasons} from './seasons.js'
import {sweep} from './sweep.js'
import {xuzhou,xuzhouTerrain,buildXuzhouCliff} from './xuzhou.js'
import {spring,springTerrain,buildSpringCliff} from './spring.js'
import {coast,coastTerrain,buildCoastCliff} from './coast.js'
import {edge} from './landscape.js'
import * as T from 'three'
import {distance,radius as pathRadius} from './route.js'
const names=['金色麦田','春日花园','海滨公路','秋日森林','冬日雪原','星空之夜','徐州印象']
const tones=['#2b4258','#5e84a8','#24759c','#92482a','#557793','#192366','#1c2b56']
const soil=[0,0x85af54,0xdac790,0xb56426,0xe4f6ff,0x244676,0x41605b]
const sunPos=[[-10,7,-4],[-8.5,9.2,6],[-8.8,8.6,6.2],[-10,7,-4],[-10,7,-4],[-10,7,-4],[-9,10,5]]
const hemiTop=[0xd3e5ff,0xdbeeff,0xbfe6ff,0xd3e5ff,0xd3e5ff,0xd3e5ff,0x5c7ec9]
const hemiGround=[0xf2ad89,0xf4cfc2,0xe8c195,0xf2ad89,0xf2ad89,0xf2ad89,0x3e3a4c]
const {sin,cos,PI}=Math
export function worlds(scene,sun,landscape,camera){
 const island=new T.Group(),summer=new T.Group()
 scene.add(island);island.add(summer)
 const before=new Set(scene.children)
 const {height,groundMesh,cliffMesh,weather}=landscape(scene,sun)
 for(const m of [...scene.children])if(!before.has(m)&&!m.isLight){
  (m===groundMesh||!m.isInstancedMesh&&m.isMesh&&!m.isPoints?island:summer).add(m)
 }
 const g=groundMesh.geometry,original=g.attributes.color,vertices=g.attributes.position
 const originalCliff=cliffMesh?.geometry

 const hemi=scene.children.find(x=>x.isHemisphereLight),rim=scene.children.at(-1)
 const panel=document.querySelector('nav'),select=document.querySelector('select'),label=document.querySelector('small')
 let active=-1,desired=0,elapsed=1,previous=0,lastAnimTime=-1,lastActive=-1,lastPrev=-1
 const qsTime=globalThis.location?.search?.match(/[?&]t=([0-9.]+)/)
 let time=qsTime?parseFloat(qsTime[1])||0:0
 const buttons=names.map((name,i)=>{
  let b=document.createElement('button');b.textContent=name;b.onclick=()=>choose(i);panel.append(b)
  select.add(new Option(name,i));return b
 })
 function choose(i){
  desired=i;select.value=i;buttons.forEach((b,j)=>b.setAttribute('aria-pressed',j===i))

 }
 select.onchange=()=>choose(+select.value)

 const advance=sweep(groundMesh,summer,cliffMesh)
 const cache=new Map([[0,{isSummer:true,geometry:g,cliffGeometry:originalCliff,extra:new T.Group(),animate:()=>{}}]])
 const ridge=(x,z)=>T.MathUtils.smoothstep(distance(x,z),.92,2.04)*2.18*Math.exp(-((x+5.25)**2/3.6+(z+5.1)**2/4.3))
 function prepare(i){
  if(cache.has(i))return cache.get(i)
  const extra=new T.Group()
  let seed=73+i
  const rnd=()=> (seed=seed*16807%2147483647)/2147483647
  const snow=new T.Color(0xb7d2ea),colors=original.clone(),tint=new T.Color(soil[i]),c=new T.Color()
  const geometry=g.clone(),vertices=geometry.attributes.position
  const lakes=i===5?[[.54,.59,1.35,.93]]:[]
  for(let j=0;j<vertices.count;j++){
   let x=vertices.getX(j),z=vertices.getZ(j),d=distance(x,z)
   if(i===1){
    const info=springTerrain(x,z)
    vertices.setY(j,info.y)
    colors.setXYZ(j,info.color.r,info.color.g,info.color.b)
    continue
   }
   if(i===2){
    const info=coastTerrain(x,z)
    vertices.setY(j,info.y)
    colors.setXYZ(j,info.color.r,info.color.g,info.color.b)
    continue
   }
   if(i===6){
    const info=xuzhouTerrain(x,z)
    vertices.setY(j,info.y)
    colors.setXYZ(j,info.color.r,info.color.g,info.color.b)
    continue
   }
   for(let [u,v,w,h] of lakes){
    const radius=Math.hypot((x-u)/w,(z-v)/h)
    if(radius<1.2){
     const shore=T.MathUtils.smoothstep(radius,.84,1.02)
     const base=vertices.getY(j),level=i===5?.78:.81
     vertices.setY(j,T.MathUtils.lerp(level-.31+.39*shore,base,T.MathUtils.smoothstep(radius,1.02,1.2)))
    }
   }
   c.fromBufferAttribute(original,j)
   if(i===4)c.lerp(snow,.63)
   c.lerp(tint,T.MathUtils.smoothstep(d,.61,.98)).multiplyScalar(.91+.13*rnd()+.09*sin(x*2+sin(z*3)))
   colors.setXYZ(j,c.r,c.g,c.b)
  }
  vertices.needsUpdate=true;geometry.computeVertexNormals()
  geometry.setAttribute('color',colors)

  const cliffGeometry=i===1&&originalCliff?buildSpringCliff(originalCliff,edge):i===2&&originalCliff?buildCoastCliff(originalCliff,edge):i===6&&originalCliff?buildXuzhouCliff(originalCliff,edge):originalCliff
  const animate=i===1?spring(extra,height,rnd,edge):i===6?xuzhou(extra,height,rnd,edge):i===2?coast(extra,height,rnd,edge):seasons(i,extra,height,rnd)
  const state={geometry,cliffGeometry,extra,animate}
  cache.set(i,state);return state
 }
 let current,lighting
 function show(i){
  const state=prepare(i)
  if(current===state)return
  if(current)island.remove(current.extra)
  current=state;island.add(state.extra);groundMesh.geometry=state.geometry;if(cliffMesh&&state.cliffGeometry)cliffMesh.geometry=state.cliffGeometry;summer.visible=i===0
  lighting={
   color:sun.color.clone(),sun:sun.intensity,sky:hemi.intensity,rim:rim?.intensity??1.25,
   sunPos:sun.position.clone(),
   hemiCol:hemi.color.clone(),hemiGnd:hemi.groundColor.clone()
  }
  sun.color.set([0xffe2ad,0xfff0dd,0xffe9c2,0xffc57b,0xe0ebff,0x92adff,0x9ec0ff][i])
  sun.intensity=[3.05,3.15,3.25,3,2.4,1.45,1.85][i]
  hemi.intensity=i===5?.68:i===6?1.04:i===1?1.56:i===2?1.52:1.48
  const toRim=i===5?.43:i===1?1.20:i===2?1.15:i===6?.95:1.25
  if(rim)rim.intensity=toRim
  lighting.to={
   color:sun.color.clone(),sun:sun.intensity,sky:hemi.intensity,rim:toRim,
   sunPos:new T.Vector3(...sunPos[i]),
   hemiCol:new T.Color(hemiTop[i]),hemiGnd:new T.Color(hemiGround[i])
  }

 }
 const pending=[6,1,2,3,4,5]
 function warm(){
  if(!pending.length)return
  const next=()=>{prepare(pending.shift());warm()}
  if(globalThis.requestIdleCallback)requestIdleCallback(next,{timeout:800})
  else if(typeof window!=='undefined')setTimeout(next,140)
 }
 const instantInit=globalThis.location?.search?.includes('instant=1')
 const qsSweep=globalThis.location?.search?.match(/sweep=([0-9.]+)/)
 const fixedSweep=qsSweep?Math.max(0,Math.min(1,parseFloat(qsSweep[1]))):null
 warm();choose(0)
 return (dt,bike,real)=>{
  if(bike.parent!==island)island.add(bike)
  if(active<0||elapsed>1&&desired!==active){
   previous=active;active=desired;prepare(active)
   elapsed=previous<0||instantInit||globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches?1:0
   label.textContent=names[active]+' · 拖动旋转视角'
  }
  time+=dt
  const sweepProg=fixedSweep!==null&&previous>=0&&active!==previous?fixedSweep:Math.min(1,elapsed)
  const changed=active!==lastActive||previous!==lastPrev||time!==lastAnimTime
  if(active===0||previous===0&&sweepProg<1)weather(dt,bike)
  if(changed){
   if(sweepProg<1)prepare(previous).animate(time)
   prepare(active).animate(time)
   lastAnimTime=time;lastActive=active;lastPrev=previous
  }
  show(active)
  const progress=sweepProg
  advance(camera,cache.get(previous),cache.get(active),progress)
  const mix=k=>T.MathUtils.lerp(lighting[k],lighting.to[k],progress)
  sun.color.lerpColors(lighting.color,lighting.to.color,progress)
  sun.position.lerpVectors(lighting.sunPos,lighting.to.sunPos,progress)
  hemi.color.lerpColors(lighting.hemiCol,lighting.to.hemiCol,progress)
  hemi.groundColor.lerpColors(lighting.hemiGnd,lighting.to.hemiGnd,progress)
  sun.intensity=mix('sun');hemi.intensity=mix('sky');if(rim)rim.intensity=mix('rim')
  const stepDur=elapsed<1&&desired!==active?.18:2.65
  elapsed=elapsed>=1?2:Math.min(1,elapsed+real/stepDur)
  return {progress,old:tones[previous]||tones[active],next:tones[active]}
 }
}
