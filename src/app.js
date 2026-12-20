import './hucre.css'
import './manzara.css'
import {painting,inspectLink,enableInspection} from './manzara.js'
import {libraryViews,libraryLinks} from './niyaz-views.js'
import {ceViews} from './celebi-views.js'
import {ceGuide} from './celebi-guide.js'
import {cellGuide,cellViews} from './hucre-guide.js'
import './style.css'
import {kitchenGuide,kitchenStops} from './matbah-guide.js'
import {semaGuide,southArch} from './sema-guide.js'
import {avluViews,plots,bedTrees} from './avlu-plan.js'
import {levhalar} from './levhalar.js'
let panel=null
import {idleRTX} from './idle-rtx.js'
import {cells} from './cells.js'
import {areaStops} from './konum.js'
import {stops,vaultView,postView,wallView,gateView} from './places.js'
const $=s=>document.querySelector(s),by=id=>document.getElementById(id),bind=(id,fn)=>by(id).onclick=fn
const channel=$('.channelLink')
const channelUrl=import.meta.env.VITE_YOUTUBE_CHANNEL_URL?.trim() ?? channel.href
if(/^https:\/\/(?:www\.)?youtube\.com\/(?:@|channel\/|c\/|user\/)[^/?#\s]+\/?$/i.test(channelUrl))channel.href=channelUrl
else channel.hidden=true
const paths={
 map:'M3 5 9 3l6 2 6-2v16l-6 2-6-2-6 2z M9 3v16M15 5v16',
 info:'M21.6 12a9.6 9.6 0 1 1-19.2 0 9.6 9.6 0 0 1 19.2 0ZM12 11v6m0-10v.6',
 mute:'M3 9h4l5-4v14l-5-4H3z M17 9l5 6m0-6-5 6',
 sound:'M3 9h4l5-4v14l-5-4H3z M15 8q4 4 0 8m3-11q7 7 0 14',
 full:'M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6',
 small:'M3 9H9V3M15 3v6h6M21 15h-6v6M9 21v-6H3',
 pin:'M19.5 9.4c0 5-7.5 12.4-7.5 12.4S4.5 14.4 4.5 9.4a7.5 7.5 0 1 1 15 0ZM14.7 9.4a2.7 2.7 0 1 1-5.4 0 2.7 2.7 0 1 1 5.4 0Z',
 compass:'M22 12A10 10 0 1 1 2 12a10 10 0 1 1 20 0ZM7 17l3-7 7-3-3 7Z M10 10l4 4',
 arrow:'M3 12h17m-7-7 7 7-7 7',back:'M21 12H4m7-7-7 7 7 7',x:'M5 5l14 14M19 5 5 19',
 camera:'M3 7h4l2-3h6l2 3h4v13H3ZM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0Z',
 day:'M16.5 12A4.5 4.5 0 1 1 7.5 12a4.5 4.5 0 1 1 9 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5',
 dusk:'M2 17h20M5 21h14M6 16a6 6 0 0 1 12 0M12 2v5m-2-2 2 2 2-2M2 9l2 1m16 0 2-1',
 night:'M20.7 14.4A9.2 9.2 0 0 1 9.6 3.3a9.1 9.1 0 1 0 11.1 11.1ZM17.5 3v5M15 5.5h5',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z'
}
function icon(name){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[name]+'"/></svg>'}
document.querySelectorAll('[data-icon]').forEach(i=>i.innerHTML=icon(i.dataset.icon))
const body=document.body,sheet=by('sheet'),content=$('#sheet section'),pad=n=>String(n).padStart(2,'0'),url=i=>'/shots/'+stops[i].id+'.jpg'
let room=null,index=0,live=false,tour,initializing,toastTimer,loadId=0
// Walking changes the information button without jumping to a new gallery
// camera, changing the URL or losing the stop used by Escape.
let walkingArea=null
function tourDetails(){
 if(!walkingArea)return {p:panel||room||stops[index],index,room,panel}
 const id=areaStops[walkingArea]
 const base=stops.findIndex(s=>s.id===id)
 const view=base<0?ceViews.find(v=>v.id===id):null
 const source=view||avluViews.find(v=>v.title===walkingArea)||stops[base]
 const info=walkingArea==='Doğu Bahçesi'
  ?'Doğudaki açık türbe Mehmet Bey’e aittir. Kuzeye doğru yürüdüğünüzde Eflâkî Dede’nin bulunduğu bölüme ve Semahane’nin doğu girişine ulaşırsınız.'
  :source.info
 return {p:{...source,title:walkingArea,info},index:view?stops.findIndex(s=>s.id==='celebi'):base,room:view,panel:null}
}
function followWalk(name){
 if(walkingArea===name)return
 walkingArea=name
 body.classList.toggle('readingArt',!!panel&&!name)
 by('liveTitle').textContent=tourDetails().p.title
}
const support=Promise.resolve({dxr:false})
const automatic=idleRTX(()=>tour.state(),toast,stops)
const wrap=i=>(i+stops.length)%stops.length
const names=['Genel bakış','Avlu','Yeşil Kubbe','Şadırvan','Tilâvet Odası','Dâhil-i Uşşâk','Türbe','Post Kubbesi','Semahane','Mescit','Hücreler','Derviş Odası','Matbah','Meydan','Havuz','Selsebil','Türbeler','Kütüphane','Çelebi Dairesi','Somat ve Talim','Hürrem Paşa','Sinan Paşa','Hasan Paşa','Fatma Hatun','Mehmet Bey','Eflâkî Dede','Matbah Kileri','Mahfil','Gümüş Eşik','Ceviz Sanduka','Yıldız Tonoz','Minyatürler','Semahane Kubbesi','Çini Kuşağı','Sikkeli Alem','Minare','Mihrap','Mescit Kubbesi','Kürsü','Müezzin Mahfili','Üst Kat','Taç Kapı','Çift Çanak','İkiz Kemerler','Suluk','Ejder Başlı Lüle','Havuz Döşemesi','Dokuz Kâse','Lahit Kapağı','Arka Cephe','Kuzey Revakı','Hacı Bey Sandukası','Kasnak ve Işıklıklar','Kıbâbü’l-aktâb Kapısı','Renkli Başlık','Kubbe Madalyonları','Mehmet Bey Sandukası','Üç Sıra Yazı','Bâb-ı Şerif','Giriş Döşemesi','Gümüş Kapı','Gümüş Kapı Kanadı','Tilâvet Kubbesi','Kuzey Duvarı','II. Mahmud Levhası','Avluya Bakış','Kapı Üstü Levhası',...stops.slice(67).map(s=>s.title)]
function roofView(p){return ['avluhava','cevre','kubbeler','alem','kusak','minare','pfener','pavize','paski','pkat','pdis','psarkit'].includes(p.id)}
function roofHint(){
 toast(matchMedia('(pointer:coarse)').matches?'Yan tuşlarla çevresinde dönün, ileri ve geri tuşlarıyla mesafeyi değiştirin.':'A ve D ile çevresinde dönün  ·  W ve S ile yaklaşın veya uzaklaşın',4900)
}
function toast(msg,delay=3800){
 clearTimeout(toastTimer);by('toast').textContent=msg;by('toast').hidden=false
 toastTimer=setTimeout(()=>by('toast').hidden=true,delay)
}
function rail(){
 const count=innerWidth<=1050?4:5,first=Math.min(Math.max(0,index-1),stops.length-count)
 by('rail').innerHTML=stops.slice(first,first+count).map((s,j)=>{
 const k=first+j
 return '<button aria-label="'+s.title+'" data-place="'+k+'" class="thumb '+(index===k?'active':'')+'"><img alt="" src="'+url(k)+'"><span>'+names[k]+'</span></button>'
 }).join('')
}
function select(i){
 if(live&&[15,47,48,49].includes(index)){
  clearTimeout(toastTimer);by('toast').hidden=true
 }
 if(sheet.open)sheet.close()
 body.classList.remove('readingArt')
 walkingArea=null;panel=null;room=null;index=wrap(i)
 const p=stops[index]
 by('location').textContent=index?p.sub.toLocaleUpperCase('tr-TR'):'KONYA, TÜRKİYE'
 by('headline').innerHTML=index?p.title:'Mevlâna<br>Müzesi'
 body.classList.toggle('other',index!==0)
 by('liveTitle').textContent=p.title
 by('index').textContent=pad(index+1);by('total').textContent=pad(stops.length)
 $('.progress div').style.width=(index+1)/stops.length*100+'%'
 $('#start span').textContent=index?'Burayı keşfet':'Tura başla'
 if(by('cover').getAttribute('src')!==url(index)){
  const img=new Image(),current=++loadId
  img.onload=()=>{if(current!==loadId)return;by('cover').src=img.src
   if(!live&&!matchMedia('(prefers-reduced-motion:reduce)').matches)by('cover').animate([{opacity:.45,transform:'scale(1.018)'},{opacity:1,transform:'none'}],{duration:570,easing:'ease-out'})}
  img.src=url(index)
 }else loadId++
 rail()
 if(live){tour.go(p);if(roofView(p))roofHint()}else if(period!=='day'&&!by('start').disabled)previewStop()
 history.replaceState(null,'',location.pathname+location.search+(index?'#'+p.id:''))
}
function show(html,wide=false){
 sheet.classList.toggle('wide',wide);content.innerHTML=html
 if(!sheet.open)sheet.showModal()
 sheet.scrollTop=0
}
function gallery(){
 show('<h2>Gezi durakları</h2><div class="tiles">'+stops.map((p,k)=>'<button class="tile '+(index===k?'active':'')+'" data-place="'+k+'"><img alt="" loading="lazy" src="'+url(k)+'"><b>'+pad(k+1)+'</b><span>'+p.title+'</span></button>').join('')+'</div>',true)
}
function roomList(){
 show(cellGuide(tourDetails().room?.id),true)
}
function map(){
 let marker=''
 if(live){
  const {pos,target}=tour.state()
  const heading=Math.atan2(target[0]-pos[0],pos[2]-target[2])*180/Math.PI
  marker='<g id="planHere" role="img" aria-label="Konumunuz" pointer-events="none" transform="translate('+pos[0]+' '+pos[2]+') rotate('+heading+')"><circle r="3.4" fill="#50ddc5" fill-opacity=".24" stroke="#7ff4d7" stroke-width=".32"/><path d="M0-3L2.1 2 0 1-2.1 2Z" fill="#77f9d9" stroke="#10211f" stroke-width=".52" stroke-linejoin="round"/></g>'
 }
 const pins=[[-5,29],[-50,-3],[5,1],[-40,-17],[-26,-8],[-14,-8],[-2,0],[-1,-8],[4,-21],[-13,-21],[-59,-21],[-63,9],[-54,30],[-64,15],[-52,4],[-44,-33],[-29,11],[-8,8],[-50,-68],[-49,22],[-43,19],[-28,19],[-17,9],[-29,3],[21,12],[26,-12],[-59,22],[15,-17],[.2,7],[8,7],[9,-7],[-7.5,-4.6],[4,-28.6],[-7.1,2.5],[4.7,-5],[-23,-15.6]]
 const landscaping='<g id="courtBeds" pointer-events="none" fill="#345741" stroke="#ae9c74" stroke-width=".23">'
 +Object.values(plots).map(([x,z,w,d])=>'<rect x="'+(x-w/2)+'" y="'+(z-d/2)+'" width="'+w+'" height="'+d+'"/>').join('')
 +bedTrees.map(([x,z,h])=>'<circle fill="#698762" cx="'+x+'" cy="'+z+'" r="'+(h>6?1.27:.55)+'"/>').join('')+'</g>'
 const circles=[[-40,-17,5],[-43,23,4],[-29,6,3.5],[-29,16,3.5],[-16.5,7,3],[-52,4,2.2],[-13,-21,5.6],[4,-21,6.7],[0,0,3.6],[21,12,2.4]]
 show('<h2>Müze planı</h2><div class="plan"><div><svg role="group" aria-label="Şematik yerleşim" viewBox="-78 -93 116 133"><g stroke="#86a49b" stroke-width=".32" fill="#243d39"><path d="M-66-88H-28V-45H29V27L-35 34H-61V20H-70V12H-66Z" fill="#162d29"/><path d="M-66-45H-34V-39H-60V12H-66ZM-57.4-74.3L-42.2-73.7L-42.7-62L-57.9-62.7ZM-60-83.3L-43.3-86L-42.2-79.5L-58.9-76.8ZM-42.3-70L-36.4-69.8L-36.6-64.1L-42.5-64.3ZM-70 12H-58V19H-70ZM-61 20H-47V34H-61ZM-29-30H13V5H-21V-5H-29ZM-29-12H13M13-19H17V-10H13M-21-30V-5M-5-30V-12M-13 5V11H-2V5M-44-32V-34"/>'
 +landscaping+circles.map(([x,z,r])=>'<circle cx="'+x+'" cy="'+z+'" r="'+r+'"/>').join('')+'</g><path fill="#efd09d" d="M32-55l-2 7 2-2 2 2z"/><text x="32" y="-56" text-anchor="middle" font-size="3" fill="#efd09d">K</text>'
 +pins.map(([x,z],k)=>'<g role="button" aria-label="'+stops[k].title+'" tabindex="0" data-place="'+k+'" class="'+(index===k?'selected':'')+'" transform="translate('+x+' '+z+')"><circle r="3.23" stroke-width=".26" fill="#10211f" stroke="#dfc28d"/><text fill="#fbe4b7" text-anchor="middle" y="1" font-size="2.82">'+pad(k+1)+'</text></g>').join('')
 +marker+'</svg><button id="listCells" class="primary">17 hücreyi keşfet '+icon('arrow')+'</button><div class="roomlist"><button data-court="avluhava">Avluya yukarıdan bak ↗</button>'+avluViews.filter(v=>v.id!=='avluhava').map(v=>'<button data-court="'+v.id+'">'+v.title+'</button>').join('')+'<button data-place="9">Mescit</button><button data-place="41">Taç Kapı</button><button data-place="40">Müezzin Mahfili *</button><button id="semaGuide">Semahane planı ↗</button><button id="kitchenGuide">Matbah ve Meydan ↗</button><button id="ceGuide">Çelebi Dairesi ↗</button></div><p class="muted">Şematik yerleşim · Numaraları seçerek gezin. Yıldızlı duraklarda kapalı veya ziyaret durumu teyit edilemeyen alanlar modellenmiştir.</p></div><div class="planlist">'+stops.map((s,i)=>'<button data-place="'+i+'"><b>'+pad(i+1)+'</b>'+s.title+([13,17,18,26,27].includes(i)||['mbasci','mbkazanci','mbarsiv'].includes(s.id)||s.id.startsWith('my')?'  *':'')+'</button>').join('')+'</div></div>',true)
}
function about(){
 show('<h2>Mevlâna Müzesi</h2><p><a href="/defter/" target="_blank" rel="noopener">Yapım defteri ↗</a></p><p>'+stops[0].info+'</p><p>Bu bağımsız 3B yorum, mimari yayınlar ve fotoğraflar kullanılarak hazırlandı. Bazı oda ölçüleri, bezemeler, sandukalar ve sergi düzenleri yaklaşık olarak gösteriliyor.</p><p>Galerideki görüntüler RTX 5070 ile Blender Cycles’ta işlendi. Serbest gezide Three.js çalışıyor. Web sürümünde standart gölgeler kullanılır. Masaüstünde 40 noktada önceden hesaplanan HDR çevre haritaları, cam, su ve metal yüzeylere yerel yansımalar veriyor. Gün batımı ve Akşam görünümlerinde canlı gökyüzü ve ışıklar kullanılır. Hareket ettiğinizde canlı gezi devam eder.</p><p><small>Batı penceresi ve güney duvarındaki kalemişleri, <a href="https://app.nigarhanedergisi.com/uploads/makale-pdf/mevlana-dergahi-kibabu-l-aktab-bolumu-kalemisleri-CiruKV.pdf#page=7" target="_blank" rel="noreferrer">Rıdvan Ak ve Nihat Kağnıcı, Nigârhâne, 2024, Resim 4–6, 8 ve 10–14</a> kaynak alınarak renk ve perspektif düzeltmesiyle sıvaya uyarlandı. <a href="https://creativecommons.org/licenses/by-nc/4.0/" target="_blank" rel="noreferrer">CC BY-NC 4.0</a></small></p><p><small>Bâb-ı Şerif’teki tuğra, beyit ve kûfî kitabe <a href="https://commons.wikimedia.org/wiki/File:20180110_Mevlana_4654_(40060671542).jpg" target="_blank" rel="noreferrer">Ray Swi-hymn’in 2018 tarihli fotoğrafından</a> perspektif ve renk düzeltmesiyle uyarlandı. Bu üç doku <a href="https://creativecommons.org/licenses/by-sa/2.0/" target="_blank" rel="noreferrer">CC BY-SA 2.0</a> kapsamındadır. Üst levha <a href="https://commons.wikimedia.org/wiki/File:YaMawlana-calligraphy.jpg" target="_blank" rel="noreferrer">Noumenon</a> fotoğrafından, Dervişân tuğrası <a href="https://commons.wikimedia.org/wiki/File:Tughra_Mahmud_II_bw.svg" target="_blank" rel="noreferrer">Baba66 ve Mrmw</a> çiziminden uyarlandı. Tilâvet Odası’nın 11 levhası <a href="https://dergipark.org.tr/tr/pub/kstd/article/1655448" target="_blank" rel="noreferrer">Raziye Yılmaz’ın 2024 tarihli makalesindeki</a> fotoğraflardan kırpılıp perspektifi düzeltilerek hazırlandı. <a href="https://creativecommons.org/licenses/by-nc/4.0/" target="_blank" rel="noreferrer">CC BY-NC 4.0</a></small></p><p><small>Kaynaklar &nbsp; <a href="https://kvmgm.ktb.gov.tr/TR-292568/konya-mevlana-muze-mudurlugu.html" target="_blank" rel="noreferrer">Müze Müdürlüğü</a> · <a href="https://islamansiklopedisi.org.tr/mevlana-kulliyesi" target="_blank" rel="noreferrer">TDV</a> · <a href="https://dergipark.org.tr/tr/download/article-file/3819474" target="_blank" rel="noreferrer">Plan ve kesit</a> · <a href="https://dosyalar.semazen.net/e_kitap/konya-mevlana-dergahi-naci-bakirci.pdf" target="_blank" rel="noreferrer">Naci Bakırcı</a> · <a href="https://dergipark.org.tr/tr/download/article-file/4650861#page=7" target="_blank" rel="noreferrer">Ceviz sanduka</a> · <a href="https://kulturportali.gov.tr/turkiye/konya/gezilecekyer/mevlna-muzesi" target="_blank" rel="noreferrer">Örtü ve nakış</a> · <a href="https://openaccess.hacettepe.edu.tr/items/577fee28-ad20-4677-b163-1d96094428d2" target="_blank" rel="noreferrer">Batı hücresi</a> · <a href="https://mevlanaturbesi.semazen.net/konya-mevlana-dergahi-semahanesi-ve-kubbe-kasnagindaki-kusak-yazilari/" target="_blank" rel="noreferrer">Semahane</a> · <a href="https://polyhaven.com/a/evening_road_01_puresky" target="_blank" rel="noreferrer">Poly Haven</a></small></p>')
}
const loadLabel=t=>$('#loading span').textContent=t
let period='day',switchId=0
async function getTour(){
 initializing??=import('./live.js').then(m=>m.createTour(by('world'),loadLabel,toast,support,followWalk))
 try{return await initializing}
 catch(error){initializing=null;by('world').replaceChildren();throw error}
}
function previewStop(){
 if(live||!tour)return
 if(period==='day'){
  body.classList.remove('preview')
  tour.stop()
 }else{
  tour.go(stops[index],true)
  tour.draw(performance.now())
  body.classList.add('preview')
 }
}
const clockButtons=[...document.querySelectorAll('#daytime button')]
function updateClock(){
 for(const b of clockButtons){
  b.setAttribute('aria-pressed',String(b.dataset.period===period))
  b.removeAttribute('aria-busy')
 }
}
async function setPeriod(b){
 if(!b)return
 const name=b.dataset.period,job=++switchId
 updateClock()
 if(name===period){
  if(!live){by('start').disabled=false;by('loading').hidden=true}
  return
 }
 b.setAttribute('aria-busy','true')
 if(!live){
  by('start').disabled=true;by('loading').hidden=false
  loadLabel('Işıklar hazırlanıyor')
 }
 try{
  const instance=await getTour()
  if(job!==switchId)return
  await instance.preparePeriod(name)
  if(job!==switchId)return
  tour=instance
  tour.setPeriod(name)
  period=name
  body.dataset.period=name
  automatic.period(name)
  if(!live)previewStop()
 }catch(e){
  console.error(e)
  if(job===switchId)toast('Görünüm yüklenemedi. Yeniden deneyebilirsiniz.')
 }finally{
  if(job===switchId){
   updateClock()
   if(!live){by('start').disabled=false;by('loading').hidden=true}
  }
 }
}
for(const b of clockButtons)b.onclick=()=>setPeriod(b)
async function start(chosen=null){
 if(live||by('start').disabled)return
 for(const b of clockButtons)b.disabled=true
 by('start').disabled=true;by('loading').hidden=false
 try{
  loadLabel('Üç boyutlu gezi hazırlanıyor')
  tour=await getTour()
  if(index===0)select(1)
  body.classList.remove('preview')
  tour.go(chosen||stops[index])
  tour.draw(performance.now())
  live=true;body.classList.add('live');cellarHint()
  if(roofView(chosen||stops[index]))roofHint()
  else toast(matchMedia('(pointer:coarse)').matches?'Sürükleyerek bakın, yön tuşlarıyla yürüyün.':'Bakmak için sürükleyin  ·  Yürümek için W A S D  ·  Çıkış için Esc',5200)
  if(import.meta.env.DEV)window.tourQA=tour
 }catch(e){
  console.error(e);toast('3B görünüm açılamadı. WebGL 2 ve donanım hızlandırmayı kontrol edin.',6500)
 }finally{by('loading').hidden=true;by('start').disabled=false;for(const b of clockButtons)b.disabled=false}
}
function leave(){
 followWalk(null)
 automatic.stop()
 if(room||panel){
  if(room)history.replaceState(null,'',location.pathname+location.search+'#'+stops[index].id)
  room=null;panel=null;by('liveTitle').textContent=stops[index].title
 }
 live=false;cellarButton.hidden=true;body.classList.remove('live','readingArt');by('toast').hidden=true
 previewStop()
}
bind('prev',()=>select(index-1));bind('next',()=>select(index+1))
bind('map',map);bind('miniMap',map);bind('gallery',gallery);bind('about',about)
bind('describe',()=>{
 const {p,index,room,panel}=tourDetails()
 const garden=[[16,20,21,22,23,24],[20,50,51,57,16],[21,52,16],[22,53,16],[23,54,55,16],[24,56,16]].find(ids=>ids.includes(index)&&(ids[0]===index||index>=50))
 const tl=[4,58,59,60,61,62,63,64,65,66]
 const kd=["kdgenel","kdmermer","kduc","kdkuzey","kddogu","kdguney","kdzerd","ceviz","kdkubbe","kdpencere","kdnaat","kdkursu"].map(id=>stops.findIndex(s=>s.id===id))
 const kw=["kwgenel","kwmerdiven","kwparmak","kwseki","kwhusam","kwdogu","kwkubbe","kwbati","kwguney","kwniyaz","kitaplik"].map(id=>stops.findIndex(s=>s.id===id))
 const hu=["huzur","hoiki","hodort","hostar","nisan","horozy","hokakma","hoasili","hosalon","hoku1","hoku2","homih1","homih2","hoalci","kwgenel"].map(id=>stops.findIndex(s=>s.id===id))
 const po=["post","pkat","pfener","pavize","paski","psarkit","petek","pdis","pgecit","turbe"].map(id=>stops.findIndex(s=>s.id===id))
 const sb=["esik","sbgenel","sbdonus","sbkapi","sbtac","sbmente","sbkafes","sbmermer","sbbas","turbe"].map(id=>stops.findIndex(s=>s.id===id))
 const mb=kitchenStops
 const sema=[8,27,32,...['smmutrip','smkuzey','smdogu','smkafes','smgecit','smmerdiven','smbati','smaski','sm550','sm551'].map(id=>stops.findIndex(s=>s.id===id))]
 const subspaces=index===1?[1,3,4,14,15,16]:(kd.includes(index)?[...kd,6,8,sema[8],kw[0],...(index===29?[28,30,31,7]:[])]:null)||(kw.includes(index)?[...kw,5,kd[0]]:null)||(index===28?[...sb,29,30,31,7]:index!==6&&sb.includes(index)?sb:null)||(index!==6&&po.includes(index)?po:null)||(hu.includes(index)?hu:null)||(tl.includes(index)?tl:null)||garden||([14,45,46].includes(index)?[14,45,46]:[15,47,48,49].includes(index)?[15,47,48,49]:[3,42,43,44].includes(index)?[3,42,43,44]:[9,36,37,38,39,40,41].includes(index)?[9,36,37,38,39,40,41]:[2,33,34,35].includes(index)?[2,33,34,35]:[6,7,28,29,30,31].includes(index)?[6,7,28,29,30,31,kd[0]]:sema.includes(index)?[...sema,kd.at(-1)]:mb.includes(index)?mb:[12,19,26])
 const courtLinks=index===1?'<div class="roomlist">'+avluViews.filter(v=>v.id!==p.id).map(v=>'<button data-court="'+v.id+'">'+v.title+icon('arrow')+'</button>').join('')+'</div>':''
 const flow=live&&[15,47,48,49].includes(index)?'<button id="flow" class="primary">'+(tour.state().akis?'Suyu durdur':'Su akışını canlandır')+'</button>':''
 const works=tl.includes(index)?'<button id="listWorks" class="primary">11 hat levhası '+icon('arrow')+'</button>':''
 const paper=panel?'<p class="muted"><a target="_blank" rel="noreferrer" href="https://dergipark.org.tr/tr/download/article-file/4680092#page='+panel.page+'">Katalog fotoğrafı · Raziye Yılmaz ↗</a></p>':''
 const guide=index===18||index===17?'<button id="ceGuide" class="primary">Çelebi Dairesi ve arka bahçe '+icon('map')+'</button>':mb.includes(index)?'<button id="kitchenGuide" class="primary">Matbah ve Meydan '+icon('map')+'</button>':(sema.includes(index)||kd.slice(-2).includes(index))?'<button id="semaGuide" class="primary">Semahane planı '+icon('map')+'</button>':''
 const nearby=subspaces.includes(index)?'<div class="roomlist">'+subspaces.filter(i=>i!==index).map(i=>'<button data-place="'+i+'">'+names[i]+icon('arrow')+'</button>').join('')+'</div>':''
 show('<h2>'+p.title+'</h2>'+(room&&room.sub!==p.title?'<p class="muted">'+room.sub+'</p>':'')+'<p>'+p.info+'</p>'+paper+works+courtLinks+(index===10||index===11?'<button id="listCells" class="primary">Hücreleri incele '+icon('arrow')+'</button>':'<button class="primary" data-place="'+index+'">Başlangıç açısına dön</button>')+flow+(index===17?libraryLinks(p.id):'')+guide+inspectLink(p.id)+nearby)
})
bind('home',()=>{leave();select(0)});bind('close',()=>sheet.close())
bind('back',leave);bind('start',()=>start())
bind('help',()=>show('<h2>Gezi kontrolleri</h2><p>Bakmak için sürükleyin. Fare tekerleğiyle yakınlaşın. W, A, S ve D ile hareket edin. Shift ile hızlanın. Telefonda yön düğmelerini kullanın.</p><p>Mini haritanın altında bulunduğunuz bölüm, haritada çevrenizdeki duraklar yazılıdır. Ortadaki ok konumunuzu ve bakış yönünüzü gösterir. Haritanın üstü kuzeydir. Büyük planı açmak için mini haritaya dokunun.</p><p>Alttaki oklarla durak değiştirin. Yürüdükçe alttaki ad değişir. Bulunduğunuz yerin açıklamasını okumak için adına dokunun. Esc ile galeriye dönün.</p><p>Üstteki düğmelerle Gün içi, Gün batımı ve Akşam arasında geçiş yapabilirsiniz. Hareket ettiğinizde canlı gezi devam eder.</p><p>Genel bakış ve Yeşil Kubbe yüksekten izlenir. Yürümek için plandan bir zemin durağı seçin.</p>'))
bind('full',async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{toast('Bu tarayıcı tam ekranı desteklemiyor.')}})
document.addEventListener('fullscreenchange',()=>{$('#full i').innerHTML=icon(document.fullscreenElement?'small':'full');by('full').title=document.fullscreenElement?'Tam ekrandan çık':'Tam ekran'})
let ac
bind('sound',async()=>{
 if(!ac){
  ac=new AudioContext()
  const buf=ac.createBuffer(1,4*ac.sampleRate,ac.sampleRate),pcm=buf.getChannelData(0)
  let prev=0
  for(let i=0;i<pcm.length;i++){prev=.978*prev+(Math.random()-.5)*.028;pcm[i]=prev}
  const wind=ac.createBufferSource();wind.buffer=buf;wind.loop=true;wind.connect(ac.destination);wind.start()
  const delay=ac.createDelay(1),echo=ac.createGain();delay.delayTime.value=.52;echo.gain.value=.21
  delay.connect(echo).connect(delay);echo.connect(ac.destination)
  function phrase(){
   if(ac.state!=='running')return
   const now=ac.currentTime
   const notes=[293.66,311.13,369.99,392,440,523.25,587.33]
   const f=notes[Math.floor(Math.random()*7)]
   const gain=ac.createGain()
   gain.gain.setValueAtTime(0,now);gain.gain.linearRampToValueAtTime(.025,now+.34);gain.gain.exponentialRampToValueAtTime(.0001,now+3.82)
   const tone=ac.createOscillator();tone.frequency.value=f;tone.frequency.linearRampToValueAtTime(f*.99,now+3)
   tone.connect(gain);gain.connect(ac.destination);gain.connect(delay);tone.start(now);tone.stop(now+4)
  }
  setInterval(phrase,2970);await ac.resume();phrase()
 }else if(ac.state==='running')await ac.suspend();else await ac.resume()
 const on=ac.state==='running';$('#sound i').innerHTML=icon(on?'sound':'mute');by('sound').setAttribute('aria-pressed',on)
 by('sound').title=on?'Ortam sesini kapat':'Ortam sesini aç';by('sound').setAttribute('aria-label',by('sound').title)
})
sheet.addEventListener('close',()=>{if(!sheet.open&&content.querySelector('.tiles'))content.replaceChildren()})
sheet.addEventListener('click',e=>{if(e.target===sheet){const r=sheet.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)sheet.close()}})
document.addEventListener('click',async e=>{
 const court=e.target.closest('[data-court]')
 if(court)return openCell(avluViews.find(v=>v.id===court.dataset.court),1)
 const book=e.target.closest('[data-library]')
 if(book)return openCell(libraryViews.find(v=>v.id===book.dataset.library),17)
 const horizon=e.target.closest('[data-horizon]')
 if(horizon){
  show(painting(horizon.dataset.horizon),true)
  enableInspection(content)
  content.querySelector('.mDirections [aria-pressed=true]').focus({preventScroll:true})
  return
 }
 if(e.target.closest('#ceGuide'))return show(ceGuide(tourDetails().p.id),true)
 const cePoint=e.target.closest('[data-ce]')
 if(cePoint){
  const selected=ceViews.find(v=>v.id===cePoint.dataset.ce)
  if(selected)await openCell(selected,18)
  return
 }
 if(e.target.closest('#kitchenGuide'))return show(kitchenGuide(tourDetails().p.id),true)
 const wing=e.target.closest('[data-mb-tab]')
 if(wing){
  show(kitchenGuide(tourDetails().p.id,Number(wing.dataset.mbTab)),true)
  document.querySelector('.mbGuide [aria-pressed=true]').focus({preventScroll:true})
  return
 }
 const kitchenPoint=e.target.closest('[data-mb-jump]')
 if(kitchenPoint)return select(Number(kitchenPoint.dataset.mbJump))
 if(e.target.closest('#semaGuide'))return show(semaGuide(tourDetails().p.id),true)
 const layer=e.target.closest('.semaGuide [data-layer]')
 if(layer){
  const i=Number(layer.dataset.layer)
  show(semaGuide(tourDetails().p.id,i),true)
  document.querySelector('.smLayers [aria-pressed=true]').focus({preventScroll:true})
  return
 }
 const jump=e.target.closest('[data-sema-jump]')
 if(jump)return select(Number(jump.dataset.semaJump))
 if(e.target.closest('#flow')){
  sheet.close()
  tour.flow()
  toast(tour.state().akis?'Selsebilin su yolu canlandırılıyor.':'Su akışı durduruldu.')
  return
 }
 if(e.target.closest('#listWorks')){
  show('<h2>Tilâvet Odası</h2><p>Envanter numarasından bir levha seçin. Yakından bakmak için tekerleği çevirin. Eserin adına dokunarak ölçüleri ve kaynak fotoğrafını açabilirsiniz.</p><div class="roomlist works">'+levhalar.map(w=>'<button data-work="'+w.n+'"><img src="/materials/tl-'+w.n+'.jpg" alt=""><span><b>'+w.n+'</b> '+w.artist+'<small>'+w.w+' × '+w.h+' cm</small></span></button>').join('')+'</div><p class="muted">Bu 11 katalog eserinin görselleri Raziye Yılmaz’ın yayımladığı fotoğraflardan uyarlandı. 270 numaralı levhanın kuzey duvarındaki yeri temsili.</p><button class="primary" data-place="4">Odaya dön</button>',true)
  return
 }
 const work=e.target.closest('[data-work]')
 if(work){
  const w=levhalar.find(q=>q.n===Number(work.dataset.work))
  if(!w)return
  select(4);panel=w;body.classList.add('readingArt');by('liveTitle').textContent=w.title
  if(!live)await start(w);else tour.go(w)
  by('toast').hidden=true
  return
 }
 if(e.target.closest('#listCells'))return roomList()
 const cell=e.target.closest('[data-room],[data-hc]')
 if(cell){
  const selected=cell.hasAttribute('data-room')?cells[Number(cell.dataset.room)]:[...cells,...cellViews].find(c=>c.id===cell.dataset.hc)
  if(selected)await openCell(selected)
  return
 }
 const t=e.target.closest('[data-place]');if(t)select(Number(t.dataset.place))
})
const cellarButton=by('cellarPass')
function cellarHint(){
 if(!live){cellarButton.hidden=true;return}
 const side=tour.cellarSide()
 cellarButton.hidden=!side||sheet.open||!by('rayLayer').hidden
 if(!cellarButton.hidden&&side!==cellarButton.dataset.side){
  cellarButton.dataset.side=side
  cellarButton.textContent=side==='entry'?'Kiler merdivenine geç · E':'Matbah’a dön · E'
 }
 requestAnimationFrame(cellarHint)
}
function crossDoor(){
 if(!live||sheet.open||cellarButton.hidden)return
 const side=tour.cellarSide()
 if(!side)return
 cellarButton.hidden=true
 if(side==='exit'){
  select(stops.findIndex(p=>p.id==='mbkapi'))
  tour.go({pos:[-51.659,1.74,23.154],target:[-58.445,1.761,23.693],fov:74})
 }else{
  select(stops.findIndex(p=>p.id==='kiler'))
  tour.go({cellar:true,pos:[-50.218,1.74,23.069],target:[-50.218,-2.89,27.122],fov:77})
  toast('Merdiven ölçüleri tahminîdir. İleri yürüyerek bodruma inebilirsiniz.',3700)
 }
}
cellarButton.addEventListener('click',crossDoor)
document.addEventListener('keydown',e=>{
 if(e.code==='KeyE'&&!e.repeat&&live&&!sheet.open){
  crossDoor();return
 }
 if(sheet.open){if(e.key==='Enter'&&e.target.matches('g[data-place]'))select(+e.target.dataset.place);return}
 if(e.key==='Escape'&&live&&!e.repeat)leave()
 if(!live&&['ArrowRight','ArrowLeft'].includes(e.key))select(index+(e.key==='ArrowRight'?1:-1))
})
for(const b of document.querySelectorAll('[data-dir]')){
 b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);tour.key(b.dataset.dir,true)}
 b.onlostpointercapture=()=>tour.key(b.dataset.dir,false)
}
window.addEventListener('resize',rail)
async function openCell(selected,base=11){
 select(base)
 room=selected
 by('liveTitle').textContent=selected.title
 history.replaceState(null,'',location.pathname+location.search+'#'+selected.id)
 if(live){tour.go(selected);if(roofView(selected))roofHint()}
 else await start(selected)
}
function followMuseumLink(){
 const court=avluViews.find(v=>location.hash==='#'+v.id)
 if(court)return openCell(court,1)
 if(location.hash==='#'+gateView.id)return openCell(gateView,stops.findIndex(s=>s.id==='bab'))
 if(location.hash==='#'+wallView.id)return openCell(wallView,stops.findIndex(s=>s.id==='kwguney'))
 if(location.hash==='#'+postView.id)return openCell(postView,stops.findIndex(s=>s.id==='post'))
 if(location.hash==='#'+vaultView.id)return openCell(vaultView,stops.findIndex(s=>s.id==='turbe'))
 if(location.hash==='#'+southArch.id)return openCell(southArch,8)
 const selected=[...cells,...cellViews].find(t=>t.id===location.hash.slice(1))
 if(selected)return openCell(selected)
 const library=libraryViews.find(t=>t.id===location.hash.slice(1))
 if(library)return openCell(library,17)
 const rear=ceViews.find(t=>t.id!==stops[18].id&&t.id===location.hash.slice(1))
 if(rear)return openCell(rear,18)
 if(location.hash==='#celebi-plan'){
  select(18)
  show(ceGuide(stops[index].id),true)
 }else if(location.hash==='#hucre-plan'){
  select(10)
  roomList()
 }else if(location.hash==='#matbah-plan'){
  select(12)
  show(kitchenGuide(stops[index].id,0),true)
 }else if(location.hash==='#semahane-plan'){
  select(8)
  show(semaGuide(stops[index].id),true)
 }else select(Math.max(0,stops.findIndex(p=>p.id===location.hash.slice(1))))
}
window.addEventListener('hashchange',followMuseumLink)
followMuseumLink()
