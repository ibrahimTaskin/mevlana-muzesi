// Portal silhouette from Kar, fig. 4.10. The thresholds are reconstructed,
// including an inferred north passage.
import * as T from 'three'
import {add,PI,tau,sin,cos,box,wall,rod,ball,tor,mat,area,at,light,arch,cyl} from './geometry.js'
import {roof,porch} from './hucre.js'
import {westGate,northGate,pitch} from './hucre-plan.js'
mat('hcDam',0x8b4a31,.81,0,'dark_wood',1.62)
mat('hcTas',0xfff6ed,.76,0,'sandstone_blocks_05',3.85)
mat('tgAdli',0xffffff,.53,.3,'@tg-adli')
mat('tgMurad',0xffffff,.61,.22,'@tg-murad')
mat('hcLevha',0x103f32,.69,.22)
mat('hcAltin',0xd6ae61,.4,.68)
const spring=3.534
function pendant(){
 rod('iron',[0,5.863,0],[0,3.306,0],.013)
 for(const [y,r] of [[3.303,.057],[3.229,.159],[2.927,.181],[2.858,.064]]){
  cyl('brass',0,y,0,r,.048,r*.88,8)
 }
 cyl('milk',0,3.074,0,.168,.284,.152,8)
 for(let i=0;i<8;i++)rod('iron',[sin(i*PI/4)*.17,2.93,cos(i*PI/4)*.17],[sin(i*PI/4)*.154,3.241,cos(i*PI/4)*.154],.011)
 light(0,2.711,0,49,0xffd8a6,.83)
}
function flatFrame(m,x,y,z,w,h,t,d){
 for(const s of [-1,1]){
  box(m,x+s*(w-t)/2,y,z,t,h,d)
  box(m,x,y+s*(h-t)/2,z,w,t,d)
 }
}
function leaf(s){
 // Angle 0 is the outward normal. Both door leaves are held open into the passage.
 at(s*1.108,0,-1.565,s*PI/2,()=>{
  wall('hcDam',0,1.373,0,1.121,2.636,.11)
  for(const side of [-1,1]){
   flatFrame('wood',0,1.364,side*.061,1.081,2.562,.056,.027)
   for(const [y,h] of [[.615,.901],[1.322,.372],[2.019,.891]]){
    flatFrame('kiraz',0,y,side*.079,.931,h,.056,.046)
    for(const u of [-1,1]){
     box('hcDam',u*.207,y,side*.072,.392,h-.112,.029)
     flatFrame('wood',u*.207,y,side*.092,.371,h-.139,.031,.024)
    }
   }
  }
  for(const j of [.288,1.092,1.558,2.49]){
   box('iron',s*.348,j,-.111,.278,.05,.025)
   for(let k=0;k<3;k++)ball('brass',s*(.25+.085*k),j,-.13,.013)
  }
  ball('brass',-s*.38,1.37,-.114,.044)
  tor('brass',-s*.38,1.307,-.149,.072,.011,true)
 })
}
function plaque(){
 // Ottoman Turkish typesetting below a separate Mahmud II cipher.
 box('hcLevha',0,3.931,-2.805,1.904,.476,.049)
 flatFrame('hcAltin',0,3.931,-2.839,1.927,.496,.017,.019)
 box('tgMurad',0,3.931,-2.831,1.892,.468,.002)
 box('hcAltin',0,3.931,-2.837,.009,.476,.014)
 for(const s of [-1,1]){
  box('hcAltin',0,3.931+s*.078,-2.837,1.904,.008,.011)
 }
 add(new T.CircleGeometry(1,80),'tgAdli',0,4.444,-2.835,.217,.183,1,0,PI)
 ball('hcLevha',0,4.444,-2.789,.216,.18,.031)
 for(let i=0;i<48;i++){
  const angle=tau*i/48,a=angle+tau/48
  rod('hcAltin',[.222*cos(angle),4.444+.187*sin(angle),-2.836],[.222*cos(a),4.444+.187*sin(a),-2.836],.012)
 }
}
function gable(){
 for(const s of [-1,1]){
  const k=Math.atan(.508)
  for(const [y,w,d,m,h] of [[4.776,1.833,1.35,'hcDam',.219],[4.65,1.856,1.33,'kiraz',.044],[4.899,1.946,1.47,'lead',.067]]){
   box(m,s*.793,y,-2.688,w,h,d,-k*s)
   box(m,s*1.951,y-.401,-2.688,.833,h,d)
  }
  for(let j=0;j<15;j++){
   const u=(j+.45)*.153
   box('hcDam',s*u,5.017-Math.min(1.602,u)*.508,-3.313,.065,.144,.161,u>1.62?0:-k*s)
   ball('brass',s*u,5.024-Math.min(1.602,u)*.508,-3.397,.012)
  }
 }
 for(let j=-7;j<=7;j++){
  const u=.2*j
  box('hcDam',u,4.862-Math.abs(u)*.508,-2.789,.066,.163,1.114)
 }
}
function supports(cross){
 // Carry the four pendentives down into piers. The inner face intersects
 // the wall head at the tangent of the crown, clear of the walking line.
 for(const x of [-1,1])for(const z of [-1,1]){
  wall('hcTas',x*1.758,1.294,z*1.738,.889,2.588,.843)
  box('trim',x*1.741,2.15,z*1.722,.977,.145,.93)
  box('marble',x*1.743,.164,z*1.728,.954,.215,.913)
 }
 for(let i=0;i<4;i++)at(0,0,0,i*PI/2,()=>{
  const d=i%2===1
  if(d&&!cross)return
  const depth=d?.913:.785
  arch('kirec',0,2.203,1.412+depth/2,2.582,1.049,0,depth,1,'kirec',1.349)
  arch('marble',0,2.203,1.34,2.568,1.004,.139,.159,15,'trim')
  for(const side of [-1,1]){
   box('kirec',side*1.751,2.875,1.817,.876,1.342,.81)
   box('trim',1.325*side,1.149,1.356,.102,1.874,.096)
  }
 })
}
function dervisan(){
 roof(17,true);pendant();supports(false)
 box('marble',0,.011,0,pitch,.118,4.84)
 // Portal cheeks join the neighbouring masonry without sealing the swinging doors.
 for(const s of [-1,1]){
  wall('hcTas',s*1.679,2.167,-2.439,1.035,4.334,.705)
  wall('kirec',s*1.803,spring/2,0,.64,spring,4.25)
  box('marble',s*1.317,1.354,-2.803,.318,2.709,.122)
  box('trim',s*1.324,.157,-2.814,.397,.306,.232)
  box('trim',s*1.307,2.675,-2.819,.347,.087,.148)
  leaf(s)
 }
 arch('hcTas',0,2.706,-2.439,2.324,.465,0,.705,1,'hcTas',1.628)
 arch('marble',0,2.706,-2.81,2.324,.465,.309,.141,13,'trim')
 for(const s of [-1,1])rod('iron',[s*1.119,2.696,-2.821],[0,2.423,-2.821],.009)
 for(let j=-34;j<=34;j++){
  const t=j/34,x=1.153*t,y=2.433+.268*t*t
  at(x,y,-2.907,j%2?0:PI/3,()=>tor('iron',0,0,0,.022,.004,true,10))
 }
 box('marble',0,.024,-2.612,2.31,.09,.791)
 box('hcTas',0,4.472,-2.435,1.145,.306,.683)
 plaque();gable();porch()
}
function north(){
 roof(18,true);pendant();supports(true)
 box('marble',0,.012,.067,4.846,.123,4.768)
 // The corner cell occupies the west flank. The north and south paths meet its doorway.
 for(const s of [-1,1]){
  box('lead',s*2.261,3.668,0,.309,.124,4.634)
  wall('hcTas',s*1.887,1.771,-2.189,1.061,3.542,.448)
  box('marble',s*1.447,1.231,-2.429,.206,2.462,.086)
 }
 arch('hcTas',0,2.456,-2.187,2.719,.654,0,.443,1,'hcTas',1.079)
 arch('marble',0,2.456,-2.436,2.719,.654,.173,.117,13,'trim')
 box('wood',0,3.01,2.311,4.918,.217,.181)
 box('marble',0,.013,3.768,4.829,.118,2.929)
 box('lead',1.121,3.325,3.876,2.603,.142,3.648,0,0,.19)
 box('wood',1.139,3.034,5.21,2.574,.204,.249)
}
export function arcadeDoors(){
 area('dervisan',()=>at(westGate.x,0,westGate.z,westGate.heading,dervisan))
 area('dedegan',()=>at(northGate.x,0,northGate.z,northGate.heading,north))
}
