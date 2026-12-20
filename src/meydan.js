import * as T from 'three'
import {PI,tau,cos,sin,add,mat,area,at,box,wall,rod,light,cyl,tor,ball,lathe,block,arch} from './geometry.js'
import {hang} from './matbah-objects.js'
for(const id of ['myD','myG','myB','myK','myGul','myKoltuk','myHali'])mat(id,0xffffff,.853,0,'@'+id)
mat('myCeviz',0x724525,.381,.034,'dark_wood',1.55)
mat('mySaten',0xc0b38a,.842,0,'white_plaster_02',.849)
mat('myTavan',0xb79775,.858,0,'white_plaster_02',2.77)
mat('myKurdel',0xe1cfb6,.613)
mat('myKenar',0xd3a658,.369,.632)
mat('myIsik',0xffde89,.45,.131,'',1,1.47)
mat('myCam',0xc2d7de,.139,.321,'',1,.254,.517)
mat('myPerde',0xc8bdac,.934,0,'white_plaster_02',1.031)
mat('myTul',0xffead5,.912,0,'',1,.307,.48)
mat('myMinder',0xadb18e,.927)
mat('myLacivert',0x21202a,.75)
const hx=5.346,hz=3.198,rad=1.051,bottom=3.562,top=bottom+rad
// In the local wall frame x points to the viewer's right and z faces the room.
function vignette(w,m){
 const span=w-2*rad
 for(const [y,d,h,material] of [[3.388,.089,.086,'myCeviz'],[3.446,.12,.051,'myKenar'],[3.497,.125,.05,'myIsik'],[3.54,.091,.038,'myKurdel']]){
  box(material,0,y,d/2,w,h,d)
 }
 const g=new T.PlaneGeometry(span,1,1,40)
 const {position:p,uv}=g.attributes
 for(let i=0;i<p.count;i++){
  const a=uv.getY(i)*PI/2
  p.setXYZ(i,p.getX(i),bottom+rad*sin(a),rad*(1-cos(a)))
 }
 g.computeVertexNormals()
 add(g,m)
 box('myKurdel',0,top-.036,rad+.044,span+.174,.094,.113)
 box('myKenar',0,top-.024,rad+.129,span,.062,.034)
 for(const s of [-1,1]){
  const x=s*(w/2-rad)
  for(let i=0;i<19;i++){
   const pt=k=>[x,bottom+1.027*sin(k*PI/38),rad-1.027*cos(k*PI/38)]
   rod('myKurdel',pt(i),pt(i+1),.031,.031,6)
  }
  light(s*span*.388,3.558,.354,5.23,0xffdb88,.319)
 }
}
function corner(s,t){
 at(s*(hx-rad),bottom,t*(hz-rad),s===1?t===1?0:PI/2:t===1?-PI/2:PI,()=>{
  add(new T.SphereGeometry(rad,24,24,PI/2,PI/2,0,PI/2),'myTavan')
  const face=(u,v,r)=>[r*cos(u)*sin(v),r*cos(v),r*sin(u)*sin(v)]
  for(let i=0;i<2;i++){
   const r=1.023-i*.011
   for(let k=0;k<40;k++){
    const pt=j=>face(PI/4+(.489-.067*i)*cos(j*tau/40),1.05+(.47-.062*i)*sin(j*tau/40),r)
    rod(i?'myKenar':'myCeviz',pt(k),pt(k+1),.018,.018,6)
   }
  }
  for(let i=0;i<16;i++){
   const a=i*tau/16
   ball(i%2?'myMinder':'myKenar',...face(PI/4+.25*sin(a),1.049+.236*cos(a),.994),.047,.096,.057,8)
  }
  for(let i=0;i<9;i++)ball(['red','mySaten','mbOksit'][i%3],...face(PI/4+.146*sin(i*2.1),1.004+.132*cos(i*2.2),.964),.064,.065,.056,8)
 })
}
function ceil(){
 const rw=hx-rad,rd=hz-rad
 box('myTavan',0,top+.055,0,2*rw+.041,.11,2*rd+.022)
 for(const s of [-1,1]){
  for(const t of [-1,1])corner(s,t)
  box('myKurdel',0,top-.018,s*(rd-.168),2*rw,.035,.051)
  box('myKurdel',s*(rw-.162),top-.021,0,.048,.037,2*rd)
 }
 box('myKurdel',0,top-.015,0,2*rw,.036,.041)
 box('myKurdel',0,top-.019,0,.038,.032,2*rd)
 add(new T.CircleGeometry(1,72),'myGul',0,top-.048,0,1.295,1,1,PI/2)
 for(const i of [0,1]){
  add(new T.TorusGeometry(1,.028,8,64),i?'myKurdel':'myKenar',0,top-.068,0,1.291+.079*i,1+.064*i,1,PI/2)
 }
 for(const s of [-1,1])for(const t of [-1,1]){
  add(new T.CircleGeometry(.461,44),'myGul',s*3.568,top-.024,t*1.474,1,1,1,PI/2)
  tor('myKenar',s*3.568,top-.038,t*1.474,.462,.019,false,40)
 }
 lathe('myKenar',0,0,0,[[.116,3.077],[.277,3.247],[.096,3.41],[.042,3.709],[.096,3.92],[.027,3.98],[.027,4.393],[.14,4.539]],24)
 for(let i=0;i<12;i++)at(0,0,0,tau*i/12,()=>{
  const h=i%2===0?3.408:3.689,r=i%2===0?.443:.32
  rod('myKenar',[0,3.242,0],[0,3.19,r*.68],.013)
  rod('myKenar',[0,3.19,r*.68],[0,h-.111,r],.014)
  lathe('myCam',0,h,r,[[0,-.14],[.083,-.126],[.079,.146],[.093,.154]],14)
  ball('milk',0,h,r,.046,.088,.046,9)
  rod('myKenar',[0,3.19,r*.68],[0,3.044,r*.658],.005,.004,6)
  add(new T.OctahedronGeometry(.042),'myCam',0,3.002,r*.652,1,2.31,1)
 })
 light(0,2.723,0,109,0xffe2be,.543)
}
function shade(x,w){
 rod('myKenar',[x-w*.732,3.149,.211],[x+w*.732,3.149,.211],.022)
 for(const s of [-1,0,1]){
  const g=new T.PlaneGeometry(1,1,48,16),{position:p,uv}=g.attributes
  for(let i=0;i<p.count;i++){
   const u=uv.getX(i),q=uv.getY(i),d=s===0?0:s*(.529-.136*q+.105*sin(PI*q))
   const xx=x+w*(d+(u-.5)*(s===0?1:.328+.235*q)),y=.223+q*2.953
   p.setXYZ(i,xx,y,.079+.183*Math.abs(s)+(.047+.009*sin(q*5))*cos(u*(s===0?28:11)*PI+.24*sin(q*5+u*7)))
  }
  g.computeVertexNormals()
  add(g,s===0?'myTul':'myPerde')
 }
 for(let j=0;j<4;j++){
  const g=new T.PlaneGeometry(1,1,33,3),{position:p,uv}=g.attributes
  for(let i=0;i<p.count;i++){
   const u=uv.getX(i),q=uv.getY(i)
   p.setXYZ(i,x+(u-.5)*w*1.358,3.172-(1-q)*(.346-.06*j)*sin(PI*u),.295+.027*j+.012*sin(12*PI*u))
  }
  g.computeVertexNormals();add(g,'myPerde')
 }
}
function window(x,w,north){
 const sill=.686,h=2.358,y=sill+h*.5
 if(!north){
  wall('stone',x,.337,-.129,w,sill,.651)
  box('myKurdel',x,sill,.034,w+.167,.121,.391)
 }
 box('stone',x,4.224,-.265,w,2.36,.501)
 box('mbBadana',x,3.312,.035,w,.525,.044)
 for(const s of [-1,1]){
  box('myCeviz',x+s*w/2,y,.029,.083,h,.121)
  box('myCeviz',x,y+s*h/2,.029,w,.091,.121)
 }
 if(north){
  // Historical opening is closed in the museum interpretation.
  wall('myCeviz',x,1.546,-.081,w,3.038,.103)
  for(let i=0;i<2;i++)box('myCeviz',x+(i-.5)*w*.5,1.011,.01,w*.431,1.801,.101)
 }else{
  box('myCam',x,y,-.099,w,h,.014)
  for(let j=0;j<=4;j++)box('myCeviz',x,sill+j*h/4,-.071,w,.044,.058)
  for(let j=-1;j<=1;j++)box('myCeviz',x+w*.242*j,y,-.071,.046,h,.054)
  for(let i=0;i<6;i++)box('iron',x+w*(i-2.5)/6,y,-.333,.017,h,.017)
  light(x,2.386,.543,42,0xfff8e8,.636)
 }
 shade(x,w)
}
function face(size,m,windows,entry){
 vignette(size,m)
 let last=-size/2-.257
 for(const [x,w] of [...windows,[size/2+.257,0]]){
  const end=x-w/2,c=(last+end)/2
  if(end>last){
   wall('stone',c,2.709,-.251,end-last,5.418,.502)
   box('mbBadana',c,1.792,.013,end-last,3.584,.036)
   box('myCeviz',c,.177,.041,end-last,.197,.037)
  }
  last=x+w/2
  if(!w)break
  if(m==='myD')entry(x,-.251,w,2.115,5.417,.502)
  else window(x,w,m==='myK')
 }
}
function curve(m,p,r){
 const cr=new T.CatmullRomCurve3(p.map(t=>new T.Vector3(...t)))
 add(new T.TubeGeometry(cr,16,r,7,false),m)
}
function seat(x,z,rot,sofa=false){
 const w=sofa?1.99:.796
 at(x,0,z,rot,()=>{
  block(0,0,w,.772)
  for(const k of [-1,1])for(const t of [-1,1]){
   const u=k*(w/2-.101)
   curve('myCeviz',[[u,.431,.312*t],[u+.051*k,.331,.368*t],[u,.185,.337*t],[u+.026*k,.097,.375*t]],.038)
   ball('myKenar',u+.022*k,.112,.375*t,.042,.027,.039,8)
  }
  box('myCeviz',0,.397,0,w,.092,.744)
  for(const t of [-1,1]){
   const x=t*(w/2-.034)
   box('myCeviz',x,.725,-.344,.047,.718,.065)
   curve('myCeviz',[[x,.975,-.347],[x,.721,-.123],[x,.722,.311],[x,.654,.388],[x,.603,.321],[x,.51,.271],[x,.446,.31]],.038)
   ball('myKoltuk',x,.749,.039,.069,.044,.236,10)
   ball('myKenar',x,.657,.369,.036,.039,.044,8)
  }
  const n=sofa?3:1
  for(let i=0;i<n;i++){
   const x=w*((i+.5)/n-.5),u=w/n*.495
   ball('myMinder',x,.492,.033,u,.142,.391,17)
   ball('myCeviz',x,.86,-.354,u+.025,.419,.128,17)
   ball('myKoltuk',x,.854,-.399,u,.365,.119,16)
   ball('myKoltuk',x,.837,-.298,u,.409,.156,17)
   add(new T.TorusGeometry(1,.037,6,31),'myKenar',x,.88,-.216,u*.872,.294,.4)
   ball('myCeviz',x,1.241,-.351,.094,.079,.071,9)
   for(let j=-1;j<=1;j++)ball('myKenar',x+j*.037,1.249,-.273,.022,.042,.016,7)
  }
  if(sofa)for(const t of [-1,1])box('mySaten',.577*t,.784,-.098,.383,.387,.126,-t*.226,0,-.15)
 })
}
function frame(m,x,y,w,h){
 box('myCeviz',x,y,.071,w,h,.074)
 box('myKurdel',x,y,.114,w-.073,h-.078,.022)
 add(new T.PlaneGeometry(w*.771,h*.743),m,x,y,.129)
 for(const s of [-1,1]){
  box('myKenar',x+s*(w*.5-.046),y,.13,.015,h-.087,.012)
  box('myKenar',x,y+s*(h*.5-.046),.13,w-.076,.017,.013)
 }
}
function lamp(x){
 ball('myKenar',x,2.838,.08,.086,.131,.069,9)
 rod('myKenar',[x,2.839,.08],[x,2.877,.271],.014)
 cyl('milk',x,2.879,.283,.089,.154,.057,12)
 light(x,2.768,.441,19,0xffdfba,.228)
}
function furniture(){
 for(const s of [-1,1]){
  seat(.641,2.56*s,s>0?PI:0,true)
  seat(2.183,2.445*s,s>0?PI+.368:-.368)
  seat(-.916,2.33*s,s>0?PI-.26:.26)
  seat(3.431,.498*s,-PI/2)
  at(0,0,s*hz,s>0?PI:0,()=>{
   for(const x of s===1?[2.537]:[2.537,-1.502])lamp(x)
   if(s<0)frame('myB',.512*s,2.028,1.911,1.172)
   else frame('myB',1.888,1.96,1.012,.893)
   frame('myD',-1.089*s,2.198,.825,.566)
   frame('myGul',-1.94*s,2.131,.577,.668)
  })
 }
 for(const x of [-2.363,-3.62])for(const z of [-.828,.828]){
  rod('myCeviz',[x,.095,z],[x,.875,z],.038,.084,12)
  ball('myKenar',x,.688,z,.09,.092,.083,9)
 }
 wall('myCeviz',-3.03,.859,0,1.519,.121,2.138)
 box('myMinder',-3.03,.924,0,1.011,.01,1.641)
 box('myLacivert',-2.922,1.247,-.277,.046,.499,.894)
 box('myLacivert',-2.922,.958,-.277,.286,.069,.311)
 box('myLacivert',-2.922,1.013,-.277,.083,.131,.069)
 for(let i=0;i<4;i++)box('myKurdel',-2.769,.934+.017*i,.488,.351,.016,.255,0,i*.093)
 seat(-4.197,0,PI/2)
 seat(-1.92,.679,-PI/2)
 seat(-1.92,-.679,-PI/2)
 at(-hx,0,0,PI/2,()=>{lamp(-.932);lamp(.932)})
 // The long case clock at the window end of the room.
 at(-4.784,0,1.156,PI/2,()=>{
  wall('myCeviz',0,1.094,0,.47,1.983,.332)
  box('myKenar',0,1.019,.171,.068,1.153,.03)
  ball('myKenar',0,.655,.188,.118,.119,.038)
  ball('myKurdel',0,1.931,.181,.21,.21,.038)
  tor('myKenar',0,1.931,.202,.216,.024,true,28)
  rod('myCeviz',[0,1.931,.227],[.029,2.09,.226],.012)
  rod('myCeviz',[0,1.931,.229],[-.094,1.871,.229],.011)
 })
}
export function meetingRoom(entry){
 area('meydan',()=>at(-61.992,0,16.762,0,()=>{
  at(0,0,-hz,0,()=>face(hx*2,'myK',[[-3.355,.994]]))
  at(0,0,hz,PI,()=>face(hx*2,'myG',[[.428,1.069],[3.386,1.069]]))
  at(-hx,0,0,PI/2,()=>face(hz*2,'myB',[[-1.982,1.049],[0,1.049],[1.946,1.049]]))
  at(hx,0,0,-PI/2,()=>face(hz*2,'myD',[[-1.926,1.13]],entry))
  box('mbTavan',0,.034,0,2*hx,.136,2*hz)
  box('myHali',.631,.119,0,4.872,.034,3.546)
  add(new T.CircleGeometry(1,64),'myGul',.728,.138,0,.994,.784,1,-PI/2)
  box('lead',0,5.479,0,11.992,.222,7.756)
  for(let j=-11;j<=11;j++)box('zinc',j*.49,5.615,0,.033,.043,7.756)
  area('myTavan',ceil)
  area('myEsya',furniture)
  for(const x of [-3.684,3.587])light(x,2.738,.017,104,0xffecd9,.91)
 }))
}
