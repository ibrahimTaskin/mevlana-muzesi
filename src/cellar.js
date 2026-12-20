import {cellStair as S} from './cellar-layout.js'
import * as T from 'three'
import {add,at,area,rod,box,cyl,arch,light,ball,PI} from './geometry.js'
import {vessel} from './halls.js'
import {lamp} from './core.js'
// Separate below-grade rooms. Their exact dimensions and contents are interpretive.
export function cellar(){
 area('kiler',()=>at(-54,-3.69,27,0,()=>{
  box('slab',0,-.073,0,11.65,.21,9.6)
  for(const s of [-1,1]){
   box('lime',s*5.57,1.478,0,.28,3.15,9.48)
   box('lime',0,1.478,s*4.67,11.31,3.15,.289)
   for(const j of [-1,1])box('lime',s*1.061,1.478,j*2.698,.269,3.15,3.926)
   box('lime',s*1.061,2.686,0,.26,.719,1.604)
   for(const j of [-1,1])box('wood',s*1.061,1.201,j*.749,.331,2.401,.129)
   box('wood',s*1.061,2.33,0,.324,.132,1.642)
   box('zinc',0,.41,s*4.479,11.15,.76,.074)
   box('cut',0,.852,s*4.479,11.15,.055,.103)
   lamp(s>0?2.133:-3.34,2.529,s>0?1.531:0,.315,.457,68)
   for(const z of [-3.105,-1.326,.46,2.26,3.9]){
    if(s>0&&z<-.9)box('wood',2.097,2.923,z,2.04,.237,.214)
    else box('wood',s*3.28,2.923,z,4.41,.237,.214)
   }
   light(s*3.053,1.963,3.184,58,0xffd4a3,.758)
  }
  // Cut the ceiling between the landing and the lower part of the stair.
  for(let j=0;j<11;j++){
   const shortened=j>=8
   box('wood',j-5,3.119,shortened?2.102:0,.993,.193,shortened?5.033:9.237)
  }
  const x=S.x+54,a=S.topZ-27,b=S.endZ-27,d=(b-a)/S.steps,h=3.768/S.steps
  for(let j=0;j<S.steps;j++){
   const z=b-(.5+j)*d,y=.032+j*h
   box('mbAndezit',x,y/2-.016,z,1.131,y+.03,d+.002)
   box('mbDamar',x,y-.016,z,1.113,.032,d+.004)
  }
  // This upper step is the small landing on the other side of the closed door.
  box('mbYontu',x,3.719,-3.863,1.126,.146,1.333)
  for(const s of [-1,1])box('mbBadana',x+s*.598,1.521,-2.018,.083,3.16,4.887)
  box('mbBadana',x-.594,3.419,-2.763,.091,.932,3.341)
  box('mbBadana',x+.596,3.636,-2.763,.092,1.373,3.342)
  box('mbBadana',x,3.459,-4.373,1.206,.958,.156)
  box('mbBadana',x,4.831,-4.374,1.211,2.043,.18)
  box('mbKapis',3.076,4.838,-3.839,.085,2.079,1.111)
  box('mbKapis',3.123,4.831,-3.84,.033,1.914,.938)
  for(const s of [-1,1])box('mbPervaz',3.146,4.802,-3.84+.452*s,.027,1.892,.032)
  for(const y of [3.893,5.284,5.749])box('mbPervaz',3.14,y,-3.841,.039,.036,.935)
  ball('brass',3.181,4.894,-3.434,.063,.041,.032,9)
  // Side cheeks and inclined soffit under the upper flight.
  const section=new T.Shape().moveTo(-3.267,2.936).lineTo(-3.267,6.092).lineTo(-.847,3.827).lineTo(-.847,2.936).closePath()
  for(const s of [-1,1])add(new T.ExtrudeGeometry(section,{depth:.103,bevelEnabled:false}),'mbBadana',x+s*.594+.05,0,0,1,1,1,0,-Math.PI/2)
  for(const s of [-1,1])box('mbBadana',x+s*.596,3.441,-.549,.101,.802,.824)
  box('mbBadana',x,3.609,-.686,1.202,.102,.831,0,0,.752)
  box('mbBadana',x,3.169,-.362,1.21,.504,.129)
  box('mbBadana',x,4.943,-2.057,1.176,.107,3.391,0,0,.752)
  light(x,3.169,-1.816,14,0xffe4c6,.247)
  box('lime',x,2.815,.397,1.169,.578,.149)
  for(const s of [-1,1])box('wood',x+s*.54,1.207,.48,.059,2.316,.093)
  box('wood',x,2.347,.481,1.16,.079,.097)
  light(x,2.451,-.484,39,0xffe3b4,.316)
  light(x,5.801,-3.778,27,0xffddaf,.268)
  for(const z of [-1.046,2.966])arch('lime',0,2.348,z,1.869,.532,.124,.346)
  light(0,2.201,.4,59,0xffebd9,.547)
  for(let j=0;j<3;j++){
   const z=-2.69+j*2.596
   for(const d of [-1,1])box('wood',-5.001,1.197,z+d*1.175,.63,2.319,.108)
   for(let k=0;k<4;k++){
    box('cedar',-5.001,.213+k*.593,z,.762,.066,2.44)
    for(let i=0;i<4;i++)vessel(-4.931,.257+k*.593,z+.547*i-.833,.663+.092*((j+k+i)%3))
   }
  }
  for(const s of [-1,1])for(let j=0;j<3;j++){
   box('cedar',s*(j+2.011),.417,3.977,.93,.758,.932)
   for(const x of [-.38,.38])box('iron',s*(j+2.011)+x,.417,3.503,.046,.712,.018)
  }
  for(let i=0;i<5;i++)for(let j=0;j<9-i;j++){
   const a=(j-4+i/2)*.185
   rod('wood',[a,.173+i*.201,-4.388],[a,.173+i*.201,-3.067+(j%2)*.09],.099,.105,10)
  }
  for(let i=0;i<9;i++){
   const z=-2.64+.681*i
   ball('cut',4.919,.441,z,.391,.513,.31)
   cyl('cut',4.919,.959,z,.136,.197,.211,13)
   cyl('wood',4.919,.878,z,.158,.049,.167,16)
  }
 }))
}
