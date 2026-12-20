// Konya. World +X east, +Z south. All units metres. Source measurements in docs/bahce.md.
import * as T from 'three'
import {PI,tau,sin,cos,at,area,ring,box,block,light,cyl,tor,ball,rod,lathe,dome,arch,add,mat} from './geometry.js'
const calcite='mermerAk',grey='mermerBoz',warm='mermerBal',chalk='badana',ochre='godene',soot='kabartma',sea='dolap',bord='silme',wood='darkCedar'
const V=(x,y)=>new T.Vector2(x,y)
function mould(m,x,y,z,rx,ry,rz,angle=0){
 add(new T.SphereGeometry(1,9,6),m,x,y,z,rx,ry,rz,0,0,angle)
}
function path(m,pts,r,n=14){
 add(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),n,r,5,false),m)
}
function edge(m,pts,depth,z,b=.002){
 const shape=new T.Shape(pts.map(([x,y])=>V(x,y)))
 add(new T.ExtrudeGeometry(shape,{depth:depth-2*b,bevelThickness:b,bevelSize:b,bevelSegments:2,bevelEnabled:b>0}),m,0,0,z+b)
}
function panel(m,x,y,z,w,h,tilt=0){
 add(new T.PlaneGeometry(w,h),m,x,y,z,1,1,1,tilt)
}
// Four courses meet at the corners. Negative inset means an overhanging lip.
function border(m,w,d,y,h,k=0,b=.018){
 const a=w/2+k,c=d/2+k
 for(const s of [-1,1]){
  box(m,0,y,s*(c-b/2),2*a,h,b)
  box(m,s*(a-b/2),y,0,b,h,2*c-2*b)
 }
}
function platform(m,w,d,y,h,b=.014){
 const k=Math.min(b,h*.32)
 box(m,0,y+h*.5,0,w,h-2*k,d)
 box(m,0,y+h-k/2,0,w-k,k,d-k)
 box(m,0,y+k/2,0,w-k,k,d-k)
 for(const s of [-1,1]){
  const yy=y+(s<0?k:h-k)
  for(const side of [-1,1]){
   rod(m,[-w/2+k,yy,side*(d/2-k)],[w/2-k,yy,side*(d/2-k)],k,k,9)
   rod(m,[side*(w/2-k),yy,-d/2+k],[side*(w/2-k),yy,d/2-k],k,k,9)
  }
 }
}
// A tapered pointed section in the east-west direction, with ruled northern and southern faces.
function chest(key,L,w0,w1,h0,h1){
 const shape=[[.5,0],[.5,.418],[.489,.526],[.452,.626],[.375,.736],[.258,.836],[.115,.931],[0,1]]
 const sec=shape.concat(shape.slice(0,-1).reverse().map(([x,y])=>[-x,y]))
 const pts=[],idx=[],uv=[]
 for(let i=0;i<=32;i++)for(let j=0;j<sec.length;j++){
  const t=i/32
  pts.push(L*(t-.5),sec[j][1]*(h0*(1-t)+h1*t),sec[j][0]*(w0*(1-t)+w1*t))
  uv.push(t,j/(sec.length-1))
  if(i&&j){
   const c=i*sec.length+j,b=c-sec.length
   idx.push(b-1,b,c,c,c-1,b-1)
  }
 }
 for(const s of [0,32]){
  const base=s*sec.length
  for(let j=1;j<sec.length-1;j++)if(s)idx.push(base,base+j+1,base+j);else idx.push(base,base+j,base+j+1)
 }
 idx.push(0,sec.length-1,pts.length/3-1,0,pts.length/3-1,32*sec.length)
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pts,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx)
 g.computeVertexNormals();add(g,key)
}
function strip(key,L,w0,w1,h0,h1,side,lo,hi){
 // Map a line of type onto the actual tapered stone, using the same curve as its cross-section.
 const pts=[],uv=[],ids=[]
 const shell=[[.5,0],[.5,.418],[.489,.526],[.452,.626],[.375,.736],[.258,.836],[.115,.931],[0,1]]
 const curve=y=>{
  let i=1
  while(shell[i][1]<y)i++
  const [x0,y0]=shell[i-1],[x1,y1]=shell[i]
  return x0+(y-y0)/(y1-y0)*(x1-x0)
 }
 for(let j=0;j<=22;j++)for(let i=0;i<=12;i++){
  const t=side>0?i/12:1-i/12,u=.009+.982*t,v=lo+(hi-lo)*j/22
  pts.push((u-.5)*L,v*(h0*(1-u)+h1*u),side*(curve(v)*(w0*(1-u)+w1*u)+.0016))
  uv.push(i/12,j/22)
  const a=j*13+i
  if(i&&j)ids.push(a-14,a-13,a,a,a-1,a-14)
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pts,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setIndex(ids);g.computeVertexNormals();add(g,key)
}
function turban(){
 lathe(calcite,0,0,0,[[.044,0],[.051,.018],[.048,.04],[.069,.049],[.073,.11],[.05,.137],[.035,.15],[.033,.179],[.024,.192],[0,.199]],32)
 for(let i=-3;i<=3;i++){
  const y=.094+i*.013,r=.081-i*i*.0016
  add(new T.TorusGeometry(r,.012,6,30),calcite,0,y,0,1,1,1,PI/2,.18,.39)
 }
 for(let i=0;i<5;i++)path(calcite,[[-.065,.04+i*.011,-.011],[-.028,.051+i*.011,-.08],[.048,.114+i*.011,-.061],[.069,.132+i*.011,0]],.009)
}
function hurrem(){
 at(0,.11,.133,0,()=>{
  // Hümeyra Türk and Hacer Kara, figures 2, 3 and 14–17.
  block(0,0,2.354,1.667)
  platform('ortakTas',2.354,1.667,0,.156)
  for(const x of [-.824,.672])box(soot,x,.1561,0,.0024,.0004,1.621)
  at(0,.158,-.728,0,()=>{
   ring(8,.031,()=>ball('sekizYaprak',0,0,0,.011,.0028,.025,10))
   cyl(soot,0,0,0,.012,.004)
  })
  at(0,.156,.4,0,()=>{
   platform(grey,2.19,.649,0,.149)
   platform(calcite,1.833,.373,.149,.116,.006)
   border(soot,1.826,.368,.255,.007,.004)
   at(0,.265,0,0,()=>{
    chest('hurremGovde',1.70,.27,.19,.25,.19)
    for(const s of [-1,1]){
     const face=s<0?'Hn':'Hs'
     strip('inscription'+face+'1',1.70,.27,.19,.25,.19,s,.43,.96)
     strip('inscription'+face+'2',1.70,.27,.19,.25,.19,s,.02,.413)
     at(0,0,0,s<0?PI:0,()=>panel('inscription'+face+'3',0,-.056,.1876,1.799,.087))
     rod(soot,[-.85,.104,s*.135],[.85,.079,s*.095],.0017)
    }
   })
  })
  at(0,.156,-.356,0,()=>{
   platform(calcite,1.601,.461,0,.119,.008)
   platform(calcite,1.121,.319,.119,.089,.005)
   for(const s of [-1,1]){
    at(0,0,0,s<0?PI:0,()=>{
     panel('inscriptionPafta',0,.0595,.2312,1.578,.098)
     panel('inscriptionPafta',0,.165,.1601,1.097,.069)
    })
    border(soot,1.598,.459,.0595+s*.05,.003,.002)
   }
   at(0,.208,0,0,()=>{
    chest('haciGovde',.89,.2,.2,.18,.16)
    for(const s of [-1,1])for(const j of [1,2])strip('inscription'+(s<0?'Bn':'Bs')+j,.89,.2,.2,.18,.16,s,j===1?.457:.012,j===1?.945:.399)
   })
   // Upright stones correspond to the earlier view in figure 14.
   box(calcite,-.612,.303,0,.13,.366,.134)
   for(const i of [-1,1])box(grey,-.612,.3,.0672*i,.109,.312,.003)
   at(-.612,.486,0,0,turban)
   box(calcite,.613,.344,0,.106,.448,.128)
   mould(calcite,.613,.565,0,.053,.031,.064)
  })
 })
}
function mehmet(){
 at(0,.3,0,0,()=>{
  block(0,0,2.159,.672)
  platform(warm,2.159,.672,0,.058,.012)
  platform(warm,1.993,.49,.058,.16)
  border(warm,2.006,.505,.109,.04,.002,.02)
  border(bord,1.973,.473,.207,.009,.006,.014)
  // The 7 cm dimension is used for the low vertical course. The crown is inferred from figure 10.
  box('mehmetGovde',0,.253,0,1.9,.07,.30)
  at(0,.288,0,0,()=>{
   chest('mehmetTac',1.9,.30,.30,.149,.143)
   for(const s of [-1,1])strip(s<0?'inscriptionMn':'inscriptionMs',1.9,.30,.30,.149,.143,s,.035,.92)
  })
 })
}
function sinan(){
 at(0,.11,0,0,()=>{
  block(0,0,1.981,.829)
  platform('sinanAyak',1.981,.829,0,.118)
  at(0,.118,0,0,()=>{
   // Two long slabs terminate against the shorter end stones. Leave a genuine opening through the top.
   const sill=[[0,0],[0,.5],[.148,.5],[.148,.453],[.146,.443],[.126,.431],[.123,.409],[.112,.4],[.109,.389],[.109,.105],[.116,.089],[.134,.079],[.146,.065],[.15,0]]
   for(const s of [-1,1]){
    at(0,0,s*.15,s<0?PI:0,()=>at(0,0,0,PI/2,()=>edge('sinanLevha',sill.map(([z,y])=>[-z,y]),1.395,-.6975,0)))
    at(s*.7,0,0,s*PI/2,()=>at(0,0,0,PI/2,()=>edge('sinanBas',sill.map(([z,y])=>[-z,y]),.6,-.30,0)))
    for(const d of [-1,1]){
     box('kilit',s*.695,.502,d*.212,.194,.004,.016)
     for(const k of [-1,1])cyl('kilit',s*.695+.088*k,.505,d*.212,.014,.01,.011,10)
    }
   }
   box('kabartma',0,.006,0,1.398,.01,.299)
   at(-.767,.50,0,0,()=>{
    lathe('sinanSahide',0,0,0,[[.064,0],[.075,.026],[.079,.078],[.056,.12],[.04,.132],[.041,.148],[.077,.168],[.086,.202],[.059,.234],[.03,.25],[.019,.278],[0,.29]],28)
    ring(10,.072,()=>{
     tor(bord,0,.202,.004,.018,.005,true,12)
     mould(calcite,0,.066,0,.007,.041,.008)
    })
   })
  })
 })
}
function carnation(x,y,z,scale=1){
 const m='tasCicek'
 at(x,y,z,0,()=>{
  for(const s of [-1,0,1]){
   const r=s*.07
   path(m,[[0,0,0],[s*.009*scale,.034*scale,0],[r*.72*scale,.084*scale,0],[r*scale,(s?.099:.153)*scale,0]],.0023)
   for(let i=-2;i<=2;i++){
    const a=i*.32
    mould(m,(r+.013*sin(a))*scale,((s?.098:.152)+.015*cos(a))*scale,0,.004,.016*scale,.0028,-a)
   }
   if(s)for(let k=0;k<3;k++){
    const a=.035+.019*k
    path(m,[[s*.012*scale,a*scale,0],[s*.057*scale,(a+.016)*scale,0],[s*.083*scale,(a+.039)*scale,0]],.0021,8)
   }
  }
  mould(m,0,.006,0,.019,.009,.004)
 })
}
function fatma(){
 at(0,.11,0,0,()=>{
  block(0,0,1.833,.694)
  platform(grey,1.833,.694,0,.083)
  at(0,.083,0,0,()=>{
   // Slab height 59 cm excluding the plinth and headstone, east water recess is drilled into the lid.
   box('fatmaGovde',0,.251,0,1.444,.502,.382)
   for(const [y,h,k] of [[.022,.044,0],[.058,.024,-.007],[.077,.014,-.011],[.101,.037,-.014],[.127,.014,-.009],[.429,.014,-.009],[.454,.039,-.009],[.486,.03,-.005]]){
    border('fatmaGovde',1.48,.42,y,h,k,.03)
   }
   const lid=new T.Shape([V(-.74,-.21),V(.74,-.21),V(.74,.21),V(-.74,.21)])
   const basin=new T.Path()
   basin.absellipse(.615,0,.069,.067,0,tau,false)
   lid.holes.push(basin)
   add(new T.ExtrudeGeometry(lid,{depth:.088,bevelEnabled:false,curveSegments:26}),'fatmaGovde',0,.502,0,1,1,1,-PI/2)
   lathe('fatmaSuluk',.615,.535,0,[[0,0],[.03,.004],[.053,.021],[.066,.044],[.069,.055],[.074,.055]],36)
   for(const s of [-1,1])for(const long of [true,false]){
    at(long?0:s*.721,0,long?s*.191:0,long?(s>0?0:PI):s*PI/2,()=>{
     const w=long?1.422:.37
     const k=long?31:8
     for(let i=0;i<k;i++){
      const x=((i+.5)/k-.5)*w
      edge('tasCicek',[[x-.021,.482],[x-.016,.455],[x,.436],[x+.016,.455],[x+.021,.482]],.019,.005,.0006)
      for(const d of [-1,1])mould('tasCicek',x+d*.009,.551,.018,.0055,.022,.0033,-d*.462)
      mould('tasCicek',x,i%2?.537:.561,.019,.006,.017,.004)
      edge('tasCicek',[[x-.02,.088],[x,.12],[x+.02,.088]],.013,.004,.001)
     }
     if(long){
      for(let i=-2;i<=2;i++)carnation(i*.271,.175,.0018,i%2?.926:1.14)
      for(const x of [-.57,-.52,.52,.57])box('tasCicek',x,.277,.003,.009,.263,.005)
     }else carnation(0,.169,.002,1.08)
    })
   }
   at(-.606,.59,0,0,()=>{
    box('fatmaBas',0,.033,0,.203,.066,.202)
    box('fatmaBas',0,.092,0,.181,.052,.169)
    box('fatmaBas',0,.248,0,.12,.272,.132)
    for(const s of [-1,1])edge('fatmaBas',[[-.061,.136],[0,.367],[.061,.136]],.028,s*.055)
    lathe('fatmaBas',0,.384,0,[[.047,0],[.046,.096],[.058,.11],[.094,.115],[.095,.177],[.086,.216],[.061,.239],[.028,.249],[0,.251]],36)
    lathe('fatmaBas',0,.589,0,[[.084,0],[.081,.034],[.063,.067],[.029,.098],[0,.111]],36)
    cyl('tacBoya',0,.544,0,.097,.074,.094,36)
    for(const y of [.506,.584])tor('kilit',0,y,0,.095,.0035,false,44)
    ring(16,.097,()=>{
     mould('tacRumi',0,.529,0,.017,.012,.003)
     for(const s of [-1,1])mould('tacRumi',.009*s,.558,-.001,.003,.016,.003,.58*s)
     ball(calcite,0,.499,0,.006,.006,.006,6)
    })
   })
  })
 })
}
const A=PI/8
// Openings are through-holes in individual wedge-shaped walls, with a separate interior plaster face.
function loop(points){return new T.Path(points.map(p=>V(...p)))}
function segment(w,b,y,h){
 const pts=[[-w/2,b],[w/2,b]]
 for(let j=0;j<=24;j++){
  const t=j/12-1
  pts.push([-.5*w*t,y+h*(1-t*t)])
 }
 return pts
}
function ogive(w,b,y,h){
 const pts=[[-w/2,b],[w/2,b]]
 for(let j=0;j<=24;j++){
  const t=j/12-1
  pts.push([-.5*w*t,y+h*Math.sqrt(Math.max(0,1-((Math.abs(t)+.45)/1.45)**2))/.950624])
 }
 return pts
}
function apertureFrame(w,sill,high,depth,m){
 for(const s of [-1,1])box(m,s*(w/2-.031),sill+high*.5,-depth,.062,high,.088)
 for(const y of [sill+.028,sill+high-.028])box(m,0,y,-depth,w,.056,.088)
}
function sash(w,sill,h,t,kind){
 const m=kind==='fatma'?sea:wood, frame=pair(kind)?'tkSove':bord, inside=-t+.014
 apertureFrame(w,sill,h,t-.009,m)
 box(m,0,sill+h/2,inside,.037,h,.085)
 box(m,0,sill+h*.56,inside,w,.047,.085)
 box('pane',0,sill+h/2,inside+.021,w-.08,h-.072,.011)
 if(pair(kind))box('tkCam',0,sill+h/2,-.125,w,h,.009)
 for(const s of [-1,1]){
  box(pair(kind)?frame:ochre,s*(w/2+.096),sill+h/2,.022,.192,h+.12,.12)
  box(frame,0,sill+(s<0?-.07:h+.08),.028,w+.47,.161,.172)
  box(m,s*(w/2+.062),sill+h/2,-t-.051,.137,h+.191,.095)
  box(m,0,sill+(s<0?-.041:h+.04),-t-.048,w+.301,.095,.101)
 }
 const n=7
 for(let j=1;j<n;j++)rod('iron',[(j/n-.5)*w,sill,-.056],[(j/n-.5)*w,sill+h,-.056],.011)
 for(let j=1;j<=8;j++){
  const y=sill+j/9*h
  rod('iron',[-w/2,y,-.054],[w/2,y,-.054],.012)
  for(let k=1;k<n;k++)box('iron',(k/n-.5)*w,y,-.055,.034,.034,.034)
 }
 if(!pair(kind)&&kind!=='hurrem'){
  arch(bord,0,sill+h+.177,.044,w+.117,.46,.146,.085,13,kind==='sinan'?'gulTas':ochre)
  for(let i=-3;i<=3;i++)mould(bord,i*.065,sill+h+.307,.012,.021,.059,.015,i*.22)
 }
}
function lintel(w,t,kind,outer){
 const black=kind==='hurrem'?'koyuMermer':calcite
 const y=2.203,h=.225
 for(const s of [-1,1]){
  box(black,s*(w/2+.092),1.15,.033,.183,2.144,.177)
  box(pair(kind)?rim:bord,s*(w/2+.239),1.626,.036,.121,3.057,.122)
  box(pair(kind)?face:ochre,s*(w/2+.343),1.735,.028,.082,3.266,.087)
  box(wood,s*(w/2+.017),1.12,-t+.058,.094,2.084,.162)
  box(bord,s*(w/2+.094),2.166,.067,.26,.079,.221)
  // The hinged leaves stand along the jambs on the interior.
  at(s*w/2,.113,-t,PI*s/2,()=>{
   const x=s*w*.238
   box(wood,x,1.015,0,w*.476,2.03,.064)
   for(const hh of [.328,1.027,1.698])for(const f of [-1,1]){
    box('cedar',x,hh,.033*f,w*.355,.538,.019)
    for(const k of [-1,1])box(wood,x+k*w*.17,hh,.042*f,.019,.539,.012)
    for(const k of [-1,1])box(wood,x,hh+.26*k,.042*f,w*.352,.018,.012)
    if(hh===1.027)tor('brass',x+s*.12,hh,.057*f,.052,.0088,true,22)
   }
  })
 }
 box(wood,0,2.163,-t+.052,w,.093,.129)
 for(let i=0;i<15;i++){
  const a=i/15*2-1,b=(i+1)/15*2-1,p=(k,u)=>[k*(w/2+u*.186),y+(h+.178*u)*(1-k*k)]
  edge(i%2?'koyuMermer':calcite,[p(a,0),p(b,0),p(b,1),p(a,1)],.14,-.013,.0015)
  if(kind==='fatma')for(const s of [-1,1]){
   const [x,v]=p((a+b)/2,.5)
   mould(i%2?calcite:'koyuMermer',x+s*.013,v,.129,.01,.039,.003,s*.31)
  }
 }
 // Unlettered inscription beds above the outer door. No inferred historical text.
 if(outer){
  box(ochre,0,2.927,.035,w+.552,.554,.116)
  for(const s of [-1,1])box(bord,0,2.917+s*.256,.107,w+.62,.055,.103)
  for(const s of [-1,1])box(pair(kind)?'tkKitabe':'kitabeYatagi',s*(w+.129)/4,2.931,.099,(w+.106)/2,.397,.025)
  box(pair(kind)?rim:bord,0,3.269,.047,w+.779,.124,.161)
 }
}
function upperWindow(shape,t){
 const z=-t*.43
 if(shape==='round'){
  for(const d of [.024,-t-.024]){
   tor(bord,0,4.197,d,.358,.067,true,36)
   tor(wood,0,4.197,d,.305,.018,true,36)
  }
  for(let k=-2;k<=2;k++){
   const a=k*.094,h=Math.sqrt(.335**2-a*a)
   box('iron',a,4.197,z,.017,h*2,.025)
   box('iron',0,4.197+a,z,h*2,.017,.015)
  }
  add(new T.CircleGeometry(.33,36),'pane',0,4.197,z+.027)
 }else{
  for(const d of [-.054,-t-.056]){
   arch(bord,0,4.448,d,.727,.464,.103,.134)
   for(const s of [-1,1])box(bord,s*.416,3.974,d,.103,.954,.131)
   box(bord,0,3.458,d,.989,.094,.154)
  }
  apertureFrame(.716,3.497,.95,t/2,wood)
  box(wood,0,4.111,z,.034,1.216,.07)
  for(let k=1;k<6;k++){
   const a=(k-3)*.12,h=.94+.46*Math.sqrt(1-((Math.abs(a/.36)+.45)/1.45)**2)/.950624
   box('iron',a,3.5+h/2,-.103,.017,h,.017)
   box('iron',0,3.5+.18*k,-.104,k===5?.684:.72,.017,.017)
  }
  edge('pane',ogive(.712,3.51,4.448,.458),.009,z+.041,0)
 }
}
function cupboard(kind,t){
 const m=kind==='fatma'?sea:wood
 const W=1.36,h=1.69
 box(m,0,1.574,-t-.072,W+.124,h+.171,.142)
 box(kind==='fatma'?sea:'shadow',0,1.575,-t-.152,W,h,.026)
 for(let j=0;j<=3;j++){
  const y=.731+h*j/3
  box(m,0,y,-t-.197,W,.037,.125)
  if(j<3&&kind==='hasan')for(let k=0;k<11;k++){
   const a=.031*sin(j+k*1.39)
   box([wood,'red','cedar','ink'][(k+j)%4],(k-5)*.11,y+.161+a,-t-.19,.092,.277+2*a,.072)
  }
 }
 for(const x of [-W/2,0,W/2])box(m,x,1.57,-t-.251,.051,h+.091,.077)
 for(const y of [.729,2.424])box(m,0,y,-t-.258,W+.104,.06,.08)
 for(const s of [-1,1]){
  box('casePane',s*W/4,1.58,-t-.24,W*.46,1.614,.008)
  ball('brass',s*.067,1.554,-t-.281,.017,.017,.018,8)
 }
}
// The two neighbouring tombs as seen from the Neyzenler side. The datum is
// the paved court. Portal openings and burial furniture keep their own scale.
function pair(kind){return kind==='fatma'||kind==='sinan'}
const face='tkKalker',rust='tkGul',rim='tkSilme',baseStone='tkKaide'
function upperCut(shape,y){
 return shape==='round'
  ?Array.from({length:48},(_,j)=>[.388*sin(j*tau/48),y+.388*cos(j*tau/48)])
  :ogive(.86,y-1.072,y+.456,.476)
}
function upperLight(shape,t,y){
 if(shape==='round'){
  for(let i=0;i<14;i++){
   const p=(j,r)=>[r*sin(j*tau/14),y+r*cos(j*tau/14)]
   const points=[]
   for(let k=0;k<=4;k++)points.push(p(i+k/4,.573))
   for(let k=4;k>=0;k--)points.push(p(i+k/4,.39))
   edge(i%3===1?rust:rim,points,.071,-.018,.003)
  }
  tor(rust,0,y,.04,.583,.018,true,48)
  tor(wood,0,y,-.067,.38,.026,true,48)
  tor(bord,0,y,-t-.01,.398,.052,true,48)
  for(let k=-2;k<=2;k++){
   const a=k*.131,b=Math.sqrt(.386**2-a*a)
   box('iron',a,y,-.082,.022,2*b,.022)
   box('iron',0,y+a,-.071,2*b,.022,.023)
  }
  add(new T.CircleGeometry(.391,48),'tkCam',0,y,-.133)
  edge(rust,[[-.048,y-.54],[.048,y-.54],[0,y-.92]],.031,.004)
 }else{
  for(const [d,m] of [[.013,rim],[-t-.007,bord]]){
   arch(m,0,y+.456,d,.866,.476,.145,.13,11,m)
   for(const s of [-1,1])box(m,s*.506,y-.308,d,.145,1.528,.128)
   box(m,0,y-1.168,d,1.236,.193,.154)
  }
  arch(rust,0,y+.456,.01,1.186,.631,.033,.082)
  for(let k=-2;k<=2;k++){
   const a=k*.156,h=1.528+.476*Math.sqrt(1-((Math.abs(a/.43)+.45)/1.45)**2)/.950624
   box('iron',a,y-1.072+h/2,-.076,.027,h,.032)
  }
  for(let k=1;k<=6;k++)box('iron',0,y-1.072+.276*k,-.085,k===6?.778:.864,.024,.022)
  edge('tkCam',upperCut(shape,y),.01,-.135,0)
 }
}
function relief(kind,w,top,h,span,win){
 // Weathered courses at the foot of each octagon and a thin continuous reveal.
 for(const [y,rise,d,m] of [[.142,.279,.132,baseStone],[.32,.084,.156,rim],[.537,.346,.074,face],[.737,.064,.107,rim]]){
  box(m,0,y,d/2-.008,span+d*.78,rise,d)
 }
 if(kind==='fatma'){
  for(const side of [-1,1])box(rim,side*(span/2-.234),(h+.16)/2,.008,.108,h-1.294,.084)
  // Very shallow arched recess above the paired window registers.
  const width=span-.56
  for(let i=0;i<28;i++){
   const point=(j,r)=>[Math.cos(j*PI/28)*(width/2+r),h-.973+(.443+r)*sin(j*PI/28)]
   edge(rim,[point(i,0),point(i+1,0),point(i+1,.072),point(i,.072)],.062,-.01,0)
  }
  if(!win)box(rust,0,3.073,.01,span-.089,.18,.033)
 }
 if(!win)return
 const spring=top+.202
 edge(rust,ogive(w+.2,spring-.036,spring,.71),.065,-.014)
 arch(rim,0,spring,.046,w+.2,.71,.168,.104,13,rim)
 arch(face,0,spring,.081,w+.129,.673,.044,.068)
 box(rim,0,spring-.031,.074,w+.46,.083,.12)
}
function octant(kind,i,d,h,t,doors,windows,uppers){
 const outside=2*d*Math.tan(A),half=outside/2,inside=(d-t)*Math.tan(A)
 const door=doors.includes(i),win=windows.includes(i),cler=uppers[i]
 const twin=pair(kind),upperY=h*.737
 const w=door?(kind==='hasan'?1.244:1.426):twin?1.014:1.104,top=twin?2.994:2.467,sill=twin?1.083:.68
 const neck=door?segment(w,.003,2.203,.225):win?[[-w/2,sill],[w/2,sill],[w/2,top],[-w/2,top]]:null
 const cap=twin&&cler?upperCut(cler,upperY):cler==='round'?Array.from({length:48},(_,j)=>[.328*sin(j*tau/48),4.197+.328*cos(j*tau/48)]):cler?ogive(.721,3.5,4.448,.462):null
 function wallLine(a){
  const f=new T.Shape([V(-a,0),V(a,0),V(a,h),V(-a,h)])
  for(const p of [neck,cap])if(p)f.holes.push(loop(p))
  return f
 }
 const g=new T.ExtrudeGeometry(wallLine(half),{depth:t,bevelEnabled:false})
 const v=g.attributes.position
 for(let j=0;j<v.count;j++){
  const x=v.getX(j)
  if(Math.abs(x)>half-.0001&&v.getZ(j)<.001)v.setX(j,Math.sign(x)*inside)
 }
 g.computeVertexNormals()
 add(g,twin?face:ochre,0,0,-t)
 add(new T.ShapeGeometry(wallLine(inside+.001)),chalk,0,0,-t-.002)
 if(door){
  for(const s of [-1,1])block(s*(w+outside)*.25,-t/2,(outside-w)/2,t)
  lintel(w,t,kind,kind!=='hasan'||i!==4)
 }else{
  block(0,-t/2,outside-.108,t)
  if(win)sash(w,sill,top-sill,t,kind)
  if(twin)relief(kind,w,top,h,outside,win)
  else for(const y of [.193,.331])box(ochre,0,y,.013,outside+.023,.132,.064)
  if(kind==='hurrem'){
   for(const s of [-1,1])box(bord,s*(half-.263),h/2,.019,.058,h-.981,.054)
   for(const y of [.51,h-.51])box(bord,0,y,.019,outside-.476,.063,.053)
  }
  if(kind==='fatma'){
   box(sea,0,.455,-t-.039,inside*2,.702,.08)
   box('cedar',0,.399,-t-.085,inside*1.64,.346,.013)
   for(const y of [.152,.7,.756])box(sea,0,y,-t-.075,inside*2,.051,.107)
  }else box(wood,0,.166,-t-.023,inside*2,.113,.043)
  if(!win&&(kind==='fatma'&&[1,3,7].includes(i)||kind==='hasan'&&[2,3].includes(i)||kind==='hurrem'&&i===6))cupboard(kind,t)
  if(!win&&(kind==='hurrem'||kind==='sinan')&&i%2){
   const fac=kind==='hurrem'?chalk:wood
   edge(kind==='sinan'?wood:'golgeSiva',ogive(.767,1.006,1.615,.411),.02,-t-.023,0)
   for(const s of [-1,1])box(fac,s*.409,1.317,-t-.059,.061,.627,.128)
   arch(fac,0,1.616,-t-.057,.762,.411,.072,.107)
   box(fac,0,.972,-t-.084,.908,.073,.179)
   if(kind==='sinan')for(const k of [-1,1]){
    box('cedar',k*.176,1.327,-t-.034,.307,.507,.026)
    box('cedar',k*.135,1.749,-t-.034,.204,.17,.028)
   }
  }
 }
 if(cler){
  if(twin)upperLight(cler,t,upperY)
  else upperWindow(cler,t)
 }
 if(kind==='fatma'){
  at(half,0,0,A,()=>{
   lathe(rim,0,.118,0,[[.147,0],[.166,.166],[.137,.205],[.106,.364],[.097,h-.489],[.155,h-.36],[.154,h-.23]],20)
   tor(rim,0,h-.289,0,.162,.018,false,22)
  })
 }
}
function drum(r,h,t,kind){
 const count=kind==='hurrem'?8:16,m=pair(kind)?face:ochre
 const d=r*cos(A),spring=d-t-.014,outer=d*.963
 // Hollow drum and a smooth ring inside. Facets straddle the axes of the lower walls.
 const theta=PI/count
 at(0,0,0,theta,()=>{
  lathe(m,0,h,0,[[spring,-.089],[outer,-.087],[outer,.47],[outer+.022,.513],[outer+.038,.593],[spring,.593],[spring,-.089]],count)
  lathe('lead',0,h,0,[[outer-.121,.587],[outer+.058,.589],[outer+.064,.646],[outer-.122,.648]],count)
 })
 at(0,0,0,A,()=>{
  lathe(m,0,h,0,[[spring,-.069],[r,-.243],[r+.042,-.227],[r+.079,-.127],[r+.21,-.051],[r+.228,.043],[r+.224,.084],[spring,.084]],8)
  lathe('lead',0,h,0,[[r+.245,.062],[r+.246,.128],[outer-.17,.297]],8)
 })
 for(let k=0;k<8;k++){
  at(0,h,0,k*PI/4+A,()=>{
   const l=spring*Math.tan(A)
   const arc=[]
   for(let j=-8;j<=8;j++){
    const a=A*j/8
    arc.push([spring*sin(a),.31,spring*cos(a)])
   }
   const low=[0,-1.046,spring/cos(A)],left=[-l,-.28,spring],right=[l,-.28,spring]
   const data=[]
   for(let j=1;j<arc.length;j++)data.push(...low,...arc[j-1],...arc[j])
   data.push(...low,...left,...arc[0],...low,...right,...arc.at(-1))
   const g=new T.BufferGeometry()
   g.setAttribute('position',new T.Float32BufferAttribute(data,3))
   g.setAttribute('uv',new T.BufferAttribute(new Float32Array(2*data.length/3),2));g.computeVertexNormals()
   add(g,chalk)
   for(const sign of [-1,1]){
    rod(bord,low,[l*sign,.31,spring],.038)
    if(kind==='hurrem'){
     for(let j=0;j<3;j++)rod(bord,low,[l*sign*(.3+j*.23),.296,spring+.12],.024)
    }
   }
   if(kind==='fatma'){
    const z=spring+.035
    mould('madalyon',0,-.579,z,.288,.288,.042)
    tor('gold',0,-.579,z-.016,.27,.01,true,40)
    at(0,-.579,z-.043,PI,()=>panel('inscriptionDisk'+k,0,0,.002,.335,.242))
   }
  })
 }
 lathe(chalk,0,h,0,[[spring-.092,-.205],[spring-.092,.04],[spring-.11,.411],[spring-.12,.503],[spring-.12,.65],[outer-.018,.65]],80)
 for(const y of [.046,.104,.495,.557])tor(bord,0,h+y,0,spring-.12,.035,false,72)
 if(pair(kind))at(0,0,0,A,()=>lathe(baseStone,0,h,0,[[r+.08,-.14],[r+.14,-.122],[r+.161,-.075]],8))
 dome(0,h+.635,0,outer*.958,outer*(pair(kind)?.523:.64),24,'lead',chalk,.34)
}
function portal(h,d,kind){
 const small=kind==='hurrem',half=small?1.287:1.794
 const m=small?calcite:ochre,rad=small?.149:.184
 const width=half*2-2*rad,height=width*.485,top=h+height+.244
 for(const u of [-1,1])for(const v of [-1,1]){
  at(u*half,0,v*half,PI/4,()=>{
   block(0,0,rad*2.16,rad*2.16)
   const start=small?.115:.30
   lathe(calcite,0,start,0,[[0,0],[rad*1.42,0],[rad*1.42,.083],[rad*1.21,.132],[rad*1.22,.173],[rad,.225],[rad*.877,h-start-.383],[rad*1.085,h-start-.332],[rad*1.121,h-start-.284],[0,h-start-.284]],32)
   for(const y of [start+.17,h-.361])tor('kilit',0,y,0,rad*1.144,.014,false,24)
   lathe(calcite,0,h-.296,0,[[rad,0],[rad*1.53,.211],[rad*1.636,.235],[rad*1.624,.293],[0,.293]],8)
   ring(8,0,()=>{
    edge(small?'gulTas':bord,[[0,h-.289],[-.061,h-.174],[0,h-.067],[.061,h-.174]],.03,rad*1.186)
   })
   box(calcite,0,start+.044,0,.566,.087,.566,0,PI/4)
   box(calcite,0,h-.025,0,.578,.087,.578,0,PI/4)
  })
 }
 ring(4,half,()=>{
  arch(ochre,0,h,0,width,height,rad,.494,1,m,top-h)
  arch(m,0,h,.25,width,height,.158,.074,17,small?'gulTas':bord)
  arch(bord,0,h,-.25,width,height,.114,.071,17,small?'gulTas':ochre)
  box(bord,0,top-.029,0,half*2+.582,.091,.593)
  box(ochre,0,top+.067,0,half*2+.623,.109,.613)
  box('lead',0,top+.131,0,half*2+.706,.054,.735)
  if(!small)box(wood,0,h-.071,0,width+.095,.178,.169)
  else rod('iron',[-half,h-.082,0],[half,h-.082,0],.024)
  // Corner infill between square springing and round dome.
  const tri=new T.Shape([V(.159,half-.231),V(half-.219,half-.219),V(half-.231,.159)])
  add(new T.ExtrudeGeometry(tri,{depth:.209,bevelEnabled:false}),ochre,0,top+.134,-half,1,1,1,PI/2)
 })
 at(0,0,0,A,()=>{
  lathe(ochre,0,top,0,[[half-.126,-.16],[half+.073,-.15],[half+.073,.109],[half-.01,small?.194:.618],[half-.156,small?.2:.628],[half-.157,-.16]],8)
  lathe('lead',0,top,0,[[half+.014,small?.161:.58],[half+.014,small?.229:.651],[half-.208,small?.23:.65]],8)
 })
 dome(0,top+(small?.217:.643),0,half*.914,half*.684,16,'lead',chalk,small?.178:.262)
}
function tombBuilding(id,x,z,R,h,t,doors,windows,spec){
 area(id,()=>at(x,0,z,0,()=>{
  if(id==='mehmet'){
   platform('mehmetZemin',4.356,4.356,-.005,.305,.022)
   for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)
    box('acikTas',i*.861,.2999,j*.861,.857,.001,.857)
   portal(3.026,0,id);mehmet()
   return
  }
  const d=R*cos(A),r=d-t
  cyl('acikTas',0,.049,0,R+.048,.122,R+.048,8,A)
  const floor=id==='sinan'||id==='fatma'?'eskiTahta':'icTas'
  cyl(floor,0,.106,0,R-.061,.012,R-.061,8,A)
  const upper=Object.fromEntries(Array.from(spec,(s,i)=>[i,s==='o'?'round':s==='a'?'pointed':null]))
  ring(8,d,i=>octant(id,i,d,h,t,doors,windows,upper))
  drum(R,h,t,id)
  if(id==='hurrem'){
   hurrem()
   at(0,0,-d-1.31,0,()=>{
    platform('icTas',3.27,3.195,-.011,.123)
    portal(3.013,0,id)
   })
  }
  if(id==='sinan')sinan()
  if(id==='fatma')fatma()
  if(id==='hasan'){
   // Sight line into the elevated south platform of Kıbâbü’l-aktâb. A change of level ends the walk here.
   box(ochre,0,.332,-d+.072,1.176,.653,.202)
   for(const y of [.693,.937])box(wood,0,y,-d+.089,1.246,.054,.045)
   for(const s of [-1,1])box(wood,.586*s,.552,-d+.089,.079,.944,.082)
   block(0,-d+.089,1.25,.088)
  }
  // Indirect light approximated in the browser by two broad fill lights.
  light(0,pair(id)?h*.71:4.335,0,149,0xfffaf2,1.476)
  light(0,2.364,-r*.72,73,0xe1efff,1.212,'window')
 }))
}
export function gardenTombs(){
 for(const [key,c,q,map,n] of [
  [calcite,0xfefbf7,.36,'kaseMermer',1.38],[grey,0xd4cac1,.52,'gokMermer',1.18],
  [warm,0xffefc2,.41,'kaseMermer',1.515],[ochre,0xc7b09d,.74,'godene',3.43],
  [chalk,0xeae8db,.81,'kaseMermer',2.19],[bord,0xead5b6,.68,'kaseMermer',1.273],
  [soot,0x776d5e,.71,'grey_plaster',1.35],['gulTas',0xbd6751,.73,'kaseMermer',1.83],
  ['golgeSiva',0x98897a,.7,'white_plaster_02',1.68],['kitabeYatagi',0xdac9b9,.52,'kaseMermer',1.45],
  ['koyuMermer',0x665c58,.46,'gokMermer',1.19],['acikTas',0xc2b09b,.57,'white_plaster_02',1.47],
  ['icTas',0xc8baaa,.76,'stone_tiles_02',2.98],['eskiTahta',0x946650,.64,'wood_floor',2.74],
  ['hurremGovde',0xfffbef,.39,'kaseMermer',.765],['haciGovde',0xe9ddce,.43,'kaseMermer',.836],
  ['mehmetGovde',0xf9e4b2,.49,'kaseMermer',1.364],['mehmetTac',0xf9e8c6,.42,'kaseMermer',.861],
  ['mehmetZemin',0xdac5aa,.67,'sandstone_blocks_05',2.01],['ortakTas',0xdfd3ba,.59,'kaseMermer',.947],
  ['sinanLevha',0xe6d3b5,.54,'gokMermer',.962],['sinanBas',0xe6d3b5,.52,'gokMermer',.963],
  ['sinanAyak',0xf1d8b9,.67,'gokMermer',1.678],['sinanSahide',0xe7dbc6,.49,'kaseMermer',.954],
  ['fatmaGovde',0xb5adac,.51,'gokMermer',1.371],['fatmaSuluk',0xa59a80,.67,'gokMermer',.355],
  ['fatmaBas',0xf3ebdc,.49,'kaseMermer',.833],['tasCicek',0xd2c6b7,.56,'gokMermer',.928],
  [sea,0x4ccba4,.68,'white_plaster_02',1.512]
 ])mat(key,c,q,0,map,n)
 mat(face,0xb7a093,.81,0,'godene',3.84)
 mat(rust,0xa18273,.83,0,'godene',2.34)
 mat(rim,0xaf9b8c,.8,0,'godene',2.53)
 mat(baseStone,0x897368,.87,0,'godene',2.762)
 mat('tkSove',0xb9b2a9,.73,0,'gokMermer',2.13)
 mat('tkKitabe',0x746259,.8,0,'grey_plaster',1.2)
 mat('tkCam',0x1d1d21,.59,.04,'',1,0,.835)
 mat('tacBoya',0x552d2b,.47);mat('tacRumi',0xd8754b,.414);mat('kilit',0x58473c,.49,.53)
 mat('madalyon',0x25433d,.49,.02);mat('sekizYaprak',0x978778,.51)
 for(const id of ['Hn1','Hn2','Hn3','Hs1','Hs2','Hs3','Mn','Ms','Pafta','Bn1','Bn2','Bs1','Bs2',...Array.from({length:8},(_,i)=>'Disk'+i)])
  mat('inscription'+id,0xffffff,.5,0,'@mezar-'+id)
 tombBuilding('fatma',-28.88,5.74,3.54,6.96,.753,[5],[0,2,6],'oaoa..oa')
 tombBuilding('sinan',-28.56,16.16,3.56,7.14,.876,[4],[0,2,6],'oaoa.aoa')
 tombBuilding('hasan',-16.62,8.193,1.21/sin(A),5.95,.604,[4,6],[0],'oa......')
 tombBuilding('hurrem',-42.98,23.23,4.03,6.033,.878,[4],[0,2],'........')
 tombBuilding('mehmet',21.17,12.35)
}
