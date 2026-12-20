import {bayRoof,porticoRoof} from './kursun.js'
import {CircleGeometry,SphereGeometry} from 'three'
import {eastGallery} from './kibab-east.js'
import {westGallery,sideVault} from './kibab.js'
import {postVault} from './post.js'
import {postLamp} from './post-lamp.js'
import {ussak} from './ussak.js'
import {minaret} from './minaret.js'
import {hadra} from './hadra.js'
import {tilavet,chandelier} from './tilavet.js'
import {walnut} from './walnut.js'
import {decoratedPier,palaceWall,lamps,gridSurface} from './decoration.js'
import {starVault,sanctuaryArches} from './hadra-tonoz.js'
import {doubleTomb} from './sanctuary.js'
import {PI,tau,cos,sin,at,area,ring,box,wall,light,block,cyl,tor,ball,rod,finial,shell,lathe,dome,arch,column,facade,windowBay,ceiling,survey,add} from './geometry.js'
export function lamp(x,y,z,size=.65,chain=3,power=56){
 at(x,y,z,0,()=>{
 rod('brass',[0,0,0],[0,chain,0],.019)
 for(let i=0;i<3;i++){const a=tau*i/3;rod('brass',[0,size*1.4,0],[sin(a)*size,0,cos(a)*size],.015)}
 tor('brass',0,0,0,size,.04);tor('gold',0,-.11,0,size*.96,.018)
 ring(size>.6?15:7,size,()=>{cyl('brass',0,-.04,0,.08,.13,.128,10);ball('glow',0,.13,0,.085,.17,.085,8)})
 lathe('gold',0,-.52,0,[[.01,0],[.12,.13],[.22,.26],[.17,.38],[.09,.55],[.17,.71],[0,.73]],16)
 ball('milk',0,-.21,0,.24,.16,.24)
 light(0,-.69,0,power,0xfff4e6,.648)
 })
}
function vault(x,z,pier=false){
 at(x,0,z,0,()=>{
  ceiling(0,8.61,0,8.55,8.35,3.68,'gesso')
  bayRoof(x,z)
  dome(0,8.62,0,3.78,2.54,0,'gesso',null,0)
  tor('trim',0,8.5,0,3.69,.091)
  if(z===0&&x<0){sideVault(x);return}
  if(x===8.5){sideVault(z===-8?-17:-8.5,true);return}
  if(x===-8.5&&z===-8)area('postKenar',()=>{
   cyl('kiBakir',0,11.099,0,.563,.144,.56,64)
   add(new CircleGeometry(.554,72),'kiRumi',0,11.024,0,1,1,1,PI/2)
  })
  else cyl('goldFrieze',0,11.099,0,.563,.144,.56,24)
  tor('brass',0,11.021,0,.568,.019)
  if(z===-8&&x<0){
   chandelier(0,4.464,0,6.567)
   light(0,6.86,.317,153,0xffefd9,1.33)
  }else if(!pier)lamp(0,4.1,0,.48,6.56,93)
 })
}
// The two archivolts share the 24 segments of their masonry. Measure
// distance along the centreline so motifs do not stretch at the spring.
function postArch(){
 const path=Array.from({length:25},(_,i)=>{
  const t=i/12-1,h=Math.sqrt(1-((Math.abs(t)+.45)/1.45)**2)/.950624
  return {t,h,x:3.34*t,y:3.03*h,s:0}
 })
 for(let i=1;i<path.length;i++){
  const a=path[i-1],b=path[i]
  b.s=a.s+Math.hypot(b.x-a.x,b.y-a.y)
 }
 area('postKenar',()=>{
  for(const side of [-1,1]){
   const run=(id,w0,w1,d0,d1)=>gridSurface(id,24,1,(u,v)=>{
    const {t,h,s}=path[Math.round(u*24)],w=w0+(w1-w0)*v
    return [(3.25+w)*t,5.2+(2.94+w)*h,side*(.57+d0+(d1-d0)*v),8*s/path[24].s,v]
   })
   run('postSlate',0,0,0,.035)
   run('postLake',0,.019,.035,.035)
   run('postPalmet',.019,.155,.035,.035)
   run('postSlate',.155,.174,.035,.035)
   run('postCream',.174,.174,.035,0)
  }
 })
}
function post(){
 postVault()
 postLamp()
 // Filtered daylight at the lantern and a warm bounce under the chandelier.
 light(.031,10.491,-7.948,57,0xd3e8ff,.862,'window')
 light(.04,4.058,-7.91,111,0xffe2ba,.68)
}
function support(x,z,width,h){
 at(x,0,z,0,()=>{
 wall('gesso',0,h/2,0,width,h,width)
 // The Hüsâmeddin pier carries its own painted returns and stone socle.
 const marble=x===-12.75&&z===-4
 for(const y of (marble?[h-.16]:[.1,.32,1.43,3.48,h-.16])){
  box(y<1?'blackStone':'goldFrieze',0,y,0,width+.178,.172,width+.178)
  box('gold',0,y+.09,0,width+.23,.04,width+.23)
 }
 if(!marble)ring(4,width/2+.006,()=>box('scrollwork',0,.87,0,width*.87,1,.027))
 })
}
export function railing(x,z,w,h=1,metal='brass',silver=false){
 at(x,0,z,0,()=>{
 for(const y of [.13,h-.075,h])box(metal,0,y,0,w,.068,.08)
 const n=Math.ceil(w/.22)
 for(let i=0;i<=n;i++){
 const dx=(i/n-.5)*w
 if(i%5===0){cyl(metal,dx,h/2,0,.062,h,.06,10);ball(metal,dx,h+.114,0,.087,.155,.087,10)}
 if(silver){for(const a of [-1,1])box(metal,dx,h*.51,0,.019,h*.97,.022,a*.5)}
 else cyl(metal,dx,h/2,0,.018,h,.02,6)
 }
 block(0,0,w,.08)
 })
}
function sanctuary(){
 area('hadra',()=>{hadra()
 sanctuaryArches()
 for(const x of [-4.25,4.25])for(const z of [-4,4])decoratedPier(x,z)
 for(const s of [-1,1]){
  box('darkCedar',s*4.142,5.071,0,.209,.201,6.516)
  for(let j=0;j<13;j++)box('lotus',s*4.022,5.07,(j-6)*.494,.046,.224,.488)
  for(const h of [4.961,5.181])box('brass',s*4.019,h,0,.052,.018,6.49)
 }
 starVault();palaceWall();lamps()
 box('stone',0,7.11,4.79,10.3,3.56,.3)
 for(const x of [-21,12.5])wall('stone',x,4.34,4.57,.51,8.68,1.22)
 box('stone',-4.25,8.68,4.54,34.24,.21,1.36)
 box('kbSac',-4.25,8.831,4.665,34.46,.046,1.467,-.0001,0,.027)
 for(let j=-27;j<=27;j++)box('kbKenar',-4.25+j*.63,8.865,4.665,.024,.029,1.472,0,0,.027)
 box('kbKenar',-4.25,8.801,5.383,34.49,.105,.061)
 for(const z of [4.36])box('cut',-4.25,8.77,z,34.4,.09,1.94)
 wall('marble',0,.38,0,6.98,.76,6.9)
 doubleTomb();walnut()
 })
 area('huzur',()=>{
 box('marble',-4.25,.014,-4,34,.08,16)
 at(-4.25,0,5.045,0,()=>{
  at(34/9,0,0,0,()=>facade(34*3/9,8.68,3,[],'stone',.44,.85,1.28,2))
  for(let i=0;i<=2;i++){
   const x=i*34/9
   for(const s of [-1,1])box('gesso',x+1.29*s,4.34,-.239,1.202,8.63,.036)
   box('gesso',x,5.901,-.239,1.388,5.782,.036)
   box('gesso',x,.423,-.239,1.388,.815,.036)
   arch('scrollwork',x,2.995,-.271,1.336,.566,.187,.028)
  }
 })
 at(-21.25,0,-8.1875,-PI/2,()=>facade(8.375,8.68,1,[],'stone',.5,.85,1.28,2,[0]))
 westGallery();eastGallery()
 for(const x of [-17,-8.5,8.5]){
 vault(x,-8);vault(x,0)
 }
 survey.huzur.seki=survey.kiBati.count+survey.kdDogu.count
 for(const x of [-12.75,-4.25,4.25]){
 support(x,-12,1.49,5.25)
 if(x===-12.75){support(x,-4,1.41,5.25)}
 for(const z of (x===-12.75?[-8,0]:[-8]))at(x,0,z,PI/2,()=>{
 arch('gesso',0,5.2,0,6.5,2.94,.78,1.14,1,'gesso',3.44)
 if(x===-12.75)for(const s of [-1,1])arch('scrollwork',0,5.2,s*.59,6.52,2.94,.18,.08)
 else postArch()
 })
 }
 for(const x of [-17,-8.5,8.5])arch('gesso',x,5.17,-4,7.1,2.96,.74,1.12,1,'gesso',3.54)
 ussak()
 for(const x of [-8.5,8.5,-17])light(x,4.742,-3.824,169,0xe6eeff,1.69,'window')
 post()
 })
}
export function museum(){
 sanctuary()
 area('revak',()=>{
 minaret()
 box('marble',-25,.035,-17,8,.135,25.5)
 for(let i=0;i<4;i++){
 const z=-8.07-i*6.22
 const roof=i===0?6.36:8.31
 ceiling(-25,roof,z,7.63,6.3,2.92)
 porticoRoof(i,z)
 add(new SphereGeometry(1,36,16,0,tau,0,PI/2),'lime',-25,roof+.16-.01,z,3.106-.08,2.28-.1,3.106-.08)
 if(i===0){
  tilavet()
 }else at(-28.58,0,z,-PI/2,()=>{
  column(-3.11,0,4.797,.265)
  if(i===1)column(3.11,0,4.797,.265)
  arch('stone',0,4.782,0,5.54,2.81,.35,.59,1,'stone',3.53)
  arch('trim',0,4.782,.323,5.54,2.81,.29,.18,21,'ashlar')
  box('cut',0,8.373,0,6.29,.18,1)
  if(i!==2)box('slab',0,.377,-3.62,6.164,.55,6.97)
 })
 }
 wall('stone',-25,4.154,-29.67,7.56,8.31,.52)
 box('stone',-25,7.319,-11.18,7.46,2.001,.437)
 for(const z of [-17.4,-23.62]){
  for(const x of [-28.371,-21.623]){
   box('cut',x,4.72,z,.778,.163,.748)
   box('stone',x,4.838,z,.679,.093,.663)
   if(x>-23)wall('stone',x,2.385,z,.633,4.77,.629)
  }
  arch('stone',-25,4.782,z,6.523,2.915,.41,.438,1,'stone',3.53)
  for(const d of [-.25,.25])arch('marble',-25,4.778,z+d,6.518,2.921,.277,.051,21,'ashlar')
 }
 box('lead',-28.664,8.49,-20.50,1.813,.117,18.86)
 // Continuous flashing folds down over the sloping porch canopy.
 box('kbSac',-29.079,8.531,-17.4,1.102,.084,25.302,.107)
 box('kbSac',-29.596,8.092,-17.4,.092,.811,25.301)
 for(let j=-21;j<=21;j++)box('kbKenar',-29.086,8.58,-17.4+j*.584,1.108,.041,.036,.107)
 })
}
