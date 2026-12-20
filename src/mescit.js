import {PI,tau,sin,cos,area,at,ring,box,wall,arch,light,cyl,tor,ball,rod,block,lathe,survey} from './geometry.js'
import {masjidRoof} from './mescitRoof.js'
import {walls} from './masjidGates.js'
import {gridSurface} from './decoration.js'
function medal(x,y,z,id){
 at(x,y,z,PI,()=>{
  ball('agedOchre',0,0,0,.46,.46,.051,24)
  box(id,0,0,.059,.645,.38,.014)
  for(let i=0;i<36;i++){
   const a=i*tau/36
   ball('brass',.491*cos(a),.491*sin(a),.042,.035,.031,.029,7)
   box('gold',.553*cos(a),.553*sin(a),.041,.121,.029,.017,a-.69)
  }
  tor('brass',0,0,.061,.461,.026,true,40)
 })
}
function mihrab(){
 area('mihrap',()=>at(0,.35,6.818,PI,()=>{
  // 1.80 m × 3.50 m frame. The carved recess has its own rear and inner sides.
  for(const s of [-1,1]){
   wall('coolMarble',s*.651,1.75,0,.498,3.5,.453)
   box('marble',s*.924,1.767,-.09,.134,3.534,.549)
   for(let j=0;j<4;j++)box(j===1?'patina':'blackStone',s*(.481+.094*j),1.645,.228+.019*j,.059,3.29,.077)
   box('patina',s*.426,1.101,.24,.038,2.202,.05)
   lathe('brushed',s*.496,0,.319,[[0,0],[.046,0],[.044,.173],[.031,.225],[.031,2.013],[.051,2.073],[.044,2.164],[0,2.17]],16)
  }
  gridSurface('blackStone',36,12,(u,v)=>[.402*cos(PI*u),v*(1.933+.375*sin(PI*u)),.226-.423*sin(PI*u)])
  gridSurface('coolMarble',36,11,(u,v)=>[.402*cos(PI*u),1.933+.375*sin(PI*u),.226-.423*(1-v)*sin(PI*u)])
  arch('blackStone',0,1.914,0,.825,.439,.181,.452,1,'blackStone',.678)
  for(let j=0;j<3;j++)arch(j===1?'brass':'patina',0,1.903,.246,.817+j*.038,.437+j*.025,.021,.055)
  box('coolMarble',0,3.044,0,1.024,.912,.452)
  box('blackStone',0,2.916,.26,1.19,.591,.163)
  box('mihrabVerse',0,2.919,.351,1.054,.413,.017)
  for(const s of [-1,1]){
   box('brass',0,2.916+s*.228,.35,1.125,.025,.036)
   box('brass',s*.557,2.916,.35,.025,.469,.036)
  }
  wall('marble',0,.067,.116,1.781,.134,.756)
  box('coolMarble',0,-.14,.107,2.003,.28,1.081)
  box('marble',0,3.477,.004,1.998,.109,.554)
  for(let j=-6;j<=6;j++){
   const t=j/6,a=.36*(1-Math.abs(t))**2+.048
   at(j*.14,3.526,.229,0,()=>{
    box('brass',0,.021,0,.136,.039,.058)
    for(const s of [-1,1])rod('gold',[s*.067,.03,0],[0,a+.097,0],.017,.012,6)
    ball('brass',0,.092+a,0,.029,.051,.031,7)
    tor('gold',0,.071,.009,.033,.008,true,10)
   })
  }
  block(0,.063,1.991,.723)
  light(0,4.319,.927,82,0xffeed0,.84)
 }))
 area('mesAlinlik',()=>{
  medal(-.748,6.36,6.956,'divineName');medal(.748,6.36,6.956,'prophetName')
  box('khMahbub',0,5.753,7.021,1.067,.323,.083)
  ball('brass',0,6.108,6.842,.285,.064,.089)
  for(let i=-2;i<=2;i++)ball(i%2?'agedOchre':'brass',i*.088,6.235-.016*Math.abs(i),6.81,.057,.078,.051,8)
 })
}
function cantilever(){
 area('mesKursu',()=>at(-6.32,.079,5.871,PI/2,()=>{
  // Southernmost bay of the west wall, immediately over the minaret door.
  box('darkCedar',0,.892,.044,.821,1.758,.059)
  for(let i=-3;i<=3;i++)box('kiraz',i*.101,.905,.091,.098,1.693,.029)
  arch('cut',0,1.617,.082,.767,.351,.097,.168)
  for(const s of [-1,1]){
   box('marble',s*.445,.802,.079,.11,1.609,.158)
   gridSurface('coolMarble',13,5,(u,v)=>[s*.463,2.155+.416*Math.sqrt(u)+v*.073,.122+.945*u])
   rod('brushed',[s*.464,2.182,.059],[s*.464,2.681,1.106],.036,.022,6)
  }
  tor('brass',.243,1.012,.141,.059,.012,true,12)
  box('marble',0,2.664,.573,1.331,.136,1.136)
  for(const [x,z,a,w] of [[0,1.133,0,1.319],[-.634,.586,-PI/2,1.102],[.634,.586,PI/2,1.102]])at(x,2.73,z,a,()=>{
   box('marble',0,.153,0,w,.284,.071)
   box('knotwork',0,.431,0,w,.307,.073)
   for(const y of [.035,.279,.594])box('darkCedar',0,y,0,w+.04,.027,.105)
   for(const s of [-1,1])box('marble',s*(w/2-.032),.33,0,.065,.717,.103)
  })
 }))
}
function mahfil(){
 area('muezzin',()=>{
  const z=-4.247
  for(let i=0;i<3;i++){
   const x=-1.258+3.346*i
   lathe('marble',x,.35,z,[[0,0],[.214,0],[.214,.181],[.175,.196],[.148,.271],[.131,2.143],[.166,2.208],[.172,2.361],[0,2.361]],24)
   for(const h of [.634,2.511])tor('brushed',x,h,z,.151,.024)
   box('cut',x,2.739,z,.451,.225,.51)
   block(x,z,.391,.445)
  }
  for(const x of [.415,3.761]){
   arch('marble',x,2.821,z,2.948,.342,.21,.414,1,'marble',.608)
   arch('agedOchre',x,2.814,z+.212,2.959,.355,.044,.028)
  }
  box('darkCedar',2.108,3.509,-5.347,7.29,.208,2.928)
  for(let j=0;j<11;j++)box('crownBand',-1.217+j*.666,3.393,-5.442,.662,.022,2.688)
  box('inlaidWood',2.108,3.51,-3.87,7.25,.221,.081)
  for(const [x,a] of [[2.106,0],[-1.5,-PI/2],[5.716,PI/2]])at(x,3.607,a?-5.33:-3.882,a,()=>{
   const w=a===0?7.25:a<0?1.41:2.79,n=Math.round(w/.171),offset=a<0?.746:0
   box('darkCedar',offset,.053,0,w,.101,.116)
   box('darkCedar',offset,.86,0,w+.059,.087,.125)
   for(let k=0;k<=n;k++){
    const u=offset+w*(k/n-.5)
    box('darkCedar',u,.446,0,.049,.831,.056)
    box('brass',u,.446,0,.072,.072,.087,PI/4)
   }
  })
  light(1.18,2.626,-5.632,47,0xfff2e4,.8)
  for(const sign of [-1,1])at(2.037+sign*.61,1.743,-6.792,sign<0?PI:0,()=>box('hu',0,0,0,1.177,1.541,.032))
  // Steps rise toward the east along the north wall.
  box('darkCedar',-5.769,.127,-6.233,.206,.104,1.021)
  for(let j=0;j<18;j++){
   const x=-5.712+j*.247,h=.071+(j+1)*3.543/18
   box('darkCedar',x,h-.05,-6.231,.265,.1,1.002)
   box('wood',x-.112,h-.14,-6.231,.027,.171,.975)
   box('darkCedar',x,h+.366,-5.762,.066,.891,.072)
   box('darkCedar',x,h+.377,-6.733,.062,.872,.065)
  }
  for(const s of [-1,1])for(const y of [-.169,.808])rod('darkCedar',[-5.852,.165+y,-6.247+s*.485],[-1.365,3.745+y,-6.247+s*.485],.066,.066,8)
 })
}
function partitions(){
 // The 2018 and 2025 photographs both show freestanding wooden screens.
 area('mesParavan',()=>{
  function panel(x,z,yaw,n){
   at(x,.35,z,yaw,()=>{
    for(let i=0;i<n;i++)at(i*.948,0,0,0,()=>{
     for(const s of [-1,1])box('darkCedar',s*.444,.955,0,.061,1.908,.085)
     for(const h of [.14,.821,1.569,1.819])box('darkCedar',0,h,0,.944,.068,.088)
     for(let k=0;k<3;k++)for(let j=0;j<5;j++){
      const x=(k-1)*.271,y=.302+j*.277
      for(let m=0;m<8;m++){
       const a=m*PI/4,b=(m+1)*PI/4
       rod('darkCedar',[x+.132*sin(a),y+.132*cos(a),0],[x+.132*sin(b),y+.132*cos(b),0],.016,.016,4)
      }
      for(const s of [-1,1])box('darkCedar',x,y,0,.027,.192,.039,s*.785)
     }
     for(let j=-2;j<=2;j++)box('darkCedar',j*.154,1.691,0,.139,.139,.04,PI/4)
     block(0,0,.953,.067)
    })
   })
  }
  panel(-3.777,-3.558,0,8)
  panel(-4.188,-3.153,-PI/2,3)
  panel(-4.188,1.717,-PI/2,4)
 })
}
export function mescit(){
 area('mescit',()=>at(-13,0,-20.75,0,()=>{
  survey.mescit.dims=[12.8,13.7];survey.mescit.dais=[11.2,12.2,.28]
  box('slab',0,-.004,0,16.603,.148,17.495)
  box('marble',0,.202,0,11.2,.264,12.2)
  for(let i=0;i<3;i++)for(let j=0;j<9;j++)box('saf',(i-1)*3.733333,.342,(j-4)*12.2/9,3.733333,.016,12.2/9)
  for(let i=0;i<7;i++)box('knotwork',-5.967,.077,-4.662+1.652*i,.485,.009,.485,0,PI/4)
  walls();masjidRoof();mihrab();cantilever();mahfil();partitions()
 }))
}
