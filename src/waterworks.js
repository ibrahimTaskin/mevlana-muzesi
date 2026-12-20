// Avludaki su yapıları. +Z güneye, +X doğuya bakar. Sayılar metredir.
import * as T from 'three'
import {PI,tau,cos,sin,area,at,add,ball,box,cyl,rod,tor,lathe,ring,block,waters,mat} from './geometry.js'

const stone='gok', shade='rutubet', bone='afyon', lid='lahit', vein='eskitme'
function curve(m,pts,r,n=20,t=6){
 const track=new T.CatmullRomCurve3(pts.map(v=>new T.Vector3(...v)))
 add(new T.TubeGeometry(track,n,r,t,false),m)
}
function carve(m,shape,d,z,b=.002){
 const g=new T.ExtrudeGeometry(shape,{depth:d-2*b,bevelThickness:b,bevelSize:b,bevelSegments:3,curveSegments:12})
 g.computeBoundingBox()
 add(g,m,0,0,z+b)
}
function facet(m,points,d,z,b=.002){
 carve(m,new T.Shape(points.map(p=>new T.Vector2(...p))),d,z,b)
}
function bean(m,x,y,z,w,h,d,rz=0,n=10){
 add(new T.SphereGeometry(1,n,6),m,x,y,z,w,h,d,0,0,rz)
}
const c6=cos(PI/6)
// Six separate dressed stones per course. Faces have a small chamfer and a narrow mortar gap.
function hexCourse(m,profile){
 const geo=new T.LatheGeometry(profile.map(v=>new T.Vector2(...v)),1,-PI/6+.0011,PI/3-.0022)
 ring(6,0,j=>{
  add(geo,m)
  for(const s of [-1,1])at(0,0,0,s*(PI/6-.0011)-PI/2,()=>{
   add(new T.ShapeGeometry(new T.Shape(profile.map(v=>new T.Vector2(...v)))),m)
  })
 })
}
function groundPieces(){
 // Standard height of local paving is -5 mm. The two terraces follow the 2026 photographs.
 cyl(shade,0,.064,0,1.881,.138,1.881,6,PI/6)
 hexCourse(stone,[[1.82,-.005],[1.906,-.005],[1.909,.023],[1.898,.027],[1.898,.121],[1.905,.128],[1.939,.131],[1.939,.163],[1.933,.17],[1.575,.17],[1.575,.112],[1.82,-.005]])
 hexCourse('gokAcik',[[1.577,.158],[1.601,.17],[1.601,.196],[1.595,.2],[1.595,.329],[1.602,.335],[1.607,.374],[1.6,.38],[1.306,.38],[1.296,.369],[1.296,.312],[1.33,.308],[1.33,.246],[1.314,.222],[1.291,.222],[1.285,.192],[1.29,.157],[1.577,.158]])
 hexCourse(shade,[[1.334,.18],[1.308,.205],[1.295,.195],[1.282,.169],[1.277,.122],[1.37,.12],[1.334,.18]])
 hexCourse(vein,[[1.308,.242],[1.281,.236],[1.282,.227],[1.305,.222],[1.311,.22],[1.322,.243],[1.308,.242]])
 // The irregular floor slabs are clipped at the hexagon. Thin joints reveal the bedding stone.
 cyl(shade,0,.144,0,1.325,.036,1.325,6,PI/6)
 const bounds=[-1.142,-.696,-.172,.405,.77,1.142]
 const edges=z=>1.314-Math.abs(z)/Math.sqrt(3)
 for(let i=0;i<5;i++){
  const lo=bounds[i]+.0018,hi=bounds[i+1]-.0018
  for(let j=-3;j<3;j++){
   const a=(j+(i%2)*.47)*.727+.0022,b=a+.721
   let polygon=[[-edges(lo),lo],[edges(lo),lo],...(lo<0&&hi>0?[[1.314,0]]:[]),[edges(hi),hi],[-edges(hi),hi],...(lo<0&&hi>0?[[-1.314,0]]:[])]
   for(const [sign,limit] of [[1,a],[-1,b]]){
    const clipped=[]
    for(let k=0;k<polygon.length;k++){
     const [x,y]=polygon[k],[u,v]=polygon[(k+1)%polygon.length]
     const p=(x-limit)*sign>=0,q=(u-limit)*sign>=0
     if(p)clipped.push([x,y])
     if(p!==q)clipped.push([limit,y+(v-y)*(limit-x)/(u-x)])
    }
    polygon=clipped
   }
   if(polygon.length<3)continue
   const g=new T.ExtrudeGeometry(new T.Shape(polygon.map(([x,z])=>new T.Vector2(x,-z))),{depth:.012,bevelSegments:2,bevelSize:.0007,bevelThickness:.0007})
   add(g,(i+j)%3===0?'gokDip':stone,0,.162,0,1,1,1,-PI/2)
  }
 }
}
function scroll(x,y,z,r,len,flip=1){
 for(const s of [-1,1]){
  const pts=Array.from({length:32},(_,i)=>{
   const t=i/31,a=flip*(t*7.45-.8),v=r*(1-.88*t)
   return [x+v*cos(a),y+v*sin(a),z+s*len]
  })
  curve(shade,pts,.0026,32)
  curve('gokAcik',pts.map(([x,y,z])=>[x,y+.004,z+s*.001]),.0018,32,4)
 }
}
function dragon(){
 // S-shaped silhouette, short metal outlet under the upper scroll. The neck is carved out of one slab.
 const shape=new T.Shape().moveTo(-.12,0).lineTo(-.124,.033)
  .bezierCurveTo(-.165,.062,-.182,.126,-.132,.154).bezierCurveTo(-.075,.171,-.057,.108,-.108,.094)
  .bezierCurveTo(-.04,.078,-.007,.17,.001,.269).bezierCurveTo(.012,.375,.031,.43,.116,.438)
  .quadraticCurveTo(.116,.469,.142,.468).quadraticCurveTo(.159,.466,.16,.444)
  .bezierCurveTo(.159,.391,.182,.368,.226,.383).bezierCurveTo(.217,.404,.228,.437,.256,.435)
  .bezierCurveTo(.296,.43,.286,.366,.223,.346).lineTo(.19,.34).lineTo(.183,.328).lineTo(.224,.309)
  .bezierCurveTo(.19,.276,.183,.277,.151,.301).bezierCurveTo(.12,.313,.14,.246,.111,.185)
  .bezierCurveTo(.084,.122,.04,.112,-.012,.067).lineTo(.014,0).closePath()
 box(vein,-.059,.008,0,.21,.016,.148)
 carve('gokAcik',shape,.114,-.057,.007)
 scroll(-.113,.118,0,.037,.057)
 scroll(.247,.399,0,.024,.057,-1)
 scroll(.17,.306,0,.016,.057,-1)
 for(const s of [-1,1]){
  curve(stone,[[-.041,.09,.057*s],[.044,.19,.057*s],[.081,.312,.057*s],[.159,.356,.057*s]],.005,20,5)
  curve('gokAcik',[[.028,.112,.055*s],[.097,.217,.055*s],[.112,.3,.055*s],[.145,.326,.055*s]],.009,22)
 }
 rod('zinc',[.194,.332,0],[.272,.314,0],.011,.008,12)
 rod('ink',[.27,.314,0],[.274,.313,0],.007,.007,12)
}
function ejderPool(){
 area('havuz',()=>at(-52,0,4.32,0,()=>{
  groundPieces()
  // The outlet on the southern rim points inwards. Atmospheric entry, ballistic centre line.
  at(0,.38,1.251,PI/2,()=>{
   dragon()
   const stream=t=>[.274+.085*t,.693-.38-.025*t-.453*t*t,0]
   curve('spray',Array.from({length:17},(_,j)=>stream(j/16)),.0053,28)
   for(let i=0;i<9;i++){const t=.52+i*.052;ball('spray',...stream(t),.006,.009,.005,8)}
  })
  lathe('gokAcik',0,.172,0,[[.026,0],[.181,0],[.185,.009],[.185,.077],[.19,.085],[.19,.109],[.179,.116],[.153,.116],[.134,.106],[.097,.078],[.043,.067],[.029,.062],[.026,0]],64)
  cyl('ink',0,.182,0,.024,.004)
  tor(vein,0,.275,0,.181,.006,false,64)
  cyl(shade,0,.19,.892,.145,.032,.139,40)
  tor(vein,0,.205,.892,.132,.006,false,44)
  cyl('wetBed',0,.206,.892,.126,.003,.126,42)
  cyl('water',0,.197,0,1.284,.036,1.284,6,PI/6)
  waters.push([-52,.215,4.32,1.284,6,.892])
  for(const r of [.026,.049,.081,.119])tor('spray',0,.216,.892,r,.0014,false,36)
  for(let i=0;i<18;i++){
   const a=i*2.4,k=.01+(i%5)*.006
   ball('spray',k*sin(a),.22+.008*sin(4*a),.892+k*cos(a),.0023,.003,.0023,6)
  }
  ring(6,1.172,()=>block(0,0,1.921,1.01));block(0,0,1.58,1.58)
 }))
}
function halfTurn(m,path,steps=72,scallop=0){
 const g=new T.LatheGeometry(path.map(([r,h])=>new T.Vector2(r,h)),steps,-PI/2,PI)
 const pos=g.attributes.position
 if(scallop)for(let i=0;i<=steps;i++)for(let j=0;j<path.length;j++){
  const k=i*path.length+j
  const ratio=1-scallop*(.5+.5*cos(18*PI*i/steps))
  pos.setXYZ(k,pos.getX(k)*ratio,pos.getY(k),pos.getZ(k)*ratio)
 }
 if(scallop)g.computeVertexNormals()
 add(g,m)
 if(m===stone||m===vein)for(const s of [-1,1]){
  const back=new T.Shape(path.map(([r,h])=>new T.Vector2(r*s,h)))
  add(new T.ShapeGeometry(back),m)
 }
}
function plinth(){
 box(stone,0,.277,-.191,1.412,.566,.388)
 halfTurn(stone,[[0,-.005],[.826,-.005],[.826,.035],[.81,.063],[.787,.069],[.776,.093],[.764,.272],[.796,.294],[.799,.327],[.786,.34],[.78,.376],[.81,.39],[.81,.41],[.775,.426],[.76,.481],[.72,.507],[.7,.51],[.698,.56],[.689,.567],[.626,.567],[.612,.526],[.599,.483],[.561,.461],[.464,.45],[0,.45]],96)
 halfTurn(vein,[[.61,.501],[.587,.475],[.563,.461],[.459,.451],[0,.451]])
 for(const y of [.065,.325,.41,.512])curve('gokAcik',Array.from({length:37},(_,i)=>{
  const r=y===.065?.801:y===.325?.795:y===.41?.81:.705,a=i*PI/36-PI/2
  return [r*sin(a),y,r*cos(a)]
 }),.005,40)
 block(0,-.08,1.45,.576);block(0,.29,1.21,.69)
}
function slab(){
 // The unbroken inner slab measures 101 cm by 128 cm. Its side uprights are distinct.
 box('ayna',0,.56+1.28/2,-.07,1.01,1.28,.14)
 for(const s of [-1,1]){
  box('gokAcik',s*.5735,1.2,-.18,.137,1.28,.393)
  box(stone,s*.503,1.196,.012,.016,1.266,.022)
  box(vein,s*.445,1.043,.018,.012,.945,.013)
  box('gokAcik',s*.458,1.044,.022,.034,.97,.044)
  box(stone,s*.465,.568,.021,.091,.049,.052)
 }
 const crest=new T.Shape().moveTo(-.498,1.474).lineTo(-.498,1.84).lineTo(.498,1.84).lineTo(.498,1.474)
  .bezierCurveTo(.425,1.477,.31,1.482,.267,1.694)
  .bezierCurveTo(.18,1.618,.114,1.626,0,1.74)
  .bezierCurveTo(-.114,1.626,-.18,1.618,-.267,1.694)
  .bezierCurveTo(-.31,1.482,-.425,1.477,-.498,1.474)
 carve(stone,crest,.033,0,.003)
 for(const s of [-1,1]){
  curve('gokAcik',[[.467*s,1.505,.041],[.379*s,1.541,.041],[.306*s,1.61,.041],[.278*s,1.722,.041],[.144*s,1.677,.041],[.042*s,1.75,.041],[0,1.757,.041]],.014,38)
  bean(stone,s*.406,1.756,.039,.073,.061,.009,.28*s)
  bean(stone,s*.027,1.749,.046,.028,.019,.008)
 }
 // Rear service opening. No conjectural fittings behind it.
 for(let j=0;j<5;j++){
  const y=.558+(j+.5)*.257
  if(j===3){
   box(stone,-.286,y,-.248,.441,.255,.217)
   box(stone,.313,y,-.248,.389,.255,.217)
   box(shade,.027,y,-.145,.182,.254,.008)
  }else{
   const w=j%2?.463:.548
   box(j%2?stone:'gokAcik',-.505+w/2,y,-.248,w-.002,.255,.217)
   box(stone,w/2,y,-.248,1.008-w,.255,.217)
  }
 }
}
function garland(x){
 bean(lid,x,1.953,.044,.034,.031,.025)
 for(let j=0;j<17;j++){
  const a=j*PI/16,u=-.102*cos(a),y=1.973-.105*sin(a)
  bean(lid,x+u,y,.058,.02,.011,.012,a+.92,7)
  if(j%2===1)bean('oyma',x+u,y+.009,.064,.009,.007,.009,0,6)
 }
 for(const side of [-1,1])bean(lid,x+.103*side,1.973,.059,.011,.041,.011,side*.28)
}
function sarcophagus(){
 // Upper block, folds of the garlands and five bays on the Roman spolia.
 box(lid,0,1.925,-.158,1.292,.17,.392)
 for(let j=-2;j<=2;j++)garland(j*.254)
 for(const [w,h,y,d,m] of [[1.303,.028,1.848,.422,lid],[1.34,.037,2.011,.448,'oyma'],[1.37,.017,2.039,.468,lid]])
  box(m,0,y,-.159,w,h,d)
 const tri=new T.Shape().moveTo(-.669,2.047).lineTo(.669,2.047).lineTo(.052,2.402).lineTo(-.052,2.402).closePath()
 carve(lid,tri,.378,-.354,.003)
 for(const s of [-1,1]){
  const a=Math.atan2(.355,.642)
  for(const [w,h,d,y,z,m] of [[.734,.038,.46,2.218,-.15,lid],[.693,.016,.042,2.19,.047,'oyma'],[.666,.018,.036,2.166,.034,lid]]){
   box(m,s*.325,y,z,w,h,d,-s*a)
  }
  for(let j=0;j<23;j++){
   const x=.033+.027*j,y=2.36-x*.553
   bean(lid,x*s,y,.066,.008,.013,.012,-s*a,7)
   box('oyma',x*s,y-.022,.054,.014,.013,.021,-s*a)
   bean(lid,x*s,y+.043,.074,.011,.008,.009,.44*s,7)
  }
  const x=.62*s,y=2.145
  facet(lid,[[s*.564,2.102],[s*.664,2.047],[s*.669,2.212],[s*.636,2.228],[s*.593,2.195]],.19,-.139)
  curve(lid,Array.from({length:28},(_,i)=>{
   const r=.068-.00195*i,t=i*.261
   return [x+s*r*sin(t),y+r*cos(t),.056]
  }),.012,30)
 }
 for(let j=-23;j<=23;j++){
  box(lid,.028*j,2.012,.08,.014,.021,.021)
  bean(lid,.028*j,2.035,.082,.008,.01,.008,0,7)
 }
 bean(lid,0,2.153,.038,.076,.077,.02)
 tor('oyma',0,2.154,.054,.062,.005,true,48)
 bean(lid,0,2.168,.071,.036,.046,.028)
 bean('oyma',0,2.174,.092,.01,.011,.002)
 facet(lid,[[-.078,2.389],[-.05,2.492],[0,2.55],[.05,2.492],[.078,2.389]],.16,-.099,.0007)
 for(let k=-2;k<=2;k++)bean(lid,k*.019,2.413,.067,.013,.068-.01*Math.abs(k),.015,-k*.32)
}
function cup(x,y,r,h,large){
 at(x,y,.009,0,()=>{
  const profile=[[.008,-h],[.31*r,-h*.93],[.64*r,-h*.712],[.856*r,-h*.437],[.935*r,-h*.21],[r,-h*.157],[r,-.004],[r*.963,0],[.852*r,0],[.821*r,-.014],[.723*r,-h*.346],[.422*r,-h*.593],[0,-h*.742]]
  halfTurn(large?'kaseIri':'kase',profile,72,.035)
  for(let j=0;j<9;j++)at(0,0,0,(j-4)*PI/9,()=>{
   const d=r*.958
   curve('oyma',[[0,-h*.911,.346*r],[0,-h*.696,.664*r],[0,-h*.48,.84*r],[0,-h*.19,d]],large?.0036:.0021,9,4)
   for(const sign of [-1,1]){
    for(let k=0;k<(large?5:2);k++){
     const q=.22+k*(large?.119:.29)
     const z=r*Math.sqrt(1-((q-.14)/.89)**1.6)*.97
     bean(bone,sign*z*.079,-q*h,z,.015*(large?1:.677),.004,.0038,sign*.56,7)
    }
   }
  })
  for(let k=0;k<27;k++){
   const a=k*PI/26-PI/2
   bean(bone,r*.988*sin(a),-.008,r*.988*cos(a),.0028,.006,.003,0,5)
  }
  area('selsebilAkis',()=>halfTurn('water',[[0,-.02],[r*.828,-.02],[r*.828,-.009],[0,-.009]],48))
 })
}
const levels=[[[0,1.677]], [[-.161,1.416],[.161,1.416]], [[-.318,1.148],[0,1.149],[.318,1.148]], [[-.2,.951],[.2,.952]], [[0,.754]]]
function channels(){
 const links=[[[0,0],[0,1]],[[0,0],[0,1],[1,1],[1,2]],[[0,0],[1,0],[1,1],[2,1]],[[0,0],[1,0]]]
 // Gravity pulls each jet from the lip of one cup towards a specific receiving bowl.
 function jet(a,b){
  const height=a[1]-b[1]
  const pts=Array.from({length:13},(_,j)=>{
   const t=j/12
   return [a[0]+(b[0]-a[0])*t,a[1]-height*t*t,a[2]+(b[2]-a[2])*t]
  })
  area('selsebilAkis',()=>curve('spray',pts,.0028,16,5))
 }
 for(let i=0;i<4;i++)for(const [j,k] of links[i]){
  const [x,y]=levels[i][j],[u,v]=levels[i+1][k]
  const dx=(u-x)*.49,dz=Math.sqrt(Math.max(.0005,.119**2-dx**2))
  const a=[x+dx,y-.01,.009+dz],b=[u,v-.011,i===3?.13:.071]
  rod(vein,[x+dx*.83,y-.013,.009+.78*dz],a,.0054,.0045,8)
  jet(a,b)
 }
 rod(vein,[0,1.773,.019],[0,1.773,.085],.012,.008,10)
 jet([0,1.773,.085],[0,1.666,.099])
 jet([0,.741,.202],[0,.515,.292])
 area('selsebilAkis',()=>halfTurn('water',[[0,.471],[.546,.471],[.588,.515],[0,.515]],72))
}
function selsebil(){
 area('selsebil',()=>at(-43.83,0,-33,0,()=>{
  plinth();slab();sarcophagus()
  for(let i=0;i<5;i++)for(const [x,y] of levels[i])cup(x,y,i===4?.192:.113,i===4?.184:i===2&&x!==0?.054:.089,i===4)
  channels()
 }))
}
export function waterworks(){
 mat(stone,0xe0e2e3,.43,0,'gokMermer',1.58)
 mat('gokAcik',0xebeaee,.41,0,'gokMermer',1.32)
 mat('gokDip',0xc6cbc8,.69,0,'gokMermer',1.44)
 mat('ayna',0xdfe6ee,.47,0,'gokMermer',1.119)
 mat(vein,0xb5a993,.62,0,'gokMermer',1.04)
 mat(shade,0x817564,.39,0,'gokMermer',.78)
 mat('wetBed',0x92764f,.33,0,'marble_01',.54)
 for(const m of [bone,'kaseIri','kase'])mat(m,0xfffcf6,.34,0,'kaseMermer',.72)
 mat(lid,0xe5dfd0,.58,0,'kaseMermer',1.1)
 mat('oyma',0xe1d9c7,.55,0,'kaseMermer',.81)
 ejderPool()
 selsebil()
}
