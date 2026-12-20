import {at,mat,block,box,ball,rod,tor,PI} from './geometry.js'

// Walls seen from the south garden and from the Huzûr-ı Pîr side.
// One collision strip follows the sill. The tall openings above it are real.
mat('cvTas',0xe2d7ca,.81,0,'marble_01',2.08)
mat('cvBal',0xcab49b,.82,0,'godene',2.42)
mat('cvSove',0xe3cdb1,.81,0,'godene',2.77)
mat('cvKoyu',0xb39473,.78,0,'marble_01',2.09)
mat('cvHam',0xb59979,.63,0,'dark_wood',1.86)
mat('cvKilit',0x493b31,.48,.66)
const tones=['cvTas','cvSove','cvTas','cvTas','cvBal','cvSove']
function screen(length){
 const n=Math.max(1,Math.round(length/.525)),pitch=length/n
 block(0,0,length,.508)
 box('stone',0,.185,0,length,.398,.51)
 box('cvKoyu',0,.503,0,length,.259,.478)
 for(let j=0;j<2;j++){
  const count=Math.max(2,Math.round(length/1.02))
  for(let i=0;i<=count;i++){
   const a=Math.max(0,(i-j*.5)*length/count),b=Math.min(length,(i+1-j*.5)*length/count)
   if(b-a>.01)box(tones[(5*i+3*j)%6],(a+b-length)/2,.454+j*.156,0,b-a-.004,.153,.513)
  }
 }
 box('cvTas',0,.736,0,length,.117,.558)
 box('cvBal',0,.815,0,length,.048,.514)
 for(let i=0;i<=n;i++){
  const edge=i===0||i===n,x=(i-n/2)*pitch+(edge?(i===0?.047:-.047):0)
  const w=edge?.099:.196
  box(tones[(i*5+n)%6],x,1.623,0,w,1.556,.437)
  for(const s of [-1,1]){
   box('cvTas',x,1.623+s*.761,0,w+.023,.055,.466)
   box('cvSove',x,1.623+s*.789,0,w+.044,.034,.485)
  }
 }
 box('cvTas',0,2.486,0,length,.122,.52)
 box('cvBal',0,2.561,0,length,.032,.571)
 box('cvTas',0,2.617,0,length,.082,.626)
 box('cvSove',0,2.685,0,length,.058,.66)
}
function gate(){
 // The Hâmûşân gate is open to visitors in the tour.
 for(const side of [-1,1]){
  block(side*1.154,0,.784,.828)
  for(let i=0;i<8;i++)box(['cvSove','cvBal','cvTas','cvSove','cvSove','cvBal','cvSove','cvSove'][i],side*1.154,.174+i*.349,0,.784,.347,.826)
  box('cvKoyu',side*.751,1.368,0,.052,2.736,.762)
  box('cvHam',side*.711,1.266,.045,.083,2.538,.152)
  at(side*.694,0,.083,side*1.342,()=>{
   const x=-side*.331
   block(x,0,.654,.067)
   box('cvHam',x,1.272,0,.662,2.487,.066)
   for(const [y,h] of [[.436,.585],[1.277,.91],[2.108,.553]]){
    box('cvKoyu',x,y,0,.49,h,.083)
    box('cvHam',x,y,0,.448,h-.044,.091)
    for(const k of [-1,1])box('cvHam',x+k*.236,y,0,.021,h,.104)
   }
   for(const k of [-1,1]){
    for(const y of [.166,2.38]){
     box('cvKilit',x+side*.216,y,k*.049,.211,.053,.016)
     box('cvKilit',x+side*.181,y,k*.049,.103,.103,.019,PI/4)
    }
    for(const y of [.77,1.778])for(let j=-1;j<=1;j++)ball('cvKilit',x+j*.123,y,k*.041,.02,.02,.01,7)
    tor('cvKilit',x-side*.246,1.179,k*.062,.048,.012,true,16)
   }
  })
  at(side*2.311,0,0,0,()=>screen(1.534))
  for(const s of [-1,1])rod('cvKilit',[side*1.154,2.548,s*.416],[side*1.154,3.452,s*.815],.017,.017,9)
 }
 box('cvHam',0,2.652,.077,1.458,.275,.168)
 box('cvSove',0,3.076,0,3.105,.568,.846)
 box('cvTas',0,3.375,0,3.256,.075,1.116)
 box('wood',0,3.47,0,3.59,.121,1.762)
 box('lead',0,3.56,0,3.641,.064,1.804)
 box('cvTas',0,.016,0,1.52,.043,.957)
}
export function precinct(){
 at(-35.53,0,33.62,0,gate)
 at(-43.65,0,33.62,0,()=>screen(10.26))
 at(-1.63,0,29.91,.12,()=>screen(62.48))
 at(29,0,-6.033,PI/2,()=>screen(64.502))
}
