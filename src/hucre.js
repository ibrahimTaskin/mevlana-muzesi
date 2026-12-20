import {plaster,slabHole} from './hucre-kubbe.js'
import {add,materials} from './geometry.js'
import {cellBays,pitch} from './hucre-plan.js'
// Local axes: rear (west in the surveyed unit) z=-1.50, courtyard z=+1.50.
// Kurnalı, 2019, figs. 16–18. This module is a hypothesis for the other bays.
import {at,mat,box,wall,arch,rod,ring,cyl,ball,tor,column,ceiling,light,finial,sin,cos,PI,tau} from './geometry.js'
import {gridSurface} from './decoration.js'
const edge=pitch/2,floor=.074,spring=floor+3.46
mat('kirec',0xfffdf8,.92,0,'white_plaster_02',2.4)
mat('kiraz',0xb47252,.57,0,'dark_wood',1.2)
mat('yazma',0xffffff,.96,0,'@yazma')
mat('kilim',0xffffff,.91,0,'@kilim')
mat('filament',0xffedca,.41,0,'',1,1.28)
function screen(w,h,front){
 const base=floor+.65,y=base+h/2
 box('pane',0,y,0,w,h,.042)
 const z=front?-.27:.27
 for(const s of [-1,1]){
  box('kiraz',s*(w/2-.03),y,z,.061,h,.13)
  box('kiraz',0,y+s*(h/2-.032),z,w,.066,.13)
 }
 for(let i=1;i<4;i++)box('wood',0,base+h*i/4,z,w,.035,.049)
 box('kiraz',0,y,z,.052,h,.067)
 for(let j=-2;j<=2;j++)rod('iron',[j*w/6,base,-z],[j*w/6,base+h,-z],.009,.009,6)
 for(let j=1;j<6;j++)rod('iron',[-w/2,base+j*h/6,-z],[w/2,base+j*h/6,-z],.009,.009,6)
 box('marble',0,base-.021,0,w+.092,.042,.898)
 for(const s of [-1,1])box('wood',s*(w/2+.029),y,front?.413:-.415,.064,h+.104,.072)
 box('wood',0,base+h+.028,front?.413:-.415,w+.132,.068,.072)
}
function facade(front,side){
 const z=front?1.9:-1.9,offset=front?-.654*side:0
 // Filling the masonry between openings keeps their actual dimensions measurable.
 const holes=[[offset,front?.95:.82,front?1.19:1.22,.65]]
 if(front)holes.push([.891*side,.88,1.67,0])
 holes.sort((a,b)=>a[0]-b[0])
 let cursor=-edge
 function fill(right){
  wall('kirec',(right+cursor)/2,spring/2,z,right-cursor,spring,.8)
  cursor=right
 }
 for(const [x,w,h,sill] of holes){
  fill(x-w/2)
  const top=floor+sill+h
  box('kirec',x,(spring+top)/2,z,w,spring-top,.8)
  if(sill){
   wall('kirec',x,(floor+sill)/2,z,w,floor+sill,.8)
   at(x,0,z,0,()=>screen(w,h,front))
  }else{
   for(const s of [-1,1])box('wood',x+s*(w/2+.031),floor+h/2,z,.062,h,.82)
   box('wood',x,top+.039,z,w+.21,.078,.895)
   box('marble',x,floor-.021,z,w+.064,.042,.818)
   at(x+side*.411,floor,2.299,side*PI/2,()=>{
    box('wood',.43,.815,0,.86,1.63,.048)
    for(const a of [.329,1.294])box('kiraz',.43,a,-side*.034,.698,.474,.038)
    ball('brass',.735,.791,-side*.092,.041)
   })
  }
  cursor=x+w/2
 }
 fill(edge)
 box('trim',0,spring-.07,z+(front?.403:-.403),pitch,.158,.14)
}
function curtain(){
 rod('brass',[-.83,2.188,-1.346],[.83,2.188,-1.346],.016)
 for(const s of [-1,1]){
  ball('brass',.842*s,2.188,-1.346,.039)
  gridSurface('yazma',40,9,(u,v)=>{
   const a=tau*4*u+.53*v
   return [s*(.365+u*.301+.111*(1-v)**1.3),.823+1.359*v+.018*cos(a)*(1-v),-1.327+.029*sin(a)+.014*cos(2*a),u*2,6*v]
  })
  for(let j=0;j<5;j++)tor('brass',s*(.364+j*.074),2.188,-1.346,.028,.006,true,12)
 }
 gridSurface('yazma',88,6,(u,v)=>[(u-.5)*1.364,1.879+.327*v+.019*cos(16*PI*u)*(1-v),-1.254+.016*sin(18*PI*u),6*u,1.5*v])
 // A framed neutral mount above the window. No generic lettering substitutions.
 box('kiraz',0,2.465,-1.468,.713,.337,.058)
 box('wood',0,2.465,-1.433,.629,.262,.022)
 box('linen',0,2.465,-1.418,.544,.19,.012)
 for(const s of [-1,1])box('brass',0,2.465+s*.089,-1.41,.514,.004,.005)
}
function doors(x){
 box('kiraz',x,1.334,-.003,.719,1.262,.065)
 for(const s of [-1,1]){
  box('wood',x+s*.363,1.334,.019,.038,1.326,.065)
  box('wood',x,1.334+.641*s,.023,.758,.036,.074)
  box('wood',x+.156*s,1.334,.034,.281,.587,.032)
  box('kiraz',x+.156*s,1.334,.055,.229,.529,.027)
  box('wood',x,1.334+.453*s,.029,.602,.215,.041)
  box('kiraz',x,1.334+.453*s,.057,.53,.165,.026)
 }
 ball('brass',x-.262,1.114,.103,.021)
 tor('brass',x-.262,1.082,.114,.03,.005,true,12)
}
function niche(){
 // Recess, plaster flanks and paired cupboards on the wall to the right of the rear window.
 at(1.5,0,0,-PI/2,()=>{
  wall('kirec',0,spring/2,-.531,3,spring,.228)
  for(const s of [-1,1]){
   // Two small candle niches cut into the plaster, rather than solid squares.
   wall('kirec',s*.3335,spring/2,-.2085,.091,spring,.417)
   wall('kirec',s*1.0015,spring/2,-.2085,.997,spring,.417)
   wall('kirec',s*.441,.704,-.2085,.124,1.408,.417)
   box('kirec',s*.441,(spring+1.593)/2,-.2085,.124,spring-1.593,.417)
   box('kirec',s*.441,1.5005,-.275,.124,.185,.284)
   box('kirec',s*.441,1.404,.002,.145,.012,.058)
   doors(s*1.004)
  }
  arch('kirec',0,1.984,-.2085,.576,.306,0,.417,1,'kirec',spring-1.984)
  for(let k=0;k<4;k++){
   const m=k===1?'trim':'marble',y=.776+k*.027
   box(m,0,y,-.143,.824-.026*k,.027,.57-.011*k)
   // The central lobe and the smaller returns make a stepped shelf.
   cyl(m,-.047,y,.087,.213-k*.009,.027,.213-k*.009,32)
   for(const q of [-1,1])cyl(m,q*(.366-.011*k),y,.115,.076,.027,.076,16)
  }
  box('kirec',0,.201,-.216,.581,.298,.477)
  box('shadow',0,.546,-.409,.543,.39,.016)
  box('marble',0,.349,-.188,.669,.048,.585)
 })
 wall('kirec',-1.8225,spring/2,0,.645,spring,3)
 at(-1.5,0,-.638,PI/2,()=>doors(0))
 cyl('stone',1.786,4.576,0,.267,2.544,.216,8)
 cyl('cut',1.786,5.81,0,.293,.119,.299,8)
 for(let j=0;j<4;j++)box('stone',1.786+.132*(j%2?1:-1),5.973,.132*(j<2?1:-1),.071,.214,.071)
 cyl('zinc',1.786,6.214,0,.337,.319,.009,8)
}
export function roof(i,opening=false){
 ceiling(0,spring,0,pitch,4.64,slabHole,'kirec')
 for(const g of plaster(spring,materials.kirec.size,i))add(g,'kirec')
 function profile(r,h,t){
  const d=(h*h-r*r)/(2*r),radius=r+d,a=t*Math.acos(d/radius)
  return [radius*cos(a)-d,spring+.171+radius*sin(a)]
 }
 function section(r,h,a,t){
  const [x,y]=profile(r,h,t)
  return [x*sin(a),y,x*cos(a)]
 }
 gridSurface('lead',96,20,(u,t)=>section(1.87,2.489,tau*u,t))
 ring(12,0,()=>{
  for(let j=0;j<9;j++)rod('zinc',section(1.87,2.489,0,j/9),section(1.87,2.489,0,(j+1)/9),.017,.017,5)
 })
 tor('zinc',0,spring+.179,0,1.87,.051,false,48)
 finial(0,spring+2.61,0,.16)
 if(opening)return
 rod('brass',[0,3.091,0],[0,spring+2.36,0],.011)
 ball('brass',0,3.112,0,.083,.148,.083)
 ring(5,0,()=>{
  rod('brass',[0,3.132,0],[0,3.219,.253],.013)
  cyl('brass',0,3.171,.246,.048,.096,.022,10)
  ball('filament',0,3.072,.246,.06,.081,.06,10)
 })
 light(0,2.901,0,58,0xfff5e6,.794)
}
export function cellInterior(i){
 const {side}=cellBays[i]
 facade(true,side);facade(false,side);niche();roof(i)
 box('cedar',0,.013,0,3,.122,3)
 box('rug',0,.085,0,2.739,.022,2.873)
 if(i<8||i===11||i===12)curtain()
 if(i===1)restCell()
 // The twelfth cell opens into the domed return, not into a second lean-to.
 if(i!==11)porch()
}
export function porch(){
 column(-edge,5.21,2.93,.123,'wood')
 light(0,2.8,3.81,59,0xffecd4,1.46)
 box('wood',0,3.02,5.21,pitch,.21,.24)
 box('lead',0,3.327,3.93,pitch,.14,3.55,0,0,.19)
 box('marble',0,.021,3.765,pitch,.106,2.94)
}
export function divan(){
 wall('kilim',0,.285,-1.062,2.95,.378,.838)
 box('linen',0,.481,-1.062,2.96,.022,.845)
 box('kilim',0,.507,-1.058,2.938,.042,.839)
 for(const i of [-1,0,1]){
  at(i*.953,.686,-1.327,i*.019,()=>{
   box('brocade',0,0,0,.91,.394,.167,0,0,-.149)
   for(const y of [-.163,.16])rod('felt',[-.454,y,.09],[.454,y,.09],.009)
  })
 }
 for(const s of [-1,1])box('brocade',1.361*s,.71,-1.019,.176,.431,.663,0,s*.031)
 cyl('wood',0,.261,-.066,.222,.329,.166,16)
 cyl('kiraz',0,.42,-.066,.447,.056,.441,48)
 tor('brass',0,.428,-.066,.445,.007,false,48)
}
mat('hcDokuma',0xffffff,.973,0,'@carpet')
mat('hcKirmizi',0x833242,.985,0,'@kilim')
mat('hcDantel',0xfdfbf4,.95,0,'@mbOrtu')
mat('hcCivit',0x19313c,.97)
function edging(x,y,z,w){
 const loops=Math.round(17*w)
 gridSurface('hcDantel',loops*6,5,(u,t)=>{
  const frill=.014*(1-cos(loops*tau*u)),wave=.007*sin(u*9*PI)
  return [(u-.5)*w+x,y-.106+t*.143-(1-t)*frill+wave,z-.062*t*t+.004*cos(loops*tau*u),u*loops/3,t]
 })
 for(let i=0;i<loops;i++){
  const u=(i+.5)/loops
  tor('linen',x+(u-.5)*w,y-.122+.007*sin(u*9*PI),z,.012,.0021,true,8)
 }
}
function restCell(){
 // Kurnalı fig. 16, read as a furnished interior. We cannot identify the objects
 // on the bedding from the single exposure. Textiles are original approximations.
 wall('hcKirmizi',0,.302,-.892,2.933,.398,1.141)
 box('hcDokuma',0,.51,-.891,2.942,.05,1.159)
 for(let j=-1;j<=1;j++){
  at(.966*j,.695,-1.334,-j*.015,()=>{
   box('hcKirmizi',0,0,0,.962,.354,.167,0,0,-.084)
   box('hcDokuma',0,.006,.089,.924,.304,.021)
   for(const s of [-1,1])rod('post',[s*.468,-.157,.076],[s*.468,.17,.055],.009)
  })
 }
 edging(0,.845,-1.208,2.88)
 for(const s of [-1,1])at(s*1.382,0,-.851,-s*PI/2,()=>{
  box('hcKirmizi',0,.686,0,1.087,.369,.162)
  edging(0,.845,.101,1.045)
 })
 // Drooping kilim across the front edge, and a little white fringe.
 gridSurface('kilim',84,12,(u,t)=>{
  const sag=sin(PI*u),f=.011*sin(22*u*PI+1.1*t)
  return [(u-.5)*2.865,.55-.15*sag+.063*cos(tau*u)+.145*t-.009*cos(17*u)+.015*sin(3*t),-.335+f+.025*sag*t,u,.94*t]
 })
 for(let i=0;i<108;i++){
  const u=i/107,x=(u-.5)*2.864,y=.55-.15*sin(PI*u)+.063*cos(tau*u)-.009*cos(17*u)
  rod('linen',[x,y,-.337+.011*sin(22*u*PI)],[x+.007*sin(i),y-.032,-.329],.003,.002,5)
 }
 // Rolled fabric and two folded blankets leave a clear view of the rear window.
 at(.821,0,-.912,-.166,()=>{
  box('hcCivit',0,.574,0,.61,.077,.425)
  box('hcKirmizi',-.023,.633,-.015,.533,.049,.408)
  box('linen',.008,.677,-.019,.511,.038,.391)
 })
 ball('hcCivit',.224,.598,-.894,.158,.081,.162)
 cyl('wood',-.152,.587,-.774,.08,.099,.087,22)
 tor('brass',-.152,.636,-.774,.086,.006)
 // One folded inner shutter to the right of the rear window.
 at(.415,0,-1.74,-1.218,()=>{
  box('wood',.18,1.327,0,.382,1.212,.042)
  for(let j=0;j<3;j++){
   box('kiraz',.177,.921+.404*j,.031,.329,.343,.024)
   box('wood',.177,.921+.404*j,.047,.266,.292,.018)
  }
 })
 edging(0,1.98,-1.211,1.344)
}
