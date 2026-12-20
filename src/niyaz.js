// South library. L. B. Küçük's 2025 photographs, Kar fig. 4.17.
// Local origin is the room centre. The window to the tomb is on the -z wall.
import {PI,at,box,wall,block,cyl,ball,rod,tor,lathe,light,mat,rand} from './geometry.js'
import {frame,leaf} from './celebi-yapi.js'
mat('nyKagit',0xede2c6,.86,0,'white_plaster_02',.453)
mat('nyDeri',0x583431,.645)
mat('nyYesil',0xc2bb86,.858,0,'white_plaster_02',1.716)
mat('nyGolge',0x0f2025,.29,.248)
mat('nyCeviz',0xb1875e,.509,0,'wood_floor',1.827)
mat('nyButun',0x69442b,.501,0,'dark_wood',1.36)
mat('nyKoyu',0x392920,.418,.049)
const walnut='nyButun',trim='nyCeviz'
export function libraryFace(){
 const pitch=11.29/7
 const r=(11.29-.408)/7
 for(let j=-3;j<=3;j++){
  const x=j*r,w=r-.274
  at(x,0,0,0,()=>{
   if(j){
    wall('marble',0,.417,0,r,.834,.514)
    box('cut',0,.16,.306,r,.31,.162)
    box('trim',0,.803,.321,r,.15,.181)
    box('pane',0,2.146,0,w,2.641,.036)
    for(let n=-3;n<=3;n++)box('iron',n*w/7,2.13,.229,.019,2.59,.019)
    for(let n=1;n<=16;n++)box('iron',0,.827+n*.151,.227,w,.018,.019)
    for(const side of [-1,1]){
     frame(walnut,0,2.143,side*.112,w,2.642,.075,.105)
     box(walnut,0,2.143,side*.112,.05,2.6,.075)
    }
   }else{
    for(const s of [-1,1]){
     at(s*(w/2-.027),.106,-.119,-s*PI/2,()=>{
      at(-s*w/4,0,0,0,()=>leaf(w/2,2.791,walnut,-s))
      block(-s*w/4,0,w/2,.085)
     })
    }
    box(walnut,0,3.152,0,w,.554,.273)
    box('nyKoyu',0,3.178,.189,w+.076,.407,.119)
    frame('cePirinc',0,3.181,.261,w+.046,.357,.023,.031)
    for(let k=0;k<3;k++)box('marble',0,.027+.029*k,1.037-k*.315,w+.649,.056,.362)
   }
   wall(walnut,r/2-.066,2.159,0,.135,4.33,.356)
   wall(walnut,-r/2+.066,2.159,0,.135,4.33,.356)
   box(walnut,0,3.479,0,r,.131,.408)
   for(let v=0;v<2;v++)for(let u=0;u<6;u++){
    const x=(u-2.5)*w/6,y=3.737+v*.349
    const colors=['ceGreen','blue','nyKagit','ceAzure','ceYun']
    const glass=colors[(u+v+Math.abs(j))%colors.length]
    box(glass,x,y,0,w/6-.011,.328,.028)
    frame(walnut,x,y,.032,w/6,.349,.018,.141)
   }
   box(walnut,0,4.329,0,r,.133,.458)
   box('stone',0,4.777,0,r,.762,.49)
  })
 }
 for(const s of [-1,1])wall('marble',s*5.541,2.583,0,.331,5.167,.568)
 for(let j=-3.5;j<4;j++){
  const x=j*r
  lathe('marble',x,0,.271,[[.164,0],[.164,.795],[.183,.861],[.152,.917],[.119,1.093],[.102,3.234],[.154,3.284],[.164,3.414]],16)
  box('cut',x,3.421,.282,.365,.114,.422)
  box(walnut,x,3.907,.18,.217,.922,.36)
  const p=[[x,3.572,.346],[x,3.759,.582],[x,3.909,1.216],[x,4.219,1.446],[x,4.396,1.623]]
  for(let k=0;k<4;k++)rod(walnut,p[k],p[k+1],.091,.099,8)
 }
 for(let i=-30;i<=30;i++)box(trim,i*.208,4.453,1.091,.203,.13,2.121)
 box('lead',0,4.66,1.117,pitch*8,.127,2.311,0,0,.093)
 box('nyKoyu',0,4.482,2.16,12.915,.182,.134)
}
function shelf(x,z,yaw,w,seed,preserveStream=false){
 at(x,0,z,yaw,()=>{
  const h=3.368,n=6
  wall(walnut,0,h/2,0,w,h,.265)
  const span=w-.136
  for(let i=0;i<=n;i++)box(walnut,0,.294+.462*i,.279,w,.052,.399)
  for(let i=0;i<n;i++){
   const per=preserveStream?17:Math.floor(span/.132)
   for(let j=0;j<per;j++){
    const t=(seed*9089+i*967+j*47.556)
    const u=preserveStream?rand():Math.abs(Math.sin(t))
    const v=preserveStream?rand():Math.abs(Math.sin(t*3.55))
    const mat=['nyKagit','ceBoya','nyDeri','ceGreen','nyKoyu','nyDeri','ceBakir','ceKanepe'][Math.floor(u*8)]
    const d=span/per,h=.274+v*.126,w=d*(.79+.198*u),x=(j-(per-1)*.5)*d,y=.331+.462*i,z=.299+.021*Math.sin(t)
    box(mat,x,y+h/2,z,w,h,.263)
    for(const l of [.121,.195,.795,.842])box('ceAltin',x,y+h*l,z+.132,w*.868,.006,.006)
    box('nyKagit',x,y+h*.414,z+.134,w*.731,.052,.008)
   }
  }
  for(const s of [-1,1])box(walnut,s*(w/2-.044),1.722,.259,.088,3.221,.485)
  for(const y of [.109,3.196,3.289,3.365])box('nyKoyu',0,y,.21,w+.063,.09,.672)
  for(let i=0;i<4;i++){
   const u=(i-1.5)*w/4
   frame(trim,u,1.663,.504,w/4,2.953,.063,.099)
   box(trim,u,1.642,.504,w/4,.091,.096)
   const s=i%2===0?1:-1
   ball('cePirinc',u+s*(w/8-.081),1.733,.572,.022,.023,.023)
  }
  box('casePane',0,1.669,.491,w-.049,2.739,.023)
  block(0,.286,w,.548)
  for(let k=-6;k<=6;k++){
   const size=.041+.067*Math.cos(k*.239)
   ball(walnut,k*.061,3.365+size,.448,.056,size,.053,8)
  }
 })
}
function desk(){
 at(-.214,0,-.482,0,()=>{
  wall(trim,0,.919,0,1.891,.119,1.012)
  for(const s of [-1,1])for(const d of [-1,1])box(walnut,s*.846,.495,d*.398,.083,.842,.084)
  box(walnut,.593,.58,.028,.601,.681,.845)
  for(let i=0;i<3;i++){
   box(trim,.593,.341+i*.218,.452,.576,.196,.034)
   box('cePirinc',.593,.341+i*.218,.483,.179,.019,.032)
  }
  for(let j=0;j<5;j++){
   const m=['nyDeri','ceGreen','nyKagit','nyKoyu','red'][j]
   const x=.62-.009*j,y=1.001+j*.058
   box('nyKagit',x,y,0,.355,.047,.476,0,.038*j)
   for(const s of [-1,1])box(m,x,y+s*.026,0,.379,.008,.498,0,.038*j)
   box(m,x-.181,y,.011,.018,.056,.496,0,.038*j)
  }
  at(-.396,.982,-.055,-.211,()=>{
   box('nyGolge',0,.021,0,.364,.033,.197)
   box('ink',0,.164,0,.071,.278,.065)
   box('ink',0,.361,0,.576,.369,.035,0,0,-.107)
   box('nyGolge',0,.361,.021,.549,.341,.009,0,0,-.107)
   box('ink',.057,.021,.307,.433,.026,.162)
   for(let j=0;j<5;j++)for(let i=0;i<14;i++)box('iron',-.137+.029*i,.037,.254+j*.027,.026,.009,.024)
   ball('nyGolge',.374,.029,.281,.037,.021,.062)
  })
  for(let i=0;i<3;i++)box('nyKagit',.178,.986+i*.004,.275,.196,.004,.269,0,.217*i)
  cyl('ceBakir',.249,1.042,-.186,.054,.129,.054,16)
  for(let i=0;i<5;i++)rod(i%2?'red':'ceGreen',[.25,1.01,-.186],[.204+i*.018,1.214+i*.007,-.187+i*.01],.006)
 })
}
export function library(){
 box('nyCeviz',0,.073,0,11.3,.12,5.73)
 box('lead',0,5.16,0,11.89,.25,6.24)
 for(let j=-16;j<=16;j++)box(trim,0,4.979,j*.173,11.22,.121,.171)
 for(const t of [-1,1]){
  box(walnut,0,4.884,t*2.573,11.22,.245,.189)
  box(walnut,t*5.322,4.884,0,.203,.245,5.233)
 }
 box('iron',0,4.836,-.111,9.561,.076,.048)
 for(let j=-3;j<4;j++){
  const x=j*1.468
  cyl('iron',x,4.719,-.11,.04,.214,.04,10)
  rod('ink',[x,4.663,-.11],[x,4.451,-.27],.096,.096,16)
  rod('ceLamba',[x,4.452,-.27],[x,4.437,-.28],.084,.084,16)
  if(j%2===0)light(x,4.287,-.385,181,0xfff2de,.635)
 }
 // The first pair consumes the same random stream as the earlier book spines.
 for(const x of [-3.82,.843,3.524]){
  light(x,2.931,-1.26,69,0xffedd8,1.041)
  light(x,3.333,1.118,52,0xfff1e1,.91)
 }
 for(const x of [-4.45,0,4.45])light(x,3.119,3.816,71,0xffede2,1.436)
 shelf(.895,-2.473,0,2.6,1,true)
 shelf(3.555,-2.473,0,2.6,2,true)
 shelf(-4.087,-2.473,0,2.068,3)
 shelf(5.065,.205,-PI/2,2.965,4)
 shelf(3.191,2.369,PI,3.691,5)
 shelf(-3.191,2.369,PI,3.691,6)
 desk()
 // Document capture cradle and folding light hood under the grille.
 at(-1.783,0,-2.149,0,()=>{
  wall('ceGray',0,.928,0,1.342,.068,.963)
  for(const s of [-1,1]){
   for(const t of [-1,1])box('iron',s*.59,.526,t*.389,.037,.819,.037)
   box('nyKagit',s*.316,1.087,0,.638,.044,.814,s*.242)
   rod('iron',[s*.609,.926,-.339],[s*.49,1.804,-.133],.018)
   rod('iron',[s*.49,1.804,-.133],[0,1.992,.026],.016)
   box('nyGolge',s*.254,1.911,-.084,.548,.051,.561,-s*.305)
   box('ceABS',s*.254,1.884,-.084,.523,.017,.544,-s*.305)
  }
  box('ink',0,1.906,0,.187,.107,.083)
  cyl('iron',0,1.826,.021,.043,.081,.056,14)
 })
 for(const [x,z,a] of [[-.499,.382,PI],[2.493,-.759,1.491]]){
  at(x,0,z,a,()=>{
   wall(trim,0,.545,0,.451,.069,.471)
   for(const s of [-1,1]){
    for(const t of [-1,1])rod(walnut,[s*.233,.137,t*.231],[s*.191,.538,t*.203],.024,.037)
    rod(walnut,[s*.191,.534,-.201],[s*.239,.96,-.243],.023,.025)
   }
   box(trim,0,.924,-.233,.496,.127,.058)
   for(let k=-2;k<=2;k++)box(walnut,k*.062,.729,-.217,.028,.306,.026)
  })
 }
}
