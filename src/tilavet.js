import {entranceWall,southExhibits} from './tilavet-asilim.js'
import {portalOrnaments} from './tugra.js'
import * as T from 'three'
import {PI,tau,cos,sin,at,area,ring,box,light,block,cyl,tor,ball,rod,lathe,mat,arch,add,wall,column} from './geometry.js'
import {gridSurface,cord} from './decoration.js'
mat('silvery',0x736e65,.368,.79)
mat('fold',0x122020,.943)
mat('prism',0xd9fbff,.164,.3,'',1,.37,.81)
const east=-21.25,west=-28.69,axis=-8.07,doorZ=-8.1875,base=.103
// Width and height of the visible writing, then outer frame when there is a second measurement.
const faces={
 184:[.86,.36],199:[.77,.33],239:[.62,.54],270:[2.70,.96],176:[.61,.66],177:[.22,.26],202:[.53,.40],
 271:[.95,.43,1.02,.50],206:[.28,.46],186:[.85,.35],172:[2.10,.60,2.15,.74],299:[2.4,.77],303:[1.07,.39]
}
for(const key of [...Object.keys(faces),'s0','s1','s2','s3','metal','ceviz','madalyon','bordur','disk0','disk1','disk2','disk3','hali']){
 const metal=['metal','s0','s1','s2','s3'].includes(key)
 const paper=['176','177','206','239','ceviz','hali','madalyon'].includes(key)
 mat('tl'+key,0xffffff,paper?.78:metal?.531:.702,paper?.018:metal?.59:.27,'@tl-'+key)
}
mat('khTilavet',0xffffff,.72,.1,'@kh-tilavet')
mat('tlKalk',0xeadfd4,.81,0,'godene',3.7)
mat('tlKoyu',0x474643,.448,.067,'marble_01',1.38)
mat('tlGri',0xb8b2aa,.49,0,'marble_01',1.6)
mat('tlYaldiz',0xd2ab64,.385,.63)
mat('tlSedef',0xf5e7c6,.32,.12,'marble_01',1.38)
mat('tlLacivert',0x175870,.29,.23)
mat('tlAkik',0xa64e38,.46,.02,'marble_01',1.4)
mat('tlAhsap',0x965f46,.63,0,'dark_wood',1.65)
mat('tlBordo',0x6f3426,.62,0,'dark_wood',1.82)
mat('tlCam',0x8dbbaa,.12,.18,'',1,0,.12)
mat('tlKristal',0x55af9c,.201,.17,'',1,.094,.94)
mat('tlKumas',0x043b43,.841,0,'white_plaster_02',1.68,.034)
mat('tlBag',0x524839,.438,.61)
mat('tlDesen',0xf1deae,.59,.22)
mat('tlLamba',0xffd099,.26,.08,'',1,1.17,.91)
mat('tlKirli',0x95856b,.644,.12)
function face(id,x,y,z){
 const [w,h,W=w+.119,H=h+.119]=faces[id]
 const r=Math.min((W-w)/2,(H-h)/2)
 at(x,y,z,0,()=>{
  box('tlAhsap',0,0,.027,W,H,.054)
  box('tlYaldiz',0,0,.056,W-.011,H-.011,.014)
  box('tlBag',0,0,.064,w+r*1.26,h+r*1.26,.009)
  box('tlYaldiz',0,0,.069,w+.009,h+.009,.007)
  box('tl'+id,0,0,.075,w,h,.006)
  for(const s of [-1,1]){
   box('brass',0,s*(H/2-.012),.067,W-.01,.013,.013)
   box('brass',s*(W/2-.012),0,.067,.013,H-.01,.013)
   for(const j of [-1,1])ball('tlYaldiz',s*(W/2-.012),j*(H/2-.012),.077,.009,.009,.007,6)
  }
 })
}
function fill(m,pts,z,d){
 const path=new T.Shape(pts.map(([x,y])=>new T.Vector2(x,y)))
 add(new T.ExtrudeGeometry(path,{depth:d,bevelEnabled:false}),m,0,0,z-d/2)
}
const line=(x,y,X,Y,w,z,d,material='tlAhsap')=>box(material,(x+X)/2,(y+Y)/2,z,Math.hypot(x-X,y-Y)+.004,w,d,Math.atan2(Y-y,X-x))
function arcBand(m,x,y,z,w,h,b,d,segments=1,alt=m){
 for(let j=0;j<segments;j++){
  const v=[],o=[],k=Math.ceil(54/segments)
  for(let i=0;i<=k;i++){
   const t=(j+i/k)/segments*PI
   v.push([x+w*cos(t),y+h*sin(t)])
   o.push([x+(w+b)*cos(t),y+(h+b)*sin(t)])
  }
  fill(j%2?alt:m,v.concat(o.reverse()),z,d)
 }
}
function fan(m,x,y,z,w,h,d){
 fill(m,Array.from({length:45},(_,i)=>[x+w*cos(PI*i/44),y+h*sin(PI*i/44)]),z,d)
}
function backing(m,y,z,w,h,top,d){
 const p=Array.from({length:49},(_,i)=>[w*cos(PI*i/48),y+h*sin(PI*i/48)])
 fill(m,[...p,[-w,top],[w,top]],z,d)
}
// Bronze diamonds below the windows and a three-way limewood lattice above.
function grille(x,y,z,w,h,step,t,d,m,curve=false){
 const r=w/2,slope=curve?Math.sqrt(3):1
 if(curve)for(let j=1;j*step<h;j++){
  const v=j*step,half=r*Math.sqrt(1-(v/h)**2)
  line(x-half,y+v,x+half,y+v,t,z+.008,d,m)
 }
 for(const s of [-slope,slope]){
  for(let j=1-Math.ceil(slope*r/step);j*step<slope*r+h;j++){
   const intercept=curve?j*step:j*step+Math.ceil(r/step)*step-r
   let l=-r,u=r
   if(s>0){l=Math.max(l,-intercept/s);u=Math.min(u,(h-intercept)/s)}
   else{l=Math.max(l,(h-intercept)/s);u=Math.min(u,-intercept/s)}
   if(curve){
    const A=1/(r*r)+s*s/(h*h),B=2*s*intercept/(h*h),C=(intercept/h)**2-1
    const D=B*B-4*A*C
    if(D<=0)continue
    l=Math.max(l,(-B-Math.sqrt(D))/(2*A));u=Math.min(u,(-B+Math.sqrt(D))/(2*A))
   }
   if(u-l>.008)line(x+l,y+intercept+s*l,x+u,y+intercept+s*u,t,z+s*.002,d,m)
  }
 }
}
function drapes(y,h,w,z,m){
 for(const s of [-1,1]){
  function pleat(u,v){
   const span=.118+.588*v**2+.178*Math.max(0,.375-v)*2.21
   return [s*(w+.012-span*u),y+v*h+.046*(1-v)*sin(9*PI*u),z+.084*sin(u*PI)+.031*sin(13*PI*u+1.67*v)*(.39+v)]
  }
  gridSurface(m,53,29,pleat)
  for(const u of [.043,.961])cord('tlYaldiz',Array.from({length:23},(_,i)=>pleat(u,i/22)),.006,26)
  for(const v of [.319,.33])cord('brass',Array.from({length:22},(_,i)=>{const p=pleat(i/21,v);p[2]+=.018;return p}),.012,27)
  lathe('tlYaldiz',s*(w-.09),y+h*.309,z+.113,[[.004,-.222],[.049,-.217],[.021,-.108],[.035,-.09],[.018,-.04],[.004,0]],9)
 }
}
function pair(silver){
 const w=silver?.983:.839,high=silver?2.667:2.495,depth=silver?.087:.079
 const top=base+high
 for(const s of [-1,1])at(s*w,0,-.218,-s*1.528,()=>{
  box(silver?'walnut':'tlAhsap',-s*w/2,base+high/2,0,w,high,depth)
  block(-s*w/2,0,w,.092)
  for(const side of [-1,1]){
   if(silver)box('silvery',-s*w/2,base+high/2,side*.047,w-.006,high-.009,.009)
   at(-s*w/2,base,side*(silver?.053:.041),side===1?0:PI,()=>{
    for(const a of [-1,1]){
     box(silver?'brushed':'tlAhsap',a*(w*.5-.044),high*.5,.01,.071,high-.017,.022)
     for(let i=0;i<16;i++)ball(silver?'frameSilver':'brass',a*(w*.5-.044),.072+i*(high-.144)/15,.03,.012,.012,.008,6)
    }
    for(const [i,y,h] of [[0,high-.267,.386],[1,high/2,high-1.125],[2,.264,.382]]){
     const b=w-.211
     box(silver?'tlBag':'walnut',0,y,.009,b+.046,h+.056,.015)
     const texture=silver&&side===1?(i===1?'tlmetal':'tls'+((s<0?1:0)+(i===2?2:0))):i===1?'tlceviz':'inlaidWood'
     box(texture,0,y,.022,b,h,.013)
     for(const j of [-1,1]){
      box(silver?'frameSilver':'wood',j*(b/2+.015),y,.03,.025,h+.047,.028)
      box(silver?'frameSilver':'wood',0,y+j*(h/2+.014),.029,b+.065,.027,.029)
     }
     if(silver&&i===1){
      for(let k=0;k<32;k++){
       const a=k*tau/32
       ball('brushed',.154*cos(a),y+.283*sin(a),.032,.014,.017,.008,6)
      }
      for(const j of [-1,1])for(const l of [-1,1]){
       const x=j*(b/2-.026),yy=y+l*(h/2-.028)
       cord('brushed',[[x,yy-l*.273,.036],[x-j*.096,yy-l*.137,.049],[x-j*.212,yy,.036]],.006,12)
      }
     }
    }
    const k=-s*side*(w*.5-.177)
    ball(silver?'silvery':'brass',k,1.349,.038,.065,.072,.028,12)
    tor(silver?'frameSilver':'brass',k,1.346,.069,.06,.009,true,18)
    tor(silver?'brushed':'brass',k,1.271,.092,.076,.014,true,26)
   })
  }
 })
 return top
}
function front(){
 at(west,0,axis,-PI/2,()=>{
  const door=.86,r=2.825,y=3.232
  for(const s of [-1,1]){
   if(s>0)column(3.11,0,4.797,.265)
   wall('tlGri',s*.951,1.595,0,.182,2.986,.409)
   box('tlSedef',s*1.02,1.58,.211,.045,3.001,.041)
   const x=s*1.948,w=1.83
   wall('tlKalk',x,base+.3,0,w,.60,.34)
   box('marble',x,.712,0,w,.057,.381)
   grille(x,.703,.011,w,.625,.198,.042,.119,'tlSedef')
   for(let j=0;j<2;j++)box('tlGri',x,.729+j*.573,.011,w,.052,.17)
   box('marble',x,1.353,0,w,.065,.388)
   box('pane',x,2.284,-.044,w,1.833,.013)
   for(let j=-2;j<=2;j++)box('tlAhsap',x+j*.426,2.295,.009,j%2?.041:.083,1.847,.145)
   for(let j=0;j<=4;j++)box('tlAhsap',x,1.396+j*.449,.01,w,.055,.149)
   for(let i=-5;i<=5;i++)box('iron',x+i*.164,2.287,.12,.019,1.809,.018)
   for(let i=0;i<=10;i++)box('iron',x,1.412+i*.173,.129,w,.017,.019)
   wall('stone',s*3.005,3.21,-.089,.314,6.42,.255)
   for(let i=0;i<13;i++)line(s*.835,3.206,s*(.833+.195*cos(i*PI/12)),3.21+.201*sin(i*PI/12),.031,.253,.045,'tlSedef')
  }
  pair(false)
  backing('tlGri',2.6,0,door,.173,3.23,.407)
  arcBand('marble',0,2.6,.221,door,.173,.081,.05,15,'tlGri')
  box('tlGri',0,3.117,.033,2.167,.149,.464)
  box('tlSedef',0,3.203,.017,2.271,.056,.512)
  box('tlSedef',0,2.935,.224,1.784,.292,.05)
  box('tlGri',0,2.935,.254,1.742,.268,.018)
  box('tlbordur',0,2.935,.268,1.692,.239,.017)
  box('tlBag',0,2.728,.29,1.809,.024,.033)
  drapes(.127,2.605,.876,.292,'tlKumas')
  // Open timber shell on the outside, dark panelling on the interior.
  backing('tlKalk',y,-.006,r,2.94,6.412,.452)
  fan('tlAhsap',0,y,-.157,r,2.94,.074)
  grille(0,y,.081,r*2,2.94,.094,.013,.025,'tlAhsap',true)
  for(let j=0;j<2;j++){
   const h=j*1.384,limit=r*Math.sqrt(1-(h/2.94)**2)
   box('tlAhsap',0,y+h,.122,2*limit,.096,.177)
   for(const d of [-1,1])for(let i=-4;i<=4;i++){
    let a=i*1.445+(j===0?.684:0)
    if(Math.abs(a)>limit)continue
    let dy=Math.min(1.384,2.94-h),dx=d*dy*.531
    while(dy>.004&&((a+dx)/r)**2+((h+dy)/2.94)**2>1){dy-=.005;dx=d*dy*.531}
    if(dy>.004)line(a,y+h,a+dx,y+h+dy,.099,.15,.145)
   }
  }
  arcBand('marble',0,y,.102,r,2.94,.221,.223,25,'tlGri')
  arcBand('trim',0,y,.231,r+.211,3.151,.039,.052)
  portalOrnaments()
  at(0,0,-.212,PI,()=>{
   entranceWall()
   for(const d of [-1,1]){
    for(let i=0;i<3;i++)box('tlAhsap',1.94*d,1.424+i*.851,.024,1.76,.069,.127)
   }
  })
  box('marble',0,.058,.512,1.878,.119,1.236)
  box('tlGri',0,.024,1.235,1.931,.059,.338)
  at(0,0,3.655,PI/4,()=>{
   for(const [i,w] of [3.189,2.823,2.453,2.083,1.71,1.339,.967].entries()){
    const t=i===6?.095:.181
    for(const s of [-1,1]){
     box(i%2?'marble':'tlKoyu',s*(w-t)/2,.003,0,t,.022,w)
     box(i%2?'marble':'tlKoyu',0,.003,s*(w-t)/2,w-t*2,.022,t)
    }
   }
   box('tlAkik',0,.003,0,.78,.022,.78)
   cyl('tlKoyu',0,.015,0,.342,.008,.342,48)
  })
 })
}

export function chandelier(x=-24.092,y=3.916,z=-8.13,high=4.82){
 at(x,y,z,0,()=>{
  rod('patina',[0,.92,0],[0,high,0],.016)
  lathe('brass',0,0,0,[[.01,-.662],[.064,-.55],[.075,-.3],[.198,-.156],[.147,.026],[.054,.167],[.064,.591],[.136,.689],[.085,.824],[.17,.983],[0,1.086]],24)
  tor('brass',0,0,0,.393,.031)
  for(const [r,h] of [[.355,-.084],[.267,-.199],[.17,-.308],[.228,.641]]){
   tor('gold',0,h,0,r,.019)
   ring(18,r,()=>{
    rod('prism',[0,h,0],[0,h-.167,0],.008,.042,6)
    rod('prism',[0,h-.167,0],[0,h-.208,0],.042,.003,6)
   })
  }
  ring(9,0,()=>{
   cord('brass',[[0,-.2,.134],[0,-.072,.299],[0,-.063,.445],[0,.031,.571],[0,.092,.552]],.015,18)
   for(let j=0;j<=13;j++){
    const t=j/13
    ball(j%4?'prism':'gold',0,.794-.527*t-.126*sin(t*PI),.132+.421*t,.024,.033,.024,6)
   }
   cyl('gold',0,.099,.552,.069,.058,.114,16);cyl('bone',0,.167,.552,.028,.112)
   ball('lampGlass',0,.267,.552,.043,.087,.043,10)
  })
  light(0,high===4.678?-1.205:-.74,.02,high>5?258:high===4.678?102:149,0xffefde,high===4.678?.78:.56)
 })
}
function doorway(){
 at(east,0,doorZ,-PI/2,()=>{
  const r=.997,y=2.772
  for(const s of [-1,1]){
   wall('tlKalk',s*(r+4.1875)/2,4.34,0,4.1875-r,8.68,.5)
   box('tlGri',s*1.091,1.593,.065,.18,2.986,.62)
   box('tlSedef',s*1.185,1.6,.357,.059,2.975,.068)
   box('tlSedef',s*1.155,1.6,.389,.024,2.975,.045)
   box('tlGri',s*1.086,.204,.093,.252,.203,.689)
   box('tlGri',s*1.084,2.782,.089,.273,.082,.643)
  }
  backing('tlKalk',y,0,r,.227,8.68,.50)
  box('blackStone',0,.087,.019,2.003,.061,1.278)
  box('tlSedef',0,.073,-.895,2.076,.043,.613)
  pair(true)
  drapes(.151,2.802,1.007,.415,'fold')
  for(const s of [-1,1])arcBand('tlGri',0,y,s*.289,r,.227,.161,.108,13,'marble')
  box('tlGri',0,3.038,.344,2.041,.126,.123)
  fan('tlLacivert',0,3.074,.299,.943,.929,.076)
  for(const [r,b,m] of [[.65,.026,'tlYaldiz'],[.87,.041,'tlDesen'],[.914,.064,'tlLacivert'],[.976,.16,'tlGri']]){
   arcBand(m,0,3.074,.355,r,r*.996,b,.098)
  }
  arcBand('tlSedef',0,3.074,.366,1.137,1.133,.034,.104)
  for(let i=0;i<=24;i++){
   const a=PI*i/24
   ball('tlYaldiz',.829*cos(a),3.074+.829*sin(a),.388,.023,.023,.01,6)
  }
  // Relief on the keystone. The stem and two lobes are independent of the tablet.
  at(0,3.828,.426,0,()=>{
   ball('tlYaldiz',0,0,0,.254,.332,.044,26)
   ball('tlBag',0,0,.037,.207,.291,.036,24)
   for(const s of [-1,1]){
    cord('tlDesen',[[0,-.16,.09],[s*.099,-.077,.085],[s*.061,.116,.085],[0,.22,.09]],.017,15)
    cord('tlYaldiz',[[0,-.148,.09],[s*.075,-.053,.09],[s*.087,.028,.073]],.009,12)
   }
   rod('tlSedef',[0,-.19,.079],[0,.099,.089],.027,.019)
  })
  face(271,0,3.317,.426)
  // High screened recess
  box('tlBag',0,4.922,.259,1.079,.818,.04)
  fan('tlBag',0,5.331,.259,.541,.489,.04)
  grille(0,4.521,.301,1.08,.81,.138,.022,.061,'tlSedef')
  grille(0,5.331,.301,1.08,.489,.138,.022,.061,'tlSedef',true)
  arcBand('tlGri',0,5.331,.288,.54,.489,.103,.107)
  for(const s of [-1,1])box('tlGri',s*.591,4.913,.288,.101,.858,.107)
  box('marble',0,4.471,.293,1.334,.09,.154)
  face(184,-1.986,2.974,.269);face(186,2.168,2.916,.268)
  face(206,-1.894,2.119,.267);face(177,1.983,2.199,.267)
  // Return face towards the elevated tombs
  light(0,2.718,-1.533,22,0xe1ecff,.47,'window')
  for(const s of [-1,1])box('tlGri',s*1.093,1.527,-.266,.188,2.809,.125)
  arcBand('tlGri',0,2.798,-.321,r,.277,.165,.096,17,'marble')
 })
}
// Pierced plaster revzen. The gypsum ribs are continuous around the glass,
 // including the smaller lights between the three stacked rows.
function revzen(){
 const shape=new T.Shape()
 shape.moveTo(-.651,3.742);shape.lineTo(.651,3.742)
 const apex=x=>4.892+.732*Math.sqrt(Math.max(0,1-((Math.abs(x)/.653+.45)/1.45)**2))/.950624
 for(let i=0;i<=64;i++){
  const x=.651-i*1.302/64
  shape.lineTo(x,apex(x))
 }
 shape.closePath()
 const hole=(x,y,a,b,m,octagon=false)=>{
  const t=octagon?.291:.425
  const pts=[[-t,-1],[t,-1],[1,-t],[1,t],[t,1],[-t,1],[-1,t],[-1,-t]].map(([u,v])=>[x+a*u,y+b*v])
  shape.holes.push(new T.Path(pts.map(p=>new T.Vector2(...p))))
  fill(m,pts,.002,.014)
 }
 for(let i=0;i<6;i++){
  const y=3.921+i*.254
  hole(0,y,.106,.111,'tlSky',true)
  for(const s of [-1,1]){
   hole(s*.23,y,.094,.107,s>0&&i>0&&i<5?'tlHoney':'tlRuby',true)
   if(i<5)hole(s*.432,y,.072,.108,'tlSnow')
   if(i<4)hole(s*.572,y,.038,.089,'tlRuby')
   if(i<5){
    hole(s*.114,y+.127,.064,.06,'tlJade',true)
    if(i<4)hole(s*.338,y+.127,.035,.043,'tlSnow',true)
   }
  }
 }
 for(const s of [-1,1])hole(s*.144,5.389,.102,.045,'tlSnow')
 add(new T.ExtrudeGeometry(shape,{depth:.089,bevelThickness:.004,bevelSize:.004,bevelSegments:1}),'tlSedef',0,0,-.046)
 for(const s of [-1,1]){
  box('tlEskitme',s*.666,4.317,.263,.029,1.163,.023)
  for(let j=0;j<19;j++)ball('tlYaldiz',s*.683,3.798+j*.059,.269,.008,.011,.007,5)
 }
 arch('tlEskitme',0,4.892,.262,1.308,.731,.029,.021,1)
}

function flanks(){
 for(const s of [-1,1])at(-25,0,axis-s*3.06,s===1?0:PI,()=>{
  const n=s===1
  if(n)wall('tlKalk',0,3.19,0,7.41,6.38,.41)
  else{
   for(const d of [-1,1]){
    wall('tlKalk',d*2.3,3.19,0,2.81,6.38,.41)
    box('tlKalk',d*.774,5.061,0,.244,2.638,.41)
   }
   // Carve the display recess from the stone instead of hanging a print on a flat wall.
   wall('tlKalk',0,1.871,-.177,1.792,3.742,.056)
   backing('tlKalk',2.604,.029,.895,.332,3.742,.352)
   arch('tlKalk',0,4.892,0,1.306,.732,.033,.41,1,'tlKalk',1.487)
   revzen()
   for(const d of [-1,1]){
    arch('marble',0,4.892,.208*d,1.306,.732,.114,.081,13,'tlGri')
    for(const j of [-1,1])box('marble',j*.714,4.318,d*.216,.123,1.161,.097)
    box('marble',0,3.719,d*.22,1.589,.128,.149)
   }
  }
  if(n){
   box('tlAhsap',0,3.61,.224,6.81,1.101,.042)
   fan('tlAhsap',0,4.153,.222,3.363,2.18,.039)
   for(let i=-10;i<=10;i++){
    const h=1.06+2.18*Math.sqrt(Math.max(0,1-(i/10.4)**2))
    box('tlBordo',i*.321,3.062+h/2,.251,.012,h,.016)
   }
   box('walnut',0,3.099,.278,6.94,.141,.148)
   box('brass',0,3.087,.356,6.94,.015,.016)
   face(199,-2.02,3.638,.274);face(202,-.694,3.672,.274);face(239,.546,3.701,.274)
   face(176,1.882,3.686,.274)
   face(270,0,4.886,.274)

   for(const j of [-1,1]){
    const x=j*1.903
    box('walnut',x,1.939,.253,1.359,2.079,.093)
    for(const d of [-1,1]){
     box('tlAhsap',x+d*.314,1.937,.309,.608,1.884,.076)
     for(let i=0;i<2;i++)box('inlaidWood',x+d*.314,1.488+i*.911,.356,.515,.818,.027)
     tor('brass',x+d*.106,1.931,.429,.047,.009,true,12)
    }
   }
   box('tlKalk',0,.39,.514,6.477,.57,.653)
   box('marble',0,.706,.531,6.569,.075,.754)
   block(0,.503,6.484,.677)
   // One glass guard in front of the raised stone ledge.
   box('tlCam',0,1.382,.902,6.173,1.293,.018)
   for(let j=-2;j<=2;j++)box('tlBag',j*1.545,1.382,.911,.024,1.369,.038)
   box('tlBag',0,2.065,.911,6.219,.034,.053)
  }else{
   southExhibits()
   face(172,0,3.244,.271)
   block(0,.242,1.838,.202)
  }
  light(0,3.71,1.669,n?51:58,n?0xffe5cd:0xd8ecff,1.059,n?'lamp':'window')
 })
}
for(const [k,c] of [['Ruby',0x33242a],['Sky',0x1484df],['Honey',0x91584c],['Snow',0xc0e4ff],['Jade',0x91d5da]])mat('tl'+k,c,.247,.027,'',1,k==='Ruby'?.09:k==='Honey'?.36:1.11,.89)
function canopy(){
 at(-25,0,axis,0,()=>{
  const a=3.42,b=2.792,Y=4.082,R=2.887
  for(const s of [-1,1]){
   at(0,0,s*b,s===1?PI:0,()=>arcBand('tlKalk',0,Y,.011,a,2.18,.164,.121,25,'tlGri'))
   at(s*a,0,0,-s*PI/2,()=>arcBand('tlKalk',0,Y,.066,b,2.18,.15,.13,23,'tlGri'))
   for(const j of [-1,1]){
    const surface=(u,v,delta=0)=>{
     const t=u*PI*.5,k=v*.997+.003,y=Y+2.311*Math.sqrt(k*(2-k))
     const x=s*(a+(R*sin(t)-a)*k),z=j*(b+(R*cos(t)-b)*k)
     return [x,y-delta,z]
    }
    gridSurface('gesso',32,20,surface)
    const [x,y,z]=surface(.5,.405,.069),angle=Math.atan2(-x,-z)
    at(x,y,z,angle,()=>{
     const i=(s===1?2:0)+(j===1?1:0),A=.832
     const m=new T.CircleGeometry(.393,48)
     add(m,'tldisk'+i,0,0,.029,1,1,1,A)
     add(new T.TorusGeometry(.396,.014,6,48),'tlYaldiz',0,0,.03,1,1,1,A)
    })
    cord('tlBordo',Array.from({length:38},(_,h)=>surface(h/37,.861,.02)),.012,49)
    for(let l=0;l<23;l++){
     const p=surface((l+.5)/23,.86+.045*(-1)**l,.026)
     ball('tlBordo',...p,.037,.014,.033,6)
    }
   }
  }
  lathe('gesso',0,0,0,[[2.849,6.355],[2.886,6.423],[2.929,6.48],[3.045,6.562]],72)
  tor('tlDesen',0,6.432,0,2.897,.023,false,76)
  // Four successive sections in reading order, projected onto the ellipsoid.
  for(let i=0;i<4;i++)gridSurface('khTilavet',52,9,(u,v)=>{
   const a=i*PI/2+(u-.5)*1.064,t=.153+v*.242,r=3.012*cos(t)
   return [r*sin(a),6.502+2.167*sin(t),r*cos(a),(i%2+1-u)*.5,(1-Math.floor(i/2)+v)*.5]
  })
  gridSurface('tlmadalyon',48,10,(u,v)=>{
   const r=.659*(.0001+v),a=tau*u,x=r*sin(a),z=r*cos(a)
   return [x,6.505+2.178*Math.sqrt(1-(r/3.026)**2),z,.5+x*.745,.5-z*.745]
  })
  tor('tlYaldiz',0,8.616,0,.661,.022,false,48)
  light(.08,6.97,0,77,0xffe5ca,.8)
  // Brass chain and alternating green crystal drops.
  const h=3.948
  chandelier(-.03,h,-.046,4.678)
  for(let i=0;i<28;i++){
   const a=i*tau/28,r=.366
   const x=r*cos(a)-.03,z=r*sin(a)-.046
   rod('tlKristal',[x,h-.043,z],[x,h-.312,z],.012,.033,7)
   rod('tlKristal',[x,h-.312,z],[x,h-.411,z],.033,.002,7)
  }
  tor('brass',-.03,h-.117,-.046,.361,.021)
  // The north tie terminates above the upper frame. Both ends meet solid masonry.
  rod('tlBag',[0,4.967,0],[0,5.823,-2.831],.007)
  rod('tlBag',[0,4.967,0],[0,5.823,2.831],.007)
  lathe('tlLamba',-.03,5.088,-.046,[[.001,-.161],[.196,-.066],[.228,0],[.181,.093],[.042,.156],[0,.156]],24)
  for(let i=0;i<12;i++)tor('tlBag',-.03,5.347+i*.28,-.046,.036,.006,true,12)
 })
}
export function tilavet(){
 box('runner',-25,.112,axis,6.418,.015,2.244)
 box('tlhali',-25,.124,axis,2.254,.014,6.493,0,PI/2)
 area('tilavetGiris',front)
 area('gumusKapi',doorway)
 area('tilavetSalon',()=>{flanks();canopy()})
}
