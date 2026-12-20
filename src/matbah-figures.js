import * as T from 'three'
import {PI,tau,sin,cos,mat,at,rod,ball,tor,cyl,add} from './geometry.js'
mat('mbTen',0xb77a57,.78)
mat('mbSakal',0x33231e,.98)
mat('mbKir',0xbab1a0,.96)
mat('mbKece',0xa07552,.96)
mat('mbKumas',0x232328,.97)
mat('mbCeket',0x191e23,.976)
mat('mbYesil',0x04644a,.89)
mat('mbKemeri',0x652416,.89)
mat('mbGomlek',0xeee2cd,.963)
mat('mbDudak',0x854c3b,.74)
for(const name of ['mbKilim','mbPostHali','mbYastik','mbOrtu'])mat(name,0xffffff,.973,0,'@'+name)
export function drape(m,sections,folds=12,n=48){
 const points=[],uv=[],index=[]
 sections.forEach(([y,a,b,z=0,flute=.009,wave=0],j)=>{
  for(let i=0;i<=n;i++){
   const t=i*tau/n
   const q=flute*(.71*sin(t*folds-y*.807)+.47*cos((folds+3)*t+y*1.9)+.29*sin((folds*2-1)*t+.84))
   points.push((a+q)*sin(t),y+wave*cos(7*t),(b+q)*cos(t)+z)
   uv.push(i/n,j/(sections.length-1))
   if(i&&j){const v=j*(n+1)+i;index.push(v-n-2,v-n-1,v,v-n-2,v,v-1)}
  }
 })
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(points,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setIndex(index);g.computeVertexNormals()
 add(g,m)
}
function face(old,seed){
 const hair=old?'mbKir':'mbSakal'
 cyl('mbTen',0,-.115,-.018,.062,.091,.063,12)
 ball('mbTen',0,.003,0,.092,.132,.103,18)
 ball('mbTen',0,-.059,.039,.079,.064,.067,13)
 ball('mbTen',0,-.004,.103,.014,.037,.016,9)
 ball('mbTen',0,-.028,.115,.017,.013,.017,9)
 ball('mbDudak',0,-.059,.106,.025,.007,.006,10)
 ball(hair,0,.022,-.046,.094,.089,.077,14)
 for(const s of [-1,1]){
  ball('mbTen',s*.091,-.011,.002,.017,.029,.015,8)
  ball('mbGomlek',s*.036,.003,.0935,.016,.0052,.0051,8)
  ball('mbSakal',s*.035,.002,.0979,.0043,.0047,.0022,7)
  rod(hair,[s*.016,.018,.102],[s*.057,.024,.083],.006,.003)
  rod('mbTen',[s*.019,.008,.1],[s*.055,.008,.091],.003,.0035)
  rod(hair,[s*.003,-.045,.113],[s*.041,-.061,.094],.007,.009)
  rod(hair,[s*.085,.044,.028],[s*.081,-.028,.039],.018,.009,8)
  if(old||seed>.26)rod(hair,[s*.08,-.025,.034],[s*.039,-.097,.085],.012,.026)
 }
 if(old||seed>.26){
  ball(hair,0,-.099,.074,.064,.04,.047,13)
  for(let k=-6;k<=6;k++){
   const x=k*.009,tip=(old?.207:.131)-.046*(k/6)**2
   rod(hair,[x,-.092,.089+.015*cos(.38*k)],[x*.54,-tip-.012*sin(k*14),.116-.01*sin(k*3)],.014,.003,6)
  }
 }
 drape('mbKece',[[.042,.107,.112,0,.0004],[.056,.112,.115,0,0],[.283,.086,.09,-.024,.0005],[.297,.073,.074,-.025,.001],[.301,0,0,-.025,0]],9,26)
 if(old)for(let i=0;i<4;i++)tor('mbYesil',0,.057+.012*i,0,.113-.001*i,.011,false,20)
}
function hand(a,d){
 const [x,y,z]=a
 ball('mbTen',x,y,z,.038,.021,.055,9)
 rod('mbTen',[x-d*.027,y,z-.017],[x-d*.051,y-.009,z+.021],.012,.009)
 for(let j=0;j<4;j++){
  const dx=(j-1.5)*.0164,h=.088-Math.abs(j-1)*.005
  rod('mbTen',[x+dx,y,z+.021],[x+dx*1.19,y-.009,z+h],.009,.006,6)
 }
}
export function person(x,y,z,angle,pose='sit',older=false){
 const turn=pose==='sema',cook=pose==='cook',read=pose==='read',up=turn||cook
 const seed=(1+sin(x*1.381+z*3.73))*.5
 const coat=turn?'mbYesil':older||seed>.53?'mbKumas':'mbCeket'
 const h=up?.966:.298,H=h+.526+seed*.039
 at(x,y,z,angle,()=>{
  if(up){
   for(const s of [-1,1]){
    const dx=s*(turn?.07:.138)
    ball('leather',dx,.045,.043,.067,.052,.129,9)
    rod('mbKumas',[dx,.062,.009],[s*.096,.623,0],.071,.119,10)
   }
   drape(coat,[[.165,turn?.642:.273,turn?.595:.27,0,turn?.039:.018,.019],[.302,turn?.541:.269,turn?.503:.242,0,.035,.013],[.625,turn?.291:.211,turn?.31:.221,0,.024],[.91,.157,.148,0,.011],[h,.16,.139,0,.008]],17,76)
  }else{
   drape(coat,[[.014,.433,.392,.05,.043,.011],[.052,.387,.348,.053,.044],[.146,.312,.267,.04,.021],[.223,.203,.188,.022,.016],[h,.166,.149,.017,.013]],13,52)
   for(const s of [-1,1])ball(coat,s*.1719,.136,.183,.159,.127,.197,11)
  }
  drape(coat,[[h-.027,.166,.159,.011],[h+.109,.163,.147,.014],[H-.154,.21,.155,.046],[H-.079,.213,.123,.052],[H-.024,.162,.091,.061],[H,.071,.083,.055]],11,36)
  for(const s of [-1,1]){
   rod('mbGomlek',[s*.037,H,.113],[s*.011,h+.113,.174],.039,.025,10)
   rod(coat,[s*.085,H-.002,.126],[s*.039,h+.117,.177],.024,.02,10)
  }
  for(let i=0;i<3;i++)drape(read||cook?'mbKemeri':'mbCeket',[[h+i*.027,.176,.165,.012,.004],[h+.034+i*.027,.178,.164,.012,.004]],8,24)
  at(0,H+.088,.087+.03*(read?1:0),seed*.299-.151,()=>face(older,seed))
  for(const s of [-1,1]){
   const m=read||cook?'mbGomlek':coat
   const a=[s*.182,H-.128,.06],b=turn?[s*.237,H-.395,.11]:[s*.249,H-.405,.171]
   const c=turn?[-s*.143,H-.132,.239]:cook?[s*.078,h+.423,.421]:read?[s*.126,.209,.398]:[s*.198,.375,.435]
   ball(m,...a,.083,.108,.09,10)
   rod(m,a,b,.074,.093,11)
   ball(m,...b,.099,.089,.093,10)
   rod(m,b,c,.079,.061,12)
   if(turn){
    rod('mbTen',c,[-s*.204,H-.076,.215],.032,.022)
    for(let i=0;i<4;i++)rod('mbTen',[-s*.188,H-.096+.012*i,.218],[-s*.233,H-.061+.011*i,.2],.007,.005,6)
   }else hand(c,s)
  }
 })
}
