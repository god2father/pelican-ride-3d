import {seasons} from './seasons.js'
import {sweep} from './sweep.js'
import {xuzhou} from './xuzhou.js'
import * as T from 'three'
import {distance,radius as pathRadius} from './route.js'
const names=['金色麦田','春日花园','海滨公路','秋日森林','冬日雪原','星空之夜','徐州印象']
const tones=['#2b4258','#906579','#3087a6','#92482a','#557793','#192366','#364982']
const soil=[0,0x85af54,0xdac790,0xb56426,0xe4f6ff,0x244676,0x41605b]
const {sin,cos,PI}=Math
export function worlds(scene,sun,landscape,camera){
 const island=new T.Group(),summer=new T.Group()
 scene.add(island);island.add(summer)
 const before=new Set(scene.children)
 const {height,groundMesh,weather}=landscape(scene,sun)
 for(const m of [...scene.children])if(!before.has(m)&&!m.isLight){
  (m===groundMesh||!m.isInstancedMesh&&m.isMesh&&!m.isPoints?island:summer).add(m)
 }
 const g=groundMesh.geometry,original=g.attributes.color,vertices=g.attributes.position

 const hemi=scene.children.find(x=>x.isHemisphereLight),rim=scene.children.at(-1)
 const panel=document.querySelector('nav'),select=document.querySelector('select'),label=document.querySelector('small')
 let active=-1,desired=0,elapsed=1,time=0,previous=0
 const buttons=names.map((name,i)=>{
  let b=document.createElement('button');b.textContent=name;b.onclick=()=>choose(i);panel.append(b)
  select.add(new Option(name,i));return b
 })
 function choose(i){
  desired=i;select.value=i;buttons.forEach((b,j)=>b.setAttribute('aria-pressed',j===i))

 }
 select.onchange=()=>choose(+select.value)

 const advance=sweep(groundMesh,summer)
 const cache=new Map([[0,{isSummer:true,geometry:g,extra:new T.Group(),animate:()=>{}}]])
 const ridge=(x,z)=>T.MathUtils.smoothstep(distance(x,z),.92,2.04)*2.18*Math.exp(-((x+5.25)**2/3.6+(z+5.1)**2/4.3))
 function prepare(i){
  if(cache.has(i))return cache.get(i)
  const extra=new T.Group()
  let seed=73+i
  const rnd=()=> (seed=seed*16807%2147483647)/2147483647
  const snow=new T.Color(0xb7d2ea),colors=original.clone(),tint=new T.Color(soil[i]),c=new T.Color()
  const geometry=g.clone(),vertices=geometry.attributes.position
  const lakes=i===1?[[.07,.47,1.63,.76]]:i===6?[[.16,.16,2.56,2.28]]:i===2?[[0,0,2.38,2.23]]:i===5?[[.54,.59,1.35,.93]]:[]
  for(let j=0;j<vertices.count;j++){
   let x=vertices.getX(j),z=vertices.getZ(j),d=distance(x,z)
   for(let [u,v,w,h] of lakes){
    const radius=Math.hypot((x-u)/w,(z-v)/h)
    if(radius<1.2){
     const shore=T.MathUtils.smoothstep(radius,.84,1.02)
     const base=vertices.getY(j),level=i===1?.73:i===2||i===5?.78:.81
     vertices.setY(j,T.MathUtils.lerp(level-.31+.39*shore,base,T.MathUtils.smoothstep(radius,1.02,1.2)))
    }
   }
   c.fromBufferAttribute(original,j)
   if(i===6&&d>.92&&x<0&&z<0)vertices.setY(j,vertices.getY(j)+ridge(x,z))
   if(i===4)c.lerp(snow,.63)
   c.lerp(tint,T.MathUtils.smoothstep(d,.61,.98)).multiplyScalar(.91+.13*rnd()+.09*sin(x*2+sin(z*3)))
   if(i===2){
    const shore=Math.hypot(x,z)-pathRadius(Math.atan2(x,z))+.115*sin(z*4+x)
    if(shore>1.16){
     const depth=T.MathUtils.smoothstep(shore,1.18,1.65)
     const coast=new T.Color(0x49dfce).lerp(new T.Color(0x006696),T.MathUtils.smoothstep(shore,1.55,3.3))
     c.lerp(coast,depth).lerp(new T.Color(0xfff8cd),.85*Math.exp(-(((shore-1.49)*13)**2)))
    }
   }
   colors.setXYZ(j,c.r,c.g,c.b)
  }
  vertices.needsUpdate=true;geometry.computeVertexNormals()
  geometry.setAttribute('color',colors)

  const animate=i===6?xuzhou(extra,(x,z)=>height(x,z)+(distance(x,z)>.92&&x<0&&z<0?ridge(x,z):0),rnd):seasons(i,extra,height,rnd)
  const state={geometry,extra,animate}
  cache.set(i,state);return state
 }
 let current,lighting
 function show(i){
  const state=prepare(i)
  if(current===state)return
  if(current)island.remove(current.extra)
  current=state;island.add(state.extra);groundMesh.geometry=state.geometry;summer.visible=i===0
  lighting={color:sun.color.clone(),sun:sun.intensity,sky:hemi.intensity,rim:rim.intensity}
  sun.color.set([0xffe2ad,0xffebde,0xfff9e1,0xffc57b,0xe0ebff,0x92adff,0xffcda4][i])
  sun.intensity=[3.05,3,3.5,3,2.4,1.45,2.65][i]
  hemi.intensity=i===5?.68:i===6?.96:1.48
  rim.intensity=i===5?.43:1.25
  lighting.to={color:sun.color.clone(),sun:sun.intensity,sky:hemi.intensity,rim:rim.intensity}

 }
 const pending=[6,1,2,3,4,5]
 function warm(){
  if(!pending.length)return
  const next=()=>{prepare(pending.shift());warm()}
  if(globalThis.requestIdleCallback)requestIdleCallback(next,{timeout:800})
  else if(typeof window!=='undefined')setTimeout(next,140)
 }
 warm();choose(0)
 return (dt,bike,real)=>{
  if(bike.parent!==island)island.add(bike)
  if(active<0||elapsed>1&&desired!==active){
   previous=active;active=desired;prepare(active)
   elapsed=previous<0||globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches?1:0
   label.textContent=names[active]+' · 拖动旋转视角'
  }
  time+=dt
  if(active===0||previous===0&&elapsed<1)weather(dt,bike)
  if(elapsed<1)prepare(previous).animate(time)
  prepare(active).animate(time)
  show(active)
  const progress=Math.min(1,elapsed)
  advance(camera,cache.get(previous),cache.get(active),progress)
  const mix=k=>T.MathUtils.lerp(lighting[k],lighting.to[k],progress)
  sun.color.lerpColors(lighting.color,lighting.to.color,progress)
  sun.intensity=mix('sun');hemi.intensity=mix('sky');rim.intensity=mix('rim')
  elapsed=elapsed>=1?2:Math.min(1,elapsed+real/2.65)
  return {progress,old:tones[previous]||tones[active],next:tones[active]}
 }
}
