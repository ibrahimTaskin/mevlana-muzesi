import * as T from 'three'
import {PI,tau,cos,sin,at,area,box,wall,mat,add,block,cyl,tor,ball,rod,lathe,light} from './geometry.js'
import {gridSurface,cord} from './decoration.js'
import {ledges,bases,platformY,backWall} from './horasan-plan.js'
import {nisan} from './nisan.js'
for(let i=0;i<3;i++){
 for(const side of ['kuma','uc'])mat('ho'+side+i,0xffffff,.83,.11,'@ho-'+side+i)
}
mat('hoPamuk',0xffffff,.89,0,'@ho-pamuk')
mat('hoSikke',0xffffff,.96,0,'@ho-kece')
mat('hoYun',0x777459,.95)
mat('hoKenar',0xcca98e,.49,0,'marble_01',1.82)
mat('hoDuvar',0xffffff,.85,0,'@ho-tasduvar',1.73)
mat('hoLale',0xffffff,.72,0,'@ho-lale')
mat('hoLamba',0xbfa571,.41,.71)
mat('hoKandil',0xcce8e1,.13,.16,'',1,.099,.29)
mat('hoIsik',0xffeccc,.21,.06,'',1,1.77,.83)
mat('hoCam',0xe1efea,.43,.03,'',1,0,.047)
mat('hoAltin',0xc69858,.32,.62)
mat('hoBaza',0x48372a,.71,0,'dark_wood',1.45)
mat('hoGecme',0x98714d,.72,0,'dark_wood',1.27)
for(let i=0;i<8;i++)mat('hoAd'+i,0xffffff,.58,.11,'@ho-ad'+i)
for(let i=0;i<6;i++)mat('hoPano'+i,0xffffff,.54,.22,'@ho-pano'+i)
// Asymmetric folded bands. Each wrap rides above the previous turn.
function destar(variation){
 lathe('hoSikke',0,0,0,[[.125,0],[.132,.067],[.116,.342],[.111,.381],[.092,.412],[.058,.426],[.001,.428]],40)
 for(let i=0;i<6;i++){
  const r=.157+.043*sin((i+.3)*PI/6)
  const slope=(i%2?-.061:.062)*(.84+.18*sin(variation+i))
  gridSurface('hoPamuk',72,22,(t,u)=>{
   const a=tau*t-.37*variation
   const b=tau*u
   const fold=.0041*sin(3*b+2*sin(a*3+i))+.0018*sin(7*b+a*6)
   const radius=r+(.047+fold)*cos(b)+.007*cos(4*a+i)+.003*sin(7*a-i)
   const h=.02+i*.032+slope*sin(a+.26*i)+.011*sin(3*a-i)+(.055+fold)*sin(b)
   return [radius*cos(a),h,radius*sin(a)*.983,t*4,u]
  })
 }
 for(const s of [-1,1]){
  const path=new T.CatmullRomCurve3([[.203,.076,.08],[.187,.123,s*.144],[.09,.17,s*.207],[-.057,.185,s*.217],[-.198,.122,s*.093],[-.21,.081,-.032]].map(a=>new T.Vector3(...a)))
  const g=new T.TubeGeometry(path,36,.039,18)
  const p=g.attributes.position
  for(let j=0;j<p.count;j++)p.setY(j,p.getY(j)+.005*sin((j%19)*tau/18*4+.28*Math.floor(j/19)))
  g.computeVertexNormals();add(g,'hoPamuk')
 }
}
function covered(b,id,n){
 at(b.x,platformY+.002,b.z,0,()=>{
  box('hoBaza',0,.049,0,b.width-.078,.098,b.depth-.074)
  const l=b.width*.499,w=b.depth*.485
  const height=u=>.655-.106*u+.008*sin(15*u+n)
  const top=(u,v)=>height(u)-.239*(1-Math.sqrt(1-.975*v*v))+.003*cos(18*v+u*2)
  const edge=u=>.5*(top(u,1)+top(u,-1))
  const spread=(u,v)=>w+.001*sin(21*u)+(.032*(1-v)+.004)*(.52*sin(13*PI*u+n)+.23*sin(35*PI*u+n)+.24*sin(77*u+.72*v))
  const fabric='hokuma'+id,cap='houc'+id
  gridSurface(fabric,62,20,(u,t)=>{
   const v=2*t-1
   return [l*(2*u-1),top(u,v),v*spread(u,1),u,.8+.19*t]
  })
  for(const s of [-1,1]){
   gridSurface(fabric,86,16,(u,t)=>{
    const hem=.014+.006*sin(25*u+n)+.004*cos(52*u+t)
    return [l*(2*u-1),hem+(edge(u)-hem)*t,s*spread(u,t),s===1?u:1-u,t]
   })
   gridSurface(cap,34,13,(u,t)=>{
    const end=s===1?1:0,v=2*u-1
    const q=.019*(1-t)*sin(u*24+n)*(1-v*v)
    const y=.016+(top(end,v)-.016)*t
    return [s*(l+q),y,v*spread(end,Math.min(1,y/edge(end))),u,t]
   })
   cord('hoAltin',Array.from({length:33},(_,k)=>[l*(k/16-1),edge(k/32),s*spread(k/32,1)]),.0036,48)
  }
  const hx=-.682+.014*b.row
  at(hx,height((hx+l)/(2*l))-.007,0,.035*n,()=>destar(n))
  // The taylasan drops from the wrap and follows the barrel, including a doubled edge.
  gridSurface('hoPamuk',68,11,(u,t)=>{
   const v=t-.5,x=hx+.164+u*1.335
   const z=.013+.018*sin(5*u+n)+v*(.137-.033*u)
   const y=top((x+l)/(2*l),z/w)+.013+.134*Math.exp(-u*26)+.007*cos(11*t+u*4)
   return [x+.012*cos(t*PI)*u,y,z]
  })
 })
}
function panel(x,y,z,w,h,id){
 box('hoGecme',x,y,z,w+.077,h+.077,.046)
 box('hoAltin',x,y,z+.026,w+.034,h+.034,.012)
 box('hoPano'+id,x,y,z+.035,w,h,.011)
}
function separators(){
 const {x,z,width:w,depth:d,height:h,screen}=backWall
 wall('hoDuvar',x,platformY+h/2,z,w,h,d)
 wall('hoKenar',x,platformY/2,z,w,platformY,d)
 const front=z+d/2
 // Returns to the mosque boundary and the small reveals on the two ends.
 for(const [X,b] of [[-17.165,1.69],[-7.33,1.857]])wall('hoDuvar',X,1.10,z-b/2,.18,2.2,b)
 for(const X of [-17.208,-7.306])wall('hoDuvar',X,.651,z+.817,.094,.102,1.418)
 
 const top=platformY+h
 for(let k=0;k<11;k++)box('hoLale',x+(k-5)*w/11,top-.114,front+.012,w/11,.211,.025)
 box('hoGecme',x,top-.25,front+.033,w,.061,.069)
 for(let i=0;i<83;i++){
  const X=x+(i-41)*w/83
  box('hoDuvar',X,top-.009,front+.012,.078,.078,.023,PI/4)
  box('hoAltin',X,top-.009,front+.027,.035,.035,.013,PI/4)
 }
 box('hoCam',x,top+screen/2,z+.036,w,screen,.008)
 for(let j=0;j<6;j++){
  const W=w/6,xx=x+W*(j-2.5)
  for(const s of [-1,1]){
   box('hoGecme',xx+s*(W/2-.018),top+screen/2,z-.02,.036,screen,.052)
   box('hoGecme',xx,top+screen/2+s*(screen/2-.024),z-.02,W,.048,.052)
   for(let k=-5;k<=5;k++){
    // Clip slats against all four edges of each rectangular frame.
    const intercept=k*.236,left=Math.max(-W/2+.028,-.495-intercept),right=Math.min(W/2-.028,.495-intercept)
    if(right>left)rod('hoGecme',[xx+left,top+.525+s*(left+intercept),z-.03],[xx+right,top+.525+s*(right+intercept),z-.03],.011,.011,5)
   }
  }
 }
 panel(-16.73,1.638,front+.039,.783,.378,2)
 panel(-15.41,1.615,front+.039,1.025,.423,0)
 panel(-11.11,1.627,front+.039,.846,.444,3)
 panel(-9.864,1.605,front+.039,.463,.531,2)
 panel(-8.481,1.64,front+.039,1.148,.459,0)
}
function hangingLamp(x,y,z,i){
 const radius=[.127,.173,.129,.159,.164][i%5],metal='hoLamba'
 at(x,y,z,0,()=>{
  const glass=i%3!==1
  lathe(glass?'hoKandil':metal,0,0,0,[[0,0],[.051,.009],[radius*.83,.046],[radius,.136],[radius*.966,.211],[radius*.856,.239]],28)
  if(glass)ball('hoIsik',0,.119,0,.048,.061,.048)
  else for(let k=0;k<12;k++){
   const a=k*tau/12
   ball('hoGumus',radius*sin(a),.143,radius*cos(a),.012,.031,.012)
  }
  for(const [h,r] of [[.014,.054],[.212,radius*.965],[.234,radius*.876]])tor(metal,0,h,0,r,.007)
  ball('hoKakma',0,-.013,0,.026,.047,.026)
  const drop=4.768-y
  rod(metal,[0,.63,0],[0,drop,0],.005)
  tor(metal,0,.622,0,.031,.006,true,14)
  for(let k=0;k<3;k++){
   const a=tau*k/3
   rod(metal,[radius*.95*sin(a),.208,radius*.95*cos(a)],[0,.615,0],.004,.004,5)
  }
  for(let k=0;k<Math.floor((drop-.71)/.051);k++){
   const r=k%2?.014:.022
   tor(metal,0,.666+k*.051,0,r,.0032,true,9)
  }
 })
}
export function horasan(){
 area('horasan',()=>{
  for(const p of ledges){
   wall('hoKenar',p.x,.3,p.z,p.width,p.height,p.depth)
   box('hoYun',p.x,.601,p.z,p.width-.167,.002,p.depth-.131)
   box('hoKenar',p.x,.541,p.z+p.depth/2-.022,p.width,.046,.042)
   box('hoGecme',p.x,.115,p.z+p.depth/2+.005,p.width,.059,.029)
  }
  for(const [j,b] of bases.entries())covered(b,[0,1,2][Math.floor(j/2)],j)
  separators()
  wall('hoDuvar',-12.125,2.633,-10.106,.721,5.266,1.527)
  box('hoDuvar',-12.125,5.751,-10.106,.721,.977,1.527)
  box('hoKenar',-12.125,.146,-10.106,.752,.292,1.587)
  for(const h of [.322,4.809,5.115])box('hoDamla',-12.125,h,-10.106,.772,.066,1.608)
  for(const [x,y,z,p] of [[-14.88,3.294,-8.438,46],[-9.593,3.49,-8.427,35]])light(x,y,z,p,0xffedd7,.871)
 })
 area('askikandil',()=>{
  rod('hoLamba',[-17.19,4.769,-9.701],[-7.28,4.769,-9.701],.021)
  for(const x of [-17.021,-12.855,-7.42])rod('hoLamba',[x,4.769,-9.701],[x,8.72,-9.701],.007)
  for(const [i,x] of [-16.791,-15.641,-14.625,-13.412,-11.093,-10.205,-9.277,-8.25,-7.583].entries())hangingLamp(x,2.69+.477*sin(i*1.87+.24),-9.701,i)
 })
 nisan()
}
