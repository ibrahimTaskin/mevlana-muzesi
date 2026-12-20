import {avluViews,plots} from './avlu-plan.js'
const gardens=avluViews.filter(v=>v.plot)
// A walking area can have a different name from the gallery view facing it.
export const areaStops={
 'Matbah Kileri':'kiler',
 'Genel bakış':'konya',
 'Tilâvet Odası':'tilavet',
 'Batı Sekisi':'kwgenel',
 'Doğu Sekisi':'kdgenel',
 'Dâhil-i Uşşâk':'huzur',
 'Mevlâna Türbesi':'turbe',
 'Mescit':'mescit',
 'Müezzin Mahfili':'mesust',
 'Mahfil':'mahfil',
 'Semahane':'semahane',
 'Kütüphane':'kitaplik',
 'Matbah-ı Şerif':'matbah',
 'Meydân-ı Şerif':'meydan',
 'Derviş Hücreleri':'hucre',
 'Çelebi Dairesi':'celebi',
 'Eski Matbah':'cekitap',
 'Fırın':'cetandir',
 'Şadırvan':'sadirvan',
 'Şeb-i Arûs Havuzu':'havuz',
 'Selsebil':'selsebil',
 'Fatma Hatun':'fatma',
 'Sinan Paşa':'sinan',
 'Hürrem Paşa':'hurrem',
 'Hasan Paşa':'hasan',
 'Mehmet Bey':'mehmet',
 'Eflâkî Dede':'eflaki',
 'Arka Bahçe':'ceavlu',
 'Doğu Bahçesi':'turbelik',
 'Güney Bahçesi':'turbelik',
 'Dergâh Avlusu':'avlu',
 ...Object.fromEntries(gardens.map(v=>[v.title,'avlu'])),
 'Kubbe-i Hadrâ Mihrabı':'homih1',
 'Çelebi Hüsâmeddin Mihrabı':'homih2',
 'Mermer Mihrap':'mihrap'
}
export function areaName(x,y,z,basement){
 if(basement||y<0)return 'Matbah Kileri'
 if(y>10&&x< -22)return 'Dergâh Avlusu'
 if(y>10&&z>5)return 'Genel bakış'
 const inBox=(w,e,n,s)=>x>=w&&x<=e&&z>=n&&z<=s
 if(inBox(-29.3,-21,-12.5,-3.8))return 'Tilâvet Odası'
 if(inBox(-21.3,13,-12.5,5.3)){
  if(y<3&&z>=-8.6&&z<=-5.48){
   if(Math.abs(x+4.25)<1.16)return 'Kubbe-i Hadrâ Mihrabı'
   if(Math.abs(x+12.75)<1.16)return 'Çelebi Hüsâmeddin Mihrabı'
  }
  if(x<-5&&z>-4)return 'Batı Sekisi'
  if(x>4.6)return 'Doğu Sekisi'
  if(x<-5)return 'Dâhil-i Uşşâk'
  return 'Mevlâna Türbesi'
 }
 if(inBox(-21.5,-4.65,-30.1,-12.5)){
  if(y>3.65)return 'Müezzin Mahfili'
  if(inBox(-14.45,-11.55,-18,-14))return 'Mermer Mihrap'
  return 'Mescit'
 }
 if(inBox(-4.65,13.1,-30.1,-12.5)||inBox(13.1,17.1,-18.5,-11.4))return y>3.65?'Mahfil':'Semahane'
 if(inBox(-13.5,-2,5.27,11.5))return 'Kütüphane'
 if(inBox(-60.6,-46.8,16.1,34.2))return 'Matbah-ı Şerif'
 if(inBox(-70,-56.6,12,20))return 'Meydân-ı Şerif'
 if(inBox(-65.7,-60.3,-44.1,12)&&Math.abs(z+7.59)>2.15||inBox(-55.9,-34,-44.1,-39.5))return 'Derviş Hücreleri'
 if(inBox(-57.9,-42.1,-74.45,-62))return 'Çelebi Dairesi'
 if(inBox(-60,-42,-86,-77))return 'Eski Matbah'
 if(inBox(-42.2,-36.5,-70,-64))return 'Fırın'
 for(const [name,u,v,r] of [['Şadırvan',-40,-16.33,5.1],['Şeb-i Arûs Havuzu',-52,4.3,3.4],['Selsebil',-44,-33,4.5],['Fatma Hatun',-29,6.1,3.4],['Sinan Paşa',-29,16,3.7],['Hürrem Paşa',-43,23,3.9],['Hasan Paşa',-16.6,8,3.4],['Mehmet Bey',21,12,3.4],['Eflâkî Dede',26.4,-11.8,3.1]]){
  if(Math.hypot(x-u,z-v)<r)return name
 }
 if(y<4)for(const v of gardens){
  const [u,w,width,depth]=plots[v.plot]
  if(Math.hypot(Math.max(0,Math.abs(x-u)-width/2),Math.max(0,Math.abs(z-w)-depth/2))<2.05)return v.title
 }
 return z< -44?'Arka Bahçe':x>13?'Doğu Bahçesi':z>4?'Güney Bahçesi':'Dergâh Avlusu'
}

