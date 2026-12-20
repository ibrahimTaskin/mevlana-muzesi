// North kitchen (Kuşyılmaz 2026). Oven attaches to the residence, Kar fig 4.29.
import {oldKitchen,bakehouse,well,ovenRise} from './celebi-layout.js'
import {PI,tau,sin,cos,at,area,light,box,cyl,lathe,rod,wall,mat,ball,tor,block,ring} from './geometry.js'
import {run,hip,archTop,frame,flue} from './celebi-yapi.js'
mat('ceABS',0xd9d7d2,.348,.04)
mat('ceDemir',0x41332d,.424,.704)
mat('cePencere',0x6d573d,.425,.135,'dark_wood',1.218)
const stone='ceHarc',trim='ceTas',copper='ceBakir',iron='ceDemir'
function stove(){
 // At the left, a projecting carved hood. At the right, the deeper round-headed recess.
 const x=-1.157
 for(const s of [-1,1]){
  box(trim,x+s*.626,.811,.416,.266,1.356,.824)
  box(trim,x+s*.626,1.471,.442,.309,.163,.886)
  for(const [y,d] of [[.166,.945],[.313,.892],[1.302,.854],[1.581,.921]])box(trim,x+s*.626,y,d/2,.321,.074,d)
 }
 wall(trim,x,.179,.557,1.726,.232,1.114)
 box(iron,x,.634,.063,.997,.685,.109)
 archTopInHearth()
 for(const s of [-1,1]){
  for(let i=0;i<10;i++)rod('ceBakir',[x+s*.427,.363+.057*i,.153],[x+s*.083,.374+.054*i,.168],.008)
  tor(copper,x+s*.204,.677,.166,.063,.014,true,18)
 }
 function archTopInHearth(){
  at(x,0,.073,0,()=>archTop(trim,.99,.915,1.854,.31,.161))
  box(trim,x,1.959,.473,1.669,.974,.946)
  for(const [y,w,d,h] of [[1.526,1.704,.969,.071],[2.398,1.819,1.068,.158],[2.512,1.907,1.11,.074],[2.6,1.985,1.126,.116]]){
   box(trim,x,y,d/2,w,h,d)
  }
  const black='ceDemir'
  for(let j=0;j<3;j++)rod(black,[x+.213*sin(j*tau/3),2.657,.641+.219*cos(j*tau/3)],[x+.327*sin(j*tau/3),2.947,.641+.295*cos(j*tau/3)],.018)
  lathe(copper,x,2.849,.606,[[.237,0],[.397,.054],[.421,.141],[.396,.201],[.372,.201],[.368,.135],[.346,.093],[.084,.031]],36)
  tor('cePirinc',x,3.056,.606,.391,.018)
 }
 const w=2.285
 at(.889,0,.761,0,()=>archTop('ceDuvar',w,1.539,3.424,1.057,.247))
 for(const s of [-1,1]){
  const u=.889+s*(w/2+.106)
  wall('ceDuvar',u,.801,.385,.212,1.642,.769)
  box(trim,u,.386,.451,.235,.723,.923)
  box(trim,u,.791,.446,.241,.061,.92)
 }
 // Rectangular display over the round-headed recess in fig. 4.29.
 box('ceDemir',.889,3.012,.915,1.817,.705,.066)
 box('iron',.889,3.012,.953,1.762,.653,.016)
 box('ceGray',.889,2.679,.97,.082,.009,.008)
 box(trim,.889,.119,.533,w,.117,1.068)
 wall(trim,.889,.234,.433,1.204,.263,1.047)
 box(trim,.889,.341,.465,1.247,.074,1.117)
 // The appliance on a stone plinth in the 2025 image identifies a later use of the niche.
 box('ceABS',.889,.861,.532,.718,.956,.626)
 for(let i=0;i<8;i++)box('ceDemir',1.25,.797+i*.029,.537,.005,.012,.275)
 for(const s of [-1,1]){
  cyl('iron',.889+s*.292,.383,.758,.029,.076,.029,10)
  box('ceGray',.889+s*.316,1.345,.591,.041,.155,.518)
 }
 for(let k=0;k<3;k++){
  box('ceABS',.889,.514+k*.153,.858,.667,.142,.022)
  box('ceBoya',.889,.539+k*.153,.874,.19,.024,.023)
 }
 box(iron,.889,1.169,.852,.582,.236,.051)
 box('ceABS',.889,1.388,.513,.783,.113,.619)
 box('ceABS',.932,1.489,.556,.615,.107,.442)
 box(iron,.705,1.223,.925,.238,.129,.024,-.018)
 box('ceGray',.705,1.228,.914,.262,.162,.035)
 frame('ceAhsap',.822,1.72,.072,.549,.518,.034,.072)
}
function oven(){
 const w=2.751,d=2.732,h=3.616
 at(0,0,d,0,()=>run(w*2,h,.338,[[-1.102,1.118,0,2.487],[1.056,1.036,.973,1.631]],stone,true))
 at(0,0,-d,PI,()=>run(w*2,h,.364,[],stone,true))
 at(w,0,0,PI/2,()=>run(2*d+.332,h,.386,[[.932,.698,2.322,.618],[1.984,.693,2.322,.618]],stone,true))
 at(-w,0,0,-PI/2,()=>run(2*d+.146,h,.324,[],stone,true))
 at(.191,0,0,0,()=>hip(w+.006,d+.187,h,.283,.321))
 for(const t of [-1,1]){
  box('ceBakir',0,3.044,t*(d+.199),2*w+.421,.049,.057)
 }
 box('ceBakir',w+.226,3.044,0,.057,.049,2*d+.427)
 box('ceTahta',0,.027,0,2*w,.137,2*d)
 box('ceDuvar',0,h-.057,0,2*w,.144,2*d)
 at(0,0,-d+.224,0,stove)
 at(-w+.228,0,-1.231,PI/2,()=>flue(0,0,6.053,.867,.615,true,3.769))
 for(let j=0;j<3;j++){
  const x=-1.102
  const rise=(ovenRise+.099)/3,h=rise*(j+1)
  box('ceHarc',x,h*.5-ovenRise-.011,d+.857-j*.269,1.854,h-.018,.299)
  box(trim,x,h-ovenRise-.021,d+.857-j*.269,1.923,.042,.321)
 }
 for(const x of [-1.271,1.271]){
  cyl('ceSilme',x,h-.174,0,.218,.091,.218,22)
  cyl('ceLamba',x,h-.226,0,.186,.022,.186,22)
  light(x,3.102,.171,137,0xfff7ee,.892)
 }
 for(let i=0;i<3;i++){
  const z=-1.185+i*.673
  at(-1.982,0,z,PI/2,()=>{
   wall('ceKanepe',0,.528,0,.636,.14,.592)
   box('ceKanepe',0,.779,-.261,.631,.415,.115,0,0,-.141)
   for(const s of [-1,1])for(const t of [-1,1])rod(iron,[s*.249,.083,t*.294],[s*.205,.489,t*.215],.016)
  })
 }
}

function shelving(x,z,rot,seed){
 // A free interpretation of the library's reported move. Leave spines unlettered.
 at(x,0,z,rot,()=>{
  wall('ceAhsap',0,1.268,0,2.109,2.382,.407)
  for(const t of [-1,1])box('cePencere',t*1.009,1.246,.258,.098,2.351,.324)
  box('ceDograma',0,2.478,.089,2.269,.086,.671)
  for(let j=0;j<6;j++){
   const y=.289+.356*j
   box('ceDograma',0,y,.263,2.076,.042,.391)
   let x=-.96
   for(let k=0;k<31;k++){
    const n=seed*71+j*193+k*583,m=Math.abs(sin(n*3.43))
    const w=.052+.057*m,h=.207+.107*Math.abs(cos(n*.723))
    if(x+w>.96)break
    const cover=['ceBakir','ceKanepe','ceDograma','ceWeave','ceGreen','ceAzure','ceSilme','ceAhsap'][Math.floor(Math.abs(sin(.127*n))*7.999)]
    box(cover,x+w/2,y+.024+h*.5,.321,w,h,.234)
    if(k%3!==2){
     box('ceAltin',x+w/2,y+.047,.442,w-.009,.006,.007)
     box('ceAltin',x+w/2,y+h*.788,.442,w-.009,.009,.007)
    }
    x+=w+.005
   }
  }
  for(const t of [-1,1]){
   frame('ceAhsap',t*.494,1.296,.48,.987,2.235,.031,.067)
   box('casePane',t*.494,1.311,.472,.944,2.196,.011)
   ball('cePirinc',t*.064,1.191,.546,.019,.019,.022)
  }
  block(0,.368,2.098,.287)
 })
}
function archive(){
 const a=8.42,b=3.30,h=4.377
 const bays=[-6.114,-3.052,0,3.052,6.114] // inner facade provisional
 at(0,0,b,0,()=>run(2*a,h,.431,bays.map(x=>[x,1.274,.946,2.311,'bars']),stone,true))
 at(0,0,-b,PI,()=>run(2*a,h,.434,[-5.339,-1.844,1.162,4.21].map(x=>[x,1.093,.946,2.311,'bars']),stone,true))
 at(-a,0,0,-PI/2,()=>{
  run(b*2+.438,h,.412,[[-1.211,1.594,0,2.656,'double'],[.894,.882,1.061,1.976,'bars'],[1.991,.882,1.061,1.976,'bars']],stone,true)
  box('ceBakir',0,3.713,.251,2*b+.487,.065,.077)
  at(-1.211,0,0,0,()=>{
  for(const s of [-1,1]){
   box('ceWeave',s*1.069,1.581,.317,.481,3.172,.256)
   box(trim,s*.876,1.528,.463,.131,3.027,.111)
  }
  box('ceWeave',0,3.296,.33,2.611,.482,.268)
  box(trim,0,3.027,.444,1.817,.056,.088)
  at(0,0,.362,0,()=>archTop(trim,1.639,2.478,3.057,.37,.154))
  box(trim,0,.028,.405,1.873,.099,.581)
  })
 })
 at(a,0,0,PI/2,()=>run(2*b+.438,h,.418,[],stone,true))
 box('ceTahta',0,.023,0,2*a,.128,2*b)
 box('ceDuvar',0,h-.11,0,2*a,.175,2*b)
 hip(a+.203,b+.217,h,.313,.424)
 flue(4.014,-.121,6.234,1.395,.678,true,4.931)
 // White service wing visible behind the chimney. Only exterior surfaces are documented.
 at(a+3.499,0,-.193,0,()=>{
  const u=3.289,v=3.222,top=3.951
  for(const s of [-1,1]){
   at(0,0,v*s,s>0?0:PI,()=>run(2*u,top,.324,[-1.992,0,1.992].map(x=>[x,.85,2.72,.632]),'ceDuvar'))
   at(s*u,0,0,s*PI/2,()=>run(2*v+.327,top,.311,[],'ceDuvar'))
  }
  hip(u+.144,v+.164,top,.315,.329)
 })
 for(const s of [-1,1]){
  box('ceBakir',0,3.713,s*(b+.242),2*a+.419,.063,.073)
  box('ceTas',0,.498,s*(b+.211),2*a,.075,.052)
 }
 // Possible shelving kept on the blind end only. No desks inferred from 2012 use.
 for(const [i,z] of [-1.493,1.493].entries())shelving(7.833,z,-PI/2,i)
 for(const x of [-5.182,-1.542,2.098,5.738]){
  box('ceAhsap',x,h-.301,0,.169,.227,b*2-.293)
  rod('ceDemir',[x,3.364,0],[x,h-.282,0],.018)
  lathe('ceLamba',x,3.236,0,[[.029,0],[.104,.059],[.154,.194],[.096,.279],[.024,.299]],22)
  tor('cePirinc',x,3.362,0,.135,.018)
  light(x,2.968,.029,154,0xfff5e9,1.176)
 }
}
function lodge(){
 at(-65.457,0,-83.389,0,()=>{
  block(0,0,2.243,2.243)
  cyl(trim,0,.196,0,1.294,.386,1.294,8,PI/8)
  ring(8,1.096,()=>{
   box('cePencere',.452,1.451,0,.066,2.323,.104)
   for(const y of [.454,.739,2.219,2.578])box('ceAhsap',0,y,0,.92,.089,.108)
   box('pane',0,1.641,0,.847,1.826,.037)
   box('ceTas',0,.594,.019,.84,.245,.078)
   box('cePencere',0,2.373,0,.046,.294,.062)
  })
  const m='lead'
  cyl('ceAhsap',0,2.633,0,1.601,.09,1.632,8,PI/8)
  cyl(m,0,2.758,0,1.657,.203,.827,8,PI/8)
  lathe(m,0,2.859,0,[[.853,0],[.817,.103],[.764,.211],[.637,.351],[.503,.461],[.29,.558],[.098,.613],[.032,.737]],32)
  cyl('cePirinc',0,3.629,0,.044,.321,.028)
  ball('cePirinc',0,3.826,0,.065,.089,.065)
 })
}
function hexagon(){
 at(well[0],0,well[1],0,()=>{
  block(0,0,2.857,2.921)
  cyl(trim,0,.044,0,1.767,.127,1.767,6,PI/6)
  cyl('marble',0,.145,0,1.639,.097,1.639,6,PI/6)
  ring(6,1.304,()=>{
   box('ceTas',0,.31,0,1.547,.304,.177)
   box('marble',0,.492,0,1.608,.084,.235)
   for(const s of [-1,1])box('ceSilme',0,.394,s*.092,1.481,.023,.022)
  })
  cyl('ceTas',0,.553,0,.262,.674,.207,8)
  cyl('marble',0,.9,0,.303,.093,.273,8)
  cyl('ceBakir',0,1.051,0,.094,.223,.081,12)
  tor('cePirinc',0,1.15,0,.112,.024)
  ball('cePirinc',0,1.226,0,.069,.072,.071)
 })
}
export function northwest(){
 const draw=(name,[x,z,a],fn)=>area(name,()=>at(x,0,z,a,fn))
 draw('ceFirin',bakehouse,()=>{
  box('ceHarc',0,ovenRise/2,0,5.851,ovenRise,5.793)
  at(0,ovenRise,0,0,oven)
 })
 draw('ceKitap',oldKitchen,archive)
 area('ceBahce',()=>{
  hexagon()
  box('pave',-47.17,-.188,-67.528,37.46,.374,41.056)
  // The historic laundry perimeter and later toilets are not reconstructed from the diagram alone.
  lodge()
  for(const [start,end] of [[-88.043,-84.517],[-82.259,-46.942]]){
   const z=(start+end)*.5,d=end-start,x=-66.053
   wall('ceTas',x,.308,z,.457,.622,d)
   box('ceTas',x,.642,z,.506,.088,d)
   box('ceTas',x,2.331,z,.511,.159,d)
   box('ceSilme',x,2.239,z,.362,.052,d)
   for(let k=0,n=Math.ceil(d/.522);k<=n;k++){
    const u=start+k*d/n
    box('ceTas',x,1.446,u,.294,1.686,.17)
    box('ceSilme',x,2.189,u,.338,.066,.224)
   }
  }
  for(const [x,z,w,d] of [[-47.19,-88.043,38.158,.46],[-28.41,-70.419,.492,35.252]]){
   wall('ceHarc',x,1.426,z,w,2.858,d)
   box(trim,x,2.892,z,w+.239,.138,d+.239)
  }
 })
}
