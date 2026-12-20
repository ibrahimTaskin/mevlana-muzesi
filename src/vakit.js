import {cityLight,windowSeeds} from './sehir-isik.js'
import * as T from 'three'
import {HDRLoader} from 'three/addons/loaders/HDRLoader.js'

// Camera and shadow directions share the same world axes as the HDR panoramas.
function direction(az,el){
 const a=az*Math.PI/180,e=el*Math.PI/180
 return [Math.cos(a)*Math.cos(e),Math.sin(e),Math.sin(a)*Math.cos(e)]
}
const periods={
 day:{dir:[-88,48,24],key:0xffdfb5,power:3.75,sky:0xfff7eb,ground:0xc5a987,fog:0x9dabb8,density:.00245,background:.77,env:1,hemisphere:1,wash:0},
 sunset:{dir:direction(-150,6.15),key:0xff733f,power:4.55,sky:0xffaf95,ground:0xba6a5b,fog:0xbb7968,density:.00315,background:.82,env:.72,hemisphere:.81,wash:.33},
 night:{dir:direction(-32,23),key:0x91baff,power:.52,sky:0x94bfff,ground:0x4a557c,fog:0x23334f,density:.0076,background:.97,env:.5,hemisphere:.39,wash:1}
}

// Low-frequency bounce from architectural floodlights, in world metres.
// The sharp shadows of the key light and local fixtures remain in the live pass.
function lightVolume(){
 const W=192,H=64,D=224,s=.625
 const field=new Uint8Array(W*H*D*4)
 function pool(x,y,z,rx,ry,rz,power,color=[1,.474,.162]){
  const cx=(x+76)/s-.5,cy=(y+3)/s-.5,cz=(z+94)/s-.5
  rx/=s;ry/=s;rz/=s
  for(let k=Math.max(0,Math.floor(cz-rz));k<Math.min(D,cz+rz);k++)
   for(let j=Math.max(0,Math.floor(cy-ry));j<Math.min(H,cy+ry);j++)
    for(let i=Math.max(0,Math.floor(cx-rx));i<Math.min(W,cx+rx);i++){
     const d=((i-cx)/rx)**2+((j-cy)/ry)**2+((k-cz)/rz)**2
     if(d>=1)continue
     const q=4*(i+W*(j+k*H)),v=125*power*(1-d)**2
     for(let a=0;a<3;a++)field[q+a]=Math.min(255,field[q+a]+Math.round(v*color[a]))
    }
 }
 // Garden façades, portico, fountain, and the two lines of dervish cells.
 for(const z of [-27,-21,-15,-8.1,-2,3])pool(-21.8,2,z,3.8,9,4.7,.98)
 for(const z of [-11,-8.2,-5])pool(-29.5,2,z,4,6.5,3.45,.91)
 for(const x of [-19,-12,-5,2,10]){
  pool(x,2,5.4,5,8,3.6,.83);pool(x,2,-29.5,5.6,9,3.6,.78)
 }
 for(const z of [-25,-17,-9,0])pool(13.2,2,z,3,9,5.4,.86)
 for(let z=-42;z<12;z+=4.29)pool(-59.3,1.9,z,4.6,5.3,2.9,.68)
 for(let x=-54;x<-34;x+=4.29)pool(x,2,-38.4,3,5.45,4.25,.78)
 for(const [x,z] of [[-40,-16.33],[-52,4.32],[-44,-33],[-43,23],[-29,16],[-29,6],[-16.6,8],[21,12],[-54,16],[-63,15],[-51,-62],[-50,-76]]){
  pool(x,1,z,7.4,6.7,7.4,.7)
  pool(x,4.6,z,4.7,5.3,4.7,.63)
 }
 for(const [x,z] of [[-55,-7.7],[-47,-8],[-37,-8],[-36,-21],[-47,-26],[-50,-38],[-43,5],[-24,14],[-7,12],[8,10],[15,-5],[15,-19],[-50,-49],[-51,-58]]){
  pool(x,.2,z,6.28,2.65,6.28,.37)
 }
 // Warm stone, cooler turquoise drum and illuminated gilded finial.
 pool(-23,12,-12.6,3.4,16,3.4,1.33)
 pool(-23,24,-12.6,3.4,9,3.4,1.08)
 for(const [x,z] of [[-13,-21],[4,-21],[-8.5,-2],[8.5,-2],[0,-8]])pool(x,11,z,11,10,10,.48,[1,.62,.36])
 pool(0,12,0,9,9,9,.75)
 pool(0,18,0,8,10,8,1.05,[.6,1,.89])
 pool(0,25,0,3,5,3,1.75)
 const fieldMap=new T.Data3DTexture(field,W,H,D)
 fieldMap.minFilter=fieldMap.magFilter=T.LinearFilter
 fieldMap.needsUpdate=true
 return fieldMap
}
// Point sources around the entrances and at the garden path edges.
// Use the same seven proximity-ranked sources for both shadow backends.
const courtyard=[
 [-54.8,2.6,-10.8,24],[-45.6,2.6,-6.3,27],[-36.7,2.7,-10.3,32],
 // Wash the entrance from above without blowing out the gilded cipher.
 [-31.1,4.32,-8.48,32],[-45,3.2,-17.4,37],[-40,3.4,-16.3,23],[-48,2.4,-26,25],
 [-38,3,-33,32],[-58,2,-30,24],[-55,2,3,32],[-41,2,3,23],[-56,2.4,12,25],
 [-31,2.9,9,29],[-18,3,13,24],[-6,2.6,12,25],[8,2.5,10,32],
 [15,2.7,1,28],[15,2.8,-11,33],[15,2.7,-21,27],[-10,2,-34,26],[-50,2.8,-58,35]
].map(([x,y,z,power])=>({pos:[x,y,z],size:.42,tint:0xffce91,power,yard:true}))
export function daylight(scene,renderer,sun,skyLight,daySky,indoorLights,field,groundShadows){
 field.set('day')
 let mode='day',settings=periods.day
 const nightLights=[...indoorLights,...courtyard]
 const skies={day:daySky},pending={}
 const night={value:0},glow={value:0},volume={value:lightVolume()}
 const seen=new Set(),norm=new T.Vector3()
 const lamps=[]
 scene.traverse(obj=>{
  const m=obj.material
  const glass=obj.name==='ufuk/kentCam'
  if(glass)windowSeeds(obj.geometry)
  if(!m?.isMeshStandardMaterial||seen.has(m))return
  seen.add(m)
  field.apply(m)
  const name=obj.name.split('/').at(-1)
  if(obj.name.startsWith('ufuk/'))cityLight(m,night,glass,name,glow,groundShadows)
  const window=['pane','upperPane','mbCam','kiRevzen','masjidPane','revzen','htCam'].includes(name)
  if(m.emissiveIntensity>0&&m.emissive.getHex()!==0&&!window)lamps.push([m,m.emissiveIntensity])
  if(!window&&(m.transparent||!(/^(pave|hzA|stone|lead|zinc|gesso|ashlar|cut|trim|lime|lawn|cedar|marble|wood|iron|brass|gold|whiteAshlar|slab|clay|kiSove|kiAlci|bark|leaf|ceTas|badana|mermer)/.test(name)||/^(hzAvlu|hadra|minare|revak|sadirvan|tilavetGiris|tacKapi|bahce|selsebil|havuz|fatma|sinan|hurrem|hasan|mehmet|eflaki|mesKasnak|semaKasnak|cam)/.test(obj.name))))return
  const westPane=obj.name==='camBati/pane'
  const before=m.onBeforeCompile,key=m.customProgramCacheKey()
  m.customProgramCacheKey=()=>key+(westPane?'-open-west-v1':window?'-window-v2':'-bounce-v2')
  m.onBeforeCompile=function(shader,r){
   before.call(this,shader,r)
   shader.uniforms.museumDusk=glow
   shader.uniforms.museumLightMap=volume
   shader.fragmentShader='uniform float museumDusk;\nuniform highp sampler3D museumLightMap;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
    ${westPane?`// Exposure difference between the shaded interior and the bright courtyard.
    if(cameraPosition.x > -21.38){
     vec3 q=cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz;
     float edge=smoothstep(.0,.16,min(.61-abs(q.z-.1875),min(q.y-.94,2.81-q.y)));
     float day=1.-museumDusk;
     vec3 sky=mix(vec3(1.8,.91,.52),vec3(1.13,1.34,1.59),day*day*day);
     outgoingLight=mix(outgoingLight,sky*(.82+.8*edge),day*(.68+.26*edge));
     diffuseColor.a=mix(diffuseColor.a,.58+.13*edge,day);
    }`:''}
    if(museumDusk>0.){
     vec3 Pworld=cameraPosition-transformDirectionByInverseViewMatrix(normalize(vViewPosition),viewMatrix)*length(vViewPosition);
     vec3 uvw=(Pworld+vec3(76.,3.,94.))/vec3(120.,40.,140.);
     vec3 bounce=texture(museumLightMap,uvw).rgb;
     ${window?`float warmth=.54+.16*sin(floor(Pworld.x*0.5)+floor(Pworld.z*0.5)*3.);
     outgoingLight=mix(outgoingLight,vec3(.75,.34,.097)*warmth+bounce*.22,museumDusk*.77);
     diffuseColor.a=mix(diffuseColor.a,max(diffuseColor.a,.36),museumDusk);`:
     `vec3 N=transformDirectionByInverseViewMatrix(normal,viewMatrix);
      float onDome=(1.-smoothstep(3.8,5.6,length(Pworld.xz)))*smoothstep(12.,15.,Pworld.y);
      float broad=.51+.56*max(0.,dot(N,normalize(vec3(-.61,.38,.71))))+.25*max(0.,N.x);
      float accent=.12+.92*pow(max(0.,dot(N,normalize(vec3(-.48,.08,1.)))),2.)+
                   .34*pow(max(0.,dot(N,normalize(vec3(1.,.22,-.74)))),3.);
      float shape=mix(broad,accent,onDome);
      outgoingLight+=museumDusk*diffuseColor.rgb*bounce*(2.16*shape);`}
    }
    #include <opaque_fragment>
   `)
  }
 })
 function loadSky(name){
  if(skies[name])return Promise.resolve()
  return pending[name]??=new HDRLoader().loadAsync('/materials/'+(name==='sunset'?'afterglow':'moonlight')+'.hdr').then(env=>{
   env.mapping=T.EquirectangularReflectionMapping
   skies[name]=env
  }).finally(()=>delete pending[name])
 }
 const load=name=>Promise.all([loadSky(name),field.load(name)])
 function set(name){
  if(mode===name)return
  field.set(name)
  settings=periods[name];mode=name
  const p=settings
  sun.position.copy(sun.target.position).add(norm.fromArray(p.dir).normalize().multiplyScalar(Math.hypot(88,48,24)))
  if(name==='day')sun.position.set(-108,49,16)
  sun.color.setHex(p.key);sun.intensity=p.power
  skyLight.color.setHex(p.sky);skyLight.groundColor.setHex(p.ground)
  scene.background=scene.environment=skies[name]
  scene.backgroundRotation.y=scene.environmentRotation.y=name==='day'?2.094:0
  scene.backgroundIntensity=p.background
  scene.fog.color.setHex(p.fog);scene.fog.density=p.density
  night.value=name==='night'?1:0
  glow.value=p.wash
  for(const [m,intensity] of lamps)m.emissiveIntensity=intensity*(1+.17*p.wash)
  renderer.shadowMap.needsUpdate=true
 }
 function adapt(inside,bloom){
  const p=settings
  scene.environmentIntensity*=p.env
  skyLight.intensity*=mode==='night'?T.MathUtils.lerp(p.hemisphere,.57,inside):p.hemisphere
  if(bloom)bloom.strength=T.MathUtils.lerp(.024+p.wash*.105,.054+p.wash*.028,inside)
 }
 return {load,set,adapt,lights:()=>mode==='night'?nightLights:indoorLights,name:()=>mode,direction:()=>settings.dir}
}
