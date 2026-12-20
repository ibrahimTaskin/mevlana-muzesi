// Original clothed museum mannequins, in metres. No real person's likeness.
import * as T from 'three'
import {at,mat,ball,rod,cyl,add,PI,tau,sin,cos,block} from './geometry.js'
import {gridSurface} from './decoration.js'
mat('hcYuz',0xc48964,.785)
mat('hcYanak',0xbb7559,.795)
mat('hcTirnak',0xe2b292,.65)
mat('hcDudak',0x8e493c,.81)
mat('hcAyrik',0x542b22,.91)
mat('hcGoz',0xede1cc,.35)
mat('hcIris',0x453120,.32)
mat('hcKirpik',0x211814,.88)
mat('hcKece',0x91603a,.95)
mat('hcSerpu',0x0b4835,.938)
mat('hcSerpuIz',0x20634c,.95)
mat('hcSakal',0x302622,.97)
mat('hcKir',0x988c79,.97)
mat('hcSakalIsik',0x57463c,.954)
mat('hcKirIsik',0xc2b9a6,.968)
mat('hcHirka',0x30292a,.972)
mat('hcHirkaIc',0x1a1619,.961)
mat('hcCeket',0x332a26,.964)
mat('hcHirkaKenar',0x635247,.925)
mat('hcMintan',0xefdfc7,.955)
mat('hcKusak',0x462223,.93)
const V=p=>new T.Vector3(...p),gauss=t=>Math.exp(-t*t)
function curve(m,ps,r,n=9,radial=5){
 const path=new T.CatmullRomCurve3(ps.map(V))
 add(new T.TubeGeometry(path,n,r,radial,false),m)
}
// Chin, jaw, lower cheeks, maxilla, orbits, temples, brow and cranium.
// y, transverse radius, posterior radius, centre of front surface.
const outline=[
 [-.114,.018,.015,.074],[-.107,.037,.029,.088],[-.096,.046,.044,.093],
 [-.078,.059,.057,.092],[-.057,.067,.086,.096],[-.035,.073,.099,.094],
 [-.015,.078,.105,.093],[.005,.078,.109,.091],[.024,.077,.112,.097],
 [.053,.079,.107,.093],[.077,.072,.099,.086],[.092,.063,.091,.07],
 [.109,.046,.068,.049],[.121,.022,.034,.025],[.124,.001,.009,.002]]
function section(y){
 y=Math.min(y,.124)
 const k=Math.max(1,outline.findIndex((p,i)=>i&&p[0]>=y)),a=outline[k-1],b=outline[k]
 const t=Math.max(0,Math.min(1,(y-a[0])/(b[0]-a[0])))
 return [1,2,3].map(i=>a[i]+t*(b[i]-a[i]))
}
function skin(x,y,seed){
 const [w,,z]=section(y),c=Math.max(0,1-(x/w)**2)**.393,q=Math.abs(x)
 const socket=-.0075*gauss((q-.032)/.019)*gauss((y-.004)/.012)
 const brow=.004*gauss((q-.032)/.017)*gauss((y-.019)/.009)
 const cheek=.0045*gauss((q-.04)/.025)*gauss((y+.018)/.016)
 const nose=(.018+seed*.006)*gauss(x/.0108)*gauss((y+.011)/.031)+.016*gauss(x/.013)*gauss((y+.026)/.01)
 const cheeks=.002*gauss(x/.027)*gauss((y+.055)/.014)
 return (z+socket+brow+cheek+nose+cheeks)*c
}
function face(old,seed){
 const hair=old?'hcKir':'hcSakal',gleam=old?'hcKirIsik':'hcSakalIsik'
 cyl('hcYuz',0,-.126,-.019,.059,.112,.052,18)
 gridSurface('hcYuz',68,48,(u,v)=>{
  // Concentrate the angular samples near the eyes, nose, lips.
  const a=(u-.5)*tau-.50*sin((u-.5)*tau),y=-.114+.238*v
  const [w,d]=section(y),x=w*sin(a)
  return [x,y,cos(a)<0?d*cos(a):skin(x,y,seed)]
 })
 ball(hair,0,.012,-.056,.08,.088,.071,16)
 for(const s of [-1,1]){
  ball('hcYuz',s*.077,-.013,-.009,.015,.031,.015,12)
  ball('hcYanak',s*.082,-.013,.002,.008,.021,.005,9)
  curve('hcYuz',[[s*.078,.011,.001],[s*.088,.007,.004],[s*.088,-.014,.005],[s*.08,-.029,.006]],.0032,8)
  const b=(q,y,off)=>[q*s,y,skin(q,y,seed)+off]
  // Sclera and both eyelids share the same curved rim.
  const rim=(u,up)=>.002+(.001*(u-.5))+(up?.0042:-.0035)*sin(PI*u)
  const eye=(u,v)=>{
   const x=.018+.027*u,y=rim(u,false)*(1-v)+rim(u,true)*v
   return b(x,y,.001+.0034*sin(PI*u)*sin(PI*v))
  }
  gridSurface('hcGoz',14,4,eye)
  for(const upper of [true,false]){
   gridSurface('hcYuz',14,4,(u,v)=>{
    const y=rim(u,upper)+(upper?1:-1)*v*(.004+.0023*sin(PI*u))
    return b(.018+.027*u,y,.001+.00135*sin(v*PI))
   })
  }
  curve('hcKirpik',Array.from({length:8},(_,i)=>eye(i/7,1)),.0008,10,4)
  const iris=eye(.48,.52)
  ball('hcIris',...iris,.0043,.0043,.0014,10)
  ball('ink',iris[0],iris[1],iris[2]+.0012,.0021,.0021,.0008,8)
  ball('hcGoz',iris[0]+.0009,iris[1]+.0011,iris[2]+.00193,.0007,.00072,.00038,6)
  gridSurface(hair,18,3,(u,t)=>b(.012+.045*u,.015+.007*sin(PI*u)-.002*u+t*.006*(1-u*.8),.002))
  ball('hcYuz',s*.0117,-.031,.104,.0097,.0083,.009,11)
  ball('hcAyrik',s*.0098,-.035,.1115,.004,.0018,.0018,9)
  curve(hair,[[s*.077,.046,.017],[s*.076,.005,.011],[s*.073,-.023,.013],[s*.055,-.066,.049]],.008,8)
 }
 for(const sign of [-1,1])gridSurface('hcDudak',24,4,(u,v)=>{
  const x=(u-.5)*.052,y=-.055+.002*sin(u*PI)+v*sign*.005*sin(u*PI)
  return [x,y,skin(x,y,seed)+.003*gauss(x/.023)+.0015*sin(PI*v)]
 })
 curve('hcAyrik',[[-.021,-.055,.095],[0,-.054,.101],[.021,-.055,.095]],.00085,10)
 const whisker=(s,u,t)=>{
  const x=s*(.0003+u*.04),y=-.043-.014*u**1.41-t*(.007+.0037*u)
  return [x,y,skin(x,y,seed)+.009+.005*sin(t*PI)]
 }
 for(const s of [-1,1]){
  gridSurface(hair,19,6,(u,t)=>whisker(s,u,t))
  for(let i=0;i<5;i++)curve(i%3?hair:gleam,[whisker(s,0,i/5),whisker(s,.42,i/5),whisker(s,.78,i/5),whisker(s,1,i/5)],.00095,8,4)
 }
 // A scalloped lower silhouette, splayed cheeks and individual locks.
 function beard(u,t){
  const a=(u-.5)*PI,h=sin(a),tip=(old?.186:.132)+seed*.016
  const x=h*(.074-.035*t*t)+.002*sin(64*a+4*t)*t
  const y=-.068+.048*h*h-(tip-.063-.014*h*h)*t+.003*sin(19*a+.7)*t
  const z=.012+.091*cos(a)**.695+.022*sin(PI*t)-.004*t+.002*sin(43*a+t*3)
  return [x,y,z]
 }
 gridSurface(hair,74,12,beard)
 ball(hair,0,-.105,.056,.061,old?.061:.042,.047,14)
 for(let i=0;i<38;i++){
  const u=.022+.956*i/37
  curve(i%4===1?gleam:hair,Array.from({length:6},(_,k)=>beard(u,k/5)),.0012+.0005*cos(i*73),6,4)
 }
 // Felt cap tapers gradually and closes with a rounded top.
 const profile=[[.044,.093,0],[.052,.099,0],[.201,.086,-.014],[.268,.079,-.018],[.28,.073,-.018],[.288,.06,-.018],[.292,.024,-.018],[.294,.0002,-.018]]
 gridSurface('hcKece',40,7,(u,v)=>{
  const [y,r,z]=profile[Math.round(7*v)]
  return [r*sin(u*tau),y,z+r*1.09*cos(u*tau)]
 })
 if(old)for(let j=0;j<5;j++){
  gridSurface(j===3?'hcSerpuIz':'hcSerpu',48,7,(u,v)=>{
   const a=tau*u,r=.104-.0003*j+.006*sin(PI*v)
   return [r*sin(a),.034+.012*j+.021*v+.016*sin(a+.35*j)+.007*cos(a*2),r*1.058*cos(a)]
  })
 }else curve('hcKece',Array.from({length:42},(_,k)=>[.098*sin(tau*k/41),.052,.107*cos(tau*k/41)]),.004,46)
}

function hand(s,x,y,z,bend){
 const p=(a,b,c)=>[x+a*s,y+b-bend*c,z+c]
 ball('hcYuz',...p(0,0,.033),.038,.018,.053,11)
 ball('hcYuz',...p(-.021,.002,.033),.021,.019,.033,9)
 const thumb=[p(-.021,0,.009),p(-.046,0,.035),p(-.055,-.004,.062)]
 rod('hcYuz',thumb[0],thumb[1],.016,.011)
 rod('hcYuz',thumb[1],thumb[2],.011,.009)
 ball('hcYuz',...thumb[2],.009,.0085,.011,8)
 ball('hcTirnak',...p(-.056,.003,.062),.0065,.0018,.0076,7)
 for(let i=0;i<4;i++){
  const x=(i-1.5)*.0173,h=[.077,.083,.078,.061][i],fall=.013+.002*cos(i+2)
  const joints=[p(x*.94,.002,.051),p(x*1.06,.001,.058+.41*h),p(x*1.13,-.004,.058+.747*h),p(x*1.203,-fall,.058+h)]
  for(let k=0;k<3;k++){
   const r=.0094-.00077*k
   rod('hcYuz',joints[k],joints[k+1],r,r-.0007,8)
   ball('hcYuz',...joints[k+1],r-.00034,r-.00037,r-.0002,7)
  }
  ball('hcTirnak',...p(x*1.2,.0065-fall,.055+h),.0058,.0021,.0072,7)
 }
}
function sleeve(a,b,c,material,s){
 const path=new T.CatmullRomCurve3([V(a),V(b).lerp(V(a),.35),V(b),V(b).lerp(V(c),.28),V(c)])
 const frames=path.computeFrenetFrames(23,false)
 function sample(u,v,extra=0){
  const i=Math.round(v*23),q=path.getPointAt(i/23)
  const angle=u*tau,fold=.0037*sin(angle*8+4*v)+.0021*sin(angle*5-3*v)
  const r=.081-.047*gauss(v/.13)+.011*gauss((v-.51)/.17)+.004*sin(PI*v)-.019*v**1.9+fold+.006*sin(68*v+3*sin(angle))*gauss((v-.64)/.34)+extra
  return q.addScaledVector(frames.normals[i],r*cos(angle)).addScaledVector(frames.binormals[i],r*sin(angle)).toArray()
 }
 gridSurface(material,28,23,sample)
 for(const v of [.91,.99])curve('hcHirkaKenar',Array.from({length:29},(_,k)=>sample(k/28,v,.0007)),.0019,28,4)
 const cuff=V(c).addScaledVector(path.getTangentAt(1),.024)
 rod('hcMintan',c,cuff.toArray(),.048,.044,18)
 hand(s,...cuff.toArray(),.37)
}
export function seated(x,y,z,angle,old,number){
 const seed=(sin(52.8*number+x)*.5+.5),m=old?'hcHirka':'hcCeket'
 at(x,y,z,angle,()=>{
  block(0,0,.775,.79)
  // Raised knees and front folds are one continuous textile surface.
  gridSurface(m,84,24,(u,v)=>{
   const a=tau*u,fold=.014*sin(13*a-4*v)+.009*cos(17*a+.47*v)
   const t=Math.max(0,v-.27)/.73
   const knees=gauss((Math.abs(sin(a))-.558)/.244)*Math.max(0,cos(a))*gauss((v-.5)/.24)
   const dr=.02*sin(v*PI*4+cos(a)*2)*sin(v*PI)
   const r=.442-.292*t**.95+dr+fold*(1-.56*v)
   return [r*sin(a),.008+.354*v+.059*knees+.005*cos(a*11),r*(.862-.09*v)*cos(a)+.15*(1-t)+.038*knees]
  })
  gridSurface(m,52,24,(u,v)=>{
   const a=u*tau,h=.311+.488*v,k=gauss((v-.746)/.155)
   const r=.173+.03*k-.122*v**9
   const crease=.0083*sin(a*11+3*v)+.0041*sin(a*17+1.2*v)+.004*sin(37*v+2*a)
   return [(r+crease)*sin(a),h,(.144+.007*k-.085*v**9+crease)*cos(a)+.006+.017*v]
  })
  // Crossed inner shirt, raised coat facings and a wound waist sash.
  for(const s of [-1,1]){
   gridSurface('hcMintan',7,16,(u,v)=>{
    const x=s*(.072+.027*u)*v
    return [x,.439+.304*v-.012*u,.182-.046*v**5-.008*u]
   })
   gridSurface('hcHirkaIc',12,18,(u,v)=>{
    const x=.004+.068*v+.089*u
    return [s*x,.387+.366*v-.045*u*v,.181+.013*sin(PI*u)-.057*u*u-.023*v**4]
   })
   curve('hcHirkaKenar',[[0,.389,.186],[s*.033,.583,.186],[s*.063,.697,.174],[s*.072,.748,.159],[s*.084,.754,.066]],.0032,15)
   curve('hcMintan',[[s*.003,.438,.166],[s*.022,.561,.189],[s*.047,.665,.181],[s*.065,.739,.145],[s*.065,.759,.078]],.0075,12)
   ball(m,s*.158,.65,.038,.072,.075,.095,14)
   sleeve([s*.157,.65,.032],[s*.234,.393,.119],[s*(.204+.035*sin(seed*5+s)),.301,.297+.032*sin(seed*7+s)],m,s)
  }
  for(let k=0;k<4;k++){
   gridSurface(k===3?'hcHirkaKenar':'hcKusak',34,3,(u,v)=>{
    const a=u*tau,r=.188+.004*sin(PI*v)
    return [r*sin(a),.312+.022*k+.027*v+.008*sin(a*2+.5*k),r*.887*cos(a)+.009]
   })
  }
  at(0,.869,.063,.26*seed-.13,()=>face(old,seed))
 })
}
