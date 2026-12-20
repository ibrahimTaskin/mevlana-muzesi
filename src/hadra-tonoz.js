// Upper part of Huzûr-ı Pîr. All heights relative to the gallery floor.
// Each tile uses its own metric chart. No shared box or extrusion UVs.
import * as T from 'three'
import {PI,add,area,at,box,ball,rod,cyl,tor,light,mat,sin,cos} from './geometry.js'
import {gridSurface} from './decoration.js'
for(const k of ['Ayna','Kuzey','Dogu','Koltuk','Yildiz','Gobek','Serit','Besmele']){
 mat('ht'+k,0xffffff,.77,k==='Besmele'?.19:.045,'@ht-'+k)
}
mat('khHadra',0xffffff,.72,.13,'@kh-hadra')
mat('htProfil',0xf1d59c,.54,.24)
mat('htVarak',0xd49a46,.39,.58)
mat('htTahrir',0x582f22,.82)
mat('htAlci',0xb49970,.83)
mat('htCam',0xdfedff,.32,0,'@ht-Cam',1,.76)

// Equal steps along the intrados keep the wreaths circular even near the feet.
function profile(){
 const alpha=Math.acos(.45/1.45),p=[],end=80
 let length=0
 for(let i=0;i<=end;i++){
  const t=i/end,a=alpha*(t<=.5?2*t:2-2*t)
  const x=(t<.5?-1:1)*3.415*(1.45*cos(a)-.45)
  const y=5.12+2.85*sin(a)/sin(alpha)
  if(i)length+=Math.hypot(x-p[i-1].x,y-p[i-1].y)
  p.push({x,y,length})
 }
 for(let i=0;i<=end;i++){
  const a=p[Math.max(0,i-1)],b=p[Math.min(end,i+1)]
  const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)
  Object.assign(p[i],{nx:-dy/d,ny:dx/d,u:p[i].length/length})
 }
 return p
}
export function sanctuaryArches(){
 const curve=profile(),n=curve.length-1
 const P=t=>curve[Math.round(t*n)]
 for(let j=0;j<4;j++)at(0,0,0,j*PI/2,()=>{
  const depth=1.10,inside=4-depth/2,outside=4+depth/2
  gridSurface(j%2?'htDogu':'htKuzey',n,1,(t,v)=>{
   const {x,y,u}=P(t)
   return [x,y,inside+depth*v,u*9,v]
  })
  for(const sign of [-1,1]){
   const z=4+sign*depth/2
   // Filled spandrels to the axis of the corner piers, shared arch curve.
   const s=new T.Shape()
   s.moveTo(-4.23,5.12)
   for(const pt of curve)s.lineTo(pt.x,pt.y)
   s.lineTo(4.23,5.12);s.lineTo(4.23,8.632);s.lineTo(-4.23,8.632);s.closePath()
   const g=new T.ShapeGeometry(s)
   const {position,uv}=g.attributes
   for(let k=0;k<position.count;k++)uv.setXY(k,position.getX(k)/1.52+.5,(position.getY(k)-5.12)/1.52)
   add(g,'htAyna',0,0,z)
   // A coloured return, a rounded plaster arris and two fine gilt fillets.
   for(const [material,w0,w1,h] of [['htTahrir',.003,.174,.008],['htProfil',.011,.16,.012],['htVarak',.016,.042,.021],['htSerit',.047,.135,.018],['htVarak',.139,.155,.02]]){
    gridSurface(material,n,1,(t,v)=>{
     const {x,y,nx,ny,u}=P(t),w=w0+v*(w1-w0)
     return [x+w*nx,y+w*ny,z+sign*h,u*14,v]
    })
   }
   gridSurface('htProfil',n,5,(t,v)=>{
    const {x,y,nx,ny}=P(t),r=.022,a=PI*v
    return [x+r*cos(a)*nx,y+r*cos(a)*ny,z+sign*r*sin(a)]
   })
  }
  // Close the short returns over both capitals and the concealed top.
  for(const s of [-1,1])box('htAlci',s*3.82,5.133,4,.81,.026,depth-.002)
  box('htAlci',0,8.617,4,8.454,.028,depth-.002)
 })
}

const V=(p)=>new T.Vector3(...p)
// Flatten each triangular field isometrically, keeping the long edges as axes
// of symmetry. One metre maps to the same pixel count in every direction.
function panel(a,b,c,id,side){
 const A=V(a),B=V(b).sub(A),C=V(c).sub(A)
 const length=B.length(),v=C.dot(B)/length,u=Math.sqrt(Math.max(0,C.lengthSq()-v*v))
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute([...a,...b,...c],3))
 // Mirror every other outer field. The rose sits inside the triangle,
 // with a 40 px bleed around the base at 400 pixels per metre.
 const x=t=>(40+400*(v>length/2?length-t:t))/1440
 const coords=id==='htYildiz'?[.5,1,.5,1-length/7,.5+side*u/3.5,1-v/7]:
  [x(0),40/1440,x(length),40/1440,x(v),(40+400*u)/1440]
 g.setAttribute('uv',new T.Float32BufferAttribute(coords,2))
 g.computeVertexNormals()
 add(g,id)
}
export function starVault(){
 area('yildiz',()=>{
  const half=3.383,base=8.593
  for(let i=0;i<4;i++)at(0,0,0,i*PI/2,()=>{
   box('htTahrir',0,8.307,3.434,6.922,.689,.124)
   gridSurface('khHadra',1,1,(u,v)=>[(.5-u)*6.78,8.017+.537*v,3.366,u,(3-i+v)/4])
   for(const y of [7.989,8.58]){
    box('htProfil',0,y,3.367,6.858,.066,.079)
    box('htVarak',0,y,3.322,6.813,.028,.021)
   }
  })
  const top=[0,13.191,0]
  function point(i){
   const a=i*PI/8,r=i%2?1.46:half/Math.max(Math.abs(cos(a)),Math.abs(sin(a)))
   return [r*cos(a),i%2?10.543:base,r*sin(a)]
  }
  for(let i=0;i<16;i+=2){
   const tip=point(i),valley=point(i+1),next=point(i+2)
   panel(tip,next,valley,'htKoltuk')
   panel(top,tip,valley,'htYildiz',1)
   panel(top,next,valley,'htYildiz',-1)
   for(const p of [tip,next]){
    // Broad pale plaster profiles with gilt beads on the exposed edge.
    rod('htTahrir',p,valley,.084,.084,12)
    const raised=(q,h)=>[q[0]*.992,q[1]-h,q[2]*.992]
    rod('htProfil',raised(p,.029),raised(valley,.029),.074,.074,12)
    rod('htVarak',raised(p,.089),raised(valley,.089),.031,.031,10)
   }
   for(const p of [tip,valley]){
    rod('brass',p,top,p===tip?.009:.027)
    ball('htVarak',p[0]*.992,p[1]-.055,p[2]*.992,.078)
   }
  }
  cyl('htTahrir',0,12.69,0,.384,.078,.356,56)
  tor('htVarak',0,12.644,0,.365,.018,false,64)
  add(new T.CircleGeometry(.354,64),'htGobek',0,12.644,0,1,1,1,PI/2)
  ball('htVarak',0,12.634,0,.069,.058,.069)
  light(0,10.22,0,66,0xffedd6,.83)
  light(0,7.994,0,233,0xffebda,1.588)
 })
}
