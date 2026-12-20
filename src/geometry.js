import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

export const PI=Math.PI, tau=2*PI, {sin,cos}=Math
let seed=7263
export const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
export const blockers=[]
export const materials={}, obstacles=[], lights=[], survey={}, waters=[]
export function mat(key,color,rough=.76,metal=0,map='',size=1,emission=0,alpha=1){
 materials[key]={color,rough,metal,map,size,emission,alpha}
}
for(const [id,color,name,size] of [
 ['stone',0xfff6e5,'white_sandstone_bricks',2.64],['ashlar',0xeee0c8,'sandstone_blocks_05',4.2],
 ['pave',0xfdfaf5,'avluTasi',4.8],['slab',0xe5e3de,'stone_tiles_02',3.8],
 ['marble',0xfff8ea,'marble_01',2.1],['lime',0xfff0da,'white_plaster_02',3.4],['lead',0xffffff,'@kursun',2],
 ['wood',0xd8ab86,'dark_wood',2.5],['cedar',0xffdaad,'wood_floor',3],['lawn',0xaeac72,'grass_ground',3.2]
])mat(id,color,id==='lead'?.53:id==='marble'?.31:.79,id==='lead'?.38:0,name,size)
// The two tall returns share the arch finishes. Their UVs are in metres,
// independent of each wall's height, including the narrow end faces.
mat('smKoseSiva',0xf4eee0,.84,0,'white_plaster_02',2.68)
mat('smBirlesim',0xfef4df,.81,0,'white_plaster_02',2.46)
mat('smKoseTas',0xfffaee,.76,0,'marble_01',2.24)
mat('gesso',0xf6f6f6,.91,0,'white_plaster_02',2.3)
mat('cut',0xdfc8aa);mat('trim',0xf9e6c8);mat('clay',0x925841);mat('zinc',0x68707a,.41,.56)
mat('iron',0x2e2520,.48,.72);mat('door',0x3f2217);mat('gold',0xe3ad51,.29,.83);mat('brass',0xa06c2d,.34,.68)
mat('silver',0xe5dfd0,.27,.81);mat('copper',0xc06b36,.39,.72);mat('jade',0x075349);mat('felt',0xb5824b)
mat('blue',0x183753);mat('ink',0x18181b);mat('silk',0x406551);mat('red',0x903228)
mat('shadow',0x241f1c);mat('water',0x6e9696,.058,0)
// Display cases retain the room reflection. Daylit windows use the exterior sky.
mat('casePane',0x433e32,.16,.28,'',1,0,.42)
mat('pane',0xb5ccdb,.16,.09,'',1,.19,.166)
mat('upperPane',0xa2bccc,.25,.13,'',1,.215,.41)
mat('glow',0xffc87b,.19,.05,'',1,4);mat('milk',0xffeac6,.22,0,'',1,1.5)
for(const id of ['tile','belt','damask','carpet','paint','rosette','inlay','glass','gilt','ivory','vine','carve'])mat(id,0xffffff,id==='tile'?.23:.69,id==='tile'?.09:0,'@'+id,1,id==='glass'?.65:0)
let frame=new T.Matrix4(), zone='garden'
const bucket=new Map(),finished=[]
const unit=new T.BoxGeometry(), cache=new Map()
export function area(id,fn){const prev=zone; zone=id;survey[id]??={parts:0};fn();zone=prev}
export function at(x,y,z,angle,fn,pitch=0){
 const f=frame;frame=f.clone().multiply(new T.Matrix4().makeRotationY(angle).setPosition(x,y,z))
 if(pitch)frame.multiply(new T.Matrix4().makeRotationX(pitch))
 fn();frame=f
}
export function ring(n,r,fn,phase=0){for(let i=0;i<n;i++){const a=i*tau/n+phase;at(r*sin(a),0,r*cos(a),a,()=>fn(i,a))}}
function point(x,y,z){return new T.Vector3(x,y,z).applyMatrix4(frame).toArray()}
export function light(x,y,z,power=120,tint=0xffd396,size=.4,kind='lamp'){lights.push({pos:point(x,y,z),power,tint,size,kind})}
export function block(x,z,w,d){const p=point(x,0,z),a=Math.atan2(frame.elements[8],frame.elements[10]);obstacles.push([p[0],p[2],w/2,d/2,a])}
export function add(g,m,x=0,y=0,z=0,sx=1,sy=1,sz=1,rx=0,ry=0,rz=0,uv=null){
 if(!materials[m])throw Error('Unknown material '+m)
 const M=new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,ry,rz,'YXZ')).scale(new T.Vector3(sx,sy,sz)).setPosition(x,y,z).premultiply(frame)
 // Only flat rectangular solids with no cutout, opacity, animated surface or displacement.
 if(g===unit&&sy>0&&sx>0&&sz>0&&/^(stone|ashlar|marble|trim|lime|gesso|cut|hzAKayrak|ceHarc|ceTas|ceDuvar|ceWeave|wood|cedar|lead|wall|slab|mbTas|mbDuvar|mbTavan|pave)$/.test(m)){
  const e=M.elements
  if(Math.abs(e[1])+Math.abs(e[4])+Math.abs(e[6])+Math.abs(e[9])+Math.min(Math.abs(e[0])+Math.abs(e[10]),Math.abs(e[2])+Math.abs(e[8]))<1e-7){
   const dims=[Math.abs(e[0])+Math.abs(e[8]),Math.abs(e[5]),Math.abs(e[2])+Math.abs(e[10])]
   for(let i=0;i<3;i++){
    const u=(i+1)%3,v=(i+2)%3,a=dims[u]/2,b=dims[v]/2
    if(dims[i]<.035||a<.16||b<.16||a*b<.132)continue
    for(const s of [-1,1])blockers.push([i,e[12+i]+s*dims[i]/2,e[12+u]-a,e[12+u]+a,e[12+v]-b,e[12+v]+b])
   }
  }
 }
 const geo=g.clone();geo.clearGroups()
 geo.applyMatrix4(M)
 const {position:p,normal:n,uv:t}=geo.attributes
 if(p.array.some(x=>!Number.isFinite(x)))throw new Error([m,x,y,z,sx,sy,sz,rx,ry,rz].join(' '))
 const scale=materials[m].size
 if(g.userData.cellProjection){
  // The continuous intrados has its own metre-based UV chart.
 }else if(['havuz','selsebil','sadirvan','sinan','fatma','hurrem','mehmet','hasan'].includes(zone)&&materials[m].map==='gokMermer'){
  // Consistent stone veins across bevels and flat treads, without a polar UV seam.
  for(let j=0;j<p.count;j++){
   const a=p.getX(j),b=p.getY(j),c=p.getZ(j)
   t.setXY(j,(a+b*.621+c*.097)/scale,(c-b*.752+a*.044)/scale)
  }
 }else if(materials[m].map==='@kursun'&&m!=='lead'){
  // One chart across the shoulder, free of radial distortion at the apex.
  for(let j=0;j<p.count;j++)t.setXY(j,(p.getX(j)+.245*p.getY(j))/4.9,(p.getZ(j)-.231*p.getY(j))/4.9)
 }else if(m==='kirec'&&g.type==='BufferGeometry'){
  for(let j=0;j<p.count;j++){
   t.setXY(j,(p.getX(j)+p.getY(j)*.281)/scale,(p.getZ(j)+p.getY(j)*.386)/scale)
  }
 }else if(uv || scale!==1)for(let j=0;j<p.count;j++){
  if(uv){t.setXY(j,t.getX(j)*uv[0],t.getY(j)*uv[1]);continue}
  if(g.type==='CylinderGeometry'&&Math.abs(g.attributes.normal.getY(j))<.995){
   t.setXY(j,t.getX(j)*Math.max(1,Math.round(sx*tau/scale)),t.getY(j)*sy/scale);continue
  }
  if(g.type==='LatheGeometry'){
   const pts=g.parameters.points
   t.setXY(j,t.getX(j)*Math.max(1,Math.round(Math.max(...pts.map(q=>q.x))*tau/scale)),g.attributes.position.getY(j)/scale);continue
  }
  const a=Math.abs(n.getX(j)),b=Math.abs(n.getY(j)),c=Math.abs(n.getZ(j))
  t.setXY(j,(a>c?p.getZ(j):p.getX(j))/scale,(b>.72?(a>c?p.getX(j):p.getZ(j)):p.getY(j))/scale)
 }
 if(!geo.index)geo.setIndex(Array.from({length:p.count},(_,i)=>i))
 const key=zone+'~'+m;let list=bucket.get(key)
 if(!list){list=[];bucket.set(key,list)}
 list.push(geo);(survey[zone]??={parts:0}).parts++
 if(list.length>=350)flush(key,list)
}
function flush(key,list){if(!list.length)return; const [group,material]=key.split('~');finished.push({group,material,geo:mergeGeometries(list)});list.length=0}
export function finish(){bucket.forEach((l,k)=>flush(k,l));return finished}
export function box(m,x,y,z,w,h,d,rz=0,ry=0,rx=0){add(unit,m,x,y,z,w,h,d,rx,ry,rz)}
export function wall(m,x,y,z,w,h,d){box(m,x,y,z,w,h,d);if(y-h/2<1.65&&y+h/2>.28)block(x,z,w,d)}
export function cyl(m,x,y,z,r,h,top=r,n=24,ry=0){
 const key=[n,top/r].join(':')
 if(!cache.has(key))cache.set(key,new T.CylinderGeometry(top/r,1,1,n))
 add(cache.get(key),m,x,y,z,r,h,r,0,ry)
}
export function ball(m,x,y,z,w,h=w,d=w,n=12){
 if(!cache.has(n))cache.set(n,new T.SphereGeometry(1,n,Math.ceil(n*.7)))
 add(cache.get(n),m,x,y,z,w,h,d)
}
export function tor(m,x,y,z,r,t,vertical=false,n=36){add(new T.TorusGeometry(r,t,6,n),m,x,y,z,1,1,1,vertical?0:PI/2)}
export function rod(m,a,b,r,s=r,n=8){
 const v=new T.Vector3(...a),d=new T.Vector3(...b).sub(v),c=v.clone().addScaledVector(d,.5)
 const q=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d.clone().normalize())
 add(new T.CylinderGeometry(s,r,d.length(),n).applyQuaternion(q),m,...c.toArray())
}
export function lathe(m,x,y,z,profile,n=32){add(new T.LatheGeometry(profile.map(([a,b])=>new T.Vector2(a,b)),n),m,x,y,z)}
export function shell(m,x,y,z,r,h,flutes=0,amp=0,top=1,uv=[1,1],n=192){
 const geo=new T.CylinderGeometry(r*top,r,h,n,1,true)
 const p=geo.attributes.position
 for(let i=0;i<p.count;i++){
  const a=i%(n+1)*tau/n,k=1+amp*Math.pow(Math.max(0,.5-.5*cos(a*flutes)),.48)
  p.setXYZ(i,p.getX(i)*k,p.getY(i),p.getZ(i)*k)
 }
 if(flutes)geo.computeVertexNormals()
 add(geo,m,x,y+h/2,z,1,1,1,0,0,0,uv)
}
export function finial(x,y,z,s=1){
 at(x,y,z,0,()=>{lathe('gold',0,0,0,[[.31,0],[.24,.13],[.08,.23],[.05,.5],[.04,1.35],[0,1.52]].map(a=>a.map(k=>k*s)),16)
 for(let i=0;i<3;i++)ball('gold',0,(.41+.28*i)*s,0,(.17-.035*i)*s,(.17-.035*i)*s,(.17-.035*i)*s)
 tor('gold',0,1.45*s,0,.15*s,.032*s,true,20)})
}
export function dome(x,y,z,r,h,seams=20,m='lead',inside='lime',tip=.6){
 at(x,y,z,0,()=>{
 const g=new T.SphereGeometry(1,Math.max(32,seams*2),16,0,tau,0,PI/2)
 add(g,m,0,0,0,r,h,r,0,0,0,[4,1])
 if(inside){
  if(inside==='rosette'){
   const {uv,position}=g.attributes
   for(let i=0;i<uv.count;i++)uv.setXY(i,.5+position.getX(i)*.493,.5+position.getZ(i)*.493)
  }
  add(g,inside,0,-.01,0,r-.08,h-.1,r-.08)
 }
 if(seams)tor('zinc',0,0,0,r,.064,false,seams*2)
 if(seams)ring(seams,0,()=>{
  const pts=Array.from({length:10},(_,j)=>new T.Vector3(0,h*sin(j*.169),r*cos(j*.169)))
  add(new T.TubeGeometry(new T.CatmullRomCurve3(pts),15,Math.max(.018,r*.007),4,false),'zinc')
 })
 if(tip)finial(0,h-.04,0,tip)
 })
}
function rise(t,w,h){return [w*.5*t,h*Math.sqrt(Math.max(0,1-((Math.abs(t)+.45)/1.45)**2))/.950624]}
function solid(points,depth){const shape=new T.Shape(points.map(a=>new T.Vector2(...a)));return new T.ExtrudeGeometry(shape,{depth,bevelEnabled:false})}
// A whole bay runs from pier axis to pier axis. Its sides must stay vertical
// from spring to parapet, otherwise adjoining arches leave a wedge of sky.
export function archBay(m,x,y,z,span,opening,h,cap,d){
 const half=span/2
 const curve=Array.from({length:49},(_,i)=>rise(i/24-1,opening,h))
 add(solid([[-half,0],...curve,[half,0],[half,cap],[-half,cap]],d),m,x,y,z-d/2)
}
export function arch(m,x,y,z,w,h,t,d,segments=1,alt=m,cap=0){
 for(let i=0;i<segments;i++){
  const p=[],q=[],N=segments===1?24:3
  for(let j=0;j<=N;j++){
   const k=(i+j/N)*2/segments-1
   p.push(rise(k,w,h));q.push(cap?[(w/2+t)*k,cap]:rise(k,w+2*t,h+t))
  }
  add(solid(p.concat(q.reverse()),d),i%2?alt:m,x,y,z-d/2)
 }
}
export function column(x,z,h,r=.2,m='marble'){
 lathe(m,x,0,z,[[0,0],[1.5*r,0],[1.5*r,.15],[1.22*r,.23],[r,.32],[r*.84,h-.48],[r,h-.41],[r*1.16,h-.35],[r*1.52,h-.14],[r*1.42,h],[0,h]],16)
 for(const y of [.26,h-.44])tor('brass',x,y,z,r*1.04,.022,false,16)
 box(m,x,h-.06,z,r*3.35,.16,r*3.35);block(x,z,r*2,r*2)
}
export function windowBay(w,h,sill=.8,face=.27,grille=true){
 const y=sill+h/2
 box('pane',0,y,0,w,h,.045)
 for(const side of [-1,1]){
  const z=side*face
  for(const i of [-1,1]){
   box('trim',i*(w/2+.06),y,z,.125,h+.18,.12)
   box('wood',i*(w/2-.05),y,z*.72,.095,h,.09)
  }
  box('cut',0,sill-.03,z,w+.42,.15,.28);box('cut',0,sill+h+.06,z,w+.33,.18,.18)
  arch('cut',0,sill+h+.14,z,w+.1,w*.41,.15,.12,11,'clay')
 }
 for(let i=-2;i<=2;i++)box('iron',i*w/5,y,face*.85,.021,h,.023)
 for(let i=1;i<(grille?8:3);i++)box('iron',0,sill+h*i/(grille?8:3),face*.85,w,.021,.023)
}
// Keep the crown below the Semahane gallery ceiling and above its screens.
export const galleryGlassY=5.775
function clerestory(y,depth,top,insert){
 const z=depth/2+.031,w=1.16,h=.64,spring=.8
 const curve=Array.from({length:25},(_,i)=>rise(i/12-1,w,h))
 // Cut through the masonry in the hall and stairwell. The south wall has
 // its own interior plaster and the west return is an applied trim.
 const through=insert&&zone!=='huzur'
 if(through){
  const {width,height}=insert
  const bottom=y-.8
  box('stone',0,(bottom+top)/2,0,width,bottom-top,depth)
  for(const s of [-1,1])box('stone',s*(width+w)/4,(height+bottom)/2,0,(width-w)/2,height-bottom,depth)
  add(solid([...curve,[w/2,height-y-spring],[-w/2,height-y-spring]],depth),'stone',0,y+spring,-depth/2)
 }
 at(0,y,z,0,()=>{
  const glassZ=through?-.128:-.013
  add(solid([[-w/2,-.81],[w/2,-.81],...curve.slice().reverse().map(([u,v])=>[u,v+spring])],.012),'upperPane',0,0,glassZ)
  for(const s of [-1,1])box('cut',s*.618,0,0,.117,1.65,.16)
  box('trim',0,-.82,0,1.563,.106,.236)
  arch('cut',0,.8,0,1.177,.64,.118,.186,15,'ashlar')
  for(let j=-3;j<=3;j++){
   const [u,v]=rise(j/4,w,h)
   rod('cut',[0,spring,.028],[u,spring+v,.028],.014,.014,7)
  }
  box('cut',0,spring,.03,w,.046,.048)
  arch('cut',0,spring,.033,.439,.243,.033,.046)
  for(let i=0;i<8;i++){
   box('cut',(i-3.5)*.143,0,.032,.026,1.6,.048)
   box('cut',0,.8-(i+.5)*.2,.035,1.16,.031,.027)
  }
 })
 return through
}
export function facade(length,h,n,open=[],m='stone',b=.5,sill=.85,w=1.28,wh=2,skip=[]){
 const step=length/n
 for(let i=0;i<n;i++)at((i-(n-1)/2)*step,0,0,0,()=>{
  const door=open.includes(i),width=door?Math.min(step-.36,2.24):Math.min(w,step-.48),top=door?3.05:sill+wh
  const cy=h===12.85?galleryGlassY:Math.min(h-2.35,6.85),skipped=skip.includes(i)
  // The high stair window already occupies the upper register.
  const cut=h>7.7&&m==='stone'&&i%2===0&&top<cy-1.1&&width>1.16&&
   clerestory(cy,b,top,skipped?null:{width,height:h})
  if(skipped)return
  for(const s of [-1,1])wall(m,s*(width+step)/4,h/2,0,(step-width)/2,h,b)
  if(!cut)box(m,0,(top+h)/2,0,width,h-top,b)
  if(door){
   for(const s of [-1,1]){
    box('wood',s*(width/2+.025),top/2,0,.14,top,b+.09)
    box('cut',s*(width/2+.2),top/2,b/2,.25,top+.2,.17)
    box('inlay',s*(width/2-.04),top/2,-width*.245,.105,top-.04,width*.48)
   }
   box('wood',0,top+.03,0,width+.3,.18,b+.18)
   if(h>4)arch('marble',0,top+.16,b/2,width+.25,.7,.22,.22,15,'clay')
  }else{wall(m,0,sill/2,0,width,sill,b);block(0,0,width,b);windowBay(width,wh,sill,b/2)}
 })
 box('cut',0,h-.2,0,length+.16,.16,b+.19);box('trim',0,h-.06,0,length+.22,.12,b+.3)
}
export function ceiling(x,y,z,w,d,r,m='lime'){
 // Four quarter-corners between circular intrados and rectangular wall heads.
 const shape=new T.Shape().moveTo(-w/2,-d/2).lineTo(w/2,-d/2).lineTo(w/2,d/2).lineTo(-w/2,d/2).closePath()
 const hole=new T.Path();hole.absarc(0,0,r,0,tau,true);shape.holes.push(hole)
 add(new T.ExtrudeGeometry(shape,{depth:.18,bevelEnabled:false,curveSegments:32}),m,x,y,z,1,1,1,-PI/2)
}
