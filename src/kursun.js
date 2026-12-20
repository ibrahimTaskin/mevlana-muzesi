// Exterior only. Dimensions are visual fits to the two aerial views, in model metres.
// The painted intrados, its windows and the visitor floor stay on their original axes.
import {PI,tau,sin,cos,at,ring,mat,box,arch,archBay,lathe,tor,finial} from './geometry.js'
import {gridSurface} from './decoration.js'

mat('kbKursun',0xffffff,.5,.38,'@kursun')
mat('kbKenar',0x677f90,.47,.42)
mat('kbSac',0xffffff,.56,.36,'@kursun')
mat('kbTas',0xfff6e6,.78,0,'white_sandstone_bricks',2.64)
mat('kbDizi',0xbd7558,.84)
mat('kbSove',0xdac7ad,.75)
const half=PI/8, slope=Math.tan(half)
const oct=a=>1/cos(a-Math.round(a/(2*half))*2*half)

// A circular meridian, with subtle pillowing across each sheet. Stop the
// raised folds beneath the crown collar instead of converging at a singularity.
export function cap(y,r,h,n,tip){
 const angle=2*Math.atan(h/r),R=(r*r+h*h)/(2*h)
 const steps=r>6?40:24
 const point=(a,t,offset)=>{
  const k=angle*(1-t),d=(R+offset)*sin(k)
  return [d*sin(a),y+h-R+(R+offset)*cos(k),d*cos(a)]
 }
 gridSurface('kbKursun',n*4,steps,(u,v)=>{
  const f=sin(u*n*PI)
  return point(tau*u,v*.996,.005*f*f*sin(PI*v))
 })
 ring(n,0,()=>{
  gridSurface('kbKenar',4,steps,(u,v)=>{
   const t=v*(1-tip*.21/r),k=angle*(1-t)
   const w=Math.min(.022,R*sin(k)*1.45/n)
   const a=w*(2*u-1)/(R*sin(k))
   return point(a,t,.037*sin(PI*u)-.004)
  })
 })
 tor('kbKenar',0,y,0,r,.042,false,n*3)
 lathe('kbKursun',0,y+h,0,[[.42,-.091],[.405,.008],[.29,.057],[.1,.16],[0,.163]].map(p=>p.map(d=>d*tip)),48)
 finial(0,y+h+.035,0,tip)
}

// Folded courses meet at a true mitre on each of the eight arrises.
function course(m,y,z,h,outer=z){
 ring(8,0,()=>gridSurface(m,1,1,(u,v)=>{
  const d=z+(outer-z)*v
  return [(2*u-1)*d*slope,y+h*v,d]
 }))
}
function eaves(y,r,base){
 course('kbSove',y-.31,base,.105,base+.061)
 course('kbKenar',y-.205,base+.061,.06,base+.108)
 course('kbKenar',y-.145,base+.108,.066)
 ring(8,0,()=>{
  gridSurface('kbSac',18,1,(u,v)=>{
   const a=(2*u-1)*half,d=(1-v)*(base+.108)/cos(a)+v*(r-.06)
   return [d*sin(a),y-.079+.086*v,d*cos(a)]
  })
  for(let i=-4;i<4;i++){
   const a=i*half/4,d=(base+.108)/cos(a)
   gridSurface('kbKenar',2,1,(u,v)=>{
    const k=d*(1-v)+v*r,t=a+.037*(u-.5)/k
    return [k*sin(t),y-.079+.086*v+.016*sin(PI*u),k*cos(t)]
   })
  }
 })
}

// The sheet covering the corners is open through the drum. Clip each seam
// against the octagon, including diagonal cuts close to the corners.
function deck(y,x,z,base){
 const corner=Math.atan2(x,z)
 const breaks=[0,half,corner,3*half,PI/2,5*half,PI-corner,7*half,PI]
 gridSurface('kbSac',16,1,(u,v)=>{
  const i=Math.round(u*16),a=breaks[i%8]+Math.floor(i/8)*PI,d=Math.min(x/Math.abs(sin(a)),z/Math.abs(cos(a)))
  const k=d*(1-v)+(base-.06)*oct(a)*v
  return [k*sin(a),y,k*cos(a)]
 })
 for(const side of [-1,1]){
  box('kbKenar',side*x,y-.038,0,.047,.093,2*z+.04)
  box('kbKenar',0,y-.038,side*z,2*x,.093,.047)
  for(let i=-Math.floor(x/.63);i<=x/.63;i++){
   const d=Math.abs(i*.63)
   const stop=d>base?0:Math.min(base,Math.SQRT2*base-d)
   if(z>stop)box('kbKenar',i*.63,y+.011,side*(z+stop)/2,.026,.026,z-stop)
  }
 }
}

export function hallRoof(y,mescit){
 const r=mescit?8.19:7.76, base=r+.268, top=3.224
 const inner=mescit?6.439:5.902, w=mescit?.976:.877
 at(0,y,0,0,()=>{
  deck(.21,mescit?8.5:8.78,8.78,base)
  course('kbSove',.165,base+.057,.183,base)
  ring(8,0,()=>{
   const span=base*slope*2,depth=base-inner
   for(const side of [-1,1]){
    box('kbTas',side*(span+w)/4,1.24,base-.108,(span-w)/2+.007,1.9,.219)
    box('kbSove',side*(w/2+.028),1.474,inner+depth/2,.061,1.51,depth+.025)
   }
   box('kbTas',0,.525,base-.108,w+.003,.45,.218)
   for(const level of [.732,2.223])box('kbSove',0,level,inner+depth/2,w,.048,depth+.08)
   archBay('kbTas',0,2.191,base-.108,span+.009,w,.329,.744,.219)
   arch('kbDizi',0,2.191,base+.009,w,.329,.104,.05,13,'kbSove')
   for(const side of [-1,1])box('kbSove',side*(w/2+.05),1.47,base+.012,.101,1.45,.068)
   // Recess the pierced screen slightly behind the stone surround.
   for(let row=0;row<8;row++)for(let col=-2;col<=2;col++){
    tor('kbSove',col*w*.183,.85+row*.176,base-.187,.086,.012,true,10)
   }
   box('kbSove',0,.706,base+.04,w+.34,.102,.202)
   // Narrow red bed joints and staggered headers beneath the cornice.
   for(let j=0;j<6;j++){
    const length=(span-w)/2-.106
    for(const side of [-1,1]){
     const mid=side*(span-length)/2
     box('kbDizi',mid,.482+j*.386,base+.003,length,.036,.01)
     for(let i=0;i<5;i++)box('kbDizi',mid+((i+.32+(j%2)*.39)/5-.5)*length,.675+j*.386,base+.004,.038,.35,.012)
    }
   }
   box('kbDizi',0,2.751,base+.004,span,.046,.016)
  })
  eaves(top,r,base)
  cap(top,r,mescit?5.41:5.91,mescit?72:64,.78)
 })
}

export function bayRoof(x,z){
 const east=x>0, north=z<0
 const r=east?(north?3.69:3.75):x===-17?(north?3.78:3.74):(north?3.68:3.82)
 const y=east?9.605:north?9.51:9.64,base=Math.min(r+.162,3.878)
 deck(8.814,4.25,4,base)
 course('kbTas',8.763,base,y-.31-8.763)
 eaves(y,r,base)
 cap(y,r,east?2.39:north?2.54:2.47,32,.48)
}

export function porticoRoof(i,z){
 const r=[2.89,2.925,2.94,2.895][i],base=2.994
 at(-25,0,z,0,()=>{
  if(i===0){
   // The lower Tilâvet vault is retained below this shared exterior roofline.
   for(const s of [-1,1]){
    box('kbTas',s*3.627,7.524,0,.361,2.029,6.26)
    box('kbTas',0,7.524,s*3.048,7.245,2.029,.17)
   }
  }
  deck(8.567,3.914,3.11,base)
  course('kbTas',8.532,base,.455)
  eaves(9.297,r,base)
  cap(9.297,r,i===0?2.16:2.095,28,.397)
 })
}

