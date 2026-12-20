import {cellBays} from './hucre-plan.js'
// The first eight subjects follow the inventory text. The remainder are interpretive groupings.
export const cells=[
 ['Aşçı Dede','Bakır mutfak kapları, dergâh mutfağını yöneten dedenin görevini hatırlatır.'],
 ['Hücrenişîn','Bu hücre dinlenme ve misafir ağırlama düzenini gösteriyor. Sedirin bordo dokuması, dantel örtü ve açık ahşap kanat batıdaki bir hücrenin fotoğrafına dayanıyor. Örtüler ve küçük nesneler yorumlandı.'],
 ['Sultan Veled','Mevlâna’nın oğlu Sultan Veled’e ayrılan bu odada yazma ve rahle örneği bulunur.'],
 ['Çelebi Efendi','Dergâhın idaresini üstlenen Çelebi’nin misafir kabulü temsili olarak canlandırılıyor.'],
 ['Türbedar','Türbenin bakımında kullanılan aydınlatma eşyası ve kaplar bu odanın temasını oluşturur.'],
 ['Sertarîk','Tekke âdâbını öğreten dedenin odası. Post ve sedir, oturma düzenini tanımlar.'],
 ['Şems-i Tebrîzî','Şems’e ayrılan odada sohbet düzeni iki mankenle canlandırılıyor.'],
 ['Vakıf Kâtibi','Alçak yazı masasındaki kâğıtlar ve kalemler, vakfın kayıt işlerini simgeler.'],
 ['Mevlevî kıyafetleri','Tennure, hırka ve başlık biçimlerinin temsili örnekleri.'],
 ['Mevlevî eşyaları','Bir sikke ve tesbih, dervişlerin kişisel eşyalarına örnektir.'],
 ['Dergâh eşyaları','2026’da teşhire eklenen yemek kapları ile aydınlatma eşyaları bu bölümde örneklendi. Vitrinlerin gerçek yeri teyitsiz.'],
 ['Mutrib heyeti','2026 teşhirinde çalgılara ayrılan bölümden esinlenildi. Ney ve telli çalgıların yanında semâya eşlik eden topluluk canlandırıldı. Oda numarası bu geziye özgü.'],
 ['Mesnevîhan','Rahlede açık duran bir yazmanın başında Mesnevî okuma düzeni.'],
 ['Hat','Yazı malzemeleri ve kitap sayfası düzeni. Görülen desenler özgün hat eserlerinin kopyası değildir.'],
 ['Tezhip','Altın tonları ve renkli kenar süsleriyle yazma eser bezeme geleneği.'],
 ['Çerağlar','Metal gövdeli mumluklar ve küçük kandiller, dergâhın aydınlatma düzenini örnekler.'],
 ['Kandil ve buhurdan','Asma kandil biçimiyle metal kapların sergilendiği son hücre.']
].map(([title,info],i)=>{
 const {pos,target,wing}=cellBays[i]
 const source='Sanal oda '+(i+1)+' · Yerleşim yaklaşık'
 return {id:'oda-'+(i+1),title,info,sub:wing+' · '+source,pos,target,fov:76}
})