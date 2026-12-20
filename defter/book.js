const $=id=>document.getElementById(id), img=id=>'/shots/'+id+'.jpg', base='/defter-veri/'
const request=async f=>{const r=await fetch(base+f);if(!r.ok)throw Error(f);return r.json()}
function choices(id,titles,change,initial=0){
 const host=$(id)
 host.replaceChildren()
 const buttons=titles.map((title,i)=>{
  const b=document.createElement('button')
  b.textContent=title
  b.onclick=()=>{buttons.forEach((e,j)=>e.setAttribute('aria-pressed',j===i));change(i)}
  host.append(b)
  return b
 })
 buttons[initial].click()
}
function attrs(e,data){for(const [key,value] of Object.entries(data))e.setAttribute(key,value)}
const covers=[['post','Post Kubbesi'],['kubbe','Kubbe-i Hadrâ'],['turbe','Huzûr-ı Pîr'],['semakubbe','Semahane Kubbesi']]
let page=0
function turn(d){
 page=(page+d+covers.length)%covers.length
 const [id,title]=covers[page]
 $('cover').src=img(id)
 $('cover').alt=$('coverTitle').textContent=title
 $('num').textContent='0'+(page+1)+' / 04'
}
$('prev').onclick=()=>turn(-1)
$('next').onclick=()=>turn(1)
const groups=[
 [['avlu','Dergâh Avlusu','Şadırvan ve revaklar','Dervişân Kapısı’ndan girince şadırvanı ve hücrelerin önündeki revakları görürsünüz. Türbeye giden yol, avluyu geçip Tilâvet Odası’na bağlanır.'],
 ['tilavet','Tilâvet Odası','Hat levhaları','Adını Kur’an okuma geleneğinden alan bu odada hat levhaları sergileniyor. Gümüş Kapı’nın öte yanında, “âşıkların girişi” anlamındaki Dâhil-i Uşşâk uzanır.'],
 ['turbe','Mevlâna Türbesi','Huzûr-ı Pîr','Mevlâna ve oğlu Sultan Veled’in sandukaları Yeşil Kubbe’nin altında, aynı mermer kaide üzerindedir. Gümüş şebekenin ardından yukarı baktığınızda kalem işi bezemeler görülür.'],
 ['semahane','Semahane','Semâ meydanı','Mevlevîlerin semâ ettiği meydanı ahşap mahfiller çevreler. Naatın okunduğu kürsü ve müzisyenlerin yer aldığı bölüm bu mekâna açılır.'],
 ['mescit','Mescit','Mihrap ve kubbe','Semahane’nin batısındaki ibadet mekânında bakış mihraptan kubbe kasnağındaki yazı kuşağına yükselir. Mekâna avludan taş bir kapıyla da ulaşılır.']],
 [['hucre','Derviş hücreleri','Revak boyunca','Avlunun iki kenarında sıralanan küçük kubbeli odalar, dervişlerin gündelik yaşamını ve Mevlevî eşyalarını tanıtır.'],
 ['matbah','Matbah-ı Şerif','Ocak ve eğitim alanı','Yemeklerin hazırlandığı matbah aynı zamanda dervişlerin eğitim yeriydi. Ocaklar, yemek sekisi ve semâ talimi yapılan yer bu düzenin parçalarıdır.'],
 ['meydan','Meydân-ı Şerif','Toplanma odası','Dervişlerin bir araya geldiği odada sedirler duvarlar boyunca uzanır. Ahşap tavan ve orta alanı çevreleyen oturma düzeni birlikte modellendi.'],
 ['celebi','Çelebi Dairesi','Arka bahçe','Dergâhı yöneten çelebilerle ilişkili bu kanatta odaların bahçe ve geçitlerle ilişkisi planlar üzerinden kuruldu.'],
 ['turbelik','Bahçe türbeleri','Sekizgen cepheler','Fatma Hatun ile Sinan Paşa türbelerini, alt sıradaki dikdörtgen pencereler ve üstlerindeki dairesel açıklıklardan tanıyabilirsiniz.']],
 [['sadirvan','Şadırvan','Su ve kemerler','Avlunun merkezindeki haznenin çevresinde musluklar, ince sütunlar ve kemerler yer alır. İnce metal korkulukları aşağıdaki modelde yakından görebilirsiniz.'],
 ['selsebil','Selsebil','Mermer çanaklar','Suyun yukarıdan aşağıya küçük çanaklar arasında dolaştığı mermer düzeneği inceleyin.'],
 ['sbgenel','Gümüş Şebeke','Metal işçiliği','Huzûr-ı Pîr’i ziyaretçi yolundan ayıran gümüş şebekede örgüler, dikmeler ve taç kısmı ayrı parçalar hâlinde kuruldu.'],
 ['nisan','Nisan Tası','Bezeme ve kapak','Nisan yağmurunun toplandığı bu kapta ayak, gövde ve kapak farklı profillere sahiptir. Modeli aşağıda çevirerek bezemeleri görebilirsiniz.'],
 ['post','Post Kubbesi','Avize ve tonoz','Merkezdeki avize üstteki yıldızlı göbekle aynı eksendedir. Kare açıklıktan merkeze doğru daralan yüzeyler üç boyutlu işlendi.']]
]
function enlarge(node,title,body,stop){
 $('enlarged').replaceChildren(node.cloneNode(true))
 $('enlarged').firstChild.removeAttribute('id')
 $('caption').innerHTML='<strong>'+title+'</strong><p>'+body+'</p>'+(stop?'<a class="under" href="/#'+stop+'" target="_blank" rel="noopener">Bu bölümde gez ↗</a>':'')
 $('light').showModal()
}
$('light').onclick=e=>{if(e.target===$('light'))$('light').close()}
choices('route',['Ana gezi','Dergâh yaşamı','Ayrıntılar'],i=>{
 $('cards').replaceChildren(...groups[i].map(([id,title,sub,text])=>{
  const b=document.createElement('button')
  b.className='card'
  b.innerHTML='<span><img src="'+img(id)+'" alt=""></span><b>'+title+'</b><small>'+sub+'</small>'
  b.onclick=()=>enlarge(b.querySelector('img'),title,text,id)
  return b
 }))
})
const svg='http://www.w3.org/2000/svg'
$('blend').oninput=()=>attrs($('overlay'),{opacity:$('blend').value/100})
async function plans(){
 const sheets=await request('plan.json')
 choices('sides',['Doğu sekisi','Batı sekisi'],n=>{
  const k=n?'B':'D',sheet=sheets[k],height=n?1620:2916
  attrs($('cut'),{viewBox:'0 0 3240 '+height})
  attrs($('render'),{width:3240,height,href:base+k+'.jpg'})
  // Same measured registrations as dogu-top.js and kibab-top.js.
  const m=3240/17.8,dx=8.25/287,dz=8/235,X=200*14.5/672,Y=200*6.8/326
  const matrix=n?[X,Y*.02,0,Y,200*(16.62-13.124+8.1)-642*X,200*(4.05-.24)-Y*(317+480*.02)]:
   [m*dz,0,0,m*dx,1620+(3.46-4-545*dz)*m,1458+(5.18-4.25-394*dx)*m]
  const opts={href:base+k+'-plan.jpg',width:960,height:n?1261.60164:1290,preserveAspectRatio:'xMinYMin meet'}
  attrs($('sheetLimit'),{height:n?539:670})
  attrs($('overlay'),{...opts,transform:'matrix('+matrix.join(' ')+')'})
  attrs($('paper'),{viewBox:sheet.view.join(' ')})
  attrs($('source'),opts)
  $('spots').replaceChildren()
  $('pick').replaceChildren()
  $('orient').textContent='Üst taraf '+sheet.up.toLocaleLowerCase('tr')+' yönü. Plan ve kesit yaklaşık hizalandı.'
  const boxes=sheet.rows.map((r,i)=>{
   const [[x,y],[a,b]]=r.corners,box=document.createElementNS(svg,'rect')
   attrs(box,{x:Math.min(a,x),y:Math.min(b,y),width:Math.abs(a-x),height:Math.abs(b-y)})
   box.onclick=()=>select(i)
   $('spots').append(box)
   $('pick').add(new Option(r.id+' · '+(r.name||'Adı belirtilmemiş'),i))
   return box
  })
  const tag=document.createElementNS(svg,'text')
  $('spots').append(tag)
  function select(i){
   const {id,x,y,w,h,name,year,note,corners:[[u,v],[a,b]]}=sheet.rows[i]
   $('pick').selectedIndex=i
   attrs($('chosen'),{x,y,width:w,height:h})
   $('desc').textContent=id+' · '+(name||'Adı belirtilmemiş')+(year?' ('+year+')':'')+(note?' — '+note:'')
   boxes.forEach((b,j)=>b.classList.toggle('selected',j===i))
   attrs(tag,{x:(u+a)/2,y:(v+b)/2+20})
   tag.textContent=id
  }
  $('pick').onchange=()=>select($('pick').selectedIndex)
  select(n?6:0)
 })
}
plans().catch(()=>{$('desc').textContent='Plan dosyası yüklenemedi.'})
const art=[
 ['bahce','Bahçe türbeleri','Fotoğraftaki pencere sıralarına göre iki türbenin gövdesini yükselttik. Kubbeleri basıklaştırdık ve kesme taşa daha sıcak bir ton verdik.'],
 ['kapi','Tilâvet kapısı','Ahşap alınlıktaki tek büyük levhanın yerini fotoğraftaki on bir çerçeve aldı. Üstteki üçlü sıra kemerin daralan alanına oturuyor.'],
 ['levha','Revzen','Tilâvet Odası’nın güney duvarında mavi camları, alçı şebekeyi ve II. Mahmud levhasının yanındaki iki küçük yazıyı izleyin.'],
 ['pencere','Hat yazıları','Batı penceresindeki soyut süsler yerine, fotoğrafta kepenkleri iki yandan çevreleyen karşılıklı yazıları ve alınlığı işledik.'],
 ['tac','Taçkapı','Mescit girişindeki taş hücreler yukarıya doğru daralır. Bu kademeli bezemeye mukarnas denir. Modelde her sıra ayrı kuruldu.']
]
choices('pairs',art.map(x=>x[1]),i=>{
 const [key,title,note]=art[i]
 $('comment').textContent=note
 const size=i===3?[247,721,665,419,1111,1570]:i===4?[65,196,1950,2899,2448,3264]:[0,0,1600,900,1600,900]
 const [x,y,w,h,W,H]=size
 const panel=document.querySelector('.pair')
 panel.style.setProperty('--ratio',w/h)
 attrs($('photo'),{viewBox:[x,y,w,h].join(' ')})
 attrs($('photo').firstElementChild,{width:W,height:H,href:base+key+(i===4?'-ref.jpg':'.png')})
 $('match').src=base+key+'.jpg'
 $('match').alt=title+' · 3B model'
 $('credit').innerHTML=i===3?'<a href="https://app.nigarhanedergisi.com/uploads/makale-pdf/mevlana-dergahi-kibabu-l-aktab-bolumu-kalemisleri-CiruKV.pdf#page=7">R. Ak ve N. Kağnıcı, Nigârhâne, 2024, Resim 4</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a> · Kadraj daraltıldı.':i===4?'<a href="https://commons.wikimedia.org/wiki/File:Mevlana_Museum_%28Green_Mausoleum%29_in_Konya_Turkey_By_Mardetanha_%2831%29.JPG">Mardetanha, 2015</a> · <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a> · Kadraj daraltıldı.':'Proje için paylaşılan video karesi. Görüş açısı ve ışık modelde farklılık gösterebilir.'
 for(const btn of panel.querySelectorAll('button'))btn.onclick=()=>enlarge($(btn.dataset.full),title+' · '+btn.nextElementSibling.firstChild.textContent,note)
})
const time=[['Gün içi','gunduz','Güneş avluda','Sütunların taş döşemeye düşen gölgelerine bakın. Güneşin yönü, kubbelerdeki kurşun dilimleri de belirginleştiriyor.'],['Gün batımı','gunbatimi','Uzayan gölgeler','Ufuk kızarırken avludaki taşlar daha sıcak bir renk alıyor. Gölgeler karşı cepheye doğru uzuyor.'],['Akşam','aksam','Revakların ışığı','Güneş çekilince kapıların, revakların ve çevredeki evlerin ışığı öne çıkıyor. Turda vakti üst menüden değiştirebilirsiniz.']]
choices('times',time.map(t=>t[0]),i=>{
 const [label,img,title,note]=time[i]
 $('sky').src=base+img+'.jpg';$('sky').alt=label+' · Avlu'
 $('skytitle').textContent=title;$('skynote').textContent=note
})
const exhibits=[
 ['Naathan kürsüsü','Semahane’de naat okunan ahşap kürsü. İlk taslakta 223 cm olan platformu, yayımlanmış ölçüye göre 165 cm’ye indirdik. Ön kafes 75 cm yüksekliğinde.','kdkursu','kursu'],
 ['Gümüş Şebeke','Dikmeler, kafes panolar ve üstteki taç ayrı modellendi. Yandan bakınca bütün bu parçaların mermer kaideye nasıl oturduğu görülür.','sbgenel','sebeke'],
 ['Şadırvan','Saçağın gölgelediği ince sütunları ve kemerleri alttan, kurşun örtünün dilimlerini üstten inceleyin.','sadirvan','su'],
 ['Nisan Tası','Kapak, gövde ve ayaktaki bezemelerin birleşimini yakından inceleyin. Desenler ve yüzeydeki aşınma yaklaşık olarak işlendi.','nisan','tas']
]
let viewer
const observer=new IntersectionObserver(entries=>{
 if(!entries.some(e=>e.isIntersecting))return
 observer.disconnect()
 viewer=import('./viewer.js').then(m=>m.makeViewer($('piece')))
 choices('pieces',exhibits.map(x=>x[0]),i=>{
  const [title,note,id,key]=exhibits[i]
  $('what').textContent=title;$('how').textContent=note
  $('room').src=img(id);$('room').alt=title+' · müzedeki görünüm';$('see').href='/#'+id
  $('version').hidden=i!==0
  const show=k=>viewer.then(v=>v.change(k)).catch(()=>{$('msg').hidden=false;$('msg').textContent='3B görünüm yüklenemedi. Müze görünümünü aşağıdaki bağlantıdan açabilirsiniz.'})
  if(!i)choices('version',['İlk taslak','Tur modeli'],v=>show(v?key:'ilk'),1)
  else show(key)
 })
},{rootMargin:'700px'})
observer.observe($('model'))
