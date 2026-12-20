// At distance 1, keep the short dimension of the frame wide enough to show the subject.
// Preserve landscape framing for OptiX comparisons and do not change the visitor's position.
const spans={
 tlbati:1.61,tlsultan:1.34,hamusankapi:1.04,
 kubbeler:1.25,avluhava:1.34,neyzenler:.94,valideler:1.05,hamusan:1.09,huzurpir:1.06,
 postkubbe:1.34,
 tonoz:1.43,tugra:.76,
 semakemer:.75,
 hat:1.19,kwbati:1.32,
 mydogu:1.207,mybati:1.194,myguney:1.291,mykuzey:1.291,
 mbocak:1.217,mbsofra:1.127,somat:1.049,matbah:1.128,mbrevak:1.092,mbsaka:1.01,
 havuz:1.13,doseme:1.276,ejder:.862,selsebil:.954,girland:1.075,kaseler:1.126,
 hurrem:1.109,hurremtas:1.046,sinan:1.069,mehmet:1.159,mehmettas:1.102,
 hoiki:1.022,hodort:1.266,hosalon:1.071,hoku1:1.176,hoku2:1.167,hoasili:1.204,
 ceavlu:1.111,cekemer:1.14,ceeski:1.168,cefirin:1.142,cetandir:1.221,
 celebi:1.063,kitaplik:1.189,'niyaz-oda':1.223,'niyaz-cephe':1.289
}
export function framedFov(id,base,aspect){
 if(aspect>=1)return base
 const width=spans[id]||(/^oda-([1-9]|1[0-7])$/.test(id)?1.082:0)
 // The horizontal cone expands continuously until the camera's 109° limit.
 const vertical=360/Math.PI*Math.atan(.5*width/aspect)
 return Math.min(109,Math.max(base,73,vertical))
}
