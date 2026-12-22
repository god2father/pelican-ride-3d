import * as T from 'three'
export function photography(r,scene,cam,bike){
 const target=new T.WebGLRenderTarget(1,1,{depthTexture:new T.DepthTexture(1,1),type:r.extensions.has('EXT_color_buffer_float')?T.HalfFloatType:T.UnsignedByteType})
 const wipe={value:1},before={value:new T.Color()},after={value:new T.Color()}
 const plane=new T.Scene(),eye=new T.OrthographicCamera(-1,1,1,-1,0,1),size=new T.Vector2()
 const focus={value:20}
 plane.add(new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
 uniforms:{wipe,before,after,photo:{value:target.texture},depthMap:{value:target.depthTexture},resolution:{value:size},focus},
 vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
 fragmentShader:`
 varying vec2 v;uniform sampler2D photo,depthMap;uniform vec2 resolution;uniform float focus;
 uniform float wipe;uniform vec3 before,after;
 float depth(sampler2D depthMap,vec2 p){return 10./(100.-texture2D(depthMap,p).r*99.9);}
 vec3 grade(sampler2D photo,sampler2D depthMap,vec3 bg){
 vec4 base=texture2D(photo,v);if(base.a<.001)return bg;
 float z=depth(depthMap,v),blur=smoothstep(2.4,10.,abs(z-focus))*1.95;
 vec3 col=base.rgb*3.;float weight=3.,occlusion=0.;
 for(int i=0;i<10;i++){
 float a=float(i)*2.4;vec2 off=vec2(cos(a),sin(a))/resolution;
 float dz=z-depth(depthMap,v+off*(2.+float(i)*.78));
 occlusion+=smoothstep(.045,.26,dz)*(1.-smoothstep(.32,.95,dz));
 vec4 tap=texture2D(photo,v+off*(.19+blur));
 col+=tap.rgb;weight+=tap.a;
 }
 col=col/weight*(1.-.045*occlusion);
 col*=vec3(1.055,1.,.955)*(1.-.39*dot(v-.5,v-.5));
 col=col*(1.+col*.34)/(1.+col*.62);
 return mix(bg,col,base.a);
 }
 void main(){
 float edge=mix(1.2,-.2,smoothstep(0.,1.,wipe));
 float mask=smoothstep(edge-.19,edge+.19,v.x);
 float fade=smoothstep(0.,.79,length(v-vec2(.5,.62)));
 vec3 dark=vec3(.0025,.0045,.011);
 gl_FragColor=vec4(grade(photo,depthMap,mix(mix(before,after,mask),dark,fade)),1.);
 #include <colorspace_fragment>
 }`
 })))
 const point=new T.Vector3()
 return tr=>{
  r.getDrawingBufferSize(size);target.setSize(size.x,size.y)
  cam.updateMatrixWorld();focus.value=-point.copy(bike.position).applyMatrix4(cam.matrixWorldInverse).z
  wipe.value=tr.progress;before.value.set(tr.old);after.value.set(tr.next)

  r.setRenderTarget(target);r.render(scene,cam);r.setRenderTarget(null);r.render(plane,eye)
 }
}

