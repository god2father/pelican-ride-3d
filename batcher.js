import * as T from 'three'

// 公共实例化批次管理器：强制按 (key | geo.uuid | mat.uuid | cast) 隔离，杜绝几何体/材质/阴影静默覆盖
export function makeBatcher(root,prefix){
 const groups=new Map(),seenKeys=new Map(),o=new T.Object3D(),up=new T.Vector3(0,1,0)
 function add(key,geo,mat,color,x,y,z,sx,sy,sz,rot=0,cast=true){
  const bucketKey=`${key}|${geo.uuid}|${mat.uuid}|${cast?1:0}`
  const prev=seenKeys.get(key)
  if(prev&&prev!==bucketKey){
   // 自动以唯一 bucketKey 隔离，确保不会发生几何体或材质覆盖，并输出告警提示
   console.warn(`[batcher] 键名冲突已自动隔离: ${prefix}-${key}`)
  }else if(!prev){
   seenKeys.set(key,bucketKey)
  }
  let b=groups.get(bucketKey)
  if(!b){
   const safeName=prev&&prev!==bucketKey?`${prefix}-${key}-${groups.size}`:`${prefix}-${key}`
   b={name:safeName,geo,mat,items:[],cast}
   groups.set(bucketKey,b)
  }
  o.position.set(x,y,z);o.scale.set(sx,sy,sz)
  if(typeof rot==='number')o.rotation.set(0,rot,0)
  else o.quaternion.copy(rot)
  o.updateMatrix()
  b.items.push([color,o.matrix.clone()])
 }
 function rod(key,geo,mat,color,a,b,r,cast=true){
  const u=new T.Vector3(...a),v=new T.Vector3(...b),d=v.clone().sub(u),len=d.length()
  if(len<1e-4)return
  const q=new T.Quaternion().setFromUnitVectors(up,d.normalize())
  add(key,geo,mat,color,(u.x+v.x)*.5,(u.y+v.y)*.5,(u.z+v.z)*.5,r,len,r,q,cast)
 }
 function flush(){
  const meshes=[]
  for(const b of groups.values()){
   if(!b.items.length)continue
   const m=new T.InstancedMesh(b.geo,b.mat,b.items.length)
   m.name=b.name
   const col=new T.Color()
   b.items.forEach(([k,mat],i)=>{
    m.setMatrixAt(i,mat)
    col.set(k)
    m.setColorAt(i,col)
   })
   m.castShadow=b.cast
   m.receiveShadow=true
   root.add(m)
   meshes.push(m)
  }
  return meshes
 }
 return {add,rod,flush}
}
