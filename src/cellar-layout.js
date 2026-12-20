// A folded flight inferred from the door, the lower corridor and the upper stair.
// The actual basement was not surveyed. Preserve its separation from the ground floor.
export const cellStair={x:-50.218,doorZ:23.154,topZ:23.802,endZ:27.422,steps:18,eyeTop:1.74,eyeBase:-2.028}
export function cellarEye(x,z){
 if(x< -50.547||x> -49.963||z>=cellStair.endZ)return cellStair.eyeBase
 const t=Math.max(0,(z-cellStair.topZ)/(cellStair.endZ-cellStair.topZ))
 return cellStair.eyeTop+(cellStair.eyeBase-cellStair.eyeTop)*t
}
export function basementClear(x,z){
 const u=x+54,v=z-27
 if(Math.abs(v)>=4.20||u<=-4.381||u>=4.274)return false
 if(Math.abs(u)<1.441)return Math.abs(v)<.45||Math.abs(u)<.67&&v>-1.113
 if(u<0)return v<3.19
 if(v>=3.19)return false
 if(v>.666)return true
 if(u<=3.011)return v> -2.88
 return u>=3.453&&u<=4.037
}
export function doorSide(x,z,basement){
 if(basement)return x>=-50.554&&x< -49.941&&z<=23.841&&z>=22.795?'exit':''
 return x>=-52.88&&x<=-51.096&&z>22.501&&z<23.861?'entry':''
}
