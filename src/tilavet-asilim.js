// Museum visitor photographs are texture atlases. The four corners of each
// writing surface are in source pixels, clockwise from the upper left.
// No recreated text, frame, surrounding wall, or video overlay on the planes.
import {at,box,mat,rod,ball,tor,PI,cos,sin} from './geometry.js'
import {gridSurface,cord} from './decoration.js'
const sources={kapi:[1377,596],guney:[1327,727],alt:[1318,682]}
for(const k of Object.keys(sources))mat('tlFoto'+k,0xffffff,.7,.016,'@tlv-'+k+'.png')
mat('tlEskitme',0x8c6c40,.51,.49,'marble_01',.56)
mat('tlPaspartu',0xc5a86b,.74,.068)
mat('tlInce',0x694b32,.52,.31)
mat('tlKanvas',0xdacba7,.88,.01)
mat('tlPano',0x866757,.61,.03,'dark_wood',1.43)
// UV mapping of an oblique rectangular work using a planar homography.
function picture(key,w,h,xy){
 const [x0,y0,x1,y1,x2,y2,x3,y3]=xy,[W,H]=sources[key]
 const A=x1-x2,B=x3-x2,C=x0-x1+x2-x3,D=y1-y2,E=y3-y2,F=y0-y1+y2-y3
 const det=A*E-B*D,g=(C*E-B*F)/det,k=(A*F-C*D)/det
 // Two central works are crossed by the suspension cable in the photo.
 // Keep the cable pixels outside the two UV islands. No guessed characters.
 const split=key==='kapi'&&(x0===588||x0===663)
 const pieces=split?2:1
 for(let i=0;i<pieces;i++)gridSurface('tlFoto'+key,12,10,(a,v)=>{
  const u=(i+a)/pieces
  const t=1-v,r=1+g*u+k*t
  const y=(y0+(y1-y0+g*y1)*u+(y3-y0+k*y3)*t)/r
  let x=(x0+(x1-x0+g*x1)*u+(x3-x0+k*x3)*t)/r
  if(split){
   const left=x0*(1-t)+x3*t,right=x1*(1-t)+x2*t
   const cable=680.6+y*.058
   x=i?(cable+3.8)*(1-a)+right*a:left*(1-a)+(cable-3.8)*a
  }
  return [(u-.5)*w,(v-.5)*h,.070,x/W,1-y/H]
 })
}
function moulding(m,w,h,z,b,d){
 for(const side of [-1,1]){
  box(m,side*(w-b)/2,0,z,b,h,d)
  box(m,0,side*(h-b)/2,z,w-2*b,b,d)
 }
}
// Recessed works have a dark return, raised ogee, fillet and separate slip.
function framed(key,x,y,z,w,h,corners,style=0){
 const rim=Math.min(w,h)*.094,m=['tlEskitme','tlYaldiz','tlInce','tlBag'][style]
 at(x,y,z,0,()=>{
  box('walnut',0,0,.025,w,h,.05)
  moulding(m,w,h,.057,rim,.032)
  moulding('tlInce',w-.018,h-.018,.075,.008,.008)
  moulding(style===3?'tlGri':'tlYaldiz',w-rim*1.36,h-rim*1.36,.074,.012,.011)
  box(style===2?'tlBag':'tlPaspartu',0,0,.057,w-2*rim+.001,h-2*rim+.001,.019)
  moulding('tlYaldiz',w-2*rim,h-2*rim,.068,.013,.012)
  picture(key,w-2*rim-.022,h-2*rim-.022,corners)
  for(const s of [-1,1])box('tlBag',s*w*.336,-h/2-.011,.018,.016,.032,.031)
 })
}
const west=[
 // Five works above the lintel, three middle works and three at the crown.
 [-2.046,3.719,1.035,.754,[50,438,204,430,186,516,23,517],3],
 [-1.011,3.729,.88,.754,[355,421,509,424,495,545,333,544],0],
 [0,3.846,.903,1.005,[628,368,766,362,777,531,625,535],1],
 [1.011,3.745,.899,.798,[883,420,1025,412,1044,526,900,531],0],
 [2.055,3.753,1.046,.817,[1153,402,1338,395,1341,508,1186,516],2],
 [-1.367,4.641,1.025,.751,[337,258,487,251,467,324,322,327],0],
 [0,4.887,1.295,.77,[588,164,801,160,812,256,592,264],1],
 [1.367,4.65,1.026,.739,[926,257,1081,248,1098,318,939,329],0],
 [-.957,5.459,.721,.581,[438,125,522,121,512,181,429,187],0],
 [0,5.617,.578,.525,[663,74,743,71,745,131,660,133],1],
 [.967,5.452,.716,.598,[891,105,965,103,977,165,904,174],2]
]
export function entranceWall(){
 // Plane is just inside the fan of the screened exterior entrance.
 for(let i=-14;i<=14;i++){
  const x=i*.193,h=2.93*Math.sqrt(1-((Math.abs(x)+.096)/2.825)**2)
  box('tlPano',x,3.233+h/2,-.009,h,.191,.026,PI/2)
 }
 box('tlInce',0,3.253,.012,5.596,.073,.069)
 for(const p of west)framed('kapi',p[0],p[1],.009,...p.slice(2))
}
export function southExhibits(){
 const z=.236
 box('tlBag',0,3.475,.219,5.015,.069,.026)
 framed('guney',-1.788,3.246,z,1.07,.683,[164,308,348,303,343,395,157,398],0)
 framed('guney',1.759,3.246,z,1.034,.73,[1048,289,1241,281,1260,406,1068,409],0)
 framed('alt',-1.78,1.903,z,1.065,1.809,[132,124,359,121,355,524,129,524],2)
 framed('alt',-1.78,.65,z,.998,.606,[153,580,332,573,319,673,148,673],2)
 framed('alt',1.785,2.268,z,1.146,.855,[1014,65,1245,49,1229,191,1003,207],0)
 box('tlBag',1.785,1.794,.263,1.276,.024,.076)
 framed('alt',1.785,1.293,z,.906,.934,[1048,287,1192,281,1220,472,1071,483],2)
 framed('alt',1.785,.497,z,.868,.588,[1076,558,1210,555,1228,659,1083,662],0)
 // Acanthus scrolls over the tall two-column inscription.
 for(const s of [-1,1]){
  cord('tlEskitme',[[0,2.815], [.124,2.928],[.268,2.886],[.362,2.832],[.43,2.877],[.481,2.874]].map(([x,y])=>[-1.78+s*x,y,.291]),.018,18)
  for(const [u,y,r] of [[.082,2.865,.043],[.212,2.86,.057],[.402,2.852,.027]])tor('tlEskitme',-1.78+s*u,y,.291,r,.013,true,16)
  for(let j=0;j<6;j++){
   const a=j*PI/3
   ball('tlEskitme',-1.78+s*(.442+.032*cos(a)),2.903+.033*sin(a),.295,.021,.024,.014,7)
  }
 }
 ball('tlYaldiz',-1.78,2.89,.305,.038,.071,.017,10)
 // Shallow blind arch. Leave a stone backing to the outside.
 box('walnut',0,1.52,-.134,1.788,3.021,.06)
 box('tlKanvas',0,1.808,-.034,1.622,1.788,.029)
 rod('tlGri',[-.829,2.676,.012],[.829,2.676,.012],.026,.026,16)
 for(const s of [-1,1])box('tlSedef',s*.813,1.849,.003,.019,1.644,.042)
 framed('alt',.031,1.595,.072,1.062,.759,[597,367,781,357,789,473,598,482],2)
 box('walnut',0,.659,.111,1.787,1.068,.385)
 box('tlPano',0,1.196,.123,1.829,.058,.406)
 box('tlInce',0,.178,.134,1.82,.122,.391)
 for(let i=-1.5;i<=1.5;i++){
  const x=i*.431
  box('tlPano',x,.685,.315,.425,.908,.043)
  at(x,.685,.299,0,()=>moulding('tlInce',.356,.838,.046,.025,.024))
  box('tlPano',x,.685,.34,.281,.754,.036)
  ball('brass',x+(.13*(i%2===.5||i===-1.5?1:-1)),.83,.369,.019,.019,.021,9)
 }
}
