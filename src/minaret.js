// One balcony. Upper stages informed by Giorgio Galeotti's 5 October 2025 photograph.
// Radii, shaft length, course count and the ornamental lattice are provisional.
import {PI,tau,sin,cos,box,at,area,cyl,tor,rod,ball,ring,lathe,wall,mat,arch} from './geometry.js'
import {gridSurface} from './decoration.js'
mat('shaftStone',0xf3d4bc,.73,0,'white_sandstone_bricks',4.7)
mat('shaftJoint',0xac9383,.94)
mat('skyInlay',0x13b6cd,.34,.03)
mat('piercedStone',0xfff3dd,.68,0,'marble_01',1.37)
function stages(y,top,r0,r1,n){
 const h=(top-y)/n
 cyl('shaftJoint',0,(y+top)/2,0,r0-.012,top-y,r1-.012,80)
 for(let i=0;i<n;i++){
  const r=r0+(r1-r0)*i/n,q=r+(r1-r0)/n
  cyl('shaftStone',0,y+(i+.5)*h,0,r,h-.004,q,80)
  for(let j=0;j<9;j++){
   const a=tau*(j+.54*(i%2))/9
   rod('shaftJoint',[r*sin(a),y+i*h,r*cos(a)],[q*sin(a),y+(i+1)*h,q*cos(a)],.003,.003,4)
  }
 }
}
function tiles(y,r,h,n){
 ring(n,r,()=>box('skyInlay',0,y,0,r*tau/n-.009,h,.019))
}
export function minaret(){
 area('minare',()=>at(-23,0,-12.6,0,()=>{
  wall('stone',0,3.75,0,3.12,7.5,3.12)
  cyl('shaftStone',0,8.55,0,1.86,2.1,1.07,12)
  stages(9.6,22.31,1.083,1.006,29)
  for(const [y,r] of [[9.67,1.091],[21.87,1.064],[22.012,1.038],[22.285,1.04]])tor('piercedStone',0,y,0,r,.041,false,72)
  tiles(22.166,1.02,.182,48)
  lathe('shaftStone',0,22.302,0,[[.971,-.059],[1.087,0],[1.106,.089],[1.147,.179],[1.276,.237],[1.289,.314],[1.242,.361],[1.362,.404],[1.446,.551],[1.489,.603],[1.483,.665],[1.608,.811],[1.697,.845],[1.709,.926],[1.757,.965],[1.786,1.046],[1.777,1.107],[.873,1.107]],96)
  for(const [y,r] of [[22.412,1.11],[22.564,1.27],[22.925,1.489],[23.192,1.69],[23.376,1.761]])tor('piercedStone',0,y,0,r,.037,false,96)
  cyl('piercedStone',0,23.443,0,1.797,.071,1.79,96)
  stages(23.46,28.007,.932,.891,11)
  at(0,0,0,PI*1.207,()=>{
   box('wood',0,24.278,.921,.621,1.652,.071)
   for(let j=-3;j<=3;j++)box('kiraz',j*.084,24.278,.962,.079,1.634,.015)
   for(const x of [-.353,.353])box('cut',x,24.306,.872,.091,1.726,.14)
   box('cut',0,25.169,.881,.794,.153,.138)
   ball('brass',.232,24.221,.984,.036)
  })
  for(const [y,h] of [[23.506,.111],[24.127,.106]])cyl('piercedStone',0,y,0,1.76,h,1.76,96)
  cyl('skyInlay',0,23.82,0,1.665,.583,1.665,96)
  ring(32,1.687,()=>{
   box('piercedStone',0,23.817,0,.026,.598,.056)
   for(const sign of [-1,1]){
    rod('piercedStone',[0,23.825,.018],[sign*.167,24.075,.018],.026,.026,6)
    rod('piercedStone',[0,23.825,.018],[sign*.167,23.573,.018],.026,.026,6)
    rod('piercedStone',[sign*.167,23.825,.015],[sign*.033,23.69,.015],.021,.021,6)
    rod('piercedStone',[sign*.167,23.825,.015],[sign*.033,23.96,.015],.021,.021,6)
   }
   box('porcelain',.16,23.825,.041,.097,.097,.033,PI/4)
  })
  tiles(27.913,.896,.183,40)
  cyl('shaftStone',0,28.379,0,.898,.767,.906,80)
  ring(22,.907,()=>{
   box('skyInlay',0,28.325,0,.172,.407,.025)
   gridSurface('skyInlay',12,2,(u,v)=>[(u-.5)*.172,28.527+.146*v*Math.sqrt(1-Math.abs(u*2-1)**1.4),.013])
   for(let i=0;i<2;i++)box('piercedStone',0,28.261+.133*i,.014,.173,.006,.005)
  })
  for(const [y,r] of [[28.77,.925],[28.892,1.006],[29.014,1.064]])tor('piercedStone',0,y,0,r,.062,false,72)
  cyl('piercedStone',0,28.917,0,.931,.336,1.106,72)
  cyl('zinc',0,29.096,0,1.14,.057,1.14,72)
  cyl('lead',0,31.93,0,1.103,5.696,.077,64)
  ring(16,0,()=>rod('zinc',[0,29.088,1.103],[0,34.786,.078],.021,.008))
  for(let j=1;j<4;j++)tor('zinc',0,29.09+1.425*j,0,1.107-.2565*j,.009,false,64)
  lathe('gilding',0,34.718,0,[[.134,0],[.079,.102],[.029,.192],[.022,1.212],[0,1.292]],32)
  for(let i=0;i<4;i++){
   const r=.127-.014*i
   ball('gilding',0,34.971+i*.236,0,r,.154-i*.009,r,24)
  }
  tor('gilding',0,35.996,0,.117,.024,true)
  rod('zinc',[-.142,34.695,0],[-.142,35.962,0],.011)
 }))
}
