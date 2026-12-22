import {exportMesh} from 'sculta-3d'
import {writeFile} from 'node:fs/promises'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Box3,Vector3} from 'three'
function pattern(n,r){
 return Array.from({length:n},(_,i)=>{
 const a=2*Math.PI*i/n
 return '('+(r*Math.cos(a)).toFixed(6)+','+(r*Math.sin(a)).toFixed(6)+',0)'
 }).join(',')
}
const model=`ring = cyl(0.28,0.036)
 | cut(cyl(0.044,0.1))
 | cut(cyl(0.064,0.1), at=[${pattern(6,.153)}])
 | cut(cyl(0.023,0.1), at=[${pattern(24,.286)}])`
const bytes=Uint8Array.from(await exportMesh(model,'glb',{strict:true}))
const {scene}=await new GLTFLoader().parseAsync(bytes.buffer,'')
const size=new Box3().setFromObject(scene).getSize(new Vector3())
console.log(bytes.length,size)
if(![size.x,size.y,size.z].sort().every((x,i)=>Math.abs(x-[.036,.56,.56][i])<.01))throw Error('Invalid ring dimensions')
await writeFile('chainring.glb',bytes)
