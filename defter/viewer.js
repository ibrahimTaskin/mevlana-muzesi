import * as T from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js'
const $=id=>document.getElementById(id)
const base='/defter-veri/'
export async function makeViewer(canvas){
 const {models,meta}=await (await fetch(base+'models.json')).json()
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(38,1,.01,100)
 const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true})
 renderer.setPixelRatio(Math.min(devicePixelRatio,2))
 renderer.shadowMap.enabled=true
 renderer.shadowMap.type=T.PCFShadowMap
 renderer.toneMapping=T.ACESFilmicToneMapping
 renderer.toneMappingExposure=1.15
 const room=new RoomEnvironment(),maker=new T.PMREMGenerator(renderer)
 scene.environment=maker.fromScene(room,.04).texture;scene.environmentIntensity=.63
 room.dispose();maker.dispose()
 const controls=new OrbitControls(camera,canvas)
 controls.enablePan=false;controls.maxPolarAngle=Math.PI*.49
 const sun=new T.DirectionalLight(0xffebc9,3.27)
 sun.position.set(-5,9,-6);sun.castShadow=true
 sun.shadow.mapSize.set(2048,2048)
 Object.assign(sun.shadow.camera,{left:-6,right:6,top:6,bottom:-6,near:.3,far:26})
 sun.shadow.camera.updateProjectionMatrix()
 sun.shadow.normalBias=.005;sun.shadow.bias=-.00022
 const floor=new T.Mesh(new T.PlaneGeometry(100,100),new T.ShadowMaterial({opacity:.23}))
 floor.rotation.x=-Math.PI/2;floor.receiveShadow=true
 scene.add(sun,floor,new T.HemisphereLight(0xfffde7,0xffead2,1.18))
 const light=new T.DirectionalLight(0xfff5e2,1.35);light.position.set(3,2,4);scene.add(light)
 const loader=new T.TextureLoader(),textures=new Map(),pieces=new Map()
 const render=()=>renderer.render(scene,camera)
 controls.addEventListener('change',render)
 function texture(key){
  if(!textures.has(key)){
   const t=loader.load('/materials/'+(key.startsWith('@')?key.slice(1):key+'-diff')+'.jpg',render)
   t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;t.colorSpace=T.SRGBColorSpace
   textures.set(key,t)
  }
  return textures.get(key)
 }
 async function build(key){
  const response=await fetch(base+key+'.dat')
  if(!response.ok)throw Error(key)
  const buffer=await new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
  let p=0
  const obj=new T.Group()
  for(const [material,n,f] of models[key]){
   const g=new T.BufferGeometry(),m=meta[material]
   for(const [name,size] of [['position',3],['normal',3],['uv',2]]){
    g.setAttribute(name,new T.BufferAttribute(new Float32Array(buffer,p,n*size),size));p+=4*n*size
   }
   g.setIndex(new T.BufferAttribute(new Uint32Array(buffer,p,f*3),1));p+=12*f
   const mat=new T.MeshStandardMaterial({color:m.color,roughness:m.rough,metalness:m.metal,side:T.DoubleSide,map:m.map?texture(m.map):null,transparent:m.alpha<1,opacity:m.alpha})
   const mesh=new T.Mesh(g,mat)
   mesh.castShadow=mesh.receiveShadow=true
   obj.add(mesh)
  }
  const box=new T.Box3().setFromObject(obj)
  obj.position.copy(box.getCenter(new T.Vector3())).negate()
  const size=box.getSize(new T.Vector3())
  const group=new T.Group()
  group.add(obj)
  group.scale.setScalar(7/Math.max(size.x,size.y,size.z))
  group.userData={height:size.y*group.scale.x,key}
  return group
 }
 let object,seq=0
 function reset(){
  if(!object)return
  const {height,key}=object.userData
  const dir={kursu:[-.35,.39,-1],ilk:[-.35,.39,-1],sebeke:[-.27,.33,-1],su:[.4,.34,1],tas:[.5,.46,-1]}[key]
  controls.target.set(0,0,0)
  const framed=Math.max((key==='tas'?5:7.8)/camera.aspect,height+1.6,key==='su'?8.2:4.6)
  camera.position.fromArray(dir).setLength(framed/(2*Math.tan(camera.fov*Math.PI/360))+1.55)
  controls.minDistance=1.4;controls.maxDistance=40
  controls.update();render()
 }
 new ResizeObserver(()=>{
  const w=canvas.clientWidth,h=canvas.clientHeight
  if(w&&h){renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();reset()}
 }).observe(canvas)
 $('reset').onclick=reset
 for(const [id,mul] of [['closer',.8],['farther',1.25]])$(id).onclick=()=>{camera.position.multiplyScalar(mul);controls.update()}
 return {async change(key){
  const token=++seq
  $('msg').hidden=false;$('msg').textContent='Model hazırlanıyor…'
  if(!pieces.has(key))pieces.set(key,build(key))
  const model=await pieces.get(key)
  if(token!==seq)return
  if(object)scene.remove(object)
  scene.add(model);object=model;floor.position.y=-model.userData.height/2-.008
  reset();$('msg').hidden=true;canvas.dataset.model=key
 }}
}
