// Kubbe-i Hadrâ. Exterior profile registered to the 2008 north–south section.
// Rows are reconstructed from the published total and the 2025 roof photograph.
// They do not represent an itemized inventory of the original tiles.
import * as T from 'three'
import {mat,add,PI,tau,sin,cos,box,at,area,cyl,tor,rod,ball,ring,lathe,survey} from './geometry.js'
import {gridSurface} from './decoration.js'
const toRad=tau/16,half=toRad/2
const eave=19.13,peak=25.76,shoulder=18.87
const lower=12.786
const bands=[9,9,9,9,9,8,8,8,7,7,7,6,6,6,5,5,5,5,4,4,4,4,3,3,3,3,2,2,1,1]
mat('glaze',0xffffff,.31,.023,'@glaze')
mat('khorasan',0xaabeb3,.87)
mat('inscriptionA',0xffffff,.28,.017,'@inscriptionA')
mat('inscriptionB',0xffffff,.28,.017,'@inscriptionB')
mat('gilding',0xffbf59,.245,.865)
mat('gildingDark',0xab641c,.397,.825)
mat('porcelain',0xf4eee0,.31,.02,'marble_01',1.63)
mat('hadraBrick',0xc0835b,.94,0,'sandstone_blocks_05',2.19)
const q=3.18*sin(half),zEdge=3.18*cos(half),sag=3.34-zEdge
const r=(q*q+sag*sag)/(2*sag),vAngle=Math.asin(q/r)
// Local arc length is uniform. Adjacent flutes meet along a narrow valley.
function arc(f,u,y,scale=1,lift=0,plain=false){
 const a=f*toRad,b=(2*u-1)*vAngle
 const x=plain?(2*u-1)*q*1.083:r*sin(b)
 const z=plain?zEdge*1.083:3.34-r*(1-cos(b))
 const r0=Math.hypot(x,z),k=scale+lift/r0
 return [(z*sin(a)+x*cos(a))*k,y,(z*cos(a)-x*sin(a))*k]
}
function body(f,u,y,d){return arc(f,u,y,1,d)}
function foot(f,u,y,d){return arc(f,u,y,1,d,true)}
function cone(f,u,y,d){
 const k=(peak-y)/(peak-eave)
 return arc(f,u,y,.0605+.9395*k,d)
}
function bead(rows,m='porcelain'){
 for(let f=0;f<16;f++)gridSurface(m,20,rows.length-1,(u,v)=>{
  const [y,k]=rows[Math.round(v*(rows.length-1))]
  return arc(f,u,y,k)
 })
}
function profile(m,pts,n=48){lathe(m,0,0,0,pts,n)}
// Indexed islands keep the edges rounded, even under raking light. The ceramic
// surface sits above a continuous mortar shell. An atlas avoids per-tile calls.
function course(fn,y0,y1,counts,type='body'){
 const mortarU=type==='base'?1:24
 const n=counts.length,letters=type==='inscription'
 const masks=['inscriptionA','inscriptionB']
 let total=0
 for(let f=0;f<16;f++){
  const m=letters?masks[Math.floor(f/8)]:'glaze'
  const pos=[],uv=[],idx=[]
  gridSurface('khorasan',mortarU,1,(u,v)=>fn(f,u,y0+(y1-y0)*v,-.006))
  for(let j=0;j<n;j++){
   const count=counts[j],h=(y1-y0)/n,base=y0+j*h
   const s=type==='cone'?.0605+.9395*(peak-base-h*.5)/(peak-eave):1
   const w=(type==='base'?1.344:2*r*vAngle)*s/count
   const g=Math.min(.043,.0029/w),gy=.0029/h
   for(let tile=0;tile<count;tile++){
    const k=pos.length/3,key=(f*47+j*37+tile*13+j*tile*3)%64
    const a=[g,g*2.5,.5,1-g*2.5,1-g],b=[gy,gy*2.5,.5,1-gy*2.5,1-gy]
    const bow=.00072+.00049*cos(key*1.424)
    for(let l=0;l<5;l++)for(let i=0;i<5;i++){
     const u=(tile+a[i])/count,v=(j+b[l])/n
     const edge=i===0||l===0||i===4||l===4
     const d=edge?-.0035:bow*sin(PI*a[i])*sin(PI*b[l])+.00042*cos(key+.13)
     pos.push(...fn(f,u,base+h*b[l],d))
     if(letters)uv.push(((f%8)+u)/8,v)
     else uv.push((key%8+.021+.958*a[i])/8,(Math.floor(key/8)+.021+.958*b[l])/8)
     if(l&&i){const p=k+l*5+i;idx.push(p-6,p-5,p,p-6,p,p-1)}
    }
    total++
   }
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  geo.setIndex(idx);geo.computeVertexNormals();add(geo,m)
 }
 return total
}
function base(){
 for(let i=0;i<4;i++)at(0,0,0,i*PI/2,()=>box('stone',0,9.557,4.055,8.62,2.36,.51))
 // The throat is left open so that the interior vault can rise into the drum.
 for(let n=0;n<4;n++)at(0,0,0,n*PI/2,()=>{
  box('limestoneEdge',0,10.677,4.137,8.84,.137,.562)
  box('porcelain',0,10.756,4.191,8.936,.072,.554)
  gridSurface('lead',24,6,(u,v)=>{
   const x=(2*u-1)*4.44,t=Math.atan2(x,4.44)
   const h=3.43/Math.cos(t-Math.round(t/toRad)*toRad)
   return [x*(1-v)+h*sin(t)*v,10.791+1.863*Math.pow(v,1.28),4.44*(1-v)+h*cos(t)*v]
  })
  // Tapered strips over the square to sixteen-sided transition.
  for(let j=-3;j<4;j++){
   const a=j*PI/16,h=3.43/Math.cos(a-Math.round(a/toRad)*toRad)
   const p=t=>[Math.tan(a)*4.44*(1-t)+h*sin(a)*t,10.795+1.863*t**1.28,4.44*(1-t)+h*cos(a)*t]
   for(let i=0;i<6;i++)rod('zinc',p(i/6),p((i+1)/6),.016)
  }
 })
 for(const [y,rad,h,top] of [[12.647,3.482,.092,3.519],[12.723,3.519,.076,3.43],[12.782,3.455,.058,3.455],[13.982,3.457,.061,3.554],[14.044,3.565,.075,3.57]]){
  for(let k=0;k<16;k++)at(0,0,0,k*toRad,()=>{
   gridSurface('porcelain',1,3,(u,v)=>{
    const [r,b]=[[2.52,-.5],[rad,-.5],[top,.5],[2.52,.5]][Math.round(v*3)]
    return [(2*u-1)*r*sin(half),y+h*b,r*cos(half)]
   })
  })
 }
 // Interior skin visible between the two coverings in a sectional view.
 profile('hadraBrick',[[2.46,11.764],[2.46,13.072],[2.544,13.18],[2.544,18.853],[2.621,18.874],[.115,23.811],[0,23.894]],64)
 profile('hadraBrick',[[0,13.989],[.518,13.829],[1.111,13.443],[1.47,12.955],[1.809,12.156],[2.508,11.764]],64)
}
mat('limestoneEdge',0xe5d4bb,.84,0,'white_sandstone_bricks',2.46)
function finial(){
 area('hadraAlem',()=>at(0,peak,0,0,()=>{
  profile('gilding',[[.005,-.065],[.216,-.065],[.219,.026],[.189,.156],[.077,.247],[.047,.315],[.047,2.018],[.083,2.043],[0,2.079]])
  ring(16,0,()=>{
   gridSurface('gilding',8,8,(u,v)=>{
    const a=(u-.5)*toRad,r=.086+.115*Math.cos(v*1.546)+.02*sin(PI*u)
    return [r*sin(a),-.025+.229*sin(v*1.38),r*cos(a)]
   })
  })
  tor('gildingDark',0,-.044,0,.211,.017)
  for(const [y,w,h] of [[.324,.107,.097],[.556,.18,.143],[.783,.11,.096],[1.07,.17,.19],[1.407,.098,.092],[1.614,.172,.137]]){
   ball('gilding',0,y,0,w,h,w,32)
   for(const s of [-1,1])tor('gildingDark',0,y+s*h*.949,0,.069,.011,false,32)
  }
  // Open tapering crescent and the raised Mevlevi sikke.
  at(0,2.003,0,.089,()=>{
   const point=t=>[.189*sin(t),-.206*cos(t),0]
   for(const sign of [-1,1])for(let j=0;j<22;j++){
    const r=t=>.049-.047*Math.pow(t,1.32)
    rod('gilding',point(sign*2.779*j/22),point(sign*2.779*(j+1)/22),r(j/22),r((j+1)/22),12)
   }
   cyl('gilding',0,.009,0,.079,.229,.052,32)
   ball('gilding',0,.121,0,.052,.021,.052,20)
   tor('gildingDark',0,-.092,0,.078,.011)
   ball('gilding',0,.187,0,.026,.057,.024)
  })
 }))
}
export function hadra(){
 base()
 const counts={}
 area('hadraBase',()=>{counts.foot=course(foot,lower,13.98,Array(8).fill(9),'base')})
 area('hadraBody',()=>{
  counts.body=course(body,14.08,18.067,Array(26).fill(9))
  counts.border=course(body,18.067,18.119,[9])+course(body,18.785,shoulder,[9])
 })
 area('hadraBelt',()=>{counts.belt=course(body,18.119,18.785,Array(5).fill(9),'inscription')})
 area('hadraLip',()=>{
  bead([[18.834,.941],[18.834,1.002],[18.87,1.006],[18.895,1.024],[18.938,1.031],[18.96,1.045],[19.065,1.049],[19.087,1.069],[19.114,1.07]])
  bead([[19.099,1.065],[19.121,1.078],[19.153,1.075],[19.162,.965]],'zinc')
  bead([[18.947,1.04],[18.958,1.048],[18.977,1.047]],'limestoneEdge')
 })
 area('hadraCone',()=>{counts.cone=course(cone,eave,peak,bands,'cone')})
 finial()
 survey.hadra.flutes=16
 survey.hadra.tileEstimate=counts
}
