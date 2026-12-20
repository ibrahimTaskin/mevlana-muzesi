import {cellBays,westGate,northGate} from './hucre-plan.js'
import {cells} from './cells.js'

const extra=[
 ['hckapi','Dervişân Kapısı','Batı girişi',[-71.348,1.639,-7.58],[-65.62,2.331,-7.59],64,'Dışarıdan avluya bakıyorsunuz. Saçak, beyaz taş kemer ve açık kanatlar 2025 tarihli çalışmadaki fotoğrafa dayanıyor. Üstte II. Mahmud’un tuğrası, altında III. Murad dönemi kitabesi yer alır. Tuğra bir vektör çiziminden, beyitler yayımlanmış okumalardan yorumlandı.'],
 ['hckemer','Giriş Kubbesi','Dervişân Kapısı',[-63.92,1.719,-7.542],[-62.84,4.592,-7.612],84,'Yukarıdaki kubbe oda sırasının bir parçası. Örtü ve sarkıtın ölçüleri model için yorumlandı. Doğuya dönünce avluyu görebilirsiniz.'],
 ['hckose','Kuzeybatı Geçidi','Revakların birleştiği yer',[-58.85,1.66,-36.883],[-58.219,2.457,-41.913],66,'Batı ve kuzey revaklarının birleştiği bu kubbeli bölüm bir hücre sayılmadı. Çelebi Dairesi yönüne geçiş modelde açık. Bugünkü ziyaretçi erişimi doğrulanmadı.'],
 ['hctavan','Sıva ve Kubbe','Hücrenişîn · yukarı bakış',[-62.94,1.672,5.53],[-62.94,5.63,5.26],92,'Kare oda, köşelerdeki dört eğri yüzeyle kubbeye bağlanıyor. Batıdaki örnek hücre için kesitte gösterilen iç yükseklik 5,82 m. Bu ölçü diğer odalara uyarlandı.'],
 ['hcrevak','Kuzey Revakı','Çelebi Dairesi yönü',[-55.998,1.691,-38.161],[-38.664,1.651,-38.245],69,'Kuzey kanadındaki beş kapıyı solda görüyorsunuz. Uzakta Çelebiyan Kapısı’na yönelen yol var. Kolon aralıkları çizimden yaklaşık aktarıldı.'],
 ['hcocak','Ocak ve Dolaplar','Hücrenişîn · niş',[-62.475,1.415,6.23],[-62.943,1.384,3.771],65,'Bu ocak ısınmak ve kahve hazırlamak için kullanılıyordu. Mermer tablanın iki yanında küçük nişler ve ahşap kapaklar var.']
]
export const cellViews=extra.map(([id,title,sub,pos,target,fov,info])=>({id,title,sub,pos,target,fov,info}))
function plan(active){
 const x=v=>42+(v+62.94)*8.4,y=v=>31+(v+41.91)*8.4
 const bays=[...cellBays,westGate,northGate]
 const tiles=bays.map((b,i)=>{
  const gate=i>=17,a=x(b.x),d=y(b.z)
  return '<g transform="translate('+a+' '+d+')"><rect x="-18" y="-18" width="36" height="36" rx="1" stroke="#6c6350" fill="'+(gate?'#bc9049':'#cdbb99')+'"/><circle r="15" fill="none" stroke="#817457"/><path d="M-13 -13L-9 -9M-13 13L-9 9M13 -13L9 -9M13 13L9 9" stroke="#927e57"/></g>'
 }).join('')
 const buttons=bays.map((b,i)=>{
  const gate=i>=17,p=gate?cellViews[i===17?0:2]:cells[i]
  return '<button type="button" class="hcPin '+(gate?'hcDoor ':'')+'" data-hc="'+p.id+'" style="left:'+x(b.x)/320*100+'%;top:'+y(b.z)/495*100+'%" aria-label="'+p.title+'" title="'+p.title+'" aria-current="'+(p.id===active)+'">'+(gate?'↗':i+1)+'</button>'
 }).join('')
 return '<div class="hcMap"><svg viewBox="0 0 320 495" aria-hidden="true">'+
 '<path d="M39 65H285M75 38V481" fill="none" stroke="#b99658" opacity=".5" stroke-width="28"/>'+
 '<path d="M94 98H299V477H94Z" fill="#dfe2cf"/>'+
 '<path d="M94 321H319M235 38V477M99 248H302" fill="none" stroke="#faf3e6" stroke-width="23"/>'+
 '<path d="M95 100H298V478H95Z" fill="none" stroke="#c2bea9"/>'+
 Array.from({length:12},(_,i)=>'<circle cx="85" cy="'+(53+36*i)+'" r="2.5" fill="#8c7455"/>').join('')+
 Array.from({length:6},(_,i)=>'<circle cx="'+(102+i*36)+'" cy="78" r="2.5" fill="#8c7455"/>').join('')+tiles+
 '<g transform="translate(235 246)"><path d="M-14-32H14L32-14V14L14 32H-14L-32 14V-14Z" fill="#cebd98" stroke="#857351"/><circle r="23" fill="#e9daba"/><circle r="17" fill="#639a94"/><circle r="10" fill="#bad3c8"/></g>'+
 '<path d="M181 390L192 396V409L181 415L170 409V396Z" fill="#62948a" stroke="#906c3b" stroke-width="3"/>'+
 '<g fill="#37463e" font-family="Georgia,serif" font-size="12" text-anchor="middle">'+
 '<text x="168" y="110">Kuzey revakı</text><text transform="translate(116 219) rotate(-90)">Batı revakı</text>'+
 '<text x="237" y="296">Şadırvan</text><text x="182" y="339">Dervişân Kapısı</text>'+
 '<text x="179" y="434">Şeb-i Arûs</text><text x="179" y="448">Havuzu</text>'+
 '<text x="296" y="25">K</text><path d="M296 31L289 51L296 46L303 51Z"/>'+
 '<path d="M10 320H19L15 316M19 320L15 324" fill="none" stroke="#435147" stroke-width="2"/></g></svg>'+buttons+'</div>'
}
export function cellGuide(active){
 const extraButtons=cellViews.map(v=>'<button type="button" data-hc="'+v.id+'" aria-current="'+(v.id===active)+'">'+v.title+'</button>').join('')
 const list=cells.map((p,k)=>'<button type="button" data-room="'+k+'" aria-current="'+(p.id===active)+'"><b>'+String(k+1).padStart(2,'0')+'</b> '+p.title+'</button>').join('')
 return '<h2>Derviş hücreleri</h2><div class="hcGrid">'+plan(active)+
 '<div><p>Numaralardan birini seçerek odaya girin. Altın renkli oklar iki kubbeli geçidi gösterir.</p><div class="hcExtras">'+extraButtons+'</div>'+
 '<div class="roomlist">'+list+'</div>'+
 '<p class="muted">2026’da kıyafetler, yazmalar, çalgılar ve mutfak eşyalarının da bulunduğu 171 parça ilk kez sergilendi. Numaralar sanal tura özgü. Vitrinlerin odalara dağılımı yaklaşık. İlk sekiz oda için eski kayıtlardan da yararlanıldı. Şemada kuzey yukarıda. <a href="https://www.aa.com.tr/tr/kultur/mevlana-muzesinin-koleksiyonuna-mevlevi-dervislerinin-kullandigi-171-yeni-parca-eklendi/3794553" target="_blank" rel="noreferrer">2026 sergi kaydı ↗</a></p></div></div>'
}
