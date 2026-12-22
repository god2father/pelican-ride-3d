import * as T from 'three'
// Sweep coordinates follow the horizontal axis of the camera around the island.
export function sweep(ground,summer,cliff){
 const moving=ground.geometry.clone()
 const axis=new T.Vector2(),states=new WeakMap()
 const p=moving.attributes.position,c=moving.attributes.color
 const projected=new Float32Array(p.count)
 const movingCliff=cliff?cliff.geometry.clone():null
 const cp=movingCliff?.attributes.position,cc=movingCliff?.attributes.color
 const cliffProjected=cp?new Float32Array(cp.count):null
 function bind(group){
  if(states.has(group))return states.get(group)
  const plane=new T.Plane(new T.Vector3(1,0,0),100)
  group.traverse(m=>{
   if(!m.material)return
   const mats=Array.isArray(m.material)?m.material:[m.material]
   for(const mat of mats){
    mat.clippingPlanes=[plane]
    mat.clipShadows=true
    mat.needsUpdate=true
   }
  })
  states.set(group,plane);return plane
 }
 let outgoing
 return (camera,from,to,progress)=>{
  if(outgoing&&progress>=1){
   if(outgoing!==summer)outgoing.removeFromParent()
   else summer.visible=false
   outgoing=null
   ground.geometry=to.geometry
   if(cliff&&to.cliffGeometry)cliff.geometry=to.cliffGeometry
  }
  const incoming=to.isSummer?summer:to.extra
  const right=bind(incoming)
  if(progress>=1){
   right.constant=100
   if(cliff&&to.cliffGeometry&&cliff.geometry!==to.cliffGeometry)cliff.geometry=to.cliffGeometry
   return
  }
  if(!outgoing){
   outgoing=from.isSummer?summer:from.extra
   if(outgoing!==summer)ground.parent.add(outgoing)
   outgoing.visible=true
   const e=camera?.matrixWorld.elements
   axis.set(e?e[0]:1,e?e[2]:0).normalize()
   for(let j=0;j<p.count;j++)projected[j]=p.getX(j)*axis.x+p.getZ(j)*axis.y
   if(cp){
    for(let j=0;j<cp.count;j++)cliffProjected[j]=cp.getX(j)*axis.x+cp.getZ(j)*axis.y
   }
  }
  const left=bind(outgoing)
  const span=7*(Math.abs(axis.x)+Math.abs(axis.y))+.45
  const edge=span*(1-2*progress)
  right.normal.set(axis.x,0,axis.y);right.constant=-edge
  left.normal.copy(right.normal).negate();left.constant=edge
  ground.geometry=moving
  const a=from.geometry.attributes,b=to.geometry.attributes
  for(let j=0;j<p.count;j++){
   const t=T.MathUtils.smoothstep(projected[j]-edge,-.78,.78),n=j*3
   p.array[n+1]=a.position.array[n+1]*(1-t)+b.position.array[n+1]*t
   for(let k=n;k<n+3;k++){
    c.array[k]=a.color.array[k]*(1-t)+b.color.array[k]*t
    moving.attributes.normal.array[k]=a.normal.array[k]*(1-t)+b.normal.array[k]*t
   }
  }
  moving.attributes.normal.needsUpdate=p.needsUpdate=c.needsUpdate=true
  if(cliff&&from.cliffGeometry&&to.cliffGeometry){
   if(from.cliffGeometry===to.cliffGeometry){
    cliff.geometry=to.cliffGeometry
   }else{
    cliff.geometry=movingCliff
    const ca=from.cliffGeometry.attributes,cb=to.cliffGeometry.attributes
    for(let j=0;j<cp.count;j++){
     const t=T.MathUtils.smoothstep(cliffProjected[j]-edge,-.78,.78),n=j*3
     cp.array[n+1]=ca.position.array[n+1]*(1-t)+cb.position.array[n+1]*t
     for(let k=n;k<n+3;k++){
      cc.array[k]=ca.color.array[k]*(1-t)+cb.color.array[k]*t
     }
    }
    cp.needsUpdate=cc.needsUpdate=true
   }
  }
 }
}
