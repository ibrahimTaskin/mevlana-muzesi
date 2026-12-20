import {PI,area,at,wall,box,facade,arch,rod,light,windowBay} from './geometry.js'
// Ground access is from the eastern garden only. Upper opening at the second bay.
export function eastAnnex(){
 area('mahfil',()=>{
  at(13,0,-20.75,PI/2,()=>{
   for(let j=0;j<5;j++)at((j-2)*3.5,0,0,0,()=>{
    if(j!==1)return facade(3.5,12.85,1)
    wall('stone',0,1.818,0,3.501,3.636,.5)
    for(const s of [-1,1])box('stone',s*1.283,8.243,0,.941,9.214,.5)
    box('stone',0,9.446,0,1.667,6.815,.5)
    arch('cut',0,5.597,0,1.631,.443,.163,.571,1,'cut',.457)
    for(const s of [-1,1])box('wood',s*.821,4.631,0,.071,2.021,.591)
    box('cut',0,12.68,0,3.53,.26,.74)
   })
  })
  // The outer wall follows the projecting stairwell seen in the 2025 section photos.
  box('slab',15.054,.016,-14.468,4.25,.151,8.738)
  for(const z of [-18.801,-10.191])wall('stone',15.051,3.981,z,4.426,7.962,.414)
  wall('stone',12.989,3.981,-11.041,.49,7.962,2.156)
  at(17.079,0,-11.774,PI/2,()=>facade(3.17,7.971,1,[0],'stone',.409))
  at(17.079,0,-16.089,PI/2,()=>{
   facade(5.461,7.971,1,[],'stone',.41,4.32,1.37,1.691)
  })
  box('wood',15.101,7.92,-14.469,4.369,.201,8.847)
  box('lead',15.101,8.13,-14.469,4.662,.263,9.104)
  for(let i=0;i<19;i++){
   const z=-13.005-i*.202,y=.082+(3.553/19)*(i+1)
   box('ashlar',15.037,y/2,z,2.276,y,.218)
   box('marble',15.037,y,z,2.317,.031,.223)
   for(const s of [-1,1]){
    const x=15.036+1.135*s
    rod('iron',[x,y,z],[x,y+.881,z],.019)
    if(i%2===0)rod('iron',[x,y+.897,z],[x,y+.713,z+.189],.014)
   }
  }
  for(const s of [-1,1]){
   const x=15.036+1.135*s
   box('lime',x+ s*.34,1.818,-14.823,.644,3.631,3.879)
   rod('wood',[x,1.08,-12.895],[x,4.629,-16.746],.046)
  }
  box('slab',15.041,1.8,-17.723,3.814,3.612,1.986)
  box('wood',14.857,3.605,-17.733,4.878,.063,1.991)
  light(15.208,5.962,-16.04,177,0xffefd7,1.07)
  light(15.358,3.181,-11.812,117,0xffe6bb,.753)
  for(const pos of [[11.76,-17.14],[11.76,-24.17],[6.11,-28],[-1.12,-28]])light(pos[0],6.26,pos[1],49,0xffe0b1,.58)
 })
}
