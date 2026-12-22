import assert from 'node:assert/strict'
import * as T from 'three'
import {landscape} from './landscape.js'
import {worlds} from './worlds.js'
const el=()=>({add(){},append(){},setAttribute(){}})
const ui={nav:el(),select:el(),small:el()}
globalThis.document={createElement:el,querySelector:k=>ui[k],body:{style:{}}}
globalThis.Option=class{}
const scene=new T.Scene(),sun=new T.DirectionalLight()
scene.add(sun,new T.HemisphereLight())
let update=worlds(scene,sun,landscape),bike=new T.Group()
for(let i of [0,1,2,3,4,5,6,0]){
 ui.select.value=i;ui.select.onchange()
 for(let j=0;j<62;j++)update(.05,bike,.05)
 const group=scene.children[2].children.at(-1)
 assert.ok(ui.small.textContent.startsWith(['金色麦田','春日花园','海滨公路','秋日森林','冬日雪原','星空之夜','徐州印象'][i]))
 group.traverse(m=>{
  if(m.isInstancedMesh)assert.ok(m.instanceMatrix.array.every(Number.isFinite))
  if(m.geometry?.type==='CircleGeometry'){
   const lake=[m.position.x,m.position.y,m.position.z,m.scale.x,m.scale.y]
   assert.deepEqual(lake,({1:[.07,.73,.47,1.63,.76],2:[0,.78,0,2.38,2.23],5:[.54,.78,.59,1.35,.93],6:[.16,.81,.16,2.56,2.28]})[i])
  }
 })
 console.log('OK',ui.small.textContent)
}
