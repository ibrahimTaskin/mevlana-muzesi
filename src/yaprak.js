// Split the very large vegetation draws spatially in the worker, without resampling.
// Each triangle belongs to exactly one tile. Bounds include all three vertices, even
// for a leaf or branch crossing a tile edge. The original vertex arrays are shared.
export function patches(pos,idx,side=15){
 const tiles=new Map(),groups=new Int32Array(idx.length/3)
 let n=0
 for(let i=0;i<idx.length;i+=3){
  const k=3*idx[i],key=Math.floor(pos[k]/side)*2048+Math.floor(pos[k+2]/side)
  let t=tiles.get(key)
  if(!t){
   t={id:n++,size:0,bounds:[Infinity,Infinity,Infinity,-Infinity,-Infinity,-Infinity]}
   tiles.set(key,t)
  }
  groups[i/3]=t.id
  t.size+=3
 }
 const ordered=Array.from(tiles.values())
 const out=new idx.constructor(idx.length)
 let cursor=0
 for(const t of ordered){t.offset=cursor;t.next=cursor;cursor+=t.size}
 for(let i=0;i<idx.length;i+=3){
  const t=ordered[groups[i/3]],b=t.bounds
  for(let j=0;j<3;j++){
   const v=idx[i+j],k=3*v,x=pos[k],y=pos[k+1],z=pos[k+2]
   out[t.next++]=v
   if(x<b[0])b[0]=x;if(y<b[1])b[1]=y;if(z<b[2])b[2]=z
   if(x>b[3])b[3]=x;if(y>b[4])b[4]=y;if(z>b[5])b[5]=z
  }
 }
 return {idx:out,tiles:ordered}
}
