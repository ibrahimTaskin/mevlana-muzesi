import * as T from 'three'
import {PI,tau,sin,cos,mat,at,area,box,wall,tor,lathe,ball,cyl,rod,block,light,add} from './geometry.js'
import {person,drape} from './matbah-figures.js'
export {person}
mat('mbKalay',0xb6a994,.397,.713,'grey_plaster',.96)
mat('mbOksit',0x533d2a,.454,.612,'grey_plaster',.59)
mat('mbBakir',0xc68a5d,.332,.79,'grey_plaster',.57)
mat('mbKazan',0x342a28,.419,.636,'grey_plaster',.79)
mat('mbKor',0xe74116,.858,0,'',1,1.457)
mat('mbKandil',0xffd5aa,.247,.15,'',1,1.116,.751)
mat('mbKasik',0x9f7655,.654)
mat('mbSofra',0xefede3,.92)
function arc(m,v,r,n=13){
 const g=new T.TubeGeometry(new T.CatmullRomCurve3(v.map(a=>new T.Vector3(...a))),n,r,6,false)
 add(g,m)
}
export function hang(x,y,z,length,r,watts){
 at(x,y-length,z,0,()=>{
  rod('mbOksit',[0,length,0],[0,1.42*r,0],.01)
  ball('brass',0,1.445*r,0,r*.137,r*.215,r*.137)
  for(let j=0;j<3;j++)at(0,0,0,j*tau/3,()=>rod('brass',[0,r*1.44,0],[0,.22*r,.97*r],.007,.005,6))
  lathe('mbKandil',0,0,0,[[.092,-1],[.452,-.651],[.779,-.471],[.94,-.201],[.971,.174],[.031,.317]].map(v=>v.map(i=>i*r)),24)
  tor('brass',0,.181*r,0,r,.016,false,28)
  tor('mbOksit',0,.297*r,0,.776*r,.012,false,24)
  ball('brass',0,-.941*r,0,.18*r,.203*r,.18*r,10)
  light(0,-1.446*r,0,watts,0xffd4a4,Math.max(.138,.742*r))
 })
}
export function teapot(x,y,z,k=1){
 at(x,y,z,0,()=>{
  lathe('mbBakir',0,0,0,[[0,0],[.126,0],[.131,.018],[.083,.03],[.149,.123],[.139,.196],[.069,.302],[.056,.439],[.071,.449],[.084,.473],[.056,.508],[0,.535]].map(v=>v.map(q=>k*q)),24)
  for(const [r,y] of [[.129,.013],[.145,.1841],[.07,.307],[.077,.45]])tor('mbKalay',0,y*k,0,r*k,.009*k,false,20)
  arc('mbBakir',[[.107,.183,0],[.207,.253,0],[.229,.39,0],[.296,.493,0]].map(a=>a.map(v=>k*v)),.022*k)
  arc('mbOksit',[[-.115,.17,0],[-.229,.303,0],[-.183,.427,0],[-.05,.406,0]].map(a=>a.map(v=>k*v)),.016*k)
  ball('brass',0,.548*k,0,.021*k,.036*k,.021*k,9)
 })
}
export function lowTable(x,y,z,r){
 at(x,y,z,0,()=>{
  cyl('mbPervaz',0,.148,0,.193,.286,.234,24)
  for(let i=0;i<4;i++)at(0,0,0,i*PI/2,()=>box('mbPervaz',0,.041,.186,.099,.077,.286))
  cyl('mbBasamak',0,.308,0,r,.057,r,56)
  tor('mbPervaz',0,.311,0,r,.02,false,52)
  teapot(-.059,.337,0,r*.972)
  for(let j=0;j<4;j++){
   const t=PI*j/2+.23
   cyl('mbYontu',r*.669*sin(t),.394,r*.669*cos(t),.043,.114,.058,14)
   cyl('mbOksit',r*.669*sin(t),.452,r*.669*cos(t),.051,.006,.05,14)
  }
 })
 block(x,z,1.75*r,1.75*r)
}
function pot(m,x,y,z,r,h,lid=true){
 at(x,y,z,0,()=>{
  const p=[[0,0],[.733,0],[.91,.145],[1,.439],[1,.752],[.916,.94],[.967,1],[.879,.988],[.911,.484],[.686,.092],[0,.092]]
  lathe(m,0,0,0,p.map(([a,b])=>[a*r,b*h]),26)
  tor('mbKalay',0,h,0,.951*r,.026*r,false,24)
  if(lid){
   lathe('mbOksit',0,h,0,[[.94,0],[.69,.092],[.478,.229],[.407,.391],[0,.419]].map(v=>v.map(t=>r*t)),24)
   ball('mbBakir',0,h+.433*r,0,.099*r,.139*r,.099*r,9)
  }
  for(const side of [-1,1])arc('mbKazan',[[.88,.712],[1.127,.766],[1.21,.968],[.91,.938]].map(([a,b])=>[a*r*side,b*h,0]),.038*r,8)
 })
}
function hearth(z,k){
 at(-4.773,0,z,PI/2,()=>{
  box('mbDuman',0,1.99,-.654,1.476,3.618,.177)
  wall('mbAndezit',0,.333,.029,1.593,.459,1.851)
  box('mbKazan',0,.57,.034,1.44,.058,1.491)
  for(let j=0;j<13;j++){
   const pts=[]
   for(const s of [0,1]){
    const t=PI*(j+s)/13
    pts.push(new T.Vector2(.656*cos(t),.656*sin(t)))
   }
   for(const s of [1,0]){
    const t=PI*(j+s)/13
    pts.push(new T.Vector2(.837*cos(t),.837*sin(t)))
   }
   add(new T.ExtrudeGeometry(new T.Shape(pts),{depth:1.411,bevelEnabled:false}),j%2?'mbYontu':'mbAndezit',0,1.871,-.717)
  }
  for(const sign of [-1,1]){
   for(let i=0;i<6;i++)box(i%2?'mbYontu':'mbAndezit',sign*.704,.669+i*.22,.016,.103,.216,1.462)
   box('mbYontu',sign*.708,1.834,.01,.155,.123,1.591)
   box('mbAndezit',sign*.694,.646,.916,.316,.216,.376)
   rod('mbKazan',[sign*.316,.638,.343],[sign*.316,.83,.343],.024)
   rod('mbKazan',[sign*.316,.638,-.229],[sign*.316,.83,-.229],.024)
   rod('mbKazan',[sign*.316,.812,-.256],[sign*.316,.812,.411],.026)
  }
  const shape=[[-.751,0],[-.752,.866],[.752,.866],[.751,0]]
  for(let i=0;i<=26;i++)shape.push([.835*cos(PI*i/26),.833*sin(PI*i/26)])
  add(new T.ExtrudeGeometry(new T.Shape(shape.map(v=>new T.Vector2(...v))),{depth:1.379,bevelEnabled:false}),'mbAndezit',0,1.871,-.713)
  box('mbAndezit',0,4.771,-.01,1.487,4.135,1.246)
  for(let j=0;j<4;j++)box('mbYontu',0,2.692+j*.079,.026,1.588-j*.035,.081,1.424-j*.052)
  cyl('stone',0,8.424,0,.512,4.363,.441,8,PI/8)
  for(const y of [10.342,10.533])cyl('mbYontu',0,y,0,.481,.097,.485,8,PI/8)
  cyl('mbGolge',0,10.684,0,.42,.253,.416,8,PI/8)
  for(let j=0;j<8;j++)box('stone',.416*sin(j*PI/4),10.701,.416*cos(j*PI/4),.082,.251,.08,0,j*PI/4)
  cyl('lead',0,10.959,0,.548,.299,.069,8,PI/8)
  for(let i=0;i<6;i++){
   rod('mbKazan',[-.429,.622,.164*i-.357],[.46,.623,.148*i-.409],.057,.047,7)
   for(let j=0;j<3;j++)ball('mbKor',.362*sin(j*23+i),.671,-.367+i*.149,.074,.023,.042,6)
  }
  pot('mbKazan',0,.832,.182,k?.499:.527,.452+k*.069,!k)
  light(0,1.56,-.16,19,0xff3611,.368,'ember')
  light(0,.73,.166,9,0xff6631,.158,'ember')
 })
}
function wash(){
 wall('mbYontu',-4.972,.382,1.019,1.077,.56,1.855)
 box('mbDamar',-4.969,.674,1.019,1.114,.088,1.902)
 for(const s of [-1,1]){
  box('mbDamar',-4.968,.793,1.019+s*.892,1.11,.233,.119)
  box('mbYontu',-4.971+s*.502,.785,1.019,.117,.213,1.791)
 }
 cyl('iron',-4.976,.719,.619,.048,.008,.048,16)
 rod('mbOksit',[-5.427,1.12,.56],[-5.111,1.12,.56],.027)
 rod('mbOksit',[-5.114,1.12,.56],[-5.114,.985,.56],.026)
 at(-5.195,1.482,1.143,PI/2,()=>{
  add(new T.CylinderGeometry(.435,.421,.026,40),'mbKalay',0,0,0,1,1,1,1.294)
  add(new T.TorusGeometry(.423,.019,6,40),'mbOksit',0,0,.013,1,1,1,-.277)
 })
 for(const s of [-1,1])teapot(-5.041,.903,1.017+s*.882,.572)
 pot('mbOksit',-4.05,.102,1.275,.291,.397,false)
 block(-4.05,1.275,.542,.596)
 light(-4.772,3.857,1.019,78,0xfff3dc,.562)
}
export function displayKitchen(){
 for(const [z,k] of [[-2.484,0],[-.977,1]])hearth(z,k)
 block(-4.76,-1.71,1.833,3.176)
 wash()
 // Display shelves on the south side of the kitchen, below the raised floor.
 for(let j=0;j<2;j++){
  const y=.268+j*.374
  box('mbPervaz',-2.899,y,2.319,2.534,.047,.433)
  for(let k=0;k<5;k++){
   const x=-3.874+k*.483
   if((k+j)%2)teapot(x,y+.024,2.32,.575)
   else pot('mbOksit',x,y+.024,2.33,.159,.152+j*.03)
  }
 }
 for(const x of [-4.062,-2.921,-1.78])wall('mbPervaz',x,.372,2.33,.072,.537,.362)
 block(-2.9,2.32,2.541,.427)
 for(let i=0;i<2;i++){
  box('mbBasamak',-1.494,.276+i*.438,-3.027,2.814,.057,.509)
  for(let j=0;j<6;j++){
   const x=-2.639+j*.461
   pot((i+j)%2?'mbOksit':'mbBakir',x,.305+i*.438,-3.044,.174,.179+.072*((j+i)%2),i===1)
  }
 }
 for(const x of [-2.817,-1.473,-.19])box('mbPervaz',x,.469,-3.034,.048,.736,.467)
 block(-1.507,-3.027,2.844,.501)
 rod('iron',[-3.09,2.488,-3.087],[.154,2.488,-3.087],.019)
 for(let i=0;i<6;i++){
  const x=-2.787+.536*i,y=1.804+.128*(i%2)
  rod('mbOksit',[x,2.48,-3.088],[x,y,-3.089],.016)
  add(new T.CylinderGeometry(.209,.171,.067,22),i%3?'mbBakir':'mbOksit',x,y,-3.094,1,1,1,PI/2)
  tor('mbKalay',x,y,-3.058,.205,.009,true,22)
 }
 for(const [x,z] of [[-3.661,-2.705],[-3.612,-.256],[-2.69,1.417]]){
  pot('mbOksit',x,.104,z,.263,.291)
  block(x,z,.513,.526)
 }
 for(const [x,z] of [[-2.11,1.672],[-3.469,1.179]])teapot(x,.102,z,.87)
 person(-3.248,.104,-.317,-2.206,'cook',true)
 rod('mbBasamak',[-3.522,1.613,-.525],[-4.588,1.257,-.922],.018,.026,9)
 ball('mbKasik',-4.599,1.264,-.932,.061,.034,.056,9)
 block(-3.248,-.317,.545,.58)
 hang(.049,8.806,-.46,4.632,.351,239)
 light(-2.536,3.027,-.753,141,0xffe4be,.855)
 light(2.318,3.398,-.161,118,0xffe9d2,1.01)
}
