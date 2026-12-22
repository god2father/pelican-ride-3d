import * as T from 'three'
const {sin,cos,atan2,hypot,abs}=Math
export function radius(a){return 4.29+.44*sin(3*a+.6)+.25*cos(2*a)+.14*sin(5*a)}
export const distance=(x,z)=>abs(hypot(x,z)-radius(atan2(x,z)))
export const slope=(x,z)=>.19-.041*z+.08*sin(x*.8+z*.25)
const loop=new T.CatmullRomCurve3(Array.from({length:128},(_,i)=>{
 let a=i*Math.PI/64,r=radius(a)
 return new T.Vector3(r*sin(a),0,r*cos(a))
}),true)
loop.arcLengthDivisions=2048
const length=loop.getLength(),at=s=>loop.getPointAt(((s/length)%1+1)%1)
export function ride(bike,s){
 const back=at(s)
 let span=2.635,front
 for(let i=0;i<5;i++){
  front=at(s+span)
  for(const v of [front,back])v.y=slope(v.x,v.z)
  span+=2.635-front.distanceTo(back)
 }
 bike.position.lerpVectors(back,front,.5);bike.position.y+=.012
 const dir=front.sub(back).normalize()
 bike.rotation.set(0,atan2(-dir.z,dir.x),Math.asin(dir.y),'YZX')
}
