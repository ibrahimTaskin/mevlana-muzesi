import * as T from 'three'
import {PI,tau,cos,sin,at,area,ring,box,wall,light,block,cyl,tor,ball,rod,finial,shell,lathe,dome,arch,column,mat,add} from './geometry.js'
for(const id of ['rumiPanel','scrollwork','goldFrieze','starTile','paradise','inlaidWood','rug','velvet','revzen','runner','brocade','album','lotus','knotwork',...Array.from({length:6},(_,i)=>'miniature'+i)]){
 mat(id,0xffffff,id==='starTile'?.31:.72,id==='goldFrieze'?.38:id==='velvet'?.23:.04,'@'+id,1,id==='revzen'?2.24:0)
}
mat('brushed',0x998874,.41,.68)
mat('patina',0x3c3830,.41,.78)
mat('bone',0xf8e8cb,.53)
mat('blackStone',0x68635d,.45,0,'marble_01',1.6)
mat('turbanGreen',0x08473c,.93)
mat('darkCedar',0x6b412e,.62,0,'dark_wood',2.15)
mat('patinatedSilver',0x655f55,.418,.84)
mat('lampGlass',0xffe4b8,.23,.08,'',1,1.53,.79)
export function gridSurface(id,n,m,point){
 const v=[],uv=[],idx=[]
 for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
  const u=i/n,t=j/m,p=point(u,t)
  v.push(...p.slice(0,3));uv.push(p[3]??u,p[4]??t)
  if(i&&j){const k=j*(n+1)+i;idx.push(k-n-2,k-n-1,k,k-n-2,k,k-1)}
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(v,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setIndex(idx);g.computeVertexNormals();add(g,id)
}
export function cord(m,pts,r= .014,n=24,closed=false){
 const path=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)),closed)
 add(new T.TubeGeometry(path,n,r,6,closed),m)
}
function panel(id,r,angle,span,y,h){
 area('minyatur',()=>gridSurface('miniature'+id,32,4,(u,v)=>{
  const a=angle+(u-.5)*span
  return [r*sin(a),y+h*v,r*cos(a),.001+.998*u,v]
 }))
}
export function decoratedPier(x,z){
 const s=Math.sign(x)
 at(x,0,z,0,()=>{
  if(z>0){
   wall('gesso',0,2.624,0,1.6,5.248,1.6)
   box('goldFrieze',0,4.386,-.817,1.621,.865,.042)
   box('lotus',0,3.125,-.821,1.625,1.64,.031)
   box('starTile',0,1.48,-.819,1.613,1.622,.05)
   return
  }
  // The back of the support is flat, the face towards the chamber is curved.
  block(0,0,1.63,1.676)
  // On the north-west pier the mihrab occupies the front 62 cm.
  const recess=x<0
  const inset=recess?.589:0
  box('gesso',s*.424,2.624,inset/2,.811,5.248,1.659-inset)
  if(recess)box('hoBordur',0,4.094,-.541,1.661,.978,.623)
  for(const [y,h,id] of [[.239,.478,'blackStone'],[1.347,1.745,'knotwork'],[3.402,2.376,'lotus'],[4.94,.718,'scrollwork']]){
   const cut=recess&&y<4
   const shift=cut?.61:0
   box(id,s*.411,y,shift/2,.84,h,1.697-shift)
   gridSurface(id,64,7,(u,v)=>{
    const a=(cut?Math.acos(-.238/.849):PI)*u
    return [-s*.848*sin(a),y+h*(v-.5),.849*cos(a),s<0?u:1-u,v]
   })
  }
  for(const y of [.404,2.218,4.571,5.216]){
   if(recess&&y<3){
    // Return the two mouldings around the surviving curved side only.
    gridSurface('goldFrieze',42,1,(u,v)=>{
     const a=u*Math.acos(-.24/.868)
     return [.868*sin(a),y+.129*(v-.5),.868*cos(a),2*u,v]
    })
    box('goldFrieze',-.421,y,.316,.85,.127,1.108)
    continue
   }
   const m=y<1?'brushed':'gold'
   cyl('goldFrieze',0,y,0,.868,.129,.868,56)
   box('goldFrieze',s*.421,y,0,.85,.127,1.74)
   for(const j of [-1,1])tor(m,0,y+.067*j,0,.869,.015,false,46)
  }
  for(const dir of (recess?[1]:[-1,1]))cyl('gold',s*.01,2.535,dir*.852,.019,4.07,.019,8)
  const k=x<0?0:2
  panel(k,.867,-s*PI*.255,1.458,4.625,.54)
  panel(k+1,.867,-s*PI*.745,1.458,4.625,.54)
  for(const t of [-1,1])box('knotwork',s*.396,4.896,t*.865,.755,.515,.031)
  box('goldFrieze',0,5.31,0,1.688,.141,1.753)
 })
}
export function palaceWall(){
 area('cennet',()=>{
  wall('lime',0,4.308,3.97,7.08,8.615,.67)
  box('starTile',0,1.423,3.58,7.08,1.397,.123)
  for(const j of [-1,1]){
   // The palms face each other, with the cypress trees next to the jambs.
   const art=new T.BoxGeometry(2.155,2.662,.091)
   const uv=art.attributes.uv
   for(let k=0;k<uv.count;k++)if(j<0)uv.setX(k,1-uv.getX(k))
   add(art,'paradise',j*1.992,6.213,3.559)
   box('brass',j*.931,6.039,3.454,.045,2.36,.076)
   box('cut',j*.878,6.018,3.469,.083,2.305,.1)
   at(j*2.967,0,3.558,0,()=>{
    shell('starTile',0,.761,0,.665,1.407,0,0,1,[2,1],40)
    shell('knotwork',0,2.166,0,.665,1.705,0,0,1,[2,1],40)
    shell('goldFrieze',0,3.872,0,.672,1.023,0,0,1,[1,1],40)
    shell('lotus',0,4.876,0,.673,.69,0,0,1,[3,1],40)
    panel(j<0?4:5,.694,PI+j*.07,1.995,4.906,.587)
    for(const level of [0,1])for(let k=0;k<=level;k++)at(0,0,0,PI+j*(.983+level*.229+k*.34),()=>{
     box('darkCedar',0,5.009+level*.274,.683,.242,.296,.105)
     box('gold',0,5.009+level*.274,.744,.191,.234,.028)
     ball('brass',0,5.018+level*.274,.767,.072,.104,.046,10)
    })
    for(const y of [2.182,3.823,4.875,5.537]){
     tor('gold',0,y,0,.682,.022,false,32)
     shell('goldFrieze',0,y-.092,0,.679,.128,0,0,1,[3,1],40)
    }
   })
  }
  for(const [y,h,m] of [[2.35,.49,'ivory'],[2.798,.42,'scrollwork'],[3.257,.506,'goldFrieze'],[3.637,.271,'scrollwork'],[4.281,1.046,'goldFrieze'],[4.87,.124,'scrollwork']]){
   if(m==='scrollwork'||m==='ivory'){
    const count=Math.round(4.861/h)
    for(let i=0;i<count;i++)box(m,(i+.5-count*.5)*4.861/count,y,3.458,4.861/count,h,.118)
   }else if(y===4.281){
    box('htTahrir',0,y,3.458,4.861,h,.118)
    gridSurface('htBesmele',1,1,(u,v)=>[(.5-u)*4.86,y+(v-.5)*h,3.395,u,v])
   }else box(m,0,y,3.458,4.861,h,.118)
   box('gold',0,y-h/2,3.39,4.87,.026,.042)
  }
  box('blue',0,2.366,3.378,2.05,.324,.065)
  // Continuous pointed leaded light. Keep the lattice in a single chart
  // through the shoulders and crown rather than restarting it at the arch.
  const outline=[[0,7.376],[.424,7.23],[.583,7.047],[.676,6.938],[.915,6.897]]
  const crown=new T.CatmullRomCurve3(outline.map(([x,y])=>new T.Vector3(x,y,3.386)))
  gridSurface('htCam',64,1,(u,v)=>{
   const a=crown.getPoint(Math.abs(2*u-1)),x=Math.sign(.5-u)*a.x*.96
   const y=4.923+(a.y-4.923)*v
   return [x,y,3.432,.5-x/1.758,(y-4.923)/2.49]
  })
  box('htAlci',0,6.25,3.55,1.85,2.682,.06)
  for(const s of [-1,1]){
   const path=[[s*.915,6.897,3.386],[s*.676,6.938,3.386],[s*.583,7.047,3.386],[s*.424,7.23,3.386],[0,7.376,3.386]]
   cord('brass',path,.056);cord('gold',path.map(([x,y,z])=>[x,y,z-.048]),.016)
   for(let i=0;i<4;i++)box('gold',s*.871,5.062+i*.595,3.398,.068,.053,.048)
  }
  light(0,5.958,2.38,54,0xe3edff,1.076,'window')
  light(-1.276,3.946,1.956,112,0xffefd1,.996)
  light(.5,4.77,-3.7,172,0xdbe6ff,1.46,'window')
 })
}
function oilLamp(x,y,z,s){
 at(x,y,z,0,()=>{
  lathe('patina',0,0,0,[[0,0],[.041,.057],[.033,.103],[.133,.183],[.161,.296],[.109,.397],[.111,.425],[.179,.591],[.167,.62],[.147,.611]].map(p=>p.map(a=>a*s)),18)
  for(const [h,r] of [[.171,.127],[.28,.164],[.413,.114],[.596,.178]])tor('brass',0,h*s,0,r*s,.011,false,18)
  for(let j=0;j<3;j++){
   const a=j*tau/3
   rod('patina',[sin(a)*.129*s,.313*s,cos(a)*.129*s],[0,.972*s,0],.009)
  }
  for(let j=0;j<9;j++)ball('brushed',.162*s*cos(TAU(j)),.251*s,.162*s*sin(TAU(j)),.016,.042,.016,6)
  function TAU(j){return tau*j/9}
  rod('patina',[0,.934*s,0],[0,4.483-y,0],.008)
 })
}
export function lamps(){
 area('kandilSira',()=>{
  for(const s of [-1,1]){
   rod('patina',[3.142*s,4.482,-3.369],[3.142*s,4.482,2.934],.025)
   // Bracket at the northern end and a wall socket at the southern end.
   rod('patina',[3.142*s,4.482,-3.369],[3.761*s,4.482,-3.513],.025,.03)
   rod('patina',[3.142*s,4.482,-3.369],[3.751*s,4.098,-3.565],.014,.023)
   ball('brass',3.142*s,4.482,-3.369,.047)
   rod('brass',[3.142*s,4.482,2.84],[3.142*s,4.482,3.093],.061,.084)
   for(let j=0;j<5;j++)oilLamp(3.142*s,2.713+.124*sin(j*1.83),-2.476+j*1.053,1-j*.047)
  }
 })
}
