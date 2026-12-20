import * as T from 'three'
import {PI,tau,cos,sin,at,box,add,cyl,tor,ball,lathe,rod,block,light} from './geometry.js'
import {person,drape} from './matbah-figures.js'
import {lowTable,hang} from './matbah-objects.js'
const L=.888
function somat(x,z){
 at(x,L,z,0,()=>{
  const r=1.079
  cyl('mbPervaz',0,.151,0,.414,.294,.323,32)
  cyl('mbBasamak',0,.295,0,r,.046,r,64)
  // A single round cloth, with a flat centre and gathered edge.
  drape('mbOrtu',[[.055,1.141,1.141,0,.021,.017],[.215,1.096,1.096,0,.013,.005],[.322,1.088,1.088,0,.004],[.325,1.057,1.057,0,.001]],37,148)
  add(new T.CircleGeometry(1.072,96),'mbOrtu',0,.326,0,1,1,1,-PI/2)
  for(let j=0;j<6;j++){
   const t=(j/6+.033)*tau
   at(0,.327,0,t,()=>{
    ball('mbKasik',0,.017,.931,.034,.008,.052,10)
    rod('mbKasik',[0,.012,.896],[.012,.018,.692],.009,.012,8)
    cyl('mbSofra',.286,.024,.789,.043,.048,.056,16)
    cyl('mbKalay',.286,.051,.789,.042,.005,.041,16)
   })
  }
  for(let j=0;j<4;j++){
   box('mbBasamak',0,.347+.039*j,0,.381,.036,.207,0,.073*cos(3.1*j))
   box('mbSari',0,.355+.039*j,0,.385,.011,.209,0,.073*cos(3.1*j))
  }
  block(0,0,2.16,2.16)
  for(const [i,t] of [0,1.221,2.397,4.058,5.11].entries()){
   const a=t+.269,x=1.429*sin(a),z=1.429*cos(a)
   person(x,0,z,a+PI,'sit',i===0||i===4)
   block(x,z,.688,.654)
  }
 })
}
function brazier(x,z){
 at(x,L,z,0,()=>{
  lathe('mbKalay',0,0,0,[[0,0],[.576,0],[.628,.061],[.613,.114],[.594,.114],[.561,.049],[.248,.046],[.246,.192]],44)
  lathe('mbOksit',0,0,0,[[.287,.067],[.315,.127],[.266,.309],[.39,.357],[.401,.421],[.415,.443],[.375,.487],[.232,.588],[.192,.641],[0,.681]],40)
  for(const [y,r] of [[.425,.397],[.617,.2],[.102,.611],[.356,.381]])tor('mbBakir',0,y,0,r,.014,false,36)
  for(let i=0;i<18;i++)at(0,0,0,tau*i/18,()=>{
   ball('mbGolge',0,.471,.384,.022,.017,.009,6)
   rod('mbKalay',[0,.483,.374],[0,.586,.238],.006,.007,6)
  })
  tor('brass',0,.738,0,.072,.014,true,18)
  block(0,0,1.122,1.122)
 })
}
function stool(x,z){
 at(x,L,z,0,()=>{
  for(let i=0;i<8;i++)at(0,0,0,PI*i/4,()=>{
   box('mbPervaz',0,.374,.308,.26,.206,.025)
   box('mbBasamak',.106,.17,.294,.046,.349,.055)
   for(let k=-1;k<=1;k++)box('mbOrtu',.077*k,.376,.324,.05,.051,.004,PI/4)
   rod('mbBasamak',[0,.28,.303],[.097,.192,.303],.019)
   rod('mbBasamak',[0,.28,.303],[-.097,.192,.303],.019)
  })
  cyl('mbBasamak',0,.485,0,.357,.039,.357,8,PI/8)
  tor('mbSofra',0,.501,0,.275,.008,false,8)
  cyl('mbGolge',0,.508,0,.069,.005,.068)
  block(0,0,.639,.639)
 })
}
export function training(){
 box('mbKilim',0,.87,5.979,10.389,.036,4.039)
 // Plank strip between the visitors and the edge of the carpet.
 cyl('mbMetal',-2.16,.858,3.793,.023,.019,.021,16)
 tor('mbKalay',-2.16,.858,3.793,.026,.004,false,16)
 person(-3.458,L,4.642,2.846,'sema')
 block(-3.458,4.642,1.102,1.117)
 somat(2.689,6.041)
 lowTable(-3.447,L,6.748,.546)
 for(const side of [-1,1]){
  const x=-3.447+side*.972
  person(x,L,6.92,-side*1.723,'sit',side===1)
  block(x,6.92,.618,.645)
 }
 for(let j=0;j<16;j++){
  const x=(j-7.5)*.668
  box('mbYastik',x,1.001,8.174,.661,.27,.427,0,0,-.15)
  box('mbYastik',x,.93,7.834,.66,.08,.297)
 }
 block(0,8.074,10.778,.63)
 stool(-2.141,4.771)
 brazier(-.707,5.698)
 at(.306,L,6.765,0,()=>{
  cyl('mbKalay',0,.023,0,.241,.041,.232,32)
  lathe('mbBakir',0,0,0,[[.141,.04],[.073,.151],[.041,.296],[.024,.831],[.084,.899],[.052,.944],[.038,1.19],[0,1.244]],24)
  for(let j=0;j<5;j++)at(0,0,0,j*tau/5,()=>{
   rod('mbKalay',[0,.824,0],[0,.946,.203],.014)
   cyl('brass',0,.99,.203,.053,.108,.083,14)
   ball('mbKandil',0,1.084,.203,.057,.08,.057,8)
  })
  block(0,0,.391,.391)
 })
 for(const s of [-1,1]){
  hang(s*2.736,7.751,5.53,3.471,.25,111)
  for(const v of [4.25,6.927])hang(s*4.316,7.19,v,3.422,.213,49)
 }
 hang(0,7.671,5.474,3.897,.207,58)
 light(.35,3.406,5.436,106,0xffefd5,.82)
}
