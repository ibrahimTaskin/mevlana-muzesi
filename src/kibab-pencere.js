import * as T from 'three'
import {mat,box,add,arch,rod,PI,area} from './geometry.js'

// The side galleries use shuttered lower windows and a separate plaster
// screen above. Local +Z faces the garden. All dimensions are model metres.
mat('kiRevzen',0x93b7cb,.36,.025,'',1,.156,.36)
mat('kiSove',0xe8d9be,.81,.02,'white_plaster_02',1.77)
mat('kiSoveAcik',0xf5e6cc,.69,.03,'marble_01',2.35)
mat('kiAlci',0xe7dbbd,.76,0,'white_plaster_02',.83)
mat('kiFerforje',0x49433b,.54,.59)
mat('kiKayit',0xac8360,.54,.04,'dark_wood',1.43)
mat('kiLata',0x987251,.63,.03,'wood_floor',2.81)
const sill='kiSoveAcik',stone='kiSove',oak='kiKayit',iron='kiFerforje'

function upperScreen(w,depth){
 const face=depth/2,base=5.39,spring=6.883,h=.596,b=w-.108
 const span=b-.078,r=span/2
 // Recessed pierced plaster. Keep open circles right through the screen,
 // including the narrower rows that fit under the pointed crown.
 const outline=new T.Shape()
 outline.moveTo(-r,base+.047);outline.lineTo(r,base+.047)
 for(let i=12;i>=-12;i--){
  const k=i/12
  outline.lineTo(r*k,spring+(h-.034)*Math.sqrt(Math.max(0,1-((Math.abs(k)+.45)/1.45)**2))/.950624)
 }
 outline.closePath()
 const pitch=span/6
 for(let j=0;j<10;j++){
  const y=base+.161+j*.194
  for(let i=0;i<6;i++){
   const x=(i-2.5)*pitch,rad=Math.min(.078,pitch*.396)
   const t=Math.min(1,(Math.abs(x)+rad+.008)/r)
   if(y+rad+.01>spring+(h-.034)*Math.sqrt(1-((t+.45)/1.45)**2)/.950624)continue
   const hole=new T.Path()
   hole.absarc(x,y,rad,0,2*PI,true)
   outline.holes.push(hole)
  }
 }
 const plaster=new T.ExtrudeGeometry(outline,{depth:.048,bevelEnabled:true,bevelThickness:.004,bevelSize:.003,bevelSegments:1,curveSegments:9})
 add(plaster,'kiAlci',0,0,.145)
 // Continue the inner soffit to the face of the stonework and return the
 // outside reveal over the rectangular corners of the glass.
 arch(stone,0,spring,face-.067,b,h,.054,.128,1,stone,.66)
 arch(sill,0,spring,face+.03,b,h,.135,.167,13,stone)
 arch('kiAlci',0,spring,face-.008,span,h-.034,.048,.118)
 for(const s of [-1,1]){
  box(stone,s*(w/2-.023),6.14,face-.039,.062,1.51,.133)
  box(sill,s*(b/2+.064),6.14,face+.039,.127,1.5,.15)
  box('kiAlci',s*(r+.019),6.14,face-.017,.043,1.5,.13)
  box(sill,s*(b/2+.06),spring-.019,face+.046,.184,.057,.178)
 }
 box(stone,0,base,face+.018,w+.27,.139,.226)
 box(sill,0,base+.034,face+.052,w+.328,.058,.257)
}
function lower(w,depth,bottom,top,reflection){
 const face=depth/2,hh=top-bottom,mid=(bottom+top)/2
 // The west shutters are open. The other three ground windows retain their
 // exterior backing, four panes and the original grille.
 const open=reflection==='camBati',inner=w-.158,dx=inner/4
 for(const s of [-1,1]){
  if(open){
   const pitch=(hh-.098)/4
   box('kiDograma',s*(w/2-.039),mid,.161,.088,hh,.113)
   for(let row=0;row<4;row++){
    const y=bottom+.049+(row+.5)*pitch
    area(reflection,()=>box('pane',s*dx,y,.158,dx*2-.036,pitch-.032,.009))
    for(const side of [-1,1])box('kiDograma',s*dx+side*(dx-.023),y,.131,.018,pitch-.023,.028)
   }
   for(let j=0;j<=4;j++){
    const y=bottom+.049+j*pitch
    box('kiDograma',s*dx,y,.157,dx*2,j===0||j===4?.097:j===2?.079:.044,.083)
    box('kiDograma',s*dx,y-.017,.106,dx*2,.012,.021)
   }
   if(s===1)box('kiDograma',0,mid,.154,.051,hh,.094)
  }else{
   for(let i=0;i<4;i++){
    const width=inner/8
    box(i%3?oak:'kiLata',s*(i+.5)*width,mid,.13,width-.004,hh-.12,.014)
   }
   for(const y of [bottom+.197,mid,top-.197])box(oak,s*dx,y,.144,2*dx-.024,.08,.019)
   box(oak,s*(w/2-.039),mid,.178,.088,hh,.104)
   box(oak,s*.031,mid,.176,.051,hh-.076,.081)
   for(const y of [bottom+.043,top-.043])box(oak,s*dx,y,.177,dx*2,.091,.107)
   for(const sy of [-1,1]){
    area(reflection,()=>box('pane',s*dx,mid+sy*hh/4,.164,dx*2-.046,hh/2-.043,.012))
   }
   box(oak,s*dx,mid,.181,dx*2,.057,.071)
  }
  box(sill,s*(w/2+.057),mid,face+.024,.141,hh+.048,.218)
  box(stone,s*(w/2+.14),mid,face+.027,.038,hh+.021,.113)
  box(sill,s*(w/2-.014),mid,face+.045,.044,hh+.023,.159)
 }
 box(stone,0,bottom-.092,face+.045,w+.405,.156,.275)
 box(sill,0,bottom-.01,face+.082,w+.476,.075,.322)
 box(sill,0,top+.084,face+.008,w+.338,.182,.212)
 box(stone,0,top+.19,face+.026,w+.419,.052,.255)
 // Wrought-iron bars are clear of the glass, with solid forged collars.
 const n=7,rows=9,z=face+.006,pitch=(w-.052)/(n+1)
 for(let i=-3;i<=3;i++){
  const x=i*pitch
  rod(iron,[x,bottom,z],[x,top,z],.015,.015,8)
  for(let j=1;j<=rows;j++){
   const y=bottom+j*hh/(rows+1)
   box(iron,x,y,z+.011,.047,.045,.057,PI/4)
   if(!i)rod(iron,[-w/2,y,z+.018],[w/2,y,z+.018],.012,.012,8)
  }
 }
}
export function outerWindows(kind,w,depth,bottom,top,reflection){
 area('kibabDis',()=>{
  upperScreen(w,depth)
  if(kind==='bati')lower(w,depth,bottom,top,reflection)
 })
}
