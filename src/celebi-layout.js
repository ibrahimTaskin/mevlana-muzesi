// Pitch fits and residuals are in docs/qa/ce-plan.json. Coordinates in metres.
// The drawing has no survey scale. Do not use these values as field dimensions.
export const home=[-50.05,-68.2,-.03937]
export const oldKitchen=[-51.1,-81.41,.1651]
// 2024 south facade and Kar fig. 4.29. Mate wall faces, align slopes with the house.
const [east,,south]=place(home,7.61+.407/2+.324/2+2.751,.622,0)
export const bakehouse=[east,south,home[2]]
export const ovenRise=.309
export const well=[-54.801,-55.753]
export function place([x,z,a],u,v,y){
 return [x+u*Math.cos(a)+v*Math.sin(a),y,z-u*Math.sin(a)+v*Math.cos(a)]
}
export const roomCentres=[[-5.09,2.25],[-5.09,-3.57],[5.09,2.25],[5.09,-3.57]].map(([x,z])=>place(home,x,z,1.751))
export const sofa={pos:place(home,0,3.047,1.756),target:place(home,.135,-4.172,2.114),fov:69}
export const sf={halfX:7.61,halfZ:5.818,partition:2.572,divide:-1.352,front:3.622,height:4.687}
