// Kar, figs. 4.11, 4.26, 4.31, and Tanrıkorur fig. 3.
// Slot 4 in the west wing and the return north of the arcade are passages.
// Module spacing and centres are an interpretation, not surveyed coordinates.
export const pitch=4.29
export const cellBays=Array.from({length:17},(_,i)=>{
 const west=i<12,slot=west?i+(i>=4?1:0):i-12
 const x=west?-62.94:-53.66+slot*pitch,z=west?9.57-slot*pitch:-41.75
 const side=west&&i>=4?-1:1
 const facing=west?Math.PI/2:0
 const wing=i===11?'Kuzeybatı köşesi':west?'Batı kanadı':'Kuzey kanadı'
 return {i,slot,west,x,z,side,wing,facing,
  door:west?[x+1.90,z-.891*side]:[x+.891*side,z+1.90],
  pos:west?[x+1.15,1.53,z+.064]:[x+.074,1.53,z+1.15],
  target:west?[x-1.64,1.34,z-.09]:[x+.11,1.34,z-1.77]}
})
export const westGate={x:-62.94,z:9.57-4*pitch,heading:Math.PI/2}
export const northGate={x:-58.2225,z:-41.75,heading:0}
