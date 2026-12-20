# Mevlâna Müzesi · Konya

[Sanal müzeyi gez](https://mevlana-muzesi.netlify.app/) · [Yapım defterini aç](https://mevlana-muzesi.netlify.app/defter/)

Konya’daki Mevlâna Müzesi’nin Three.js ile hazırlanan sanal turu. Avluyu, türbeyi, semahaneyi ve derviş hücrelerini gün içinde, gün batımında veya akşam ışığında gezebilirsiniz.

## Gezi

**Tura başla** ile üç boyutlu sahneyi açın. Fareyi sürükleyerek bakın, W A S D ile yürüyün. Telefonda yön düğmelerini kullanın. Müze planından bir durağa geçebilir, Esc ile galeriye dönebilirsiniz.

**Hakkında → Yapım defteri** üzerinden mimari çizimleri modelle karşılaştırabilir ve Naathan kürsüsünün iki sürümünü inceleyebilirsiniz.

Bu bağımsız bir mimari yorumdur. Bazı ölçüler, bezemeler ve sergi konumları yaklaşıktır. Kaynaklar ve görsel atıfları turdaki Hakkında bölümünde ve yapım defterinde yer alır.

## Geliştirme

Node.js 24 ve npm ile çalıştırmak için

~~~sh
npm ci
npm run dev
~~~

Vite’ın gösterdiği adreste turu, aynı adresin /defter/ yolunda yapım defterini açın. Web sürümünde standart gölgeler ve önceden hesaplanmış aydınlatma kullanılır. Galeri görüntüleri Blender Cycles ile oluşturuldu.

## Yayın

~~~sh
npm run build
npm run preview
~~~

Netlify yapılandırması netlify.toml dosyasındadır. Derleme çıktısı dist klasörüne yazılır. Model, dokular ve ışık verileri public klasöründe hazırdır. İlk 3B yüklemenin süresi bağlantıya ve cihazın grafik işlemcisine bağlıdır.
