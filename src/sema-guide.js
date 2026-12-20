// Plan of the digital model. The numbered dots locate subjects. Clicking
// a dot moves to the associated camera, which often stands across the hall.
import {stops} from './places.js'
// Detail view on the walking floor, separate from the fixed gallery cameras.
export const southArch={
 id:'semakemer',title:'Güney Kemerleri',sub:'Semahane',
 pos:[4.25,1.74,-20.93],target:[4.25,7.63,-14.76],fov:38,
 info:'Ortadaki sikkede Sultan Veled’in adı yer alır. Soldaki çelenkte Cafer-i Sâdık, sağdakinde Zeynelâbidîn, alttakinde Muhammed Bâkır yazılıdır. Yazıların biçimi ve renkleri fotoğraflardan yorumlandı.'
}
const groups=[
 {label:'Zemin',legend:'Kuzey yukarıda. Batıdaki kapı mescide, güney kapısı Post Kubbesi’ne açılır.',nodes:[
  ['semahane',201,302],['semakubbe',280,205],['smmutrip',147,82],['smkuzey',334,82],
  ['smdogu',429,245],['smbati',65,248],['smmerdiven',439,414]
 ]},
 {label:'Üst mahfil',legend:'Doğu avlusundan çıkılan üst kat, kuzeydoğu köşesinde döner. Gerçek ziyaret izni teyit edilmedi.',nodes:[
  ['mahfil',435,329],['smgecit',430,79],['smkafes',320,100]
 ]},
 {label:'Güney kemerleri',legend:'Türbe tarafından görünüş. İki mermer askının sırası ve merdivenin basamak sayısı yaklaşık.',nodes:[
  ['smaski',145,141],['sm550',112,244],['sm551',187,255],['kdnaat',365,321],['kdkursu',365,399]
 ]}
]
export const levelFor=id=>id===southArch.id?2:Math.max(0,groups.findIndex(g=>g.nodes.some(([key])=>key===id)))
function floor(upper){
 const bays=Array.from({length:8},(_,i)=>'<path d="M'+(108+36*i)+' 87v15m'+(304-36*i)+' '+(4+36*i)+'h-14"/>').join('')
 return `<g fill="#e8decb" stroke="#45635b" stroke-width="2">
 <rect x="48" y="42" width="422" height="422" rx="3" stroke-width="7"/>
 <rect x="120" y="110" width="278" height="286" fill="#f7f1e6" stroke="#a48a55" stroke-width="3"/>
 <path fill="#c8dace" d="M53 46H466V430H414V97H53Z"/>
 <path d="M100 97H414V397" fill="none" stroke="#836338" stroke-width="5"/>
 <g stroke="#836338">${bays}</g>
 ${upper?`<path d="M471 337h-28V70H220" fill="none" stroke="#4a8873" stroke-width="5" stroke-dasharray="9 8"/>
 <path d="M241 58l-23 12 23 12" fill="none" stroke="#4a8873" stroke-width="4"/>`:
 `<path fill="#bca577" d="M123 49h124v55H123z M430 391h25v61h-25Z"/>
 <path d="M430 400h25m-25 9h25m-25 9h25m-25 9h25m-25 9h25m-25 9h25" stroke="#745733"/>
 <path d="M274 449h140" stroke-width="17" stroke="#826c4f"/>
 <path d="M48 118v35M176 464h60" stroke="#f7f1e6" stroke-width="12"/>
 <circle cx="259" cy="253" r="104" fill="none" stroke="#ceb987" stroke-dasharray="4 6"/>`}
 <g fill="#45635b">
 <rect x="87" y="78" width="33" height="33"/><rect x="398" y="78" width="33" height="33"/>
 <rect x="87" y="396" width="33" height="33"/><rect x="398" y="396" width="33" height="33"/>
 <rect x="249" y="84" width="20" height="23"/><rect x="400" y="242" width="24" height="21"/>
 </g></g>
 <g fill="#45635b" font-family="Georgia,serif" font-size="20" text-anchor="middle">
 <text x="259" y="258">Semâ meydanı</text><text x="257" y="28">Kuzey</text>
 <text x="259" y="492">Post Kubbesi</text>
 <text transform="translate(27,254) rotate(-90)">Mescit</text>
 </g>`
}
function elevation(){
 const links=(x,n,dy)=>Array.from({length:n},(_,i)=>'<ellipse cx="'+x+'" cy="'+(160+i*dy)+'" rx="'+(i%2?2:6)+'" ry="'+(dy*.65)+'"/>').join('')
 return `<g stroke="#45635b" fill="none" stroke-width="4">
 <path d="M32 348V183Q32 109 144 61Q257 109 257 183V348M257 183Q257 109 369 61Q481 109 481 183V348"/>
 <path d="M20 353H491" stroke-width="9"/>
 <path d="M33 145H479" stroke="#866537" stroke-width="10"/>
 <g stroke="#90784b" stroke-width="2">${links(112,5,13)}${links(187,7,11)}</g>
 <g fill="#d9c59b"><circle cx="112" cy="239" r="20"/><circle cx="187" cy="253" r="20"/>
 <path d="M271 350v-47h192v47M335 298v-38h60v38M365 260v38"/>
 </g><path d="M365 347v27" stroke-dasharray="5 6"/>
 </g><g fill="#45635b" font-size="19" font-family="Georgia,serif" text-anchor="middle">
 <text x="146" y="391">Giriş</text><text x="365" y="437">Ön yüz</text>
 <text x="257" y="34">Semahane</text><text x="257" y="483">Huzûr-ı Pîr</text></g>`
}
export function semaGuide(active,index=levelFor(active)){
 const {legend,nodes}=groups[index]
 const choices=nodes.map(([key,x,y],j)=>({key,x,y,j:j+1,i:stops.findIndex(s=>s.id===key)}))
 const buttons=groups.map((g,i)=>`<button type="button" aria-pressed="${i===index}" data-layer="${i}">${g.label}</button>`).join('')
 const dots=choices.map(({i,j,x,y,key})=>`<button type="button" data-sema-jump="${i}" aria-label="${stops[i].title}" aria-current="${key===active}" style="left:${x/5.12}%;top:${y/5.12}%">${j}</button>`).join('')
 const list=choices.map(({i,j,key})=>`<button type="button" data-place="${i}" aria-current="${key===active}"><img alt="" src="/shots/${key}.jpg"><b>${j}</b><span>${stops[i].title}</span></button>`).join('')
 return `<div class="semaGuide"><h2>Semahane planı</h2><div class="smLayers" role="group" aria-label="Görünüm">${buttons}</div>
 <div class="smLayout"><div><div class="smDiagram"><svg aria-hidden="true" viewBox="0 0 512 512">${index===2?elevation():floor(index===1)}</svg>${dots}</div><p class="muted">${legend}</p></div>
 <div class="smScenes">${list}</div></div></div>`
}
