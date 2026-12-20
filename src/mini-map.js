import {plots,bedTrees,memorials} from './avlu-plan.js'
import {eastRows,walnutSite} from './dogu-layout.js'
import {areaName} from './konum.js'
import {westRows} from './kibab-layout.js'

// Plan coordinates are metres in the same x,z frame as collisionMap.
// North is -Z. Build the floor plan once, then only pan it and rotate the pointer.
const round=v=>+v.toFixed(2)
function walls(obstacles){
 return obstacles.map(([x,z,w,d,a])=>{
  const c=Math.cos(a),s=Math.sin(a)
  return 'M'+[[-w,-d],[w,-d],[w,d],[-w,d]].map(([u,v])=>
   round(x+c*u+s*v)+' '+round(z-s*u+c*v)).join('L')+'Z'
 }).join('')
}
const beds=Object.values(plots)
const courtyards='M-66 -88H-28V-45H29V27L-34 34H-61V20H-70V12H-66Z'
const floors='M-29 -12H-21V-30H13V-18H17V-11H13V5H-2V11H-13V5H-21V-4H-29Z M-65 -44H-34V-39H-60V12H-65Z M-70 12H-58V19H-70Z M-61 16H-47V34H-61Z M-57.4 -74.3L-42.2 -73.7L-42.7 -62L-57.9 -62.7Z M-60 -83.3L-43.3 -86L-42.2 -79.5L-58.9 -76.8Z M-42.3 -70L-36.4 -69.8L-36.6 -64.1L-42.5 -64.3Z'
const pillars=[[-13,-21,5.7],[4.25,-21,6.56],[0,0,3.4],[0,-8,3.4],[-28.8,6.4,3.1],[-28.8,16.38,3.45],[-43,23,3.53],[-16.6,8,2.83]]
const trees=bedTrees
function drawing(obstacles,waters){
 const platform=([,,w,d])=>w>1.4&&d>1.4
 const plotObstacles=new Set(beds.map(([x,z])=>x+' '+z))
 obstacles=obstacles.filter(([x,z])=>!plotObstacles.has(x+' '+z))
 const tombs=[...eastRows,...westRows,walnutSite].map(({x,z,w,d})=>[x,z,w*.41,d*.33,0])
 return `<path fill="#45524a" d="${courtyards}"/>
 <path fill="#1f3835" d="${floors}"/>
 <g stroke="#89977a" stroke-width=".17" fill="#264e41">${beds.map(([x,z,w,d])=>`<rect x="${x-w/2}" y="${z-d/2}" width="${w}" height="${d}" rx=".4"/>`).join('')}</g>
 <g fill="none" stroke="#e6dac0" stroke-opacity=".34" stroke-width=".16">${pillars.map(([x,z,r])=>`<circle cx="${x}" cy="${z}" r="${r}"/>`).join('')}</g>
 <g fill="#2c6850" stroke="#709876" stroke-width=".16">${trees.map(([x,z])=>`<circle cx="${x}" cy="${z}" r=".93"/>`).join('')}</g>
 <path d="${walls(obstacles.filter(platform))}" fill="#756d55" stroke="#dbc796" stroke-width=".26"/>
 <path d="${walls(tombs)}" fill="#c4b48b"/>
 <path d="${walls(memorials.map(t=>[t.x,t.z,t.size*.94,.255,t.angle]))}" fill="#d5cfaf"/>
 <path d="${walls(obstacles.filter(o=>!platform(o)))}" fill="#d8c49d" stroke="#decfac" stroke-width=".1" stroke-linejoin="round"/>
 <g fill="#308884" stroke="#ace4d5" stroke-width=".25">${waters.map(([x,,z,r])=>`<circle cx="${x}" cy="${z}" r="${r}"/>`).join('')}</g>
 <circle cx="0" cy="0" r="2.22" fill="#147872" stroke="#e7cc92" stroke-width=".22"/>
 <path d="M0 -1.47L.37 -.37L1.47 0L.37 .37L0 1.47L-.37 .37L-1.47 0L-.37 -.37Z" fill="#fff1b9"/>`
}
// Labels are anchored to museum coordinates, independent of the last saved view.
const places=[
 ['Türbe',0,0,1],['Şadırvan',-40,-16.33,2],['Tilâvet',-26.1,-8,3],
 ['Semahane',4.2,-21,4],['Mescit',-13,-21,5],['Matbah',-53,24,6],
 ['Hücreler',-62.9,-19,7],['Havuz',-52,4.32,8],['Giriş',-63,-7.6,9],
 ['Kütüphane',-8,8.5,10],['Geçit',-58.2,-41.75,11],
 ['Selsebil',-44,-33,12],['Meydan',-63,16,13],['Çelebi',-50,-68,14],
 ['Hücreler',-45,-41.75,15],['Hürrem Paşa',-42.98,23,16],
 ['Sinan Paşa',-29,16.4,17],['Hasan Paşa',-16.6,7.8,18],['Fatma Hatun',-29,6.1,19],
 ['Mehmet Bey',21,12,20],['Eflâkî',26.4,-11.8,21],['Eski Matbah',-51,-81.4,22],
 ['Fırın',-39,-67.8,23],['Kuyu',-54.8,-55.8,24],['Avlu',-46,-7.7,25],
 ...[['Neyzenler','neyzen'],['Hâmûşân','hamusan'],['Valideler','valide'],['Huzûr-ı Pîr','pir']]
  .map(([name,id])=>[name,plots[id][0],plots[id][1],8,id])
]
function labelLayer(button){
 const layer=button.querySelector('#miniNames'),region=button.querySelector('#miniLocation')
 const meter=document.createElement('canvas').getContext('2d')
 const widths=new Map()
 let previous=''
 const pool=Array.from({length:5},()=>{
  const g=document.createElementNS('http://www.w3.org/2000/svg','g')
  g.innerHTML='<path stroke="#fff4d8" stroke-width=".8" opacity=".72"/><circle r="1.95" stroke="#223731" stroke-width=".78" fill="#f9cf7b"/><text text-anchor="middle"/>'
  layer.appendChild(g)
  return g
 })
 return (camera,scale,basement,current)=>{
  const {x,z}=camera.position,small=button.clientWidth<160
  const code=[x,z,current,small].join('/')
  if(code===previous)return
  previous=code
  if(region.textContent!==current){
   region.textContent=current
   button.setAttribute('aria-label',current+' konumundasınız. Müze planını aç')
  }
  const size=small?11.6:9.45
  meter.font='700 '+size+'px Manrope,Arial'
  const candidates=scale<1?[['Müze',0,0,1],['Avlu',-46,-7.7,2]]:basement?[['Çıkış',-50.2,23.1,1],['Kiler',-57,27,2]]:places
  const list=candidates.map(([name,u,v,order,plot])=>{
   const X=(u-x)*scale,Y=(v-z)*scale,d=Math.hypot(X,Y)
   // A long burial ground can start beside the visitor but have a distant centre.
   const near=plot&&Math.hypot(Math.max(0,Math.abs(x-u)-plots[plot][2]/2),Math.max(0,Math.abs(z-v)-plots[plot][3]/2))<6
   return {name,X,Y,d,score:near?d*.035:order*.72+d*.25}
  }).filter(p=>p.d<64&&p.d>10).sort((a,b)=>a.score-b.score)
  const taken=[{x:0,y:0,w:10,h:11},{x:0,y:-68,w:9,h:10}],used=new Set()
  let n=0
  for(const p of list){
   if(n>=(small?3:5))break
   if(used.has(p.name))continue
   const key=size+p.name
   if(!widths.has(key))widths.set(key,meter.measureText(p.name).width*.5+1.9)
   const w=widths.get(key),h=size*.74
   let best=null
   for(const dy of [-(h+2.4),h+3,0,-15,16,-22,22]){
    const y=p.Y+dy,edge=Math.sqrt(Math.max(0,67**2-(Math.abs(y)+h)**2))-w
    if(edge<=0)continue
    for(const dx of [0,-w-4,w+4]){
     const x=Math.max(-edge,Math.min(edge,p.X+dx))
     if(Math.abs(x-p.X)<w+1&&Math.abs(dy)<h+1.5)continue
     if(taken.some(a=>Math.abs(a.x-x)<a.w+w+1.2&&Math.abs(a.y-y)<a.h+h+1.9))continue
     if(taken.some(a=>Math.abs(a.x-p.X)<a.w+1&&Math.abs(a.y-p.Y)<a.h+1))continue
     const cost=Math.hypot((x-p.X)*.65,dy)
     if(!best||cost<best.cost)best={x,y,w,h,cost}
    }
   }
   if(!best||best.cost>25)continue
   const g=pool[n++],[line,point,text]=g.children
   g.setAttribute('display','inline')
   const {x:cx,y:cy}=best
   point.setAttribute('cx',round(p.X));point.setAttribute('cy',round(p.Y))
   line.setAttribute('d','M'+round(p.X)+' '+round(p.Y)+'L'+round(cx)+' '+round(cy))
   text.setAttribute('x',round(cx));text.setAttribute('y',round(cy+size*.36))
   text.setAttribute('font-size',size)
   if(text.textContent!==p.name)text.textContent=p.name
   taken.push(best,{x:p.X,y:p.Y,w:2,h:2})
   used.add(p.name)
  }
  for(;n<pool.length;n++)pool[n].setAttribute('display','none')
 }
}

export function initMiniMap(button,obstacles,waters){
 if(!button)return ()=>{}
 const ticks=Array.from({length:40},(_,i)=>i?`<path d="M0 -76v${i%10?i%5?2.15:4:6}" transform="rotate(${9*i})"/>`:'').join('')
 button.innerHTML=`<svg viewBox="-80 -80 160 160" aria-hidden="true">
  <defs>
   <clipPath id="mapRim"><circle r="69.5"/></clipPath>
   <radialGradient id="mapSight" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="59"><stop stop-color="#ffe4a0" stop-opacity=".69"/><stop offset="1" stop-color="#fff1b5" stop-opacity="0"/></radialGradient>
   <radialGradient id="mapEdge"><stop offset=".61" stop-color="#051013" stop-opacity="0"/><stop offset="1" stop-color="#051013" stop-opacity=".54"/></radialGradient>
  </defs>
  <circle r="78.7" fill="#0b1d1c" fill-opacity=".92" stroke="#e6cf9f" stroke-width="1.25"/>
  <g clip-path="url(#mapRim)">
   <g id="miniFloor">
    <g id="miniSite">${drawing(obstacles,waters)}</g>
    <g id="miniCellar" display="none">
     <path d="M-58.38 -4.2H-55.44V-.45H-54.67V-1.11H-53.33V-.45H-52.56V-2.88H-51V.67H-50.55V-4.2H-49.96V.67H-49.73V3.19H-52.56V.45H-53.33V4.2H-54.67V.45H-55.44V3.19H-58.38Z" transform="translate(0 27)" stroke-width=".26" fill="#44594f" stroke="#e2c899"/>
     <path stroke="#e2c899" stroke-width=".09" d="${Array.from({length:12},(_,i)=>'M-50.55 '+round(23.77+.3*i)+'h.59').join('')}"/>
    </g>
   </g>
   <circle r="70" fill="url(#mapEdge)"/>
   <g id="miniFacing">
    <path id="miniBeam" fill="url(#mapSight)"/>
    <path d="M0 -11L7.7 8L0 4.7L-7.7 8Z" fill="#ffe49d" stroke="#142626" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M0 -9V3.5L-6 6.2Z" fill="#fffbee"/>
   </g>
   <g id="miniNames"></g>
  </g>
  <circle r="69.8" fill="none" stroke="#e6cf9f" stroke-opacity=".4" stroke-width=".75"/>
  <g fill="none" stroke="#d5c6a2" stroke-width="1.05">${ticks}</g>
  <circle cy="-69" r="8.4" fill="#0f2321"/>
  <text y="-65" text-anchor="middle" fill="#f8dca5" font-family="Manrope,sans-serif" font-size="11" font-weight="700">K</text>
 </svg><span id="miniLocation"></span>`
 const floor=button.querySelector('#miniFloor'),facing=button.querySelector('#miniFacing')
 const site=button.querySelector('#miniSite'),cellar=button.querySelector('#miniCellar')
 const cone=button.querySelector('#miniBeam')
 const labels=labelLayer(button)
 let lastX,lastZ,lastAngle,lastSpan,lastLevel,lastScale
 return (camera,basement)=>{
  const {x,z}=camera.position,yaw=-camera.rotation.y
  const angle=round(yaw*180/Math.PI)
  const half=Math.atan(Math.tan(camera.fov*Math.PI/360)*camera.aspect)
  if(lastLevel!==basement){
   site.setAttribute('display',basement?'none':'inline')
   cellar.setAttribute('display',basement?'inline':'none')
  }
  // Keep the museum in the compass throughout the high city orbit.
  const overview=camera.position.y>70
  const scale=overview?Math.min(.65,52/(Math.hypot(x+20,z+8)+20)):basement?10:2.14
  const current=overview?'Konya ve Külliye':areaName(x,camera.position.y,z,basement)
  labels(camera,scale,basement,current)
  if(x!==lastX||z!==lastZ||lastLevel!==basement||lastScale!==scale){
   floor.setAttribute('transform','scale('+scale+') translate('+round(-x)+' '+round(-z)+')')
   lastX=x;lastZ=z;lastLevel=basement;lastScale=scale
  }
  if(angle!==lastAngle){
   facing.setAttribute('transform','rotate('+angle+')')
   lastAngle=angle
  }
  if(half!==lastSpan){
   const dx=round(60*Math.sin(half)),dy=round(-60*Math.cos(half))
   cone.setAttribute('d','M0 0L'+(-dx)+' '+dy+'A60 60 0 0 1 '+dx+' '+dy+'Z')
   lastSpan=half
  }
  return current
 }
}
