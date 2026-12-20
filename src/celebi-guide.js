import {ceViews} from './celebi-views.js'

function cePlan(active){
 // Diagram of the three volumes. Pins mark subjects, not camera centres.
 const points=[[65,409],[129,345],[129,283],[129,231],[129,181],[42,291],[79,257],[57,180],[204,180],[204,283],[65,362],[27,96],[106,65],[188,40],[276,298],[277,237]]
 const buttons=ceViews.map((v,i)=>{
  const [x,y]=points[i]
  return '<button type="button" class="hcPin" style="width:10.6%;left:'+100*x/320+'%;top:'+100*y/495+'%" data-ce="'+v.id+'" title="'+v.title+'" aria-label="'+v.title+'" aria-current="'+(active===v.id)+'">'+String(i+1).padStart(2,'0')+'</button>'
 }).join('')
 return '<div class="hcMap"><svg viewBox="0 0 320 495" aria-hidden="true">'+
 '<g stroke="#a08d6c" stroke-width="1.6" fill="#e3d4b7"><path d="M43 23H222V95H43V72M43 50V23"/><path d="M239 197H312V271H293M265 271H239Z"/>'+
 '<path d="M19 141H239V321H19Z"/><path d="M95 141V193M95 215V252M95 276V321M163 141V193M163 215V252M163 276V321M19 228H95M163 228H239" fill="none"/>'+
 '<path d="M95 305H163V322H95Z" fill="#f9f1e2"/><path d="M37 364L51 341H79L93 364L79 387H51Z" fill="#93c2bf"/>'+
 '<path d="M10 449H306" stroke-width="7"/></g>'+
 '<g fill="#243a33" font-family="inherit" text-anchor="middle" font-size="12">'+
 '<text x="123" y="117">Eski mutfak</text><text x="276" y="187">Fırın</text>'+
 '<text x="211" y="393">Çelebi Dairesi</text><text x="171" y="427">Bahçe</text><text x="154" y="476">Kuzey hücrelerine</text>'+
 '<text x="287" y="365">K</text><path d="M287 330L280 351L287 346L294 351Z"/></g></svg>'+buttons+'</div>'
}
export function ceGuide(active){
 const button=i=>{
  const v=ceViews[i]
  return '<button type="button" data-ce="'+v.id+'" aria-current="'+(v.id===active)+'"><b>'+String(i+1).padStart(2,'0')+'</b> '+v.title+'</button>'
 }
 return '<h2>Çelebi Dairesi ve arka bahçe</h2><div class="hcGrid">'+cePlan(active)+
 '<div><p>Plan üzerindeki bir numarayı veya aşağıdaki başlıklardan birini seçin. Kuzey yukarıda.</p>'+
 '<div class="roomlist ceList">'+ceViews.map((v,i)=>button(i)).join('')+'</div>'+
 '<p class="muted">Şema ölçekli değildir. Konut ve fırın yan yana. Daha kuzeyde, batı kapısı beyaz taşla çevrili eski mutfak bulunuyor. Oda düzeni ve güncel ziyaret izni doğrulanmadı.</p></div></div>'
}
