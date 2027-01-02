// Jayden in the deal (Episode 4, batch 2): ONE body for the whole of it, that of jayhand.js, with the full cheeks of jayspit.js, and his right arm in three new drawings (build_jayarm.py): hanging, held out with the elbow at his side, cupped under his mouth. Before, one arm was folded back with the hand bent at the wrist, the other stretched stiff (Kyle, 2 Jan, 5:36 pm: "his arm is weird when he spits and shakes")
// p.arm.F.at={A,U,L}: A = where the forearm points (-90 down, 0 to the left, 58 = hand under his mouth, as drawn), U = how far the elbow is back. Left out: both follow from A. the drawing that is used is the one whose forearm points nearest to A. p.drops 0..1 = the spit falls
const {JayHand}=require('./jayhand'),{JaySpit}=require('./jayspit'),{rot,sm,cl,mix,limb,...C}=require('../twinplus'),ART=require('../art/jayarm.json').parts,R=Math.PI/180;
const DX=11.4,SW=[-40,31];
const mv=(d)=>{const f=a=>typeof a[0]==='number'?[a[0]+d[0],a[1]+d[1]]:a.map(f);return f;},part=(q,d)=>({...q,sil:mv(d)(q.sil),cols:q.cols.map(c=>c.map(v=>Array.isArray(v)?mv(d)(v):v)),...(q.ink?{ink:mv(d)(q.ink)}:{})});
const S0=[430,520],J={hang:{S:S0,E:[380,752],W:[362,938]},half:{S:S0,E:[500,757],W:[290,757]},cup:{S:S0,E:[522,716],W:[392,496]}};
const track=(x,L)=>{let y=L[0][1];for(let i=0;i+1<L.length;i++)y+=(L[i+1][1]-L[i][1])*sm(x,L[i][0],L[i+1][0]);return y;},
 lin=(x,L)=>{for(let i=0;i+1<L.length;i++)if(x<=L[i+1][0]||i+2===L.length)return mix(L[i][1],L[i+1][1],cl((x-L[i][0])/(L[i+1][0]-L[i][0])));};
const arm=A=>({U:lin(A,[[-85,-12.2],[-40,1],[0,16.5],[31,17.5],[59,15],[66,14]]),L1:lin(A,[[-85,237],[0,246],[31,232],[59,216]]),L2:lin(A,[[-85,187],[-40,198],[0,210],[31,232],[59,255]])}),which=A=>A<SW[0]?'hang':A<SW[1]?'half':'cup';
function jayDeal(o={}){const S=new JayHand(),Q=new JaySpit(),P=Q.D.parts,h=mv([DX,0]),f=Q.g.heads.front;
 S.D={...S.D,parts:{...S.D.parts,...ART,headF:part(P.head,[DX,0]),browNF:part(P.browN,[DX,0]),browFF:part(P.browF,[DX,0])},eyes:{...S.D.eyes,NF:h(Q.D.eyes.N),FF:h(Q.D.eyes.F)}};
 const L=S.g.poses.hand.front.find(x=>x.k==='N'),e=q=>({...q,k:q.k+'F',pc:h(q.pc)}),F=(k,part,x)=>({k:'F',part,...J[k],...x});
 S.g={...S.g,heads:{front:S.g.heads.front,full:{...f,part:'headF',neckPart:'neck',neck:S.g.heads.front.neck,under:S.g.heads.front.under,eyes:{N:e(f.eyes.N),F:e(f.eyes.F)},brows:f.brows.map(([n,o,d])=>[n+'F',h(o),d])}},turn:{'front>full':[0,0,0],'full>front':[0,0,0]},
  poses:{...S.g.poses,hang:{back:[],front:[L,F('hang','armGf',{ew:46,sew:[-40,40]}),{...F('hang','armGs',{w:0,sew:[-40,40]}),k:'FS'}]},half:{back:[],front:[L,F('half','armMf',{ew:40,sew:[-40,40]}),{...F('half','armMs',{w:0,sew:[-40,40]}),k:'FS'}]},halfUp:{back:[],front:[L,F('half','armMf',{ew:40,sew:[-40,40]}),{...F('half','armMs',{w:0,sew:[-40,40]}),k:'FS'},F('half','armMg',{ew:40,sew:[-40,40]})]},cup:{back:[],front:[L,{...F('half','armMs',{w:0,sew:[-40,40]}),k:'FS'},F('cup','armCf',{w:1,sew:[-900,-800]})]}}};
 const now=S.now.bind(S);S.now=function(k,p,bd,e){const m=(p.arm||{})[k==='FS'?'F':k]||{};if(k!=='F'&&k!=='FS'||!m.at)return now(k,p,bd,e);const A=m.at.A,q=arm(A);if(m.at.U)q.U+=m.at.U;if(m.at.k)q.L2*=m.at.k;if(k==='FS'&&A>=SW[1]){q.U=mix(q.U,2.5,sm(A,31,54));q.L1=244;}const o=bd(...S0),E=[o[0]+Math.sin(q.U*R)*q.L1,o[1]+Math.cos(q.U*R)*q.L1];return{S:o,E,W:[E[0]-Math.cos(A*R)*q.L2,E[1]-Math.sin(A*R)*q.L2],h:m.h||0,hw:m.hw,hl:m.hl};};
 const dr=S.draw.bind(S);S.draw=function(c,p,T,s){const a=((p.arm||{}).F||{}).at;return dr(c,a?{...p,pose:which(a.A)==='half'&&a.A>3?'halfUp':which(a.A)}:p,T,s);};
 // the spit: out of his lips and down into the hollow of the hand
 const I=(x,y)=>[x,y],{sp}=C,el=(x,y,a,b)=>[...Array(17)].map((_,i)=>[x+a*Math.cos(i*.3927),y+b*Math.sin(i*.3927)]);
 // what lies in his hand afterwards
 const blob=(s,p,hf)=>{const w=cl(p.wet||0),A=((p.arm||{}).F||{}).at;if(!w||!A)return;const W=which(A.A),c=W==='cup'?'#eef0e6':'#efc9a2',L=W==='cup'?'#7d4c31':'#a4633a',go=(q,l)=>{s.poly(sp(q),hf,c);s.line(sp(q),hf,l,L);};
  // a puddle in the hollow; when the palm turns to us it runs down and a drop hangs from the edge
  if(W==='cup')go([[318,457],[330,450],[344,453],[356,447],[372,451],[366,459],[346,461],[328,463],[318,457]].map(([x,y])=>[345+(x-345)*w,457+(y-457)*w]),3.4);
  else if(W==='half'){s.poly(sp([[203,744],[210,735],[222,737],[232,731],[246,736],[243,747],[233,751],[226,759],[214,753],[206,755],[203,744]]),hf,'#e9b98d');s.line([[210,742],[216,739]],hf,4.5,'#ffffff');s.line([[228,738],[238,738]],hf,5,'#ffffff');s.line([[222,752],[225,752]],hf,4,'#ffffff');}};
 S.onTop=(s,p)=>{const d=p.drops||0,hf=s.held.F;if(!hf)return;blob(s,p,hf);if(d<=0||d>=1)return;const a=s.head(414,430),b=hf(338,458);for(const [o,k]of[[0,1.45],[.12,.8],[.25,1]]){const u=d*1.25-o;if(u<=0||u>=1)continue;const x=mix(a[0],b[0],u),y=mix(a[1],b[1],u*u*.7+u*.3),g=7.5*k,t=Math.atan2((b[1]-a[1])*(1.4*u+.3),b[0]-a[0])-Math.PI/2,q=[[0,-g*1.9],[g*.75,-g*.2],[g*.8,g*.5],[0,g*1.1],[-g*.8,g*.5],[-g*.75,-g*.2]].map(([X,Y])=>[x+X*Math.cos(t)-Y*Math.sin(t),y+X*Math.sin(t)+Y*Math.cos(t)]);s.poly(sp(q.concat([q[0]])),I,'#f4f3ee');s.line(sp(q.concat([q[0]])),I,4.5,'#1a1512');}};
 return S;}
module.exports={jayDeal,arm,which,SW};
