// The two side rails retain the endpoints of the first survey.
import {PI,mat,at,area,box,rod,cos,sin} from './geometry.js'
import {layout} from './sebeke-model.js'
mat('sbBed',0x736660,.48,.02,'marble_01',1.47)
mat('sbStep',0xb4bcc5,.364,.73,'@sbSilver',.413)
mat('sbSill',0xa29d96,.361,.73,'@sbSilver',.413)
mat('sbWood',0xd29260,.54,0,'dark_wood',1.27)
mat('sbShelf',0xffede5,.5,0,'marble_01',1.27)
const y=.7315,z=layout.face
export function mounting(){
 area('sbBase',()=>{
  box('sbBed',0,y*.5,z,6.986,y,.156)
  box('sbBed',layout.corner,y*.5,-3.966,.11,y,.608)
  box('sbSill',.305,.74575,z,1.38,.0285,.103)
  box('sbSill',layout.corner,.74575,z-.305,.1,.0285,.5)
  box('sbSill',layout.door,.77325,z,.89,.0835,.104)
 })
 area('sbLanding',()=>{
  for(let j=0;j<2;j++){
   const z0=-4.082+.28*j,top=.31+.23*j
   box('sbStep',layout.door,(top+.07)*.5,z0,.57,top-.07,.28)
   box('sbSill',layout.door,top-.008,z0-.144,.57,.016,.008)
  }
  box('sbWood',.196,.246,-4.292,1.552,.412,1.26)
  box('sbShelf',.196,.4725,-4.292,1.498,.041,1.207)
 })
 for(const side of [1,-1]){
  const begin=side>0?1.105:1.495,end=3.463,width=end-begin
  const mid=side*(begin+end)*.5,m=side>0?'sbStem':'sbStone'
  area(side>0?'sbOuterLeft':'sbOuterRight',()=>at(mid,y,z,0,()=>{
   const h=1.57-y
   for(const t of [.055,h-.055])box(m,0,t,0,width,.11,.11)
   for(const x of [-width*.5+.042,width*.5-.042])box(m,x,h/2,0,.084,h-.22,.11)
   const d=.5*width-.084
   if(side>0){
    const n=Math.ceil(d*2/.051)
    for(let j=1;j<n;j++)rod(m,[-d+2*d*j/n,.11,0],[-d+2*d*j/n,h-.11,0],.008,.008,7)
    for(let j=1;j<11;j++)box(m,0,.11+j*(h-.22)/11,0,2*d,.015,.017)
   }else{
    const w=(width-.168)/6,r=(h-.22)/4
    for(let i=0;i<6;i++)for(let k=0;k<2;k++){
     const x=-d+(i+.5)*w,cy=.11+(k*2+1)*r
     const pts=Array.from({length:8},(_,j)=>[x+.5*w*cos(j*PI/4),cy+r*sin(j*PI/4),-.018])
     for(let j=0;j<8;j++)rod(m,pts[j],pts[(j+3)%8],.012,.012,7)
    }
   }
  }))
 }
}
