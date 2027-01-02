// Jayden in the deal (Episode 4, batch 2): ONE body for the whole of it, that of jayhand.js, with the folded arm and the full cheeks of jayspit.js set on it. Before, he changed between two whole drawings and his shoulders, shirt and paper jumped (ChatGPT, 2 Jan)
// poses: hand (arm hanging, lifted, held out) | spit (hand under his mouth, looks front = cheeks full, calm). p.drops as in jayspit.js. units, soles and middle as jayhand.js
const {JayHand}=require('./jayhand'),{JaySpit}=require('./jayspit'),{Plus,sp,rot,sm,cl,mix}=require('../twinplus');
const DX=11.4,OFF=[DX-2,0];   // OFF: where the folded arm sits on this body
const mv=(d)=>{const f=a=>typeof a[0]==='number'?[a[0]+d[0],a[1]+d[1]]:a.map(f);return f;},part=(q,d)=>({...q,sil:mv(d)(q.sil),cols:q.cols.map(c=>c.map(v=>Array.isArray(v)?mv(d)(v):v)),...(q.ink?{ink:mv(d)(q.ink)}:{})});
function jayDeal(o={}){const A=o.off||OFF,S=new JayHand(),Q=new JaySpit(),P=Q.D.parts,h=mv([DX,0]),a=mv(A),f=Q.g.heads.front,J=k=>({S:a([440,590]),E:a([300,700]),W:a([322,540])});
 S.D={...S.D,parts:{...S.D.parts,armSu:part(P.armSu,A),armSf:part(P.armSf,A),headF:part(P.head,[DX,0]),browNF:part(P.browN,[DX,0]),browFF:part(P.browF,[DX,0])},eyes:{...S.D.eyes,NF:h(Q.D.eyes.N),FF:h(Q.D.eyes.F)}};
 const L=S.g.poses.hand.front.find(x=>x.k==='N'),e=q=>({...q,k:q.k+'F',pc:h(q.pc)});
 S.g={...S.g,heads:{front:S.g.heads.front,full:{...f,part:'headF',neckPart:'neck',neck:S.g.heads.front.neck,under:S.g.heads.front.under,eyes:{N:e(f.eyes.N),F:e(f.eyes.F)},brows:f.brows.map(([n,o,d])=>[n+'F',h(o),d])}},turn:{'front>full':[0,0,0],'full>front':[0,0,0]},
  poses:{...S.g.poses,hand:{...S.g.poses.hand,front:S.g.poses.hand.front.map(q=>q.k==='F'?{...q,pad:[30,'#d08352']}:q)},spit:{back:[],front:[{k:'F',part:'armSu',...J(),w:0,sew:[-40,10]},{k:'F',part:'armSf',...J(),w:1,sew:[-900,-800]},L]}}};
 const d0=Q.onTop;S.onTop=(s,p)=>{if(!p.drops)return;const hd=s.head,hf=s.held.F;if(!hf)return;s.head=(x,y)=>hd(x+DX,y);s.held={...s.held,F:(x,y)=>hf(x+A[0],y+A[1])};d0(s,p);s.head=hd;};
 return S;}
module.exports={jayDeal};
