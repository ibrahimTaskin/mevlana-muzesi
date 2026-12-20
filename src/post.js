import {cap} from './kursun.js'
// Shared by the museum and the inspection viewer. Dimensions follow the current bay. Önge documents the 8 tiers,
// 8-sided lantern and motifs. Counts per tier and heights are design estimates.
import {PI,tau,sin,cos,at,area,ring,box,rod,lathe,tor,mat} from './geometry.js'
import {gridSurface} from './decoration.js'
const pigments={postOchre:0xd0a872,postMoss:0x536547,postLake:0x9d4336,postSlate:0x446481,postCream:0xf0dabc,postInk:0x31364f,postWalnut:0x5e3827}
for(const [name,c] of Object.entries(pigments)) mat(name,c,.83)
mat('postPane',0xc7e0ef,.17,.012,'',1,.76,.24)
for(const [tag,image] of Object.entries({Bahar:'bahar',Palmet:'palmet',Rumi:'rumi',Zincir:'zincir'}))mat('post'+tag,0xffffff,.8,0,'@ps-'+image)
mat('postPetal',0xffffff,.8,0,'@ps-kirmizi')
mat('postTeal',0xffffff,.82,0,'@ps-mavi')
for(let l=0;l<8;l++)mat('postTier'+l,0xffffff,.84,0,'@ps-hucre')
const counts=[40,40,40,32,32,24,16,16]
const levels=[8.60,8.91,9.269,9.65,10.046,10.43,10.86,11.238,11.59]
const radius=[3.12,2.895,2.633,2.38,2.133,1.867,1.602,1.346,1.092]
const blends=[0,0,.12,.28,.48,.75,.92,1,1]
const mix=(x,y,t)=>x+(y-x)*t
// A shared boundary is sampled at 480 intervals, including all corners of
// the square and all eight arrises. Unequal cell counts must not open cracks.
function border(l,t){
 const b=blends[l],q=t*4,k=Math.floor(q),u=q-k-.5,a=k*PI/2,v=u*PI/2
 const z=1/Math.cos(v-PI/4*Math.round(v*4/PI))
 const x=mix(2*u,sin(v)*z,b),d=mix(1,cos(v)*z,b)
 // Fold the shared ledges around eight points, returning to an exact
 // octagon at the lantern. Keep the painted lips on the plaster itself.
 const star=1-4*Math.abs(8*t-Math.round(8*t))
 const relief=[0,.018,.03,.047,.082,.117,.129,.093,0][l]
 const f=l===8||l===0?0:Math.abs(sin(PI*(t*counts[l]+.5*(l%2))))
 const r=radius[l]+relief*star+.058*f
 return [(cos(a)*x+sin(a)*d)*r,levels[l]-.135*f,(-sin(a)*x+cos(a)*d)*r]
}
function patch(l,i,u,v){
 const t=(i+u)/counts[l]+(l%2)*Math.floor(240/counts[l])/480
 const p=border(l,t),q=border(l+1,t)
 const side=Math.abs(2*u-1),fold=(i+l)%2,throat=fold?.32:.53
 const shell=1-Math.max(0,side-throat)/(1-throat)
 const crown=Math.min(1,v*2.5,(1-v)*1.667)
 const uplift=crown*(.216*shell-.056*side)+.036*sin(PI*v)*(1-side)
 // One inset rectangle per cell in the paint atlas, no detached linework.
 const col=(i+2*l)%4,row=(l>=6?2:0)+l%2
 return [mix(p[0],q[0],v),mix(p[1],q[1],v)+uplift,mix(p[2],q[2],v),
  (col+.025+.95*u)/4,1-(row+.975-.95*v)/4]
}
function tiers(){
 for(let l=0;l<8;l++){
  const n=counts[l]
  for(let i=0;i<n;i++){
   gridSurface('postTier'+l,480/n,10,(u,v)=>patch(l,i,u,v))
  }
 }
 // Four spaced pendants per side, leaving a clear margin at each corner.
 ring(4,0,()=>{
  for(let i=0;i<4;i++){
    const sides=i%2?8:4
    at((i-1.5)*1.56,8.43,3.098,0,()=>{
     function fan(a,v,flute,lip=0){
      const r=(.072+.491*(1-Math.sqrt(1-v*v)))*(1-.072*flute)+lip
      const z=r*.9*sin(a)
      return [r*cos(a),.095*v-.54*v*z,z]
     }
     for(let j=0;j<sides;j++)gridSurface(j%2?'postPetal':'postTeal',5,8,(u,v)=>{
      return fan(PI*((u+j)/sides+1),v,sin(PI*u))
     })
     for(let j=0;j<=sides;j++)gridSurface('postOchre',4,8,(u,v)=>{
      return fan(PI*(j/sides+1)+(u-.5)*.038,v,0,.002)
     })
     lathe('postLake',0,-.058,-.022,[[.001,0],[.074,.021],[.076,.055],[.07,.068]],16)
     // Follow the fan perimeter up to the neighbouring cells, keeping
     // the folded facets in front of the plaster even at the spring.
     for(const [id,lo,hi] of [['postOchre',0,.019],['postLake',.019,.037],['postCream',.037,.61]]){
      gridSurface(id,sides*5,1,(u,v)=>{
       const [x,y,z]=fan(PI*(u+1),1,Math.abs(sin(PI*u*sides)))
       return [x,y+mix(lo,hi,v),z]
      })
     }
     gridSurface('postOchre',sides*5,1,(u,v)=>{
      const [x,y,z]=fan(PI*(u+1),0,Math.abs(sin(PI*u*sides)))
      return [x,y,z*(1-v)]
     })
    })
  }
 })
}
function pendant(){
 for(const [k,r] of [.239,.196,.139].entries()){
  ring(8,r,()=>{
   gridSurface(k%2?'postOchre':'postCream',6,6,(u,v)=>[(u-.5)*.85*r,-k*.15-.24*v+.136*Math.abs(2*u-1),.071*sin(PI*u)-.047*v])
   for(const s of [-1,1])rod('postLake',[0,-k*.15-.239,.027],[s*.425*r,-k*.15-.102,-.041],.014,.008,6)
  },k*PI/8)
 }
 lathe('postWalnut',0,-.845,0,[[0,0],[.06,.07],[.038,.119],[.089,.18],[.054,.24],[.146,.32],[.111,.6],[.009,1.2]],16)
 tor('gold',0,-.53,0,.137,.014)
}
function lantern(){
 // Open passages through the eight masonry faces. Thin glass stands apart
 // from the reveals so the tests can trace them independently.
 ring(8,1.162,()=>{
  const w=.966,y=11.59,h=1.34,hw=.292,b=.225,head=.839
  box('postCream',0,y+b/2,0,w,b,.166)
  box('postCream',0,y+h-.075,0,w,.15,.166)
  for(const s of [-1,1]){
   box('postCream',s*(hw+w/2)/2,y+h/2,0,w/2-hw,h,.166)
   box('postMoss',s*(hw+.042),y+(head+b)/2,-.09,.022,head-b,.014)
   box('postLake',s*(hw+.078),y+(head+b)/2,-.09,.012,head-b,.014)
  }
  const arc=u=>[hw*cos(PI*u),y+head+hw*sin(PI*u)]
  for(const s of [-1,1])gridSurface('postCream',24,1,(u,v)=>{
   const [x,k]=arc(u)
   return [x,mix(k,y+h-.139,v),s*.083]
  })
  gridSurface('postCream',24,1,(u,v)=>[...arc(u),.083-.166*v])
  gridSurface('postZincir',64,1,(u,v)=>{
   const r=hw+.016+.081*v
   return [r*cos(PI*u),y+head+r*sin(PI*u),-.099,u*.5,v]
  })
  for(const s of [-1,1]){
   gridSurface('postZincir',32,1,(u,v)=>[s*(hw+.016+.081*v),y+b+u*(head-b),-.099,u*.3125,v])
   box('trim',s*(hw+.118),y+.67,.101,.023,1.283,.057)
  }
  gridSurface('postPane',24,1,(u,v)=>{
   const [x,k]=arc(u)
   return [x,mix(y+b,k,v),.034]
  })
  gridSurface('postZincir',32,1,(u,v)=>[(u-.5)*w,y+.077+.117*v,-.096,u*.5,v])
  box('trim',0,11.625,-.028,w+.049,.09,.237)
  box('trim',0,12.902,0,w+.048,.086,.236)
  for(let j=0;j<7;j++){
   const a=j*PI/12
   box('postCream',0,11.59-.053*cos(a),-.041-.103*sin(a),w+.035,.029,.069)
  }
 })
 cap(12.982,1.396,.976,16,.309)
 gridSurface('postRumi',96,28,(u,v)=>{
  const a=u*tau,t=v*PI/2,r=1.271*sin(t)
  return [r*sin(a),12.91+.825*cos(t),r*cos(a),.5+.497*sin(t)*sin(a),.5+.497*sin(t)*cos(a)]
 })
}
function cornice(){
 // Taper each side to its mitred corner. Span the spandrels, keeping all
 // painted edges within the narrowest 3.45 m half-bay at the south arch.
 ring(4,3.12,()=>{
  box('postCream',0,8.583,.656,8.526,.166,.986)
  box('postCream',0,8.636,.077,6.57,.065,.191)
  gridSurface('postBahar',96,12,(u,v)=>{
   const r=.168*(1-cos(PI*v/2))-.018
   return [(u*2-1)*(3.12+r),8.606-.21*sin(PI*v/2),r,u*2.5+.125,1-v]
  })
  gridSurface('postPalmet',144,2,(u,v)=>{
   const r=.15+.148*v
   return [(u*2-1)*(3.12+r),8.396,r,u*3,v]
  })
  box('postCream',0,8.458,.28,6.856,.119,.224)
  box('postLake',0,8.391,.302,6.862,.018,.014)
  box('postSlate',0,8.416,.339,6.868,.017,.023)
  // Cover the joint between the square footing and the starts of the arches.
  box('postCream',0,8.468,.397,7.111,.132,.149)
 })
}
export function postVault(){
 area('post',()=>at(0,0,-8,0,()=>{
  // Plaster on the south face of the wall shared with the semahane.
  // Stop short of the opening on the east, and split the upper painted trim.
  box('gesso',-1.84,4.235,-3.678,5.21,8.38,.058)
  for(const [y,h,m] of [[.153,.185,'blackStone'],[.312,.121,'marble']])box(m,-1.84,y,-3.642,5.21,h,.032)
  // Return the painted lines into the reveal. No free end above the arch.
  for(const [x,y,w] of [[.701,5.196,.024],[.628,5.285,.018]]){
   const end=5.13+3.1*Math.sqrt(1-((x/3.48+.45)/1.45)**2)/.950624+.012
   box('postSlate',(x-3.5)/2,y,-3.647,x+3.5+w,w,.006)
   box('postSlate',x,(y+end)/2,-3.647,w,end-y,.006)
  }
  cornice()
  tiers()
  for(const x of [-1.183,1.183])for(const z of [-1.183,1.183])at(x,10.756,z,0,pendant)
  lantern()
  // The exterior shell and the four fasciae share the same tapered perimeter.
  function roof(t,v){
   const foot=border(0,t),b=border(8,t)
   const x=foot[0]*4.067/3.12,z=foot[2]*3.962/3.12
   // Flow from the original rectangular fascia into a round shoulder
   // before the last fold turns into the octagonal lantern sill.
   const a=t*tau-PI/4, k=Math.min(1,v*5),f=k*k*(3-2*k)
   const d=3.91*Math.cos(v*PI/2)
   const q=1-cos(v*PI/2)
   return [mix(x,d*sin(a)+q*b[0]*1.103,f),9.018+2.71*sin(v*PI/2),mix(z,d*cos(a)+q*b[2]*1.103,f)]
  }
  gridSurface('kbKursun',480,36,roof)
  for(let i=0;i<4;i++){
   gridSurface('postCream',16,1,(u,v)=>{
    const [x,y,z]=roof((i+u)/4,0)
    return [x,8.64+v*(y-8.64),z]
   })
   for(let j=0;j<12;j++){
    const t=(i+j/12)/4
    gridSurface('kbKenar',5,36,(u,v)=>{
     const a=t*tau-PI/4,d=.021*sin(PI*u)
     const [x,y,z]=roof((t+.0013*(u-.5)+1)%1,v)
     return [x+d*sin(a),y+d,z+d*cos(a)]
    })
   }
  }
  box('iron',0,11.837,0,2.173,.044,.051)
  for(const side of [-1,1])box('iron',0,11.837,side*.556,.05,.044,1.061)
 }))
}
