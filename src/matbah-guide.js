import {inspectLink} from './manzara.js'
import {stops} from './places.js'
const room=(x,y,w,h,fill='#e5d5b7',r=3)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+fill+'" rx="'+r+'"/>'
const line=(p,detail='')=>'<path d="'+p+'" '+detail+'/>'
const label=(x,y,t)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="#423628" stroke="none" font-size="13" font-weight="650">'+t+'</text>'
const circle=(x,y,r=7,fill='#ac8952')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'"/>'
const repeat=(n,f)=>Array.from({length:n},(_,j)=>f(j)).join('')
const stair=(x,y,w,h,n)=>room(x,y,w,h,'#dcc7ac')+repeat(n,j=>line('M'+x+' '+(y+j*h/n)+'h'+w,'stroke-width="1"'))
const pale='#fff9ec',wood='#b89164',jade='#bdd2c3',out='#ad7c42'
const arrow=p=>line(p,'stroke="#987844" stroke-width="2.1" stroke-dasharray="4 7"')
const stairsLayer=room(53,60,298,148,pale)+room(215,206,136,64,'#dedad0')+room(53,328,298,124,pale)
 +stair(287,204,45,88,13)+stair(288,302,43,78,12)+room(186,328,33,40,wood)+room(186,411,33,41,wood)
 +repeat(6,i=>room(72+26*i,85,24,26,'#a8a297')+room(72+26*i,162,24,26,'#a8a297'))
 +label(248,79,'Arşiv')+label(133,431,'Kiler')+label(100,239,'Üst kat')+label(96,315,'Bodrum')
 +arrow('M113 135H310V242M306 336V393H121')+line('M50 286H266','stroke="#947e62" stroke-dasharray="3 8"')
const entryLayer=room(14,166,210,130,pale)+room(224,166,163,72,'#eee4ce')
 +room(224,238,49,101,pale)+room(273,238,50,101,'#dfd1b9')+room(323,238,64,101,pale)
 +room(165,339,222,98,wood)+room(199,27,196,102,jade)
 +repeat(4,i=>circle(224+54*i,167,5,'#554b3b'))
 +stair(279,152,37,14,3)
 +line('M224 181v21M238 238h16M285 238h25M336 238h17M285 339h25','stroke="#f7eddb" stroke-width="8"')
 +arrow('M298 94V382M294 195H125')
 +label(298,64,'Avlu')+label(117,276,'Meydân-ı Şerif')+label(274,416,'Ocaklar ve seki')
const cookingLayer=room(22,142,356,202,pale)+room(22,344,356,106,'#ccb89c')
 +room(200,36,81,106,'#ebdcc5')+line('M224 142H265','stroke="#ebdcc5" stroke-width="7"')
 +room(22,142,50,98,'#916a4e')+circle(48,166,18,'#463933')+circle(48,216,18,'#463933')
 +room(24,258,31,62,'#ccb89c')+room(28,265,23,47,jade,10)+room(94,142,89,22,wood)
 +room(283,142,68,42,wood)+room(294,183,48,42,'#bc916a')+stair(294,224,48,80,9)+stair(243,306,48,38,4)
 +circle(201,344,10)+arrow('M242 59V260L266 304V388')+label(199,421,'Somathâne')+label(241,98,'Giriş')
const trainingLayer=room(23,48,354,106,pale)+room(23,154,354,256,'#c9ab83')+room(39,205,321,180,'#d9cab2')
 +stair(249,108,44,46,4)+stair(297,50,44,62,8)
 +line('M25 155L197 407M197 155L25 407M197 155L375 407M375 155L197 407','stroke-dasharray="5 6" stroke-width="1.25"')
 +circle(199,154,10)+circle(279,286,40,pale)+circle(95,332,19,pale)+circle(107,246,19,jade)
 +repeat(5,i=>circle(279+52*Math.cos(i*1.257),286+52*Math.sin(i*1.257),8,'#504537'))
 +repeat(4,i=>room(54+83*i,406,39,8,jade))+repeat(2,j=>repeat(2,i=>room(j?374:19,198+117*i,8,52,jade)))
 +label(112,103,'Ocaklar')+label(280,446,'Güney pencereleri')
const hallLayer=room(22,129,356,215,pale)+room(37,145,326,183,'#d6c3a2',23)+room(58,166,284,141,'#ac8969')
 +room(365,154,23,36,'#f7eddb')+line('M378 159v27','stroke="#f7eddb" stroke-width="7"')
 +repeat(3,i=>room(18,156+i*63,9,33,jade))+room(66,340,36,8,jade)+room(169,340,36,8,jade)
 +circle(200,236,36,'#72583a')+circle(200,236,29,'#a28d74')
 +arrow('M371 107V172H310')+label(200,71,'Kuzey')+label(200,414,'Güney')
export const kitchenSections=[
 ['Giriş',entryLayer,[['mbrevak',299,111],['mbgecit',250,196],['mbasci',248,294],['mbkazanci',355,294]],'Kuzey avlusundan revaka girin. Batıdaki geçit Meydân-ı Şerif’e, orta kapı mutfağa uzanır. Dede odalarının kullanımına dair farklı yorumlar var.'],
 ['Ocaklar',cookingLayer,[['matbah',166,232],['mbocak',98,205],['mbtas',62,286],['mbsaka',295,161],['mbkapi',290,230]],'Kazanlar ve bulaşık taşı batıda. Doğuda, arşive çıkan merdivenin altındaki saka postuyla kiler kapısı yan yana.'],
 ['Somat',trainingLayer,[['somat',169,179],['mbtonoz',175,337],['mbsofra',279,286],['mbtalim',107,246],['mbcivi',100,175]],'Sofra ve talim, iki çapraz tonozun altındaki ortak ahşap sekide. Küçük talim çivisini halının bittiği yerde görebilirsiniz.'],
 ['Katlar',stairsLayer,[['mbbasamak',310,243],['mbarsiv',266,135],['kiler',122,382]],'Üst kattaki arşiv ve bodrum, çalışmalarda anlatılan yerleşimin yorumu. Mutfağın doğu merdiveniyle üst kata çıkın. Kiler kapısına yaklaşıp geçiş düğmesini seçin veya E tuşuna basın.'],
 ['Meydan',hallLayer,[['meydan',325,193],['mytavan',200,236],['mydogu',349,255],['mybati',51,238],['myguney',200,337],['mykuzey',200,135]],'Odanın dört yönündeki manzaraları ayrı seçebilirsiniz. Masa, mobilyalar ve tavan resimleri kaynaklardan yorumlandı. Bu yönetim odası sanal turda gezilebiliyor.']
]
export const kitchenStops=kitchenSections.flatMap(a=>a[2].map(([id])=>stops.findIndex(s=>s.id===id)))
export function kitchenGuide(active,layer=Math.max(0,kitchenSections.findIndex(a=>a[2].some(([id])=>id===active)))){
 const [title,draw,list,intro]=kitchenSections[layer]
 function button([id,x,y],i,map=false){
  const key=stops.findIndex(p=>p.id===id),p=stops[key],label=i+1
  return '<button type="button" data-mb-jump="'+key+'" aria-label="'+p.title+'" aria-current="'+(active===id)+'"'+(map?' style="left:'+x/4+'%;top:'+y/4.8+'%"':'')+'>'+(map?label:'<img src="/shots/'+id+'.jpg" alt=""><b>'+label+'</b><span>'+p.title+'</span>')+'</button>'
 }
 const tabs=kitchenSections.map(([name],i)=>'<button data-mb-tab="'+i+'" aria-pressed="'+(i===layer)+'">'+name+'</button>').join('')
 const svg='<svg aria-hidden="true" viewBox="0 0 400 480"><g fill="none" stroke="#66583f" stroke-linejoin="round" stroke-width="3.8">'+draw+'</g><path d="M32 44l7-21 7 21-7-5z" fill="#183c32"/>'+label(39,17,'K')+'</svg>'
 return '<div class="mbGuide"><h2>Matbah ve Meydan</h2><div class="smLayers">'+tabs+'</div><div class="smLayout"><div><div class="smDiagram" style="aspect-ratio:5/6">'+svg+list.map((p,i)=>button(p,i,true)).join('')+'</div><p class="muted">Şematik çizim · Kuzey yukarıda. Numaraları seçerek gezin.</p></div><div><h3>'+title+'</h3><p>'+intro+'</p>'+(title==='Meydan'?inspectLink(active?.startsWith('my')?active:'meydan'):'')+'<div class="smScenes">'+list.map((p,i)=>button(p,i)).join('')+'</div><p class="muted"><a href="https://dosyalar.semazen.net/e_kitap/bir-egitimin-mimarisi-mevlevi-matbah-i-serifi-s-barihuda-tanrikorur.pdf#page=16" target="_blank" rel="noreferrer">Plan ve kesitler ↗</a> · <a href="https://isamveri.org/pdfdrg/D195092/2007/2007_SAHINTEKINALPP.pdf#page=8" target="_blank" rel="noreferrer">Tavan resimleri ↗</a></p></div></div></div>'
}
