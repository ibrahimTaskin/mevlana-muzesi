import {gridSurface} from './decoration.js'
// Ground plan read from Tanrıkorur fig. 4, sections from fig. 5.
// +X is east and +Z is south. The published plan has north at the bottom.
// Local (0,0) is the axis through the single column, opposite the wash basin.
import * as T from 'three'
import {PI,tau,cos,sin,mat,add,box,wall,at,area,rod,ball,cyl,tor,arch,lathe,light,block,dome,facade} from './geometry.js'
import {displayKitchen,lowTable,hang,teapot} from './matbah-objects.js'
import {flight,archive} from './matbah-stair.js'
import {training} from './matbah-somat.js'
import {meetingRoom} from './meydan.js'
import {mbFrame as F} from './matbah-layout.js'
mat('mbBadana',0xf3eee5,.925,0,'white_plaster_02',2.71)
mat('mbAndezit',0xb4a895,.91,0,'sandstone_blocks_05',3.82)
mat('mbYontu',0xc3b9aa,.86,0,'marble_01',1.06)
mat('mbDamar',0xb1aaa1,.59,0,'gokMermer',1.09)
mat('mbKenar',0x434965,.872)
mat('mbSari',0x99744c,.72,.056)
mat('mbDuman',0x483930,.92,0,'grey_plaster',1.39)
mat('mbTavan',0xe5d3b6,.92,0,'wood_floor',1.78)
mat('mbPervaz',0x6e4935,.55,0,'wood_floor',1.51)
mat('mbTugla',0xb57754,.69,0,'white_sandstone_bricks',1.57)
mat('mbGolge',0x151914,.94)
mat('mbTul',0xb1a28f,.96,0,'@mbOrtu',1,.026,.69)
mat('mbCam',0xb5ccdb,.16,.09,'',1,.19,.166)
mat('mbNefes',0xb19162,.61,.18)
mat('mbRevak',0xe0ceaa,.89,0,'white_sandstone_bricks',2.71)

function flat(m,pts,depth,x,y,z){
 const sh=new T.Shape(pts.map(q=>new T.Vector2(...q)))
 add(new T.ExtrudeGeometry(sh,{depth,bevelEnabled:false}),m,x,y,z-depth/2)
}
// Segmental intrados. Start at the left impost, finish at the right.
function round(x,y,z,w,r,h,d,m='mbAndezit',seg=13){
 const pt=(a,t)=>[(w*.5+t)*cos(a),(r+t)*sin(a)]
 for(let i=0;i<seg;i++){
  const a=PI*i/seg,b=PI*(i+1)/seg,pts=[]
  for(let j=0;j<=3;j++)pts.push(pt(a+(b-a)*j/3,0))
  for(let j=3;j>=0;j--)pts.push(pt(a+(b-a)*j/3,h))
  flat(i%2||m!=='mbAndezit'?m:'mbYontu',pts,d,x,y,z)
 }
}
function roundCap(m,x,y,z,w,r,h,d){
 const pts=Array.from({length:37},(_,j)=>[-w*.5*cos(PI*j/36),r*sin(PI*j/36)])
 flat(m,[...pts,[w*.5,h],[-w*.5,h]],d,x,y,z)
}
function curve(m,pts,r=.009,n=20){
 const c=new T.CatmullRomCurve3(pts.map(q=>new T.Vector3(...q)))
 add(new T.TubeGeometry(c,n,r,5,false),m)
}
// Brown scrolls and blue fillets from the somat photograph. No invented text.
function crest(y,w){
 at(0,y,-.309,0,()=>{
  for(const side of [-1,1]){
   for(let i=0;i<3;i++){
    const a=.136+i*.171,b=.146-i*.068
    const pts=Array.from({length:19},(_,k)=>{
     const q=k/18,t=5.1*q-2.1,r=.12*(1-.86*q)
     return [side*w*(a+r*cos(t)),b+r*sin(t),0]
    })
    curve('mbSari',pts,.011,19)
    for(let j=0;j<3;j++)ball('mbSari',side*w*(a-.063+.052*j),b+.114+.022*sin(j*2.3),0,.015,.032,.009,7)
   }
   curve('mbSari',[[0,.014,0],[side*.098,.135,0],[side*.078,.244,0],[0,.313,0]],.013)
   for(let i=0;i<=8;i++)ball('mbSari',side*.013*i,.39-.012*i,0,.012,.038,.009,6)
  }
  ball('mbKenar',0,.175,0,.032,.072,.013,10)
 })
}
function window(x,z,angle,w,sill,head,top,decorate=true,high=false){
 at(x,0,z,angle,()=>{
  const h=head-sill,r=w*.43
  if(!high)wall('stone',0,sill/2,0,w,sill,.55)
  else box('stone',0,(sill+4.15)/2,0,w,sill-4.15,.55)
  roundCap('stone',0,head,0,w,r,top-head,.55)
  roundCap('mbBadana',0,head,-.28,w,r,top-head,.015)
  if(sill>.3)box('mbBadana',0,(sill+(high?4.15:0))/2,-.28,w,sill-(high?4.15:0),.015)
  box(decorate?'pane':'mbCam',0,sill+h/2,.049,w,h,.015)
  flat('mbCam',Array.from({length:25},(_,i)=>[w*.495*cos(PI*i/24),r*sin(PI*i/24)]),.014,0,head,.049)
  for(const s of [-1,1]){
   box('mbPervaz',s*(w/2-.04),sill+h/2,.05,.08,h,.11)
   if(decorate)box('mbKenar',s*(w/2+.017),sill+h/2,-.291,.025,h,.019)
  }
  for(let i=0;i<=4;i++)box('mbPervaz',0,sill+i*h/4,.065,w,i%4===0?.077:.033,.073)
  for(let j=-1;j<=1;j++)box('mbPervaz',j*w*.236,(sill+head+r*Math.sqrt(1-(j*.472)**2))/2,.047,.046,h+r*Math.sqrt(1-(j*.472)**2),.062)
  for(let i=0;i<=5;i++)box('iron',(i-2.5)*w/6,sill+h/2,.219,.016,h+.048,.016)
  for(const b of [.21,.49,.77])box('iron',0,sill+h*b,.216,w,.019,.019)
  round(0,head,.062,w-.115,r-.057,.064,.085,'mbPervaz',16)
  round(0,head,.294,w,r,.167,.096)
  for(const s of [-1,1])box('mbYontu',s*(w/2+.078),sill+h/2,.304,.163,h,.095)
  box('mbYontu',0,sill-.046,0,w+.34,.123,.728)
  if(decorate){
   round(0,head,-.296,w,r,.032,.013,'mbKenar',24)
   crest(head+r+.022,w)
   // Gathered linen between the transom and the tall window.
   gridSurface('mbTul',132,7,(u,t)=>{
    const a=22*PI*u+.4*t
    const hem=.033*(1-cos(44*PI*u))+.009*sin(7*u*PI)
    return [(u-.5)*(w-.022-.025*t),head-.33+t*.326-(1-t)*hem,-.119-.022*sin(a)-.012*cos(2*a),2.1*u,.52*t]
   })
   light(0,head-.17,-.5,66,0xfff7e5,.76)
  }
 })
}
function plasterSide(cx,z,angle,width,y,top,centers=[],w=1.29,sill=1.59,head=3.99,decor=true){
 at(cx,0,z,angle,()=>{
  let left=-width/2
  function panel(l,r){
   if(r-l<.002)return
   const x=(l+r)/2,h=top-y
   wall('stone',x,y+h/2,0,r-l,h,.55)
   box('mbBadana',x,y+h/2,-.28,r-l,h,.015)
   if(decor){
    box('mbKenar',x,sill-.012,-.296,r-l,.025,.021)
    box('mbPervaz',x,.971,-.293,r-l,.181,.036)
   }
  }
  for(const x of centers){
   panel(left,x-w/2)
   window(x,0,0,w,sill,head,top,decor,y>3)
   left=x+w/2
  }
  panel(left,width/2)
  for(let j=0;j<3;j++)box(j===1?'cut':'stone',0,top-.293+j*.108,.298,width+.035,.104,.116+j*.048)
 })
}
function surface(m,fn,n,k){
 const pos=[],uv=[],indices=[]
 for(let j=0;j<=k;j++)for(let i=0;i<=n;i++){
  pos.push(...fn(2*i/n-1,2*j/k-1))
  uv.push(i*1.84/n,j*1.84/k)
  if(i&&j){const q=j*(n+1)+i;indices.push(q-n-2,q-n-1,q,q-n-2,q,q-1)}
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(indices);g.computeVertexNormals();add(g,m)
}
const pointed=t=>Math.sqrt(Math.max(0,1-((Math.abs(t)+.45)/1.45)**2))/.950624
function groin(x,z,w,d,y,h,edge=false){
 const fn=(u,v)=>[x+u*w/2,y+h*pointed(Math.min(Math.abs(u),Math.abs(v))),z+v*d/2]
 surface('mbBadana',fn,44,44)
 if(edge)for(const s of [-1,1])for(let i=0;i<28;i++){
  const q=t=>{const [x,y,z]=fn(t,s*t);return [x,y-.018,z]}
  rod('mbKenar',q(i/14-1),q((i+1)/14-1),.016,.016,6)
 }
}
function roof(x,z,w,d,y,h){
 const slope=Math.atan2(2*h,d)
 for(const s of [-1,1]){
  const len=Math.hypot(d/2,h)
  box('lead',x,y+h/2,z+s*d/4,w,.138,len,0,0,s*slope)
  for(let i=-Math.floor(w);i<=Math.floor(w);i++)
   box('zinc',x+i*.487,y+h/2+.081,z+s*d/4,.033,.034,len,0,0,s*slope)
 }
 cyl('zinc',x,y+h+.031,z,.009,.01)
 rod('zinc',[x-w/2,y+h+.055,z],[x+w/2,y+h+.055,z],.066)
 for(const s of [-1,1])at(x+s*(w/2-.302),y,z,s*PI/2,()=>{
  flat('stone',[[-d/2,-.082],[0,h],[d/2,-.082]],.36,0,0,0)
 })
}
function vaults(){
 for(const s of [-1,1]){
  const x=2.756*s
  groin(x,5.59,5.536,5.81,5.407,2.368,true)
  arch('mbAndezit',x,5.407,2.676,5.141,2.344,.226,.438,17,'mbYontu')
  arch('mbBadana',x,5.405,2.676,5.149,2.343,.214,.374,1,'mbBadana',2.86)
  rod('iron',[x-2.67,5.316,2.673],[x+2.67,5.316,2.673],.036)
  // The central transverse rib sits on a single round marble pier.
  for(const sig of [-1,1])flat('mbBadana',[[sig*2.57,0],[sig*2.801,0],[sig*2.801,2.86]],.321,x,5.407,2.676)
  wall('mbAndezit',5.37*s,2.703,2.74,.311,5.413,.56)
  for(const y of [1.01,5.212,5.367])box('mbYontu',5.37*s,y,2.74,.428,.12,.652)
 }
 at(0,0,5.56,PI/2,()=>{
  arch('mbAndezit',0,5.41,0,5.365,2.317,.268,.429,17,'mbYontu')
  rod('iron',[-2.866,5.33,0],[2.864,5.33,0],.036)
 })
 lathe('mbDamar',0,0,2.66,[[.346,.79],[.346,1.001],[.271,1.056],[.255,1.154],[.234,1.239],[.222,4.953],[.248,5.04],[.239,5.112],[.283,5.205],[.359,5.289],[.345,5.332]],48)
 for(const y of [1.077,5.038])tor('mbNefes',0,y,2.66,.25,.021,false,48)
 box('mbYontu',0,5.372,2.66,.775,.134,.73);block(0,2.66,.66,.61)
 // The tall hearth hall and the north room have separate roof ridges.
 surface('mbBadana',(a,b)=>[5.533*a,6.982+1.832*pointed(b),-.382+3.086*b],32,46)
 surface('mbBadana',(a,b)=>[1.73+3.81*a,6.914+1.816*Math.sqrt(Math.max(0,1-b*b)),-5.734+2.26*b],28,42)
 for(const x of [-1.164,2.784])at(x,0,-5.734,PI/2,()=>{
  round(0,6.914,0,4.508,1.814,.187,.321)
 })
 for(const x of [-3.906,.135,4.31])at(x,0,-.365,PI/2,()=>{
  arch('mbAndezit',0,6.961,0,6.122,1.827,.167,.301,15,'mbYontu')
 })
 for(const z of [-2.44,.979])rod('iron',[-5.444,6.667,z],[5.444,6.667,z],.032)
 box('lead',0,8.265,5.856,12.563,.189,6.535)
 for(let i=-12;i<=12;i++)box('zinc',i*.496,8.391,5.891,.031,.06,6.55)
 roof(0,-.397,12.472,6.887,8.178,1.336)
 roof(1.716,-5.913,9.144,5.051,8.17,1.285)
}

function passage(x,z,w,y,top,d=.39,stone='mbAndezit'){
 const r=w*.294
 roundCap('mbBadana',x,y,z,w,r,top-y,d)
 for(const side of [-1,1]){
  round(x,y,z+(d*.5+.038)*side,w,r,.19,.13,stone)
  for(const sign of [-1,1]){
   for(let i=0;i<7;i++)box(i%2?'mbYontu':stone,x+sign*(w*.5+.092),(i+.5)*y/7,z+(d*.5+.038)*side,.183,y/7-.006,.123)
  }
 }
}
function portico(){
 // Each small chamber is entered independently from the entrance porch.
 const x=1.462
 for(const s of [-1,1]){
  wall('mbBadana',x+s*1.184,2.021,-5.753,.378,4.042,4.55)
  box('mbAndezit',x+s*.98,.36,-5.733,.057,.71,4.383)
 }
 surface('mbBadana',(u,v)=>[x+u,2.673+Math.sqrt(Math.max(0,1-u*u))*.807,-5.758+2.244*v],26,8)
 for(const [a,b] of [[-2.39,.716],[2.208,5.822]]){
  wall('mbBadana',(a+b)/2,1.996,-3.48,b-a,3.992,.367)
  box('mbAndezit',(a+b)/2,.381,-3.274,b-a,.58,.049)
 }
 passage(x,-3.48,1.502,2.323,3.941,.357)
 for(const side of [-1,1]){
  const x0=side*1.429+1.446,inner=side>0?5.794:-2.34
  // South wall of vestibule rooms, low cupboard, turned hearth and window.
  const a=Math.min(x0,inner),b=Math.max(x0,inner),door=x0+side*.579
  for(const [left,right] of [[a,door-.46],[door+.46,b]]){
   if(right-left>.001)wall('stone',(left+right)/2,2.005,-8.061,right-left,4.01,.36)
  }
  passage(door,-8.061,.92,2.05,3.995,.362,'mbRevak')
  box('mbPervaz',door+.519*side,1.1,-7.615,.077,2.123,.852)
  box('mbTavan',(a+b)/2,3.881,-5.796,b-a,.113,4.44)
  for(let i=0;i<9;i++)box('mbPervaz',(a+b)/2,3.779,-7.616+i*.474,b-a,.129,.138)
  box('mbKilim',(a+b)/2,.126,-5.687,b-a-.27,.036,3.531)
  wall('mbPervaz',(a+b)/2,.268,-4.005,b-a-.15,.31,.713)
  box('mbYastik',(a+b)/2,.484,-4.018,b-a-.14,.154,.677)
  for(let i=0;i<4;i++)box('mbYastik',a+(b-a)*(i+.5)/4,.777,-3.811,(b-a)*.244,.442,.154,0,0,-.148)
  light((a+b)/2,2.524,-5.64,82,0xffe1b5,.65)
 }
 passage(x,-8.061,1.501,2.54,4.076,.363)
 for(const s of [-1,1]){
  wall('mbRevak',x+.899*s,2.013,-8.061,.296,4.026,.36)
  box('mbPervaz',x+s*.825,1.289,-7.646,.101,2.407,.769)
  for(const dy of [.67,1.813])box('carve',x+s*.768,dy,-7.662,.03,.977,.622)
  box('mbPervaz',x,2.543,-8.064,1.493,.069,.063)
  for(let j=0;j<9;j++)box('iron',x-.63+j*.157,2.55+.213*Math.sqrt(1-((j-4)*.21)**2),-8.064,.016,.445*Math.sqrt(1-((j-4)*.21)**2),.024)
 }
 // Bracketed arcade, east and west groins and shallow central dome.
 box('slab',1.741,.046,-7.377,8.28,.112,7.81)
 for(let i=0;i<3;i++){
  const x=1.748+(i-1)*2.787
  if(i===1){
   dome(x,4.018,-9.604,1.501,1.295,16,'lead','mbBadana',.36)
   for(const s of [-1,1])box('mbRevak',x+s*1.366,3.67,-9.629,.201,.801,3.026)
  }else{
   groin(x,-9.638,2.864,3.114,3.074,.983)
   box('lead',x,4.213,-9.6,2.982,.227,3.694)
  }
  flat('mbRevak',[...Array.from({length:33},(_,k)=>[1.257*(k/16-1),1.028*pointed(k/16-1)]),[1.405,0],[1.405,1.37],[-1.405,1.37],[-1.405,0]],.484,x,2.806,-11.164)
  // Glazed side bays are visible in the more recent views of the portico.
  if(i!==1)at(x,0,-11.164,0,()=>{
   wall('mbRevak',0,.294,0,2.512,.589,.298)
   box('mbYontu',0,.59,0,2.576,.131,.353)
   box('mbCam',0,1.698,0,2.432,2.108,.023)
   for(let j=-3;j<=3;j++){
    box('mbPervaz',j*.401,1.716,0,j%3===0?.088:.037,2.234,.103)
    box('iron',j*.341,1.716,-.082,.016,2.21,.014)
   }
   for(const y of [.669,1.37,2.072,2.819])box('mbPervaz',0,y,0,2.471,.061,.101)
   flat('mbBadana',Array.from({length:33},(_,k)=>[1.257*(k/16-1),1.028*pointed(k/16-1)]),.121,0,2.806,0)
  })
  if(i===1){
   const roof=new T.Shape().moveTo(-1.48,-1.608).lineTo(1.48,-1.608).lineTo(1.48,1.609).lineTo(-1.48,1.609)
   const hole=new T.Path();hole.absarc(0,0,1.374,0,tau,true);roof.holes.push(hole)
   add(new T.ExtrudeGeometry(roof,{depth:.167,bevelEnabled:false}),'mbBadana',x,3.937,-9.604,1,1,1,-PI/2)
  }
  arch('mbYontu',x,2.81,-11.468,2.494,1.024,.143,.127,15,'mbAndezit')
  rod('iron',[x-1.407,2.796,-11.144],[x+1.407,2.796,-11.144],.026)
  hang(x,3.918,-9.675,.993,.178,36)
 }
 for(let i=0;i<=3;i++){
  const x=1.748+(i-1.5)*2.787
  lathe('mbDamar',x,0,-11.164,[[.218,0],[.218,.247],[.153,.352],[.149,2.47],[.193,2.592],[.224,2.69]],32)
  box('mbYontu',x,2.731,-11.164,.477,.151,.47);block(x,-11.164,.407,.407)
  if(i!==0)at(x,0,-9.636,PI/2,()=>{
   flat('mbRevak',[...Array.from({length:33},(_,k)=>[1.344*(k/16-1),1.066*pointed(k/16-1)]),[1.52,0],[1.52,1.247],[-1.52,1.247],[-1.52,0]],.322,0,2.806,0)
   arch('mbYontu',0,2.806,0,2.668,1.053,.157,.381,15,'mbAndezit')
   rod('iron',[-1.55,2.787,0],[1.55,2.787,0],.023)
   box('mbYontu',1.408,2.728,0,.456,.167,.427)
  })
 }
 for(let j=0;j<3;j++)box('mbYontu',1.728,.031+j*.024,-12.071+j*.281,2.248,.07,.298)
 // Stove, shelf and coffee pots in the western chamber.
 at(-1.856,.036,-5.647,PI/2,()=>{
  for(const s of [-1,1])box('mbBadana',s*.699,1.628,-.081,.24,1.24,.417)
  round(0,2.187,-.032,1.173,.464,.194,.459,'mbBadana',24)
  roundCap('mbBadana',0,2.187,-.06,1.512,.607,1.344,.386)
  for(const s of [-1,1])box('mbKenar',s*.682,1.127,.156,.233,.157,.092)
 })
 wall('mbPervaz',-1.769,.55,-5.648,.657,.871,1.708)
 box('mbYontu',-1.758,1.018,-5.648,.807,.11,1.829)
 box('mbGolge',-2.049,1.537,-5.648,.054,1.01,1.214)
 for(let j=0;j<2;j++){
  box('mbPervaz',-1.974,1.404+j*.536,-5.64,.232,.047,1.32)
  for(let i=-2;i<=2;i++)cyl('mbYontu',-1.918,1.481+j*.536,-5.65+i*.227,.046,.111,.059,20)
 }
 for(let i=0;i<3;i++)teapot(-1.641,1.075,-6.194+i*.553,.67)
 lowTable(4.237,.132,-5.293,.609)
}
function gables(){
 plasterSide(0,8.738,0,12.14,0,8.19,[-4.235,-1.491,1.491,4.235])
 for(const s of [-1,1]){
  plasterSide(5.806*s,5.563,s*PI/2,5.796,0,8.19,[-1.386,1.386])
  plasterSide(5.806*s,-.431,s*PI/2,6.206,0,8.19,s===-1?[1.45]:[],1.021,1.157,4.506,false)
  wall('stone',s*5.806,4.12,2.671,.551,8.24,.216)
 }
 plasterSide(5.806,-5.832,PI/2,4.603,0,8.16,[.377],.952,1.192,2.917,false)
 // A north window above the portal on each side.
 plasterSide(1.769,-8.013,PI,8.64,4.15,8.162,[-2.25,2.224],1.077,5.279,6.529,false)
 plasterSide(-2.355,-5.847,-PI/2,4.713,4.15,8.163,[.08],.921,5.52,6.5,false)
 wall('stone',-4.18,4.081,-3.549,3.606,8.162,.455)
 wall('mbAndezit',4.893,1.676,.357,1.186,3.35,2.23)
 box('mbAndezit',4.978,5.81,-.153,1.122,4.63,5.96)
 box('mbBadana',4.391,5.545,-.309,.074,5.037,6.102)
 box('mbBadana',4.373,1.534,-1.704,.079,3.136,3.369)
 box('mbBadana',4.352,1.564,1.421,.117,3.164,2.848)
 box('mbAndezit',4.966,1.851,2.053,1.202,3.802,1.226)
}
function floor(){
 box('slab',-1.369,.041,2.54,8.841,.122,12.18)
 box('slab',5.092,.041,2.54,1.394,.122,12.18)
 box('slab',3.723,.041,-2.166,1.344,.122,2.768)
 box('slab',3.723,.041,5.051,1.344,.122,7.158)
 box('mbPervaz',0,.434,5.547,11.018,.673,5.817)
 for(let k=0;k<27;k++)box('mbTavan',0,.811,2.756+k*.214,11.017,.082,.211)
 box('mbYontu',0,.444,2.548,.649,.718,.478)
 box('mbPervaz',-1.848,.475,2.593,6.747,.745,.117)
 // Single low flight serves both the seki and the archive stair landing.
 for(let j=0;j<4;j++){
  const y=.102+(j+1)*.1875
  box(j===3?'mbPervaz':'mbYontu',2.283,(y+.102)/2,1.55+j*.318,1.45,y-.102,.326)
  box(j===3?'mbTavan':'mbDamar',2.283,y-.026,1.535+j*.318,1.473,.052,.331)
 }
 block(-1.87,2.652,6.747,.13)
 box('mbTavan',3.738,.464,2.021,1.49,.776,1.321)
 box('mbPervaz',3.725,.462,1.367,1.485,.74,.043)
}
export function matbah(){
 at(F.x,0,F.z,0,()=>{
  area('matbah',()=>{gables();floor()})
  area('matbahTonoz',vaults)
  area('mbGiris',portico)
  area('kazanci',()=>{flight();archive()})
  area('matbahSergi',displayKitchen)
  area('mbSomat',training)
 })
 meetingRoom(passage)
}
