import * as T from 'three'
import {PI,tau,cos,sin,at,area,box,wall,light,block,cyl,tor,ball,rod,lathe,arch,survey,mat,add} from './geometry.js'
import {paintedPlaster,openShutters} from './bati-pencere.js'
import {outerWindows} from './kibab-pencere.js'
import {gridSurface} from './decoration.js'
import {slab,westRows,surface,plinth,threshold,gateX,hasanX,niyazX} from './kibab-layout.js'

mat('kiBaza',0x543a29,.65,0,'dark_wood',1.28)
mat('kiZemin',0xe6dac3,.41,0,'marble_01',1.74)
mat('kiDirek',0xb9ada0,.35,0,'marble_01',1.67)
mat('kiKadife',0x486344,.92,0,'@ho-pamuk')
mat('kiDemir',0x54463a,.41,.78)
mat('kiRumi',0xffffff,.53,.24,'@kw-rumi')
mat('kiPano',0xffffff,.61,.23,'@kw-pano')
mat('khPano',0xffffff,.71,.13,'@kh-pano')
for(const wall of ['Bati','Kible','Dogu'])mat('kh'+wall,0xfef4df,.79,0,'@kh-'+wall.toLowerCase())
mat('kiBakir',0xb39360,.36,.68)
mat('kiTig',0x633d2d,.68)
mat('kiYazi',0x2b2725,.77)
mat('kiAplik',0x99cdd2,.26,.16,'',1,1.18,.84)
for(let i=0;i<6;i++)for(const s of ['uc','kuma'])mat('ki'+s+i,0xffffff,.84,.11,'@kw-'+s+i)

export function textile({number:n,w,d,h,x,z,head,cloth,baseY=surface}){
 at(x,baseY,z,0,()=>{
  const L=w*.5-.019,W=d*.5-.019
  box('kiBaza',0,.048,0,2*L,.096,2*W)
  box('hoAltin',0,.082,0,L*2+.005,.005,W*2+.005)
  const top=(u,v)=>h*(1-.163*u)-.83*W*(1-Math.sqrt(1-.986*v*v))+.004*cos(14*v+u*2+n)
  const span=(u,t)=>W+(1-t)*(.008*sin(37*u+.7*t+n)+.005*sin(81*u+.6*t)+.002*sin(19*u+n))+.001*sin(21*u+n)
  const fabric='kikuma'+cloth,detail=n===7?2:1
  gridSurface(fabric,34*detail,14,(u,t)=>[L*(2*u-1),top(u,2*t-1),span(u,1)*(2*t-1),u,.76+.212*t])
  for(const s of [-1,1]){
   gridSurface(fabric,52*detail,9,(u,t)=>{
    const hem=.039+.009*sin(25*u+n)+.003*cos(49*u+n)
    return [L*(2*u-1),hem+(top(u,s)-hem)*t,s*span(u,t),s===1?u:1-u,t]
   })
   gridSurface('kiuc'+cloth,22,9,(u,t)=>{
    const a=s===1?1:0,v=2*u-1,q=.011*(1-t)*sin(23*u+n)*(1-v*v)
    const y=.038+(top(a,v)-.038)*t
    return [s*(L+q),y,v*span(a,Math.min(1,y/top(a,1))),u,t]
   })
  }
  if(head==='plain'||head==='veil')return
  const scarf=head==='cream'?'hoPamuk':'kiKadife',r=Math.min(W*.91,.259)
  const hx=-L+r*1.27
  at(hx,top((hx+L)/(2*L),0)-.013,0,.019*sin(n),()=>{
   lathe('hoSikke',0,0,0,[[.52,0],[.51,1],[.46,1.47],[.42,1.61],[.32,1.68],[.055,1.71],[0,1.71]].map(([a,b])=>[a*r,b*r]),26)
   for(let j=0;j<5;j++)gridSurface(scarf,32*detail,10,(u,v)=>{
    const a=tau*u+n*.17,b=tau*v
    const R=r*(.627+.153*sin((j+.3)*PI/5)+(.21+.019*sin(3*b+3*a))*cos(b)+.025*sin(4*a+j))
    const y=r*(.143+j*.132+(j%2?-.226:.21)*sin(a+j*.31)+.031*sin(3*a-j)+.211*sin(b))
    return [R*cos(a),y,R*sin(a),u*4,v]
   })
  })
  gridSurface(scarf,38*detail,9,(u,t)=>{
   const X=hx+r*.684+u*L*1.05+.011*cos(PI*t)*u
   const Z=r*((t-.5)*(.62-.17*u)+.089*sin(4*u+n))
   return [X,top((X+L)/(2*L),Z/W)+.012+r*.58*Math.exp(-24*u)+.005*cos(11*t+u*4),Z]
  })
 })
}

function platform(){
 const {x,z,w,d}=slab
 wall('kiZemin',x,threshold+plinth/2,z,w,plinth,d)
 const left=x-w/2,right=x+w/2,north=z-d/2,south=z+d/2
 const a=-21,b=-5.065,front=-3.86
 for(const [l,r,f,g] of [[a,left,north,south],[right,b,north,south],[a,b,south,4.81],[a,gateX-.441,front,north],[gateX+.441,b,front,north]]){
  wall('kiZemin',(l+r)/2,threshold+plinth/2,(f+g)/2,r-l,plinth,g-f)
  if(f===front)for(const [Y,D,H] of [[.14,.13,.096],[.56,.063,.027],[.667,.111,.078]])
   box('kiDirek',(l+r)/2,Y,front,r-l,H,D)
 }
 for(let i=0;i<2;i++){
  const h=plinth*(i+1)/3
  box('kiDirek',gateX,threshold+h/2,front+.175+i*.35,.882,h,.35)
  box('hoDamla',gateX,threshold+h-.022,front+.149+i*.35,.876,.044,.36)
 }
 block(gateX,front+.35,.882,.7)
}

function barrier(){
 const z=-3.82,top=surface+.70
 for(const list of [[-20.45,-19.31,gateX-.49],[gateX+.49,-15.36,-13.54],[-11.949,-10.236,-8.534,-6.791,-5.176]]){
  for(const [i,x] of list.entries()){
   box('kiDirek',x,surface+.313,z,.143,.626,.166)
   box('kiDirek',x,top-.068,z,.169,.046,.195)
   cyl('kiDirek',x,top-.022,z,.117,.068,.081,4,PI/4)
   ball('kiDirek',x,top+.019,z,.054,.046,.054,8)
   if(!i)continue
   const a=list[i-1],width=x-a,n=Math.round(width/.076)
   for(const y of [.023,.31,.564])box('kiDemir',(x+a)/2,surface+y,z,width,.024,.038)
   for(let k=1;k<n;k++){
    const X=a+width*k/n
    cyl('kiDemir',X,surface+.323,z,.009,.633,.009,8)
    for(const y of [.049,.309,.564,.602])cyl('kiBakir',X,surface+y,z,.016,.024,.015,7)
    cyl('kiDemir',X,top-.069,z,.013,.042,.022,6)
    cyl('kiDemir',X,top-.024,z,.022,.048,.001,6)
   }
  }
 }
}

export function wallBay(lo,hi,x,kind,d=.44,reflection){
 const gap=kind==='hasan'?1.236:1.412,half=gap/2,zb=-d/2
 const sill=kind==='hasan'?.66:.89,lintel=kind==='hasan'?2.402:2.855
 const pane=(left,right,low,high)=>{
  const cx=(left+right)/2,y=(low+high)/2,w=right-left,h=high-low
  wall('stone',cx,y,0,w,h,d)
  if(reflection==='camBati'){
   paintedPlaster(cx,low,high,w,zb,x)
   return
  }
  const [material,start,end]=kind!=='bati'?['khBati',-21.25,-21.25+34*4/9]:
   reflection==='camGuney'?['khKible',lo,hi]:['khDogu',-4.375,12.375]
  paintedPlaster(cx,low,high,w,zb,(start+end)*.5,material,end-start)
  if(!low&&h>2){
   box('hoGecme',cx,1.03,zb-.054,w,.652,.044)
   box('darkCedar',cx,1.373,zb-.059,w,.054,.078)
  }
 }
 pane(lo,x-half,0,8.68);pane(x+half,hi,0,8.68)
 pane(x-half,x+half,0,sill)
 pane(x-half,x+half,lintel,5.39)
 pane(x-half,x+half,7.54,8.68)
 at(x,0,0,0,()=>{
  box('kiRevzen',0,6.465,.107,gap,2.15,.018)
  outerWindows(kind,gap,d,sill,lintel,reflection)
  arch('hoSiva',0,6.883,zb+.16,gap-.108,.596,.054,.394,1,'hoSiva',.66)
  for(const s of [-1,1]){
   box('hoSiva',s*(half-.043),6.154,zb+.165,.089,1.542,.411)
   box('kiBakir',s*(half+.084),6.469,zb-.061,.102,2.39,.047)
   box('lotus',s*(half+.084),6.469,zb-.091,.071,2.334,.019)
   box('kiBakir',0,6.468+s*1.155,zb-.065,gap+.25,.081,.046)
   if(reflection==='camBati')continue
   box('darkCedar',s*(half+.045),(lintel+sill)/2,zb-.019,.11,lintel-sill+.145,.15)
   for(let j=0;j<10;j++){
    const Y=sill+.044+(lintel-sill-.088)*j/9
    box('kiTig',s*(half+.158),Y,zb-.042,.046,.046,.013,PI/4)
    ball('kiBakir',s*(half+.2),Y,zb-.059,.019,.021,.008,6)
   }
  }
  if(reflection==='camBati'){
   openShutters(gap,sill,lintel,zb)
   light(.031,6.49,-.692,238,0xffebd2,.921,'window')
   return
  }
  for(const y of [sill,lintel])box('hoGecme',0,y,zb-.041,gap+.236,.105,.184)
  if(kind==='bati'){
   box('darkCedar',0,1.865,.055,gap,1.997,.136)
   for(const s of [-1,1]){
    const X=s*.344
    box('hoGecme',X,1.866,-.061,.65,1.949,.12)
    for(const y of [1.259,1.869,2.476]){
     box('inlaidWood',X,y,-.128,.506,.539,.025)
     for(const t of [-1,1])box('darkCedar',X+.259*t,y,-.153,.026,.553,.05)
    }
    for(const y of [1.18,1.879,2.544])box('kiDemir',s*.582,y,-.186,.204,.037,.024)
    tor('kiBakir',s*.107,1.91,-.182,.049,.011,true,14)
   }
  }
  if(kind==='niyaz')for(const s of [-1,1]){
   box('inlay',s*.968,1.87,zb-.152,.47,2.015,.103)
   for(const y of [1.13,1.86,2.59])box('kiBakir',s*.843,y,zb-.221,.273,.042,.036)
  }
  light(.031,6.49,-.692,238,0xffebd2,.921,'window')
 })
}

// Continuous mural behind a separately framed panel, 475 × 132 cm.
function trim(){
 const x=(hasanX+niyazX)/2
 box('khPano',x,2.972,4.691,4.75,1.32,.044)
 for(const y of [2.301,3.643])box('kiBakir',x,y,4.661,4.786,.029,.057)
 for(const s of [-1,1])box('kiBakir',x+2.385*s,2.972,4.661,.022,1.32,.057)
}

function hang(x,z,h,i){
 at(x,0,z,0,()=>{
  const from=5.109,bulb=i===1||i===3
  for(let j=0;j<3;j++){
   const a=tau*j/3+i
   rod('kiDemir',[0,from,0],[.132*cos(a),h+.093,.132*sin(a)],.0055)
  }
  lathe('kiBakir',0,h,0,[[.005,-.19],[.048,-.152],[.063,-.122],[.102,-.104],[.137,-.052],[.144,.006],[.127,.061],[.156,.082],[.156,.11],[.121,.122],[0,.122]],22)
  for(const y of [-.097,.057,.114])tor('kiDemir',0,h+y,0,y<0?.112:.151,.008,false,20)
  if(bulb){
   ball('kiAplik',0,h-.01,0,.162,.197,.162,24)
   tor('kiBakir',0,h+.145,0,.109,.021)
   light(0,h-.22,0,55,0xffdfb5,.385)
  }else{
   rod('kiBakir',[0,h-.136,0],[0,h-.292,0],.008)
   ball('kiBakir',0,h-.265,0,.033,.051,.033,8)
  }
 })
}

export function sideVault(x,east=false){
 area(east?'kdTavan':'kiTavan',()=>{
  cyl('kiBakir',0,11.044,0,.634,.047,.63,64)
  add(new T.CircleGeometry(.615,72),'kiRumi',0,11.018,0,1,1,1,PI/2)
  tor('kiYazi',0,11.025,0,.621,.013,false,64)
  for(let i=0;i<30;i++)at(0,0,0,i*tau/30,()=>box('kiBakir',0,11.049,.624,.078,.039,.078,0,PI/4))
  for(let i=0;i<4;i++){
   const a=(i+.5)*PI/2
   at(4.227*cos(a),8.543,4.172*sin(a),-a+PI/2,()=>{
    const id=(x===-17?0:4)+i
    cyl('kiYazi',0,.025,0,.504,.071,.52,48)
    add(new T.CircleGeometry(.473,48),'hoAd'+id,0,-.014,0,1,1,1,PI/2)
    tor('kiBakir',0,-.008,0,.488,.009,false,48)
    for(let j=0;j<53;j++)at(0,0,0,j*tau/53,()=>box('kiTig',0,.005,.541,.017,.023,.102))
   })
  }
  tor('kiTig',0,8.483,0,3.563,.025,false,148)
  for(let i=0;i<222;i++)at(0,0,0,i*tau/222,()=>{
   const h=i%2?.074:.119
   rod('kiTig',[0,8.482,3.591],[0,8.482,3.59-h],.018,.002,5)
   if(i%2)box('kiBakir',0,8.482,3.49,.026,.019,.026,0,PI/4)
  })
  box('darkCedar',0,5.134,-3.193,8.456,.185,.203)
  box('hoGecme',0,5.057,3.748,8.491,.223,.223)
  for(const j of [-1,1])box('kiDemir',j*3.995,5.057,4.194,.141,.12,1.037)
  box('kiDemir',0,5.096,-.977,8.497,.047,.048)
  for(const j of [-1,1]){
   rod('kiDemir',[j*2.576,8.564,-.977],[j*2.576,5.093,-.977],.007)
   box('kiBakir',j*3.218,5.134,-3.193,.084,.204,.219)
   if(east)continue
   cyl('kiDemir',j*1.241,4.988,-.977,.052,.176,.049,14)
   cyl('hoIsik',j*1.241,4.899,-.977,.045,.009,.045,14)
  }
  if(east){
   for(const s of [-1,1])for(let j=0;j<4;j++){
    const a=s*(.449+.911*j)
    cyl('kiDemir',a,4.984,-.977,.052,.173,.052,12)
    cyl('hoIsik',a,4.892,-.977,.046,.014,.046,12)
   }
   for(const s of [-1,1])light(s*2.25,4.727,-.966,83,0xfff0dd,.844)
  }else for(let j=0;j<5;j++)hang((j-2)*1.58,-.977,3.38+.43*sin(j*2.757+x),j)
  light(0,7.96,.4,183,0xffebd9,1.302)
  light(.33,4.219,1.369,158,0xffdfaa,1.951)
 })
}
export function westGallery(){
 area('kiDuvar',()=>{
  at(0,0,5.045,0,()=>{
   wallBay(-21.25,-12.75,hasanX,'hasan')
   wallBay(-12.75,-21.25+34*4/9,niyazX,'niyaz')
  })
  at(-21.25,0,0,-PI/2,()=>wallBay(-4,4.375,.1875,'bati',.5,'camBati'))
  // The south end of the dividing arch bears on the wall, leaving B8–B11 unobstructed.
  box('hoSiva',-12.75,6.689,4.315,1.32,3.51,.949)
  for(let j=0;j<9;j++){
   const l=.33+.071*j
   box('hoSiva',-12.75,4.353+.069*j,4.806-l/2,.84+.06*j,.078,l)
  }
  box('hoGecme',-12.75,5.074,.211,.199,.216,7.137)
  trim()
 })
 area('kiZemin',platform)
 area('kiParmak',barrier)
 area('kiBati',()=>westRows.forEach(textile))
 survey.kiBati.count=westRows.length
}
