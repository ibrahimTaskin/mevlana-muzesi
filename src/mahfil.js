// Semahane. Main piers are centred 12.95 m and 13.31 m apart.
// Local +z faces the hall. The measured screen starts on the upper floor.
// The central supports and the number of subdivisions are visual estimates.
import {PI,at,area,box,wall,arch,rod,cyl,mat,light,block,galleryGlassY} from './geometry.js'
mat('smCita',0xd4ae81,.57,0,'wood_floor',.77)
mat('smKiraz',0x965f45,.53,0,'dark_wood',.83)
mat('smFil',0xe5c99e,.81,0,'white_plaster_02',1.48)
mat('smBal',0xe5ac62,.37,.56,'dark_wood',1.1)
export const upperDeck=3.635,latticeHeight=1.23
const ground=.076,stage=ground+.80
// Trim two families of diagonals against a rectangle, leaving real apertures.
function lattice(x,y,z,w,h){
 const steps=Math.ceil((w+h)/.095)
 for(const sign of [-1,1])for(let i=1;i<steps;i++){
  const m=i*(w+h)/steps,a=Math.max(0,m-h),b=Math.min(w,m)
  const t=(a+b)*.5
  box('smCita',x+t-w*.5,y+sign*(m-t-h*.5),z+.007*sign,(b-a)*Math.SQRT2,.013,.014,-sign*PI/4)
 }
}
function screen(w){
 const n=4,span=w/n,h=latticeHeight
 at(0,upperDeck,0,0,()=>{
  for(const [y,t,d,m] of [[.043,.086,.141,'smKiraz'],[.102,.032,.118,'smCita'],[h-.064,.072,.131,'smKiraz'],[h-.014,.028,.171,'smCita']])
   box(m,0,y,0,w,t,d)
  for(let j=0;j<=n;j++){
   const x=(j-2)*span
   box('darkCedar',x,.61,0,.069,1.216,.126)
   box('smKiraz',x,.617,.064,.048,1.107,.022)
   for(const y of [.147,1.083])box('smBal',x,y,.077,.026,.026,.012,PI/4)
   if(j===n)continue
   const c=x+span*.5
   for(const s of [-1,1]){
    box('smCita',c+s*(span/2-.049),.627,0,.033,1.038,.066)
    box('smCita',c,.625+s*.496,0,span-.092,.023,.07)
   }
   lattice(c,.625,0,span-.125,.982)
  }
 })
 // Apron below the deck and the narrow panels framing the central tablet.
 box('darkCedar',0,3.242,.012,w,.781,.134)
 box('smFil',0,3.24,.082,w-.074,.646,.025)
 for(const y of [2.852,3.623])box('smKiraz',0,y,.083,w+.026,.096,.138)
 for(const y of [2.937,3.534])box('smBal',0,y,.106,w,.024,.04)
 for(let i=-9;i<=9;i++)box('smKiraz',i*w/19,3.24,.108,.028,.594,.036)
 box('darkCedar',0,3.24,.153,2.018,.556,.074)
 box('smBal',0,3.24,.197,1.956,.493,.026)
 box('kiPano',0,3.24,.216,1.91,.451,.023)
 for(const s of [-1,1])box('smBal',.864*s,3.24,.241,.059,.059,.022,PI/4)
}
function pair(half){
 const pier=.855,w=half-pier/2
 wall('hoSiva',0,3.85,0,pier,7.7,.604)
 box('kiDirek',0,.265,0,pier+.092,.416,.677)
 for(const y of [2.774,5.487,7.514])box('kiDirek',0,y,0,pier+.077,.116,.663)
 for(const sign of [-1,1])at(sign*(half+pier/2)/2,0,0,0,()=>{
  arch('hoSiva',0,5.515,0,w,1.828,.021,.588,1,'hoSiva',2.104)
  arch('kiDirek',0,5.515,.307,w,1.828,.069,.038)
  arch('hoSiva',0,2.134,-.107,w,.787,.03,.36,1,'hoSiva',1.345)
  arch('kiDirek',0,2.134,.089,w,.787,.056,.044)
  screen(w)
 })
}
function stageBay(){
 // The western bay is inferred from Fig. 4.19, not surveyed. Five equal rises.
 const a=-1.521,b=3.81,x=(a+b)/2,w=b-a,edge=-26.846
 wall('smKiraz',x,stage-.42,edge-1.144,w,.761,2.288)
 box('smCita',x,stage-.02,edge-1.144,w,.04,2.288)
 for(let j=0;j<8;j++){
  const u=a+(j+.5)*w/8
  box('darkCedar',u,.444,edge+.006,w/8-.049,.582,.042)
  box('smKiraz',u,.444,edge+.03,w/8-.103,.519,.022)
 }
 for(const y of [.112,.797])box('smKiraz',x,y,edge+.042,w,.076,.11)
 const L=a+.975,W=b-L
 for(const [dy,h,m] of [[.058,.038,'iron'],[.692,.022,'iron'],[.747,.034,'iron'],[.783,.034,'smCita']])
  box(m,L+W/2,stage+dy,edge,W,h,.071)
 for(let j=0;j<=36;j++){
  const u=L+j*W/36
  if(j%6===0){
   box('iron',u,stage+.375,edge,.046,.75,.046)
   for(const dy of [.099,.657])box('brass',u,stage+dy,edge,.058,.035,.058)
  }else cyl('iron',u,stage+.376,edge,.012,.664,.012,8)
 }
 const stairX=a+.465
 for(let j=0;j<5;j++){
  const z=edge+.121+.242*j,top=stage-j*.16
  box('smKiraz',stairX,(top+ground-.043)/2,z,.799,top-ground-.043,.242)
  box('smCita',stairX,top-.0215,z,.848,.043,.25)
  box('darkCedar',stairX,top-.037,z+.122,.848,.041,.022)
 }
 block(stairX,edge+.605,.848,1.21)
 for(const s of [-1,1]){
  const u=stairX+s*.387
  for(const j of [0,4])box('smKiraz',u,stage+.341-j*.16,edge+.121+.242*j,.051,.737,.051)
  rod('smCita',[u,stage+.693,edge+.066],[u,stage-.017,edge+1.141],.032,.032,10)
 }
}
function deck(l,r,n,s){
 const x=(l+r)/2,z=(n+s)/2
 box('wood',x,upperDeck-.154,z,r-l,.268,s-n)
 box('cedar',x,upperDeck-.01,z,r-l,.02,s-n)
 box('cedar',x,7.577,z,r-l,.106,s-n)
}
// Thin plaster lining on the gallery side only. Leave the existing
// ground-level windows and the separate upstairs doorway unobstructed.
function lining(east){
 for(let j=-2;j<=2;j++)at(3.5*j,0,0,0,()=>{
  if(east&&j===1){
   for(const s of [-1,1])box('hoSiva',1.34*s,5.558,0,.82,3.836,.036)
   box('hoSiva',0,6.784,0,1.86,1.384,.036)
   box('hoSiva',0,1.692,0,3.5,3.35,.036)
   return
  }
  for(const s of [-1,1])box('hoSiva',1.263*s,1.732,0,.974,3.406,.036)
  box('hoSiva',0,.366,0,1.552,.701,.036)
  box('hoSiva',0,3.241,0,1.552,.424,.036)
  if(east||j%2===0){
   const base=3.626,sill=galleryGlassY-.8,spring=galleryGlassY+.8
   for(const s of [-1,1]){
    box('hoSiva',s*1.165,5.551,0,1.17,3.85,.036)
    box('smCita',s*.608,galleryGlassY,.037,.06,1.61,.085)
   }
   box('hoSiva',0,(base+sill)/2,0,1.16,sill-base,.036)
   arch('hoSiva',0,spring,0,1.16,.64,0,.036,1,'hoSiva',7.476-spring)
   arch('smCita',0,spring,.037,1.16,.64,.065,.085)
   box('cut',0,sill-.042,.038,1.42,.084,.206)
  }else box('hoSiva',0,5.551,0,3.5,3.85,.036)
  box('smKiraz',0,3.722,.028,3.5,.179,.068)
  box('darkCedar',0,7.425,.049,3.5,.139,.105)
 })
}
export function galleries(){
 area('smDograma',()=>{
  at(4.25,0,-29.231,0,()=>lining(false))
  at(12.731,0,-20.75,-PI/2,()=>lining(true))
  for(const x of [-.9,2.12,5.117,8.377,11.391])box('wood',x,7.466,-28.119,.093,.162,2.259)
  for(const z of [-15.32,-19.83,-24.78])box('wood',11.696,7.466,z,2.429,.162,.089)
  for(const s of [-1,1]){
   const x=s===1?12.062:3.238,z=s===1?-14.885:-27.263
   box('smKiraz',x,3.126,z,.71,.462,.19)
   box('milk',x,2.881,z,.594,.033,.095)
   light(x,2.782,z,48,0xffecd5,.48)
  }
  deck(-3.92,12.75,-29.256,-26.9)
  deck(10.491,12.75,-26.9,-13.385)
  for(let j=0;j<13;j++){
   const x=5.467-j*.172
   box('darkCedar',4.414,7.516,-26.98-(j+.5)*.172,16.655,.025,.013)
   box('darkCedar',x+7.129,7.516,-20.145,.013,.025,13.5)
  }
  light(6.536,5.99,-28.473,65,0xfff3d9,.832)
  light(12.063,5.998,-21.676,61,0xfff3d9,.833)
 })
 area('smKuzey',()=>at(4.25,0,-26.937,0,()=>pair(5.785)))
 area('smDogu',()=>at(10.529,0,-20.75,-PI/2,()=>pair(5.965)))
 area('smMutrip',stageBay)
}
