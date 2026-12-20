// These are the exact images mapped to the four concave mouldings.
import {stops} from './places.js'
const walls=[
 ['mydogu','Doğu','myD'],['myguney','Güney','myG'],['mybati','Batı','myB'],['mykuzey','Kuzey','myK']
]
export function inspectLink(id){
 if(!['meydan','mytavan',...walls.map(w=>w[0])].includes(id))return ''
 return '<button class="primary" data-horizon="'+(id==='meydan'||id==='mytavan'?'mydogu':id)+'">Dört manzarayı incele</button>'
}
export function painting(id){
 const [key,dir,art]=walls.find(t=>t[0]===id)||walls[0]
 const i=stops.findIndex(t=>t.id===key),item=stops[i]
 const nav=walls.map(([k,side])=>'<button type="button" data-horizon="'+k+'" aria-pressed="'+(k===key)+'">'+side+'</button>').join('')
 return '<section class="murals"><p class="mLocation">Meydân-ı Şerif &nbsp; / &nbsp; Tavan eteği</p>'+
 '<div class="mDirections" aria-label="Duvarı seç">'+nav+'</div>'+
 '<h2>'+item.title+'</h2><div class="mField" tabindex="0" aria-label="Resmin ayrıntılarını kaydırarak inceleyin">'+
 '<img draggable="false" src="/materials/'+art+'.jpg" alt="'+dir+' duvarı · '+item.title+'"></div>'+
 '<div class="mTools"><button type="button" id="mZoom" aria-pressed="false">Ayrıntıya yaklaş</button>'+
 '<button type="button" data-mb-jump="'+i+'">Odada gör ↗</button></div>'+
 '<p>'+item.info+'</p><p class="muted">Modeldeki kıvrımlı yüzey burada düz olarak açıldı. Çizimler, yayımlanan tanımlardan yorumlandı. '+
 '<a href="https://isamveri.org/pdfdrg/D195092/2007/2007_SAHINTEKINALPP.pdf#page=8" rel="noreferrer" target="_blank">Yayın ↗</a></p></section>'
}
export function enableInspection(root){
 const field=root.querySelector('.mField'),zoom=root.querySelector('#mZoom')
 const toggle=()=>{
  const on=field.classList.toggle('closeup')
  zoom.setAttribute('aria-pressed',on)
  zoom.textContent=on?'Tümünü gör':'Ayrıntıya yaklaş'
  field.scrollLeft=(field.scrollWidth-field.clientWidth)/2
  field.scrollTop=(field.scrollHeight-field.clientHeight)/2
  if(on)field.focus({preventScroll:true})
 }
 let drag=null
 zoom.onclick=toggle
 field.onpointerdown=e=>{
  if(e.button!==0||e.pointerType!=='mouse'||!field.classList.contains('closeup'))return
  field.setPointerCapture(e.pointerId)
  drag=[field.scrollLeft+e.clientX,field.scrollTop+e.clientY]
 }
 field.onpointermove=e=>{if(drag){field.scrollLeft=drag[0]-e.clientX;field.scrollTop=drag[1]-e.clientY}}
 field.onlostpointercapture=field.onpointerup=field.onpointercancel=()=>{drag=null}
 field.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();toggle()}}
}
