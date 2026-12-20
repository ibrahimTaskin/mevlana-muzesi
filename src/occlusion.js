// Conservative six-direction depth atlas. Each tile stores a guaranteed blocker
// for its ENTIRE cone, written only by opaque, axis-aligned solid box faces.
// No temporal extrapolation. Even a single uncovered tile keeps the whole mesh.
const size=128,area=size*size,half=size/2,pixels=half/1.5
const {min,max,ceil,floor,abs}=Math
const bias=.002
export function depthAtlas(faces){
 const depth=new Float64Array(6*area)
 let cx=NaN,cy=NaN,cz=NaN
 const eye=[0,0,0]
 function rebuild(x,y,z){
  if(x===cx&&y===cy&&z===cz)return false
  eye[0]=cx=x;eye[1]=cy=y;eye[2]=cz=z
  depth.fill(Infinity)
  for(let i=0;i<faces.length;i++){
   const f=faces[i],axis=f[0],distance=f[1]-eye[axis],d=abs(distance)
   if(d<.17)continue
   const u=eye[(axis+1)%3],v=eye[(axis+2)%3],q=pixels/d
   const a=max(0,ceil(half+q*(f[2]+bias-u))),b=min(size,floor(half+q*(f[3]-bias-u)))
   const c=max(0,ceil(half+q*(f[4]+bias-v))),e=min(size,floor(half+q*(f[5]-bias-v)))
   if(a>=b||c>=e)continue
   const base=(axis*2+(distance>0?1:0))*area
   for(let row=c;row<e;row++){
    const start=base+row*size
    for(let k=start+a,end=start+b;k<end;k++)if(depth[k]>d)depth[k]=d
   }
  }
  return true
 }
 function hidden(bounds){
  for(let axis=0;axis<3;axis++){
   const lo=bounds[axis]-eye[axis],hi=bounds[axis+3]-eye[axis]
   const near=max(lo,-hi)-bias,far=max(hi,-lo)+bias
   if(near<.18)continue
   const u=(axis+1)%3,v=(axis+2)%3
   const left=bounds[u]-eye[u]-bias,right=bounds[u+3]-eye[u]+bias
   const top=bounds[v]-eye[v]-bias,bottom=bounds[v+3]-eye[v]+bias
   const a=floor(half+pixels*left/(left<0?near:far))
   const b=floor(half+pixels*right/(right>0?near:far))
   const c=floor(half+pixels*top/(top<0?near:far))
   const e=floor(half+pixels*bottom/(bottom>0?near:far))
   if(a<0||b>=size||c<0||e>=size)continue
   const base=(axis*2+(lo>0?1:0))*area
   let solid=true
   scan:for(let row=c;row<=e;row++){
    const start=base+row*size
    for(let i=start+a,end=start+b;i<=end;i++){
     if(depth[i]>=near){solid=false;break scan}
    }
   }
   if(solid)return true
  }
  return false
 }
 return {hidden,rebuild}
}
export function visibility(meshes,faces){
 const atlas=depthAtlas(faces)
 const culled=[]
 const models=meshes.map(mesh=>{
  const g=mesh.geometry
  if(!g.boundingBox)g.computeBoundingBox()
  const b=g.boundingBox
  return {mesh,bounds:[...b.min.toArray(),...b.max.toArray()]}
 })
 function refresh(pos){
  if(!atlas.rebuild(pos.x,pos.y,pos.z))return
  culled.length=0
  for(const t of models)if(atlas.hidden(t.bounds))culled.push(t.mesh)
 }
 return {
  draw(pos,draw){
   refresh(pos)
   for(const m of culled)m.visible=false
   try{draw()}finally{for(const m of culled)m.visible=true}
  },
  count:()=>culled.length
 }
}
