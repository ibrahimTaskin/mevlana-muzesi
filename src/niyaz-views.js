export const libraryViews=[
 {id:'niyaz-oda',title:'Kütüphane İçinde',sub:'Niyaz penceresi',pos:[-11.921,1.665,8.92],target:[-4.17,2.188,7.155],fov:77,info:'Solda türbeye açılan şebeke ve kitap görüntüleme düzeneği, ileride çalışma masası var. Ahşap kaplı tavana monteli ray üzerindeki spotlar odayı aydınlatıyor. 2025 fotoğrafından yorumlandı.'},
 {id:'niyaz-cephe',title:'Kütüphane Cephesi',sub:'Güney bahçesi',pos:[-9.586,1.726,19.74],target:[-7.608,2.481,11.173],fov:58,info:'Orta kapının iki yanında üçer demir kafesli pencere, üstte renkli camlar ve ahşap payandaların taşıdığı bir saçak var. Ölçüler ve cam renkleri yaklaşık.'}
]
export function libraryLinks(id){
 return '<div class="hcExtras">'+libraryViews.map(v=>'<button data-library="'+v.id+'" aria-current="'+(v.id===id)+'">'+v.title+'</button>').join('')+'</div>'
}