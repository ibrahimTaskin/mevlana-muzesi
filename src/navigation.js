import {bakehouse,ovenRise} from './celebi-layout.js'
import {cellBays} from './hucre-plan.js'
import {matbahGround,matbahFloor,mbLocal} from './matbah-layout.js'
// A frame gives its horizontal and vertical spans at unit distance.
// Preserve the nominal angle for landscape shots and widen for portrait views.
export function frameFov(frame,aspect){
 const span=Math.max(frame[0]/aspect,frame[1])
 const fov=360/Math.PI*Math.atan(.5*span)
 return Math.min(109,Math.max(18,Math.round(fov*10000)/10000))
}
export function galleryLevel(x,z){
 // In metres. The camera stays between side rails while on the flight.
 if(z>=-16.755&&z<=-12.815&&x>13.257&&x<16.867){
  if(x<14.144||x>15.929)return null
  return 1.74+Math.min(3.55,Math.max(0,(-z-12.868)*.927))
 }
 if(x>=13.225&&x<16.853&&z< -16.755&&z>=-18.37)return 5.29
 if(x>12.387&&x<13.61&&z< -16.718&&z>=-17.807)return 5.29
 // At the two corner piers allow for a 22 cm radius. The actual walking
 // strips run behind the piers, not through the masonry.
 if(z> -28.32&&z< -26.49&&((x>9.81&&x<11.64)||(x< -1.31)))return null
 if(z> -15.01&&x<11.64&&x>9.81)return null
 if(x>=11.204&&x<=12.387&&z<=-13.836&&z>=-28.839)return 5.29
 if(x>=-3.014&&x<=11.859&&z<=-27.702&&z>=-28.841)return 5.29
 return null
}
export {basementClear} from './cellar-layout.js'
export function collisionMap(obstacles){
 const grid=new Map()
 for(const [x,z,w,d,a] of obstacles){
  const ob={x,z,w,d,c:Math.cos(a),s:Math.sin(a)}
  const dx=Math.abs(w*ob.c)+Math.abs(d*ob.s)+.43,dz=Math.abs(w*ob.s)+Math.abs(d*ob.c)+.43
  for(let i=Math.floor((x-dx)/3);i<=Math.floor((x+dx)/3);i++)for(let j=Math.floor((z-dz)/3);j<=Math.floor((z+dz)/3);j++){
   const key=i*500+j
   if(!grid.has(key))grid.set(key,[])
   grid.get(key).push(ob)
  }
 }
 return function blocked(x,z,r=.22){
  if(x< -72||x>31||z>35||(z< -59&&(x< -65.67||x> -28.83||z< -87.724)))return true
  const list=grid.get(Math.floor(x/3)*500+Math.floor(z/3))||[]
  for(const o of list){
   const dx=x-o.x,dz=z-o.z,lx=Math.max(0,Math.abs(o.c*dx-o.s*dz)-o.w),lz=Math.max(0,Math.abs(o.s*dx+o.c*dz)-o.d)
   if(lx*lx+lz*lz<r*r)return true
  }
  return false
 }
}
// The landing is above the entrance. Keep the two floors separate where they overlap.
export function masjidGallery(x,z,upper){
 const u=x+13,v=z+20.75
 // The landing continues to the north wall. The passage below stays
 // accessible independently when the visitor arrived from ground level.
 if(v>=-6.591&&v<=-5.902&&u>=-5.966&&u< -1.37){
  return 1.741+Math.max(0,Math.min(3.55,(u+5.91)*.793))
 }
 if(upper&&v>=-6.57&&v< -4.119&&u>=-1.37&&u<5.473)return 5.291
 return null
}
export function walkLevel(x,z,wasUp){
 if(wasUp||Math.abs(x+54)<6.3&&Math.abs(z-24.6)<9.1)return matbahFloor(x,z,wasUp)
 return {y:groundHeight(x,z),upper:false}
}
// Lower the visitor's eyes before passing the 1.67 m cell lintels.
export function groundHeight(x,z){
 if(x> -43&&x< -36&&z< -62.9&&z> -71){
  const [a,b,r]=bakehouse,u=(x-a)*Math.cos(r)-(z-b)*Math.sin(r),v=(x-a)*Math.sin(r)+(z-b)*Math.cos(r)
  if(Math.abs(u)<=2.755&&Math.abs(v)<=2.732)return 1.74+ovenRise+.099
  if(Math.abs(u+1.102)<.964&&v>=2.732&&v<3.794)
   return 1.74+(ovenRise+.099)*Math.min(1,(3.794-v)/.809)
 }
 if(Math.abs(x-21.17)<2.52&&Math.abs(z-12.35)<2.52){
  const dist=Math.max(Math.abs(x-21.17),Math.abs(z-12.35))
  return 1.74+.3*Math.min(1,Math.max(0,(2.39-dist)/.431))
 }
 const vx=x+40,vz=z+16.33,r=Math.hypot(vx,vz)
 if(r<5){
  const side=Math.max(Math.abs(vx),Math.abs(vz),(Math.abs(vx)+Math.abs(vz))*Math.SQRT1_2)
  const rise=Math.min(1,Math.max(0,(4.52-side)/.283))
  const a=Math.atan2(vx,vz),step=Math.PI/8,da=a-Math.round(a/step)*step
  const stool=Math.hypot(r*Math.sin(da),r*Math.cos(da)-3.973)
  const up=Math.min(1,Math.max(0,(.387-stool)/.278))
  return 1.74+.147*rise+.422*up*up*(3-2*up)
 }
 for(const {west,door} of cellBays){
  const offset=west?z-door[1]:x-door[0]
  const approach=Math.abs(west?x-door[0]:z-door[1])
  if(Math.abs(offset)<.728&&approach<1.35){
   const t=Math.min(1,(1.35-approach)/.65)
   return 1.74-.301*t*t*(3-2*t)
  }
 }
 if(x>=-18.6&&x<=-7.4&&z>=-26.85&&z<=-14.65)return 2.01
 if(x>=-28.53&&x<=-21.49&&((z> -17.371&&z< -11.212)||(z> -29.49&&z< -23.651)))return 2.312
 return 1.74+matbahGround(...mbLocal(x,z))
}