import * as T from 'three'
import {add,mat,ball,box,PI,tau,sin,cos} from './geometry.js'
import {cord,gridSurface} from './decoration.js'

mat('tgTugra',0xffffff,.675,.17,'@tg-tugra')
mat('tgCila',0xefc170,.34,.54)
mat('tgVarak',0xffdc91,.43,.46)
mat('tgOyma',0x795539,.48,.18,'dark_wood',1.55)

// The small couplet has a continuous curved moulding, including the writing face.
function capsule(w,h,y,z,m,depth=0){
 const path=new T.Shape(),r=h/2,a=w/2-r
 path.moveTo(a,-r)
 path.absarc(a,0,r,-PI/2,PI/2,false)
 path.lineTo(-a,r)
 path.absarc(-a,0,r,PI/2,3*PI/2,false)
 path.closePath()
 if(depth){
  add(new T.ExtrudeGeometry(path,{depth,bevelThickness:.004,bevelSize:.004,bevelSegments:2,curveSegments:16}),m,0,y,z)
 }else{
  const geo=new T.ShapeGeometry(path,24),{position:p,uv}=geo.attributes
  for(let i=0;i<p.count;i++)uv.setXY(i,.5+p.getX(i)/w,.5+p.getY(i)/h)
  add(geo,m,0,y,z)
 }
}

// Leaf profile in the plane of the tympanum. The centre fold and rolled tips
// stand out in grazing light and cast shadows on the lower row of carving.
function leaf(s,pts,w,z){
 const path=new T.CatmullRomCurve3(pts.map(([x,y])=>new T.Vector3(s*x,y,0)))
 const curve=(u,v)=>{
  const p=path.getPoint(u),t=path.getTangent(u)
  const k=Math.pow(Math.max(.001,sin(u*PI)),.52),r=(v*2-1)*w*k
  return [p.x-t.y*r,3.61+p.y+t.x*r,z+k*(.006+.016*(1-Math.abs(2*v-1)))]
 }
 gridSurface('tgVarak',36,6,curve)
 cord('tgCila',Array.from({length:17},(_,i)=>curve(i/16,.5)),.005,20)
}
export function portalOrnaments(){
 // Dark double moulding around the large panel, with two iron retainers.
 box('tlAhsap',0,5.297,.254,2.534,.905,.078)
 box('tgOyma',0,5.297,.296,2.492,.861,.021)
 box('tlBag',0,5.297,.309,2.436,.805,.016)
 box('tl299',0,5.297,.319,2.4,.77,.006)
 for(const s of [-1,1])box('tlBag',s*1.106,4.892,.33,.022,.129,.023,-.11*s)
 capsule(1.2,.51,4.506,.227,'tlAhsap',.057)
 capsule(1.164,.474,4.506,.285,'tgOyma',.016)
 capsule(1.122,.434,4.506,.302,'tlAhsap',.021)
 capsule(1.07,.39,4.506,.329,'tl303')

 const y=3.61
 ball('tgCila',0,3.25,.265,.425,.029,.047,28)
 ball('tgVarak',0,3.936,.273,.077,.106,.024,20)
 ball('tgCila',0,y,.273,.366,.298,.054,44)
 add(new T.CircleGeometry(1,96),'tgTugra',0,y,.33,.343,.277,1)
 add(new T.TorusGeometry(1,.047,10,96),'tgVarak',0,y,.33,.35,.284,.305)
 for(const s of [-1,1]){
  // Central palm with two turned-back scrolls above the seal.
  leaf(s,[[.002,.238],[.045,.388],[.142,.456],[.223,.46],[.25,.51],[.213,.536]],.047,.267)
  leaf(s,[[.006,.281],[.054,.454],[.162,.509],[.221,.54],[.194,.601],[.14,.576]],.029,.298)
  leaf(s,[[.012,.253],[.068,.396],[.199,.41],[.311,.411],[.335,.467],[.288,.484]],.043,.305)
  leaf(s,[[.02,.246],[.11,.362],[.254,.354],[.376,.307],[.442,.346],[.411,.396],[.376,.383]],.039,.32)
  leaf(s,[[.041,.256],[.149,.326],[.26,.284],[.331,.214],[.403,.224]],.032,.292)
  // Lower acanthus rests on the marble lintel.
  leaf(s,[[0,-.285],[.111,-.277],[.278,-.224],[.384,-.185],[.444,-.299],[.476,-.324]],.061,.265)
  leaf(s,[[.005,-.253],[.106,-.305],[.235,-.326],[.297,-.309],[.279,-.276]],.024,.327)
  leaf(s,[[.19,-.286],[.31,-.233],[.368,-.226],[.432,-.301],[.48,-.307]],.027,.314)
  leaf(s,[[0,-.252],[.067,-.289],[.123,-.348],[.159,-.325]],.022,.349)
  const x=s*.381
  for(let i=0;i<6;i++){
   const a=i*tau/6
   add(new T.SphereGeometry(1,12,8),'tgVarak',x+.044*cos(a),y+.044*sin(a),.35,.041,.014,.016,0,0,a)
  }
  ball('tgCila',x,y,.368,.021,.021,.017,10)
 }
 ball('tgVarak',0,y-.295,.319,.055,.049,.029,16)
 ball('tlAkik',0,y-.291,.35,.018,.018,.018,12)
}

