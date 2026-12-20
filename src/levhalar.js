// Interior points face the mounted writing, in metres. The camera is offset on
// the two eastern works nearest the glass guard to stay inside the walkway.
const works=[
 [184,'Abdülfettah Efendi','Siyah zemin üzerinde altın renkli celî sülüs.',86,36,'east',-1.986,2.974,.269,1.196,.538],
 [199,'Mustafa İzzet Efendi','Altın yazıyı köşelerde küçük çiçek demetleri çevreliyor.',77,33,'north',-2.02,3.638,.274,1.133],
 [239,'Pakize','Atlas kumaş üzerine ibrişim işleme. Tuğra biçimindeki yazı Mevlânâ’nın adını taşıyor.',62,54,'north',.546,3.701,.274,1.157],
 [270,'Yesârîzâde Mustafa İzzet','Uzun talik levhanın yüzeyindeki silik bölümler fotoğraftaki hâliyle korundu. Bu eserin güncel asım yeri doğrulanamadığı için modelde kuzey duvarında sergileniyor.',270,96,'north',0,4.886,.274,2.178],
 [176,'Mahmud Celâleddin','Çiçekli bir kenar içinde siyah mürekkeple yazı. Kaynaklarda boyutlar farklı. Katalogdaki 66 ve 61 cm ölçüleri dikey fotoğrafa göre yönlendirildi.',61,66,'north',1.882,3.686,.274,1.139],
 [177,'Mahmud Celâleddin','Nahl suresinin 18. ayetinden bir bölüm. Kâğıt üzerinde çiçekli tezhip yer alıyor.',22,26,'east',1.983,2.199,.267,.577],
 [202,'Arif','Tuğra biçimindeki yazının sağında bir Mevlevî sikkesi var.',53,40,'north',-.694,3.672,.274,1.061],
 [271,'Yesârîzâde Mustafa İzzet','İki satır talik yazı Gümüş Kapı’nın üstünde. Boyut farkı çerçeve payı olarak yorumlandı.',95,43,'east',0,3.317,.426,1.231],
 [206,'Hafız Vahdetî','Hilye-i Saadet’in daire ve köşe düzeni. Küçük yazıların ayrıntısı fotoğrafın çözünürlüğüyle sınırlı.',28,46,'east',-1.894,2.119,.267,.849,.483],
 [186,'Şefik Efendi','Fetih suresinin 18. ayetinden bir bölüm. Koyu zemin ve köşelerde geçmeli altın bordür.',85,35,'east',2.168,2.916,.268,1.111],
 [172,'II. Mahmud','Kırmızı boyalı ahşap üzerindeki altın kabartma. İki kaynaktaki farklı boyutlar yüz ve çerçeveye ayrı uygulandı.',210,60,'south',0,3.244,.271,2.103]
]
export const levhalar=works.map(([n,artist,description,w,h,wall,u,y,z,d,side=0],i)=>{
 const [x,b,dx,dz]={
  east:[-21.25-z-.078,-8.1875+u,-1,0],west:[-28.69+z+.078,-8.07-u,1,0],
  north:[-25+u,-11.13+z+.078,0,1],south:[-25-u,-5.01-z-.078,0,-1]
 }[wall]
 const pos=[x+dx*d,y,b+dz*d+side],target=[x,y,b]
 const title=n+' · '+artist
 const info=description+' Modeldeki yazı alanı '+w+' × '+h+' cm. Yazı yüzeyi Raziye Yılmaz’ın yayımladığı fotoğraftan uyarlandı.'
 return {n,artist,title,info,w,h,wall,page:i+6,id:'levha'+n,pos,target,frame:[(w/100+.156)*1.076/d,(h/100+.155)*1.27/d],fov:48}
})
