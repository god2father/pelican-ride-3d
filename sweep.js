import * as T from 'three'
// Sweep coordinates follow the horizontal axis of the camera around the island.
export function sweep(ground,summer){
 const moving=ground.geometry.clone()
 const axis=new T.Vector2(),states=new WeakMap()
 const p=moving.attributes.position,c=moving.attributes.color
 const projected=new Float32Array(p.count)
 function bind(group){
  if(states.has(group))return states.get(group)
  const plane=new T.Plane(new T.Vector3(1,0,0),100)
  group.traverse(m=>{
   if(!m.material)return
   m.material.clippingPlanes=[plane]
   m.material.clipShadows=true
   m.material.needsUpdate=true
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
  }
  const incoming=to.isSummer?summer:to.extra
  const right=bind(incoming)
  if(progress>=1){right.constant=100;return}
  if(!outgoing){
   outgoing=from.isSummer?summer:from.extra
   if(outgoing!==summer)ground.parent.add(outgoing)
   outgoing.visible=true
   const e=camera?.matrixWorld.elements
   axis.set(e?e[0]:1,e?e[2]:0).normalize()
   for(let j=0;j<p.count;j++)projected[j]=p.getX(j)*axis.x+p.getZ(j)*axis.y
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
 }
}
