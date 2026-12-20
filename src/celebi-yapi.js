// Exterior woodwork and masonry. See Kar figs. 3.13 and 4.29 and Bakırcı fig. 12.
import * as T from 'three'
import {PI,tau,cos,sin,mat,at,add,box,wall,block,ball,rod,cyl,tor,lathe} from './geometry.js'
import {gridSurface} from './decoration.js'
mat('ceDuvar',0xfffbf0,.876,0,'white_plaster_02',2.921)
mat('ceHarc',0xfff9f2,.876,0,'sandstone_blocks_05',1.824)
mat('ceAhsap',0xc18c65,.488,.055,'dark_wood',1.46)
mat('ceTahta',0xe0b48e,.655,0,'wood_floor',2.613)
mat('ceDograma',0x895433,.472,.04,'dark_wood',.698)
mat('ceBakir',0x593a2d,.472,.59)
mat('ceTas',0xe6e4e3,.774,0,'white_plaster_02',1.902)
mat('ceBoya',0xd5d8ce,.724,.089)
mat('ceKiremit',0xe45532,.852,0,'grey_plaster',1.195)
mat('ceOluk',0x67422d,.535,.41)
mat('ceSirt',0xb94127,.81,0,'grey_plaster',1.16)
mat('cePirinc',0xe6c783,.31,.86)
mat('ceSilme',0xc7bea4,.847)
mat('ceAltin',0xd1af7b,.476,.489)
mat('ceLamba',0xffedc4,.234,.082,'',1,2.16)

export function frame(m,x,y,z,w,h,t,d){
 for(const s of [-1,1]){
  box(m,x+s*(w-t)/2,y,z,t,h,d)
  box(m,x,y+s*(h-t)/2,z,w-2*t,t,d)
 }
}
// A segmented elliptical transom with solid horizontal spandrels.
export function archTop(m,w,y,cap,h,d,count=40){
 const p=new T.Shape().moveTo(-w/2,0)
 for(let i=1;i<=count;i++){
  const a=PI*i/count
  p.lineTo(-w/2*cos(a),h*sin(a))
 }
 p.lineTo(w/2,cap-y).lineTo(-w/2,cap-y).closePath()
 add(new T.ExtrudeGeometry(p,{depth:d,bevelEnabled:false}),m,0,y,-d/2)
}
export function flue(x,z,top,w=.62,d=.55,twin=false,foot=4.51){
 // Open sides, recessed dark flue and a projecting stone weather cap.
 const m='ceHarc',y=top-.368
 box(m,x,(foot+y)/2,z,w,y-foot,d)
 box('ceSilme',x,y+.012,z,w+.055,.046,d+.055)
 box('iron',x,y+.168,z,w-.123,.292,d-.127)
 for(const u of twin?[-1,0,1]:[-1,1]){
  box('ceTas',x+u*(w/2-.064),y+.166,z,.128,.288,d)
 }
 for(const q of [-1,1])box('ceTas',x,y+.163,z+q*(d/2-.06),w*.19,.278,.12)
 box('ceTas',x,top-.043,z,w+.111,.086,d+.119)
 box('ceSilme',x,foot+.204,z,w+.126,.087,d+.117)
}
export function hip(hx,hz,y,slope,offset=.504){
 const wood='ceDograma'
 for(const [dy,d,h,m] of [[-.178,-.19,.16,wood],[-.096,-.087,.08,'ceAhsap'],[-.043,.012,.096,wood],[.011,.05,.053,'ceOluk']]){
  box(m,0,y+dy,0,2*(hx+offset+d),h,2*(hz+offset+d))
 }
 const a=hx+offset,b=hz+offset,l=Math.min(a,b)
 // Each side meets its neighbours on the diagonal. Ridge directions switch on narrow roofs.
 for(let i=0;i<4;i++){
  const w=i%2?b:a,d=i%2?a:b
  at(0,y+.047,0,i*PI/2,()=>{
   gridSurface('ceKiremit',Math.ceil(2*w/.189)*4,22,(u,v)=>{
    v*=.99985
    const x=(u-.5)*2*(w-v*l)
    return [x,slope*l*v+.012*cos(x*tau/.186),d-v*l]
   })
   for(let j=0;j<l-.02;j+=.317){
    const r=w-j
    rod('ceSirt',[-r,slope*j,d-j],[r,slope*j,d-j],.019,.019,5)
   }
   for(let j=-Math.floor(w/.186);j<=Math.floor(w/.186);j++){
    const x=j*.186,t=Math.min(l,w-Math.abs(x))
    if(t>.065)rod('ceKiremit',[x,.008,d],[x,.008+slope*t,d-t],.041,.04,7)
   }
   rod('ceSirt',[w,.027,d],[w-l,.033+slope*l,d-l],.087,.093,12)
   rod('ceOluk',[-w,.009,d+.029],[w,.009,d+.029],.054,.054,10)
   for(let k=0,n=Math.floor(2*w/.316);k<n;k++){
    const x=(k+.5)*2*w/n-w
    box(wood,x,-.306,d-.445,.084,.102,.61)
   }
   const x=w-offset-.279,side=d-offset+.067
   rod('ceOluk',[x,.029,d+.03],[x,-.338,side],.049,.051,10)
   rod('ceOluk',[x,-.338,side],[x,-.044-y,side],.051,.048,10)
   for(let j=.55;j<y-.26;j+=.94)tor('ceBakir',x,j-y,side,.051,.009,false,12)
  })
 }
 const h=y+.103+l*slope,k=a-l,r=b-l
 if(k+r>.005)rod('ceSirt',[-k,h,-r],[k,h,r],.087,.087,14)
}
export function leaf(w,h,wood='ceAhsap',knob=-1){
 box(wood,0,h*.5,0,w,h,.063)
 for(const s of [-1,1]){
  frame('ceDograma',0,h*.5,s*.041,w,h,.078,.036)
  for(const [ratio,f] of [[.21,.298],[.556,.346],[.838,.156]]){
   const v=h*f
   frame('ceDograma',0,h*ratio,s*.037,w-.216,v,.024,.027)
   frame(wood,0,h*ratio,s*.044,w-.268,v-.052,.018,.03)
   box('ceDograma',0,h*ratio,s*.036,w-.305,v-.091,.014)
  }
  const x=knob*(w/2-.12)
  box('ceBakir',x,1.062,s*.057,.056,.211,.018)
  ball('cePirinc',x,1.096,s*.096,.04,.044,.044,12)
  ball('iron',x,.992,s*.071,.012,.014,.012,8)
 }
}
export function opening(w,h,depth,both=false){
 for(const s of [-1,1]){
  box('ceDograma',s*(w/2-.019),h/2,0,.065,h,depth+.064)
  box('ceAhsap',s*(w/2+.053),h/2,0,.081,h+.091,depth+.109)
  box('ceDograma',0,h+.016,s*(depth*.5+.029),w+.268,.123,.087)
 }
 box('ceTas',0,.069,0,w-.031,.062,depth+.116)
 const width=both?w/2-.037:w-.076
 for(const s of both?[-1,1]:[1]){
  at(s*(w/2-.065),.098,-depth/2,-s*(PI/2-.024),()=>{
   at(-s*width/2,0,0,0,()=>leaf(width,h-.133,'ceAhsap',-s))
   block(-s*width/2,0,width,.104)
  })
 }
}
export function windows(w,sill,h,depth,bar=false){
 const y=sill+h*.5
 box('pane',0,y,0,w,h,.016)
 frame('ceDograma',0,y,0,w,h,.056,depth+.093)
 for(const s of [-1,1]){
  const z=s*(depth/2+.057)
  frame('ceAhsap',0,y,z,w+.164,h+.139,.081,.057)
  frame('ceDograma',0,y,z+.035*s,w+.151,h+.141,.019,.016)
  frame('ceAhsap',0,y,z+.025*s,w-.061,h-.06,.029,.032)
  box('ceTas',0,sill-.062,z,w+.286,.072,.261)
 }
 box('ceDograma',0,y,0,.058,h,.114)
 for(const t of h>.95?[.366,.714]:[.5])box('ceDograma',0,sill+h*t,0,w,t>.61?.081:.041,.087)
 if(bar){
  const d=depth/2+.081
  for(let k=1;k<=6;k++)rod('iron',[w*(k/7-.5),sill,d],[w*(k/7-.5),sill+h,d],.009)
  for(let k=1;k<=4;k++)rod('iron',[-w/2,sill+h*k/5,d],[w/2,sill+h*k/5,d],.011)
 }
}

// Each void is physically cut from the wall. Wall normal points to positive Z.
export function run(length,height,depth,holes,outer='ceDuvar',lining=false){
 const strip=(x,y,w,h)=>{
  if(w<.0001||h<=0)return
  wall(outer,x,y,0,w,h,depth)
  if(lining)box('ceDuvar',x,y,-depth/2-.006,w,h,.012)
  if(y-h/2<.025){
   box('ceAhsap',x,.164,-depth/2-.02,w,.173,.042)
   box('ceDograma',x,.252,-depth/2-.022,w,.023,.055)
   if(depth>.27)box('ceTas',x,.198,depth/2+.009,w,.396,.072)
  }
 }
 let edge=-length/2
 for(const [x,w,y,h,kind='window'] of holes.slice().sort((a,b)=>a[0]-b[0])){
  const l=x-w*.5,r=x+w*.5
  if(l<edge-.000001||r>length/2+.000001)throw Error('Overlapping bays '+JSON.stringify([length,edge,x,w]))
  strip((edge+l)/2,height/2,l-edge,height)
  strip(x,(height+y+h)/2,w,height-y-h)
  if(y>0)strip(x,y*.5,w,y)
  at(x,0,0,0,()=>{
   if(y>0)windows(w,y,h,depth,kind==='bars')
   else if(kind!=='gap')opening(w,h,depth,kind==='double')
  })
  edge=r
 }
 strip((edge+length/2)*.5,height/2,length/2-edge,height)
}
export function gauze(x,w,height=2.59,base=.494){
 rod('ceBakir',[x-w/2-.18,base+height,.259],[x+w/2+.18,base+height,.259],.021)
 for(const s of [-1,1])ball('cePirinc',x+s*(w*.5+.18),base+height,.259,.049,.061,.049)
 for(const s of [-1,1]){
  const point=(u,v)=>{
   const h=base+height*v,pleat=sin(11*PI*u+v*.61+.19*cos(4*v)),sag=.016*cos(u*11*PI)*(1-v)
   return [x+s*(w*(.5-.472*u)+.016*sin(v*4)-.064*cos(v*PI)),h+sag,.256+.05*pleat+.006*cos(35*v+5*u),u,v]
  }
  gridSurface('myTul',68,17,point)
  gridSurface('ceWeave',54,9,(u,v)=>{
   const [a,b,z]=point(.41*u,v)
   return [a+s*(.12+.054*sin(PI*v)),b,z+.056+.028*cos(7.5*PI*u-.62*v)]
  })
  for(let j=0;j<=10;j++){
   const [a,b,z]=point(j/10,1)
   tor('ceBakir',a,b,z,.024,.004,true,9)
  }
 }
}
