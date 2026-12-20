// Coordinates are in metres relative to the ground floor centre.
export const mbFrame={x:-54,z:24.6,base:.102,deck:.852,upper:4.152,foot:1.4,stairEnd:-2.125,steps:15,step:.22,run:.235,entryX:1.462}
export const mbLocal=(x,z)=>[x-mbFrame.x,z-mbFrame.z]
export function matbahGround(u,v){
 if(v>2.653&&v<=8.64&&Math.abs(u)<5.74)return .75
 if(v>=1.37&&v<=2.653&&u>=1.53&&u<=4.453){
  if(u>=2.97)return .75
  return .75*Math.min(1,Math.max(0,(v-1.37)/1.115))
 }
 if(v>=1.34&&v<=2.65&&u>4.45&&u<5.53)return .75
 return 0
}
export function matbahFloor(x,z,up){
 const [u,v]=mbLocal(x,z)
 // Main flight starts from a landing shared with the shorter seki steps.
 if(u>=2.965&&u<=4.477&&v>=-2.135&&v<=1.405){
  if(u<3.186||u>4.244)return null
  const rise=Math.max(0,Math.min(3.3,(1.4-v)*3.3/3.525))
  return {y:2.49+rise,upper:true}
 }
 if(up){
  if(u>=3.154&&u<=4.278&&v< -2.125&&v>=-5.63)return {y:5.79,upper:true}
  if(v< -3.915&&v>=-7.469&&u>=-1.615&&u<=5.188){
   if(u<2.79&&(v< -6.285||v> -4.992))return null
   if(u>=2.79&&v< -6.479)return null
   return {y:5.79,upper:true}
  }
  if(v<=1.405)return null
 }
 if(v>=1.353&&v<=2.685&&u>=2.858&&u<3.164&&v<2.34)return null
 return {y:1.74+matbahGround(u,v),upper:false}
}
