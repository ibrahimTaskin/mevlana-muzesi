import {hallRoof} from './kursun.js'
import * as T from 'three'
import {mat,PI,sin,cos,tau,at,ring,area,box,tor,rod,ball,cyl,shell,add,ceiling,light,arch} from './geometry.js'
import {gridSurface} from './decoration.js'
import {chandelier} from './tilavet.js'
for(const m of ['saf','masjidCeiling','redCrest','crownBand','arcBrick','mihrabVerse','divineName','prophetName','hu'])mat(m,0xffffff,m==='mihrabVerse'?.49:.84,0,'@'+m)
mat('khKursi',0xffffff,.8,.03,'@kh-kursi')
mat('khMahbub',0xffffff,.78,.07,'@kh-mahbub')
mat('masjidPane',0xffffff,.79,0,'@revzen',1,.92)
mat('plasterFrame',0xefe9cf,.7)
mat('coolMarble',0x85919b,.41,.07,'marble_01',1.72)
mat('ironLamp',0x30261e,.45,.72)
mat('smokeGlass',0xc2d7dc,.119,.31,'',1,0,.25)
mat('rubyGlass',0xb86c61,.245,.26,'',1,.17,.83)
mat('agedOchre',0x99583c,.85)
mat('whiteAshlar',0xf1e9d9,.88,0,'white_plaster_02',2.68)
const high=11.44
// Shape of the masonry arches, also used for the first course of each pendentive.
const rise=u=>Math.sqrt(Math.max(0,1-((Math.abs(u)+.45)/1.45)**2))/.950624
function intrados(w,d){
 gridSurface('arcBrick',96,6,(u,v)=>[w*(u-.5),6.44+4.811*rise(u*2-1),d-.69+.94*v,8*u,v])
 arch('agedOchre',0,6.44,d-.699,w,4.8,.057,.039)
 arch('gesso',0,6.44,d-.722,w+.146,4.855,.043,.036)
}
function haunch(sx,sz){
 function point(u,v){
  const a=u*PI/2,x=sin(a),z=cos(a),ratio=1/Math.max(x,z)
  const bottom=6.44+4.781*rise(Math.min(x,z)*ratio)
  const r=1-(1-v)**1.5
  return [sx*x*((1-r)*6.307*ratio+r*5.767),bottom+(high-bottom)*v,sz*z*((1-r)*6.755*ratio+r*5.767),u,v]
 }
 gridSurface('gesso',48,16,point)
 for(const v0 of [.019,.048])gridSurface('agedOchre',48,1,(u,v)=>{
  const [x,y,z]=point(u,v0+.013*v);return [x*.998,y,z*.998]
 })
 // Align the entire frame and painted face to the tangent of the pendentive.
 const [x,y,z]=point(.5,.46)
 const [a,b,c]=point(.5,.461)
 const pitch=Math.atan2(Math.hypot(a-x,c-z),b-y)
 at(x*.984,y,z*.984,Math.atan2(-x,-z),()=>{
  for(let i=0;i<2;i++)tor(i?'brass':'agedOchre',0,0,.012,.548-i*.115,.036,true,40)
  for(let i=0;i<24;i++){const a=i*PI/12;box('agedOchre',.61*sin(a),.61*cos(a),.014,.082,.173,.041,a)}
  ball('agedOchre',0,0,0,.456,.456,.054,20)
  const name=sx<0?(sz>0?6:7):(sz<0?0:1)
  add(new T.CircleGeometry(.445,64),'hoAd'+name,0,0,.059)
  tor('gold',0,0,.06,.446,.011,true,44)
 },pitch)
}
export function windowTrim(width,height,y,z,blind=false){
 const w=width,h=height
 if(!blind){
  box('masjidPane',0,y,z,w,h,.032)
  // Diagonal slats are clipped to the opening before creating the rods.
  for(const s of [-1,1])for(let i=-10;i<=10;i++){
   const a=i*w/6
   const low=Math.max(-h/2,-w/2-a),high=Math.min(h/2,w/2-a)
   if(high-low>.018)rod('plasterFrame',[s*(low+a),y+low,z+.047],[s*(high+a),y+high,z+.047],.018,.018,5)
  }
 }else box('gesso',0,y,z,w,h,.05)
 for(const sign of [-1,1]){
  box('crownBand',sign*(w/2+.074),y,z+.054,h+.22,.152,.026,sign*PI/2)
  box('agedOchre',sign*(w/2+.178),y,z+.055,.024,h+.36,.024)
  box('agedOchre',0,y+sign*(h/2+.166),z+.055,w+.383,.028,.021)
  box('crownBand',0,y+sign*(h/2+.064),z+.05,w+.302,.129,.024)
 }
 arch('agedOchre',0,y+h*.416,z+.077,w-.054,.126,.034,.019)
 box('redCrest',0,y+h*.5+.492,z+.018,w+.367,.671,.021)
}
function octagon(){
 const a=5.803,b=6.28,half=Math.tan(PI/8)
 for(let j=0;j<8;j++)at(0,high,0,j*PI/4,()=>{
  const w=b*half*2,r=5.744
  // Octagonal masonry outside, round plaster lining inside.
  for(const s of [-1,1]){
   box('stone',s*(w+.98)/4,1.442,b,(w-.98)/2,2.898,.29)
   box('cut',s*.513,1.486,6.019,.076,1.611,.943)
   for(let k=0;k<10;k++)box('agedOchre',s*(w+.98)/4,.153+k*.283,b+.151,(w-.98)/2,.031,.023)
  }
  for(const [y,h] of [[.374,.751],[2.567,.681]])box('stone',0,y,b,.985,h,.29)
  const beta=Math.asin(.49/a)
  gridSurface('gesso',16,3,(u,v)=>{
   const q=beta+u*(PI/4-2*beta)
   return [a*sin(q),2.9*v,a*cos(q)]
  })
  for(const [y,h] of [[.374,.751],[2.567,.681]])box('gesso',0,y,5.82,1.03,h,.082)
  for(const z of [5.785,6.418])box('glass',0,1.486,z,.931,1.492,.019)
  at(0,0,r,PI,()=>windowTrim(.927,1.491,1.486,0))
  for(let i=-2;i<=2;i++)for(let k=0;k<8;k++)tor('trim',i*.176,.884+k*.17,6.446,.074,.013,true,9)
  arch('trim',0,2.244,6.426,1.064,.37,.097,.079)
  for(let k=0;k<4;k++)box(k===3?'zinc':'cut',0,2.761+k*.078,b+.12+k*.034,w+.19+k*.046,.087,.246)
 })
 // Read from right to left around the inner drum, with no repeated words.
 for(let i=0;i<4;i++)gridSurface('khKursi',48,1,(u,v)=>{
  const a=PI/2*(i+u)
  return [5.732*sin(a),high-.07+.409*v,5.732*cos(a),1-u,(3-i+v)/4]
 })
 for(const y of [high-.083,high+.36,high+2.843])tor('agedOchre',0,y,0,5.743,.033,false,128)
 hallRoof(high,true)
 const g=new T.SphereGeometry(1,112,48,0,tau,0,PI/2)
 const {position,uv}=g.attributes
 for(let i=0;i<position.count;i++)uv.setXY(i,.5+.492*position.getX(i),.5+.492*position.getZ(i))
 add(g,'masjidCeiling',0,high+2.862,0,5.807,4.034,5.807)
}
function bowls(){
 for(const y of [4.04,6.294]){
  const r=y>5?4.69:4.21,n=y>5?20:28
  tor('ironLamp',0,y+.07,0,r,.015,false,96)
  ring(n,r,()=>{
   rod('ironLamp',[0,.02+y,0],[0,10.67,0],.004,.004,4)
   ball('brass',0,y+.08,0,.039,.072,.039,8)
   for(const s of [-1,1])rod('ironLamp',[0,y+.037,0],[s*.137,y-.498,0],.004,.004,4)
   gridSurface('smokeGlass',20,8,(u,v)=>{
    const d=.144*sin(v*1.629);return [sin(tau*u)*d,y-.501-.128*cos(v*1.629),cos(tau*u)*d]
   })
   tor('brushed',0,y-.491,0,.145,.01,false,20)
   tor('brass',0,y-.619,0,.055,.008,false,16)
  })
 }
 chandelier(0,5.025,0,12.344)
 ring(10,.498,()=>{
  for(let k=0;k<5;k++)ball(k%2?'prism':'rubyGlass',0,5.53-.053*k,.036*k,.032,.037,.032,8)
 })
 light(0,10.664,0,629,0xfff2df,2.747)
 for(const x of [-3.92,3.92])light(x,5.258,3.558,157,0xfff1dd,1.946)
 light(-4.702,4.134,-3.818,98,0xe0edff,1.27,'window')
}
export function masjidRoof(){
 area('mesKasnak',()=>{
  ceiling(0,high,0,16.96,17.5,5.76,'stone')
  for(const sx of [-1,1])for(const sz of [-1,1])haunch(sx,sz)
  for(let j=0;j<4;j++)at(0,0,0,j*PI/2,()=>{
   const d=j%2?6.4:6.85,w=j%2?13.51:12.614
   arch('gesso',0,6.44,d+.305,w,4.82,.67,1.822,1,'gesso',5.05)
   intrados(w,d+.608)
  })
  octagon()
 })
 area('mesKandil',bowls)
}
