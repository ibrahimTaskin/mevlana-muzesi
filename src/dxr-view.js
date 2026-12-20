import {Vector3} from 'three'
const v=new Vector3()
// Pixel (0,0) is at the lower left in the DXR buffer and in WebGL.
export function cameraPacket(camera,lights,id,w,h,direction){
 const data=new Float32Array(48),s=Math.tan(camera.fov*Math.PI/360)
 data.set(camera.position.toArray(),0);data[3]=w
 data.set(v.set(0,0,-1).applyQuaternion(camera.quaternion).toArray(),4);data[7]=h
 data.set(v.set(1,0,0).applyQuaternion(camera.quaternion).multiplyScalar(s*camera.aspect).toArray(),8);data[11]=id
 data.set(v.set(0,1,0).applyQuaternion(camera.quaternion).multiplyScalar(s).toArray(),12)
 for(let i=0;i<7;i++){data.set(lights[i].pos,16+4*i);data[19+i*4]=lights[i].size}
 if(direction)data.set(direction,44)
 return data
}
