import {PI,at,area,box,wall,light,rod,archBay,mat,survey} from './geometry.js'
import {naatMeasured} from './naat.js'
import {textile,wallBay} from './kibab.js'
import {deck,rail,eastRows,platforms,boundaries} from './dogu-layout.js'

mat('kiKafes',0xf0ebdf,.36,0,'marble_01',1.2)
mat('kiCeviz',0x8e6954,.62,0,'dark_wood',.68)
mat('kiArmut',0xf3cfa1,.56,0,'wood_floor',.71)

// The marble network is open between the ribs. All dimensions except the two
// specified heights are estimates. Segments are inset from the visitor edge.
function balustrade(x,z,X,Z){
 const w=Math.hypot(X-x,Z-z),n=Math.ceil(w/1.24),step=w/n
 const y0=.067,y1=rail-.071
 at((x+X)/2,deck,(z+Z)/2,Math.atan2(z-Z,X-x),()=>{
  for(const [y,h,d] of [[.029,.058,.136],[.058,.018,.113],[y1+.013,.026,.112],[rail-.024,.048,.148]])
   box('kiKafes',0,y,-.074,w,h,d)
  for(const [y,h,d] of [[-.068,.087,.173],[-.16,.031,.152],[-.739,.057,.16]])
   box('kiDirek',0,y,-.074,w,h,d)
  for(let j=0;j<=n;j++){
   const x=(j-n/2)*step
   box('kiDirek',x,.27,-.074,.079,.527,.103)
   box('kiKafes',x,.286,-.074,.037,.411,.117)
   if(j===n)continue
   const count=Math.max(2,Math.round((step-.07)/.209)),u=(step-.068)/count
   for(let i=0;i<count;i++){
    const cx=x+.034+u*(i+.5),a=.5*u,b=(y1-y0)/4
    for(let k=0;k<2;k++){
     const cy=y0+(1+2*k)*b
     for(const s of [-1,1])for(const t of [-1,1]){
      rod('kiKafes',[cx,cy+s*b,-.074],[cx+t*a,cy,-.074],.022,.022,8)
      if(k===1&&t===1&&i<count-1)box('kiKafes',cx+a,y0+b*2,-.074,.06,.06,.084,PI/4)
     }
     box('kiKafes',cx,cy-b,-.074,.044,.044,.072,PI/4)
    }
   }
  }
 })
}

function pulpit(){
 // Threshold opening is paired with the Post chamber opening.
 // Preserve the landing clearance and the measured footprint at x=11.702.
 wall('smKoseTas',12.347,2.565,-12,1.29,5.13,.59)
 box('smKoseSiva',12.347,9.005,-12,1.29,7.75,.59)
 archBay('smBirlesim',8.5,5.13,-12,8.5,6.92,3.1,7.77,1.22)
 box('darkCedar',8.5,5.087,-11.713,7.232,.216,.221)
 light(8.001,3.854,-13.872,103,0xffe5be,.92)
}
export function eastGallery(){
 area('kdDuvar',()=>{
  at(0,0,5.045,0,()=>{
   wallBay(-21.25+34*7/9,12.75,8.559,'bati',.44,'camGuney')
  })
  at(12.75,0,0,PI/2,()=>{
   wallBay(-4.375,4,0,'bati',.5,'camGul')
   wallBay(4,12.375,7.8,'bati',.5,'camServi')
  })
  // Stop the eastern springing above the lower wall panels.
  box('hoSiva',12.14,6.704,-4,.623,3.57,1.23)
  for(let j=0;j<9;j++){
   const w=.18+j*.065
   box('hoSiva',12.466-w/2,4.372+.068*j,-4,w,.073,.786+.058*j)
  }
 })
 area('kdKursu',pulpit)
 naatMeasured()
 area('kdZemin',()=>{
  for(const [l,r,n,s] of platforms)wall('kiZemin',(l+r)/2,deck-.415,(n+s)/2,r-l,.83,s-n)
 })
 area('kdMermer',()=>boundaries.forEach(b=>balustrade(...b)))
 area('kdDogu',()=>eastRows.forEach(textile))
 survey.kdDogu.count=eastRows.length
}
