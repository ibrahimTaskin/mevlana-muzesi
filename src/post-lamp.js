// Independent study of the chandelier in the Post bay. Reference image
// ussak-85-598x1024-1 and Dosseman 3332. Dimensions except the tube are inferred.
import {at,area,ring,cyl,ball,rod,tor,lathe,mat,PI,tau,sin,cos} from './geometry.js'
import {cord,gridSurface} from './decoration.js'
mat('postBronze',0x885d2e,.37,.73)
mat('postChimney',0xfff6e3,.18,.08,'',1,.22,.58)
mat('postLustre',0xe0eff5,.153,.27,'',1,.13,.78)
mat('postTube',0xe0e0de,.22,.92)
mat('postBurner',0xe4be85,.36,.39)
mat('postChain',0x4b392b,.38,.8)
const metal='postBronze',clear='postLustre'
const base=4.518,bar=11.815
function drop(x,y,z,s=1){
 rod('gold',[x,y,z],[x,y-.034*s,z],.0037,.0037,5)
 lathe(clear,x,y-.128*s,z,[[0,0],[.019*s,.029*s],[.013*s,.060*s],[.006*s,.092*s],[0,.096*s]],6)
}
function branch(r,h){
 const a=r-.146
 cord(clear,[[0,.726,.252],[0,.673,.493],[0,h-.161,a-.14],[0,h-.225,a],[0,h-.133,r-.021],[0,h-.041,r]],.033,23)
 for(let i=0;i<=14;i++){
  const t=i/14
  const z=.326+(r-.333)*t,y=.74*(1-t)+(h-.042)*t-.276*sin(PI*t)
  ball(clear,0,y,z,.016,.019,.025,6)
 }
 lathe(metal,0,h-.075,r,[[.01,0],[.031,.024],[.047,.062],[.084,.074],[.094,.09],[.03,.109],[.029,.142]],16)
 cyl('postBurner',0,h+.076,r,.036,.107,.029,12)
 tor('gold',0,h+.015,r,.089,.006,false,18)
 // Revolved hollow chimney, with an open lip.
 lathe('postChimney',0,h+.076,r,[[.033,0],[.05,.025],[.062,.078],[.06,.112],[.038,.178],[.033,.305],[.035,.336],[.045,.355],[.042,.356],[.03,.305],[.03,.18],[.054,.11],[.052,.068],[.031,.019]],18)
 for(let i=0;i<4;i++){
  const u=tau*i/4
  drop(.076*sin(u),h+.008,r+.076*cos(u),i%2?.88:1.23)
 }
}
function basket(){
 lathe(metal,0,0,0,[[0,0],[.038,.006],[.081,.039],[.093,.091],[.072,.164],[.027,.207],[.021,.311],[.159,.336],[.153,.382],[.097,.412],[.063,.518],[.118,.69],[.243,.737],[.276,.774],[.109,.811],[.039,.894],[.039,1.555],[.081,1.682],[.083,1.773],[.021,1.827],[.079,1.899],[.049,1.957],[.086,2.013],[.019,2.069],[.075,2.106],[.074,2.129],[.04,2.173],[.03,2.47],[.107,2.489],[.102,2.523],[.01,2.56]],28)
 ring(16,.099,()=>drop(0,.236,0,1.12))
 for(const [r,h] of [[.131,.25],[.155,.391],[.369,.649],[.298,.74],[.171,.936],[.189,1.55],[.142,1.604],[.101,2.123],[.113,2.511]])tor(metal,0,h,0,r,.014,false,32)
 ring(24,0,i=>{
  rod(metal,[0,.391,.131],[0,.646,.361],.014,.024,7)
  gridSurface(i%2?'postChimney':clear,4,4,(u,v)=>{
   const a=(u-.5)*.25,r=.128+.223*v+.016*sin(PI*u)
   return [sin(a)*r,.397+.232*v,cos(a)*r]
  })
  drop(0,.67,.361,i%2?1:.73)
 })
 ring(12,0,()=>branch(1.067,.815))
 ring(8,0,()=>branch(.684,1.046),PI/8)
 for(const [i,n] of [8,6,5].entries()){
  const h=[1.568,1.983,2.276][i],r=[.44,.342,.239][i]
  ring(n,0,()=>{
   cord(clear,[[0,h-.177,.078],[0,h+.042,r*.44],[0,h+.15,r*.88],[0,h+.118,r],[0,h+.043,r]],.015,18)
   lathe(metal,0,h-.001,r,[[.014,0],[.034,.007],[.014,.021],[.009,.048]],9)
   drop(0,h,r,.93)
  },i*.287)
 }
 ring(14,.189,()=>drop(0,1.548,0))
 ring(12,.115,()=>drop(0,2.508,0,.924))
 for(const [y,r,t] of [[.86,.086,.222],[1.165,.071,.163],[1.55,.081,.193],[1.705,.085,.083],[2.155,.081,.205]]){
  ball(clear,0,y,0,r,t,r,16)
 }
 // A dimension study of the described silver tube. Location is hypothetical.
 cyl('postTube',0,2.421,.052,.015,.06,.015,20)
 tor('postChain',0,2.595,0,.05,.012,true,16)
}
function hanger(){
 const eye=base+2.632,m='postChain'
 // Seat the mounting plate against the lower of the two crossing bars.
 cyl(m,0,bar-.018,0,.119,.036,.107,24)
 tor('gold',0,bar-.033,0,.111,.006)
 lathe(m,0,bar-.175,0,[[.01,0],[.062,.022],[.037,.079],[.105,.139]],20)
 const upper=bar-.168,step=(upper-eye)/62
 for(let i=0;i<62;i++)at(0,eye+(i+.5)*step,0,i%2?PI/2:0,()=>{
  gridSurface(m,16,6,(u,v)=>{
   const a=u*tau,b=v*tau,r=.009*cos(b)
   return [(.029+r)*sin(a),(.049+r)*cos(a),.009*sin(b)]
  })
 })
 for(const s of [-1,1])cord(m,[[s*.079,bar-.04,0],[s*.135,bar-.836,.006],[s*.188,bar-1.964,0],[s*.151,bar-2.3,0],[s*.04,bar-2.39,0],[s*.024,bar-1.635,0]],.009,38)
}
export function postLamp(){
 area('postAski',()=>at(0,0,-8,0,()=>{
  hanger()
  at(0,base,0,0,basket)
 }))
}
