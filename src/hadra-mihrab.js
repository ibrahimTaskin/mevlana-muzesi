import {PI,tau,sin,cos,at,block,mat,box,light,rod,lathe,tor} from './geometry.js'
import {gridSurface} from './decoration.js'

mat('hoNis',0xffeed1,.62,.12,'@ho-nis')
mat('hoBordur',0xf8e9cc,.71,.06,'@ho-kenar',.524)
mat('hoBuket',0xfff3dd,.68,.08,'@ho-buket')
mat('hoTevhid',0xfff4d8,.58,.16,'@ho-tevhid')
mat('hoKavsara',0xe6b565,.54,.31)
mat('hoYaldiz',0xecc272,.42,.52)
mat('hoRozet',0xa87039,.61,.2)
mat('hoKirmizi',0x702919,.64)
mat('hoAstar',0x40271c,.72)
mat('hoGolge',0x24231e,.64)
mat('hoSerit',0xffdf99,.42,.12,'',1,1.18)

// Local Z points north, out of the pier. All heights start at the parquet.
// The face is flat. The recess follows five chords rather than a cylinder.
const front=.86,r=.46,base=.076,shoulder=1.755,step=.183
function edge(t){
 const a=-PI/2+t*PI
 const s=Math.cos(PI/10)/Math.cos(PI*(t*5-Math.min(4,Math.floor(t*5))-.5)/5)
 return [r*sin(a)*s,-.355*cos(a)*s]
}
function niche(){
 for(let i=0;i<5;i++){
  const [x,z]=edge(i/5),[X,Z]=edge((i+1)/5)
  gridSurface('hoNis',1,4,(u,v)=>[x+(X-x)*u,base+(shoulder-base)*v,front+z+(Z-z)*u,(i+u)*.5,v*3])
  if(i)rod('hoYaldiz',[x,base,front+z],[x,shoulder,front+z],.003)
  rod('hoYaldiz',[x,shoulder,front+z],[X,shoulder,front+Z],.012)
 }
 box('hoMermer',0,base/2,.662,.93,base,.522)
 box('hoSerit',0,base+.002,.853,.865,.005,.014)
 box('hoYaldiz',0,.049,.925,.924,.011,.008)
}
// Open, connected cells. Adjacent rows meet along the same polygon at each
// landing. A narrow rim and the recessed vault share an arched edge.
function canopy(){
 const radii=[1,.93,.78,.57,.35,.12]
 for(let j=0;j<5;j++){
  const count=9-j,y=shoulder+j*step
  const R=radii[j],S=radii[j+1]
  for(let i=0;i<count;i++){
   function point(u,v){
    const [x,z]=edge((i+u)/count)
    const arch=1-Math.pow(Math.abs(2*u-1),1.45)
    const t=Math.max(0,(v-.24)/.76)
    const k=R+(S-R)*t*t
    const relief=sin(PI*v)*(.024-.046*arch)
    return [x*k,y+step*v+.071*arch*sin(PI*v),front+z*k+relief]
   }
   gridSurface('hoKavsara',8,5,point)
   if(j===0){
    const center=point(.5,.235)
    const a=(Math.floor((i+.5)/count*5)-2)*PI/5
    at(...center,-a,()=>{
     tor('hoRozet',0,0,.008,.021,.003,true,16)
     for(let k=0;k<6;k++){
      const b=tau*k/6
      rod('hoRozet',[0,0,.01],[.016*cos(b),.016*sin(b),.01],.002,.0045,5)
     }
    })
   }
   let p=point(0,.4)
   for(let a=1;a<=8;a++){
    const q=point(a/8,.4)
    rod('hoYaldiz',p,q,.005,.005,6);p=q
   }
   for(let b=0;b<5;b++)rod('hoYaldiz',point(0,b/5),point(0,(b+1)/5),.0045)
  }
  for(const s of [-1,1]){
   gridSurface('hoBordur',1,10,(u,v)=>{
    const t=Math.max(0,(v-.24)/.76)
    const x=r*(R+(S-R)*t*t)
    return [s*(x+(.477-x)*u),y+step*v,front+.024*sin(PI*v)*(1-u)]
   })
   const h=y+step
   box('hoYaldiz',s*(.47+r*S)/2,h,front+.002,.47-r*S,.006,.007)
  }
 }
 box('hoYaldiz',0,shoulder+5*step,.831,.135,.027,.084)
}
function colonette(x){
 const m='hoYaldiz'
 const prof=[[.061,0],[.061,.035],[.05,.044],[.054,.056],[.05,.078],[.038,.104],[.038,.132]]
 for(const top of [false,true]){
  const y=top?shoulder:base
  lathe('hoKavsara',x,y,front,top?prof.map(([a,b])=>[a,-b]).reverse():prof,20)
  tor(m,x,y+(top?-.123:.123),front,.04,.007)
 }
 const h=shoulder-base-.25
 for(let i=0;i<8;i++){
  const side=(i%2?1:-1)
  for(let j=0;j<18;j++){
   const point=(u,v)=>{
    const a=(i+u)*tau/8
    return [x+.038*sin(a),base+.125+h*(j+v)/18+side*.017*(2*u-1),front+.038*cos(a)]
   }
   gridSurface('hoKavsara',2,1,point)
   for(const u of [0,.5])rod(j%2?'hoKirmizi':m,point(u,0),point(u+.5,0),.004)
  }
 }
}
export function paintedMihrab(x,floor,z){
 at(x,floor,z,PI,()=>{
  block(0,.56,1.66,.68)
  box('hoAstar',0,1.763,.354,1.655,3.526,.266)
  // Fill the returns up to the cut in the original pier, not across the opening.
  box('hoBordur',0,3.107,.665,1.662,.87,.391)
  for(const s of [-1,1]){
   box('hoBordur',s*.645,1.336,.548,.372,2.672,.624)
   box('hoBordur',s*.831,1.765,.542,.009,3.53,.64)
   for(const [offset,w,m] of [[.516,.014,'hoYaldiz'],[.543,.016,'hoKirmizi'],[.746,.009,'hoYaldiz'],[.767,.025,'hoKirmizi'],[.793,.011,'hoYaldiz'],[.819,.017,'hoGolge']]){
    const span=offset<.79?2.697:3.466
    box(m,s*offset,span/2,.873,w,span,.033)
    box(m,s*.837,1.733,.86-(.82-offset)*2,w*.5,3.466,w)
   }
   box('hoBuket',s*.63,2.37,.867,.221,.365,.01)
   colonette(s*.466)
  }
  for(const h of [.035,2.697,2.733,3.024,3.052,3.435]){
   box('hoAstar',0,h,.873,1.658,.031,.028)
   box('hoYaldiz',0,h+.005,.891,1.653,.008,.009)
  }
  box('hoTevhid',0,2.879,.896,1.49,.266,.015)
  niche()
  canopy()
  light(0,.32,1.081,13,0xffdf9b,.46)
 })
}
