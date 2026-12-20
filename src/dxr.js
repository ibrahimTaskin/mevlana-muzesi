import * as T from 'three'
import {cameraPacket} from './dxr-view.js'

// Decode the screen-space visibility buffer only on matching surfaces. This
// keeps subpixel grilles and foliage from casting their mask on distant walls.
const common=`
uniform sampler2D museumDxr;
uniform vec4 museumViewport;
uniform vec3 museumEye;
void museumSample(float depth, out vec4 weights, out vec4 flags, out float sunValue, out float coverage) {
 vec2 scale=museumViewport.zw/max(vec2(1.),museumViewport.xy);
 vec2 pixel=gl_FragCoord.xy*scale-.5;
 vec2 f=fract(pixel);
 vec2 p=(floor(pixel)+.5)/max(vec2(1.),museumViewport.zw);
 vec2 d=1./max(vec2(1.),museumViewport.zw);
 vec4 a=texture2D(museumDxr,p);
 vec4 b=texture2D(museumDxr,p+vec2(d.x,0.));
 vec4 c=texture2D(museumDxr,p+vec2(0.,d.y));
 vec4 e=texture2D(museumDxr,p+d);
 vec4 raw=floor(vec4(a.r,b.r,c.r,e.r)*255.+.5)+256.*floor(vec4(a.g,b.g,c.g,e.g)*255.+.5);
 vec4 z=exp2(raw/4096.-5.);
 vec2 lens=max(scale,vec2(.01));
 float slope=abs(dFdx(depth))/lens.x+abs(dFdy(depth))/lens.y;
 float band=.004+clamp(slope,.002*depth,.035*depth);
 vec4 w=vec4((1.-f.x)*(1.-f.y),f.x*(1.-f.y),(1.-f.x)*f.y,f.x*f.y);
 w*=step(vec4(1.),raw)*(1.-smoothstep(vec4(band*.4),vec4(band*1.45),abs(z-depth)));
 float total=dot(w,vec4(1.));
 weights=w/max(.0001,total);
 coverage=smoothstep(.1,.72,total);
 sunValue=dot(weights,vec4(a.b,b.b,c.b,e.b));
 flags=floor(vec4(a.a,b.a,c.a,e.a)*255.+.5);
}
`
function inject(material,shared){
 const prior=material.onBeforeCompile,cache=material.customProgramCacheKey()
 material.customProgramCacheKey=()=>cache+'-museum-dxr-v1'
 material.onBeforeCompile=function(shader,renderer){
  prior.call(this,shader,renderer)
  Object.assign(shader.uniforms,shared)
  let fs=shader.fragmentShader.replace('#include <lights_fragment_begin>',T.ShaderChunk.lights_fragment_begin)
  fs=fs.replace('void main() {',common+'\nvoid main() {')
  fs=fs.replace('vec3 geometryPosition = - vViewPosition;',`
   vec3 geometryPosition = - vViewPosition;
   vec4 rtWeights=vec4(0.),rtFlags=vec4(0.);
   float rtSun=1.,rtCoverage=0.;
   if(museumViewport.z>0. && distance(cameraPosition,museumEye)<.0001){
     museumSample(vViewPosition.z, rtWeights, rtFlags, rtSun, rtCoverage);
   }
  `)
  fs=fs.replace('getPointLightInfo( pointLight, geometryPosition, directLight );',line=>line+`
   directLight.color *= mix(1., .38+.62*dot(rtWeights, mod(floor(rtFlags/exp2(float(UNROLLED_LOOP_INDEX))),2.)),rtCoverage);
  `)
  fs=fs.replace(/directLight\.color \*= \( directLight\.visible && receiveShadow \) \? getShadow\( directionalShadowMap[^;]*;/,
   line=>'directLight.color *= mix( '+line.slice(line.indexOf('=')+1,-1)+', rtSun, rtCoverage );')
  if(!fs.includes('uniform sampler2D museumDxr')||!fs.includes('float rtSun')||!fs.includes('rtSun, rtCoverage );')||!fs.includes('rtFlags/exp2'))throw Error('Three.js DXR shader hooks')
  shader.fragmentShader=fs
 }
}

export function connectDXR({available,renderer,camera,scene,render,invalidate,notify,direction}){
 const btn=document.getElementById('liveRtx'),title=btn.querySelector('span')
 const local=location.protocol==='http:'&&['localhost','127.0.0.1'].includes(location.hostname)
 const capable=available&&local
 const eye=new T.Vector3(),viewport=new T.Vector4()
 let tex=null,link=null,ready=false,enabled=false,active=false,requested=false,busy=null,revision=0,seq=0,timer=0
 let prev=null,restAt=0,still=null
 const same=f=>f&&f.revision===revision&&camera.position.equals(f.pos)&&camera.quaternion.equals(f.q)&&camera.fov===f.fov&&camera.aspect===f.ratio
 const stats={fullFrames:0,reused:0,frames:0,discarded:0,overruns:0,errors:0,active:false,adapter:null,tier:0,latest:null}
 const uniforms={museumDxr:{value:null},museumEye:{value:eye},museumViewport:{value:viewport}}
 if(capable){
  const seen=new Set()
  scene.traverse(o=>{
   const m=o.material
   if(m?.isMeshStandardMaterial&&!seen.has(m)&&!m.transparent){seen.add(m);inject(m,uniforms)}
  })
 }
 btn.disabled=!capable
 btn.title=capable?'Gezi sırasında ışın izlemeli gölgeleri aç veya kapat':'Canlı RTX için uyumlu ekran kartı, DXR ve yerel başlatıcı gerekli.'
 const idle=document.getElementById('idleRtx')
 idle.disabled=!capable
 idle.title=capable?'Duraklarda eşleşen hazır galeri görüntüsünü göster':btn.title
 status('Canlı RTX','off')
 function status(text,state){
  title.textContent=text;btn.dataset.state=capable?state:'unavailable'
  btn.setAttribute('aria-pressed',String(enabled))
  stats.active=ready
 }
 function clear(){
  revision++;ready=false;enabled=false;stats.active=false;busy=null;still=null;prev=null;clearTimeout(timer)
  viewport.set(0,0,0,0)
  const old=link;link=null
  if(old){old.onmessage=old.onerror=old.onclose=null;old.close()}
  tex?.dispose();tex=null;uniforms.museumDxr.value=null
  status('Canlı RTX','off')
  invalidate()
 }
 function failed(){
  stats.errors++;clear();requested=false
  status('RTX dene','error')
  notify('Canlı RTX bağlantısı kurulamadı. Gezi standart gölgelerle sürüyor.',4900)
 }
 function connect(){
  if(!active||!capable||!requested||link)return
  enabled=true
  status('RTX açılıyor…','loading')
  let ws
  try{ws=new WebSocket('ws://'+location.host+'/api/dxr')}catch{failed();return}
  link=ws;ws.binaryType='arraybuffer'
  timer=setTimeout(failed,26000)
  ws.onerror=ws.onclose=()=>{if(link===ws)failed()}
  ws.onmessage=e=>{
   if(link!==ws)return
   clearTimeout(timer)
   if(!ready){
    let meta
    try{meta=JSON.parse(e.data)}catch{failed();return}
    if(meta.tier<11||meta.packet!==192||meta.maxPixels!==2097152||!/NVIDIA.*RTX/i.test(meta.adapter)){failed();return}
    stats.adapter=meta.adapter;stats.tier=meta.tier;stats.triangles=meta.triangles
    ready=true;status('Canlı RTX','ready')
    invalidate();return
   }
   const frame=busy;busy=null
   if(!frame||!(e.data instanceof ArrayBuffer)||e.data.byteLength!==16+4*frame.w*frame.h){failed();return}
   const head=new Int32Array(e.data,0,4)
   if(head[0]!==frame.id||head[1]!==frame.w||head[2]!==frame.h){failed();return}
   const latency=performance.now()-frame.sent
   if(!active||revision!==frame.revision||document.hidden||document.querySelector('dialog[open]')||latency>120||(frame.full&&!same(frame))){
    stats.discarded++;invalidate();return
   }
   still=frame.full?frame:null
   if(frame.full)stats.fullFrames++
   const pixels=new Uint8Array(e.data,16)
   if(!tex||frame.w!==tex.image.width||frame.h!==tex.image.height){
    tex?.dispose()
    tex=new T.DataTexture(pixels,frame.w,frame.h,T.RGBAFormat,T.UnsignedByteType)
    tex.generateMipmaps=false;tex.minFilter=tex.magFilter=T.NearestFilter
    tex.name='DXR visibility';uniforms.museumDxr.value=tex
   }else tex.image.data=pixels
   tex.needsUpdate=true
   eye.copy(frame.pos)
   const gl=renderer.getContext()
   viewport.set(gl.drawingBufferWidth,gl.drawingBufferHeight,frame.w,frame.h)
   const pos=camera.position.clone(),q=camera.quaternion.clone(),fov=camera.fov
   // Latch rasterization to the pose actually traced, then restore the
   // free-running controller. Never composite a new pose over an old mask.
   camera.position.copy(frame.pos);camera.quaternion.copy(frame.q);camera.fov=frame.fov;camera.updateProjectionMatrix()
   try{
    render(frame.time,frame.lights)
    stats.frames++
    stats.latest={id:frame.id,direction:direction?.(),full:frame.full,w:frame.w,h:frame.h,pos:frame.pos.toArray(),q:frame.q.toArray(),fov:frame.fov,aspect:camera.aspect,latency,nativeMs:head[3]/1000}
   }finally{
    viewport.set(0,0,0,0)
    camera.position.copy(pos);camera.quaternion.copy(q);camera.fov=fov;camera.updateProjectionMatrix()
    camera.updateMatrixWorld()
   }
  }
 }
 function trace(now,lights){
  if(!ready||link?.readyState!==WebSocket.OPEN)return false
  const ratio=camera.aspect
  if(!same(prev)){
   prev={revision,ratio,fov:camera.fov,pos:camera.position.clone(),q:camera.quaternion.clone()}
   restAt=now+240;still=null
  }
  if(busy){stats.overruns++;invalidate();return true}
  const gl=renderer.getContext(),pw=gl.drawingBufferWidth,ph=gl.drawingBufferHeight
  if(same(still)){
   eye.copy(still.pos);viewport.set(pw,ph,still.w,still.h)
   try{render(now,still.lights);stats.reused++}finally{viewport.set(0,0,0,0)}
   return true
  }
  const full=now>=restAt
  const budget=full?2097152:331776
  const scale=Math.min(1,Math.sqrt(budget/(pw*ph)),4096/pw,4096/ph)
  const w=Math.max(8,Math.floor(scale*pw)),h=Math.max(8,Math.floor(scale*ph))
  const id=seq=seq%16777214+1
  const lamps=lights.slice(0,7)
  busy={...prev,id,w,h,full,time:now,lights:lamps,sent:performance.now()}
  const data=cameraPacket(camera,lamps,id,w,h,direction?.())
  data[15]=full?1:0
  link.send(data)
  timer=setTimeout(failed,7200)
  return true
 }
 btn.onclick=()=>{
  if(!capable)return
  requested=!enabled
  if(requested)connect()
  else clear()
 }
 return {
  trace,change(){revision++;active=true},resize(){revision++},
  stop(){active=false;requested=false;clear()},state(){return {...stats,requested,enabled,pending:!!busy}}
 }
}
