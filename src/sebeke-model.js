// Study after Erdoğan Erol's measured drawing and general photograph.
import * as T from 'three'
import {PI,area,at,mat,box,ball,rod,add} from './geometry.js'
import {cord,gridSurface} from './decoration.js'
export const crownCounts=[1,2,5,7,9,10,10,9,7,5,2],span=[.5,.46,.46,.46,.445,.445]
export const layout={door:-.94,face:-3.584,pivot:-.44,corner:1.05,return:-4.194}
const rim='sbRim',wire='sbWire',stud='sbStud',edge='sbEdge',bud='sbBud',gilt='sbBrass',stem='sbStem',dark='sbBlack',cap='sbCap',capStone='sbStone'
for(const [id,tone,r,m] of [
 [rim,0xa2b1c0,.395,.82],[wire,0xa5b2c2,.331,.91],[stud,0xe4e3de,.225,.93],
 [edge,0xe6e5db,.316,.91],[bud,0xdad4bb,.248,.89],[gilt,0x997034,.363,.8],
 [stem,0xa8b1be,.323,.86],[dark,0x584e3f,.51,.6],[cap,0x98a4b4,.389,.86],
 [capStone,0xf4e6cd,.55,.07],['sbRolled',0xb28c52,.32,.84],['sbMould',0xe3d6b3,.46,.18],['sbPin',0xd3ae5f,.32,.85],
 ['sbHinge',0xb39157,.339,.83],['sbFace',0x89929c,.33,.86],['sbCell',0xb7bcc6,.28,.81],
 ['sbReturn',0x58534a,.47,.52]
]){
 if(id===capStone)mat(id,0xf5faff,r,m,'marble_01',.947)
 else if([rim,stem,cap,'sbFace','sbCell',gilt,'sbHinge'].includes(id))mat(id,tone,r,m,'@sbSilver',.413)
 else mat(id,tone,r,m)
}
function halfBar(s,x0,x1,offset){
 // A half round, 10 mm diameter before cutting. Flat sides share z=0.
 for(const back of [false,true])gridSurface(wire,back?1:6,1,(u,v)=>{
  const t=x0+(x1-x0)*v,a=(back?1-u:u)*PI,k=.005*Math.cos(a)/Math.SQRT2
  return [t-s*k,s*(t+offset)+k,back?0:s*.005*Math.sin(a)]
 })
}
function lattice(w,h){
 const a=(w-.1)/2,b=(h-.1)/2,pitch=.061
 for(const s of [1,-1])for(let j=-12;j<=12;j++){
  const d=j*pitch,x=Math.max(-a,-b-d),end=Math.min(a,b-d)
  if(end-x>.006)halfBar(s,x-.004,end+.004,d)
 }
 for(let j=-12;j<=12;j++)for(let k=-12;k<=12;k++){
  const x=-.5*(j+k)*pitch,y=.5*(j-k)*pitch
  if(Math.abs(x)>a-.005||Math.abs(y)>b-.005)continue
  ball(stud,x,y,-.005,.0048,.0048,.0027,5)
 }
}
function frame(w,h){
 const a=w/2,b=h/2
 for(const s of [-1,1]){
  box(rim,s*(a-.025),0,0,.05,h,.03)
  box(rim,0,s*(b-.025),0,w-.1,.05,.03)
  for(const d of [.005,.043]){
   rod(edge,[s*(a-d),d-b,-.015],[s*(a-d),b-d,-.015],.0023,.0023,7)
   rod(edge,[d-a,s*(b-d),-.015],[a-d,s*(b-d),-.015],.0023,.0023,7)
  }
  for(const [x,y,n,flip] of [[s*(a-.025),0,8,false],[0,s*(b-.025),4,true]]){
   at(x,y,-.015,0,()=>{
    const axis=t=>flip?[t,0]:[0,t]
    const step=(flip?w-.078:h-.078)/n
    for(let i=0;i<n;i++){
     const t=(i+.5-n/2)*step
     for(const k of [-1,1])gridSurface(bud,5,4,(u,v)=>{
      const [x,y]=axis(t+(v-.5)*step*.92),d=k*Math.sin(v*PI)*(.006+.008*u)
      return [x+(flip?0:d),y+(flip?d:0),-.0015-.0018*Math.sin(u*PI)]
     })
     const [x,y]=axis(t)
     ball(dark,x,y,0,flip?.017:.007,flip?.007:.017,.0027,7)
     ball(edge,x,y,-.0023,.004,.004,.0027,6)
    }
   })
  }
 }
}
function panel(i,x,z,a=0){
 const h=i<4?.78:.725,w=span[i]
 area('sbPanel'+i,()=>at(x,1.54-h/2,z,a,()=>{
  frame(w,h)
  lattice(w,h)
 }))
}
function plate(x,y,z,hinge=false,angle=0){
 at(x,y,z,angle,()=>{
  box(gilt,0,0,0,.094,.047,.006)
  for(const s of [-1,1])box(gilt,s*.024,0,.023,.044,.044,.04)
  for(const side of [-1,1]){
   rod('sbRolled',[.047*side,-.0235,0],[.047*side,.0235,0],.0035,.0035,6)
   for(const j of [-1,1])for(const k of [1,2])ball('sbPin',side*.0165*k,j*.011,-.004,.0058,.0058,.004,6)
  }
  if(hinge)rod('sbHinge',[0,-.039,-.006],[0,.039,-.006],.008,.008,12)
 })
}
function outline(m,points,depth,bevel=.002){
 const path=new T.Shape()
 for(const [i,q] of points.entries())if(i===0)path.moveTo(...q);else path.lineTo(...q)
 path.closePath()
 add(new T.ExtrudeGeometry(path,{depth:depth-2*bevel,bevelEnabled:true,bevelThickness:bevel,bevelSize:bevel,bevelSegments:2}),m,0,0,-depth/2+bevel)
}
function palmette(stone=false,scale=1){
 const trace=[[.048,0],[.045,.041],[.038,.055],[.038,.096],[.03,.119],[.043,.143],[.045,.157],[.038,.171],[.02,.179],[.03,.198],[.03,.217],[.026,.221],[.012,.232],[.007,.241],[.016,.249],[.016,.26],[0,.277]]
 const points=trace.slice(0,-1).map(([x,y])=>[x*scale,y*scale])
 const line=[...points,[0,.277*scale],...points.toReversed().map(([x,y])=>[-x,y])]
 outline(stone?capStone:cap,line,.052*scale,.003*scale)
 const material=stone?'sbMould':edge
 for(const s of [-1,1]){
  const path=trace.map(([x,y])=>[s*x*.935*scale,y*scale,-.026*scale])
  cord(material,path,.0038*scale,48)
  const line=(coords,r)=>{
   cord(material,coords.map(([x,y])=>[s*x*.001*scale,y*.001*scale,-.026*scale]),r*.001*scale,coords.length*3)
  }
  line([[0,0],[14,8],[29,9],[39,23],[41,42],[33,54],[26,52],[25,45],[30,41]],2.1)
  line([[0,14],[11,19],[26,18],[32,24],[32,33],[20,37],[10,41],[0,57]],2.15)
  line([[0,56],[18,47],[22,57],[31,63],[34,85],[26,95],[17,96],[14,90],[21,85]],1.95)
  line([[0,63],[8,68],[16,66],[21,71],[10,77],[0,101]],1.75)
  line([[0,104],[13,95],[22,104],[28,103],[19,117],[0,131]],2.2)
  line([[0,130],[14,137],[24,127],[34,135],[38,153],[28,167],[19,161],[22,155],[29,155]],2.15)
  line([[0,139],[12,146],[15,154],[11,162],[0,171]],1.8)
  line([[0,176],[11,182],[16,195],[21,203],[18,213],[7,211],[10,203]],1.84)
  line([[0,211],[6,218],[12,221],[0,233]],1.9)
  line([[0,242],[8,250],[10,258],[0,270]],1.63)
 }
 for(const [h,r] of [[14,3.1],[59,3],[105,3],[131,4],[173,3.1],[198,3],[255,2.5]]){
  const d=.001*scale*r
  ball(material,0,h*.001*scale,-.026*scale,d,d*1.23,d,6)
 }
}
function post(i,x,z,stone=false){
 area('sbUpright'+i,()=>at(x,1.54,z,0,()=>{
  box(stone?capStone:stem,0,-.396,0,.11,.825,.11)
  for(const y of [-.774,-.013,.007])box(stone?capStone:edge,0,y,0,.11,.012,.11)
  at(0,.013,0,0,()=>palmette(stone))
  for(const k of [-1,1])for(const y of [-.238,-.52]){
   const m=stone?'sbMould':bud
   cord(m,[[0,y-.104,-.056],[.029*k,y-.03,-.056],[.027*k,y+.028,-.056],[0,y+.104,-.056]],.003,18)
  }
 }))
}

function crown(){
 area('sbCrown',()=>at(layout.door,1.543,layout.face,0,()=>{
  // The outline is an interpolation from the elevation. The two rows of ten
  // define the upper inscription. Lettering is reserved until verified.
  const half=[[.442,0],[.439,.032],[.422,.064],[.403,.087],[.374,.096],[.368,.128],[.339,.154],[.305,.159],[.292,.193],[.252,.217],[.222,.22],[.207,.256],[.161,.282],[.14,.285],[.123,.311],[.078,.334],[.054,.339],[.032,.363]]
  const profile=[...half,[0,.388],...half.toReversed().map(([x,y])=>[-x,y])]
  outline('sbFace',profile,.03,.003)
  for(const s of [-1,1]){
   cord(edge,profile.map(([x,y])=>[x,y,s*.015]),.003,108)
   for(let j=0;j<11;j++){
    const k=10-j,x=(k-5)*.073
    for(let i=0;i<crownCounts[j];i++){
     if(s===-1){
      box('sbCell',x,.024+i*.025,s*.015,.07,.024,.001)
      box(edge,x,.0365+i*.025,s*.0155,.071,.001,.0015)
     }
    }
    const max=.012+crownCounts[j]*.025
    rod(edge,[x+.036,0,.015*s],[x+.036,max,.015*s],.0016,.0016,6)
   }
   if(s===1)for(let i=0;i<5;i++){
    const x=(i-2)*.135
    for(const q of [-1,1])cord(bud,[[x,.023,s*.015],[x+q*.037,.049,s*.015],[x+q*.023,.072,s*.015],[x,.103,s*.015]],.0026,12)
   }
  }
  box('sbBrass',-.031,.287,-.016,.17,.035,.002)
  at(0,.386,0,0,()=>palmette(false,.33))
 }))
}
export function screenStudy(){
 const z=layout.face
 panel(0,layout.corner,z-.305,-PI/2)
 for(let i=0;i<3;i++)panel(1+i,.765-.46*i,z)
 panel(4,-.7175,z);panel(5,-1.1625,z)
 post(0,layout.corner,layout.return)
 post(1,layout.corner,z)
 post(2,layout.pivot,z)
 post(3,-1.44,z,true)
 area('sbLinks',()=>{
  for(const y of [.87,1.43]){
   plate(.995,y,z-.058)
   plate(-.385,y,z-.058)
   plate(layout.corner+.058,y,z-.055,false,-PI/2)
   plate(layout.corner+.058,y,layout.return+.055,false,-PI/2)
  }
  for(const y of [.908,1.173,1.424])plate(-.495,y,z-.058,true)
 })
 crown()
}
