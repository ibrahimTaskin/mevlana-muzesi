import * as T from 'three'
import {PI,mat,at,area,box,wall,rod,add,ball,tor,block,light,cyl} from './geometry.js'
import {mbFrame as F} from './matbah-layout.js'
import {person,hang} from './matbah-objects.js'
mat('mbBasamak',0xbb9765,.72,0,'wood_floor',1.72)
mat('mbKapis',0xd5b385,.55,0,'wood_floor',1.117)
mat('mbMetal',0x2e2a26,.52,.69)
mat('mbArsiv',0xd5d2c1,.473,.18)
mat('mbYazma',0x73684d,.69)
const a=2.981,b=4.414,c=(a+b)/2
function curl(x,y,z){
 for(const d of [-1,1]){
  const points=[[0,0],[.016,.017],[.013,.038],[-.022,.047],[-.036,.005],[-.017,-.028],[.032,-.052],[.103,-.087],[.169,-.09],[.29,-.047],[.411,0]].map(([v,u])=>new T.Vector3(x,y+v-.935*u*d,z+u*d))
  const g=new T.TubeGeometry(new T.CatmullRomCurve3(points),23,.0072,6,false)
  add(g,'mbMetal')
 }
}
export function flight(){
 // Vertical wood panelling below the sloping stair leaves a niche at the high end.
 for(let j=0;j<F.steps;j++){
  const z=F.foot-(j+.5)*F.run,y=F.deck+(j+1)*F.step
  box('mbBasamak',c,y-.026,z,b-a,.052,.242)
  box('mbPervaz',c,y-.136,z+.104,b-a-.012,.18,.034)
  box('mbKapis',c,y-.028,z+.121,b-a+.023,.035,.022)
  box('mbPervaz',c,y-.256,z,b-a,.045,.361,0,0,.752)
  for(const x of [a+.051,b-.076]){
   const lo=[x,y,z],top=[x,y+.904,z]
   rod('mbMetal',lo,top,.012)
   box('mbMetal',x,y+.016,z,.046,.041,.046)
   curl(x,y+.082,z)
   for(const s of [-1,1])rod('mbMetal',[x,y+.477,z],[x,y+.887-.087*s,z+.093*s],.007)
  }
  const base=z>-.849?.112:2.139
  if(y>base){
   box('mbKapis',a+.052,(y+base)/2,z,.104,y-base-.012,.235)
   box('mbPervaz',a-.006,(y+base)/2,z-.116,.027,y-base,.018)
   box('mbPervaz',a-.008,y-.043,z,.026,.055,.231)
  }
 }
 for(const x of [a+.051,b-.076]){
  rod('mbMetal',[x,F.deck+.951,1.461],[x,F.upper+.951,-2.078],.044)
  rod('mbPervaz',[x,F.deck+1.001,1.461],[x,F.upper+1.001,-2.078],.034)
  rod('mbMetal',[x,F.upper+.951,-2.078],[x,F.upper+.951,-3.488],.044)
  for(let j=0;j<7;j++){
   const z=-2.134-j*.191
   rod('mbMetal',[x,F.upper,z],[x,F.upper+.948,z],.012)
   for(const s of [-1,1])rod('mbMetal',[x,F.upper+.275,z],[x,F.upper+.909,z+s*.093],.007)
  }
 }
 block(3.683,-.443,1.441,3.155)
 for(const x of [a+.051,b-.076])rod('mbMetal',[x,F.deck,1.411],[x,F.deck+1.013,1.411],.023)
 box('mbBasamak',3.696,4.099,-2.823,1.464,.106,1.401)
 for(let i=0;i<5;i++)box('mbPervaz',3.698,3.952,-2.259-i*.264,1.452,.169,.141)
 // West-facing two-panel cellar door with a single overpanel.
 at(2.958,0,-1.446,-PI/2,()=>{
  wall('mbKapis',0,1.116,.006,1.092,2.034,.099)
  for(const sign of [-1,1]){
   box('mbPervaz',sign*.561,1.125,.063,.066,2.048,.087)
   box('mbKapis',sign*.603,1.158,.021,.03,2.114,.146)
  }
  for(const y of [.226,1.559,2.076])box('mbPervaz',0,y,.064,1.064,.06,.056)
  for(const [x,y,w,h] of [[0,1.811,.91,.319],[-.24,.895,.39,1.062],[.24,.895,.39,1.062]]){
   box('mbKapis',x,y,.069,w,h,.033)
   for(const sign of [-1,1]){
    box('mbPervaz',x+w*.5*sign,y,.082,.019,h,.019)
    box('mbPervaz',x,y+h*.5*sign,.082,w+.013,.02,.023)
    box('mbKapis',x+w*.454*sign,y,.092,.019,h-.052,.026)
    box('mbKapis',x,y+(h*.5-.032)*sign,.092,w-.041,.021,.022)
   }
  }
  box('mbMetal',.47,1.344,.101,.052,.213,.018)
  tor('brass',.465,1.371,.136,.038,.008,true,20)
 })
 area('mbPost',()=>{
  // Saka post under the landing between the door and the entrance.
  wall('mbBadana',3.705,.343,-2.735,1.451,.469,1.097)
  box('mbPostHali',3.562,.59,-2.735,1.736,.053,1.08)
  box('mbKapis',3.718,3.071,-2.149,1.457,1.811,.105)
  box('mbKapis',2.991,3.432,-2.756,.104,1.237,1.267)
  for(let j=0;j<7;j++)box('mbPervaz',2.934,3.401,-2.21-j*.172,.019,1.127,.021)
  wall('mbKapis',4.324,1.647,-2.707,.079,3.25,1.179)
  person(3.827,.613,-2.73,-PI/2,'read',false)
  box('ivory',3.263,.777,-2.722,.221,.034,.339)
  light(3.276,2.455,-2.748,27,0xffe6c6,.288)
 })
}
function opening(x,w,lo,y,h,door){
 const z=-3.432
 if(!door){
  box('mbBadana',x,(lo+3.977)/2,z,w,lo-3.977,.347)
  box('mbCam',x,(y+lo)/2,z,w,y-lo,.019)
  for(let k=-1;k<=1;k++)box('mbPervaz',x+k*.371,lo+(y-lo)*.5,z+.111,.041,y-lo,.117)
  box('mbPervaz',x,lo+.531,z+.116,w,.053,.129)
  for(const sign of [-1,1])rod('mbPervaz',[x,y,z+.125],[x+sign*.505*w,y,z+.129],.033)
 }
 for(let i=0;i<=1;i++){
  const list=[]
  for(let j=0;j<=24;j++){
   const t=PI*j/24
   list.push([(.5*w+.144*i)*Math.cos(t),(h+.144*i)*Math.sin(t)])
  }
  const pts=[...list,[-.5*w-.144*i,8.513-y],[.5*w+.144*i,8.513-y]]
  const ext=new T.ExtrudeGeometry(new T.Shape(pts.map(t=>new T.Vector2(...t))),{depth:i?.046:.396,bevelEnabled:false})
  add(ext,i?'mbBadana':'mbAndezit',x,y,z+(i?.198:-.198))
  if(!door&&!i){
   const pane=new T.ExtrudeGeometry(new T.Shape(list.map(t=>new T.Vector2(...t))),{depth:.025,bevelEnabled:false})
   add(pane,'mbCam',x,y,z)
   for(let k=-1;k<=1;k++)rod('mbPervaz',[x,y,z+.142],[x+.38*w*k,y+h*Math.sqrt(1-k*k*.578),z+.142],.027)
  }
 }
 for(const s of [-1,1]){
  box('mbAndezit',x+s*(w/2+.063),(lo+y)/2,z+.173,.129,y-lo,.144)
  box('mbYontu',x+s*(w/2+.063),y,z+.173,.212,.117,.225)
 }
}
export function archive(){
 const z=-3.438
 // Independently supported north hall. Cabinets resemble the 2025 photograph.
 box('mbTavan',1.732,4.059,-5.673,7.674,.186,4.844)
 for(const [l,r] of [[-2.184,-1.715],[-.235,.608],[2.125,3.043],[4.328,5.54]]){
  box('mbBadana',(l+r)/2,6.168,z,r-l,4.311,.393)
 }
 opening(-.975,1.48,4.779,5.819,.675,false)
 opening(1.3665,1.517,4.779,5.819,.675,false)
 opening(3.6855,1.285,F.upper,6.309,.648,true)
 for(const s of [-1,1]){
  const z=-5.606+s*1.253
  for(let j=0;j<6;j++){
   const x=-1.673+j*.697
   box('mbArsiv',x,5.113,z,.686,1.914,.771)
   box('mbMetal',x,5.153,z-.39*s,.596,1.574,.016)
   for(let k=0;k<7;k++){
    box('zinc',x,4.475+k*.223,z-.407*s,.565,.191,.045)
    box('mbArsiv',x,4.492+k*.223,z-.441*s,.182,.064,.025)
    box('mbMetal',x,4.441+k*.223,z-.45*s,.152,.019,.022)
   }
   box('mbYazma',x,4.192,z,.71,.081,.801)
  }
 }
 for(let k=0;k<3;k++)box('mbArsiv',3.144+k*.766,5.317,-7.299,.743,2.33,.644)
 box('mbBadana',5.385,5.524,-6.457,.29,2.754,2.801)
 hang(1.039,8.669,-5.623,2.002,.206,66)
 light(3.758,6.388,-3.914,87,0xffe4cb,.477)
 light(-1.228,5.997,-5.679,43,0xffefd5,.543)
}
