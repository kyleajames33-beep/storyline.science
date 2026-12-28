// more people for scenes 6 and 6b, each put together from its own traced drawing (build_six.py)
const S=require('./stage');const {cl,mix,sm,rot,sin,cos,mouth,blink,trk}=S;const Fig=S.Fig,PI2=Math.PI*2;
const each=[];const mk=(n,tint)=>{const f=new Fig(n);each.push(f);return f;};
// ------------------------------------------------------------------ the nurse's head, wherever she is (from nursek.js)
function nhead(F,hd,p){const S_=F,f=p.face||{},op=f.open||0,jw=op*13;S_.part('bun',hd);S_.poly([[690,250],[690,205],[740,166],[800,138],[856,146],[884,200],[880,240],[862,240],[838,190],[812,176],[776,208],[736,232],[706,262]],hd,'#6f5d49');S_.part('face',(x,y)=>{const w=sm(y,316,356)*sm(x,690,740);return hd(x-w*jw*.1,y+w*jw);});
  for(const [k,e]of[['N',{pc:[783,257],pr:[6.4,8.4],pk:[9,6],lw:5,flick:[-4,3,7,-1],rim:3.4,low:f.low}],['F',{pc:[846,260],pr:[5.6,8],pk:[6,6],lw:4.6,flick:[-1,1,4,3],rim:3.2,low:f.low}]])S_.eye(S_.D.eyes[k],hd,cl((f.lid||0)+.04),f.gaze||[.4,0],e);
  const mv=(x,y)=>hd(x,y+jw*.12);if(op>.07)mouth(S_,mv,[772,322],[826,338],{open:op,wide:f.wide,smile:(f.smile??.6)*.7},{h:32,lw:4.4,sag:9,tick:0});else{const s=(f.smile??.8);S_.line([[768,322+4*(1-s)],[782,328+6*s],[800,331+8*s],[818,333+4*s],[830,334-2*s]],hd,4.2);}
  const br=f.brow||0,wr=f.worry||0;S_.part('browN',(x,y)=>{const q=rot([x,y],[788,216],-wr*8);return hd(q[0],q[1]-br*9);});S_.part('browF',(x,y)=>{const q=rot([x,y],[860,222],wr*8);return hd(q[0],q[1]-br*8);});S_.part('hair',hd);S_.part('cap',hd);}
// Anna's head (from annas.js), here looking the other way
function ahead(F,hd,p){const S_=F,f=p.face||{},op=f.open||0,jw=op*13;const pl=p.plait||0;S_.part('plait',(x,y)=>{const q=rot([x,y],[1645,410],pl*sm(y,400,560));return hd(...q);});S_.poly([[1484,226],[1530,262],[1590,296],[1606,350],[1600,420],[1566,408],[1562,330],[1520,290],[1484,262]],hd,'#893720');S_.part('hair',hd);S_.part('face',(x,y)=>{const w=sm(y,414,456)*(1-sm(x,1540,1590));return hd(x+w*jw*.08,y+w*jw);});
  for(const [k,e]of[['F',{pc:[1410,337],pr:[9.4,12.4],pk:[9,7],lw:6.4,flick:[-11,4,3,3],rim:2.6,low:f.low,hi:1}],['N',{pc:[1500,337],pr:[10,13],pk:[13,8],lw:7,flick:[-2,3,12,-1],rim:2.8,low:f.low,hi:1}]])S_.eye(S_.D.eyes[k],hd,cl(f.lid||0),f.gaze||[-.3,0],e);
  const g=f.grit||0;if(g>.05){const L=[1420,436],R=[1492,428],h=10+22*g,n=10,t=[],o=[];for(let i=0;i<=n;i++){const u=i/n,k=Math.pow(4*u*(1-u),.35);t.push([mix(L[0],R[0],u),mix(L[1],R[1],u)-k*h*.42]);o.push([mix(L[0],R[0],u),mix(L[1],R[1],u)+k*h*.58]);}const M=t.concat(o.slice().reverse());S_.poly(M,hd,'#fbf4e6');S_.line([[L[0]+4,L[1]+2],[mix(L[0],R[0],.5),mix(L[1],R[1],.5)+3],[R[0]-4,R[1]+2]],hd,2.6,'#8a7a68');S_.line(M.concat([M[0]]),hd,5.4);}else if(op>.07)mouth(S_,hd,[1428,430],[1480,432],{open:op,wide:f.wide,smile:-.2},{h:34,lw:5,sag:9,tick:0});else S_.line([[1426,431],[1440,424],[1456,422.5],[1470,427],[1482,437]],hd,5);
  const bw=f.brow||0,wr=f.worry||0;S_.part('browF',(x,y)=>{const q=rot([x,y],[1410,304],-wr*13);return hd(q[0],q[1]-bw*12);});S_.part('browN',(x,y)=>{const q=rot([x,y],[1498,303],wr*13);return hd(q[0],q[1]-bw*12);});S_.part('ear',hd);}
const N_=mk('nursep'),NH=mk('nursek'),PW=mk('pairw'),AH=mk('annas'),M1=mk('midw1'),M2=mk('midw2'),BK=mk('semmbk'),CH=mk('clockh');
const setTint=f=>{for(const g of each)g.tint=f;};
// a joint inside a joint: turn by a about o, then through W
const J=(o,a,W=(x,y)=>[x,y])=>(x,y)=>{const q=rot([x,y],o,a);return W(q[0],q[1]);};
// ------------------------------------------------------------------ the nurse on her feet, pointing behind her. at {x: between her feet, y, s: px per px of the drawing}
const NP=[1190,2080];
function nurseStand(c,at,p){const s=at.s/2,d=at.dir||1,T=q=>[at.x+d*(q[0]-NP[0])*s,at.y+(q[1]-NP[1])*s];N_.set(c,T,s);NH.set(c,T,s*1.366);
  const ln=p.lean||0,W=(x,y)=>{const w=sm(y,1300,700),q=rot([x,y],[1190,1000],ln*w);return[q[0]+(p.x||0)*sm(y,2000,1000),q[1]-(p.sh||0)*sm(y,1000,700)];},sw=p.sway||0,K=(x,y)=>{const u=sm(y,1000,1900),q=W(x,y);return[q[0]+sw*u*u*16,q[1]];};
  N_.part('shoeR',(x,y)=>[x,y]);N_.part('shoeL',(x,y)=>[x,y]);N_.part('skirt',K);N_.part('bow',K);N_.part('apron',K);
  const hd0=J([1230,590],p.head||0,W),hd=(x,y)=>hd0(((x-783)*.683+653)*2,((y-257)*.683+193)*2);N_.part('bodice',W);NH.part('neck',hd);N_.part('collar',W);
  const A=p.arm||0,B=p.fore||0,up=J([1030,680],A,W),fo=J([830,790],B,up),ha=J([650,860],p.hand||0,fo);
  N_.part('armN',(x,y)=>{const w0=sm(1080-x,0,90),b=W(x,y),u=up(x,y),f=fo(x,y),h=ha(x,y),w=sm(860-x,-40,60),v=sm(660-x,-30,30);const z=[mix(u[0],f[0],w),mix(u[1],f[1],w)],y2=[mix(z[0],h[0],v),mix(z[1],h[1],v)];return[mix(b[0],y2[0],w0),mix(b[1],y2[1],w0)];});
  const cf=J([1420,720],p.cheek||0,W);N_.part('armF',cf);N_.part('handF',cf);nhead(NH,hd,p);}
// ------------------------------------------------------------------ feet that walk under a skirt: dist = how far they have come (drawing px), st = one step
const step=(dist,st,k,run=0)=>{const u=((dist/st+k)/2)%1,a=u<0?u+1:u,D=.5-.08*run;if(a<D){const v=a/D;return{x:st*(.5-v),y:0,a:v<.18?-14*(1-v/.18):v>.72?26*((v-.72)/.28)**1.5:0,g:1};}const v=(a-D)/(1-D),e=v*v*(3-2*v);return{x:st*(-.5+e),y:-(18+26*run)*sin(Math.PI*v),a:v<.45?mix(26,38+22*run,v/.45):mix(38+22*run,-14,(v-.45)/.55),g:0};};
// Anna on the nurse's arm. dist in drawing px (one step 240)
const PP_=[690,2040];
function pair(c,at,p){const s=at.s/2,d=at.dir||1,T=q=>[at.x+d*(q[0]-PP_[0])*s,at.y+(q[1]-PP_[1])*s];PW.set(c,T,s);NH.set(c,T,s*1.366);AH.set(c,T,s*1.112);
  const D=p.dist||0,st=232,ph=D/st*Math.PI,bob=Math.abs(sin(ph))*9*(p.go??1),sw=sin(ph)*(p.go??1),Nn=(x,y)=>{const w=sm(y,1700,900),q=rot([x,y],[1100,1500],(.7*sin(ph+.5)*(p.go??1)+(p.nlean||0))*w);return[q[0],q[1]-bob*.8*w];},An=(x,y)=>{const w=sm(y,1700,900),q=rot([x,y],[600,1500],(.9*sin(ph+.2)*(p.go??1)+(p.alean||0))*w);return[q[0],q[1]-bob*w+(p.dip||0)*w];};
  const hem=(W,x0,k)=>(x,y)=>{const u=sm(y,1100,1850),q=W(x,y);return[q[0]+u*u*(sw*k+(p.go??1)*-6),q[1]-u*u*bob*.4];};
  const boot=(F,n,cx,hx,o,by)=>{const f=p.go===0?{x:cx-hx,y:0,a:0}:o,hh=[cx-34,by-70],tt=[cx+60,by-10];F.part(n,(x,y)=>{const q=rot([x,y],f.a<0?hh:tt,f.a);return[q[0]+(hx-cx)*1+f.x*2+0,q[1]+f.y*2];});};
  const fN=step(D,st*.86,.5),fN2=step(D,st*.86,1.5),fA=step(D,st,0),fA2=step(D,st,1);
  const put=(n,cx,hx,f,by)=>{if(p.go===0){PW.part(n,(x,y)=>[x,y]);return;}PW.part(n,(x,y)=>{const piv=f.a<0?[cx-50,by]:[cx+50,by],q=rot([x,y],piv,f.a);return[q[0]+hx-cx+f.x*2,q[1]+f.y*2];});};
  put('nshoeB',890,1090,fN2,2000);put('nshoeF',1300,1100,fN,1990);PW.part('nskirt',hem(Nn,1060,16));PW.part('napron',hem(Nn,1060,16));
  const nh0=J([1090,590],p.nhead||0,Nn),nh=(x,y)=>nh0(((x-783)*.683+571)*2,((y-257)*.683+210)*2);PW.part('nneck',Nn);PW.part('nbody',Nn);PW.part('aarm2',An);nhead(NH,nh,{face:p.nface||{}});PW.part('ahand2',Nn);
  put('bootB',330,590,fA2,2050);put('bootF',820,590,fA,2050);PW.part('askirt',hem(An,560,20));PW.part('aapron',hem(An,560,20));PW.part('atorso',An);AH.part('neck',(x,y)=>An((345-(x-1500)*.556)*2,(227+(y-337)*.556)*2));
  PW.part('aarm',(x,y)=>An(x,y));PW.part('nhand',An);PW.part('shawl',An);const ah0=J([650,640],p.ahead||0,An),ah=(x,y)=>ah0((345-(x-1500)*.556)*2,(227+(y-337)*.556)*2);ahead(AH,ah,{face:p.aface||{},plait:-(p.plait||0)-2.5*sin(ph*1-.8)*(p.go??1)});}
// ------------------------------------------------------------------ midwives, running. n 1 or 2
const MW=[{F:M1,o:[620,100],ref:[1010,1010],foot:[870,1010],hip:[1010,560],neck:[965,365],shN:[1060,400],elN:[1030,560],shF:[885,390],elF:[830,490],st:330,hipx:1010},{F:M2,o:[1240,60],ref:[1580,1015],foot:[1470,1015],hip:[1590,510],neck:[1545,315],shN:[1640,335],elN:[1720,400],shF:[1490,345],elF:[1440,460],st:330,hipx:1585}];
function midwife(c,n,at,p){const m=MW[n-1],F=m.F,q2=q=>[(q[0]-m.o[0])*2,(q[1]-m.o[1])*2],s=at.s/2,d=at.dir||1,R=q2(m.ref),T=q=>[at.x+d*(q[0]-R[0])*s,at.y+(q[1]-R[1])*s];F.set(c,T,s);const go=p.go??1,D=p.dist||0,ph=D/m.st*Math.PI,run=p.run??1,bob=(Math.abs(sin(ph+.9))*26*run+6)*go;
  const hip=q2(m.hip),W=(x,y)=>{const w=sm(y,hip[1]+500,hip[1]-100),q=rot([x,y],hip,((p.lean||0)+1.3*sin(ph))*w);return[q[0],q[1]-bob*w];},hem=(x,y)=>{const u=sm(y,hip[1],hip[1]+760),q=W(x,y);return[q[0]+u*u*(sin(ph)*26*go+(1-run*go)*-40*sm(x,hip[0],hip[0]+500)),q[1]-bob*u*.5-u*u*(1-go*run)*0];};
  const ft=q2(m.foot),hx=(m.hipx-m.o[0])*2,foot=(k)=>{const f=go?step(D,m.st*.78,k,run):{x:k?-34:34,y:0,a:0};F.part('shoeF',(x,y)=>{const q=rot([x,y],[ft[0]+20,ft[1]-60],-19-f.a);return[q[0]+hx-ft[0]-f.x*2,q[1]+f.y*2+4];});};
  foot(1);foot(0);if(p.back)p.back();const af=J(q2(m.shF),p.armF||0,W),eF=J(q2(m.elF),p.foreF||0,af);const lim=(A,B,e,dx)=>(x,y)=>{const w=sm((e[0]-x)*dx,-40,40),a=A(x,y),b=B(x,y);return[mix(a[0],b[0],w),mix(a[1],b[1],w)];};
  F.part('armF',lim(af,eF,q2(m.elF),1));F.part('skirt',hem);F.part('bow',(x,y)=>{const q=hem(x,y);return[q[0]+6*sin(ph*2)*sm(y,hip[1]-60,hip[1]+120),q[1]];});F.part('apron',hem);F.part('neck',W);F.part('bodice',W);const hd=J(q2(m.neck),p.head||0,W);F.part('head',hd);
  if(p.lid>.5){const E=n===1?[[889,279],[934,279]]:[[1468,221],[1512,219]];for(const e of E){const z=q2(e);F.poly([[z[0]-26,z[1]-18],[z[0]+28,z[1]-18],[z[0]+28,z[1]+14],[z[0]-26,z[1]+14]],hd,'#efb48f');F.line([[z[0]-24,z[1]+4],[z[0],z[1]+9],[z[0]+24,z[1]+3]],hd,6);}}
  const an=J(q2(m.shN),p.armN||0,W),eN=J(q2(m.elN),p.foreN||0,an);F.part('armN',n===1?lim(an,eN,q2(m.elN),1):lim(an,eN,q2(m.elN),-1));}
// ------------------------------------------------------------------ Semmelweis from behind, on the bench, reaching up. at.x,y: the middle of his feet
const BP=[550,1850];
function semmBack(c,at,p){const s=at.s/2,T=q=>[at.x+(q[0]-BP[0])*s,at.y+(q[1]-BP[1])*s];BK.set(c,T,s);const W=(x,y)=>{const w=sm(y,1500,700),q=rot([x,y],[540,1300],(p.lean||0)*w);return[q[0]+(p.x||0)*sm(y,1750,1200),q[1]-(p.up||0)*sm(y,1760,1500)];};
  BK.part('legs',(x,y)=>[x+(p.x||0)*sm(y,1750,1200),y-(p.up||0)*sm(y,1760,1500)]);BK.part('armL',J([330,690],p.armL||0,W));BK.part('coat',(x,y)=>{const u=sm(y,900,1350),q=W(x,y);return[q[0]+u*u*(p.coat||0)*14,q[1]];});BK.part('neck',W);BK.part('head',J([500,570],p.head||0,W));
  const up=J([610,660],p.arm||0,W),fo=J([800,440],p.fore||0,up);BK.part('armR',(x,y)=>{const w=sm(440-y+(x-800)*.4,-50,50),a=up(x,y),b=fo(x,y),w0=sm(700-y,0,70),z=W(x,y);const m=[mix(a[0],b[0],w),mix(a[1],b[1],w)];return[mix(z[0],m[0],w0),mix(z[1],m[1],w0)];});
  p.hand=fo(930,120);p.handAt=T(p.hand);return p.handAt;}
// ------------------------------------------------------------------ the bench (bench.png). x: middle, y: floor under the front legs, w: width of the seat's front edge
function bench(c,x,y,w,o={}){const k=w/430,q=(a,b)=>[x+(a-1375)*k,y+(b-1052)*k],T=o.tint||(z=>z);const P=(L,f,lw=5)=>{c.beginPath();L.forEach((z,i)=>i?c.lineTo(...q(...z)):c.moveTo(...q(...z)));c.closePath();c.fillStyle=T(f);c.fill();c.strokeStyle='#1a1512';c.lineWidth=lw*k;c.lineJoin='round';c.stroke();},Ln=(L,col,lw)=>{c.beginPath();L.forEach((z,i)=>i?c.lineTo(...q(...z)):c.moveTo(...q(...z)));c.strokeStyle=T(col);c.lineWidth=lw*k;c.lineCap='round';c.stroke();};
  c.fillStyle='rgba(38,30,30,.34)';c.beginPath();c.ellipse(...q(1390,1040),260*k,20*k,0,0,7);c.fill();
  P([[1226,978],[1250,978],[1242,1018],[1218,1018]],'#7a5236');P([[1500,978],[1524,978],[1530,1018],[1508,1018]],'#7a5236');P([[1185,978],[1220,978],[1206,1054],[1174,1054]],'#8a5f3e');P([[1530,978],[1566,978],[1574,1054],[1544,1054]],'#8a5f3e');Ln([[1196,990],[1188,1044]],'#6b4730',3);Ln([[1552,990],[1560,1044]],'#6b4730',3);
  P([[1212,918],[1534,918],[1590,962],[1160,962]],'#b0804f');for(const L of[[[1230,930],[1400,927],[1520,931]],[[1210,942],[1330,946],[1480,940],[1548,944]],[[1190,954],[1300,952],[1420,957]]])Ln(L,'#94683f',3);P([[1160,961],[1590,961],[1588,981],[1162,981]],'#94683f');Ln([[1180,971],[1290,973],[1380,969]],'#7a5236',2.6);Ln([[1430,972],[1560,970]],'#7a5236',2.6);}
module.exports={nurseStand,pair,midwife,semmBack,bench,step,nhead,ahead,setTint,CH,BK,N_,PW,M1,M2};
if(require.main===module){const cv=S.createCanvas(2400,1500),c=cv.getContext('2d');c.fillStyle='#d8c9b0';c.fillRect(0,0,2400,1500);
  nurseStand(c,{x:300,y:700,s:.62},{face:{open:.4,wide:.5,worry:1,gaze:[.5,0],smile:-.2}});nurseStand(c,{x:760,y:700,s:.62},{arm:14,fore:-8,head:-5,lean:3,face:{worry:.4,gaze:[-.8,0],smile:-.4}});
  pair(c,{x:1200,y:700,s:.62},{dist:0,aface:{grit:.8,worry:1,gaze:[-.5,0]},nface:{worry:.8,smile:-.3,gaze:[.6,0]}});pair(c,{x:1640,y:700,s:.62},{dist:110,aface:{worry:1},nface:{smile:.3}});pair(c,{x:2060,y:700,s:.62},{dist:200,aface:{lid:1},nface:{}});
  for(let i=0;i<3;i++)midwife(c,1,{x:220+i*330,y:1450,s:.62},{dist:i*110,lean:0});for(let i=0;i<3;i++)midwife(c,2,{x:1130+i*330,y:1450,s:.62},{dist:i*110});
  bench(c,2160,1470,300);semmBack(c,{x:2130,y:1405,s:.62},{});S.fs.writeFileSync('/tmp/main/dA/x.jpg',cv.toBuffer('image/jpeg',92));}
