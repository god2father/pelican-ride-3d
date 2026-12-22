import {distance,slope} from './route.js'
import * as T from 'three'
export function atmosphere(scene,rnd,height){
 const wisps=new T.Group();scene.add(wisps)
 const pollen=[],flies=[],dust=[]
 for(const [x,y,z,width] of [[-3.3,5.44,-4.5,3.7],[2.6,5.85,-5.4,3.1],[4.3,4.95,-3.6,1.8]]){
  const pos=[],idx=[],color=[]
  for(let i=0;i<166;i++){
   const t=rnd()*1.9-.95,span=.13+rnd()*.5,dy=(rnd()-.5)*1.05,dz=rnd()*1.45,sw=.009+.042*rnd()
   for(let j=0;j<=16;j++){
    let u=j/16,a=t+span*(u-.5),b=pos.length/3
    let h=y+.68+.25*Math.sin(a*5)+.15*Math.cos(a*8+dy)+dy*(1-a*a)+.11*Math.sin(a*12+dz*3)
    let w=sw*Math.sin(u*Math.PI)
    for(let k of [-1,1]){
     pos.push(x+a*width,h+k*w,z+dz+.24*Math.sin(a*6)+k*w*.64)
     color.push(.72+dy,.82+dy*.6,1)
    }
    if(j)idx.push(b-2,b-1,b,b,b-1,b+1)
   }
  }
  let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(color,3));g.setIndex(idx)
  wisps.add(new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,transparent:true,opacity:.27,depthWrite:false})))
 }
 for(let i=0;i<11;i++){
  let fly=new T.Group(),x,z
  do{x=rnd()*12-6;z=rnd()*12-6}while(distance(x,z)<1.3)
  for(let k of [-1,1]){
   let g=new T.CircleGeometry(.088,7);g.scale(1, .64,1);g.translate(k*.087,0,0)
   fly.add(new T.Mesh(g,new T.MeshBasicMaterial({color:[0xff9b1c,0x96dfff,0xfff7bc][i%3],side:T.DoubleSide})))
  }
  scene.add(fly);flies.push({fly,x,z})
 }
 const pts=new T.BufferGeometry(),arr=new Float32Array(165*3)
 pts.setAttribute('position',new T.BufferAttribute(arr,3))
 const motes=new T.Points(pts,new T.PointsMaterial({color:0xffedab,size:.043,transparent:true,opacity:.76,depthWrite:false}))
 motes.frustumCulled=false;scene.add(motes)
 for(let i=0;i<165;i++)pollen.push([12*rnd()-6,4*rnd(),12*rnd()-6])
 let puff=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),new T.MeshBasicMaterial({color:0xffdfa4,transparent:true,opacity:.105,depthWrite:false}),28)
 puff.frustumCulled=false;scene.add(puff)
 const obj=new T.Object3D()
 return (t,bike)=>{
  wisps.position.set(.39*Math.sin(.26*t),.12*Math.cos(.6*t),.17*Math.cos(t*.3))
  flies.forEach(({fly,x,z},i)=>{
   let a=t*1.6+i*9
   fly.position.set(x+.45*Math.sin(a),height(x,z)+1.18+.21*Math.sin(a*2),z+.38*Math.cos(a))
   fly.rotation.y=a
   fly.children.forEach((m,j)=>m.rotation.y=(j?1:-1)*(.75+.64*Math.sin(t*28+i)))
  })
  pollen.forEach(([x,y,z],i)=>{arr[3*i]=x+.78*Math.sin(.8*t+i);arr[3*i+1]=y+.44*Math.cos(t+i);arr[3*i+2]=z+.44*Math.sin(.6*t+i)})
  pts.attributes.position.needsUpdate=true
  for(let i=0;i<28;i++){
   let age=(t*1.75+i/28)%1
   if(!dust[i]||age<dust[i].age)dust[i]={v:new T.Vector3(-1.55,.036,0).applyQuaternion(bike.quaternion).multiplyScalar(.85).add(bike.position)}
   dust[i].age=age;obj.position.copy(dust[i].v);obj.position.y+=age*.34;obj.position.z+=age*.23*Math.sin(i)
   obj.scale.setScalar(.105*Math.sin(Math.PI*age));obj.updateMatrix();puff.setMatrixAt(i,obj.matrix)
  }
  puff.instanceMatrix.needsUpdate=true
 }
}

