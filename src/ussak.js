import * as T from 'three'
import {PI,tau,sin,cos,at,area,mat,add,box,ball,rod,tor,cyl,block} from './geometry.js'
import {marbleMihrab} from './husam-mihrab.js'
import {paintedMihrab} from './hadra-mihrab.js'
import {horasan} from './horasan.js'
mat('hoParke',0xffedc3,.45,0,'wood_floor',2.72)
mat('hoKutu',0x30271c,.37,.72)
mat('hoMermer',0xb9aea3,.45,0,'marble_01',1.245)
mat('hoDamla',0xede4cf,.54,0,'marble_01',.884)
mat('hoKase',0xa09266,.42,.73)
mat('hoSiva',0xfef4df,.71,0,'white_plaster_02',2.46)
mat('hoUst',0xc3b398,.4,.14)
export const walkHeight=.08

function rafters(){
 const z=-8
 for(const x of [-17,-8.5]){
  for(const side of [-1,1]){
   const Z=z+side*3.255
   box('darkCedar',x,5.055,Z,8.481,.249,.231)
   box('darkCedar',x,5.39,Z-side*.39,8.481,.188,.175)
   for(const s of [-1,1])for(const t of [0,1]){
    box('brushed',x+s*3.212,5.055+t*.335,Z-t*side*.39,.091,.267-.061*t,.249-.053*t)
   }
  }
  for(let j=0;j<4;j++){
   const a=(j+.5)*PI/2,id=(x===-17?0:4)+j
   const X=x+3.007*sin(a)*Math.SQRT2,Z=z+2.941*cos(a)*Math.SQRT2
   at(X,8.545,Z,a,()=>{
    cyl('hoKase',0,.016,0,.441,.045,.455,48)
    tor('hoUst',0,-.011,0,.449,.024,false,56)
    add(new T.CircleGeometry(.426,64),'hoAd'+id,0,-.016,0,1,1,1,PI/2)
   })
  }
  tor('hoKase',x,8.421,z,3.625,.017,false,112)
  for(let i=0;i<108;i++){
   const a=tau*i/108
   at(x,0,z,a,()=>{
    box('hoGecme',0,8.411,3.624,.064,.084,.058,PI/4)
    ball('hoAltin',0,8.352,3.624,.019,.019,.019,6)
   })
  }
 }
 for(const x of [-12.75,-4.25,4.25])for(const j of [-1,1]){
  box('darkCedar',x+j*.485,5.079,z,.222,.215,7.127)
  for(const s of [-1,1])box('brushed',x+j*.485,5.08,z+s*2.983,.237,.237,.105)
 }
}
mat('khHu',0xffffff,.66,.11,'@kh-hu')
function westRecess(){
 at(-20.986,5.325,-8.1875,PI/2,()=>{
  add(new T.CircleGeometry(.818,72,0,PI),'revzen',0,0,.009)
  add(new T.TorusGeometry(.853,.05,9,54,PI),'hoSiva',0,0,.032)
  box('hoSiva',0,-.033,.022,1.837,.094,.102)
  for(let i=1;i<12;i++){
   const a=i*PI/12
   rod('hoSiva',[.202*cos(a),.202*sin(a),.041],[.82*cos(a),.82*sin(a),.041],.018)
  }
  for(const r of [.206,.409,.652])add(new T.TorusGeometry(r,.014,7,52,PI),'hoSiva',0,0,.04)
  for(const s of [-1,1]){
   box('hoGecme',1.882*s,-4.072,.162,.383,2.292,.305)
   box('hoKutu',1.882*s,-4.071,.321,.312,1.991,.02)
   box('hoGecme',1.882*s,-5.035,.169,.502,.427,.373)
   box('hoGecme',1.882*s,-2.914,.162,.506,.169,.363)
   ball('hoGecme',1.882*s,-2.815,.147,.195,.177,.148)
   const c=1.882*s
   add(new T.CircleGeometry(.603,64),'khHu',c,-1.779,.014)
   tor('hoAltin',c,-1.779,.018,.601,.012,true,56)
   add(new T.CircleGeometry(.14,36),'hoDamla',c,-3.407,.34)
   tor('hoAltin',c,-3.407,.348,.141,.012,true,28)
   rod('hoKutu',[c,-3.407,.351],[c-.082,-3.334,.351],.006)
   rod('hoKutu',[c,-3.407,.353],[c+.013,-3.498,.353],.008)
   rod('hoAltin',[c,-3.581,.355],[c,-4.654,.355],.007)
   ball('hoAltin',c,-4.657,.355,.081,.093,.019)
   block(c,.17,.469,.353)
  }
 })
}
export function ussak(){
 area('dahil',()=>{
  box('hoParke',-8.21,.067,-8.041,25.99,.026,7.812)
  box('hoParke',8.576,.065,-8.041,7.578,.026,7.812)
  westRecess()
  rafters()
 })
 area('hoMihrap1',()=>paintedMihrab(-4.25,walkHeight,-4))
 area('hoMihrap2',()=>marbleMihrab(walkHeight))
 at(0,walkHeight,0,0,horasan)
}
