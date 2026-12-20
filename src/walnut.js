import {deck,walnutSite} from './dogu-layout.js'
import {area,at,box,ball,cyl,PI,cos,sin,rod,light,add} from './geometry.js'
import {gridSurface,cord} from './decoration.js'
// Inventory 323. The sloping surround, cloth and raised head are separate pieces.
export function walnut(){
 at(walnutSite.x,deck,walnutSite.z,0,()=>{
  area('ahsap323',()=>{
   box('walnut',0,.729,0,2.91,1.458,1.28)
   for(const s of [-1,1]){
    const top=s===-1?2.65:2.13
    gridSurface('inlaidWood',28,6,(u,t)=>{
     const b=2*u-1,peak=top-.656+.656*Math.sqrt(Math.max(0,1-((Math.abs(b)+.2)/1.2)**2))/.9860133
     return [s*1.455,1.416+t*(peak-1.416),b*.64,u,t]
    })
    box('walnut',s*1.391,1.623,0,.125,s<0?.749:.004,1.245)
   }
   gridSurface('walnut',6,42,(u,t)=>[-1.455+2.91*u,1.46+.669*sin(PI*t),.64*cos(PI*t),u,t])
   gridSurface('walnut',2,42,(u,t)=>[-1.455+.124*u,1.982+.668*sin(PI*t),.64*cos(PI*t)])
   gridSurface('inlaidWood',36,6,(u,t)=>{
    const b=u*2-1
    return [-1.331,1.48+t*(.502+.668*Math.sqrt(Math.max(0,1-b*b))),b*.64]
   })
  })
  area('oyma323',()=>{
   for(let j=0;j<23;j++){
    const x=-1.293+j*.119
    for(let i=0;i<13;i++){
     const t=i*PI/13
     for(const s of [-1,1]){
      const u=t+PI/13
      rod('darkCedar',[x-.059*s,1.459+.677*sin(t),.65*cos(t)],[x+.059*s,1.459+.677*sin(u),.65*cos(u)],.014,.014,5)
     }
    }
   }
   for(const s of [-1,1]){
    const top=s<0?2.65:2.13
    for(let j=0;j<3;j++)cord('darkCedar',Array.from({length:42},(_,k)=>{
     const a=k*PI/41
     return [s*1.465,top-.656+(.656-.036*j)*sin(a),(.64-.034*j)*cos(a)]
    }),.018,43)
    box('inlaidWood',0,.961,s*.648,2.77,.921,.026)
    box('inlaidWood',s*1.461,.959,0,.019,.907,1.192)
    for(const x of [-1.374,-1.184,1.184,1.374])box('walnut',x,.952,s*.684,.039,.884,.048)
    for(const y of [.435,.565,.669,1.241,1.336,1.45]){
     box('darkCedar',0,y,s*.666,2.905,.043,.069)
     box('darkCedar',s*1.473,y,0,.048,.047,1.308)
    }
    gridSurface('inlaidWood',3,3,(u,v)=>[(u-.5)*(3.47-.56*v),v*.414,s*(.89-.25*v)])
    gridSurface('inlaidWood',3,3,(u,v)=>[s*(1.735-.28*v),v*.414,(u-.5)*(1.78-.5*v)])
   }
   box('inlaidWood',-1.46,1.734,0,.018,.512,1.235)
   ball('turbanGreen',-1.366,2.666,0,.272,.204,.319,18)
   cyl('felt',-1.366,2.83,0,.158,.421,.113,16)
   for(let j=0;j<8;j++)cord(j%3?'cloth':'turbanGreen',Array.from({length:29},(_,k)=>{
    const a=k*2*PI/29
    return [-1.367+.265*cos(a),2.568+.026*j+.094*cos(a+.11*j),.311*sin(a)]
   }),.028,34,true)
   box('cloth',-1.154,2.201,-.236,.091,.956,.044,-.073)
   light(.28,2.724,-1.544,88,0xffe3b2,.828)
  })
 })
}
