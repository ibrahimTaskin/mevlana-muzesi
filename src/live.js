import {foliageNormals} from './servi.js'
import {irradiance} from './irradiance.js'
import {lightScale,range} from './irradiance-grid.js'
import {daylight} from './vakit.js'
import {initMiniMap} from './mini-map.js'
import {doorSide,cellarEye} from './cellar-layout.js'
import {selectLighting,shadowLights,indoorBlend,kitchenLight,arcadeLight,rearLight} from './lighting.js'
import {connectDXR} from './dxr.js'
import probeConfig from './probes.json'
import * as T from 'three'
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js'
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js'
import {GTAOPass} from 'three/addons/postprocessing/GTAOPass.js'
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js'
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js'
import {HDRLoader} from 'three/addons/loaders/HDRLoader.js'
import {Reflector} from 'three/addons/objects/Reflector.js'
import {visibility} from './occlusion.js'
import {framedFov} from './kadraj.js'
import {frameFov,collisionMap,basementClear,walkLevel,galleryLevel,masjidGallery} from './navigation.js'
export async function createTour(host,update,notify=()=>{},support={dxr:false},onWalk=()=>{}){
 const renderer=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance',alpha:false})
 const canvas=renderer.domElement;host.append(canvas)
 const camera=new T.PerspectiveCamera(59,1,.04,550)
 camera.rotation.order='YXZ'
 const scene=new T.Scene()
 renderer.toneMapping=T.ACESFilmicToneMapping
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;renderer.shadowMap.autoUpdate=false
 const cm=new T.LoadingManager(),loader=new T.TextureLoader(cm)
 const jobs=[],textures=new Map()
 function load(url,srgb=false){
  if(!textures.has(url)){
   let done,fail
   jobs.push(new Promise((yes,no)=>{done=yes;fail=no}))
   const t=loader.load('/materials/'+url,done,undefined,fail)
   t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8
   if(srgb)t.colorSpace=T.SRGBColorSpace
   textures.set(url,t)
  }
  return textures.get(url)
 }
 const groundShadows=load('konya-golge.png')
 groundShadows.wrapS=groundShadows.wrapT=T.ClampToEdgeWrapping
 const field=irradiance()
 jobs.push(field.load('day'))
 const hdr=new HDRLoader().loadAsync('/materials/evening.hdr')
 const lightMode=/Android|iPhone|iPad/i.test(navigator.userAgent)
 renderer.transmissionResolutionScale=.68
 const chandelierGlass=[]
 const mats={},clockWater={value:0},streams=[]
 let akis=false
 const reflectionMaps=new Map(),localMaterials=new Map(),probeUsage={}
 const roomMaps=lightMode?Promise.resolve():Promise.all(Object.entries(probeConfig).map(async ([id,info])=>{
  const env=await new HDRLoader().loadAsync('/probes/'+id+'.hdr')
  env.mapping=T.EquirectangularReflectionMapping
  env.name=id
  for(const area of info.groups)reflectionMaps.set(area,env)
  probeUsage[id]=0
 }))
 // The area source below a chandelier is approximated by a point in WebGL.
 // Limit near-field light on the fixture itself, leaving the room's light intact.
 function fixtureMaterial(base){
  const m=base.clone()
  const point=T.ShaderChunk.lights_fragment_begin.replace(
   /getPointLightInfo\s*\([^;]+\);/,
   line=>line+'\n directLight.color /= 1.0 + dot(directLight.color, vec3(0.055, 0.17, 0.025));'
  )
  m.onBeforeCompile=shader=>{
   shader.fragmentShader=shader.fragmentShader.replace('#include <lights_fragment_begin>',point)
  }
  m.customProgramCacheKey=()=>'fixture-falloff-1'
  return m
 }
 // The shutter glass faces a nearby rose garden. Project the reflected
 // ray onto an approximate garden plane, so each light sees a different
 // part of the same local HDR panorama when the visitor moves.
 function gardenGlass(base,env){
  const m=base.clone()
  const centre=new T.Vector3().fromArray(probeConfig[env.name].pos)
  m.onBeforeCompile=shader=>{
   shader.uniforms.gardenView={value:env}
   shader.uniforms.gardenCentre={value:centre}
   shader.fragmentShader='uniform sampler2D gardenView;\nuniform vec3 gardenCentre;\n'+
    shader.fragmentShader.replace('#include <opaque_fragment>',`
     vec3 V=normalize(vViewPosition);
     vec3 R=transformDirectionByInverseViewMatrix(reflect(-V,normal),viewMatrix);
     vec3 P=cameraPosition-transformDirectionByInverseViewMatrix(V,viewMatrix)*length(vViewPosition);
     float glancing=pow(1.-abs(dot(normal,V)),3.);
     vec3 ray=normalize(P-gardenCentre+R*7.);
     vec3 garden=texture2D(gardenView,equirectUv(ray),1.35).rgb;
     garden= garden/(1.+garden*.43);
     outgoingLight=0.33*outgoingLight+vec3(.018,.027,.032)+.76*garden;
     diffuseColor.a=mix(.22,.74,glancing);
     #include <opaque_fragment>
    `)
  }
  m.customProgramCacheKey=()=>'garden-glass'
  return m
 }
 function surface(group,key){
  const base=mats[key],env=reflectionMaps.get(group)
  if(key==='pane'&&!env&&group==='camBati'){
   // Mobile builds skip HDR probes. Keep the inward daylight isolated here too.
   const glass=base.clone()
   glass.onBeforeCompile=base.onBeforeCompile
   glass.customProgramCacheKey=base.customProgramCacheKey
   return glass
  }
  if(key==='pane'&&env&&group.startsWith('cam')){
   probeUsage[env.name]++
   return gardenGlass(base,env)
  }
  if(!env||base.emissiveIntensity>0&&base.emissive.getHex()!==0)return base
  // Keep the sky on exterior roofs, foliage and façade planes.
  if(!key.startsWith('ki')&&!key.startsWith('sb')&&!key.startsWith('post')&&!key.startsWith('miniature')&&!key.startsWith('tl')&&!key.startsWith('ho')&&base.metalness<.25&&base.roughness>.38&&!['velvet','marble','blackStone','walnut','cedar','wood','darkCedar','rug','runner','brocade','scrollwork','rumiPanel','album','starTile','inlaidWood','cloth','gesso','felt','fold','lotus','knotwork','kase','kaseIri','gokAcik','ayna','mermerAk','mermerBoz','hurremGovde','haciGovde','sinanLevha','sinanBas','fatmaGovde','fatmaBas','dolap','icTas'].includes(key)||key==='lead'||key.startsWith('kb')||key==='hzACati')return base
  probeUsage[env.name]++
  const pair=env.name+'/'+key
  if(!localMaterials.has(pair)){
   const local=base.clone()
   local.envMap=env
   local.envMapIntensity=key.startsWith('sb')?(base.metalness>.2?1.62:.59):key.startsWith('post')?(base.metalness>.18?1.47:.54):(key.startsWith('ki')||key.startsWith('ho'))?(base.metalness>=.4?1.13:.52):key.startsWith('tl')?.58:base.metalness>.36?1.25:.71
   if(key==='casePane'){local.opacity=.31;local.roughness=.112}
   localMaterials.set(pair,local)
  }
  return localMaterials.get(pair)
 }
 const worker=new Worker(new URL('./scene-worker.js',import.meta.url),{type:'module'})
 const ready=new Promise((ok,fail)=>{
  worker.onerror=e=>fail(Error(e.message))
  worker.onmessage=e=>{if(e.data.error)fail(Error(e.data.error));else if(e.data.materials)loadMaterials(e.data.materials);else ok(e.data)}
  worker.postMessage({lightMode})
 })
 function loadMaterials(materials){
 for(const [k,p] of Object.entries(materials)){
  const m=new T.MeshStandardMaterial({color:p.color,roughness:p.rough,metalness:p.metal,side:T.DoubleSide})
  if(k==='kentCam')m.side=T.FrontSide
  const f=p.map
  if(f){
   if(f[0]==='@'){
    m.map=load(f.endsWith('.png')?f.slice(1):f.slice(1)+'.jpg',true)
    m.bumpMap=m.map;m.bumpScale=.007
    if(f.startsWith('@cypress_')||f.startsWith('@plane_')){
     m.bumpMap=null
     m.normalMap=load(f.slice(1).split('_color')[0]+'_normal.jpg')
     m.normalScale.set(.57,-.57)
     if(k==='serviIgne'||k==='cinarYaprak'){
      m.alphaTest=.34
      m.map.anisotropy=2
      m.shadowSide=T.DoubleSide
     }
    }
    if(k==='velvet'){
     const mask=load('velvet-orm.png')
     m.metalnessMap=mask;m.metalness=1;m.roughnessMap=mask;m.roughness=1
     m.bumpScale=.014
    }
    if(f==='@sbSilver'){
     m.bumpScale=.00022
     m.roughnessMap=load('sbSilver-rough.jpg')
     m.roughness=1
    }
    if(k.startsWith('post'))m.bumpScale=.0009
    if(k==='revzen')m.bumpScale=.002
    if(k.startsWith('ht')||f.startsWith('@ps-'))m.bumpScale=.00074
    if(k.startsWith('ho')||k.startsWith('ki')){
     m.bumpScale=['hotas','hoayak','hobilezik','hokapak'].includes(k)?.00135:.0009
     if(/^(ho|ki)(kuma|uc)/.test(k)){m.metalnessMap=m.map;m.metalness=.87;m.bumpScale=.003}
    }
    if(k.startsWith('tl')){
     m.bumpScale=k==='tlmetal'?.004:.00078
     if(p.metal===.42){m.metalnessMap=m.map;m.metalness=.76}
    }
    if(k==='glaze'){
     m.roughness=1;m.roughnessMap=load('glaze-rough.jpg');m.bumpScale=.0011
    }
    if(k.startsWith('inscription'))m.bumpScale=.00035
   }else{
    m.map=load(f+'-diff.jpg',true);m.normalMap=load(f+'-nor_gl.jpg');m.normalScale.setScalar(.73)
    m.roughnessMap=load(f+'-rough.jpg');m.roughness=1
   }
  }
  if(p.emission){m.emissive.setHex(p.color);m.emissiveIntensity=p.emission;m.emissiveMap=m.map}
  if(p.alpha<1){m.transparent=true;m.opacity=k==='spray'?.61:k==='casePane'?.24:p.alpha;m.depthWrite=false;m.forceSinglePass=true}
  if(k==='postChimney'||k==='postLustre'){m.opacity=k==='postChimney'?.3:.47;m.metalness=.27;m.emissiveIntensity=0}
  if(k==='pane'||k==='mbCam'||k==='upperPane'||k==='kiRevzen'){
   m.color.multiplyScalar(.39)
   // Daylight bounce varies with the reflected sky direction. Keep the
   // transmitted scene readable at normal incidence, even in deep reveals.
   m.onBeforeCompile=shader=>{
    if(k==='kiRevzen'){
     const point=T.ShaderChunk.lights_fragment_begin.replace(/getPointLightInfo\s*\([^;]+;/,
      line=>line+'\n directLight.color /= 1.0 + dot(directLight.color, vec3(.13,.36,.04));')
     shader.fragmentShader=shader.fragmentShader.replace('#include <lights_fragment_begin>',point)
    }
    shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',[
     'vec3 skyRay = transformDirectionByInverseViewMatrix(reflect(-normalize(vViewPosition),normal),viewMatrix);',
     'float glaze = 1.0 - abs(dot(normalize(vViewPosition),normal));',
     'float skyMix = smoothstep(-0.44,0.53,skyRay.y);',
     'outgoingLight += mix(vec3(0.026,0.019,0.012),vec3(0.08,0.125,0.166),skyMix);',
     'diffuseColor.a = mix(diffuseColor.a,0.81,pow(glaze,3.0));',
     '#include <opaque_fragment>'
    ].join('\n'))
   }
   m.customProgramCacheKey=()=>k==='kiRevzen'?'pierced-window':'exterior-window'
  }
  if(k==='water'){m.transparent=true;m.opacity=.145;m.side=T.FrontSide;m.depthWrite=false;m.forceSinglePass=true}
  if(k==='spray'){
   m.onBeforeCompile=s=>{
    s.uniforms.seconds=clockWater
    s.fragmentShader='uniform float seconds;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
     vec3 at=cameraPosition+(vec4(-vViewPosition,0.)*viewMatrix).xyz;
     float bead=pow(.5+.5*sin(217.*at.y+seconds*22.+sin(at.y*45.+seconds*11.)),4.);
     outgoingLight+=vec3(.57,.73,.81)*bead;
     diffuseColor.a=.4+.47*bead;
     #include <opaque_fragment>
    `)
   }
   m.customProgramCacheKey=()=>'falling-water'
  }
  mats[k]=m
 }
 }
 update('Mimari model kuruluyor')
 await new Promise(r=>setTimeout(r,25))
 const [{chunks,lights,obstacles,waters,blockers}]=await Promise.all([ready,roomMaps]),blocked=collisionMap(obstacles)
 worker.terminate()
 for(const {group,pos,norm,uv,idx,material,tiles} of chunks){
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.BufferAttribute(pos,3))
  geo.setAttribute('normal',new T.BufferAttribute(norm,3))
  geo.setAttribute('uv',new T.BufferAttribute(uv,2))
  geo.setIndex(new T.BufferAttribute(idx,1))
  const mat=surface(group,material)
  if(tiles){
   for(const {offset,size,bounds} of tiles){
    const part=new T.BufferGeometry()
    for(const [key,attr] of Object.entries(geo.attributes))part.setAttribute(key,attr)
    part.setIndex(geo.index);part.setDrawRange(offset,size)
    part.boundingBox=new T.Box3(new T.Vector3().fromArray(bounds),new T.Vector3().fromArray(bounds,3))
    part.boundingSphere=part.boundingBox.getBoundingSphere(new T.Sphere())
    const plant=new T.Mesh(part,mat)
    plant.name=group+'/'+material
    plant.matrixAutoUpdate=false
    plant.receiveShadow=plant.castShadow=true
    scene.add(plant)
   }
   continue
  }
  const mesh=new T.Mesh(geo,group==='mesKandil'||['tlKristal','tlLamba','prism','hoIsik'].includes(material)?fixtureMaterial(mat):mat)
  if(group==='postAski'&&!lightMode&&['postChimney','postLustre'].includes(material)){
   const chimney=material==='postChimney'
   const glass=new T.MeshPhysicalMaterial({color:0xfffffe,roughness:.035,metalness:0,ior:1.495,
    transmission:chimney?.974:.946,thickness:chimney?.006:.025,side:T.DoubleSide,
    attenuationColor:0xc6cdb8,attenuationDistance:.26,specularIntensity:1,
    envMap:reflectionMaps.get(group),envMapIntensity:2.13})
   chandelierGlass.push([mesh,mesh.material,fixtureMaterial(glass)])
  }
  mesh.name=group+'/'+material
  if(group==='selsebilAkis'){mesh.visible=false;streams.push(mesh)}
  mesh.receiveShadow=true;mesh.castShadow=!['pane','tkCam','casePane','mbCam','upperPane','kiRevzen','water','spray','glow','milk','glass','hoCam','kiAplik','hoKandil','hoIsik','postPane','postLustre','postChimney','tlKristal','tlLamba'].includes(material)
  mesh.matrixAutoUpdate=false
  scene.add(mesh)
 }
 const solidView=visibility(scene.children.filter(m=>m.isMesh&&m.visible&&!streams.includes(m)),blockers)
 const paint=()=>{if(composer)composer.render();else renderer.render(scene,camera)}
 const pools=waters.map(([x,y,z,r,n,offset=0])=>{
  const plane=new Reflector(new T.CircleGeometry(r,n),{color:0x87aaa2,clipBias:.001,textureWidth:r<1?384:768,textureHeight:r<1?256:512,multisample:0})
  plane.position.set(x,y+.002,z);plane.rotation.x=-Math.PI/2
  plane.renderOrder=2
  const mat=plane.material
  mat.transparent=true;mat.depthWrite=false
  mat.uniforms.phase=clockWater
  mat.uniforms.impact={value:new T.Vector2(x,z+offset)}
  mat.uniforms.drop={value:offset>0?1:r<1?.56:.093}
  mat.vertexShader='varying vec3 worldWater;\n'+mat.vertexShader.replace('vUv = textureMatrix','worldWater=(modelMatrix*vec4(position,1.0)).xyz; vUv = textureMatrix')
  mat.fragmentShader='varying vec3 worldWater; uniform float drop,phase; uniform vec2 impact;\n'+mat.fragmentShader
   .replace('vec4 base = texture2DProj( tDiffuse, vUv );',`
    vec2 dp=worldWater.xz-impact;
    float d=length(dp);
    vec2 slope=0.009*vec2(sin(dp.x*16.+dp.y*9.+phase*1.6),sin(dp.x*9.-dp.y*17.+phase*1.8));
    float ripple=sin(d*84.-phase*10.)+.35*sin(d*172.-phase*14.0);
    slope+=drop*.113*ripple*exp(-d*3.6)*dp/max(.008,d);
    vec3 wN=normalize(vec3(-slope.x,1.,-slope.y));
    vec3 viewDir=normalize(cameraPosition-worldWater);
    float cosTheta=max(0.,dot(viewDir,wN));
    float fresnel=.067+.884*pow(1.-cosTheta,5.);
    vec4 base=texture2DProj(tDiffuse, vUv+vec4(slope*.117*vUv.w,0.,0.));
    float crest=drop*.17*exp(-d*8.)*(.9+.89*ripple);
   `)
   .replace('gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );',
    'gl_FragColor = vec4( base.rgb*vec3(.95,.983,1.)+max(0.,crest), clamp(fresnel+crest,.058,.97) );')
  scene.add(plane);return plane
 })
 const sun=new T.DirectionalLight(0xffdfb5,3.75)
 sun.target.position.set(-20,1,-8);sun.position.set(-108,49,16)
 sun.castShadow=true;sun.shadow.mapSize.setScalar(lightMode?2048:4096)
 Object.assign(sun.shadow.camera,{left:-65,right:65,bottom:-68,top:68,near:.5,far:197})
 sun.shadow.camera.updateProjectionMatrix();sun.shadow.bias=-.00012;sun.shadow.normalBias=.035;sun.shadow.radius=2
 scene.add(sun,sun.target)
 const skyLight=new T.HemisphereLight(0xfff7eb,0xc5a987,.71);scene.add(skyLight)
 const nearby=Array.from({length:7},()=>{const l=new T.PointLight(0xffffff,10,range,1.9);scene.add(l);return l})
 scene.fog=new T.FogExp2(0x9dabb8,.00245)
 update('Gökyüzü ve yüzeyler hazırlanıyor')
 const [sky]=await Promise.all([hdr,...jobs])
 sky.mapping=T.EquirectangularReflectionMapping;scene.background=scene.environment=sky
 scene.environmentRotation.y=scene.backgroundRotation.y=2.094
 scene.backgroundIntensity=.77;scene.environmentIntensity=.56
 renderer.shadowMap.needsUpdate=true
 let fitted=null,lowering=false,viewLens=null
 function fitArt(){
  if(fitted)camera.fov=frameFov(fitted,camera.aspect)
  else if(viewLens)camera.fov=framedFov(viewLens.id,viewLens.fov,camera.aspect)
 }
 let active=false,choir=false,mahfil=false,basement=false,raised=false,upstairs=false,drag=null,dirty=true,sceneAt=0,frames=0,start=performance.now(),fps=0,last=performance.now()
 const gpu=renderer.getContext(),ext=gpu.getExtension('WEBGL_debug_renderer_info')
 const adapter=ext?gpu.getParameter(ext.UNMASKED_RENDERER_WEBGL):''
 const high=!lightMode&&/NVIDIA|Radeon RX|Apple M/i.test(adapter)
 const time=daylight(scene,renderer,sun,skyLight,sky,lights,field,groundShadows)
 const dxr=connectDXR({direction:time.direction,available:high&&(await support).dxr,renderer,camera,scene,render:present,invalidate:()=>{dirty=true},notify})
 let bloom
 const composer=high?new EffectComposer(renderer,new T.WebGLRenderTarget(innerWidth,innerHeight,{type:T.HalfFloatType,samples:4})):null
 let ambient
 if(composer){
  composer.addPass(new RenderPass(scene,camera))
  ambient=new GTAOPass(scene,camera,innerWidth,innerHeight,undefined,{radius:1.15,thickness:.82,distanceExponent:1.8,distanceFallOff:1,scale:1.4,samples:16},{radius:5,samples:12})
  ambient.normalMaterial.side=T.DoubleSide
  // Avoid opaque flecks on subpixel sprays beyond the screen-space AO radius.
  ambient.gtaoMaterial.defines.FRAGMENT_OUTPUT='vec4(vec3(mix(ao,1.,smoothstep(26.,93.,-viewPos.z))),1.)'
  ambient.blendIntensity=.92
  foliageNormals(scene,ambient)
  composer.addPass(ambient)
  bloom=new UnrealBloomPass(new T.Vector2(innerWidth,innerHeight),.085,.22,1.44)
  // Soften the brightest samples before spreading light. The unblurred HDR
  // colour reaches the output pass unchanged, preserving the original exposure.
  const filter=bloom.materialHighPassFilter
  filter.fragmentShader=filter.fragmentShader.replace('gl_FragColor = mix( outputColor, texel, alpha );',
   'texel.rgb /= 1.0 + max(v - 2.0, 0.0) / 6.0; gl_FragColor = mix( outputColor, texel, alpha );')
  composer.addPass(bloom)
  composer.addPass(new OutputPass())
 }
 // All three fountain water levels can be visible. Exclude other mirrors from a reflected render.
 for(const p of pools){
  const fn=p.onBeforeRender
  p.userData.passes=0
  p.onBeforeRender=function(...args){
   if(scene.overrideMaterial||!this.visible)return
   const others=pools.filter(m=>m!==this&&m.visible)
   for(const m of others)m.visible=false
   try{fn.apply(this,args);p.userData.passes++}finally{for(const m of others)m.visible=true}
  }
 }
 renderer.info.autoReset=false
 const keys=new Set()
 function resize(){
  dxr.resize()
  camera.aspect=innerWidth/innerHeight;fitArt();camera.updateProjectionMatrix()
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.65,Math.sqrt(3900000/(innerWidth*innerHeight))))
  renderer.setSize(innerWidth,innerHeight)
  composer?.setPixelRatio(renderer.getPixelRatio());composer?.setSize(innerWidth,innerHeight)
  dirty=true
 }
 resize();window.addEventListener('resize',resize)
 const updateMap=initMiniMap(document.getElementById('miniMap'),obstacles,waters)
 const look=new T.Vector3()
 // At rooftop detail stops, track a cylinder around the chosen structure.
 // Its radius stays outside the widest ledge even when moving diagonally.
 const paths={
  cevre:[-20,-8,38,134,9.5],
  kubbeler:[-9.5,-11,5,56,6.24],
  avluhava:[-29.9,-6.85,17,42,4.22],
  ceviz:[7.516,-1.667,1.74,4.39,.66],
  kdkuzey:[8.225,-9.261,1.1,5.49,0.71],
  kddogu:[11.083,-2.731,1.1,5.44,0.71],
  kdguney:[8.302,1.179,1.1,4.39,0.71],
  kdzerd:[7.827,-3.961,1.1,3.76,0.71],
  kdkubbe:[8.5,-8,0.196,2.17,0.71],
  kdpencere:[12.479,-7.791,1.1,6.4,0.71],
  kdnaat:[8.355,-11.728,1.1,5.99,0.71],
  kwseki:[-15.934,-.495,1.17,3.73,.83],kwhusam:[-13.739,-1.597,.76,1.86,.57],
  kwdogu:[-9.372,.613,1.3,3.66,.94],kwkubbe:[-17,0,.18,2.66,.36],
  kwbati:[-20.981,.187,1.5,4.91,.69],hat:[-13.038,4.65,2.56,7.39,.79],kwguney:[-13.023,4.65,2.56,7.39,.79],kwniyaz:[-9.456,4.984,1.88,3.89,.72],
  pavize:[0,-8,1.68,3.09,.71],paski:[0,-8,.49,1.26,.37],
  pfener:[0,-8,.26,1.33,.36],pkat:[0,-8,1.31,2.98,.78],
  pdis:[0,-8,2.31,4.61,.99],psarkit:[-1.183,-6.817,.66,1.68,.51],
  kusak:[0,0,4.05,12.5,.71],
  alem:[0,0,2.15,14,1.12],
  minare:[-23,-12.6,2.81,20,2.44]
 }
 let orbit=null
 function flow(value=!akis){
  akis=!!value
  for(const m of streams)m.visible=akis
  dirty=true;sceneAt=0
 }
 let preview=false,previewUntil=0
 function setPeriod(name){
  time.set(name)
  sceneAt=0;dirty=true
  if(active)dxr.change()
 }
 function go(p,asCover=false){
  preview=asCover;previewUntil=performance.now()+950
  keys.clear();drag=null
  flow(false)
  orbit=Object.hasOwn(paths,p.id)?[...paths[p.id],p.target[1]]:null
  choir=p.pos[1]>4&&p.pos[1]<6&&p.pos[0]<-6&&p.pos[2]<-22
  mahfil=!choir&&p.pos[1]>4&&p.pos[1]<6&&p.pos[2]<-13
  basement=p.pos[1]<0||p.cellar===true
  upstairs=p.pos[1]>4&&p.pos[1]<6&&p.pos[0]<-47&&p.pos[2]>15
  // A framed artwork can sit above 4 m. Walking should lower the visitor to the room floor.
  raised=p.pos[1]>4&&!p.frame&&!choir&&!upstairs&&!mahfil
  camera.position.fromArray(p.pos)
  camera.lookAt(...p.target)
  fitted=p.frame||null;lowering=!!fitted
  viewLens={id:p.id||'',fov:p.fov}
  fitArt()
  camera.updateProjectionMatrix()
  updateMap(camera,basement)
  onWalk(null)
  active=true;dirty=true;sceneAt=0
  if(asCover)dxr.stop()
  else dxr.change()
 }
 function movement(){window.dispatchEvent(new Event('museum-motion'))}
 function key(code,down){
  if(down){
   if(!keys.has(code)&&/^(Arrow(Left|Right|Up|Down)|Key[WASD])$/.test(code))movement()
   keys.add(code)
  }else keys.delete(code)
 }
 window.addEventListener('keydown',e=>{if(active&&!preview&&!document.querySelector('dialog[open]'))key(e.code,true)})
 window.addEventListener('keyup',e=>key(e.code,false))
 window.addEventListener('blur',()=>{keys.clear();drag=null})
 canvas.addEventListener('pointerdown',e=>{if(!active||preview)return;drag=[e.clientX,e.clientY,e.pointerId];canvas.setPointerCapture(e.pointerId)})
 canvas.addEventListener('pointermove',e=>{
  if(active&&drag)movement()
  if(!drag||e.pointerId!==drag[2])return
  camera.rotation.y-=(e.clientX-drag[0])*.0034
  camera.rotation.x=T.MathUtils.clamp(camera.rotation.x-(e.clientY-drag[1])*.0034,-1.54,1.54)
  drag=[e.clientX,e.clientY,e.pointerId];dirty=true
 })
 canvas.addEventListener('lostpointercapture',()=>drag=null)
 canvas.addEventListener('wheel',e=>{if(!active||preview)return;movement();fitted=null;viewLens=null;camera.fov=T.MathUtils.clamp(camera.fov+e.deltaY*.032,18,109);camera.updateProjectionMatrix();dirty=true})
 const litPosition=new T.Vector3()
 let visibleLights=[],fill=0
 function draw(now){
  const dt=Math.min((now-last)/1000,.05);last=now
  if(!active||document.querySelector('dialog[open]'))return
  const pos=camera.position,rot=camera.rotation
  const fromX=pos.x,fromZ=pos.z
  const f=Number(keys.has('KeyW')||keys.has('ArrowUp'))-Number(keys.has('KeyS')||keys.has('ArrowDown'))
  const r=Number(keys.has('KeyD'))-Number(keys.has('KeyA'))
  const spin=Number(keys.has('ArrowLeft'))-Number(keys.has('ArrowRight'))
  if(spin){rot.y+=spin*dt*1.65;dirty=true}
  if(f||r){
   const speed=(keys.has('ShiftLeft')?5.6:2.64)*dt/Math.hypot(f,r)
   const dx=(r*Math.cos(rot.y)-f*Math.sin(rot.y))*speed,dz=(-f*Math.cos(rot.y)-r*Math.sin(rot.y))*speed
   if(orbit){
    const [cx,cz,min,max,rate,aim]=orbit
    const dist=Math.hypot(pos.x-cx,pos.z-cz)
    const next=T.MathUtils.clamp(dist-speed*f*rate*.57,min,max)
    const angle=r*speed*rate/dist
    const a=Math.atan2(pos.x-cx,pos.z-cz)+angle
    const nx=cx+next*Math.sin(a),nz=cz+next*Math.cos(a)
    const east=cx>5&&cz> -12&&cz<4
    const west=cx< -5&&cz> -4
    const cord=west&&Math.abs(nz+.977)<.275&&[-17,-8.5].some(x=>Math.abs((nx-x)/1.58-Math.round((nx-x)/1.58))<.175)
    const clearEast=nx>5.284&&nx<12.076&&nz> -11.176&&nz<4.243
    if(east?clearEast:!west||(!cord&&nx>=-20.42&&nx<=-5.234&&nz>=-3.128&&nz<=3.717)){
     pos.x=nx;pos.z=nz
     rot.y+=angle
     rot.x=T.MathUtils.clamp(rot.x+Math.atan2(aim-pos.y,next)-Math.atan2(aim-pos.y,dist),-1.54,1.54)
    }
   }else if(raised){
    const free=(x,z)=>Math.abs(x+19)<55&&z>7&&z<39&&Math.hypot(x,z)>15&&!blocked(x,z,.19)
    if(free(pos.x+dx,pos.z))pos.x+=dx
    if(free(pos.x,pos.z+dz))pos.z+=dz
   }
   else{
    function move(x,z){
     if(basement){if(basementClear(x,z))pos.set(x,T.MathUtils.lerp(pos.y,cellarEye(x,z),Math.min(1,dt*19)),z);return}
     if(choir||x>=-18.966&&x< -14.37&&z>=-27.342&&z<=-26.392){
      const h=masjidGallery(x,z,choir)
      if(h!==null&&Math.abs(h-pos.y)<.84){
       pos.set(x,T.MathUtils.lerp(pos.y,h,Math.min(1,dt*20)),z)
       choir=true;return
      }
      if(choir&&pos.y<2.32&&x< -18.815&&x>=-19.13){choir=false}
      else if(choir||x< -16.22)return
     }
     if(mahfil||x>=13.226&&x<=16.854&&z<=-12.815&&z>=-18.59){
      const h=galleryLevel(x,z)
      if(h!==null&&Math.abs(h-pos.y)<1.02){
       pos.set(x,T.MathUtils.lerp(pos.y,h,Math.min(1,dt*17)),z)
       mahfil=true;return
      }
      if(!(mahfil&&pos.y<2.44&&z>-12.815&&z<-12.483))return
      mahfil=false
     }
     const level=walkLevel(x,z,upstairs)
     if(!level||(!lowering&&Math.abs(level.y-pos.y)>1.04)||(!level.upper&&blocked(x,z)))return
     if(lowering){fitted=null;lowering=Math.abs(level.y-pos.y)>.08}
     pos.set(x,T.MathUtils.lerp(pos.y,level.y,Math.min(1,dt*17)),z)
     upstairs=level.upper
    }
    move(pos.x+dx,pos.z);move(pos.x,pos.z+dz)
   }
   dirty=true
  }
  if(dirty){
   const area=updateMap(camera,basement)
   // A turn or zoom keeps the explicitly chosen artwork in focus.
   if(!preview&&!orbit&&!raised&&(fromX!==pos.x||fromZ!==pos.z))onWalk(area)
  }
  const moved=!sceneAt||!litPosition.equals(pos)
  if(moved){
   litPosition.copy(pos)
   fill=selectLighting(camera,time.lights())
   visibleLights=shadowLights(time.lights())
  }
  if(moved||dirty||now>sceneAt&&(!preview||now<previewUntil)){
   sceneAt=now+100

   const x=pos.x,z=pos.z
   const vaultDistance=x*x+(z+8)**2
   const refract=high&&vaultDistance+(pos.y-5.83)**2<25
   for(const [mesh,distant,close] of chandelierGlass)mesh.material=refract?close:distant
   const interior=indoorBlend(pos,time.lights(),raised,mahfil||basement||upstairs)
   scene.environmentIntensity=T.MathUtils.lerp(.5,.15*(1+fill),interior)
   skyLight.intensity=T.MathUtils.lerp(.62,.23*(1+fill),interior)
   renderer.toneMappingExposure=T.MathUtils.lerp(.84,.94+.1*fill,interior)
   const local=arcadeLight(camera)||kitchenLight(camera)||rearLight(camera)
   if(local){
    skyLight.intensity*=local.bounce
    scene.environmentIntensity*=local.bounce
    renderer.toneMappingExposure*=local.exposure
   }
   time.adapt(interior,bloom)
   for(const p of pools){
    const small=p.geometry.parameters.radius<1
    p.visible=(!small||high)&&pos.y>p.position.y+.005&&p.position.distanceTo(pos)<(small?6.5:13)
   }
   dirty=true
  }
  if(!dirty&&(preview||!akis&&!pools.some(p=>p.visible)))return
  dirty=false
  if(!dxr.trace(now,visibleLights))present(now,visibleLights)
 }
 let visibleCount=0
 function present(now,slots){
  nearby.forEach((l,i)=>{const item=slots[i];l.position.fromArray(item.pos);l.color.setHex(item.tint);l.intensity=item.power*lightScale})
  clockWater.value=now*.001
  renderer.info.reset()
  // Preserve all geometry for initial shadow-map capture and secondary water cameras.
  visibleCount=0
  if(renderer.shadowMap.needsUpdate||pools.some(p=>p.visible))paint()
  else{
   solidView.draw(camera.position,paint)
   visibleCount=solidView.count()
  }
  frames++
  if(now-start>1000){fps=frames*1000/(now-start);start=now;frames=0}
 }
 const state=()=>({pos:camera.position.toArray(),target:camera.getWorldDirection(look).add(camera.position).toArray(),fov:camera.fov,aspect:camera.aspect,...(akis?{akis:true}:{})})
 renderer.setAnimationLoop(draw)
 // Used only in local tests. Compare the same frozen time, camera, post stack and DXR frame.
 const diagnostic=import.meta.env.DEV?{compareVisibility(){
  const w=gpu.drawingBufferWidth,h=gpu.drawingBufferHeight
  const read=()=>{
   const a=new Uint8Array(w*h*4)
   gpu.readPixels(0,0,w,h,gpu.RGBA,gpu.UNSIGNED_BYTE,a)
   return a
  }
  renderer.info.reset();paint()
  const a=read(),baseCalls=renderer.info.render.calls,triangles=renderer.info.render.triangles
  renderer.info.reset()
  if(pools.some(p=>p.visible))paint();else solidView.draw(camera.position,paint)
  const b=read(),calls=renderer.info.render.calls,trisSaved=triangles-renderer.info.render.triangles
  let diffPixels=0,maxDifference=0
  for(let i=0;i<a.length;i+=4){
   const delta=Math.max(Math.abs(a[i]-b[i]),Math.abs(a[i+1]-b[i+1]),Math.abs(a[i+2]-b[i+2]))
   if(delta){diffPixels++;maxDifference=Math.max(delta,maxDifference)}
  }
  return {w,h,webgl:gpu.getError(),baseCalls,calls,trisSaved,diffPixels,maxDifference}
 }}:{}
 return {...diagnostic,preparePeriod:time.load,setPeriod,go,key,state,flow,draw,cellarSide:()=>upstairs?'':doorSide(camera.position.x,camera.position.z,basement),stop(){active=false;keys.clear();dxr.stop()},stats(){return {time:time.name(),direction:time.direction(),culled:visibleCount,refraction:chandelierGlass.filter(([mesh,,close])=>mesh.material===close).length,fps,high,wet:streams.filter(m=>m.visible).length,mirrors:pools.map(m=>m.visible?m.userData.passes:0),dxr:dxr.state(),probeUsage,draws:renderer.info.render.calls,triangles:renderer.info.render.triangles,raised}}}
}
