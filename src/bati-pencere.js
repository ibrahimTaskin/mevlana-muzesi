import * as T from 'three'
import {mat,box,add,at,rod,tor,ball,PI} from './geometry.js'

mat('kiBatiHat',0xfef4df,.85,0,'@kw-bati-hat')
mat('kiDograma',0xffcf92,.48,.045,'wood_floor',1.56)
mat('kiKepenk',0xca9f7c,.54,.025,'dark_wood',1.7)
mat('kiMentese',0x624f39,.46,.65)

// A common UV field runs through all four wall strips. Looking from the
// interior, the positive local x-axis points to the viewer's left.
export function paintedPlaster(cx,lo,hi,w,zb,axis,material='kiBatiHat',span=8.375){
 const edge=Math.min(hi,4.92)
 if(lo<edge){
  const tile=new T.BoxGeometry(w,edge-lo,.035)
  const {uv,position:p}=tile.attributes
  for(let i=0;i<p.count;i++)uv.setXY(i,.5-(cx+p.getX(i)-axis)/span,((edge+lo)*.5+p.getY(i))/4.92)
  add(tile,material,cx,(edge+lo)*.5,zb-.018)
 }
 const start=Math.max(lo,edge)
 if(hi>start)box('hoSiva',cx,(start+hi)/2,zb-.018,w,hi-start,.035)
}

// Both leaves fold into the reveal. The hinge pins, straps, ring pulls,
// recessed panels and sill all occupy their own depth.
export function openShutters(w,b,t,zb){
 const h=t-b,mid=(b+t)/2,half=w/2
 for(const s of [-1,1]){
  box('kiKepenk',s*(half+.011),mid,zb-.003,.094,h+.12,.127)
  box('kiDograma',s*(half+.033),mid,zb-.073,.015,h+.126,.016)
  box('kiKepenk',s*(half-.018),mid,zb+.173,.055,h,.349)
  const hinge=s*(half-.075)
  rod('kiMentese',[hinge,b+.056,.074],[hinge,t-.052,.074],.012)
  at(hinge,mid,.074,-s*(PI/2-.024),()=>{
   const L=half-.098,x=-s*L*.5
   box('kiKepenk',x,0,0,L,h-.036,.036)
   for(const side of [-1,1]){
    box('kiKepenk',x+side*(L/2-.042),0,.026,.077,h-.04,.029)
    for(const y of [-.91,-.34,.34,.91])box('kiKepenk',x,y,side*.026,L-.052,.093,.021)
   }
   for(const [y,height] of [[-.625,.409],[0,.517],[.625,.409]]){
    box('kiKepenk',x,y,.021,L-.22,height,.012)
    for(const q of [-1,1]){
     box('kiKepenk',x+q*(L*.5-.102),y,.033,.023,height+.039,.021)
     box('kiKepenk',x,y+q*(height/2+.011),.033,L-.186,.023,.021)
    }
   }
   for(const y of [-.84,-.296,.296,.84]){
    box('kiMentese',-s*.123,y,.048,.244,.028,.011)
    for(const j of [.036,.131,.219])ball('kiBakir',-s*j,y,.057,.008,.008,.006,7)
   }
   const u=-s*(L-.074)
   ball('kiMentese',u,.018,.061,.029,.026,.021,9)
   tor('kiMentese',u,-.024,.076,.049,.007,true,20)
  })
 }
 for(const y of [b,t]){
  box('kiKepenk',0,y,zb+.105,w+.101,.099,.452)
  box('kiKepenk',0,y,zb-.105,w+.116,.091,.054)
  box('kiDograma',0,y+.011,zb-.136,w+.112,.013,.008)
 }
}
