import * as T from 'three'
import {area,at,add,mat,box,block,lathe,cyl,tor,rod,ball,PI,tau,sin,cos} from './geometry.js'
import {plots,memorials,planeTrees,pines,shrubs,southBasin} from './avlu-plan.js'

// All materials must be registered before the scene worker announces the palette.
mat('hzAKayrak',0xfbfff9,.68,0,'avluKayrak',6.08)
mat('hzAKenar',0x89938c,.56,0,'gokMermer',2.86)
mat('hzABasamak',0xd2d4c9,.52,0,'gokMermer',2.4)
mat('hzAOyuk',0xb3ac99,.72,0,'kaseMermer',1.35)
mat('hzAToprak',0xb89a78,.94,0,'grass_ground',2.42)
mat('hzACim',0xa5b67e,.9,0,'grass_ground',3.55)
mat('hzAIzgara',0x47453f,.71,.38)
mat('hzAPatina',0x6b6859,.82,.12,'grey_plaster',.74)
mat('hzADal',0xfff7ee,.94,0,'bark_platanus',1.53)
const stones=[0xfff8e7,0xeee6d0,0xe4dcc8,0xf3efdf,0xe0dacd].map((t,i)=>{
 const key='hzAMermer'+i
 mat(key,t,.53,0,i===4?'gokMermer':'kaseMermer',1.37+i*.184)
 return key
})
let seed
const random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
const pick=a=>a[Math.floor(random()*a.length)]
function slab(m,points,depth,bevel=.008){
 const path=new T.Shape(points.map(([x,y])=>new T.Vector2(x,y)))
 const g=new T.ExtrudeGeometry(path,{depth,bevelEnabled:true,bevelThickness:bevel,bevelSize:bevel,bevelSegments:2})
 add(g,m,0,0,-depth/2)
}
// Fluted rim and a low, radial stone flower on the side of the box tomb.
function rose(x,y,z,r,m,n=10){
 tor('hzAOyuk',x,y,z,r*.88,r*.105,true,20)
 for(let j=0;j<n;j++){
  const a=tau*j/n
  add(new T.SphereGeometry(1,6,4),m,x+.446*r*cos(a),y+.446*r*sin(a),z+.009,r*.349,r*.118,.014,0,0,a)
 }
 ball(m,x,y,z+.012,.196*r,.196*r,.021,8)
}
function crown(m,y,t){
 lathe(m,0,y,0,[[.089,0],[.092,.055],[.11,.066],[.113,.085],[.128,.094],[.14,.114]],16)
 if(t===0){
  // Tall felt cap, carved as one piece with the neck.
  lathe(m,0,y,0,[[.116,.091],[.146,.113],[.148,.137],[.133,.151],[.117,.338],[.106,.378],[.083,.4],[.009,.406]],20)
  cyl(m,0,y+.402,0,.081,.009,.018,16)
 }else if(t===1){
  ball(m,0,y+.208,0,.195,.138,.173,14)
  cyl(m,0,y+.324,0,.128,.12,.102,16)
  ball(m,0,y+.38,0,.103,.034,.104,12)
  for(let j=0;j<6;j++){
   const a=(j-2.5)*.033
   add(new T.TorusGeometry(.169-.018*Math.abs(a)*9,.023,5,24),m,0,y+.211+a,0,1,.91,1,PI/2,-.19,j<3?-.24:.24)
  }
 }else{
  ball(m,0,y+.206,0,.16,.146,.146,14)
  lathe(m,0,y+.287,0,[[.108,0],[.114,.046],[.066,.059],[.039,.082],[.012,.111]],14)
  for(let j=0;j<3;j++)tor(m,0,y+.12+j*.02,0,.133+j*.006,.012,false,18)
 }
}
function marker(m,cap,s,foot){
 const width=(foot?.273:.339)*s,r=width/2,dep=(foot?.101:.123)*s
 const h=(foot?1.108:cap>2?1.689:1.367)*s
 const shape=[[-r*.83,.014],[r*.83,.014],[r,h-.158*s]]
 if(cap===3){
  for(let j=0;j<=12;j++)shape.push([r*cos(PI*j/12),h-.147*s+r*sin(j*PI/12)])
 }else if(cap===4){
  for(const [u,v] of [[.96,-.088],[.66,-.031],[.25,.038],[0,.1],[-.25,.038],[-.66,-.031],[-.96,-.088]])shape.push([r*u,h+v*s])
 }else shape.push([r*.98,h-.079*s], [r*.59,h-.025*s],[r*.49,h],[-r*.49,h],[-r*.59,h-.025*s],[-r*.98,h-.079*s])
 shape.push([-r,h-.158*s])
 slab(m,shape,dep)
 if(cap<3)crown(m,h-.007,cap)
 box(m,0,.051,0,width+.113,.116,dep+.137)
 box(m,0,.121,0,width+.072,.034,dep+.096)
 if(foot){
  if(cap===4)rose(0,h-.204*s,dep/2+.01,.065*s,m,7)
  return
 }
 // Shallow margins leave the inscription field unlettered when it cannot be read.
 for(const side of [-1,1])at(0,0,0,side>0?0:PI,()=>{
  const high=h-.19*s,low=.212*s,z=dep/2+.009
  for(const k of [-1,1])rod(m,[k*r*.685,low,z],[k*r*.83,high,z],.009,.009,6)
  for(const y of [low,high])box(m,0,y,z,width*(y===low?.708:.83),.017,.012)
  if(cap===3||cap===4)rose(0,high+.116*s,z,.077*s,m,8)
  else if(cap===1)for(let j=0;j<3;j++)box(m,0,high-.045-j*.032,z,.229*s,.012,.014)
 })
}
function monument({x,y,z,size:s,angle,cap,style},i){
 const m=stones[(i*13+cap)%stones.length],len=1.86*s,half=len/2
 at(x,y,z,angle,()=>{
  const h=style===2?.39*s:.153*s,d=.69*s
  if(style){
   box(m,0,.04,0,len+.25,.086,d+.084)
   box(m,0,.096,0,len+.189,.04,d+.037)
   if(style===2){
    box(m,0,.116+h*.5,0,len+.162,h,d)
    for(const k of [-1,1]){
     const z=k*(d/2+.003)
     for(const u of [-1,1])box(m,u*(half-.008),.116+h/2,z,.029,h,.022)
     for(const v of [.135,.104+h])box(m,0,v,z,len,.021,.022)
     rose(0,.116+h*.5,z,.138*s,m,12)
    }
    box(m,0,h+.143,0,len+.224,.064,d+.077)
   }
   const base=style===2?h+.178:.116
   for(const k of [-1,1]){
    box(m,0,base+.038,k*(d/2-.046),len+.184,.085,.095)
    box(m,k*half,base+.038,0,.1,.085,d-.188)
   }
   box('hzAToprak',0,base+.013,0,len-.1,.032,d-.191)
  }
  const lift=style===2?h+.217:style?.136:0
  for(const k of [-1,1])at(k*half,lift,0,-k*PI/2,()=>marker(m,k<0?cap:(i%3?3:4),s,k>0))
 })
}
function curb(x,z,w,d,y){
 for(let k=0;k<4;k++)at(x,0,z,PI*k/2,()=>{
  const width=k%2?d:w,span=k%2?w:d,sections=Math.ceil(width/1.26)
  for(let i=0;i<sections;i++){
   const u=width*((i+.5)/sections-.5),v=span/2-.098
   box('hzAKenar',u,y*.47,v,width/sections-.002,y+.065,.168)
   box('hzAKenar',u,y+.053,v,width/sections-.002,.064,.206)
   box('hzABasamak',u,y+.088,v,width/sections-.002,.012,.194)
  }
 })
}
function grate(x,z,w,d){
 box('hzAIzgara',x,-.004,z,w,.011,d)
 for(const k of [-1,1]){
  box('hzAPatina',x,.005,z+k*(d/2-.014),w,.012,.028)
  box('hzAPatina',x+k*(w/2-.014),.005,z,.028,.012,d)
 }
 const count=Math.floor(w/.029)
 for(let i=1;i<count;i++)box('hzAPatina',x-w/2+w*i/count,.004,z,.013,.011,d-.056)
 box('hzAPatina',x,.005,z,w,.012,.014)
}
function drainage(){
 // Flush strip of perforated stone across the wide walking space.
 for(const [x,z,n,rot] of [[-45.39,-3.2,41,0],[-38.64,9.1,22,PI/2],[-38.64,-15.5,8,PI/2]]){
  at(x,0,z,rot,()=>{
   for(let i=0;i<n;i++){
    const v=(i-(n-1)/2)*.6
    box('hzABasamak',0,-.007,v,.199,.014,.598)
    for(let j=-4;j<=4;j++)for(const k of [-1,1])box('hzAPatina',k*.046,.0008,v+j*.062,.048,.002,.016)
   }
  })
 }
 for(const [x,z] of [[-44.6,-15.96],[-40,-11.44],[-35.47,-16.3],[-39.96,-21.12],[-52.4,6.367]])grate(x,z,.368,.293)
}
function basin(){
 const [x,z]=southBasin
 at(x,plots.hamusan[4],z,PI/8,()=>{
  cyl('hzABasamak',0,.064,0,1.065,.14,1.056,8)
  cyl('hzAKenar',0,.178,0,.933,.175,.923,8)
  cyl('hzAPatina',0,.272,0,.796,.018,.795,8)
  for(let j=0;j<8;j++)at(0,0,0,(j+.5)*PI/4,()=>{
   box('hzABasamak',0,.289,.803,.665,.229,.142)
   box('hzABasamak',0,.415,.802,.686,.056,.177)
  })
  lathe('hzABasamak',0,.261,0,[[.111,0],[.123,.057],[.075,.102],[.052,.234],[.117,.257],[.081,.281],[.022,.29]],12)
 })
}


// Low grass, tiny flower heads and pine sprays share batches by species and shade.
// Each cluster has its own light-facing normal, so the canopy is not a solid ball.
const shades=[0x60642f,0x92904a,0x68762d,0x405429,0x314729,0x526230,0x858743,0x697d36,0x30452c,0x243524,0xb8a460,0xe7d6ae,0xb15757]
const plants=shades.map((v,i)=>{mat('hzABitki'+i,v,.91);return []})
function sprig(k,x,y,z,a,h,w,lean){
 const u=cos(a)*w,v=sin(a)*w,dx=sin(a)*lean,dz=-cos(a)*lean
 plants[k].push(x-u*.17,y,z-v*.17,x+dx*.4+u,y+h*.58,z+dz*.4+v,x+dx,y+h,z+dz,x+dx*.4-u,y+h*.53,z+dz*.4-v)
}
function tuft(x,y,z,h){
 const a0=random()*tau
 for(let i=0;i<8;i++){
  const a=a0+i*2.4
  sprig(pick([0,1,2,2,3]),x+sin(a)*.019,y,z-cos(a)*.019,a,h*(.48+random()*.7),h*(.032+random()*.045),h*(.12+random()*.6))
 }
}
function bush(x,y,z,r,h,count,colors){
 for(let i=0;i<count;i++){
  const a=random()*tau,q=random()*2-1,k=Math.sqrt(1-q*q),d=r*(.48+random()*.52),u=x+cos(a)*d*k,w=z+sin(a)*d*k
  const l=Math.min(.13,r*.28)*(.65+random()*.88)
  const shade=colors[Math.min(colors.length-1,Math.floor((random()*.62+.19*(q+1))*colors.length))]
  sprig(shade,u,y+q*h*.88,w,a+random()*1.48-2.31,l*(random()-.29),l*.243,l)
 }
}
function grasses(site,[x,z,w,d,y]){
 const shrub=site.startsWith('selvi')
 const perM=shrub?110:site==='neyzen'?109:site==='hamusan'?64:42
 for(let i=0;i<w*d*perM;i++){
  const u=x+(random()-.5)*(w-.44),v=z+(random()-.5)*(d-.44)
  if(site==='hamusan'&&Math.hypot(u-southBasin[0],v-southBasin[1])<1.03)continue
  if(memorials.some(t=>site===t.site&&Math.abs(t.x-u)<1.132*t.size&&Math.abs(t.z-v)<(t.style?.465:.185)))continue
  const growth=(site==='hamusan'||site==='neyzen'?.67:.54)+.21*sin(u*3.14+v*4)+.27*cos(u*4-v*1.73)
  if(growth<random()*.68)continue
  tuft(u,y-.009,v,.038+growth*random()*(shrub?.064:.121))
  if(!shrub&&random()<(site==='neyzen'?.066:.036)){
   const r=.115+random()*.162
   bush(u,y+.063,v,r,r*.67,46,[3,2,2,1])
   if(random()<.4)for(let j=0;j<6;j++){
    const a=random()*tau
    sprig(pick([10,11,11,12]),u+r*cos(a)*.55,y+r,v+r*sin(a)*.55,a,.035,.012,.025)
   }
  }
 }
}
function smallYew(x,z,h){
 const y=plots.selviBati[4]
 cyl('hzADal',x,y+.42,z,.059,.89,.024,8)
 for(let i=0;i<12;i++){
  const t=i/12,r=(1-t)*.486+.035
  ball('hzABitki9',x,y+h*(.147+.825*t),z,r*.84,.155,r*.84,8)
  bush(x,y+h*(.147+.825*t),z,r,.102,Math.round(r*896),[9,8,4,3,5])
 }
}
function trunk(x,z,y,h,lean){
 // A single tapered trunk. Adjacent sections share their entire ring, including
 // at a turn of the centreline. The duplicated UV seam also shares its normals.
 const path=[new T.Vector3(x,y-.14,z)]
 for(let j=0;j<6;j++)path.push(new T.Vector3(x+lean*(j+1)+.051*sin(j),y+h*(j+1)/6,z+.074*cos(j+.29)))
 const axis=new T.CatmullRomCurve3(path),rows=42,n=32,p=[],uv=[],tri=[]
 for(let i=0;i<=rows;i++){
  const t=i/rows,c=axis.getPoint(t),r=.294-.252*t+.09*Math.exp(-t*28)
  for(let j=0;j<=n;j++){
   const a=tau*(j%n)/n
   const width=r*(1+.045*sin(5*a+t*6)+.031*cos(8*a-4*t)+.019*sin(11*a+z)+.14*Math.exp(-t*13)*cos(7*a))
   p.push(c.x+width*cos(a),c.y,c.z+width*sin(a))
   uv.push(j/n,(c.y-y)/1.73)
   const k=i*(n+1)+j
   if(j<n&&i<rows)tri.push(k,k+n+1,k+1,k+1,k+n+1,k+n+2)
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(p,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setIndex(tri);g.computeVertexNormals()
 const normals=g.attributes.normal
 for(let i=0;i<=rows;i++){
  const k=i*(n+1),v=new T.Vector3().fromBufferAttribute(normals,k).add(new T.Vector3().fromBufferAttribute(normals,k+n)).normalize()
  normals.setXYZ(k,v.x,v.y,v.z);normals.setXYZ(k+n,v.x,v.y,v.z)
 }
 g.userData.cellProjection=true
 add(g,'hzADal')
 ball('hzADal',...path[6].toArray(),.044,.058,.044,10)
 for(let j=0;j<7;j++){
  const a=j*2.4,b=[x+cos(a)*(.39+random()*.26),y-.083,z+sin(a)*.52]
  rod('hzADal',[x,y+.36,z],b,.111,.037,7)
 }
}
// Three leafless, forked plane trees in individual pavement pits against the north wall.
function plane(x,z,h){
 const side=1.47
 block(x,z,side,side)
 box('hzAToprak',x,-.029,z,side,.071,side)
 for(let k=0;k<4;k++)at(x,0,z,k*PI/2,()=>box('hzAKenar',.035,.016,side/2,side,.062,.079))
 trunk(x,z,.012,h*.73,.026)
 function branch(start,a,l,r,level){
  const end=[start[0]+l*cos(a),start[1]+l*(.64+random()*1.12),start[2]+l*sin(a)]
  const base=start.map((v,i)=>v+(v-end[i])*r*.76/l)
  rod('hzADal',base,end,r,r*.55,level>2?8:5)
  if(level>0){
   const n=level>2?3:2
   for(let j=0;j<n;j++)branch(end,a+(j-(n-1)/2)*1.25+random()-.5,l*(.47+.25*random()),r*.558,level-1)
  }
 }
 for(let j=0;j<11;j++){
  const cy=(.26+j*.041)*h
  branch([x+.11,cy,z],j*2.4+random()*.76,(.145-.0061*j)*h,.123-j*.006,4)
 }
}
// Two broad evergreen crowns over the south strip, high enough to see the stones below.
function pine(x,z,h){
 const y=plots.hamusan[4]
 trunk(x,z,y,h*.906,.036)
 for(let j=0;j<31;j++){
  const t=j/31,a=j*2.39+random()*.45,r=h*(.365-.231*t*t)*(.71+.3*random())
  const mid=[x+.167+cos(a)*r*.61,y+h*(.39+t*.504),z+sin(a)*r*.61]
  rod('hzADal',[x+.137,mid[1]-.35-random()*.55,z],mid,.103*(1-.67*t),.046,7)
  for(let k=0;k<6;k++){
   const b=a+(random()-.5)*1.77,l=r*(.32+random()*.33)
   const p=[mid[0]+l*cos(b),mid[1]+random()*.974-.19,mid[2]+l*sin(b)]
   rod('hzADal',mid,p,.042,.012,5)
   const radius=.467+random()*.36
   bush(...p,radius,radius*.73,201,[9,8,4,5,5,6])
   bush(p[0],p[1]-.14,p[2],radius*.69,radius*.45,121,[9,8,4,5])
  }
 }
}
function flushPlants(){
 for(const [i,data] of plants.entries()){
  if(!data.length)continue
  const g=new T.BufferGeometry(),idx=[]
  for(let j=0;j<data.length/3;j+=4)idx.push(j,j+1,j+2,j,j+2,j+3)
  g.setAttribute('position',new T.Float32BufferAttribute(data,3))
  g.setAttribute('uv',new T.BufferAttribute(new Float32Array(data.length/3*2),2))
  g.setIndex(idx);g.computeVertexNormals()
  add(g,'hzABitki'+i)
  data.length=0
 }
}
export function avlu(){
 seed=27301
 area('hzAvlu',()=>{
  for(const [site,params] of Object.entries(plots)){
   const [x,z,w,d,y]=params
   block(x,z,w,d)
   box(site.startsWith('selvi')||site==='hamusan'||site==='neyzen'?'hzACim':'hzAToprak',x,y/2-.018,z,w-.216,y+.036,d-.216)
   curb(...params)
   grasses(site,params)
  }
  memorials.forEach(monument)
  basin()
  drainage()
  canopy()
  for(const a of shrubs)smallYew(...a)
  for(const a of planeTrees)plane(...a)
  for(const a of pines)pine(...a)
  flushPlants()
 })
}


// Timber eaves along the four domed bays. A clear central bay preserves the sightline
// at Bâb-ı Şerif and the approach to the mosque.
function canopy(){
 const x=-31.321,z=-17.4,slope=.258
 box('hzACati',x,7.121,z,5.82,.111,25.87,slope)
 box('wood',x,7.024,z,5.813,.092,25.847,slope)
 for(let j=0;j<=44;j++){
  const v=z+(j-22)*.584
  box('hzACati',x-.019,7.192,v,5.822,.042,.038,slope)
  if(j%2===0)box('wood',x+.021,6.89,v,5.685,.189,.126,slope)
 }
 box('wood',-34.083,6.287,z,.153,.231,25.85)
 box('hzACati',-34.171,6.379,z,.087,.092,25.93)
 box('wood',-33.143,6.271,z,.266,.281,25.74)
 for(let j=0;j<=4;j++){
  const v=-4.96-j*6.22
  at(-33.143,0,v,0,()=>{
   block(0,0,.63,.63)
   box('hzABasamak',0,.116,0,.617,.24,.617)
   box('marble',0,.292,0,.538,.14,.538)
   lathe('marble',0,0,0,[[.266,.353],[.257,.393],[.219,.437],[.208,.52],[.181,.561],[.152,5.46],[.19,5.53],[.19,5.65],[.271,5.86],[.286,5.935]],18)
   for(const y of [.481,5.56])tor('hzAPatina',0,y,0,.201,.029,false,20)
   box('marble',0,5.943,0,.588,.156,.588)
   box('wood',0,6.056,0,.51,.122,1.108)
   for(const k of [-1,1]){
    if(j===0&&k===1||j===4&&k===-1)continue
    box('wood',0,5.784,k*.582,.121,.13,1.248,0,0,-k*.694)
   }
   box('wood',1.909,6.848,0,4.39,.152,.183,slope)
   if(j===4)return
   rod('iron',[0,6.162,-3.11],[0,5.35,-3.11],.009)
   cyl('hzAPatina',0,5.29,-3.11,.178,.118,.039,6)
   cyl('prism',0,5.079,-3.11,.102,.307,.146,6)
   cyl('hzAPatina',0,4.91,-3.11,.037,.078,.117,6)
   for(let i=0;i<6;i++){
    const a=tau*i/6
    rod('iron',[.104*sin(a),4.926,-3.11+.104*cos(a)],[.151*sin(a),5.236,-3.11+.151*cos(a)],.009)
   }
  })
 }
}
mat('hzACati',0xffffff,.56,.35,'@kursun')

