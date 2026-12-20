import {precinct} from './cevre-duvari.js'
import {gridSurface} from './decoration.js'
import {library,libraryFace} from './niyaz.js'
import {residence} from './celebi.js'
import {northwest} from './celebi-firin.js'
import {niyazX} from './kibab-layout.js'
import {waterworks} from './waterworks.js'
import {sadirvan} from './sadirvan.js'
import {cellInterior,divan} from './hucre.js'
import {cellBays} from './hucre-plan.js'
import {arcadeDoors} from './dervisan.js'
import {matbah} from './matbah.js'
import {cellar} from './cellar.js'
import {PI,tau,sin,cos,rand,at,area,ring,box,wall,light,block,cyl,tor,ball,rod,finial,shell,lathe,dome,arch,column,facade,ceiling,windowBay,survey,mat} from './geometry.js'
import {dervish,ruins} from './exhibits.js'
import {lamp,railing} from './core.js'
import {vessel,exhibit} from './halls.js'
import {gardenTombs} from './garden-tombs.js'
function fountains(){
 mat('spray',0xbbe2ed,.13,.33,'',1,.1,.62)
 sadirvan()
 waterworks()
}
function cell(i){
 area('hucre'+(i+1),()=>{
 cellInterior(i)
 if(i===1){for(let j=0;j<51;j++)rand();return}
 if(i<8||i===11||i===12){
  divan()
  if([0,1,3,4,5,6].includes(i))vessel(-.07,.448,-.066,i===0?.714:.49)
  if(i===0)for(let j=0;j<3;j++)vessel(-1.19,.104,j*.458-.319,.552)
  if(i===4||i===5)for(const s of [-1,1]){
    cyl('brass',s*.816,.449,-.471,.138,.64,.042);cyl('gold',s*.816,.808,-.471,.115,.105,.093)
    cyl('ivory',s*.816,1.006,-.471,.039,.36)
  }
  if([2,7,12].includes(i)){
   for(const s of [-1,1]){
    box('cedar',s*.167,.548,-.066,.324,.029,.432,s*.28)
    box('ivory',s*.16,.589,-.066,.316,.071,.398,s*.28)
   }
   if(i===7){
    cyl('brass',.004,.537,.246,.058,.177)
    for(let k=0;k<5;k++)rod('cedar',[0,.56,.246],[.056*k-.112,.854,.257],.007)
   }
  }
 }else{
 const scenes={8:[4,4],9:[4,1],10:[1,3],13:[0,0],14:[0,1],15:[3,3],16:[1,3]}
  const [a,b]=scenes[i];exhibit(.03,-.984,0,a,1.59);exhibit(1.023,.094,-PI/2,b,.997)
  if(i===9)for(let j=0;j<52;j++)ball('wood',-.443+.159*cos(j*tau/52),.829,-.958+.227*sin(j*tau/52),.014,.014,.014,6)
  if(i===16||i===15)lamp(-.867,2.385,-.22,.186,1.89,17)
 }
 if(i===13||i===14)box(i===13?'ivory':'gilt',-1.444,1.55,.622,.047,1.056,.64)
 dervish(i)
 })
}
mat('khNiyaz',0xffffff,.78,.08,'@kh-niyaz')
function niyaz(){
 area('niyaz',()=>at(niyazX+7.65,0,-2.888,0,()=>{
  for(const s of [-1,1]){
   box('nyKoyu',s*.956,1.829,0,.481,2.193,.103)
   for(let j=0;j<6;j++)box('nyButun',s*(.762+.078*j),1.829,.054,.074,2.172,.031)
   box('wood',s*.706,1.836,0,.094,2.257,.206)
   for(let j=0;j<3;j++)box('brass',s*.779,.924+j*.91,.076,.194,.031,.056)
  }
  box('cedar',0,.812,.026,2.474,.156,.392)
  box('wood',0,2.924,.018,2.399,.137,.291)
  box('gesso',0,3.786,.006,2.659,1.553,.104)
  box('nyYesil',0,3.884,.069,2.558,1.298,.036)
  ball('nyYesil',0,4.386,.082,1.267,.437,.022,32)
  // Arched tablet. Keep the script on one continuous face above the turban.
  gridSurface('khNiyaz',48,2,(u,v)=>{
   const t=.769+.231*Math.sqrt(Math.max(0,1-(2*u-1)**2))
   return [.688*(u-.5),3.754+.719*t*v,.149,u,t*v]
  })
  for(let j=0;j<7;j++)ball('ceGreen',0,3.398+j*.044,.133,.566-j*.021,.099,.038,24)
  for(let j=-7;j<=7;j++){
   const m=j*.059
   rod('jade',[m+.081,3.391,.168],[m-.049,3.621,.168],.008,.008,7)
  }
  ball('marble',0,3.048,.057,.813,.219,.081,32)
  for(let j=-7;j<=7;j++){
   const y=3.033+.131*(1-j*j/54)
   tor('ceGreen',j*.093,y,.142,.034,.005,true,10)
   ball('ceAzure',j*.093,y,.141,.019,.019,.006,8)
  }
  for(let i=-5;i<=5;i++)rod('iron',[i*.121,.88,0],[i*.121,2.871,0],.016)
  for(let i=0;i<8;i++){
   const y=1.04+i*.238;rod('iron',[-.688,y,.022],[.688,y,.022],.016)
   for(let j=-5;j<=5;j++)ball('nyKoyu',j*.121,y,.021,.028,.028,.028,6)
  }
  light(.18,2.953,.832,31,0xffd998,.56)
 }))
}
function back(){
 area('kitaplik',()=>at(-7.65,0,8.29,0,()=>{
 at(0,0,2.86,0,libraryFace)
 for(const s of [-1,1])at(s*5.61,0,0,s*PI/2,()=>facade(5.71,5.15,2))
 library()
 niyaz()
 }))
 residence()
 northwest()
}
export function court(){
 fountains()
 gardenTombs()
 matbah();cellar()
 // Keep the historical sequence used for the later rooms and ruins.
 for(let j=0;j<51;j++)rand()
 back();ruins()
 for(const {i,x,z,facing} of cellBays)at(x,0,z,facing,()=>cell(i))
 arcadeDoors()
 area('walls',()=>{
 precinct()
 for(const [x,z,l,a] of [[-31.18,-52.61,5.53,0],[29.1,-41.27,6,PI/2]]){
 at(x,0,z,a,()=>{
 facade(l,5.1,1,[0],'stone',.86);box('lead',0,5.18,0,l+.87,.26,1.89)
 box('belt',0,4.49,.465,l*.57,.48,.066)
 })
 }
 // Close the return at the west screen and carry the north wall up to the Pîr gate jamb.
 for(const [x,z,l,a] of [[-63.15,-44.49,6.26,0],[-66.053,-45.824,2.31,PI/2],
  [-33.94,-42.85,8.36,PI/2],[-33.94,-50.974,3.392,PI/2],
  [-28.42,-48.81,7.66,PI/2],[.35,-45,57.45,0],[29.1,-44.546,.942,PI/2]]){
 at(x,0,z,a,()=>{wall('stone',0,1.31,0,l,2.62,.54);box('cut',0,2.72,0,l,.2,.76)})
 }
 // The second opening on the Çelebiyan approach leads into the residence garden.
 at(-33.94,0,-48.154,PI/2,()=>{
  box('stone',0,2.493,0,2.25,.254,.54)
  box('cut',0,2.72,0,2.25,.2,.76)
  box('wood',0,2.31,0,2.38,.126,.612)
  for(const s of [-1,1]){
   wall('wood',s*1.079,1.128,0,.119,2.256,.616)
   box('cut',s*1.161,.163,0,.27,.332,.714)
  }
 })
 })
}