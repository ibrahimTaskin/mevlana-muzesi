// Sofa. Dergâh general view and ceiling photographs, Bakırcı 2007, figs. 12–13.
// Dark blue scenic panels and a long green cartouche are interpretations.
import * as T from 'three'
import {PI,tau,cos,sin,area,at,box,block,wall,rod,mat,light,arch,lathe,cyl,ball,tor,add,ring} from './geometry.js'
import {cord,gridSurface} from './decoration.js'
import {frame,run,hip,archTop,gauze,flue} from './celebi-yapi.js'
import {home,sf} from './celebi-layout.js'
const {halfX:X,halfZ:Z,partition:P,divide:C,front:F,height:H}=sf
const radius=.431,ceiling=4.277,base=ceiling-radius
const halfW=P-.117,halfL=(F+Z-.32)/2,mid=(F-Z+.074)/2
for(const name of ['ceUfuk0','ceUfuk1','ceUfuk2','ceUfuk3','ceSarma'])
 mat(name,name==='ceSarma'?0xa79984:0xe0e1df,.892,0,'@'+name)
mat('ceWeave',0xffeed9,.948,0,'white_plaster_02',1.343)
mat('ceGreen',0x365342,.69)
mat('ceGray',0xd3d0c5,.89,0,'white_plaster_02',3.71)
mat('ceAzure',0x23518c,.271,.099)
mat('ceKanepe',0x725849,.93,0,'white_plaster_02',.824)
mat('ceYun',0xdac19e,.887,0,'white_plaster_02',.892)

function wallLight(x){
 at(x,3.104,0,0,()=>{
  ball('ceBakir',0,.004,.035,.072,.103,.027)
  for(const s of [-1,1]){
   cord('cePirinc',[[0,.022,.045],[s*.066,-.049,.143],[s*.164,-.057,.191],[s*.198,.045,.193]],.012,12)
   cyl('ceBakir',s*.193,.063,.193,.046,.054,.061,12)
   ball('ceLamba',s*.193,.183,.193,.048,.106,.049)
  }
  light(0,.199,.325,12.8,0xffe3ad,.32)
 })
}
function chandelier(){
 const bronze='ceBakir',brass='cePirinc'
 rod(bronze,[0,3.52,0],[0,ceiling,0],.018,.024,16)
 lathe(brass,0,0,0,[[.016,2.826],[.065,2.919],[.089,2.961],[.169,3.03],[.213,3.16],[.102,3.29],[.049,3.435],[.161,3.503],[.123,3.55],[.031,3.584],[.019,3.74],[.047,3.803],[.03,3.86],[.086,3.97],[.054,4.07],[.055,4.176],[.206,4.251],[.186,4.276]],32)
 for(const [y,r] of [[2.951,.101],[3.034,.175],[3.159,.225],[3.49,.166],[3.591,.096],[4.222,.201]])tor(bronze,0,y,0,r,.014)
 for(const [n,r,b] of [[10,.538,3.14],[6,.329,3.52]]){
  ring(n,0,()=>{
   cord(brass,[[0,b,.121],[0,b+.129,.219],[0,b-.047,r*.851],[0,b+.037,r]],.019)
   cord(bronze,[[0,b-.059,.153],[0,b-.137,r*.578],[0,b-.033,r*.89],[0,b+.028,r]],.009)
   lathe(brass,0,b,r,[[.013,-.053],[.031,.036],[.074,.059],[.081,.081],[.035,.091],[.032,.169]],16)
   cyl('ceWeave',0,b+.184,r,.021,.132)
   ball('ceLamba',0,b+.298,r,.045,.099,.044)
   ball('myCam',0,b-.139,r*.897,.038,.086,.038,8)
   for(let i=0;i<7;i++){
    const a=(i+1)*tau/(8*n)
    ball('myCam',sin(a)*r,b+.073-sin(a*n/2)*.151,cos(a)*r,.021,.028,.021,7)
   }
  },n===6?.21:0)
 }
 light(0,2.971,0,139,0xffedce,.97)
 light(0,3.739,0,113,0xfff8ec,.791)
}
function cove(length,id){
 for(const [y,d,h,m] of [[3.765,.063,.086,'ceGray'],[3.808,.037,.035,'ceGreen'],[3.829,.032,.019,'ceAltin']]){
  box(m,0,y,d*.5,length,h,d)
 }
 const sketch=id%2===1?2.375:1.77
 const v=t=>radius*(1-cos(t*PI/2))
 const band=(r,t)=>[(r-.5)*(length-2*v(t)),base+radius*sin(t*PI/2),v(t)]
 gridSurface('ceGray',1,22,band)
 gridSurface('ceUfuk'+id,18,32,(u,t)=>[(u-.5)*sketch,base+(radius-.011)*sin(t*PI/2),v(t)+.011*cos(t*PI/2),u,t])
 for(const s of [-1,1]){
  for(const x of [sketch/2+.029,(length-2*radius)/2-.08]){
   for(let j=0;j<18;j++){
    const p=k=>[x*s,base+(radius-.021)*sin(k*PI/36),radius-(radius-.021)*cos(k*PI/36)]
    rod('ceWeave',p(j),p(j+1),.029,.029,6)
   }
  }
  const width=(length-sketch)/2-radius-.149
  for(let j=0,n=Math.floor(width/.101);j<n;j++){
   const x=s*(sketch/2+.065+(j+.5)*width/n)
   ball('ceSilme',x,base+.163,.053,.032,.045,.012,7)
  }
 }
 box('ceBoya',0,ceiling-.036,radius+.037,length-2*radius+.062,.08,.134)
 box('ceGreen',0,ceiling-.047,radius+.138,length-2*radius-.141,.049,.038)
}
function ceilingArt(){
 at(0,0,mid,0,()=>{
  for(let i=0;i<4;i++){
   at(0,0,0,i*PI/2,()=>at(0,0,i%2?-halfW:-halfL,0,()=>cove(i%2?halfL*2:halfW*2,i)))
  }
  const w=halfW-radius,l=halfL-radius
  box('ceWeave',0,ceiling+.069,0,2*w+.086,.138,2*l+.086)
  // Use a scalloped painted border for the long floral field.
  const tip=(t,d=0)=>{
   const a=t*tau/192,r=1+.062*cos(a*10)-.024*cos(a*18)+d
   return [cos(a)*.707*r,sin(a)*1.77*r]
  }
  const edge=new T.Shape()
  edge.moveTo(...tip(0))
  for(let j=1;j<192;j++)edge.lineTo(...tip(j))
  edge.closePath()
  const painting=new T.ShapeGeometry(edge)
  const {position:pts,uv}=painting.attributes
  for(let j=0;j<pts.count;j++)uv.setXY(j,pts.getX(j)/1.519+.5,pts.getY(j)/3.501+.5)
  add(painting,'ceSarma',0,ceiling-.007,0,1,1,1,PI/2)
  for(const [m,d,r] of [['ceGreen',.007,.011],['ceAltin',.034,.006]]){
   const atEdge=t=>{const [x,z]=tip(t,d);return [x,ceiling-.008,z]}
   for(let i=0;i<192;i++)rod(m,atEdge(i),atEdge(i+1),r,r,5)
  }
  for(const s of [-1,1]){
   for(const [q,m,r] of [[0,'ceGreen',.056],[.046,'ceAltin',.016],[.098,'ceGray',.061]]){
    box(m,0,ceiling-.009,s*(l-q),2*(w-q),.034,r)
    box(m,s*(w-q),ceiling-.009,0,r,.034,2*(l-q))
   }
  }
  for(const s of [-1,1])for(const t of [-1,1]){
   at(s*(w-.635),ceiling-.024,t*(l-.695),s*t*.813,()=>{
    add(new T.CircleGeometry(.457,48),'ceSarma',0,0,0,1.038,1.226,1,PI/2)
    for(const n of [0,1])add(new T.TorusGeometry(.459+n*.039,.013,6,42),n?'ceGreen':'ceAltin',0,-.013,0,1.038,1.226,1,PI/2)
    for(let j=-5;j<6;j++){
     const a=tau/12*j
     ball('ceGreen',.592*cos(a),-.008,.663*sin(a),.029,.01,.028,6)
    }
   })
  }
  chandelier()
 })
}

function porch(){
 // Three rounded arcade bays, two free posts. Width follows the inner hall.
 const span=(2*P-.232)/3,y=2.746,z=Z
 for(const i of [-1.5,-.5,.5,1.5]){
  const x=i*span,r=.079
  if(Math.abs(i)===1.5)wall('ceHarc',x,y/2,z,.22,y,.395)
  else{
   lathe('ceDograma',x,.088,z,[[.13,0],[.13,.171],[.118,.19],[.086,.24],[r,.34],[r*.88,2.297],[.102,2.327],[.087,2.449],[.135,2.543]],20)
   box('ceTas',x,.145,z,.316,.133,.318)
   lathe('ceBakir',x,.201,z,[[.149,0],[.149,.068],[.129,.083],[.098,.781],[.123,.812],[.123,.874],[.085,.903]],16)
   for(let j=0;j<12;j++){
    const a=tau*j/12
    rod('ceDograma',[x+.128*cos(a),.298,z+.128*sin(a)],[x+.097*cos(a),.958,z+.097*sin(a)],.008,.008,6)
   }
   for(let j=0;j<3;j++)box('ceAhsap',x,2.579+.064*j,z,.213+j*.106,.076,.269+j*.054)
   block(x,z,.242,.239)
   for(const k of [.377,2.416])tor('cePirinc',x,k,z,r+.011,.011)
  }
 }
 for(let i=-1;i<=1;i++)at(i*span,0,z,0,()=>{
  archTop('ceHarc',span,y,H,.821,.39)
  const p=k=>[-span*.5*cos(PI*k/36),y+.821*sin(PI*k/36),.214]
  for(let k=0;k<36;k++)rod('ceSilme',p(k),p(k+1),.032,.032,7)
 })
 box('ceDuvar',0,3.994,(Z+F)/2,2*P,.268,Z-F)
 box('ceAhsap',0,3.827,(Z+F)/2,4.929,.104,2.267)
 for(let i=-12;i<=12;i++)box('ceDograma',.194*i,3.767,(Z+F)/2,.027,.029,2.204)
 box('ceTas',0,.026,(F+Z)/2,5.302,.121,Z-F+.524)
 box('ceTas',0,.016,Z+.381,5.28,.077,.241)
 at(0,0,F,0,()=>{
  run(P*2,H,.232,[[0,3.799,0,3.446,'gap']],'ceHarc',true)
  run(1.825,2.692,.196,[[0,1.618,0,2.612,'double']],'ceAhsap')
  for(const s of [-1,1]){
   const x=s*1.405
   box('ceDograma',x,.27,0,.98,.54,.116)
   frame('ceAhsap',x,.316,.069,.796,.294,.037,.046)
   box('pane',x,1.566,0,.971,2.094,.019)
   frame('ceAhsap',x,1.566,0,.987,2.137,.076,.149)
   box('ceDograma',x,1.676,0,.915,.071,.138)
   box('ceAhsap',x,1.574,0,.028,2.016,.067)
   block(x,0,.985,.157)
  }
  for(const i of [-1,0,1]){
   const w=i?.987:1.825
   box('pane',1.405*i,3.038,0,w,.794,.018)
   frame('ceAhsap',1.405*i,3.038,0,w,.813,.085,.193)
   box('ceDograma',1.405*i,3.038,0,.046,.767,.126)
  }
  for(const y of [2.652,3.431])box('ceAhsap',0,y,.023,3.899,.113,.204)
 })
 for(let i=-1;i<=1;i++)box('ceAhsap',0,2.793+i*.05,F+.149,2.053+.07*i,.061,.113+.032*i)
 cyl('cePirinc',0,3.706,4.637,.115,.138,.138,12)
 ball('ceLamba',0,3.576,4.637,.092,.132,.092)
 light(0,3.304,4.637,79,0xfff1e4,.673)
}
function sitting(w){
 wall('ceAhsap',0,.213,.441,w,.227,.832)
 box('kilim',0,.382,.436,w,.109,.819)
 for(let i=0,n=Math.ceil(w/.82);i<n;i++){
  const x=w*((i+.5)/n-.5)
  box('ceKanepe',x,.597,.154,w/n-.023,.416,.169,0,0,-.125)
  box('kilim',x,.603,.244,w/n-.066,.39,.028,0,0,-.125)
 }
 gridSurface('ceWeave',Math.ceil(w*39),8,(u,v)=>[(u-.5)*w,.821-.142*v-.031*(1+sin(30*PI*w*u))*v+.002*sin(u*70),.128+.167*sin(.582*PI*v)+.013*cos(21*w*u)])
}
function fireplace(){
 const stone='ceTas'
 for(const s of [-1,1]){
  box(stone,.637*s,.761,.272,.237,1.348,.541)
  box(stone,.637*s,1.316,.305,.313,.179,.606)
 }
 wall(stone,0,.179,.374,1.728,.194,.718)
 box('ceBakir',0,.697,.042,1.078,.86,.047)
 box(stone,0,1.264,.269,1.497,.28,.538)
 box(stone,0,1.447,.314,1.691,.092,.643)
 box(stone,0,1.514,.351,1.735,.046,.716)
 wall('ceDuvar',0,2.918,.183,1.536,2.767,.35)
 lathe('ceAzure',.435,1.541,.486,[[.102,0],[.106,.027],[.069,.063],[.091,.104],[.112,.174],[.085,.259],[.051,.27],[.049,.36],[.081,.36]],28)
 for(let j=0;j<3;j++)tor('cePirinc',.435,1.606+.092*j,.486,j===1?.107:.086,.007,false,22)
 ball('myCam',.435,2.025,.486,.051,.143,.051)
 for(let i=0;i<3;i++){
  box(i===1?'ceAzure':'ceKanepe',-.312+i*.092,1.718,.493,.079,.356,.217,i===2?-.157:0)
 }
}
function sideRooms(s){
 const dx=s*((X+P)/2)
 const w=X-P
 at(s*P,0,(F-Z)/2,s*PI/2,()=>{
  const holes=[-3.403,.681].map(z=>[-s*(z-(F-Z)/2),1.248,0,2.381])
  run(Z+F,H,.234,holes)
 })
 at(s*P,0,(Z+F)/2,s*PI/2,()=>run(Z-F,H,.228,[]))
 at(dx,0,C,0,()=>run(w,H,.196,[]))
 const step=[dx-1.124,dx+1.124]
 at(dx,0,Z,0,()=>run(w,H,.402,step.map(x=>[x-dx,1.126,.922,2.193]),'ceHarc',true))
 at(dx,0,Z-.212,0,()=>{for(const x of [-1.124,1.124])at(x,0,0,PI,()=>gauze(0,1.16,2.331,.842))})
 box('ceBakir',dx,3.264,Z+.236,w,.047,.056)
 at(s*X,0,0,s*PI/2,()=>{
  const win=(s>0?[-3.877,4.59]:[-4.658,4.658]).map(z=>[-s*z,1.107,.922,2.193])
  run(Z*2-.397,H,.407,win,'ceHarc',true)
  box('ceBakir',0,3.264,.237,Z*2+.46,.047,.056)
 })
 for(const z of [-3.406,.72]){
  at(s*(P-.132),0,z,-s*PI/2,()=>wallLight(0))
 }
 for(const t of [1,-1]){
  const z=t>0?(Z+C)/2:(-Z+C)/2
  at(dx,0,z,0,()=>{
   const depth=Z-.303-C*t
   box('ceWeave',0,H-.288,0,w,.134,depth+.324)
   box('myHali',0,.105,0,3.406,.035,depth-.569)
   for(const u of [-1,1]){
    box('ceAhsap',u*(w/2-.201),H-.415,0,.175,.145,depth+.086)
    box('ceAhsap',0,H-.416,u*(depth/2-.079),w-.29,.141,.138)
   }
   lathe('cePirinc',0,3.612,0,[[.094,0],[.191,.121],[.157,.251],[.044,.312],[.024,.355],[.02,.658],[.136,.722]],24)
   ball('ceLamba',0,3.614,0,.156,.132,.156)
   tor('ceBakir',0,3.638,0,.151,.014)
   light(0,3.316,.004,156,0xfff0df,1.04)
   if(t<0)at(0,0,depth*.5,PI,()=>sitting(4.446))
   else at(0,0,-depth*.5,0,()=>sitting(4.446))
   if(s===-1&&t===1){
    at(2.337,0,1.07,-PI/2,()=>fireplace())
    at(.16,0,0,.36,()=>{
     wall('ceDograma',0,.181,0,.501,.126,.452)
     cyl('ceDograma',0,.39,0,.067,.445,.043,16)
     for(const side of [-1,1]){
      box('ceAhsap',.136*side,.651,0,.304,.053,.411,side*.441)
      frame('ceAltin',.123*side,.641,.216,.224,.073,.013,.021)
     }
    })
   }
   if(t<0||s>0){
    const q=t<0?1:-1
    at(s*1.043,.001,-q*.366,.21,()=>{
     cyl('ceAhsap',0,.464,0,.564,.068,.556,42)
     tor('ceDograma',0,.489,0,.558,.024)
     block(0,0,1.057,1.057)
     ring(4,.381,()=>cyl('ceDograma',0,.272,0,.034,.334,.056,12))
     tor('cePirinc',0,.513,0,.312,.019)
     cyl('ceBakir',0,.516,0,.316,.019,.316,24)
     ring(3,.166,()=>lathe('ceWeave',0,.528,0,[[.034,0],[.058,.075],[.054,.081],[.043,.032],[.001,.032]],16))
    })
   }
  })
 }
}

export function residence(){
 area('celebi',()=>at(home[0],0,home[1],home[2],()=>{
  box('ceTahta',0,.028,0,2*X,.122,2*Z)
  box('ceWeave',0,H-.084,0,X*2,.143,Z*2)
  // The far end of the inner hall has a curtained pair with a small picture between.
  const rear=[-5.312,-1.414,1.414,5.312].map(x=>[x,1.245,.882,2.215])
  at(0,0,-Z,PI,()=>run(X*2+.406,H,.403,rear,'ceHarc',true))
  box('ceBakir',0,3.264,-Z-.234,X*2+.46,.047,.051)
  at(0,0,-Z+.212,0,()=>{
   for(const s of [-1,1])gauze(s*1.414,1.399,2.55,.641)
   box('ceDograma',0,2.486,.052,.936,.642,.056)
   frame('ceAltin',0,2.486,.086,.864,.568,.023,.028)
   add(new T.PlaneGeometry(.797,.509),'ceUfuk1',0,2.486,.103)
  })
  for(const s of [-1,1])sideRooms(s)
  box('myHali',0,.108,mid,3.554,.037,7.186)
  porch()
  ceilingArt()
  hip(X+.195,Z+.197,H,.228,.487)
  for(const s of [-1,1])flue(s*5.444,-.324,6.443,.512,.493,false,4.913)
 }))
}
