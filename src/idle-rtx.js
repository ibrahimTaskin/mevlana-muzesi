// Only reuse gallery images at the exact camera pose. No render jobs or GPU parking.
export function idleRTX(view,notify,stops){
 const button=document.getElementById('idleRtx'),still=document.getElementById('rayLayer')
 const label=button.querySelector('span')
 let enabled=false,latest='',after=0,frame=0,epoch=0
 const key=s=>[...s.pos,...s.target,s.fov,s.aspect,s.akis?1:0].map(n=>n.toFixed(7)).join('/')
 const preset=new Map(stops.map(p=>{
  const delta=p.target.map((v,i)=>v-p.pos[i]),d=Math.hypot(...delta)
  return [key({...p,aspect:16/9,target:p.pos.map((v,i)=>v+delta[i]/d)}),'/shots/'+p.id+'.jpg']
 }))
 function clear(){
  epoch++
  still.hidden=true
  still.removeAttribute('src')
  label.textContent='Durunca RTX'
  after=performance.now()+1650
 }
 window.addEventListener('museum-motion',()=>{if(enabled)clear()})
 function toggle(on){
  enabled=on
  button.setAttribute('aria-pressed',String(on))
  cancelAnimationFrame(frame);clear();latest=''
  if(enabled)frame=requestAnimationFrame(tick)
 }
 function tick(now){
  if(!enabled)return
  frame=requestAnimationFrame(tick)
  const k=key(view())
  if(latest!==k){latest=k;clear()}
  if(document.hidden||document.querySelector('dialog[open]')){
   if(after===Infinity&&still.hidden)clear()
   after=now+1650
   return
  }
  if(!still.hidden||now<after)return
  after=Infinity
  const src=preset.get(k)
  if(src)show(src,k,epoch)
 }
 async function show(src,k,id){
  const img=new Image()
  img.src=src
  try{await img.decode()}catch{return}
  if(!enabled||id!==epoch||key(view())!==k||document.hidden||document.querySelector('dialog[open]'))return
  still.src=src;still.hidden=false
  label.textContent='RTX görünümü'
 }
 button.onclick=()=>{
  if(button.disabled)return
  toggle(!enabled)
  notify(enabled?'Duraklarda kamera açısı eşleşirse hazır galeri görüntüsü gösterilir.':'Otomatik RTX kapatıldı.',3800)
 }
 let supportsStill=false,normalTitle=''
 return {stop:()=>toggle(false),period(name){
  if(name!=='day'){
   if(!button.dataset.paused){
    supportsStill=!button.disabled;normalTitle=button.title
    button.dataset.paused='true'
   }
   toggle(false)
   button.disabled=true
   button.title='Durunca RTX yalnızca Gün içi görünümünde kullanılabilir.'
  }else if(button.dataset.paused){
   delete button.dataset.paused
   button.disabled=!supportsStill
   button.title=normalTitle
  }
 }}
}
