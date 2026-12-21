// Half-space mirror of the actual scene, at reduced resolution.
export function setupWater(T,renderer,viewport,makeSoftware){
 const gpu=!!renderer.isWebGLRenderer, mirror=new T.PerspectiveCamera();
 const target=gpu?new T.WebGLRenderTarget(1,1,{depthBuffer:true,stencilBuffer:false,generateMipmaps:false}):null;
 const fallback=gpu?null:makeSoftware();
 const clip=new T.Plane(new T.Vector3(0,1,0),-.046);
 const direction=new T.Vector3(), point=new T.Vector3(), saved=[];
 const reflected={value:target?.texture??null}, clock={value:0};
 let last=-1e6,oldW=0,oldH=0;
 function material(map){
  const m=new T.MeshBasicMaterial({map,transparent:true,opacity:.88,depthWrite:false});
  m.userData.water=true;
  if(gpu)m.onBeforeCompile=shader=>{
   shader.uniforms.tMirror=reflected;shader.uniforms.waterTime=clock;
   shader.vertexShader='varying vec4 waterClip; varying vec3 waterWorld;\n'+shader.vertexShader;
   shader.vertexShader=shader.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nwaterClip=gl_Position; waterWorld=(modelMatrix*vec4(transformed,1.0)).xyz;');
   shader.fragmentShader='uniform sampler2D tMirror; uniform float waterTime; varying vec4 waterClip; varying vec3 waterWorld;\n'+shader.fragmentShader;
   shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
    #include <map_fragment>
    vec2 uvReflect=waterClip.xy/waterClip.w*.5+.5;
    uvReflect.x=1.0-uvReflect.x;
    float wave=sin(waterWorld.z*24.0-waterTime*3.1)*cos(waterWorld.x*9.0+waterTime*1.6);
    uvReflect+=vec2(wave, sin(waterWorld.z*18.0+waterTime*2.2))*.0027;
    uvReflect=clamp(uvReflect,vec2(.002),vec2(.998));
    vec3 sampleColor=texture2D(tMirror,uvReflect).rgb*.68
      +texture2D(tMirror,uvReflect+vec2(.0021,0.)).rgb*.16
      +texture2D(tMirror,uvReflect-vec2(.0021,0.)).rgb*.16;
    float facing=abs(normalize(cameraPosition-waterWorld).y);
    float fresnel=mix(.48,.85,pow(1.0-facing,2.7));
    diffuseColor.rgb=mix(diffuseColor.rgb*.84,sampleColor,fresnel);
   `);
  };
  return m;
 }
 function render(scene,camera,time,reduced,active){
  if(!active){if(fallback)renderer.waterFrame=null;return}
  const stamp=performance.now(),w=viewport.clientWidth,h=viewport.clientHeight;
  if(w<2||h<2)return;
  clock.value=reduced?0:time;
  if(fallback)renderer.waterTime=clock.value;
  const resized=w!==oldW||h!==oldH;
  if(!resized&&stamp-last<(gpu?36:78))return;
  last=stamp;
  if(resized){
   oldW=w;oldH=h;const scale=Math.min(.49,380/w,235/h);
   const rw=Math.max(48,Math.round(w*scale)),rh=Math.max(32,Math.round(h*scale));
   if(gpu)target.setSize(rw,rh);else fallback.setSize(rw,rh);
  }
  const waterY=.031;
  camera.getWorldDirection(direction);
  mirror.position.copy(camera.position);mirror.position.y=2*waterY-mirror.position.y;
  point.copy(camera.position).add(direction);point.y=2*waterY-point.y;
  mirror.up.set(0,-1,0);mirror.lookAt(point);
  mirror.projectionMatrix.copy(camera.projectionMatrix);
  mirror.projectionMatrixInverse.copy(camera.projectionMatrixInverse);
  mirror.updateMatrixWorld();
  if(gpu){
   // Do not let the mirror render the water surface it feeds.
   scene.traverseVisible(o=>{if(o.isMesh&&o.material?.userData.water){saved.push(o);o.visible=false}});
   const previous=renderer.getRenderTarget(),planes=renderer.clippingPlanes;
   try{renderer.clippingPlanes=[clip];renderer.setRenderTarget(target);renderer.render(scene,mirror)}
   finally{renderer.setRenderTarget(previous);renderer.clippingPlanes=planes;for(const o of saved)o.visible=true;saved.length=0}
  }else{
   fallback.render(scene,mirror,'reflection',true);
   renderer.waterFrame={width:fallback.width,height:fallback.height,rgba:fallback.image.data};
  }
 }
 return {material,render};
}
