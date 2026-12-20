// Cupressus sempervirens and Platanus, Tevy v1 (CC0). See tools/servi.mjs for the offline conversion.
import * as T from 'three'
import {add,block,mat} from './geometry.js'
mat('serviDal',0xffffff,.9,0,'@cypress_bark_color')
mat('serviIgne',0xffffff,.87,0,'@cypress_leaves_color.png')

mat('cinarDal',0xffffff,.88,0,'@plane_bark_color')
mat('cinarYaprak',0xffffff,.84,0,'@plane_leaves_color.png')

// Keep the Tevy UVs and normals. Thin out complete leaf sprays, enlarging
// them about their own centres so the grove reads as foliage at a distance.
function reducedTree(parts,plane,lod){
 const [leaves,key]=parts.find(([g,k])=>k.endsWith('Yaprak')||k.endsWith('Igne'))
 const [count,span]=plane?[[0,0],[1630,1.56],[305,2.65],[70,4.05],[32,5.1]][lod]
                         :[[0,0],[1520,1.83],[328,3.33],[96,4.6],[48,5.5]][lod]
 const src=leaves.attributes,geo=new T.BufferGeometry()
 const p=new Float32Array(count*12),n=new Float32Array(count*12),uv=new Float32Array(count*8)
 const index=new Uint16Array(count*6)
 const step=src.position.count/(4*count)
 for(let i=0;i<count;i++){
  const quad=Math.floor((i+.5)*step)
  const pos=src.position.array,at=quad*12
  for(let a=0;a<3;a++){
   const j=at+a,center=(pos[j]+pos[j+3]+pos[j+6]+pos[j+9])*.25
   for(let b=0;b<12;b+=3){
    const value=center+(pos[j+b]-center)*span
    p[12*i+a+b]=a===1?Math.max(plane?4.9:.5,value):value
   }
  }
  n.set(src.normal.array.subarray(at,at+12),i*12)
  uv.set(src.uv.array.subarray(quad*8,quad*8+8),i*8)
  const j=i*4
  index.set([j,j+1,j+2,j,j+2,j+3],i*6)
 }
 geo.setAttribute('position',new T.BufferAttribute(p,3))
 geo.setAttribute('normal',new T.BufferAttribute(n,3))
 geo.setAttribute('uv',new T.BufferAttribute(uv,2))
 geo.setIndex(new T.BufferAttribute(index,1))
 if(lod===1)return [...parts.filter(([g,k])=>k!==key),[geo,key]]
 const h=plane?14:15
 const trunk=new T.CylinderGeometry(.12,plane?.65:.39,h,6).translate(0,h/2-.08,0)
 return [[trunk,parts[0][1]],[geo,key]]
}

export function readTree(buffer,species){
 const plane=species==='cinar'
 const names=plane?['cinarDal','cinarYaprak']:['serviDal','serviIgne']
 const parts=[]
 for(let cursor=0;cursor<buffer.byteLength;){
  const [id,n,count]=new Uint32Array(buffer,cursor,3)
  cursor+=12
  const g=new T.BufferGeometry()
  for(const [key,stride] of [['position',3],['normal',3],['uv',2]]){
   g.setAttribute(key,new T.BufferAttribute(new Float32Array(buffer,cursor,n*stride),stride))
   cursor+=n*stride*4
  }
  g.setIndex(new T.BufferAttribute(new Uint32Array(buffer,cursor,count),1))
  cursor+=count*4
  parts.push([g,names[id]])
 }
 const levels=[parts]
 return (x,z,height,ground=.142,stand=null)=>{
  const s=height/(plane?22.25:18.76),a=stand?.angle??(x*.91+z*.78)
  const w=stand?.width??(s*((plane?.77:.95)+.091*Math.sin(a)))
  if(!stand)block(x,z,Math.max(.35,.76*w),Math.max(.35,.76*w))
  const lod=stand?.lod??0
  levels[lod]??=reducedTree(parts,plane,lod)
  for(const [g,key] of levels[lod])add(g,key,x,ground,z,w,s,w,0,a)
 }
}

// GTAO normally replaces every surface by solid triangles. Preserve the holes
// between sprays in its normal/depth pass too, without another scene render.
export function foliageNormals(scene,pass){
 const normals=new Map(),leaves=[]
 for(const mesh of scene.children){
  const m=mesh.material
  if(!mesh.isMesh||!m.alphaTest||!m.map)continue
  if(!normals.has(m)){
   const proxy=new T.MeshNormalMaterial({side:T.DoubleSide,blending:T.NoBlending})
   proxy.allowOverride=false
   proxy.onBeforeCompile=shader=>{
    shader.uniforms.leafMap={value:m.map}
    shader.uniforms.cutoff={value:m.alphaTest}
    shader.vertexShader='varying vec2 leafUV;\n'+shader.vertexShader.replace('#include <uv_vertex>','leafUV=uv;')
    shader.fragmentShader='uniform sampler2D leafMap; uniform float cutoff; varying vec2 leafUV;\n'+
      shader.fragmentShader.replace('#include <normal_fragment_begin>','if(texture2D(leafMap,leafUV).a<cutoff) discard;\n#include <normal_fragment_begin>')
   }
   normals.set(m,proxy)
  }
  leaves.push([mesh,m,normals.get(m)])
 }
 const original=pass.render.bind(pass)
 pass.render=(...args)=>{
  for(const [mesh,,proxy] of leaves)mesh.material=proxy
  try{return original(...args)}
  finally{for(const [mesh,m] of leaves)mesh.material=m}
 }
}
