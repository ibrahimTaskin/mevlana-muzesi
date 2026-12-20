// Coordinates in metres. North is -Z. These are model footprints, not a burial register.
// Each tuple is [east, south, width, depth, surface height]. The slabs stay walkable.
export const plots={
 neyzen:[-39.59,1.26,6.12,12.48,.219],
 valide:[-12.46,-33.29,18.14,4.55,.168],
 hamusan:[-5.24,19.18,30.7,6.82,.186],
 pir:[21.62,-14.84,2.98,23.56,.148],
 selviBati:[-48.92,-34.14,2.77,2.12,.109],
 selviDogu:[-39.71,-34.14,2.77,2.12,.109]
}
export const southBasin=[-5.12,19.29]
export const planeTrees=[[-24.7,-41.32,7.36],[-13.62,-41.45,8.1],[-2.7,-41.58,7.57]]
export const pines=[[-14.54,19.76,8.76],[3.54,19.41,10.36]]
export const shrubs=[[-48.84,-34.21,1.48],[-39.8,-34.22,1.34]]
export const bedTrees=[...planeTrees,...pines,...shrubs]
// x, z, monument style, cap type, scale, lean in the plot. The long axis is east-west.
// Rectangular open chests interrupt the rows of paired head and foot stones.
const west=[
 [-41.04,-3.98,2,0,.9],[-38.19,-4.03,0,3,.99],
 [-41.08,-2.03,0,2,.87],[-38.16,-2.13,1,1,1.04],
 [-41.1,.03,1,0,.99],[-38.21,-.06,0,4,.78],
 [-41.02,2.03,0,3,.92],[-38.14,2.04,1,0,1],
 [-41.1,4.17,0,1,.84],
 [-41.04,6.36,1,2,1.02],[-38.12,6.4,2,0,.91]
]
const north=[
 [-19.72,-34.48,2,3,.91],[-19.52,-32.05,1,4,.83],
 [-16.41,-34.4,0,1,.76],[-16.03,-32.33,2,3,.89],
 [-12.5,-34.59,0,4,.87],[-12.02,-32.08,0,3,.89],
 [-8.92,-34.4,1,4,.8],[-8.34,-32.26,0,1,.79],
 [-5.48,-34.46,2,3,.89],[-5.61,-32.24,0,4,.76]
]
const south=[]
for(const [i,x] of [-18.79,-15.84,-12.82,-9.78,-6.98,-3.33,-.08,2.98,6.14,8.75].entries()){
 for(const [j,z] of [16.87,19.18,21.47].entries()){
  if(j===1&&[1,4,5,7].includes(i))continue
  const k=3*i+j
  south.push([x+.14*Math.sin(k*5),z+.19*Math.cos(k*11),k%7===0?2:k%4===0?1:0,[0,3,4,2,3,1,4][k%7],.706+(k*7%11)*.019])
 }
}
const east=Array.from({length:10},(_,i)=>[21.62+.11*Math.cos(8*i),-25.31+i*2.313,i%4===2?1:0,[3,1,4,2][i%4],.713+(i*5%8)*.026])
export const memorials=Object.entries({neyzen:west,valide:north,hamusan:south,pir:east}).flatMap(([site,rows])=>
 rows.map(([x,z,style,cap,size],i)=>({x,z,site,style,cap,size,angle:.041*Math.sin(4*i+1),y:plots[site][4]})))
export const avluViews=[
 {id:'neyzenler',plot:'neyzen',title:'Neyzenler Mezarlığı',sub:'Dergâh Avlusu',pos:[-44.516,1.73,10.45],target:[-39.5,1.84,-8.83],fov:59,
  info:'Şadırvanın güneyindeki alçak bordürün içinde farklı başlıklara sahip mezar taşları ve sandukalar yer alır. Modeldeki sıralar hava görüntülerinden yorumlandı.'},
 {id:'valideler',plot:'valide',title:'Valideler Mezarlığı',sub:'Kuzey avlusu',pos:[-23.77,2.3,-38.47],target:[-7.4,1.8,-33.8],fov:59,
  info:'Kuzey cephesindeki dar hazîre boyunca ilerleyin. Mezar sıraları ile avlu duvarı arasında geniş bir taş yürüyüş yolu uzanır.'},
 {id:'hamusan',plot:'hamusan',title:'Hâmûşân Mezarlığı',sub:'Güney bahçesi',pos:[-22.68,2.1,24.66],target:[-4.65,1.985,18.77],fov:63,
  info:'Güney bahçesindeki ağaçların arasında alçak bir havuz ve mezar taşları yer alır. Solda Yeşil Kubbe’yi görebilirsiniz.'},
 {id:'huzurpir',plot:'pir',title:'Huzûr-ı Pîr Mezarlığı',sub:'Doğu avlusu',pos:[19.71,1.978,2.372],target:[21.4,1.32,-12.5],fov:63,
  info:'Doğu cephesinde, avlu duvarına paralel dar bir şerit boyunca sıralanan mezar taşlarını görebilirsiniz.'},
 {id:'hamusankapi',title:'Hâmûşân Kapısı',sub:'Güney avlusu',pos:[-28.95,1.773,24.012],target:[-35.32,1.632,33.586],fov:46,
  info:'Bahçenin güney duvarında, taş kaide üstünde dar açıklıklar sıralanıyor. Gezi sırasında geçebilmeniz için ahşap kapının kanatları açık.'},
 {id:'cevre',title:'Konya ve Külliye',sub:'Meydan ve çevresi',pos:[53,78,83],target:[-20,6,-8],fov:48,
  info:'Müzenin batısında Selimiye Camii ve taş meydan, güneyinde tramvay hattı, doğusunda ağaçlık alan görülüyor. Çevredeki mahalleler temsili olarak modellendi.'},
 {id:'kubbeler',title:'Kubbeler ve Çatılar',sub:'Dergâha Yukarıdan Bakış',pos:[-9.5,56,17],target:[-9.5,11,-11],fov:49,
  info:'Kuzeydeki iki büyük kubbe Mescit ve Semahane’yi örter. Yeşil Kubbe ile Semahane arasında Post Kubbesi’nin sekizgen aydınlık fenerini görebilirsiniz.'},
 {id:'avluhava',title:'Avluya Yukarıdan Bakış',sub:'Dergâh Avlusu',pos:[-62.6,23.45,-14.15],target:[-29.9,1.86,-6.85],fov:52,
  info:'Solda şadırvan, sağda Neyzenler Mezarlığı, karşıda Tilâvet Odası ve türbeye açılan revak görülür.'}
]
