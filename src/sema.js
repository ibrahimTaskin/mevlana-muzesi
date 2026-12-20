import {hallRoof} from './kursun.js'
import * as T from 'three'
import {ceiling,add,area,at,mat,box,cyl,tor,shell,arch,PI,tau,sin,cos,light} from './geometry.js'
import {gridSurface} from './decoration.js'
import {chandelier} from './tilavet.js'
for(const name of ['hatayi0','hatayi1','pendantive','semaDome'])mat(name,0xffffff,.812,0,'@'+name)
const radius=11.05/2,height=5.27
mat('khSema',0xffffff,.81,0,'@kh-sema')
mat('smKemer',0xf8f3e9,.92,0,'@sm-kemer')
// Separate the 17.50 m hall from the 11.57 x 11.93 m central sema floor.
export function danceFloor(){
 area('semaMeydan',()=>{
  box('cedar',0,.084,0,11.57,.014,11.93)
  for(const s of [-1,1]){
   box('darkCedar',0,.094,5.937*s,11.571,.009,.059)
   box('darkCedar',5.754*s,.094,0,.059,.009,11.931)
  }
 })
}
function corner(h,sx,sz){
 const edge=(u,v)=>{
  const a=u*PI/2,x=sin(a),z=cos(a),k=Math.max(x,z)
  const t=Math.min(z,x)/k
  const bottom=7.63+4.69*Math.sqrt(Math.max(0,1-((t+.45)/1.45)**2))/.950624
  const r=(1-v)/k
  const X=x*(r*5.785+v*5.51),Z=z*(r*5.965+v*5.51),Y=bottom+v*(h-bottom)-.071*sin(PI*v)
  // Lay out the winding and the vertical arc in metres. Stretching one
  // square over the changing height crushed the pattern near each crown.
  const along=(X-Z)*Math.SQRT1_2,up=(Y-7.63)*.905+(11.75-X-Z)*.303
  return [sx*X,Y,sz*Z,along/5.8+.5,up/5.8]
 }
 gridSurface('pendantive',48,14,edge)
 for(const [m,start,end] of [['gesso',0,.133],['clay',.133,.162],['trim',.162,.195],['patina',.195,.228]])gridSurface(m,48,1,(u,v)=>{
  const a=edge(u,0),b=edge(u,1)
  const t=(start+v*(end-start))/Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2])
  const p=edge(u,t)
  p[1]-=.013;p[0]*=.998;p[2]*=.998
  return p
 })
}
function windows(h){
 for(let j=0;j<8;j++)at(0,h,0,j*PI/4,()=>{
  const m='hatayi'+(j%2),d=radius-.06
  // The structural wall stops at the jambs. The reveals join the inner and outer shells.
  for(const side of [0,1]){
   const r=radius+side*.355,id=side?'stone':'gesso'
   const half=Math.asin(.439/r)
   // Recess the inner plaster behind the concave inscription. The top
   // of the recess dies into the existing reveal at the sill.
   const lining=(a,y)=>{
    const rr=side?r:r+.032*Math.max(0,1-y/.761)
    return [rr*sin(a),y,rr*cos(a)]
   }
   gridSurface(id,20,3,(u,v)=>{
    const a=half+u*(PI/4-2*half)
    return lining(a,v*2.93)
   })
   for(const [low,high] of [[0,.761],[2.211,2.93]])gridSurface(id,8,2,(u,v)=>{
    const a=(u-.5)*2*half
    return lining(a,low+v*(high-low))
   })
   box('glass',0,1.486,r-.016,.849,1.45,.023)
  }
  for(const s of [-1,1]){
   box('cut',s*.444,1.486,radius+.16,.046,1.47,.39)
   box(m,s*.535,1.487,d,.201,1.664,.074)
   box('darkCedar',s*.442,1.486,d-.037,.028,1.577,.027)
   for(const k of [0,1])box('bone',s*(.109+.211*k),1.494,d,.022,1.46,.047)
   if(s>0)for(const y of [.767,2.209])box('cut',0,y,radius+.147,.888,.047,.419)
   if(s>0)for(const y of [.691,2.288])box(m,0,y,d,1.282,.144,.07)
  }
  for(let k=0;k<7;k++)box('bone',0,.89+k*.203,d,.855,.015,.038)
  arch(m,0,2.326,d,1.051,.326,.149,.083)
  box('brass',0,2.675,d,.11,.124,.121,PI/4)
  for(let k=-2;k<=2;k++)for(let a=-3;a<=3;a++)tor('trim',k*.158,1.486+a*.18,radius+.363,.075,.012,true,12)
 })
}
export function semaRoof(){
 const h=12.87
 ceiling(4.25,h,-20.75,17.5,17.5,radius,'gesso')
 area('semaKasnak',()=>at(4.25,0,-20.75,0,()=>{
  for(const sx of [-1,1])for(const sz of [-1,1])corner(h,sx,sz)
  windows(h)
  // Use an arc-length corrected, concave profile at the documented band height.
  const n=192,r=34.73/(2*n*sin(PI/n))
  // A quarter per atlas row. The next verse begins on the left of the last.
  for(let i=0;i<4;i++)gridSurface('khSema',n/4,10,(u,v)=>{
   const rr=r-.07+.07*sin(v*PI)
   const a=(i+u)*PI/2
   return [rr*sin(a),h+.028+.37*v,rr*cos(a),1-u,(3-i+v)*.25]
  })
  for(const dy of [0,.421,2.904])tor('darkCedar',0,h+dy,0,radius-.045,.044,false,128)
  tor('cut',0,h+2.941,0,radius+.222,.184,false,96)
  hallRoof(h,false)
  const g=new T.SphereGeometry(1,128,48,0,tau,0,PI/2)
  const {uv,position}=g.attributes
  for(let i=0;i<uv.count;i++)uv.setXY(i,.5+position.getX(i)*.495,.5+position.getZ(i)*.495)
  add(g,'semaDome',0,h+2.93,0,radius,height,radius)
  for(let j=0;j<4;j++)at(0,0,0,j*PI/2,()=>{
   const span=j%2?11.93:11.57,front=j%2?6.19:6.37
   // Keep the tie against the spring line, clear of the lower wreath
   // even from immediately below, with both ends seated in the piers.
   if(j===0||j===3)box('darkCedar',0,7.625,front-.059,span+.16,.093,.104)
   box('gesso',0,10.24,front+.193,span+.04,5.3,.386)
   // Painted plaster. Seen from inside the hall, local +X is screen left.
   // One atlas cell per wall, in south, east, north, west order.
   gridSurface('smKemer',1,1,(u,v)=>{
    const x=(.5-u)*(span+.032),y=7.59+5.3*v
    return [x,y,front-.004,((j%2)*2048+1024-166*x)/4096,
     1-(Math.floor(j/2)*1024+512+166*(10.24-y))/2048]
   })
  })
  chandelier(0,4.963,0,h+height-2.201)
  light(0,h-1.286,0,558,0xfff5e5,2.62)
  light(-3.23,6.348,2.39,174,0xf1f4ff,1.714,'window')
 }))
}
