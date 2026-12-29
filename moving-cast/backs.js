// people from behind: four women walking away from us through a door, Pasteur at the board, and the hand that lets go of the clock (build_backs.py)
const S=require('./stage');const {cl,mix,sm,rot,sin,cos}=S;
const mk=n=>new S.Fig(n);
// g: ground point between the boots, L/R: where each boot stands, hip, neck, plait top, shoulder L/R; all in the drawing's own px (2 per sheet px)
const W={anna:{F:mk('annabk'),g:[1430,2044],bp:[1230,2030],bl:[1690,2030],hip:[1480,980],nk:[1450,580],pl:[1550,520],sL:[1290,760],hem:[1080,1800],leg:[1304,1836,96,'#fcc29f','#e39c78'],ll:[1664,1786]},
 nurse:{F:mk('nursebk'),g:[800,2040],bp:[640,2030],bl:[1000,2030],hip:[800,980],nk:[780,580],sL:[600,680],sR:[990,680],hem:[1000,1900],leg:[702,1912,92,'#6e6355','#554b40'],ll:[978,1866]},
 young:{F:mk('youngbk'),g:[1430,2044],bp:[1230,2030],bl:[1690,2030],hip:[1460,980],nk:[1430,590],sL:[1310,680],sR:[1650,660],hem:[1080,1800],leg:[1306,1840,84,'#fcc29f','#e39c78'],ll:[1664,1800]},
 big:{F:mk('bigbk'),g:[800,2040],bp:[640,2030],bl:[1000,2030],hip:[800,980],nk:[790,590],sL:[590,700],sR:[1010,680],hem:[1000,1890],w:1.12,hh:.93,leg:[702,1908,100,'#6e6355','#554b40'],ll:[978,1866]}};
const setTint=f=>{for(const k in W)W[k].F.tint=f;PB.tint=f;};
// at {x,y,s}: the ground point and page px per drawing px. p: ph (radians, one step = PI), go 0..1 how much they walk, feet [[x,y,air,lift],[..]] on the page (from walkFeet), lean, bob, head, armL, armR, sw (skirt), yaw
function walker(c,who,at,p){const m=W[who],F=m.F,s=at.s,wx=m.w||1,hy=m.hh||1,T=q=>[at.x+(q[0]-m.g[0])*s*wx,at.y+(q[1]-m.g[1])*s*hy];F.set(c,T,s);const D=F.D.parts,ph=p.ph||0,go=p.go??1,sw=(p.sw??1)*go,ln=p.lean||0,bob=(p.bob||0),roll=(p.roll||0);
  const B=(x,y)=>{const w=sm(y,m.hip[1]+260,m.hip[1]-120),q=rot([x,y],m.hip,(ln+roll)*w);return[q[0],q[1]-bob*sm(y,1700,1100)];};
  // the skirt swings from the hips, the hem a little later than the waist
  const K=(x,y)=>{const u=cl((y-m.hem[0]*.96)/(m.hem[1]-m.hem[0]*.96)),q=B(x,y),side=(x-m.hip[0])/480;return[q[0]+u*u*sw*(46*sin(ph-.7)+16*side*Math.abs(sin(ph))),q[1]+u*u*sw*(-10*sin(ph-.7)*side)];};
  for(const [k,f]of(p.feet||[]).map((f,i)=>[i,f]).sort((a,b)=>a[1][1]-b[1][1])){const n=f[2]>.12?'bootL':'bootP',o=n==='bootL'?m.bl:m.bp,ix=[m.g[0]+(f[0]-at.x)/s/wx,m.g[1]+(f[1]-at.y)/s/hy],a=n==='bootL'?mix(-24,10,sm(f[2],.12,.7)):0;const G=(x,y)=>{const q=rot([x,y],o,a,ix);return[q[0],q[1]-(f[3]||0)/s];};{const [lx0,ly0,lw,lc,ls]=m.leg,lx=n==='bootP'?lx0:m.ll[0],ly=n==='bootP'?ly0:m.ll[1],q=G(lx,ly),t=B(mix(lx+(ix[0]-o[0])*.8,m.hip[0],.18),m.hem[1]-240),L=[[t[0]-lw*.55,t[1]],[t[0]+lw*.55,t[1]],[q[0]+lw/2,q[1]+14],[q[0]-lw/2,q[1]+14]],I=(x,y)=>[x,y];F.poly(L,I,lc);F.poly([[t[0]+lw*.2,t[1]],L[1],L[2],[q[0]+lw*.16,q[1]+14]],I,ls);F.line([L[0],L[3]],I,9);F.line([L[1],L[2]],I,9);}F.part(n,G);}
  F.part('skirt',K);F.part('apron',K);const hd0=(x,y)=>{const q=rot([x,y],m.nk,p.head||0);return B(q[0]+(p.hx||0),q[1]);};
  const arm=(n,sh,a)=>{if(!D[n])return;F.part(n,(x,y)=>{const w=sm(y,sh[1]-40,sh[1]+120),q=rot([x,y],sh,a||0),b=B(x,y),z=B(q[0],q[1]);return[mix(b[0],z[0],w),mix(b[1],z[1],w)];});};
  if(m.sR)arm('armR',m.sR,p.armR);
  if(who==='nurse'){F.part('torso',B);if(p.hold){const A=m.sL,P0=[60,1010],dx=m.g[0]+(p.hold[0]-at.x)/s/wx,dy=m.g[1]+(p.hold[1]-at.y)/s/hy,S1=B(...A),l0=Math.hypot(P0[0]-A[0],P0[1]-A[1]),l1=Math.hypot(dx-S1[0],dy-S1[1]),k=cl(l1/l0,.72,1.12),a=(Math.atan2(dy-S1[1],dx-S1[0])-Math.atan2(P0[1]-A[1],P0[0]-A[0]))*180/Math.PI;const f=(x,y)=>{const ux=(P0[0]-A[0])/l0,uy=(P0[1]-A[1])/l0,X=x-A[0],Y=y-A[1],u=X*ux+Y*uy,v=-X*uy+Y*ux,q=[A[0]+u*k*ux-v*uy,A[1]+u*k*uy+v*ux],z=rot(q,A,a,S1),b=B(x,y),w=sm(u,-30,170);return[mix(b[0],z[0],w),mix(b[1],z[1],w)];};m.later=()=>{F.set(c,T,s);F.part('armL',f);};if(!p.armOver){m.later();m.later=null;}}else arm('armL',m.sL,p.armL);}
  else F.part('torso',B);
  F.part('sash',(x,y)=>{const u=cl((y-1000)/320),q=K(x,y);return[q[0]+u*u*sw*30*sin(ph-1.3),q[1]];});if(who!=='nurse')arm('armL',m.sL,p.armL);if(D.collar)F.part('collar',B);
  F.part('head',hd0);if(D.shawl){F.part('shawl',B);F.part('plait',(x,y)=>{const u=sm(y,520,920),q=rot([x,y],m.pl,(p.plait||0)*u),a=hd0(q[0],q[1]),b=B(q[0],q[1]);return[mix(a[0],b[0],u),mix(a[1],b[1],u)];});}
  return{hand:()=>{if(m.later){m.later();m.later=null;}},B:(x,y)=>T(B(x,y))};}
// feet that stay where they come down while somebody walks up the picture. pos(d) -> {x,y,s}: the middle, d = how far. land: distance between footfalls of one side = 2*st. off: half the stance, drawing px
function walkFeet(pos,d,st,off,o={}){return[0,1].map(k=>{const u=((d/st+k+(o.k||0))/2),n=Math.floor(u),a=u-n,D=.54,l0=(n*2-k-(o.k||0))*st+st*.56,l1=l0+2*st,P=q=>{const z=pos(q);return[z.x+(k?1:-1)*off*z.s,z.y];};if(a<D){const p=P(l0),h=sm(a,D-.16,D);return[p[0],p[1],h*.14,0];}const v=(a-D)/(1-D),e=v*v*(3-2*v),p=P(l0),q=P(l1),z=pos(mix(l0,l1,e));return[mix(p[0],q[0],e),mix(p[1],q[1],e),.14+.86*sin(Math.PI*v),46*z.s*sin(Math.PI*v)];});}
// the same boots, but they come down at given times (the footsteps are already in the sound). T: the times, one foot and then the other, first: which foot T[0] is. pos(t) -> {x,y,s}, the middle of the body
function feetAt(pos,t,T,first,off){return[0,1].map(k=>{let i=-1;for(let j=0;j<T.length;j++)if((j+first)%2===k&&T[j]<=t)i=j;if(i<0)i=(k+first)%2;const L=j=>{const g=(T[j+1]??T[j]+.3)-T[j],z=pos(T[j]+g*.36);return[z.x+(k?1:-1)*off*z.s,z.y];},p=L(i);if(i+2>=T.length)return[p[0],p[1],0,0];
  const up=T[i+1]+.12*(T[i+2]-T[i+1]),h=sm(t,T[i+1]-.05,up);if(t<up)return[p[0],p[1],h*.14,0];const v=cl((t-up)/(T[i+2]-up)),e=v*v*(3-2*v),q=L(i+2);return[mix(p[0],q[0],e),mix(p[1],q[1],e),.14+.86*sin(Math.PI*v),46*pos(t).s*sin(Math.PI*v)];});}
// how far through their steps they are: a whole number each time a boot comes down, even for foot 0
const stepOf=(t,T,first)=>{let i=0;while(i+2<T.length&&T[i+1]<=t)i++;return i+first+(t-T[i])/(T[i+1]-T[i]);};
// ------------------------------------------------------------------ Pasteur at the board. at {x: between his feet, y, s}. p.nib: the end of the chalk on the page
const PB=mk('pastbk');const PG=[570,2030],PF={P:[380,2030],R:[650,1990]},PS=[600,700],PN=[620,560],CT=[70,464],HW=[270,610];const {reach}=require('./handacts');
function pastBack(c,at,p){const s=at.s,T=q=>[at.x+(q[0]-PG[0])*s,at.y+(q[1]-PG[1])*s],F=PB;F.set(c,T,s);const hip=[600,1300],ln=p.lean||0,x0=p.x||0,dn=p.dn||0;
  const B=(x,y)=>{const w=sm(y,1500,700),q=rot([x,y],hip,ln*w);return[q[0]+x0,q[1]+dn];},K=(x,y)=>{const u=cl((y-1040)/480),q=B(x,y);return[q[0]+u*u*(p.coat||0)*24,q[1]];};
  const ft=p.feet||{P:{x:0,y:0,a:0},R:{x:0,y:0,a:0}},leg=(k,o)=>(x,y)=>{const f=ft[k],w=sm(y,1440,1900),b=B(x,y),q=rot([x,y],o,f.a||0);return[mix(b[0],q[0]+f.x,w),mix(b[1],q[1]+f.y,w)];},boot=(k,o)=>(x,y)=>{const f=ft[k],q=rot([x,y],o,f.a||0);return[q[0]+f.x,q[1]+f.y];};
  F.part('bootR',boot('R',[700,1960]));F.part('legR',leg('R',[700,1960]));F.part('bootP',boot('P',[460,2010]));F.part('legP',leg('P',[460,2010]));
  // the arm he writes with is on the far side of him
  // the arm as it was drawn, sleeve to chalk in one piece (build_pastback7.py), the end of the chalk exactly on the nib. his elbow is behind him, so reaching further only brings out more sleeve. it leans a little towards his shoulder
  if(p.nib){const n=[PG[0]+(p.nib[0]-at.x)/s,PG[1]+(p.nib[1]-at.y)/s],S1=B(560,900),a0=Math.atan2(900-CT[1],560-CT[0]),a1=Math.atan2(S1[1]-n[1],S1[0]-n[0]),h=cl((a1-a0)*180/Math.PI*.8,-13,13)+(p.h||0)*.35;F.part('armR',(x,y)=>rot([x,y],CT,h,n));p.stretch=n[0]-CT[0];p.turn=h;}
  F.part('coat',K);F.part('collar',B);const hd=(x,y)=>{const q=rot([x,y],PN,p.head||0);return B(q[0]+(p.hx||0),q[1]);};F.part('head',hd);F.part('armL',(x,y)=>{const o=[430,700],w=sm(y,660,860),q=rot([x,y],o,p.armL||0),a=K(x,y),b=B(q[0],q[1]);return[mix(a[0],b[0],w),mix(a[1],b[1],w)];});return p;}
const CH2=mk('clockh2');
module.exports={walker,walkFeet,feetAt,stepOf,pastBack,setTint,CH2,PB,W};
if(require.main===module){const cv=S.createCanvas(2600,1100),c=cv.getContext('2d');c.fillStyle='#b9b2a0';c.fillRect(0,0,2600,1100);let i=0;for(const [w,ph]of[['anna',0],['anna',1.6],['nurse',0],['young',1.2],['big',2.4]]){const at={x:230+i*400,y:1000,s:.42};const pos=d=>({x:at.x,y:at.y-d*.05,s:.42});walker(c,w,at,{ph,feet:walkFeet(q=>({x:at.x,y:at.y-(q-ph/Math.PI*200)*.1,s:.42}),ph/Math.PI*200,200,130),lean:2*sin(ph),roll:1.5*sin(ph),plait:6*sin(ph)});i++;}
  pastBack(c,{x:2300,y:1000,s:.42},{nib:[2010,360],h:0});S.fs.writeFileSync('/tmp/main/dR/backs.jpg',cv.toBuffer('image/jpeg',90));}
