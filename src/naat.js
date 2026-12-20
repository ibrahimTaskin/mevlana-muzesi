// Local geometry in metres. The model axes match the semahane and east seki.
// Semazen gives stage rise and the front screen height. The number, width,
// depth and route of the steps are a local fit study against the southeast pier.
import {PI,tau,cos,sin,area,at,box,wall,rod,ball,cyl,block} from './geometry.js'
export const deckY=.076+1.65, meshHeight=.75
export const stepCount=10, run=.215, rise=1.65/stepCount
function tracery(m,x,y,z,w,h,r=.012){
 const point=(k,n,scale)=>[x+.5*w*scale*cos(tau*k/n),y+.5*h*scale*sin(tau*k/n),z]
 const line=(a,b)=>rod(m,a,b,r,r,5)
 for(let i=0;i<16;i++){
  const a=point(i,16,.285),b=point(i+.5,16,.68)
  for(const j of [0,1])line(point(i+j,16,.285),b)
  for(const j of [-1,1]){
   line(a,point(i+j,16,.913))
   line(b,point(2*i+1+j,32,1))
   const t=tau*(i+.5*j)/16
   line(point(i+.5*j,16,.68),point(i+.5*j,16,1/Math.max(Math.abs(cos(t)),Math.abs(sin(t)))))
  }
  for(const rad of [.28,.92])line(point(i,16,rad),point(i+1,16,rad))
 }
}
function weave(m,x,y,z,w,h,p){
 const n=Math.ceil((w+h)/p)
 for(let i=1;i<n;i++){
  const t=(w+h)*i/n
  const a=Math.max(0,t-h),b=Math.min(t,w)
  for(const s of [-1,1]){
   const pt=u=>[x+u-w/2,y+s*(t-u-h/2),z+s*.006]
   rod(m,pt(a),pt(b),.009,.009,5)
  }
 }
}
function frame(m,x,y,z,w,h,b,d){
 for(const s of [-1,1]){
  box(m,x+s*w/2,y,z,b,h+b,d)
  box(m,x,y+s*h/2,z,w,b,d)
 }
}

function screen(){
 const X=8.355,sep=.962,H=meshHeight
 at(X,deckY,-12.532,0,()=>{
  for(const sign of [-1,1]){
   const u=sign*sep/2
   frame('kiArmut',u,H/2,0,sep-.004,H-.056,.056,.082)
   frame('kiArmut',u,H/2,0,sep-.088,H-.125,.013,.103)
   tracery('kiArmut',u,H/2,0,sep-.101,H-.139,.009)
   frame('kiCeviz',u,H/2,.804,sep-.004,H-.062,.062,.086)
   tracery('darkCedar',u,H/2,.805,sep-.102,H-.119,.009)
   // The other end opens onto the return landing.
   if(sign<0)at(sign*sep,0,.396,PI/2,()=>{
    frame('kiCeviz',0,H/2,0,.779,H-.055,.055,.083)
    weave('kiCeviz',0,H/2,0,.726,H-.113,.089)
   })
   cyl('kiArmut',sign*sep,H+.05,0,.047,.101,.033,8)
   for(const [y,r,h] of [[.764,.055,.019],[.832,.043,.017],[.925,.051,.016]])
    cyl('kiArmut',sign*sep,y,0,r,h,r,16)
   ball('kiCeviz',sign*sep,H+.153,0,.055,.093,.055,10)
  }
 })
}
function base(){
 const cy=deckY-.036
 wall('kiCeviz',8.493,.698,-12,6.898,1.333,.673)
 // The east pier starts at x=11.702, z=-12.295.
 box('kiArmut',8.349,cy,-12.058,6.686,.072,1.106)
 for(const x of [5.083,6.077,7.071,8.065,9.059,10.053,11.047,11.872])
  box('kiCeviz',x,.868,-11.571,.099,1.59,.165)
 for(const y of [.157,.956,1.602])box('darkCedar',8.493,y,-11.556,6.968,.081,.146)
 for(let j=0;j<7;j++){
  const x=8.493+(j-3)*.988
  frame('darkCedar',x,1.281,-11.526,.894,.576,.043,.078)
  if(j<5)tracery('kiCeviz',x,1.281,-11.464,.834,.526,.009)
  else for(let a=0;a<3;a++)for(let b=0;b<2;b++){
   const u=x+(a-1)*.26,v=1.281+(b-.5)*.248
   box('inlaidWood',u,v,-11.531,.236,.222,.047)
   frame('darkCedar',u,v,-11.504,.238,.224,.019,.034)
  }
 }
 // Boarded panels below the lattice, with inset rails.
 for(let j=0;j<7;j++){
  const x=8.493+(j-3)*.988
  box('kiCeviz',x,.566,-11.592,.938,.742,.102)
  frame('kiCeviz',x,.566,-11.538,.875,.676,.019,.021)
 }
 box('darkCedar',8.493,.479,-12.463,6.943,.805,.171)
 for(let j=0;j<11;j++){
  const x=8.493+(j-5)*.63
  frame('kiCeviz',x,.875,-12.538,.63,1.396,.052,.091)
  weave('darkCedar',x,.875,-12.539,.583,1.355,.092)
 }
 for(const y of [.14,.864,1.602])box('darkCedar',8.493,y,-12.524,6.977,.102,.131)
}
function stairs(){
 const x=12.119,landing=-12.888,w=.799
 // L shaped return. Butt the two boards against the deck without overlaying it.
 box('kiCeviz',10.520,deckY-.053,-12.7495,2.344,.106,.277)
 box('kiCeviz',12.107,deckY-.053,-12.602,.83,.106,.572)
 for(const X of [9.552,11.111,12.441]){
  box('darkCedar',X,.848,-12.758,.091,1.545,.092)
  box('kiCeviz',X,.144,-12.758,.135,.128,.142)
  for(const s of [-1,1]){
   if((s<0&&X<10)||(s>0&&X>12))continue
   rod('kiCeviz',[X,1.186,-12.758],[X+.447*s,1.606,-12.758],.057,.057,6)
  }
 }
 block(10.520,-12.7495,2.344,.277)
 block(12.107,-12.602,.83,.572)
 for(let j=0;j<stepCount;j++){
  const z=landing-(j+.5)*run,y=deckY-j*rise
  box('kiArmut',x,y-.024,z,w,.048,run)
  box('kiCeviz',x,y-.5*rise-.024,z-.083,w-.05,rise-.048,.024)
  box('darkCedar',x,y-.027,z-.111,w+.004,.039,.034)
  if([0,4,9].includes(j))for(const side of [-1,1]){
   const u=x+side*.371
   box('darkCedar',u,y+.384,z,.044,.85,.044)
   ball('kiArmut',u,y+.836,z,.034,.055,.034,10)
  }
 }
 for(const side of [-1,1]){
  const u=x+side*.371
  for(const [dy,r] of [[.782,.027],[-.124,.069]])
   rod('kiCeviz',[u,deckY+dy,landing-.5*run],[u,deckY+dy-rise*(stepCount-1),landing-(stepCount-.5)*run],r)
 }
 // Carry the rail around the open outer edge, leaving the entrance clear.
 for(const X of [12.49,12.084,11.756]){
  box('kiCeviz',X,deckY+.378,-12.362,.042,.81,.042)
  ball('kiArmut',X,deckY+.84,-12.362,.032,.053,.032,10)
 }
 for(const [t,r] of [[.084,.023],[.399,.016],[.782,.027]]){
  rod('kiCeviz',[12.49,deckY+t,-12.362],[12.49,deckY+t,landing-.5*run],r)
  rod('kiCeviz',[11.756,deckY+t,-12.362],[12.49,deckY+t,-12.362],r)
 }
 block(x,landing-run*stepCount/2,w,run*stepCount)
}
export function naatMeasured(){
 area('nmKursu',base)
 area('nmGoz',screen)
 area('nmBasamak',stairs)
}
