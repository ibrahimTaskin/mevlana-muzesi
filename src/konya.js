import * as T from 'three'
import {add,area,mat,box} from './geometry.js'

// The browser and the native ray tracer consume the same evaluated Blender data.
// A flat face has three or four separate corners, in millimetres, Y up and +Z south.
export function readDistrict(buffer){
 const view=new DataView(buffer),end=8+view.getUint32(4,true)
 if(view.getUint32(0)!==0x4b4e5931||end%4||end>buffer.byteLength)throw Error('Konya model sürümü geçersiz')
 const data=JSON.parse(new TextDecoder().decode(new Uint8Array(buffer,8,end-8)))
 const color=new T.Color()
 for(const [key,rgb] of Object.entries(data.colors)){
  const metal=key==='kentKursun'||key==='kent18'||key==='mahalle13',glass=key==='kentCam'
  if(['kent11','kent12','kent13'].includes(key)){
   mat(key,({kent11:0x9bcb73,kent12:0xb4d088,kent13:0x789f60})[key],.94,0,'grass_ground',7.4)
  }else if(key==='kent0'||key==='kent1'){
   mat(key,key==='kent0'?0xfff2dd:0xded7c8,.8,0,'stone_tiles_02',5.8)
  }else mat(key,color.fromArray(rgb).getHex(),glass?.27:metal?.54:.86,glass?.18:metal?.36:0)
 }
 let cursor=end
 const faces=data.batches.map(([key,n,count])=>{
  const mm=new Int32Array(buffer,cursor,n*count*3)
  cursor+=mm.byteLength
  return {key,n,count,mm}
 })
 if(cursor!==buffer.byteLength)throw Error('Konya model boyutu geçersiz')
 return {faces,trees:data.trees}
}
function streets({key,n,count,mm}){
 // Match the site's existing floor opening over the cellar stairs.
 if(key==='kent14'){
  for(const [x1,x2,z1,z2] of [[-630,-71,-790,730],[31,630,-790,730],[-71,31,-790,-89],[-71,31,35,730]]){
   box(key,(x1+x2)/2,-.18,(z1+z2)/2,x2-x1,.22,z2-z1)
  }
  return
 }
 const geo=new T.BufferGeometry()
 const positions=Float32Array.from(mm,v=>v*.001)
 const uv=new Float32Array(n*count*2)
 const index=new Uint32Array(count*(n-2)*3)
 for(let i=0,k=0;i<count*n;i+=n){
  index[k++]=i;index[k++]=i+1;index[k++]=i+2
  if(n===4){
   index[k++]=i;index[k++]=i+2;index[k++]=i+3
   if(key==='kentCam'){
    uv[i*2+2]=uv[i*2+4]=uv[i*2+5]=uv[i*2+7]=1
   }
  }
 }
 geo.setAttribute('position',new T.BufferAttribute(positions,3))
 geo.setAttribute('uv',new T.BufferAttribute(uv,2))
 geo.setIndex(new T.BufferAttribute(index,1))
 geo.computeVertexNormals()
 add(geo,key)
}
export function district(data,cypress,plane,lightMode){
 area('ufuk',()=>{
  data.faces.forEach(streets)
  // Close the gap between the film's projecting lead ribs and the shorter
  // roof of the walkable library. Keep its cornice and interior untouched.
  box('kentKursun',-7.64,5.295,9.35,12.91,.104,8.05)
 })
 area('koru',()=>{
  for(const [species,x,z,h,y,angle,width] of data.trees){
   // Use a fixed level of detail by distance from the visitor area, so the
   // silhouettes and the ray-traced shadows do not pop as the camera turns.
   const d=Math.hypot(Math.max(0,-66-x,x-29),Math.max(0,-46-z,z-33))
   const lod=d<3?0:d<18&&h>6?1:d<62&&h>5?2:3
   const plant=species?cypress:plane
   plant(x,z,h,y,{angle,width,lod:lightMode?Math.min(4,lod+1):lod})
  }
 })
}
