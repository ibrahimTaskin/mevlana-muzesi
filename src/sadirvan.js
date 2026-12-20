// Önge, 1987, s. 59–60 ve Şek. 1. Yerel +Z, mescit mihrabının yönüdür.
import * as T from 'three'
import {PI,tau,sin,cos,at,area,ring,block,box,cyl,lathe,tor,ball,rod,mat,add,waters} from './geometry.js'

const R=3.35, A=PI/16, H=2.68, half=R*sin(A), cream='marble'
const radial=(r,y,a)=>[r*sin(a),y,r*cos(a)]
function line(name,points,r,n=points.length*2,edges=5){
 const curve=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)))
 add(new T.TubeGeometry(curve,n,r,edges,false),name)
}
// Move each profile ring in the radial direction, with a smooth scallop between pilasters.
function lobes(name,profile,count,amp,phase=0){
 const n=count*16,g=new T.LatheGeometry(profile.map(p=>new T.Vector2(...p)),n)
 const v=g.attributes.position
 for(let i=0;i<=n;i++){
  const angle=i*tau/n,delta=amp*(1-cos(count*(angle-phase)))/2
  profile.forEach(([r,y,k=1],j)=>v.setXYZ(i*profile.length+j,...radial(r-delta*k,y,angle)))
 }
 g.computeVertexNormals()
 add(g,name)
}
function rim(m,r,y,r2,y2,n=128){
 lathe(m,0,0,0,[[r2,y],[r,y],[r,y2],[r2,y2],[r2,y]],n)
}
function faucet(y,z){
 rod('brass',[0,y,z],[0,y,z+.112],.029,.018,12)
 rod('gold',[0,y,z+.053],[0,y,z+.073],.034,.031,12)
 ball('brass',0,y,z+.119,.033,.035,.033,10)
 cyl('brass',0,y+.056,z+.117,.013,.061,.011,10)
 rod('gold',[-.048,y+.089,z+.117],[.048,y+.089,z+.117],.012)
 for(const s of [-1,1])ball('brass',s*.045,y+.089,z+.117,.017,.021,.016,8)
 line('brass',[[0,y,z+.125],[0,y-.001,z+.171],[0,y-.015,z+.196],[0,y-.055,z+.199]],.018,8,8)
 cyl('brass',0,y-.057,z+.199,.024,.024,.021,12)
 cyl('ink',0,y-.07,z+.199,.016,.003,.016,12)
}
function marblePanels(){
 // Bed, drain and outside kerb. Water can occupy the full 16 cm drop below the walking surface.
 cyl('slab',0,.0,0,3.52,.009,3.52,192)
 rim('sadBed',3.30,.005,3,.01)
 rim(cream,3.54,.01,3.30,.17)
 rim('slab',3.65,.003,3.54,.086)
 tor(cream,0,.159,0,3.527,.015,false,144)
 lobes('sadStone',[[2.76,.01],[3,.01],[3,.081],[2.983,.098],[2.983,.128],[2.954,.151],[2.954,.773],[2.974,.808],[2.979,.866],[3,.887],[3,.949],[2.988,.96],[2.76,.96],[2.76,.01]],16,.052)
 ring(16,2.906,()=>{
  box(cream,0,.477,-.002,.197,.674,.09)
  for(const s of [-1,1])box('sadShade',s*.07,.473,.045,.009,.534,.004)
  for(const y of [.206,.74])box('sadShade',0,y,.045,.144,.009,.003)
  block(0,-.45,1.15,.973)
 },A)
 block(0,0,3.79,3.79)
 ring(16,0,()=>{
  // Rounded rectangular frame follows the stone face, including its shallow curved ends.
  function edge(u,y,d){return radial(2.954+d-.026*(1-cos(16*u)),y,u)}
  for(const s of [-1,1]){
   for(const [d,w] of [[.002,.011],[.01,.006]]){
    const path=[edge(.134,.747,d),edge(.146,.736,d),edge(.149,.697,d),edge(.149,.227,d),edge(.146,.198,d),edge(.134,.186,d)]
    line(w>.01?'sadShade':cream,path.map(([x,y,z])=>[s*x,y,z]),w,13)
    const band=Array.from({length:14},(_,i)=>edge((i/13-.5)*.27,s>0?.747:.186,d))
    line(w>.01?'sadShade':cream,band,w,16)
   }
  }
  tor('sadShade',0,.481,2.955,.116,.009,true,32)
  tor(cream,0,.481,2.963,.102,.008,true,32)
  for(let i=0;i<10;i++){
   const a=i*tau/10
   add(new T.SphereGeometry(1,7,4),cream,.063*sin(a),.481+.063*cos(a),2.96,.016,.036,.012,0,0,-a)
  }
  faucet(.481,2.97)
 })
}
function screen(){
 // Wrought-iron strip scrolls from the Dosseman close-up. One forged upright per panel edge.
 ring(16,2.868,()=>{
  box('sadIron',0,1.34,0,.031,.76,.031)
  for(const y of [.982,1.693])cyl('sadIron',0,y,0,.032,.043,.027,10)
  lathe('brass',0,1.715,0,[[.011,0],[.018,.018],[.038,.024],[.019,.044],[.035,.075],[.026,.104],[0,.145]],12)
 },A)
 ring(16,2.868*cos(A),()=>{
  const step=2*2.868*sin(A)/6
  for(const y of [.969,1.711])box('sadIron',0,y,0,6*step,.018,.023)
  for(let j=0;j<=6;j++){
   const x=(j-3)*step
   if(j>0&&j<6)box('sadIron',x,1.34,0,.011,.742,.015)
   for(const s of [-1,1]){
    if(j===0&&s<0||j===6&&s>0)continue
    for(const sign of [-1,1]){
     const pts=[[.003,.211],[.014,.301],[.06,.358],[.091,.347],[.091,.303],[.061,.284],[.048,.293]]
     const c=[[.002,.254],[.008,.164],[.046,.113],[.089,.063],[.089,.02],[.062,.006],[.037,.027],[.041,.05]]
     for(const v of [pts,c])line('sadIron',v.map(([u,h])=>[x+s*u,1.34+sign*h,.002]),.0064,11,4)
    }
   }
   if(j<6)for(const sign of [-1,1]){
    box('sadIron',x+step/2,1.34+sign*.057,0,.024,.033,.022)
    box('sadIron',x,1.34+sign*.23,0,.028,.031,.026)
   }
  }
 })
}
function plaque(){
 // Two inscription panels. Text is intentionally left blank pending an accurate transcription.
 at(0,.96,2.986,0,()=>{
  box(cream,0,.42,0,.44,.84,.17)
  for(const s of [-1,1])box(cream,.194*s,.42,.094,.024,.814,.018)
  for(const y of [.023,.411,.605,.814])box(cream,0,y,.092,.407,.019,.016)
  for(const y of [.508,.711])box('sadPlaque',0,y,.087,.36,.165,.006)
  tor('sadShade',0,.244,.093,.069,.005,true,24)
  for(const s of [-1,1])line(cream,[[0,.354,.098],[.018*s,.316,.098],[.093*s,.26,.098],[.063*s,.178,.098],[.026*s,.169,.098]],.011)
  for(let i=-1;i<=1;i++)ball(cream,i*.018,.363,.099,.012,i?.024:.032,.011)
  faucet(.247,.095)
  lathe('sadStoneCup',0,-.094,.166,[[0,0],[.047,.021],[.093,.064],[.122,.104],[.147,.172],[.147,.19],[.159,.198],[.158,.214],[.135,.222],[.123,.169],[.096,.112],[0,.081]],48)
  lathe('sadStoneCup',0,-.202,.154,[[0,.001],[.025,.027],[.032,.062],[.045,.066],[.046,.083],[.04,.093],[.054,.113],[.049,.128],[0,.132]],36)
  for(let j=-4;j<=4;j++)at(0,-.124,.166,j*.35,()=>{
   line('sadStoneCup',[[0,0,.024],[0,.067,.079],[0,.101,.108],[0,.158,.149],[0,.2,.152]],.009,14)
   ball('sadStoneCup',0,.12,.13,.014,.029,.009,9)
  })
 })
}
function water(y,r){
 cyl('water',0,y-.009,0,r,.018,r,96)
 waters.push([-40,y,-16.33,r,96])
}
function paving(){
 // Present-day perimeter and seats. Radial distances are estimates from the 2025 courtyard view.
 at(0,0,0,PI/8,()=>lathe('sadPlatform',0,0,0,[[3.612,-.008],[4.732,-.008],[4.732,.104],[4.741,.109],[4.741,.139],[4.734,.147],[3.614,.147],[3.612,-.008]],8))
 ring(8,0,()=>{
  box('sadBed',0,.147,3.942,.005,.001,.88)
  box('sadBed',0,.074,4.38,.005,.143,.004)
 },0)
 ring(16,3.973,()=>{
  lathe('sadSeat',0,.147,0,[[.001,0],[.169,0],[.17,.021],[.166,.03],[.149,.041],[.149,.053],[.157,.067],[.157,.08],[.142,.091],[.119,.125],[.108,.181],[.109,.206],[.12,.213],[.121,.224],[.111,.23],[.111,.281],[.125,.317],[.136,.324],[.137,.341],[.128,.352],[.127,.37],[.152,.375],[.155,.383],[.155,.416],[.148,.422],[0,.422]],32)
 })
}
function pool(){
 cyl('sadBed',0,.517,0,2.751,.035,2.751,96)
 ring(16,0,()=>{
  const p=[[.327,.535],[2.749,.535],[2.749,.555],[.325,.555],[.327,.535]]
  add(new T.LatheGeometry(p.map(([r,y])=>new T.Vector2(r,y)),6,-A+.0016,2*A-.0032),'sadPlatform')
 })
 tor('sadBed',0,.549,0,.317,.014,false,64)
 ring(32,.271,()=>box('sadIron',0,.55,0,.013,.007,.11))

 water(.723,2.70)
 // Section datum for the pedestal is inferred from the grille and cup lip heights.
 cyl(cream,0,.11,0,.448,.2,.426,48)
 lathe(cream,0,.21,0,[[0,0],[.376,0],[.317,.084],[.207,.21],[.172,.528],[.205,.554],[.205,.603],[.165,.618],[.174,.786],[.272,.88],[0,.88]],48)
 at(0,.358,0,0,()=>lobes('sadBowl',[[.1,.722,0],[.263,.73,.25],[.434,.759],[.644,.839],[.751,.913],[.82,1.015],[.85,1.063],[.85,1.094],[.839,1.102],[.788,1.102],[.735,.995],[.621,.933],[.22,.837,0],[0,.838,0]],20,.044))
 water(1.43,.727)
 lathe(cream,0,1.19,0,[[0,0],[.167,0],[.139,.082],[.084,.169],[.112,.191],[.1,.22],[.142,.27],[0,.282]],36)
 lathe('sadBowl',0,1.46,0,[[.088,0],[.18,.027],[.274,.096],[.344,.19],[.3625,.228],[.3625,.247],[.353,.25],[.324,.25],[.313,.221],[.207,.114],[.107,.064],[0,.061]],64)
 water(1.682,.3)
 at(0,.20,0,0,()=>{
 cyl('brass',0,1.489,0,.016,.09,.012,12)
 line('spray',[[0,1.531,0],[.002,1.614,.004],[-.006,1.708,.001],[.004,1.787,-.003]],.0068,8)
 ring(7,0,i=>{
  const h=1.743+.043*sin(9*i)
  line('spray',[[0,1.661,0],[0,h,.019],[0,h-.012,.052],[0,1.582,.103]],.0028,8,4)
  for(let j=0;j<4;j++)ball('spray',.003*sin(i+j),1.565-.021*j,.109+.006*j,.0033,.006,.0033,6)
 })
 })
}
function supports(){
 ring(8,R,()=>{
  block(0,0,.286,.286)
  lathe(cream,0,.17,0,[[.147,0],[.147,.145],[.131,.164],[.127,.207],[.106,.227],[.12,.257],[.118,.277],[.101,.3]],16)
  cyl(cream,0,1.43,0,.09,1.92,.085,24)
  for(const y of [.482,2.38])tor('brass',0,y,0,.089,.009,false,20)
  lathe(cream,0,2.39,0,[[.089,0],[.114,.032],[.104,.061],[.162,.213],[.188,.25],[.188,.29],[0,.29]],24)
  ring(10,.106,()=>{
   line(cream,[[0,2.43,0],[0,2.484,.023],[0,2.586,.073],[0,2.618,.083],[0,2.591,.104]],.018,10)
   ball(cream,0,2.551,.051,.028,.054,.017,8)
   rod('sadShade',[-.025,2.593,.093],[.025,2.593,.093],.019)
  })
 })
 ring(8,R*cos(PI/8),()=>{
  const w=R*sin(PI/8)
  rod('sadIron',[-w,2.647,0],[w,2.647,0],.012)
 },PI/8)
 ring(8,R,()=>{
  lathe(cream,0,2.524,0,[[0,0],[.04,.009],[.094,.051],[.111,.102],[.157,.125],[.154,.156],[0,.156]],20)
  ring(8,.087,()=>ball(cream,0,2.586,0,.026,.035,.028,8))
  for(const s of [-1,1]){
   tor('sadShade',0,2.59,s*.106,.042,.008,true,14)
   ball(cream,0,2.59,s*.108,.024,.028,.014,8)
  }
 },PI/8)
}
function arches(){
 const w=half*2,r=.547
 // Front and rear faces use a common hand-drawn spandrel painting. The intrados has its own UV strip.
 const outline=[[-half,0]]
 for(let i=0;i<=32;i++)outline.push([-r*cos(i*PI/32),r*sin(i*PI/32)])
 outline.push([half,0],[half,.805],[-half,.805])
 const g=new T.ExtrudeGeometry(new T.Shape(outline.map(([x,y])=>new T.Vector2(x,y))),{depth:.243,bevelEnabled:false})
 const {uv,position:v,normal:n}=g.attributes
 for(let j=0;j<v.count;j++){
  if(Math.abs(Math.abs(v.getX(j))-half)<.0001)v.setX(j,Math.sign(v.getX(j))*(half+(v.getZ(j)-.1215)*Math.tan(A)+.0005))
  if(Math.abs(n.getZ(j))>.85)uv.setXY(j,v.getX(j)/w+.5,v.getY(j)/.805)
  else uv.setXY(j,.493,.122)
 }
 const inner=new T.CylinderGeometry(r-.003,r-.003,.244,32,1,true,-PI/2,PI)
 ring(16,R*cos(A),()=>{
  add(g,'sadArch',0,H,-.1215)
  add(inner,'sadVine',0,H,0,1,1,1,-PI/2)
  // Dark projecting edge and a raised pale band.
  for(const s of [-1,1]){
   const arch=Array.from({length:25},(_,j)=>[(r+.014)*cos(j*PI/24),H+(r+.014)*sin(j*PI/24),s*.122])
   line('sadWhite',arch,.009,32)
  }
 })
}
function ceiling(){
 cyl('sadWhite',0,3.548,0,4.43,.15,4.43,16,A)
 const ceiling=new T.CircleGeometry(3.2,96)
 add(ceiling,'sadCeil',0,3.467,0,1,1,1,PI/2)
 for(const [r,y,w] of [[.45,3.452,.022],[.54,3.454,.012],[2.702,3.456,.02],[2.739,3.456,.013],[3.126,3.456,.023]])tor('sadWhite',0,y,0,r,w,false,100)
 ring(16,0,()=>{
  const z=R*cos(A)
  for(const [r,h,y,m] of [[z,.042,3.466,'sadShade'],[z,.059,3.503,'sadWhite'],[z,.026,3.54,'sadShade']])
   box(m,0,y,r,2*(r+.17)*Math.tan(A),h,.34)
  box('sadRuffle',0,3.41,z+.14,2*(z+.17)*Math.tan(A),.083,.024)
  const corners=(a,b,p)=>[[-a*Math.tan(A)+p,3.454,a],[a*Math.tan(A)-p,3.454,a],[b*Math.tan(A)-p,3.454,b],[-b*Math.tan(A)+p,3.454,b]]
  for(const [d,m] of [[0,'sadShade'],[.022,'sadWhite']]){
   const pts=corners(3.564+d,4.218-d,.147+d)
   for(let i=0;i<4;i++)rod(m,pts[i],pts[(i+1)%4],d?.014:.012)
  }
  at(0,3.457,3.885,0,()=>{
   tor('sadShade',0,0,0,.142,.007,false,36)
   cyl('sadWhite',0,-.009,0,.042,.024,.037,24)
   ring(12,.086,()=>ball('sadWhite',0,-.004,0,.021,.013,.046,8))
  })
  box('sadShade',0,3.576,4.322,1.735,.176,.053)
  box('sadOak',0,3.581,4.34,1.744,.113,.047)
  for(let j=0;j<32;j++)box('sadWhite',(j-15.5)*.0537,3.477,4.297,.026,.034,.058)
 })
 ring(16,0,()=>{
  box('sadWhite',0,3.449,3.894,.071,.036,.897)
  box('sadShade',0,3.431,3.894,.027,.017,.897)
  rod('sadWhite',[0,3.451,.534],[0,3.451,2.064],.017)
 },A)
 lathe('sadWhite',0,3.365,0,[[.029,0],[.136,.013],[.22,.057],[.266,.073],[.27,.101]],48)
 ring(24,.184,()=>ball('sadShade',0,3.395,0,.018,.021,.063,8))
 rod('sadIron',[0,3.374,0],[0,2.493,0],.006)
 lathe('jade',0,2.239,0,[[0,0],[.049,.064],[.073,.07],[.136,.156],[.135,.197],[.042,.22],[0,.264]],24)
 for(const y of [2.399,2.427])tor('brass',0,y,0,.137,.007,false,24)
 ring(12,.116,()=>ball('milk',0,2.359,0,.014,.024,.013,8))
}
function cover(){
 const profile=[[4.44,3.661],[4.44,3.727],[4.214,3.75],[3.876,3.816],[3.524,3.927],[3.178,4.086],[2.98,4.252],[2.714,4.415],[2.421,4.52],[2.057,4.57],[1.564,4.593],[1.564,4.655],[1.366,4.678],[1.085,4.744],[.826,4.839],[.609,4.991],[.443,5.195],[.307,5.556],[.267,5.595],[0,5.615]]
 at(0,0,0,A,()=>{
  lathe('lead',0,0,0,profile,16)
  cyl('lead',0,3.641,0,4.413,.057,4.44,16)
  for(const y of [3.651,3.72])tor('zinc',0,y,0,4.431,.022,false,16)
  ring(16,0,()=>line('zinc',profile.slice(1,-1).map(([r,y])=>[0,y+.008,r]),.019,40))
  ring(16,0,()=>line('zinc',profile.slice(1,11).map(([r,y])=>[0,y+.01,r*cos(A)]),.015,21),A)
 })
 lathe('copper',0,5.564,0,[[.263,0],[.182,.124],[.053,.284],[.03,.385],[0,.403]],24)
 at(0,5.971,0,.016,()=>{
  let pts=Array.from({length:31},(_,i)=>[.197*cos(-.44+i*4.022/30),.11-.205*sin(-.44+i*4.022/30),0])
  line('copper',pts,.026,36,8)
  for(const s of [-1,1])line('copper',[[s*.179,.198,0],[s*.13,.273,0],[s*.066,.309,0]],.013)
  ball('gold',0,.137,0,.061,.061,.022,12)
  for(let i=0;i<12;i++)rod('copper',[.045*sin(i*PI/6),.137+.045*cos(i*PI/6),0],[.119*sin(i*PI/6),.137+.119*cos(i*PI/6),0],.012,.003)
  cyl('copper',0,.179,0,.013,.458,.007,12)
  ball('copper',0,.349,0,.032,.065,.016,10)
 })
}
export function sadirvan(){
 mat('sadIron',0x886e51,.49,.61)
 mat('sadPlatform',0xcdd0d4,.57,0,'gokMermer',1.93)
 mat('sadSeat',0xdce0e6,.4,0,'gokMermer',1.01)
 mat('sadBed',0x66645c,.41,.07,'marble_01',1.28)
 mat('sadStone',0xd6dae2,.39,.01,'gokMermer',1.7)
 mat('sadBowl',0xfff7e5,.22,.01,'marble_01',.96)
 mat('sadShade',0xa79b83,.58)
 mat('sadStoneCup',0xc0bbb2,.45,0,'gokMermer',.73)
 mat('sadPlaque',0xe9e6df,.39,0,'gokMermer',1.32)
 mat('sadWhite',0xe7ddc7,.82,0,'white_plaster_02',2.18)
 mat('sadOak',0x74635b,.8,.04,'dark_wood',2.25)
 for(const name of ['sadArch','sadVine','sadRuffle','sadCeil'])mat(name,0xffffff,.76,0,'@'+name)
 area('sadirvan',()=>at(-40,0,-16.33,0,()=>{
  paving();marblePanels();screen();plaque();pool()
  at(0,0,0,A,supports)
  arches();ceiling();cover()
 }))
}
