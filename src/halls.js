import {chains} from './askilar.js'
import {galleries} from './mahfil.js'
import {mescit} from './mescit.js'
import {semaRoof,danceFloor} from './sema.js'
import {eastAnnex} from './east.js'
import {PI,at,area,box,wall,cyl,tor,ball,rod,arch,archBay,facade,survey} from './geometry.js'
import {lamp} from './core.js'
export function vessel(x,y,z,s=1,m='copper'){
 at(x,y,z,0,()=>{
 cyl(m,0,.06*s,0,.25*s,.12*s,.18*s);ball(m,0,.24*s,0,.33*s,.185*s,.33*s)
 cyl(m,0,.389*s,0,.32*s,.092*s,.073*s);ball('gold',0,.48*s,0,.041*s)
 for(const side of [-1,1])tor('brass',side*.336*s,.28*s,0,.084*s,.017*s,true,12)
 })
}
export function exhibit(x,z,rot,type=0,w=1.66){
 at(x,0,z,rot,()=>{
 wall('wood',0,.388,0,w,.773,.79);box('jade',0,.78,0,w,.026,.8)
 box('casePane',0,1.32,0,w,1.07,.78)
 for(const s of [-1,1])for(const t of [-1,1])box('brass',s*(w/2-.01),1.31,t*.39,.029,1.08,.029)
 box('brass',0,1.87,0,w+.05,.072,.82)
 box('milk',0,1.821,.24,w-.14,.025,.036)
 box('trim',.36,.819,.32,.25,.025,.11,0,0,.5)
 switch(type%5){
 case 0: for(const s of [-1,1]){box('wood',.147*s,.99,0,.049,.615,.26,s*.82);box('ivory',.176*s,1.2,0,.37,.1,.57,s*.22)}
 break
 case 1:vessel(0,.8,0,1.29,'brass');break
 case 2: for(const s of [-1,1]){ball('wood',.23*s,1.06,0,.15,.23,.14);rod('cedar',[.23*s,1.18,0],[.23*s,1.7,0],.035)}
 for(let j=-3;j<=3;j++)rod('gold',[j*.039,.88,.24],[j*.039,1.51+j*.037,.24],.015)
 break
 case 3:for(const s of [-1,1]){
 cyl('brass',.28*s,1.05,0,.138,.53,.038);cyl('gold',.28*s,1.298,0,.05,.12,.12);cyl('ivory',.28*s,1.479,0,.043,.26)}
 break
 case 4:cyl('felt',0,1.198,0,.27,.72,.208)
 for(let j=0;j<6;j++)ball('jade',0,.94+j*.041,0,.35-.01*j,.065,.35-.01*j)
 }
 })
}
export function halls(){
 eastAnnex()
 area('semahane',()=>{
 at(4.25,0,-20.75,0,()=>{
 box('cedar',0,.011,0,17.5,.13,17.5)
 danceFloor()
 survey.semahane.dims=[17.5,17.5]
 at(0,0,-8.75,PI,()=>facade(17.5,12.85,5))
 // The east wall and upper entrance are built together in eastAnnex().
 box('whiteAshlar',-8.75,12.185,0,.56,1.39,17.51)
 at(0,0,8.75,0,()=>{
 // The two openings meet at the existing pier (4.25,-12).
 archBay('smBirlesim',-4.25,5.13,0,8.5,6.96,3.1,7.77,1.22)
 // Terminate inside the existing 1.49 m pier at x = -4.25.
 // The former 25 mm projection broke through its decorated east side.
 wall('smKoseSiva',-8.225,6.44,0,.89,12.88,.59)
 })
 for(const a of [0,PI/2,PI,3*PI/2])at(0,0,0,a,()=>{
 const w=a%PI===0?11.57:11.93,half=w/2+.69,depth=(a%PI===0?11.93:11.57)/2+.69
 wall('gesso',-half,3.82,depth,1.38,7.64,1.38)
 box('marble',-half,.25,depth,1.65,.51,1.65)
 box('knotwork',-half,7.53,depth,1.76,.34,1.76)
 arch('gesso',0,7.63,depth,w,4.69,.73,1.29,1,'gesso',5.26)
 arch('darkCedar',0,7.63,depth-.677,w,4.69,.061,.065)
 lamp(4.59,3.71,4.59,.43,8.97,99)
 })
 // Leave the northwest stage and the arch axes open. Objects stand for
 // display types, not a claim about the present arrangement.
 for(let j=0;j<3;j++)exhibit(1.357+j*1.737,-6.43,0,j)
 for(let j=0;j<4;j++)exhibit(6.556,[-4.566,-1.947,1.922,4.437][j],-PI/2,j+2)
 for(let j=0;j<2;j++)exhibit(-7.878,2.207+j*1.818,PI/2,j+3)
 })
 galleries()
 chains()
 semaRoof()
 })
 mescit()
}
