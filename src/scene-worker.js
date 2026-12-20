import {readDistrict} from './konya.js'
import {readTree} from './servi.js'
import {patches} from './yaprak.js'
import {finish,materials,lights,obstacles,waters,blockers} from './geometry.js'
import {museum} from './core.js'
import {halls} from './halls.js'
import {court} from './court.js'
import {garden} from './garden.js'
async function loadDistrict(){
 const res=await fetch('/models/konya.bin')
 if(!res.ok)throw Error('Konya çevre modeli yüklenemedi')
 const stream=res.body.pipeThrough(new DecompressionStream('gzip'))
 return readDistrict(await new Response(stream).arrayBuffer())
}
self.onmessage=async e=>{
 try{
  const [city,...trees]=await Promise.all([loadDistrict(),...['servi','cinar'].map(async name=>{
   const tree=await fetch('/models/'+name+'.bin')
   if(!tree.ok)throw Error('Ağaç modeli yüklenemedi')
   return readTree(await tree.arrayBuffer(),name)
  })])
  const lightMode=e.data.lightMode
  // The district palette is registered before the first material message.
  // Catch additions made during geometry generation before transferring the model.
  museum();halls();court()
  const announced=new Set(Object.keys(materials))
  self.postMessage({materials})
  garden(...trees,city,lightMode)
  const transfer=[]
  const chunks=finish().map(({geo,material,group})=>{
   if(!announced.has(material))throw Error('Eksik yüzey malzemesi: '+group+'/'+material)
   const pos=geo.attributes.position.array,norm=geo.attributes.normal.array,uv=geo.attributes.uv.array
   let idx=geo.index.array
   if(material.startsWith('leaf')&&idx.length>200000&&lightMode){
    // Keep each surviving quad intact on smaller devices.
    const count=Math.floor(idx.length/24)*6
    const attribs=[pos,norm,uv]
    for(let j=0;j<count/6;j++){
     for(let a=0;a<3;a++){
      const stride=a===2?8:12
      attribs[a].copyWithin(j*stride,j*stride*4,j*stride*4+stride)
     }
    }
    idx=idx.slice(0,count)
    const p=pos.slice(0,count*2),n=norm.slice(0,count*2),t=uv.slice(0,count/6*8)
    transfer.push(p.buffer,n.buffer,t.buffer,idx.buffer)
    return {group,material,pos:p,norm:n,uv:t,idx}
   }
   if(group==='koru'||group==='bahce'&&(/^(servi|cinar)/.test(material)||material.startsWith('leaf')&&idx.length>180000)){
    const p=patches(pos,idx,group==='koru'?78:15)
    transfer.push(pos.buffer,norm.buffer,uv.buffer,p.idx.buffer)
    return {group,material,pos,norm,uv,...p}
   }
   transfer.push(pos.buffer,norm.buffer,uv.buffer,idx.buffer)
   return {group,material,pos,norm,uv,idx}
  })
  self.postMessage({chunks,lights,obstacles,waters,blockers},transfer)
 }catch(error){
  self.postMessage({error:error.message})
 }
 self.close()
}
