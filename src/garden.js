import {district} from './konya.js'
import {avlu} from './avlu.js'
import * as T from 'three'
import {PI,tau,sin,cos,rand as baseRand,lathe,area,box,block,cyl,ball,rod,add,mat} from './geometry.js'
let rand=baseRand
const greens=[0x244428,0x47632b,0x718338,0x889d43]
greens.forEach((v,i)=>mat('leaf'+i,v,.84))
mat('bark',0x987053,.96,0,'grey_plaster',.9);mat('petal',0xbc2933);mat('petal2',0xffc9b0)
const foliage=greens.map(()=>[])
let botanical=3325
const leafRand=()=>((botanical=Math.imul(botanical,1664525)+1013904223>>>0)/4294967296)
function tuft(x,y,z,r,n,s){
 for(let j=0;j<n;j++){
 const a=rand()*tau,q=rand()*2-1,l=r*Math.pow(rand(),1/3),d=Math.sqrt(1-q*q)*l
 const X=x+cos(a)*d,Y=y+q*l,Z=z+sin(a)*d
 const t=rand()*tau,size=s*(rand()*.9+.58),dx=cos(t)*size,dz=sin(t)*size,dy=size*(rand()-.57)*1.5
 const ar=foliage[1+Math.floor(rand()*3)]
 for(let k=0;k<2;k++){
  const u=leafRand()*tau,sz=size*(.32+leafRand()*.27),lx=sz*cos(u),lz=sz*sin(u),ly=sz*(leafRand()*2-.68)
  const xx=X+dx*k*.62,yy=Y+dy*k*.62,zz=Z+dz*k*.62,w=.46
  ar.push(xx-lx,yy-ly,zz-lz,xx+lz*w,yy+sz*.29,zz-lx*w,xx+lx,yy+ly,zz+lz,xx-lz*w,yy+sz*.23,zz+lx*w)
 }
 }
}
function bed(x,z,w,d,roses=false){
 box('lawn',x,.066,z,w,.156,d)
 for(const s of [-1,1]){
 box('cut',x,.108,z+s*d/2,w+.13,.203,.146)
 box('cut',x+s*w/2,.108,z,.146,.203,d)
 }
 if(roses)for(let i=0;i<w*d*(z< -50?3.1:.42);i++){
 const X=x+(rand()-.5)*(w-1),Z=z+(rand()-.5)*(d-1),y=.34+rand()*.43
 tuft(X,y,Z,.43,68,.087)
 for(let j=0;j<4;j++){
 const x0=X+rand()*.46-.23,y0=y+rand()*.28+.16,z0=Z+rand()*.46-.23
 rod('leaf1',[X,.142,Z],[x0,y0,z0],.006,.004,4)
 const color=i%4?'petal':'petal2'
 ball(color,x0,y0,z0,.042,.043,.043,7)
 for(let k=0;k<5;k++){
  const a=k*tau/5
  const g=new T.SphereGeometry(1,5,3)
  add(g,color,x0+sin(a)*.039,y0-.005,z0+cos(a)*.039,.036,.046,.013,.53,a)
 }
 }
 }
}
export function garden(cypress,plane,city,lightMode=false){
 district(city,cypress,plane,lightMode)
 avlu()
 area('bahce',()=>{
 // The ground sheets stop at the underground stair opening. UVs stay world aligned.
 for(const [m,y,h,x0,x1,z0,z1] of [['hzAKayrak',-.19,.37,-70.5,30.5,-47,37],['lawn',-.32,.5,-71,31,-89,35]]){
  const l=-50.878,r=-49.562,a=23.733,b=26.918
  for(const [w,e,n,s] of [[x0,l,z0,z1],[r,x1,z0,z1],[l,r,z0,a],[l,r,b,z1]]){
   box(m,(w+e)/2,y,(n+s)/2,e-w,h,s-n)
  }
 }
 // Keep the original seed for the residence flower beds.
 botanical=2018923269
 rand=leafRand
 for(const [x,z,w,d] of [[-60.123,-58.795,2.357,4.944],[-45.817,-55.532,4.375,7.784],[-31.852,-66.373,4.304,19.431],[-63.818,-68.374,1.941,14.243],[-38.146,-63.014,2.052,1.637],[-55.632,-59.239,3.786,1.543],[-44.485,-75.501,4.134,1.272]]){
  bed(x,z,w,d,w<3||d<2)
  block(x,z,w+.12,d+.14)
 }
 plane(-60.124,-60.008,9.244)
 plane(-33.31,-72.738,9.315)
 cypress(-30.228,-60.048,7.341)
 plane(-45.566,-57.546,8.257)
 cypress(-63.907,-72.523,9.845)
 plane(-63.615,-65.343,9.076)
 cypress(-32.708,-66.485,12.203)
 for(const [x,z,h] of [[-58.735,-57.728,2.021],[-57.176,-58.067,1.728],[-64.259,-77.532,3.826],[-41.981,-59.201,2.527],[-36.993,-53.416,3.893]]){
  block(x,z,.148,.148)
  lathe('iron',x,0,z,[[.12,0],[.12,.11],[.078,.144],[.067,.489],[.042,.623],[.036,h-.168],[.153,h-.123],[.228,h]],12)
  cyl('ceWeave',x,h+.138,z,.155,.297,.134,8)
  cyl('iron',x,h+.341,z,.05,.156,.26,8)
  for(let j=0;j<4;j++){
   const a=PI*j/2
   cyl('iron',x+cos(a)*.16,h+.141,z+sin(a)*.16,.014,.305,.014,6)
  }
  ball('iron',x,h+.453,z,.039,.061,.038)
 }
 rand=baseRand
 for(let i=0;i<foliage.length;i++){
 const v=foliage[i]
 if(!v.length)continue
 const g=new T.BufferGeometry(),indices=[]
 for(let j=0;j<v.length/3;j+=4)indices.push(j,j+1,j+2,j,j+2,j+3)
 g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('uv',new T.BufferAttribute(new Float32Array(v.length*2/3),2));g.setIndex(indices);g.computeVertexNormals()
 add(g,'leaf'+i)
 }
 })
}
