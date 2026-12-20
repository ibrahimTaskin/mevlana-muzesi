import * as T from 'three'
import {at,area,mat,add,lathe,cyl,tor,ball,rod,PI,ring} from './geometry.js'
import {cord} from './decoration.js'
import {bowlFoot,platformY} from './horasan-plan.js'
for(const id of ['ayak','bilezik','tas','kapak'])mat('ho'+id,0xffffff,.41,.71,'@ho-'+id)
mat('hoTunc',0x654228,.36,.73)
mat('hoKakma',0xc9a668,.31,.72)
mat('hoGumus',0xc1b6a3,.42,.72)
mat('hoOksit',0x48362a,.48,.62)
mat('hoHoroz',0xffffff,.49,.67,'@ho-eskitme')
mat('hoAltlik',0x522d20,.43,.04,'dark_wood',.67)

// Preserve vertical scale along the profile even at the tightly spaced lips.
function turn(material,points){
 const g=new T.LatheGeometry(points.map(([r,y])=>new T.Vector2(r,y)),144)
 const {position:p,uv}=g.attributes
 const lo=points[0][1],hi=Math.max(...points.map(a=>a[1]))
 for(let j=0;j<p.count;j++)uv.setY(j,(p.getY(j)-lo)/(hi-lo))
 add(g,'ho'+material)
}
function rooster(){
 // The crest, broken tail, hackles, paired wing plates and head are modelled
 // separately from the socket. The beak points towards the feet of the tombs.
 const m='hoHoroz',light='hoKakma'
 cyl(m,0,1.217,0,.033,.057,.027,24)
 ball(m,.001,1.284,0,.065,.052,.038,20)
 ball(m,.027,1.309,0,.044,.058,.034,20)
 ball(m,.033,1.346,0,.031,.041,.026,18)
 ball(m,.043,1.371,0,.029,.021,.023,18)
 for(let i=0;i<3;i++)ball(m,.026+.012*i,1.391-Math.abs(i-1)*.004,0,.008,.009,.008)
 rod(light,[.064,1.374,0],[.091,1.367,0],.011,.001,10)
 rod(m,[.063,1.356,0],[.082,1.358,0],.007,.001,10)
 ball(m,.063,1.35,0,.007,.011,.008)
 for(const s of [-1,1]){
  ball(light,.05,1.373,s*.021,.005,.005,.003)
  ball('hoOksit',.051,1.374,s*.023,.0028,.0028,.002)
  const edge=[[-.072,1.253],[-.049,1.279],[-.013,1.303],[.013,1.302],[.027,1.289],[.017,1.27],[-.009,1.258],[-.042,1.254]]
  const wing=new T.Shape(edge.map(([x,y])=>new T.Vector2(x,y)))
  add(new T.ExtrudeGeometry(wing,{depth:.005,bevelThickness:.002,bevelSize:.0015,bevelSegments:2}),m,0,0,s*.036-.0025)
  cord(light,edge.map(([x,y])=>[x,y,s*.041]),.0018,32,true)
  for(let u=0;u<3;u++)for(let j=0;j<3;j++){
   const a=.032+.006*j-.003*u,h=1.322+.006*u
   ball('hoTunc',a,h,s*(.030+(j===1?.002:0)),.0032,.004,.0018,6)
  }
  for(let i=0;i<6;i++)rod('hoGumus',[-.057+i*.003,1.258+.003*i,s*.041],[-.011,1.264+i*.006,s*.041],.0009,.0008,6)
  for(let i=0;i<4;i++)cord('hoKakma',[[.008,1.351-.009*i,s*.017],[.029,1.34-.01*i,s*.03],[.055,1.331-i*.009,s*.02]],.001,9)
 }
 ring(6,.054,()=>{
  ball('hoTunc',0,1.196,0,.016,.011,.013)
  rod('hoKakma',[.007,1.198,0],[.016,1.207,.002],.006,.004)
  ball('hoTunc',.019,1.208,.003,.006,.006,.005)
 })
}
export function nisan(){
 const y=platformY+.145
 area('tasSergi',()=>at(bowlFoot.x,platformY+.002,bowlFoot.z,PI/8,()=>{
  cyl('hoAltlik',0,.067,0,.55,.134,.55,8)
  cyl('hoAltlik',0,.131,0,.575,.024,.575,8)
  cyl('hoKakma',0,.113,0,.554,.004,.554,8)
 }))
 area('nisan384',()=>at(bowlFoot.x,y,bowlFoot.z,-.165,()=>{
  turn('ayak',[[.001,0],[.232,0],[.241,.006],[.243,.014],[.225,.024],[.19,.028],[.174,.041],[.166,.053],[.143,.221],[.137,.271],[.141,.289],[.15,.295]])
  turn('bilezik',[[.133,.291],[.156,.299],[.181,.322],[.195,.35],[.198,.375],[.192,.397],[.174,.427],[.146,.448],[.122,.455],[.128,.464],[.144,.47]])
  turn('tas',[[.04,.467],[.152,.468],[.232,.48],[.361,.511],[.418,.534],[.451,.558],[.468,.583],[.475,.618],[.474,.652],[.465,.677],[.439,.734],[.407,.802],[.406,.833],[.4,.841],[.398,.829],[.397,.799],[.454,.668],[.459,.61],[.413,.55],[.21,.503],[.001,.487]])
  turn('kapak',[[.001,.84],[.407,.84],[.428,.843],[.432,.85],[.41,.862],[.36,.883],[.299,.916],[.236,.944],[.187,.948],[.165,.956],[.17,.988],[.18,1.019],[.176,1.041],[.159,1.071],[.127,1.105],[.087,1.136],[.045,1.159],[.035,1.163],[.035,1.188],[.001,1.19]])
  for(const [r,h,d] of [[.233,.019,.004],[.169,.053,.004],[.141,.268,.002],[.144,.292,.006],[.132,.46,.004],[.45,.558,.004],[.471,.671,.003],[.406,.813,.003],[.43,.849,.003],[.369,.88,.003],[.213,.947,.003],[.165,.967,.003],[.037,1.18,.004]])tor('hoKakma',0,h,0,r,d,false,108)
  for(let j=0;j<6;j++)at(0,0,0,(j+.155)*PI/3,()=>{
   // Relief around each inlaid field, tangent to the taper of the vessel.
   const g=new T.TorusGeometry(.0417,.0019,6,36)
   add(g,'hoGumus',0,.751,.434,1,1.084,1,-.422)
  })
  lathe('hoOksit',0,0,0,[[.034,1.137],[.035,1.178],[.051,1.183],[.058,1.19],[.052,1.199],[.032,1.211],[.001,1.214]],36)
  rooster()
 }))
}
