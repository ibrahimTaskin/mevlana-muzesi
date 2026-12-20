import {place,home,oldKitchen,bakehouse,sofa} from './celebi-layout.js'
const H=(...args)=>place(home,...args),L=(...args)=>place(oldKitchen,...args),B=(...args)=>place(bakehouse,...args)
export const ceViews=[
 ['ceavlu','Arka Bahçe','Kuzeybatı',[-59.388,1.784,-50.823],H(.772,5.629,1.977),59,'Çelebi Dairesi ile hücreler arasındaki açıklığı görüyorsunuz. Altıgen öğe, plandaki işaret ve bir cephe fotoğrafına göre yapılmış bir havuz yorumudur.'],
 ['cekemer','Üç Kemerli Giriş','Çelebi Dairesi',H(.316,15.316,1.792),H(.027,5.819,2.542),61,'İki ahşap dikme, üç kemer, taş cephe ve iki yandaki pencere çiftleri 2024 ve 2025 fotoğraflarından uyarlandı.'],
 ['celebi','Çelebi Dairesi','Orta salon',sofa.pos,sofa.target,sofa.fov,'Dikdörtgen salonun iki yanında ikişer oda var. Tavanın uzun göbeği, duvar aplikleri ve arkadaki pencereler 2007’de yayımlanan fotoğraftan yorumlandı.'],
 ['cetavan','Kalem İşi Tavan','Salon',H(.381,1.359,1.551),H(.095,-.933,4.28),88,'Dört kıvrımlı yüzeyde manzaralar, köşelerde madalyonlar, ortada uzun bir göbek var. Manzaraların konusu ve tek tek motifler görüntüde seçilemiyor. Bu gezi için yeniden çizildi.'],
 ['ceavize','Avize ve Aplikler','Salon',H(-1.464,-3.807,2.028),H(-.17,-.698,3.325),49,'Avize ve iki yandaki aplikler fotoğrafta seçiliyor. Kol sayıları, malzemeler ve yükseklikler yaklaşık.'],
 ['cegb','Güneybatı Odası','Çelebi Dairesi',H(-6.517,4.563,1.653),H(-3.327,2.195,1.14),78,'Bir oda içini gösteren 2017 tarihli fotoğraftan esinlenen canlandırma. Görseldeki eşyanın bu odaya ait olduğu teyit edilmedi.'],
 ['ceocak','Mavi Kandil','Güneybatı Odası',H(-5.62,4.725,1.696),H(-2.85,3.323,1.341),61,'Kademeli tablanın üzerinde bir kandil ve kitaplar, yanında iki alçak oturma sırası var. Ocağın yerini ve ahşap kanatları ayrıntılı bir planla karşılaştırmak gerekiyor.'],
 ['cekb','Kuzeybatı Odası','Çelebi Dairesi',H(-3.546,-3.212,1.687),H(-5.904,-4.326,1.283),83,'Dar kenar odalarından biri. Kuzey ve batı duvarlarındaki açıklıklar ile eşya düzeni model yorumu.'],
 ['cekd','Kuzeydoğu Odası','Çelebi Dairesi',H(3.532,-3.372,1.649),H(6.344,-4.013,1.208),76,'Orta salondan ulaşılan dört odadan biri. Sedir, halı ve alçak masa için kesin bir teşhir kaydı bulunamadı.'],
 ['cegd','Güneydoğu Odası','Çelebi Dairesi',H(3.494,.841,1.704),H(6.678,3.66,1.16),72,'Güney cephedeki iki pencere ve sofa bağlantısı kuruldu. Pencere araları, kapı yönü ve iç donanım yaklaşık.'],
 ['cehavuz','Altıgen Havuz','Konutun önü',[-56.946,1.653,-54.192],[-54.801,.674,-55.753],62,'Şemada altıgen olarak görülen öğe, 2007’deki küçük havuz görünümüne göre yorumlandı. Su akışı ya da güncel işlevi doğrulanmadı.'],
 ['ceeski','Eski Mutfak','Batı kapısı',L(-12.779,2.394,1.671),L(-7.862,-1.098,1.99),70,'Şemanın kuzeybatı köşesindeki eski mutfak, avlunun güneybatısındaki Matbah-ı Şerif’ten ayrıdır. Kapı ve sağındaki pencere çifti 2025 ve 2026 görüntülerinde seçiliyor.'],
 ['cekitap','Eski Mutfak İçi','Kuzeybatı',L(-6.844,-.398,1.689),L(3.671,.386,1.52),61,'Bu yapıda geçmişte kütüphane hizmeti verildiği bildiriliyor. Bugünkü oda düzeni ve ziyaret durumu belirsiz. Niyaz pencereli oda türbenin güneyinde.'],
 ['ceraf','Doğu Duvarı','Eski mutfak',L(5.012,.842,1.656),L(7.751,-.583,1.473),72,'Camlı iki dolap ölçek hissi vermek için eklendi. İç donanımın bugünkü yerini gösteren ayrıntılı bir kayıt bulunamadı.'],
 ['cefirin','Fırın Eklentisi','Kuzeybatı',B(4.971,8.321,1.734),B(-1.385,2.371,2.296),63,'2025’te yayımlanan fotoğrafta alçak kiremitli ek, baca, giriş ve iki üst pencere görülüyor. Konutun doğusuna bitişen bu bölümün kesin ölçüleri belirsiz.'],
 ['cetandir','Taş Ocak ve Niş','Fırın içi',B(.127,1.895,1.894),B(-.26,-1.825,1.962),61,'Taş ocak, yanındaki yuvarlak kemer, yükseltilmiş döşeme ve niş içindeki cihaz, 2025 fotoğrafında birlikte görülüyor. Oda, tarihî kullanım anı olarak gösterilmiyor.']
].map(([id,title,sub,pos,target,fov,info])=>({id,title,sub,pos,target,fov,info}))
