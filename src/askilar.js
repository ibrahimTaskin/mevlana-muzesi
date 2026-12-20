// Museum inventory 550, 551. The two overall heights, the first chain's
// five links and the ornamental vocabulary are recorded. The exact sphere
// diameters, link profiles, the order along the beam and suspension are inferred.
import * as T from 'three'
import {PI,tau,sin,cos,area,at,box,add,ball,cyl,lathe,mat,light} from './geometry.js'
mat('smMermer',0xfffbf5,.332,0,'marble_01',.45)
mat('smOyma',0xfff6e3,.389,0,'marble_01',.58)
const v=(x=0,y=0,z=0)=>new T.Vector3(x,y,z)
const unit=p=>p.clone().normalize()
function polygons(truncate){
 // Dual of the icosahedron for the large five-point stars. The second
 // object has a finer net of hexagons separated by pentagons.
 const p=new T.IcosahedronGeometry(1,0).getAttribute('position')
 const faces=[],rings=new Map()
 for(let i=0;i<p.count;i+=3){
  const tri=[0,1,2].map(j=>v().fromBufferAttribute(p,i+j)),c=unit(tri.reduce((s,x)=>s.add(x),v()))
  const hex=[]
  for(let j=0;j<3;j++){
   const a=tri[j],b=tri[(j+1)%3],tag=a.toArray().join()
   if(!rings.has(tag))rings.set(tag,{a,ring:[]})
   const one=unit(a.clone().lerp(b,1/3))
   rings.get(tag).ring.push(truncate?one:c)
   hex.push(one,unit(a.clone().lerp(b,2/3)))
  }
  if(truncate)faces.push(hex)
 }
 for(const {a,ring} of rings.values()){
  const b=unit(v().crossVectors(a,Math.abs(a.x)<.94?v(1,0,0):v(0,0,1))),t=v().crossVectors(a,b)
  const phase=p=>Math.atan2(p.dot(t),p.dot(b))
  ring.sort((x,y)=>phase(x)-phase(y))
  faces.push(ring)
 }
 return faces
}
function openwork(radius,thin){
 const pos=[],index=[],uv=[],smooth=[]
 // Separate the cut reveals from the gently curved exterior and interior.
 function quad(a,b,c,d,out,facing=0){
  const start=pos.length/3
  const r=v().crossVectors(v().subVectors(b,a),v().subVectors(c,a))
  for(const p of [a,b,c,d]){pos.push(...p.toArray());smooth.push(facing);uv.push(p.x+p.z*.35,p.y+p.z*.46)}
  const indices=r.dot(out)>0?[0,1,2,2,3,0]:[0,2,1,2,0,3]
  index.push(...indices.map(i=>start+i))
 }
 const faces=polygons(thin)
 // The aperture nearest the viewer points slightly down towards the hall.
 const pole=unit(faces[0].reduce((s,x)=>s.add(x),v()))
 const q=new T.Quaternion().setFromUnitVectors(pole,unit(v(thin?.11:.307,-.586,-.832)))
 for(const p of new Set(faces.flat()))p.applyQuaternion(q)
 for(const polygon of faces){
  const centre=unit(polygon.reduce((s,x)=>s.add(x),v())),outer=[],hole=[]
  const cutPentagon=thin&&polygon.length===5
  for(let i=0;i<polygon.length;i++){
   const corner=polygon[i],mid=unit(corner.clone().add(polygon[(i+1)%polygon.length]))
   outer.push(corner,mid)
   hole.push(unit(centre.clone().lerp(corner,cutPentagon?.608:.773)),unit(centre.clone().lerp(mid,cutPentagon?.608:.41)))
  }
  for(let i=0;i<outer.length;i++){
   const j=(i+1)%outer.length
   const point=(along,t,depth)=>{
    const a=unit(outer[i].clone().lerp(outer[j],along))
    const b=unit(hole[i].clone().lerp(hole[j],along))
    return unit(a.lerp(b,t)).multiplyScalar(radius-depth)
   }
   const inc=thin?.014:.02
   for(let u=0;u<4;u++){
    const a=u/4,b=(u+1)/4
    for(const depth of [0,inc])for(let k=0;k<3;k++){
     const t=k/3,j=(k+1)/3,s=depth?-1:1
     quad(point(a,t,depth),point(b,t,depth),point(b,j,depth),point(a,j,depth),centre.clone().multiplyScalar(s),s)
    }
    quad(point(a,1,0),point(b,1,0),point(b,1,inc),point(a,1,inc),v().subVectors(centre,hole[i]))
   }
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setIndex(index);g.computeVertexNormals()
 const n=g.getAttribute('normal')
 smooth.forEach((s,i)=>{
  if(!s)return
  const a=v().fromArray(pos,3*i).normalize().multiplyScalar(s)
  n.setXYZ(i,a.x,a.y,a.z)
 })
 add(g,'smOyma')
}
function innerSphere(){
 for(let j=0;j<10;j++){
  const points=[]
  for(let k=0;k<=32;k++){
   const a=(k+1)*PI/34,b=tau*j/10+a*1.843
   points.push(v(.134*sin(a)*cos(b),.134*cos(a),.134*sin(a)*sin(b)))
  }
  add(new T.TubeGeometry(new T.CatmullRomCurve3(points),42,.014,7,false),'smMermer')
 }
 ball('smOyma',0,0,0,.114,.139,.114,24)
}
function link(y,r,t,a,m='smMermer'){
 // Elliptical centre line, circular cross section. Adjacent rings are crossed.
 const points=[]
 for(let j=0;j<48;j++)points.push(v(r*.649*cos(tau*j/48),r*sin(tau*j/48),0))
 add(new T.TubeGeometry(new T.CatmullRomCurve3(points,true),48,t,12,true),m,0,y,0,1,1,1,0,a)
}
function chain(thin){
 const n=thin?7:5,r=thin?.107:.13,t=thin?.013:.016,pitch=thin?.179:.222
 const reach=(n-1)*pitch+2*(r+t),radius=thin?.225:.229
 const body=thin?1.58:1.458
 for(let j=0;j<n;j++)link(-r-t-j*pitch,r,t,(j%2)*PI/2+.18)
 link(-reach-.008,.05,t*.853,PI/2+.18,'smOyma')
 cyl('smMermer',0,-body+radius+.008,0,.081,.054,.042,20)
 at(0,-body,0,.346,()=>{
  openwork(radius,thin)
  if(!thin)innerSphere()
 })
 if(!thin){
  lathe('smMermer',0,-1.72,0,[[0,0],[.016,0],[.033,.013],[.056,.021],[.058,.039],[.043,.052],[0,.053]],24)
 }else{
  lathe('smMermer',0,-1.95,0,[[0,0],[.006,.002],[.027,.029],[.05,.066],[.048,.095],[.079,.126],[.093,.153],[.082,.169],[0,.171]],28)
  for(let i=0;i<12;i++)at(0,-1.865,0,tau*i/12,()=>add(new T.SphereGeometry(1,10,8),'smOyma',0,.019,.061,.017,.054,.016,.486))
 }
}
export function chains(){
 area('smGergi',()=>{
  box('darkCedar',.01,5.086,-12.316,7.124,.215,.228)
  for(const x of [1.324,2.752]){
   box('iron',x,5.087,-12.316,.051,.246,.253)
   at(x,4.97,-12.316,0,()=>link(-.023,.065,.011,PI/2+.18,'iron'))
  }
  light(2.045,4.139,-13.738,58,0xfff2d9,.44)
 })
 area('sm550',()=>at(1.324,4.97,-12.316,0,()=>chain(false)))
 area('sm551',()=>at(2.752,4.97,-12.316,0,()=>chain(true)))
}
