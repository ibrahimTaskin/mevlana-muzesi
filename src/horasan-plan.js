// Coordinates for the proposed Horasan installation. Dimensions in metres.
// Width, depth and height of the platforms are published. Placement is a fit
// to the current piers, projecting stone bases and door axes, not a survey.
export const platformY=.60
export const lineZ=-10.17
export const ledges=[
 {id:'ikili',x:-14.89,z:lineZ,width:4.75,depth:1.50,height:platformY},
 {id:'dortlu',x:-9.4875,z:lineZ,width:4.50,depth:1.50,height:platformY}
]
export const backWall={x:-12.25125,z:-11.01,width:10.0275,depth:.18,height:1.60,screen:1.05}
export const bases=[]
for(const [i,x] of [-16.08,-10.56,-8.46].entries()){
 for(const [row,z] of [-.338,.338].entries()){
  bases.push({group:i===0?'ikili':'dortlu',x,z:lineZ+z,width:1.83,depth:.636,row,head:-1})
 }
}
export const bowlFoot={x:-13.384,z:lineZ,radius:.575}
