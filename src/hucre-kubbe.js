// Intrados derived from Kurnalı, fig. 17. Units in metres. The measured
// spring, clear span and rise are fixed. Curvature below the spring is fitted.
import {BufferGeometry,Float32BufferAttribute} from 'three'
const span=1.50, rise=2.36, drop=1.586, corner=span*(Math.SQRT2-1)
const offset=(rise*rise-span*span)/(2*span),arc=span+offset
const alpha=Math.acos(offset/arc),spanArc=arc*alpha
const sectors=128,levels=32,fillets=22,exponent=1.34
const sin=Math.sin,cos=Math.cos
export const slabHole=1.538

// Radius in a single circular plaster chart. The derivative grows towards
// the spring to distribute distortion between the parallel and meridian.
function chart(s){
 const t=s/spanArc
 return s*(.708+.104*t**4)
}
const seamUV=chart(spanArc)
function extension(h){
 // Meridional length integral to fourth order below the circular joint.
 const k=(corner*exponent/drop)**2*(h/drop)**(2*exponent-2)
 return h*1.228*(1+.5*k/(2*exponent-1)-.125*k*k/(4*exponent-3))
}
function patch(name,repeat,phase){
 const positions=[],uv=[],normals=[],index=[]
 function vertex(a,r,h,ny,u){
  const x=sin(a),z=cos(a),w=Math.hypot(1,ny)
  positions.push(x*r,h,z*r)
  if(r===0)normals.push(0,-1,0)
  else normals.push(-x/w,ny/w,-z/w)
  uv.push(.5+u*(x*phase[0]-z*phase[1])/repeat,.5+u*(x*phase[1]+z*phase[0])/repeat)
  return positions.length/3-1
 }
 function pair(p,q,r,s){
  if(p!==q&&q!==s)index.push(p,q,s)
  if(r!==s&&p!==r)index.push(s,r,p)
 }
 function mesh(){
  const g=new BufferGeometry()
  g.name=name
  g.userData.cellProjection=true
  g.setIndex(index)
  g.setAttribute('position',new Float32BufferAttribute(positions,3))
  g.setAttribute('normal',new Float32BufferAttribute(normals,3))
  g.setAttribute('uv',new Float32BufferAttribute(uv,2))
  return g
 }
 return {vertex,pair,mesh}
}
export function plaster(spring,repeat=2.4,cell=0){
 const phase=[cos(cell*2.4),sin(cell*2.4)]
 const crown=patch('kubbe',repeat,phase),corners=patch('pandantif',repeat,phase)
 // Reuse the vertex at the tip. Wrap sector 127 into sector 0 directly.
 const top=crown.vertex(0,0,spring+rise,0,0)
 const angle=i=>Math.PI*2*(i%sectors)/sectors
 let prev=Array(sectors).fill(top)
 for(let j=1;j<=levels;j++){
  const a=alpha*(1-j/levels),r=arc*cos(a)-offset,y=spring+arc*sin(a)
  const row=Array.from({length:sectors},(_,i)=>crown.vertex(angle(i),r,y,-Math.tan(a),chart(spanArc*j/levels)))
  for(let i=0;i<sectors;i++){
   const k=(i+1)%sectors
   crown.pair(prev[i],prev[k],row[i],row[k])
  }
  prev=row
 }
 // At the axes, each vertical meridian collapses to the single tangent point.
 // The same angles, positions, normals and UVs are used on both sides.
 const axis=[]
 for(let i=0;i<sectors;i++)axis.push(corners.vertex(angle(i),span,spring,0,seamUV))
 prev=axis
 for(let j=1;j<=fillets;j++){
  const row=axis.map((p,i)=>{
   if(i%(sectors/4)===0)return p
   const a=angle(i),edge=span/Math.max(Math.abs(sin(a)),Math.abs(cos(a)))
   const h=drop*((edge-span)/corner)**(1/exponent)*j/fillets
   const r=span+corner*(h/drop)**exponent
   const slope=-corner*exponent/drop*(h/drop)**(exponent-1)
   return corners.vertex(a,r,spring-h,slope,seamUV+extension(h))
  })
  for(let i=0;i<sectors;i++){
   const k=(i+1)%sectors
   corners.pair(prev[i],prev[k],row[i],row[k])
  }
  prev=row
 }
 return [crown.mesh(),corners.mesh()]
}
