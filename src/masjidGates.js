import {PI,tau,at,box,wall,arch,column,rod,tor,ball,cyl,lathe,block,light,area,sin,cos} from './geometry.js'
import {gridSurface} from './decoration.js'
import {windowTrim} from './mescitRoof.js'
function leaf(x,w,z,h=2.95){
 at(x,.093,z,0,()=>{
  box('darkCedar',0,h/2,0,w,h,.107)
  for(const sign of [-1,1]){
   const t=.061*sign
   for(const [y,k] of [[.478,.617],[1.381,.958],[2.273,.527]]){
    box('inlaidWood',0,y,t,w-.18,k,.021)
    for(const a of [-1,1]){
     box('brass',a*(w/2-.077),y,t*1.26,.018,k+.03,.01)
     box('brass',0,y+a*(k/2+.014),t*1.26,w-.147,.018,.01)
    }
   }
   for(const y of [.842,1.947,2.661]){
    box('patina',0,y,sign*.088,w-.073,.065,.018)
    for(let j=-2;j<=2;j++)ball('brass',j*.139,y,sign*.099,.019,.019,.015,6)
   }
   tor('patina',.23,1.228,sign*.127,.076,.014,true,16)
  }
 })
}
function aperture(x,z,w,d,h=3.21){
 for(const s of [-1,1]){
  at(x+s*(w/2-.023),0,z+d/2-.1,-s*PI/2,()=>leaf(-s*.42,.84,0))
  wall('marble',x+s*(w/2+.098),h*.5,z,.196,h,d+.042)
 }
 // A low segmental arch with interlocked light and grey voussoirs.
 for(let j=0;j<13;j++)gridSurface(j%2?'coolMarble':'marble',4,3,(u,v)=>{
  const f=((j+u)/13-.5)*2+.014*sin(v*PI*2)
  return [x+f*(w/2+.244*v),h-.338+.332*Math.sqrt(1-.87*f*f)+v*.24,z+d*.5+.036]
 })
 box('marble',x,h+.075,z,w+.69,.325,d+.033)
}
function portal(){
 // Faces west. A 4.65 × 8.10 m frame with a recessed vault on its courtyard face.
 box('marble',0,6.255,-.865,4.65,3.891,.33)
 box('marble',0,8.096,-.342,4.63,.207,1.181)
 for(const s of [-1,1])box('marble',s*1.835,6.046,.068,.98,4.229,.494)
 for(const s of [-1,1]){
  wall('marble',s*1.827,2.067,.07,.996,3.93,.511)
  for(let i=0;i<5;i++)box(i%2?'cut':'marble',s*(2.301-i*.089),4.148-.043*i,.195+.02*i,.083,8.09-.086*i,.138)
  at(s*1.332,.1,.156,0,()=>{
   lathe('marble',0,0,0,[[0,0],[.171,0],[.147,.224],[.069,.366],[.084,.427],[.084,2.922],[.163,3.149],[.108,3.276],[.156,3.375],[0,3.375]],18)
   for(const y of [.24,.44,2.91,3.288])tor('coolMarble',0,y,0,.114,.021,false,20)
  })
  at(s*1.289,0,-.45,-s*PI/2,()=>{
   box('coolMarble',0,1.268,0,.617,1.654,.076)
   arch('marble',0,2.061,.037,.628,.417,.083,.066)
   box('cut',0,.444,.041,.72,.129,.146)
   for(let j=-2;j<=2;j++)box('marble',j*.106,1.278,.042,.102,1.566,.104-.024*Math.abs(j))
  })
 }
 for(let j=0;j<5;j++)box(j%2?'cut':'marble',0,8.156-j*.09,.195+.02*j,4.637-.177*j,.084,.131)
 box('marble',0,3.886,-.895,2.702,1.428,.234)
 for(let k=0;k<13;k++)gridSurface(k%2?'coolMarble':'marble',8,4,(u,v)=>{
  const t=(k+u)/6.5-1,f=t+.018*sin(v*tau)*(1-t*t)
  return [f*(.948+v*.242),2.818+.427*Math.sqrt(1-.97*f*f)+v*.374,-.708+v*.005]
 })
 for(const s of [-1,1])box('marble',s*1.375,4.054,-.477,.11,7.908,1.19)
 box('coolMarble',0,3.984,-.748,2.163,.578,.06)
 box('marble',0,3.984,-.712,2.009,.477,.023)
 for(const s of [-1,1])wall('marble',s*1.135,1.676,-.935,.521,3.152,.325)
 for(let k=0;k<7;k++){
  const n=13-2*k,sz=2.684/13
  for(let j=0;j<n;j++){
   const x=(j-(n-1)/2)*sz,z=.113-.69*(1-k/7)*sin(PI*(j+.5)/n)
   at(x,4.298+k*.408,z,0,()=>{
    gridSurface('marble',8,4,(u,v)=>[(u-.5)*sz,.465*v+.098*Math.abs(2*u-1)*(1-v),.147*v-.134*sin(PI*u)*sin(v*PI)])
    for(const s of [-1,1])rod('cut',[0,0,0],[s*sz/2,.094,0],.019,.026,6)
    box('marble',0,.414,-.204,sz+.005,.083,.644)
   })
  }
 }
 for(const s of [-1,1])lathe('marble',s*1.198,4.23,.156,[[0,-.394],[.081,-.268],[.078,-.177],[.12,-.042],[.063,.057],[0,.057]],12)
 light(0,5.74,1.586,178,0xffebd2,.842)
}
// Place the west and north openings in a wall whose inside is z=0.
// Openings reach the outside masonry. Only the blocked upper window is filled.
function externalWall(width,depth,west){
 const spans=west?[[-4.012,1.25],[.24,1.81],[4.071,1.25]]:[[-3.85,1.277],[3.85,1.277]]
 let last=-width/2
 function solid(x,w,lo,top){
  if(top<=lo||w<=0)return
  wall('stone',x,(top+lo)/2,-depth/2,w,top-lo,depth)
  box('gesso',x,(top+lo)/2,.012,w,top-lo,.026)
 }
 for(const [x,w] of spans){
  const lo=last,hi=x-w/2
  if(west&&(x===.24||x>1)){
   const side=x===.24?-1:1,edge=.24+side*1.143
   const a=side<0?lo:lo+.476,b=side<0?hi-.476:hi
   solid((a+b)/2,b-a,0,11.45)
   wall('stone',edge,4.066,-.466,.479,8.132,.932)
   box('gesso',edge,4.066,.012,.479,8.132,.026)
   solid(edge,.479,8.132,11.45)
  }else solid((lo+hi)/2,hi-lo,0,11.45)
  last=x+w/2
  const door=west&&x===.24
  const blind=west&&x<0
  if(door){
   for(const s of [-1,1]){
    const dx=s*(w/2+.191)+x
    // The jambs flare towards the courtyard.
    box('marble',dx,1.622,-depth*.301,.371,3.233,depth*.61)
   }
   // Leave a full-depth reveal on the courtyard side for the carved portal.
   box('gesso',x,5.728,-.422,w,4.835,.873)
   solid(x,w,8.132,11.45)
   aperture(x,-.443,w,.913)
   arch('cut',x,3.396,.042,1.908,.916,.106,.074)
   box('redCrest',x,4.686,.046,2.13,.793,.049)
   area('tacKapi',()=>at(x,0,-depth,PI,portal))
  }else{
   solid(x,w,0,.819);solid(x,w,3.016,5.149)
   solid(x,w,blind?5.149:7.644,11.45)
   box('pane',x,1.917,-depth*.772,w,2.197,.026)
   for(const s of [-1,1])box('darkCedar',x+s*(w/2-.048),1.915,-.112,.092,2.339,.273)
   for(const h of [.804,3.046])box('darkCedar',x,h,-.084,w+.182,.125,.293)
   for(let i=-3;i<=3;i++)rod('patina',[x+i*.167,.812,-depth+.076],[x+i*.167,3.012,-depth+.076],.014,.014,6)
   for(let i=0;i<11;i++)box('patina',x,.915+.19*i,-depth+.074,w,.02,.019)
   arch('agedOchre',x,3.108,.046,w,.432,.053,.044)
   box('redCrest',x,3.834,.038,w+.179,.578,.017)
   at(x,0,0,0,()=>windowTrim(w,2.49,6.396,.073,blind))
   if(!blind)at(x,0,-depth,PI,()=>windowTrim(w,2.49,6.396,.024))
   if(!blind)light(x,5.914,.539,169,0xd9ebff,1.158,'window')
  }
 }
 solid((last+width/2)/2,width/2-last,0,11.45)
 box('cut',0,11.41,-depth+.023,width+.115,.26,.341)
}
function screen(x,w,y,z,h){
 const n=Math.floor(w/.126)
 for(let i=0;i<=n;i++){
  const dx=x+(i/n-.5)*w
  rod('patinatedSilver',[dx,y,z],[dx,y+h,z],.015,.015,6)
  if(i%2===0&&i<n-1){
   tor('brass',dx+w/n,y+h-.252,z,.108,.012,true,10)
   tor('brass',dx+w/n,y+.207,z,.108,.012,true,10)
  }
 }
 for(const t of [0,.35,h-.417,h])box('brushed',x,y+t,z,w+.037,.046,.078)
 for(const s of [-1,1])box('brass',x+s*w/2,y+h*.5,z,.048,h,.082)
}
// Common eastern boundary of the masjid. Heights reference the semahane
// floor. Preserve the north doorway and its existing leaves.
function common(x,w,d,gate){
 const sill=.076+1.33,top=sill+2.10
 const loc=4.92,a=x-w/2,b=x+w/2
 const strip=(l,r)=>{
  const u=(l+r)/2,span=r-l
  wall('marble',u,sill/2,d,span,sill,.419)
  box('coolMarble',u,sill-.052,d,span,.104,.498)
  const n=Math.max(2,Math.round(span/.134))
  for(let i=0;i<=n;i++){
   const dx=l+.025+(span-.05)*i/n
   rod('iron',[dx,sill,d],[dx,top-.04,d],.015,.015,8)
   for(const t of [.22,1.67])box('brass',dx,sill+t,d,.042,.057,.042)
   if(i<n&&i%2===0)tor('brass',dx+(span-.05)/(2*n),top-.216,d,.057,.008,true,14)
  }
  for(const t of [.045,.368,1.846,2.077])box('brushed',u,sill+t,d,span,.046,.069)
  for(const t of [-1,1])box('brass',u+t*(span/2-.025),sill+1.05,d,.051,2.1,.082)
 }
 if(!gate)return strip(a,b)
 aperture(loc,d,1.506,.84,2.676)
 strip(a,loc-.949);strip(loc+.949,b)
 for(let i=-6;i<=6;i++)box('iron',loc+i*.144,3.187,d,.023,.603,.037)
 box('brushed',loc,top-.023,d,1.898,.046,.071)
 block(loc-.83,d,.134,.87);block(loc+.83,d,.134,.87)
}
function arcade(d,w,east){
 const L=w/2,span=L-1.36
 const direction=east?1:-1
 wall('whiteAshlar',0,5.766,d,1.36,11.532,1.335)
 for(const side of [-1,1]){
  const x=side*L*.5,gate=side===direction
  wall('whiteAshlar',side*L,5.766,d,1.36,11.532,1.335)
  arch('whiteAshlar',x,5.024,d,span,3.634,0,1.335,1,'whiteAshlar',6.508)
  for(const s of [-1,1])arch('cut',x,5.022,d+s*.677,span,3.639,.13,.034)
  for(const y of [4.827,5.091])box('darkCedar',x,y,d,span+.12,.147,.197)
  if(east){common(x,span,d,gate);continue}
  if(gate){
   const loc=-5.114
   const edge1=x-span/2,edge2=x+span/2
   aperture(loc,d,1.506,.84,2.676)
   for(const [a,b] of [[edge1,loc-.858],[loc+.858,edge2]])if(b>a){
    wall('marble',(a+b)/2,1.462,d,b-a,2.924,.811)
    box('inlaidWood',(a+b)/2,1.52,d-.413,b-a-.067,2.5,.035)
   }
   box('marble',x,2.931,d,span,.277,.856)
   screen(x,span,3.06,d,1.732)
   block(loc-.83,d,.134,.87);block(loc+.83,d,.134,.87)
  }else{
   const h=2.118
   wall('gesso',x,h/2,d,span,h,.419)
   for(let k=-2;k<=2;k++){
    const dx=x+k*.941
    arch('cut',dx,1.36,d-.228,.83,.566,.047,.051)
    for(const s of [-1,1])box('cut',dx+s*.434,.879,d-.228,.045,1.01,.042)
   }
   screen(x,span,h,d,4.795-h)
  }
 }
}
export function walls(){
 area('mesDuvar',()=>{
  at(-6.4,0,0,PI/2,()=>externalWall(17.5,1.889,true))
  at(0,0,-6.85,0,()=>externalWall(14.78,1.889,false))
  arcade(7.714,12.82,false)
  at(0,0,0,PI/2,()=>arcade(7.308,13.909,true))
  // Close the depth behind the arches, keep the three splayed doorways open.
  box('stone',7.998,10.11,0,1.103,2.826,17.5)
  box('stone',0,10.089,8.493,16.59,2.748,.657)
  box('stone',7.425,10.29,-7.985,2.182,2.514,1.401)
  box('stone',7.475,10.061,7.71,2.165,2.943,1.984)
  wall('whiteAshlar',7.427,4.537,-7.985,2.182,9.074,1.401)
  wall('whiteAshlar',7.475,4.309,7.71,2.165,8.618,1.984)
 })
}
