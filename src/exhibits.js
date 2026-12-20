import {seated} from './manken.js'
import * as T from 'three'
import {PI,tau,cos,sin,rand,mat,add,box,wall,cyl,tor,ball,rod,lathe,at,area,block,ring,light,arch} from './geometry.js'
mat('linen',0xece0c7,.9)
mat('wool',0x292322,.97)
mat('robe',0x413831,.91)
mat('post',0x744435,.99)
mat('wax',0xb98158,.8)
mat('beard',0x706458,.94)
mat('leather',0x322018,.68)
function fabric(m,rings,n=48,pleats=12){
 const vertices=[],uv=[],index=[]
 rings.forEach(([y,rx,rz,z=0,fold=.01],j)=>{
  for(let i=0;i<=n;i++){
   const a=i*tau/n,frill=fold*(sin(a*pleats+.6*y)+.36*cos(2*a*pleats+.2*y))
   vertices.push((rx+frill)*sin(a),y,(rz+frill)*cos(a)+z)
   uv.push(i/n,j/(rings.length-1))
   if(i&&j){const p=j*(n+1)+i;index.push(p-n-2,p-n-1,p,p-n-2,p,p-1)}
  }
 })
 const g=new T.BufferGeometry()
 g.setIndex(index);g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();add(g,m)
}
function fur(x,y,z,m){
 ball(m,x,y,z,.571,.052,.751,24)
 at(x,y,z,0,()=>ring(51,0,(_,a)=>ball(m,.542*sin(a),.012,.721*cos(a),.073+rand()*.034,.046,.098,8)))
}
export function dervish(i){
 if(i<8||i===11||i===12){
  seated(i===7?0:i===6?-.453:.539,.532,-.971,-.254,i%2===0||i===3,i)
  if(i===3||i===11)seated(-.577,.532,-1.004,.17,false,i+1)
  if(i===11){
   rod('cedar',[.468,1.037,-.83],[.16,.654,-.254],.019)
   for(let k=0;k<3;k++)rod('brass',[.816+k*.103,.109,-.045],[1.046+k*.085,1.174,-.461],.017)
   ball('wood',-.799,.613,-.576,.133,.196,.106)
   rod('wood',[-.799,.631,-.576],[-.398,1.1,-.585],.033)
  }
  if(i!==0)fur(i<4||i>10?-.805:.816,.146,.591,'post')
  if(i===6)seated(.823,.218,.579,-2.777,false,i+1)
 }
 if(i===8||i===9){
  at(-1.061,0,.012,PI/2,()=>{
   wall('wood',0,.193,0,1.271,.274,.753)
   cyl('brass',0,1.004,0,.032,1.731,.036)
   fabric(i===8?'linen':'wool',[[.372,.415,.243],[.461,.396,.238],[.823,.278,.172],[1.201,.191,.142],[1.533,.246,.133],[1.69,.301,.159],[1.731,.088,.075]])
   cyl('felt',0,1.896,0,.129,.305,.106)
   for(const s of [-1,1])rod('robe',[s*.223,1.599,0],[s*.319,1.031,.101],.144,.103,14)
  })
 }
}
export function ruins(){
 area('eflaki',()=>at(26.34,0,-11.8,0,()=>{
  box('slab',0,.036,0,4.79,.193,6.76)
  for(let i=0;i<3;i++)for(let j=0;j<8;j++){
   const levels=1+Math.floor(3*rand())
   for(let k=0;k<levels;k++){
    const x=i===0?-2:i===2?2:(j-3.5)*.486,z=i===1?-3.06:(j-3.5)*.819
    wall(k%2?'ashlar':'stone',x,.246+k*.254,z,i===1?.48:.532,.254,i===1?.53:.812)
   }
  }
  box('ashlar',0,.238,.014,.94,.244,2.13)
 }))
}
