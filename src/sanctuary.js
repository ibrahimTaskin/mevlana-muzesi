import {screenStudy} from './sebeke-model.js'
import {mounting} from './sebeke-montaj.js'
import * as T from 'three'
import {PI,tau,sin,cos,at,area,ring,box,block,cyl,tor,ball,rod,lathe,mat,add,light} from './geometry.js'
import {gridSurface,cord} from './decoration.js'
mat('skyStone',0xa3b2bb,.31,0,'marble_01',1.45)
mat('cloth',0x07332c,.94)
mat('steel',0x514942,.39,.77)
mat('frameSilver',0x8e887c,.302,.82)
mat('meshSilver',0x645e55,.39,.8)
mat('threshold',0x918c84,.36,.81)
mat('walnut',0x8b4a2a,.63,0,'dark_wood',1.08)
mat('amber',0xffdeaf,.21,.08,'',1,2.4)
function shroud(z,scale){
 // A continuous drape with a sloping crown and a broad dark valance.
 const length=3.847
 function point(u,t,side){
  const x=(u-.5)*length
  const a=t<.655?0:(t-.655)/.345*PI/2
  const shoulder=scale*(1.837-.819*u)
  const y=.944+shoulder*(Math.min(t/.655,1)*.698+.302*sin(a))
  const w=.773*cos(a)+.045*(1-t)
  const f=(sin(37*u+2*t)+sin(82*u-2*t)*.54+sin(113*u)*.22)*.014*(1-t)
  return [x,y+.011*sin(17*u+t)*(.9-t),z+side*(w+f),side<0?1-u:u,t]
 }
 for(const side of [-1,1]){
  gridSurface('velvet',84,46,(u,t)=>point(u,t,side))
  for(const v of [.041,.867])cord('gold',Array.from({length:42},(_,i)=>point(i/41,v,side).slice(0,3)),.0066,70)
  for(const e of [0,1])cord('gold',Array.from({length:35},(_,i)=>point(e,i/34,side).slice(0,3)),.009,41)
  gridSurface('velvet',24,28,(u,t)=>{
   const edge=point(side<0?0:1,t,1)
   return [edge[0]+side*.006*sin(u*PI),edge[1],z+(2*u-1)*(edge[2]-z),u,t]
  })
 }
}
function turban(x,y,z,s=1){
 at(x,y,z,-.197,()=>{
  cyl('felt',0,.349*s,0,.169*s,.869*s,.114*s,32)
  ball('felt',0,.779*s,0,.114*s,.052*s,.114*s,26)
  ball('cloth',0,.105*s,0,.319*s,.262*s,.317*s,32)
  for(let j=0;j<11;j++){
   const b=j/10,r=(.267+.042*sin(PI*b))*s
   const pts=Array.from({length:46},(_,i)=>{
    const a=i*tau/46
    return [r*sin(a),s*(-.048+.298*b+.144*sin(a+.51+j*.136)),r*cos(a)]
   })
   cord(j%3?'cloth':'turbanGreen',pts,.035*s,52,true)
  }
  gridSurface('cloth',15,22,(u,v)=>[-.255-.141*v+.014*sin(u*9+v*2),.122-.728*v,(u-.5)*.103-.16])
 })
}
function silverwork(){
 screenStudy();mounting()
 block(0,-3.584,6.986,.156)
 block(1.05,-3.966,.11,.608)
 block(-.94,-3.942,.664,.67)
 block(.196,-4.292,1.552,1.26)
 area('taht',()=>{
  box('marble',-2.238,.847,-2.656,1.428,.171,1.428)
  box('ivory',-2.238,.943,-2.656,1.285,.034,1.288)
 })
}
function candelabrum(x,z){
 at(x,.779,z,0,()=>{
  lathe('silver',0,0,0,[[.01,0],[.36,.026],[.34,.074],[.18,.168],[.14,.212],[.111,.34],[.16,.43],[.06,.64],[.058,1.13],[.086,1.22],[.028,1.26],[0,1.26]],40)
  for(const j of [0,1])at(0,.49+j*.28,0,j*PI/8,()=>{
   tor('brass',0,0,0,.148,.032)
   ring(8,0,()=>{
    const r=j?.5:.66
    cord('brass',[[0,0,.112],[0,-.07,.257],[.026,.018,.387],[0,.193,r],[0,.264,r]],.018,16)
    cord('brushed',[[0,.035,.163],[.013,.094,.279],[.057,.146,.308],[.05,.126,.341],[0,.029,.369]],.012,12)
    ball('gold',.05,.151,.301,.021,.025,.041,9)
    ball('patina',.061,.161,.322,.007)
    ball('gold',0,.019,.382,.032,.042,.028,10)
    for(const s of [-1,1]){
     cord('brass',[[0,.023,.352],[s*.049,.082,.381],[s*.048,.115,.408],[0,.129,.45]],.009,9)
     ball('gold',s*.053,.111,.414,.016,.032,.015,8)
    }
    cyl('gold',0,.267,r,.026,.081,.074,16);ball('amber',0,.346,r,.028,.062,.028,10)
   })
  })
  light(0,1.32,0,34,0xffe3b2,.442)
 })
}
export function doubleTomb(){
 area('ortakSanduka',()=>{
  box('skyStone',0,1.21,-.344,3.8,.9,3.1)
  box('blackStone',0,.87,-.344,3.899,.226,3.177)
  for(const z of [-1.944,1.256]){
   box('brushed',0,.92,z,3.899,.023,.035)
   for(let j=0;j<82;j++)cyl('gold',(j-40.5)*.047,.906+.008*sin(j*.47),z,.006,.117,.009,6)
  }
  shroud(-1.116,1.02);shroud(.42,.958)
  turban(-1.516,2.68,-1.124,1.1);turban(-1.522,2.589,.422,1.02)
 })
 silverwork()
 area('samdan',()=>{candelabrum(-2.629,-.586);candelabrum(2.548,-1.717)})
}
