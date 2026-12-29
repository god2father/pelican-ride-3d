import * as T from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
const $=s=>document.querySelector(s),r=new T.WebGLRenderer({canvas:$('canvas'),antialias:true,alpha:true}),scene=new T.Scene(),cam=new T.PerspectiveCamera(36,1,.1,100),ctrl=new OrbitControls(cam,r.domElement)
r.localClippingEnabled=true;r.setPixelRatio(Math.min(devicePixelRatio,1.5));r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap
scene.background=new T.Color(0x99dbfa);scene.fog=new T.FogExp2(0xbdeaff,.036)
cam.position.set(4,3.6,10);ctrl.target.set(0,2.4,0);ctrl.enablePan=false;ctrl.maxPolarAngle=1.56;ctrl.minDistance=6;ctrl.maxDistance=17;ctrl.enableDamping=true
window.onresize=()=>{cam.aspect=innerWidth/innerHeight;cam.fov=cam.aspect<1?Math.min(58,Math.max(42,2*Math.atan(.36/cam.aspect)*57.3)):Math.max(39,2*Math.atan(.41/cam.aspect)*57.3);cam.updateProjectionMatrix();r.setSize(innerWidth,innerHeight,false)};window.onresize()
scene.add(new T.HemisphereLight(0xfffaff,0xffdfca,1.85))
let sun=new T.DirectionalLight(0xffefd2,2.25);sun.position.set(5,9,4);sun.castShadow=true;sun.shadow.mapSize.set(1536,1536);sun.shadow.normalBias=.018;scene.add(sun)
const N=0x15283e,W=0xfffaf0,R=0xe42a20,Y=0xff9412,S=0x9abac9,V=(...a)=>new T.Vector3(...a)
function add(p,m,x,y,z){p.add(m);m.position.set(x,y,z);return m}
function group(p,...a){return add(p,new T.Group(),...a)}
function mesh(p,g,k,...a){let m=add(p,new T.Mesh(g,new T.MeshStandardMaterial({color:k,roughness:.55})),...a);m.castShadow=m.receiveShadow=true;return m}
const sphere=new T.SphereGeometry(1,36,24)
function ball(p,k,x,y,z,a,b,d){let m=mesh(p,sphere,k,x,y,z);m.scale.set(a,b,d);return m}
function box(p,k,x,y,z,a,b,d){return mesh(p,new T.BoxGeometry(a,b,d),k,x,y,z)}
function fit(m,a,b){let u=V(...a),v=V(...b);m.position.lerpVectors(u,v,.5);m.scale.y=u.distanceTo(v);m.quaternion.setFromUnitVectors(V(0,1,0),v.sub(u).normalize());return m}
function rod(p,k,a,b,d=.055){return fit(mesh(p,new T.CylinderGeometry(d,d,1,16),k,0,0,0),a,b)}
function hoop(p,k,x,y,z,a,b){return mesh(p,new T.TorusGeometry(a,b,14,72),k,x,y,z)}
const bike=group(scene,0,0,0),body=group(bike,0,0,0),wheels=[],legs=[]
for(let i of [-1,1]){
let w=group(bike,i*1.55,1,0);wheels.push(w)
hoop(w,N,0,0,0,.91,.09);hoop(w,W,0,0,0,.833,.032);ball(w,N,0,0,0,.12,.12,.18)
for(let j=0;j<18;j++){let a=j*Math.PI/9;rod(w,S,[0,0,.06*(-1)**j],[.82*Math.cos(a),.82*Math.sin(a),0],.013)}
box(w,Y,0,.68,0,.075,.16,.05)
for(let a of [[-1.55,1,-.43,2.08],[-1.55,1,0,.94],[1.55,1,1.1,2.19]])rod(bike,R,[a[0],a[1],i*.136],[a[2],a[3],0],.048)
let z=i*.35
legs.push([i,rod(bike,Y,[0,0,0],[1,0,0],.09),rod(bike,Y,[0,0,0],[1,0,0],.072),rod(bike,N,[0,0,0],[1,0,0],.045),group(bike,0,0,z)])
let foot=legs.at(-1)[4];box(foot,N,0,0,0,.36,.07,.27);for(let j=-1;j<=1;j++)ball(foot,Y,.075,.096,j*.075,.24,.075,.085).rotation.y=-j*.2
}
for(let [x,y,u,v] of [[0,.94,-.55,2.42],[0,.94,1.1,2.12],[-.44,2.07,1.1,2.12],[1.19,1.94,.99,2.57]])rod(bike,R,[x,y,0],[u,v,0],.078)

import ringBytes from './chainring.glb'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
const drive=group(bike,0,.94,.164)
const fallback=hoop(drive,N,0,0,0,.215,.045)
new GLTFLoader().parseAsync(ringBytes.buffer,'').then(({scene:ring})=>{
 ring.rotation.x=Math.PI/2
 ring.traverse(m=>{
   if(!m.isMesh)return
   m.material=new T.MeshStandardMaterial({color:0xd89132,metalness:.54,roughness:.33})
   m.castShadow=m.receiveShadow=true
 })
 drive.add(ring)
 fallback.visible=false
}).catch(console.error)
rod(bike,N,[0,.94,-.23],[0,.94,.23],.043)
ball(bike,N,-.58,2.42,0,.49,.11,.31)
rod(bike,N,[.99,2.57,-.63],[.99,2.57,.63]);ball(bike,Y,1,2.68,.24,.105,.1,.105)
ball(body,W,-.46,2.97,0,1.03,.66,.63).rotation.z=.19
ball(body,W,.05,3.59,0,.446,.87,.43).rotation.z=-.18
ball(body,W,.26,4.24,0,.65,.63,.6)
ball(body,0xff8320,1.12,3.88,0,1.01,.36,.415).rotation.z=.19
ball(body,Y,1.38,4.16,0,1.08,.14,.46).rotation.z=-.055
ball(body,R,.17,4.67,0,.65,.36,.61);ball(body,R,.71,4.63,0,.54,.062,.54)
ball(body,W,.15,5.02,0,.085,.065,.085)
ball(body,R,.032,3.55,0,.54,.185,.51)
let scarf=group(body,-.32,3.6,0)
for(let i=0;i<14;i++)ball(scarf,R,-i*.115,0,0,.155,.135,.062)
for(let i of [-1,1]){
ball(body,N,.55,4.39,i*.513,.105,.14,.07);ball(body,W,.59,4.44,i*.562,.036,.041,.027)
ball(body,N,-1.36,3.04,i*.19,.58,.16,.21).rotation.z=-.32
ball(body,0xe4eff6,.075,2.99,i*.54,1.04,.276,.206).rotation.z=-.38
for(let j=0;j<3;j++)ball(body,W,-.34+j*.22,3.03-j*.08,i*.694,.29,.094,.072).rotation.z=-.39
}
scene.background=null;scene.fog=null
cam.position.set(12,13,21);ctrl.target.set(0,1.65,0);ctrl.maxDistance=45;ctrl.minDistance=9
sun.position.set(8,13,6);Object.assign(sun.shadow.camera,{left:-11,right:11,top:11,bottom:-11,near:.1,far:40});sun.shadow.camera.updateProjectionMatrix()
bike.scale.setScalar(.85)
import {landscape} from './landscape.js'
import {worlds} from './worlds.js'
const breeze=worlds(scene,sun,landscape,cam),rand=Math.random
import {ride} from './route.js'
import {photography} from './photo.js'
const render=photography(r,scene,cam,bike)
let t=0,run=true,audio
$('input').oninput=e=>$('output').value=e.target.value+' km/h'
$('#play').onclick=function(){run=!run;this.textContent=run?'Ⅱ':'▶';this.ariaLabel=run?'暂停':'继续'}
$('#bell').onclick=()=>{try{const AC=globalThis.AudioContext||globalThis.webkitAudioContext;if(!AC)return;audio??=new AC();if(audio.state==='suspended')audio.resume().catch(()=>{});for(let i of [0,.14]){let o=audio.createOscillator(),g=audio.createGain(),n=audio.currentTime+i;o.frequency.value=i?1520:1890;g.gain.setValueAtTime(.13,n);g.gain.exponentialRampToValueAtTime(.0001,n+.8);o.connect(g).connect(audio.destination);o.start(n);o.stop(n+.81)}}catch{}}
let clock=new T.Clock()
const _qs=new URLSearchParams(location.search)
const _bench=_qs.get('bench')
const _benchStart=performance.now()
let _benchPrev=_benchStart,_benchFrames=[],_benchMaxMs=0,_benchCycleIdx=0,_benchCycleLast=_benchStart,_benchMemStart=performance.memory?.usedJSHeapSize||0,_benchHud=null
if(_bench){
 _benchHud=document.createElement('div')
 _benchHud.style.cssText='position:fixed;top:10px;left:50%;transform:translateX(-50%);background:rgba(11,25,45,.88);color:#ffdf89;font:12px monospace;padding:6px 12px;border-radius:12px;border:1px solid #ffffff45;z-index:99;pointer-events:none;white-space:nowrap'
 document.body.append(_benchHud)
}
r.setAnimationLoop(()=>{
let dt=Math.min(.05,clock.getDelta());if(run)t+=dt*$('input').value*.27
let a=t*.65;drive.rotation.z=-a;ride(bike,t*.85);const transition=breeze(run?dt:0,bike,dt)
wheels.forEach(w=>w.rotation.z=-t)
body.position.y=.035*Math.sin(2*a)
scarf.children.forEach((m,i)=>m.position.y=i*.013+.08*Math.sin(t*2-i*.49))
for(let [i,u,v,q,f] of legs){
let x=i*.34*Math.cos(a),y=.94-i*.34*Math.sin(a),z=i*.35
f.position.set(x,y,z)
let A=[-.4,2.54+body.position.y,z],B=[x-.09,y+.12,z],dx=B[0]-A[0],dy=B[1]-A[1],d=Math.hypot(dx,dy),k=Math.sqrt(.99**2-d*d/4)/d,K=[A[0]+dx/2-dy*k,A[1]+dy/2+dx*k,z]
fit(u,A,K);fit(v,K,B);fit(q,[0,.94,i*.21],[x,y,i*.24])
}
ctrl.update();render(transition)
if(_benchHud){
 const now=performance.now(),ms=now-_benchPrev;_benchPrev=now
 if(now-_benchStart>3000){
  _benchFrames.push(ms);if(_benchFrames.length>120)_benchFrames.shift()
  if(ms>_benchMaxMs)_benchMaxMs=ms
  const sorted=[..._benchFrames].sort((x,y)=>x-y)
  const medMs=sorted[sorted.length>>1]||ms
  const fps=medMs>0?(1000/medMs).toFixed(1):'0.0'
  const memNow=performance.memory?.usedJSHeapSize||0
  const memText=memNow?` | heap ${(memNow/1048576).toFixed(1)}MB (Δ${((memNow-_benchMemStart)/1048576).toFixed(1)})`:''
  _benchHud.textContent=`FPS中位 ${fps} | 中位 ${medMs.toFixed(1)}ms | 最长 ${_benchMaxMs.toFixed(1)}ms | 采样 ${_benchFrames.length}${memText}`
 }else{
  _benchHud.textContent=`预热中... ${((now-_benchStart)/1000).toFixed(1)}s`
 }
 if(_bench==='cycle'&&_benchCycleIdx<21&&now-_benchCycleLast>1200){
  _benchCycleLast=now;_benchCycleIdx++
  const sel=$('select');sel.value=String(_benchCycleIdx%7);sel.onchange?.()
 }
}})
globalThis.__pelican={
 cam,ctrl,bike,scene,
 setTime(v){t=v},
 setPaused(b){run=!b;const btn=$('#play');btn.textContent=run?'Ⅱ':'▶';btn.ariaLabel=run?'暂停':'继续'},
 setRiderVisible(b){bike.visible=b},
 setCamera(pos,target){cam.position.set(...pos);ctrl.target.set(...target);ctrl.update()},
 getState:()=>({t,run,speed:+$('input').value,camPos:cam.position.toArray(),target:ctrl.target.toArray(),bikePos:bike.position.toArray(),sceneLabel:$('small').textContent})
}
// 可选 URL 查询参数：便于同机位复核与自动化回归（不影响默认打开体验）
if(_qs.has('t'))t=parseFloat(_qs.get('t'))||0
if(_qs.get('paused')==='1')globalThis.__pelican.setPaused(true)
if(_qs.get('rider')==='0')bike.visible=false
if(_qs.has('cam')){
 const cp=_qs.get('cam').split(',').map(Number)
 if(cp.length===3&&cp.every(Number.isFinite))cam.position.set(...cp)
}
if(_qs.has('target')){
 const tg=_qs.get('target').split(',').map(Number)
 if(tg.length===3&&tg.every(Number.isFinite))ctrl.target.set(...tg)
}
ctrl.update()
if(_qs.has('scene')){
 const idx=parseInt(_qs.get('scene'),10)
 if(idx>=0&&idx<=6){
  const sel=$('select')
  sel.value=String(idx)
  sel.onchange?.()
 }
}
