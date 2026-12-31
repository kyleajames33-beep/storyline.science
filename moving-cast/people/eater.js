// Everybody who sits at a table and eats Mary's peach ice cream (Episode 3, scenes 1 and 2). One class; the tables per person are in people/eaters.js, the traced parts come from build_eaters.py
// p: {eat 0 spoon in the bowl .. 1 spoon at the mouth, load 0..1 ice cream on the spoon, fill 1 full bowl .. 0 empty, bowl:false no bowl, head degrees, nod -1..1, hx, hy, chest degrees, breath 0..1, x, y, dig -1..1 the spoon stirs in the bowl, hold:{x,y,a} moves bowl and hand,
//     face:{lid,gaze:[x,y],brow,worry,smile (1 as drawn, 0 a straight line, -1 sad),open,wide,chew 0..1 how much it chews,ph where in the chew (turns)}}
// eat(u), eating(t,seed), still(t) give a p. everything can be changed afterwards: {...eating(t,3),head:4}
const {Person,sp,box,eyes:measured,...C}=require('../rgtwin');const {cl,mix,sm,rot,sin,cos,R}=C;
const ang=(a,b)=>Math.atan2(b[1]-a[1],b[0]-a[0])/R,len=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1]),wrap=x=>{while(x>180)x-=360;while(x<-180)x+=360;return x;},smooth=u=>u*u*(3-2*u);
const ell=(x,y,rx,ry,a=0,n=30,f=0,t=2*Math.PI)=>{const o=[];for(let i=0;i<=n;i++){const k=f+(t-f)*i/n,q=[rx*cos(k),ry*sin(k)];o.push(rot([x+q[0],y+q[1]],[x,y],a));}return o;};
// A.cut [a,b]: angles at the elbow, counted from the upper arm round its back: up to a the forearm's crease line, from b on the round back turns from the one piece into the other
// a piece of an arm laid along the joints it has now. hand false: it goes with the upper arm (sleeve, upper arm), true: with the forearm and the hand, which turns at the wrist (B.h). both pieces have the whole round elbow, so nothing opens when they turn against each other
function lay(A,B,bd,hand,o={}){const [O,Q,o2,q2]=hand?[A.E,A.W,B.E,B.W]:[A.S,A.E,B.S,B.E],l=len(O,Q),z=len(o2,q2)/l,d=[(Q[0]-O[0])/l,(Q[1]-O[1])/l],a=ang(o2,q2)-ang(O,Q),h=hand?B.h||0:0,sew=o.sew||[-30,160],wr=o.wr||[-46,30],us=ang(A.E,A.S),fs=Math.sign(wrap(ang(A.E,A.W)-us)),back=hand&&A.cut?lay(A,B,bd,false,o):null;
 return(x,y)=>{const t=(x-O[0])*d[0]+(y-O[1])*d[1],k=(t<0?0:t>l?l:t)*(z-1);let u=rot([x+d[0]*k,y+d[1]*k],O,a,o2);if(hand){if(h){const v=sm(t-l,...wr);if(v){const r=rot(u,B.W,h);u=[mix(u[0],r[0],v),mix(u[1],r[1],v)];}}if(!A.cut||t>l*.4)return u;const g=wrap(ang(A.E,[x,y])-us),ga=Math.abs(g),w=g*fs>0?1:ga<A.cut[1]?(A.cut[2]?1-sm(ga,A.cut[0],A.cut[1]):ga<A.cut[0]?1:0):sm(ga,A.cut[1],170);if(w>=1)return u;const b=back(x,y);return[mix(b[0],u[0],w),mix(b[1],u[1],w)];}
  const w=sm(t,...sew);if(w>=1)return u;const b=bd(x,y);return[mix(b[0],u[0],w),mix(b[1],u[1],w)];};}
const CR='#fff1d6',CRS='#f7dcab',CRD='#efc98f',PE='#ffb80c',PES='#ff9412',GL='#c4e2fa',GLS='#a5d6f8',GLD='#7fb4dc';
// the glass bowl. coordinates: x from its middle, y from the rim, as in club-c.png (rim half width 147). M puts them where the person holds it. st: how much higher the foot is than there
const LEFT=[[-126,-20],[-140,-13],[-146,0],[-142,22],[-134,42],[-120,66],[-98,90],[-70,109],[-40,121],[-14,127]];
const RIM=[[-130,8],[-110,16],[-80,22],[-40,26],[0,27],[40,26],[80,22],[110,16],[132,8]];
const mir=P=>P.map(([x,y])=>[-x,y]).reverse();
function glass(S,M,o){const f=cl(o.fill??1),st=o.st||0,lw=o.lw||12,k=o.k||1,W=(x,y)=>M(x,y>128?y-st*sm(y,128,200):y),L=(P,w,c)=>S.line(P,W,w*k,c),wall=sp(LEFT,5).concat(sp(mir(LEFT),5));
 // foot and stem
 const foot=ell(0,227,71,23),stem=sp([[-38,122],[-39,146],[-30,160],[-16,171],[-15,186],[-20,204],[-28,214]],5),knob=stem.concat(sp(mir([[-38,122],[-39,146],[-30,160],[-16,171],[-15,186],[-20,204],[-28,214]]),5));
 L(stem,lw*1.9);L(mir(stem),lw*1.9);L(foot.concat([foot[0]]),lw*1.9);S.poly(foot,W,'#ffffff');S.poly(ell(0,225,62,17),W,GL);L(ell(0,227,64,19,0,16,.35,Math.PI-.35),4,GLS);
 S.poly(knob,W,'#ffffff');S.poly(sp([[-30,122],[-29,146],[-20,158],[-8,170],[-8,186],[-12,204],[-16,212],[0,219],[16,212],[12,204],[8,186],[8,170],[20,158],[29,146],[30,122]],4),W,GL);L(sp([[-24,212],[-10,220],[10,220],[24,212]]),4,GLD);L(sp([[-17,168],[0,173],[17,168]]),4.5,GLD);
 // the bowl itself
 const back=ell(0,-3,132,22,0,30,Math.PI,2*Math.PI),out=wall.concat(back.slice().reverse());L(out.concat([out[0]]),lw*1.55);S.poly(out,W,'#ffffff');
 const inn=wall.map(([x,y])=>[x*.93,mix(y,40,.055)]).filter(q=>q[1]>6),I=inn.concat(sp(RIM,4).reverse());S.poly(I,W,GLS);const I2=inn.map(([x,y])=>[x*.89,mix(y,30,.12)]).concat(sp(RIM.map(([x,y])=>[x*.9,y]),4).reverse());S.poly(I2,W,'#e3f1fb');S.poly(ell(0,0,126,17).slice(0),W,'#d9ecfa');
 // what is in it: sinks as it is eaten. seen through the glass below the rim, free above it
 if(f>.02){const d=(1-f)*(1-f*.25)*118,up=[[-200,-260],[200,-260],[200,8]].concat(sp(RIM,4).reverse(),[[-200,8]]),z=mix(.86,1,f),IW=(x,y)=>W(x*z,y-(o.up||0)+d),lvl=mix(118,-4,Math.min(1,f*1.25));
  const inside=()=>{if(lvl<116){const top=[[-150,lvl+8],[-90,lvl],[-40,lvl+5],[10,lvl-2],[70,lvl+5],[150,lvl+6]];S.poly(sp(top,5).concat([[150,140],[-150,140]]),W,CR);S.poly([[-150,92],[-80,100],[0,106],[80,98],[150,80],[150,140],[-150,140]],W,CRS);if(f<.8)L(sp(top,5),4.5);}
   if(f>.12){S.poly(sp([[-70,30],[-74,54],[-66,84],[-52,97],[-46,82],[-30,62],[-20,30]],5),IW,PE);S.line(sp([[-70,30],[-74,54],[-66,84],[-52,97]],5),IW,5*k);S.poly(sp([[-67,34],[-69,54],[-62,78],[-52,92],[-50,84],[-56,66],[-60,34]],5),IW,PES);S.poly(ell(-14,86,40,34),IW,CR);S.line(ell(-14,86,40,34,0,14,3.5,5.6),IW,3.4*k,CRS);}};
  const scoop=(x,y,rx,ry,lo)=>{const E=ell(x,y,rx,ry);S.poly(E,IW,CR);S.within(E,IW,()=>{S.poly(ell(x+lo,y+ry*.78,rx*.9,ry*.42),IW,CRS);});S.line(E,IW,7*k);for(const [a,b,c]of[[-.42,-.3,-30],[-.1,-.62,10],[.34,-.36,30],[.1,-.18,0]])S.poly(ell(x+a*rx,y+b*ry,4.6,2.6,c,10),IW,CRS);};
  const heap=()=>{const p1=ell(13,-63,48,48);S.poly(p1,IW,PE);S.line(ell(13,-63,41,41,0,16,3.5,5.9),IW,6*k,PES);S.line(p1,IW,7*k);scoop(42,-11,68,68,8);scoop(-68,2,58,58,-4);
   const p2=sp([[-80,24],[-72,2],[-50,-17],[-22,-25],[4,-19],[18,-10],[-4,2],[-16,22],[-18,40]],5);S.poly(p2,IW,PE);S.line(sp([[-73,24],[-66,4],[-47,-11],[-20,-18],[2,-13]],5),IW,5.5*k,PES);S.line(p2.slice(0,-6),IW,7*k);S.poly(ell(44,30,64,40),IW,CR);S.line(ell(44,30,64,40,0,16,3.1,4.25),IW,6.4*k);};
  S.within(I2,W,inside);if(f>.3)S.within(I2,W,()=>{});S.within(up,W,heap);if(d>8)S.within(I2,W,()=>{S.c.globalAlpha=.5;heap();S.c.globalAlpha=1;});}
 L(sp(RIM.map(([x,y])=>[x,y+5]),4),9.5,'#ffffff');L(sp(RIM,4),6.4);}
// the spoon: s along it from where it comes out of the fist, v across. tail: how far it sticks out behind. tip at s=170
function spoon(S,W0,o){const x=o.ext||0,tp=o.taper,W=(s,v)=>{const a=s+x*sm(s,10,60);return W0(a,tp===undefined?v:v*(1-.5*sm(a,tp-50,tp+2)));},lw=o.lw||9,t=o.tail||0,k=o.k||1,up=sp([[-t+4,-11],[20,-11],[56,-10],[72,-14],[88,-19],[112,-20],[136,-16],[156,-6],[168,6],[170,12]],5),lo=sp([[170,12],[160,22],[140,30],[116,33],[92,29],[78,20],[68,11],[56,9],[20,10],[-t+4,11]],5),O=up.concat(lo),end=t>0?ell(-t+4,0,11,11,0,10,Math.PI/2,1.5*Math.PI):[],P=O.concat(end);
 S.line(P.concat([P[0]]),W,lw*2*k);S.poly(P,W,'#f3f6fa');S.poly(sp([[-t,1],[30,1],[62,1],[78,6],[92,18],[116,24],[140,21],[160,12],[166,10],[158,20],[138,28],[114,31],[92,27],[78,18],[66,9],[30,8],[-t,8]],4),W,'#a9afbb');S.poly(ell(121,5,38,18.5,4),W,'#c5cad3');S.line(ell(121,5,38,18.5,4,18,1.9,4.6),W,3*k,'#8a909c');if(t>0)S.line([[-t+4,-4],[52,-4]],W,4*k,'#ffffff');}
// ice cream on the spoon, how much: 0..1
const lump=(S,W0,h,k=1,x=0)=>{if(h<.12)return;const W=(s,v)=>W0(80+(s-80)*Math.min(1,.3+h*.7)+x,v*Math.min(1,.4+h*.6)),O=sp([[80,2],[84,-14*h],[98,-34*h],[118,-40*h],[140,-33*h],[156,-14*h],[160,3],[142,14],[118,17],[96,13],[80,2]],5);S.line(O,W,7*k);S.poly(O,W,CR);S.poly(sp([[90,4],[118,8],[152,2],[142,12],[118,15],[98,12],[90,4]],4),W,CRS);S.poly(sp([[122,-37*h],[140,-30*h],[152,-12*h],[138,-10*h],[126,-20*h],[122,-37*h]],4),W,PE);S.poly(ell(102,-16*h,4,2.4,-20,8),W,CRS);};
class Eater extends Person{constructor(g){super({heads:{},poses:{},...g});if(g.look){g=this.g;const m=measured(g.art,{N:'N',F:'F'},{rest:g.look.rest??.4,lw:g.look.lw,rim:g.look.rim});g.eyes={};for(const k in m)g.eyes[k]={soft:true,...m[k],fold:g.look.fold,...(g.look[k]||{})};}}
 // ---- how hands go from the bowl to the mouth
 at(p){const S=this,g=S.g,e=smooth(cl(p.eat||0)),A=g.arm.N,B=g.arm.E,sw=g.sw??.5,D=e<sw?A:B,bw=S.bowlW,q0=bw(A.G[0],A.G[1]),f=1-cl(p.fill??1),dg=p.dig||0,s0=[q0[0]+dg*9*(g.k||1)-f*10,q0[1]+(Math.abs(dg)*8+f*34)*(g.k||1)],e1=S.head(B.G[0],B.G[1]);
  const k=g.k||1,th0=A.th+dg*5,th1=B.th+(p.head||0),d=[cos(th1*R),sin(th1*R)],P1=[s0[0]+(g.c1||[-50,-190])[0]*k,s0[1]+(g.c1||[-50,-190])[1]*k],P3=[e1[0]-d[0]*(g.slide||92)*k,e1[1]-d[1]*(g.slide||92)*k],P2=[P3[0]+(g.c2||[-46,120])[0]*k,P3[1]+(g.c2||[-46,120])[1]*k],ez=g.ez||.8;
  let G;if(e<ez){const t=e/ez,a=(1-t)**3,b=3*(1-t)**2*t,c=3*(1-t)*t*t,h=t**3;G=[a*s0[0]+b*P1[0]+c*P2[0]+h*P3[0],a*s0[1]+b*P1[1]+c*P2[1]+h*P3[1]];}else{const t=sm(e,ez,1)*.5+(e-ez)/(1-ez)*.5;G=[mix(P3[0],e1[0],t),mix(P3[1],e1[1],t)];}
  const th=mix(th0,th1,sm(e,.02,g.level||.42)),ph=th-D.th,H=(x,y)=>rot([x,y],D.G,ph,G),W=H(...D.W),So=S.body(...D.S),eb=g.elbow||[-14,0],ek=4*e*(1-e),E0=[mix(A.E[0]-A.S[0],B.E[0]-B.S[0],e)+eb[0]*ek,mix(A.E[1]-A.S[1],B.E[1]-B.S[1],e)+eb[1]*ek],E=[So[0]+E0[0],So[1]+E0[1]],h=wrap(ph-(ang(E,W)-ang(D.E,D.W)));
  return{e,D,G,th,H,J:{S:So,E,W,h},ph,first:D===A};}
 draw(c,p,T,s){const S=this,g=S.g;S.set(c,T,s);S.p=p;const f=p.face||{},ch=p.chest||0,X=p.x||0,Y=p.y||0,[hx,hy]=g.hip,br=p.breath||0,k=g.k||1;
  const bd=S.body=(x,y)=>{const w=sm(y,hy+20,g.top),q=rot([x,y],g.hip,ch*w);return[q[0]+X,q[1]+Y-br*(g.breath||7)*w];};
  const N=g.neck,o=bd(...N),nd=p.nod||0,ha=p.head||0,hd=(x,y)=>{const q=rot([x,y],N,ha);return[q[0]+o[0]-N[0]+(p.hx||0),q[1]+o[1]-N[1]+(p.hy||0)+nd*9*k];};S.head=hd;
  const nk=(x,y)=>{const w=1-sm(y,...g.neckTo);if(w>=1)return hd(x,y);const a=bd(x,y);if(w<=0)return a;const b=hd(x,y);return[mix(a[0],b[0],w),mix(a[1],b[1],w)];};
  // jaw: chin and what is round it go down when the mouth opens and go round when it chews
  const m=g.mouth,cw=f.chew||0,ph=(f.ph||0)*2*Math.PI,jx=cw*7*k*sin(ph),jy=(cw*6*(.5-.5*cos(ph))+(f.open||0)*(m.jaw||16))*k,J=g.jaw,jw=S.jawW=(x,y)=>{if(!J||(!jx&&!jy))return nk(x,y);const w=sm(y,J.y[0],J.y[1])*(1-sm(y,J.y[2],J.y[3]))*sm(Math.abs(x-J.x),J.w*1.25,J.w*.55);return nk(x+jx*w,y+jy*w);};S.jx=jx;S.jy=jy;
  const F=g.arm.F,hm=p.hold||{};const rb=(x,y)=>{const b=bd(...F.W),q=rot([x,y],F.W,hm.a||0);return[q[0]+b[0]-F.W[0]+(hm.x||0),q[1]+b[1]-F.W[1]+(hm.y||0)];};S.bowlW=rb;
  if(g.back)for(const n of g.back)S.part(n,hd);S.part('head',jw);S.faceNow(jw,f);
  for(const n of g.torso||['torso'])S.part(n,bd);
  const a=S.now_=S.at(p);if(g.behindArm)g.behindArm(S,p,bd);
  if(p.bowl!==false)glass(S,(x,y)=>rb(g.bowl.x+x*g.bowl.k,g.bowl.y+y*g.bowl.k),{fill:p.fill,st:g.bowl.st,up:g.bowl.up,lw:g.lw,k:g.bowl.k});
  const late=a.e<.03&&!g.spoonOver;S.part('armF',(x,y)=>{const w=F.w?F.w(x,y):1-sm(x,F.x[0],F.x[1]);if(w<=0)return bd(x,y);const r=rb(x,y);if(w>=1)return r;const b=bd(x,y);return[mix(b[0],r[0],w),mix(b[1],r[1],w)];});
  for(const n of g.over||[])S.part(n,bd);S.near(a,p,bd);if(g.last)g.last(S,p,bd);return S;}
 near(a,p,bd){const S=this,g=S.g,k=g.k||1,D=a.D,fn=lay(D,a.J,bd,true,{wr:g.wr,sew:D.sew}),up=lay(D,a.J,bd,false,{sew:D.sew}),W=(s,v)=>{const q=rot([s*k,v*k],[0,0],a.th);return[a.G[0]+q[0],a.G[1]+q[1]];};
  const sleeve=()=>{for(const n of[].concat(D.sleeve||[],D.up||[]))S.part(n,up);},arm=()=>{for(const n of[].concat(D.part))S.part(n,fn);};
  // the part of the spoon that is in the mouth isn't drawn
  const M=S.jawW(...g.mouth.at),d=[cos(a.th*R),sin(a.th*R)],op=(p.face||{}).open||0,lim=(M[0]-a.G[0])*d[0]+(M[1]-a.G[1])*d[1]+60*k*sm(op,.12,.4),ext=(g.ext??40)*sm(a.e,.2,.66),cut=a.e>.6&&lim<(172+ext)*k,tail=D.tail??g.tail??112,load=p.load??0,held=()=>{const f=()=>{if(load>.03&&a.e>0)lump(S,W,cl(load)*(.55+.45*sm(a.e,0,.12))*(cut?sm(lim/k-ext,98,158):1),1,ext);};spoon(S,W,{tail,lw:g.slw||8,k,ext,taper:cut&&!load?lim/k:undefined});f();};
  sleeve();
  if(cut){const l=lim/k,q=[W(-400,-300),...[-300,-46,-36,-27,-18,-9,0,9,18,27,36,46,300].map(v=>W(l-Math.min(46,v*v/42),v)),W(-400,300)];S.within(q,(x,y)=>[x,y],held);if(g.tash)S.tash(S.jawW,p.face||{});else if(op<.06){S.lips(S.jawW,p.face||{},true);S.line(sp([W(lim/k-6,-9),W(lim/k+1,-4),W(lim/k+1,4),W(lim/k-6,9)],4),(x,y)=>[x,y],(g.slw||8)*.9);}}else held();
  arm();}
 // ---- the face
 lineY(){const m=this.g.mouth;if(m.q)return m;m.q=sp(m.pts,8);m.L=m.pts[0];m.R=m.pts[m.pts.length-1];return m;}
 mouthW(W,f){const S=this,m=S.lineY(),s=f.smile??1,cw=f.chew||0,ph=(f.ph||0)*2*Math.PI,op=f.open||0,wd=f.wide||0,cx=(m.L[0]+m.R[0])/2,hw=(m.R[0]-m.L[0])/2,q=1-cw*(.1+.07*sin(ph*1))+(op>.05?wd*.12*op-(1-Math.max(0,wd))*.16*sm(op,.3,1):0),bow=x=>{const u=cl((x-m.L[0])/(m.R[0]-m.L[0])),i=m.q;let a=i[0],b=i[1];for(let j=0;j+1<i.length;j++){a=i[j];b=i[j+1];if(b[0]>=x)break;}const y=mix(a[1],b[1],cl((x-a[0])/((b[0]-a[0])||1)));return y-mix(m.L[1],m.R[1],u);};
  const mb=m.mb??(m.mb=Math.max(...m.q.map(q=>Math.abs(bow(q[0]))))),ks=(1-s)*(m.flat||1)+cw*.35*(.5-.5*cos(ph));return(x,y)=>{const u=(x-m.L[0])/(m.R[0]-m.L[0]),b=u>0&&u<1?bow(x):0,w=sm(u,-.45,-.05)*(1-sm(u,1.05,1.45));return W(cx+(x-cx)*mix(1,q,sm(Math.abs(x-cx),hw*1.7,hw*1.1)),y-ks*b+ks*mb*(m.drop??.6)*w);};}
 lips(W,f,again){const S=this,m=S.lineY(),op=f.open||0,MW=S.mouthW(W,f);if(op>.05&&!again){const n=22,t=[],b=[],h=(m.h||46)*op*(1-.2*Math.max(0,f.wide||0)),q=m.q;for(let i=0;i<=n;i++){const u=i/n,j=u*(q.length-1),a=Math.floor(j),v=j-a,z=q[Math.min(a+1,q.length-1)],P=[mix(q[a][0],z[0],v),mix(q[a][1],z[1],v)],e=m.in||.1,w=Math.pow(Math.max(0,sin(Math.PI*cl((u-e*.4)/(1-e*.8)))),1.25);t.push(P);b.push([P[0],P[1]+h*Math.pow(w,.55)]);}
   const Q=t.concat(b.slice().reverse());S.poly(Q,MW,'#4a1a1a');S.within(Q,MW,()=>{if(op>.18)S.poly(t.map(([x,y])=>[x,y-4]).concat(t.map(([x,y],i)=>[x,y+Math.min(13,h*.34)*Math.pow(4*(i/n)*(1-i/n),.4)]).reverse()),MW,'#f8f2e6');if(op>.34){const x=(m.L[0]+m.R[0])/2,y=Math.max(...b.map(q=>q[1]));S.poly(ell(x,y+h*.12,(m.R[0]-m.L[0])*.26,h*.42),MW,'#cf6a5c');}});S.line(b.slice(1,-1),MW,(m.lw||8)*cl(h/14,.1));}
  if(S.D.parts.mouth)S.part('mouth',MW);else if(m.line!==false)S.line(m.q,MW,m.lw||8);if(m.after)m.after(S,MW,f);}
 // a moustache: over the mouth and over the spoon. it goes along when he chews, talks and smiles
 tash(W,f){const S=this,t=S.g.tash;if(!t)return;const s=f.smile??1,o=f.open||0;S.part(t.n,(x,y)=>{const u=(x-t.c[0])/t.w;return W(x+S.jx*.5,y-S.jy*.12-((s-1)*7+o*2)*u*u+(f.chew||0)*2*sin((f.ph||0)*6.283));});}
 faceNow(W,f){const S=this,g=S.g,lid=cl(f.lid||0),gz=f.gaze||[0,0];
  for(const k of['F','N']){const e=g.eyes[k];if(e)S.orb(k,W,lid,gz,e);}
  for(const n of g.glasses||[])S.part(n,W);
  for(const [n,o,d]of(f.frown&&g.browsHard)||g.brows||[])S.part(n,(x,y)=>{const q=rot([x,y],o,d*(f.worry||0)*12);return W(q[0],q[1]-(f.brow||0)*14*(g.k||1));});
  S.lips(W,f);S.tash(W,f);if(g.nose)for(const n of[].concat(g.nose))S.part(n,W);}
 // an eye with a ring round it: the lid is skin that comes down inside the ring. e:{pc (middle of the pupil, looking nowhere),pr,pk (how far it goes),ring,lw,skin,lash:[[..],..] lines at the end of the lid,flash [a,b] how far the lid's line sticks out left and right,top:{w,c} the ring above the lid when it is half shut}
 orb(n,W,lid,gz,e){const S=this;if(e.soft){const E=S.D.eyes[n],[x0,y0,x1,y1]=box(E);if(lid>.16||e.crease){const t=[];for(let i=0;i<=14;i++){const x=mix(x0+1,x1-1,i/14);let a=1e9;for(let j=0;j<E.length;j++){const p=E[j],r=E[(j+1)%E.length];if((p[0]-x)*(r[0]-x)<=0&&p[0]!==r[0])a=Math.min(a,mix(p[1],r[1],(x-p[0])/(r[0]-p[0])));}t.push([x,a-(e.up||4)*(1-sm(lid,.16,.5))]);}S.line(t,W,(e.fw||3.2)*(e.crease?1:sm(lid,.1,.3)),e.fold||'#a8643a');}const px=cl(e.pc[0]+gz[0]*e.pk[0],x0+e.pr[0]*.8,x1-e.pr[0]*.62),py=cl(e.pc[1]+gz[1]*e.pk[1],y0+e.pr[1]*.8,y1-e.pr[1]*.75);S.eye(E,W,lid,[0,0],{...e,pc:[px,py]});return;}if(!e.O){const E=S.D.eyes[n],[x0,y0,x1,y1]=box(E),cx=(x0+x1)/2,cy=(y0+y1)/2,r=e.ring||8,fx=1+r*.5/((x1-x0)/2),fy=1+r*.5/((y1-y0)/2);e.O=E.map(([x,y])=>[cx+(x-cx)*fx,cy+(y-cy)*fy]);e.b=box(e.O);}
  const O=e.O,[x0,y0,x1,y1]=e.b,h=y1-y0,Q=O.concat([O[0]]),ab=x=>{let a=1e9,b=-1e9;for(let i=0;i<O.length;i++){const p=O[i],q=O[(i+1)%O.length];if((p[0]-x)*(q[0]-x)<=0&&p[0]!==q[0]){const y=mix(p[1],q[1],(x-p[0])/(q[0]-p[0]));a=Math.min(a,y);b=Math.max(b,y);}}return[a,b];};
  S.poly(O,W,'#fffefb');S.within(O,W,()=>{const px=e.pc[0]+gz[0]*e.pk[0],py=e.pc[1]+gz[1]*e.pk[1]+lid*h*.06;if(e.iris)S.poly(ell(px,py,e.pr[0]*1.45,e.pr[1]*1.35),W,e.iris);S.poly(ell(px,py,...e.pr),W,'#120e0d');if(e.hi!==0)S.poly(ell(px-e.pr[0]*.05,py-e.pr[1]*.42,e.pr[0]*.27,e.pr[1]*.25),W,'#ffffff');});
  const top=e.top||{},half=sm(lid,.12,.4);
  if(lid<.03){S.line(Q,W,e.ring||8);for(const q of e.lash||[])S.line(sp(q),W,(e.lw||8)*.7);return;}
  const ly=y0+h*mix(.02,.86,lid),L=[],n_=16;let a0=x1,a1=x0;for(let i=0;i<=60;i++){const x=mix(x0+.5,x1-.5,i/60),[a,b]=ab(x);if(a<=ly&&b>=ly){a0=Math.min(a0,x);a1=Math.max(a1,x);}}for(let i=0;i<=n_;i++){const u=i/n_;L.push([mix(a0,a1,u),ly+mix(-3,h*.075,sm(lid,.6,1))*4*u*(1-u)]);}
  const above=[[x0-20,y0-20],[x1+20,y0-20],[x1+20,ly]].concat(L.slice().reverse(),[[x0-20,ly]]),below=[[x0-20,ly]].concat(L,[[x1+20,ly],[x1+20,y1+20],[x0-20,y1+20]]);
  S.within(O,W,()=>{S.poly(above,W,e.skin);if(e.shade)S.within(above,W,()=>S.line(L.map(([x,y])=>[x,y-4]),W,12,e.shade));if(lid>.93)S.poly(below,W,e.skin);});
  const shut=sm(lid,.7,.92),tw=mix(mix(e.ring||8,top.w||e.ring||8,half),3.6,shut);S.within(above,W,()=>S.line(Q,W,tw,lid>.82?top.c||e.fold||'#a8643a':half>.5?top.c:undefined));if(lid<=.93)S.within(below,W,()=>S.line(Q,W,(e.ring||8)*mix(1,e.low||.8,half)));
  const fl=e.flash||[0,0];S.line([[a0-fl[0]*half,ly+(e.fy||[-1,-1])[0]*half],...L.slice(1,-1),[a1+fl[1]*half,ly+(e.fy||[-1,-1])[1]*half]],W,e.lw||8);for(const q of e.lash||[])S.line(sp(q.map(([x,y])=>[x,y+(ly-q[q.length-1][1])*half])),W,(e.lw||8)*.7);}
}
// ---- poses and loops
// u 0 spoon in the bowl .. 1 at the mouth. down: on the way back, the spoon is empty
const eat=(u,down)=>{const e=smooth(cl(u)),o=down?0:sm(e,.42,.74)*(1-sm(e,.9,.99));return{eat:u,load:down?0:1,nod:.35*(1-e),face:{lid:mix(.12,.5,sm(e,.75,1)),gaze:[mix(.35,.1,e),mix(.75,.35,e)],smile:mix(1,.9,e),open:o*.55,brow:.35*sm(e,.7,1)}};};
const rnd=n=>{const x=sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x);};
// one spoonful after the other. seed: another number for every person. o:{pace 1 (bigger is slower), up:.45, hold:.4, down:.4}
const PLAN={};
function eating(t,seed=0,o={}){const pc=(o.pace||1)*mix(.86,1.22,rnd(seed*3.7+1)),U=(o.up||.45),H=(o.hold||.4),D=(o.down||.4),key=[seed,pc,U,H,D].join();const A=PLAN[key]||(PLAN[key]=[{t0:-rnd(seed*9.1+4)*3.4-.2,i:0}]);const dur=i=>({dig:mix(.35,.8,rnd(seed*17+i*5+2))*pc,up:U*mix(.95,1.15,rnd(seed+i*3+7)),hold:H*mix(.9,rnd(seed*5+i*11)>.72?2.6:1.25,rnd(seed*2+i*13)),down:D*mix(.95,1.2,rnd(seed*4+i*19)),chew:mix(.9,1.9,rnd(seed*6+i*23+3))*pc});
 let j=A.length-1;while(true){const a=A[A.length-1],d=dur(a.i),T=d.dig+d.up+d.hold+d.down+d.chew;if(a.t0+T>t)break;A.push({t0:a.t0+T,i:a.i+1});}j=A.length-1;while(j>0&&A[j].t0>t)j--;
 const i=A[j].i,d=dur(i),x=t-A[j].t0,t1=d.dig,t2=t1+d.up,t3=t2+d.hold,t4=t3+d.down,T=t4+d.chew,bliss=rnd(seed*7+i*31)>.45?1:0,look=rnd(seed*8+i*37)*2-1,br=.5+.5*sin(t*1.7+seed*2.1),tilt=(rnd(seed*12+i*41)-.5)*5;
 const near=sm(x,t1+d.up*.55,t2)*(1-sm(x,t4-.05,t4+.45)),wob=sin(t*.9+seed*1.7)*1.1,b=C.blink(x,[t4+d.chew*.75]);let p;
 const F=(f)=>({lid:.12,gaze:[.3,.6],smile:1,open:0,brow:0,chew:0,ph:0,...f});
 if(x<t1){const q=x/t1;p={eat:0,load:0,dig:sin(q*Math.PI*2)*sm(q,0,.2)*(1-sm(q,.75,1)),face:F({lid:.14,gaze:[.3,.75]})};}
 else if(x<t2)p=eat((x-t1)/d.up);
 else if(x<t3){const q=(x-t2)/d.hold;p={eat:1,load:0,face:F({lid:mix(.5,bliss?1:.55,sm(q,0,.4)),gaze:[.1,.35],smile:mix(.9,1.05,q),brow:mix(.35,.6,sm(q,0,.5))})};}
 else{const q=cl((x-t3)/d.down),r=x-t3,cw=sm(r,d.down*.35,d.down*.9)*(1-sm(x,T-.3,T-.02)),l0=bliss?mix(1,.42,sm(r,.25,.85)):mix(.55,.3,sm(r,0,.5)),l1=mix(l0,.12,sm(x,T-.55,T-.15));p={eat:x<t4?1-q:0,load:0,face:F({lid:Math.max(l1,b),gaze:[mix(.1,look*.8,sm(r,.35,.75)*(1-sm(x,T-.4,T-.1)))+.3*sm(x,T-.4,T),mix(.35,.05,sm(r,.35,.75))+.7*sm(x,T-.4,T-.05)],brow:mix(.6,.1,sm(r,.3,1)),chew:cw,ph:r*(2.1+rnd(seed*3+i)*.5),smile:mix(1,.72,cw)})};}
 p.head=wob*.6+tilt*near;p.nod=(p.nod??.35*(1-smooth(p.eat||0)))*(x<t4?1:1-sm(x,t4,t4+.4)*(1-sm(x,T-.4,T)));p.breath=br;p.chest=sin(t*.8+seed)*.5-near*.5;p.fill=o.fill??1;if(x<t1&&j>=0&&p.nod<.35)p.nod=.35;return p;}
// holds the spoon in the mouth, eyes shut, bliss
const still=(t=0,seed=0)=>({eat:1,load:0,breath:.5+.5*sin(t*1.5+seed),head:3.4*sin(t*.9+seed*1.3),chest:.6*sin(t*.9+seed*1.3-.4),nod:-.12,face:{lid:1,gaze:[0,.3],smile:1.06,brow:.55+.12*sin(t*1.5+seed),open:0}});
module.exports={Eater,eat,eating,still,glass,spoon,lump,ell,sp,...C};
