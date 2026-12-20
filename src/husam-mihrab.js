import {PI,sin,cos,at,mat,box,cyl,tor,lathe,block,light,rod} from './geometry.js'
import {gridSurface} from './decoration.js'

const grey='hoHusamGri',trim='hoHusamSilme',white='hoHusamAk'
mat(grey,0x777979,.48,0,'gokMermer',1.85)
mat(trim,0xa7a69e,.36,0,'gokMermer',1.33)
mat(white,0xfffcf2,.42,0,'kaseMermer',1.61)
mat('hoHusamNis',0xf5f3ed,.48,0,'kaseMermer',1.17)
mat('hoHusamCicek',0xfff9f0,.76,0,'@ho-husam-bahce')
mat('hoHusamYazi',0xffffff,.51,.08,'@ho-husam-yazi')
mat('hoHusamOyma',0xe8e5da,.45,0,'kaseMermer',.64)
mat('hoHusamKoyu',0x474748,.52,0,'gokMermer',1.36)
mat('hoHusamLamba',0xffedc1,.4,0,'',1,1.18)

// Interpret the narrow scalloped marble recess independently of the painted
// mihrab on the next pier. Local +Z faces the visitor.
const front=1.014,half=.30
function shaft(x){
 const profile=[[.068,0],[.068,.052],[.061,.064],[.06,.081],[.048,.094],[.044,.135],[.054,.147],[.04,.178]]
 for(const top of [true,false]){
  lathe(trim,x,top?2.96:.025,front,top?profile.map(([r,h])=>[r,-h]).reverse():profile,24)
  tor(white,x,top?2.837:.148,front,.048,.0055)
 }
 cyl(trim,x,1.49,front,.039,2.604,.039,24)
 for(let i=0;i<12;i++){
  const t=PI*i/6
  cyl(white,x+.04*sin(t),1.49,front+.04*cos(t),.0097,2.602,.0097,8)
 }
}
function flutes(){
 // 13 narrow grooves follow a shallow, continuous concavity.
 gridSurface('hoHusamNis',156,2,(u,t)=>{
  const a=PI*(u-.5)
  const depth=.181-.008*Math.cos(26*PI*u)
  return [half*sin(a),.038+1.492*t,front-depth*cos(a)]
 })
 for(const y of [.048,1.526]){
  gridSurface(white,48,1,(u,v)=>[half*sin(PI*(u-.5)),y,front-.19*sin(PI*u)*v])
 }
}
function carving(){
 const y=2.442
 box(white,0,y,.817,.623,.97,.201)
 // The pointed central relief is set inside a stepped marble surround.
 for(const s of [-1,1]){
  const outline=[[0,.246],[.115,.246],[.115,.201],[.211,.201],[.211,.165],[.295,.165],[.295,.116],[.372,.116],[.372,.07],[.438,.07],[.438,.032],[.489,.032]]
  for(let j=0;j<outline.length-1;j+=2){
   const [h,w]=outline[j],H=outline[j+1][0]
   for(const k of [-1,1]){
    box(white,k*(.312+w)/2,y+s*(h+H)/2,.956,.312-w,H-h,.088)
    box(trim,k*(w+.007),y+s*(h+H)/2,1.002,.014,H-h,.018)
   }
  }
 }
 for(let j=0;j<2;j++){
  const mid=y+(j?.166:-.166)
  for(const s of [-1,1]){
   gridSurface('hoHusamOyma',8,10,(u,t)=>{
    const a=t*PI/2,r=.134*sin(a)
    return [s*u*r,mid+(j?1:-1)*.276*cos(a)+(j?-1:1)*.19*sin(a),.92+.125*(1-u*u)*sin(a)]
   })
  }
 }
 for(let j=0;j<16;j++){
  const t=2*PI*j/16
  rod(white,[0,y,1.068],[.065*sin(t),y+.069*cos(t),1.042],.008,.013,7)
 }
 box(white,0,1.735,.911,.608,.396,.183)
 box('hoHusamYazi',0,1.733,1.006,.547,.144,.014)
 for(const Y of [1.608,1.855,1.947])box(trim,0,Y,1.003,.603,.018,.025)
}
export function marbleMihrab(floor){
 at(-12.75,floor,-4,PI,()=>{
  block(0,.882,1.43,.45)
  box(grey,0,1.711,.745,1.426,3.422,.124)
  box(grey,0,3.172,.916,1.428,.504,.242)
  for(const s of [-1,1]){
   box(grey,s*.506,1.463,.85,.412,2.926,.335)
   for(const [dx,w,z,m] of [[.403,.049,1.025,trim],[.441,.024,1.04,'hoHusamKoyu'],[.472,.038,1.055,trim],[.531,.086,1.061,grey],[.59,.031,1.07,trim],[.663,.115,1.057,grey]]){
    box(m,s*dx,1.682,(.99+z)/2,w,3.364,z-.99)
   }
   shaft(s*.345)
   // Vertical mural on the pier beside the metal grille.
   at(s*.707,0,-.005,s*PI/2,()=>{
    box('hoHusamCicek',0,1.984,.004,1.266,2.368,.009)
    box(grey,0,.374,.001,1.424,.748,.024)
    box(trim,0,.74,.02,1.438,.076,.068)
   })
  }
  for(const [h,w,d,b,m] of [[3.371,1.442,1.083,.10,grey],[3.301,1.268,1.078,.044,trim],[3.251,1.096,1.061,.047,grey],[2.998,.866,1.073,.047,trim],[2.955,.774,1.084,.041,white]]){
   box(m,0,h,(d+.917)/2,w,b,d-.917)
  }
  for(const s of [-1,1]){
   const x=s*.185
   const points=[[-.16,0],[-.11,.051],[.11,.051],[.16,0],[.11,-.051],[-.11,-.051]]
   points.forEach(([u,v],i)=>{
    const [U,V]=points[(i+1)%points.length]
    rod(trim,[x+u,3.127+v,1.043],[x+U,3.127+V,1.043],.006)
   })
  }
  flutes()
  carving()
  box(trim,0,.016,.958,1.45,.032,.444)
  box('hoHusamLamba',0,.033,1.128,.776,.006,.016)
  light(0,.533,1.28,14,0xfff0d4,.594)
 })
}
