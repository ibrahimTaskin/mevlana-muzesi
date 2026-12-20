import {Data3DTexture,LinearFilter,Vector3} from 'three'
import {origin,step,dims} from './irradiance-grid.js'

const [W,H,D]=dims
async function fetchField(name){
 const response=await fetch('/irradiance/'+name+'.bin')
 if(!response.ok)throw Error('Işık haritası yüklenemedi. '+name)
 const bytes=new Uint8Array(await new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer())
 if(bytes.length!==8*W*H*D)throw Error('Işık haritası boyutu geçersiz. '+name)
 return bytes
}

// Decode a diffuse field in world space, before the material BRDF and AO.
// Trilinear sampling interpolates energy and direction independently. Zero
// alpha in an empty voxel represents a zero moment, not a diagonal light.
const fragment=`
 #if defined( RE_IndirectDiffuse )
  vec3 fieldNormal=transformNormalByInverseViewMatrix(normal,viewMatrix);
  vec3 fieldPoint=cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz;
  vec3 fieldUV=clamp((fieldPoint+.07*fieldNormal-fieldOrigin)*fieldScale,fieldEdge,1.-fieldEdge);
  fieldUV.y*=.5;
  vec3 energy=texture(museumField,fieldUV).rgb;
  vec4 moment=texture(museumField,fieldUV+vec3(0.,.5,0.));
  vec3 axis=(moment.rgb*255.-moment.a*128.)/127.;
  float wrap=.28*(1.-min(1.,length(axis)));
  irradiance+=24.*energy*energy*(wrap+max(0.,dot(fieldNormal,axis)));
 #endif
 #include <lights_fragment_end>
`

export function irradiance(){
 const cache=new Map(),pending=new Map()
 const texture=new Data3DTexture(null,W,H*2,D)
 texture.minFilter=texture.magFilter=LinearFilter
 const uniforms={
  museumField:{value:texture},
  fieldOrigin:{value:new Vector3(...origin)},
  fieldScale:{value:new Vector3(...dims.map(n=>1/(step*n)))},
  fieldEdge:{value:new Vector3(...dims.map(n=>.5/n))}
 }
 function load(name){
  if(cache.has(name))return Promise.resolve()
  if(!pending.has(name))pending.set(name,fetchField(name).then(data=>{
   cache.set(name,data)
  }).finally(()=>pending.delete(name)))
  return pending.get(name)
 }
 // Reuse the same GPU storage. Commit the texture with the matching sky.
 function set(name){
  texture.image.data=cache.get(name)
  texture.needsUpdate=true
 }
 function apply(material){
  if(material.transparent)return
  const before=material.onBeforeCompile,key=material.customProgramCacheKey()
  material.customProgramCacheKey=()=>key+'-field-v1'
  material.onBeforeCompile=function(shader,r){
   before.call(this,shader,r)
   Object.assign(shader.uniforms,uniforms)
   shader.fragmentShader='uniform highp sampler3D museumField;\nuniform vec3 fieldOrigin,fieldScale,fieldEdge;\n'+
    shader.fragmentShader.replace('#include <lights_fragment_end>',fragment)
  }
 }
 return {load,set,apply}
}
