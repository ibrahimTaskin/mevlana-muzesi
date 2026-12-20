import {Vector3,MathUtils} from 'three'
import {liveFraction} from './irradiance-grid.js'
const ramp=(v,d)=>MathUtils.smoothstep(v,0,d)
// Only the nearby specular/direct accent needs a real-time light. Daylight
// through a window is entirely in the static field, independent of the view.
export function selectLighting(camera,lights){
 const {x,y,z}=camera.position
 const floor=1-ramp(y-2.7,1.2)
 const fill=floor*ramp(Math.min(x+22,5.6-x,z+11.98,-z-3.2),2.2)
 for(const light of lights){
  const a=light.pos[0]-x,b=light.pos[1]-y,c=light.pos[2]-z
  const d=light.d=a*a+b*b+c*c
  light.score=light.kind==='window'||light.kind==='ember'?0:Math.sqrt(light.power)/(3+d)
 }
 lights.sort((a,b)=>b.score-a.score)
 return fill
}

// At a 7/8 crossover both weights reach zero with a zero slope. Snapshot
// powers and order for the frame that DXR will return asynchronously.
export function shadowLights(ranked){
 const cutoff=ranked[7]?.score||0
 return ranked.slice(0,7).map(l=>{
  const weight=l.score?ramp(1-cutoff/l.score,.55):0
  return {pos:l.pos,size:l.size,tint:l.tint,power:l.power*weight*(l.yard?1:liveFraction)}
 })
}

// The eye crosses room thresholds over a 1.5 m interval. A source moving
// in/out of the seven shadow slots cannot flip the exposure of the room.
const interiors=[
 [-29,13,-30,5],[-14,-2,5,11.3],[-71,-46,12,34],[-66,-60,-43,12],
 [-66,-34,-44.2,-39],[-58,-42.25,-74.3,-64.4],[-60,-42,-85.4,-78],[-42.25,-36.6,-69.9,-64.4]
]
export function indoorBlend({x,y,z},lights,raised,inside){
 const edge=d=>ramp(d+.75,1.5)
 if(inside)return 1
 if(raised){
  const dome= Math.sqrt(14.1)-Math.hypot(x,z+8)
  return edge(Math.min(12.9-y,Math.max(dome,Math.min(x+21,-5-x,z+4,4.72-z))))
 }
 let distance=-Infinity
 for(const [x0,x1,z0,z1] of interiors){
  distance=Math.max(distance,Math.min(x-x0,x1-x,z-z0,z1-z))
 }
 if(distance>=.75)return 1
 let nearest=Infinity
 for(const l of lights)if(!l.yard)nearest=Math.min(nearest,l.d)
 return edge(Math.max(distance,Math.sqrt(14)-Math.sqrt(nearest)))
}

// Smooth local adaptation across the cookhouse, using the visible part of
// each volume. Zooming or a change of named stop never selects a correction.
const sight=new Vector3()
export function kitchenLight(camera){
 const {x,y,z}=camera.position
 if(z<3||z>40||x< -71||x> -40||y>9)return null
 const d=camera.getWorldDirection(sight)
 const fade=(lo,q,hi,h)=>ramp(q-lo,h)*ramp(hi-q,h)
 const under=fade(20,z,34,2)*fade(-60.4,x,-47.4,1.4)*ramp(.17-y,1.3)
 const high=fade(-58,x,-48,1.25)*fade(15.1,z,24.1,1.8)*ramp(y-3.8,1.16)
 const level=ramp(y+.25,1.22)*(1-ramp(y-3.4,1.12))
 const wing=fade(-56.8,x,-48.12,.92)
 const rooms=wing*fade(15.49,z,21.005,1.34)*ramp(Math.abs(x+52.54)-.91,.88)
 const court=fade(-58.3,x,-45,3.14)*fade(3,z,13.91,3.98)*ramp(d.z-.12,.63)
 const hall=fade(-60.602,x,-47.4,1.59)*fade(20.21,z,33.76,1.65)
 const raised=hall*ramp(z+3.05*d.z-24.39,3.043)
 const west=hall*ramp(-d.x-.19,.706)
 const talim=wing*fade(21.329,z,24.348,1.027)*ramp(d.z-.436,.491)
 const gain=level*(.26*raised+.38*talim+.16*west-.56*rooms-.57*court)
 return {
  bounce:Math.max(.25,1+gain-.42*under-.51*high),
  exposure:Math.pow(2,level*(.138*raised+.179*talim+.123*west-.37*rooms-.68*court)-.286*under-.39*high)
 }
}

// Adapt through each recessed doorway and the two unglazed bays.
// Positions are from the model. Blend continuously as the visitor turns.
export function arcadeLight(camera){
 const {x,y,z}=camera.position
 if(z>2&&x> -60.457)return null
 if(x> -33||x< -72||z>12.6||z< -45.6||y>6)return null
 const d=camera.getWorldDirection(sight)
 const span=(lo,q,hi,r)=>ramp(q-lo,r)*ramp(hi-q,r)
 const low=1-ramp(y-3,2)
 const west=span(-65.29,x,-60.457,.85)*span(-44.1,z,11.848,.61)
 const north=span(-56.091,x,-34.08,.85)*span(-44.082,z,-39.333,.789)
 const open=span(-10.028,z,-5.18,.937)
 const first=span(-27.68,z,12,3.22)
 const join=span(-44.102,z,-39.583,1.328)
 const level=1-ramp(d.y-.348,.555)*.753
 const room=low*level*(west*(1-open)*(.171+.829*Math.max(first,join))+north*(.914*span(-56.266,x,-51,1.212)+.186-.676*ramp(x+43.973,2.42)))
 const gate=low*west*open*(.68+.32*ramp(d.y,.84))
 const corner=span(-60.723,x,-55.77,1.915)*span(-44.318,z,-34.48,2.148)*ramp(-d.z-.31,.503)
 return {
  bounce:Math.max(.2,1+.673*room-.486*gate-.454*corner),
  exposure:Math.pow(2,.386*room-.845*gate-.626*corner)
 }
}

// The rear court has a broad open path, a shadowed arcade and compact rooms.
// Smooth lighting transitions across their real thresholds, including angled walls.
export function rearLight(camera){
 const {x,y,z}=camera.position
 if(z>=-45||x>=-26||x<=-70||y>=9)return null
 const span=(lo,q,hi,r)=>ramp(q-lo,r)*ramp(hi-q,r)
 const ground=span(-70,x,-26,5.32)*ramp(-z-45,5.68)*(1-ramp(y-4.3,4.7))
 const boundary=(u,v,w,d,a=.1651)=>{
  const dx=x-u,dz=z-v
  return span(-w,dx*Math.cos(a)-dz*Math.sin(a),w,1.364)*span(-d,dx*Math.sin(a)+dz*Math.cos(a),d,1.383)
 }
 const library=boundary(-51.1,-81.41,9.61,4.69)
 const oven=boundary(-39.36,-67.156,3.572,3.707,-.03937)
 const house=span(-58.69,x,-41.31,1.701)*span(-75.277,z,-61.185,2.371)
 const d=camera.getWorldDirection(sight)
 const entry=span(-55,x,-45,2.18)*span(-64.229,z,-51.778,2.31)*ramp(-d.z-.51,.381)
 const roof=house*ramp(d.y,.743)
 const power=ground*(.301+.133*house+.085*roof+.259*oven+.201*entry+.052*library)
 return {exposure:Math.pow(2,-power),bounce:1-.57*power}
}
