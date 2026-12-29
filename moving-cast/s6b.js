// Scene 6, part 2. He makes it four o'clock.
const FL=require('./floor1');const {pale,walk,S,A,H,TI,mk,annaT,annaShade,flat,SH,poly,em,looks}=FL;const X=require('./six'),BK=require('./backs');const {cam,put,inv,stand,dirs,trk,blink,cl,mix,sm,rot,sin,cos}=S;const {oval,live}=A;const {motes}=require('./office');
const V=S.talk('6b'),END=32.9,Y=new H.Hall(),LW=new H.Flat('longwall');X.setTint(TI);BK.setTint(TI);
const anna=mk('annas'),semk=mk('semmk'),semf=mk('semmf'),ss=mk('semm');Object.assign(ss.D.parts,S.art('semup').parts);ss.cfg.arms.upN={E:[-15,650],W:[79,390],hand:-75,ew:44,sew:[-30,90],parts:[['upN']]};ss.cfg.arms.upF={E:[906,535],W:[786,335],hand:-100,ew:44,sew:[-30,90],parts:[['upF']]};
//        1  2    3    4    5     6     7     8     9     10    11    12
const C=[0,1.95,8.60,10.42,11.32,13.22,16.42,18.72,20.42,22.6,28.2];const shot=t=>{let i=0;while(i+1<C.length&&t>=C[i+1])i++;return i;};
X.neckFix(ss);
// behind a sharply bent knee, so the fold never shows the coat or the floor through it
{const p0=ss.part;ss.part=function(n,f,...a){if(this.knees&&(n==='legN'||n==='legF')){const K=this.leg[n[3]],vx=(K.h[0]+K.an[0])/2-K.kn[0],vy=(K.h[1]+K.an[1])/2-K.kn[1],l=Math.hypot(vx,vy)||1,d=cl((l-90)/160)*62,o=[];for(let i=0;i<20;i++)o.push([K.kn[0]+vx/l*d+40*cos(i*Math.PI/10),K.kn[1]+vy/l*d+40*sin(i*Math.PI/10)]);this.poly(o,(x,y)=>[x,y],'#645c53');}return p0.call(this,n,f,...a);};}
semk.tint=pale(.75);ss.tint=pale(.7);X.BK.tint=pale(.6);
const TK=[11.47,11.85,12.05,12.27,12.47,12.57,12.69],BONG=[12.90,13.55,14.20,14.85];
const ps=y=>1.39*(y-646);                       // how tall a grown-up is, in corridor px, with their feet at y
// ------------------------------------------------------------------ 1. she reaches for him
function one(c,t){cam(c,1200,668,2.05);Y.draw(c,t,{mins:235.6});c.setTransform(1,0,0,1,0,0);const s=.86,ox=150,oy=1080-1068*s,T=q=>[ox+q[0]*s,oy+q[1]*s],at={x:ox+1685*s,y:oy+1330*s,s};flat(c,[[200,1010],[500,960],[1080,985],[1120,1050],[900,1090],[300,1090]].map(T),SH);annaShade(c,at);
  const [o,w]=V.lip('anna',t),e=em(V,'anna',t),r=trk(0,[[.12,.5,1,.9]])(t),b=sin(t*2.6);
  const p={chest:-6*r+b*.8+e*1.5,sh:3*b+8*r,x:-10*r,head:trk(0,[[.1,.4,-7],[1.2,.5,-3]])(t)-e*2,belly:.5+.5*b,plait:2*r,armN:{bend:-1,v:'ln',w:[mix(1372,1196,r),mix(660,612,r)+4*b],h:mix(0,-14,r)},armF:{bend:-1,v:'lf',w:[mix(1262,1130,r),mix(662,628,r)+4*b],h:mix(0,-22,r)},face:{open:o,wide:w,worry:1,brow:.45,lid:Math.max(.02,blink(t,[1.75])),gaze:[-1,-.05]}};anna.draw(c,p,annaT(at),s);
  // he sees his own hand next to hers. then the hand comes away, the shoulders go back, and the weight comes up off the knee: the wide shot goes on from there
  const l=trk(0,[[.75,.3,1]])(t),bk=sm(t,1.34,1.62),up=sm(t,1.50,2.02)**1.15,dx=-120*up,dy=-96*up,T2=q=>{const w=sm(q[1],1088,820);return T([q[0]+dx*w,q[1]+dy*w]);};
  semk.draw(c,{chest:-2-15*bk-3*up,sh:2*sin(t*2)*(1-bk)+16*bk,head:trk(10,[[.7,.3,-3],[1.34,.2,4],[1.52,.3,-3]])(t),hair:trk(0,[[1.36,.16,8],[1.62,.3,2]])(t),armN:{u:-8*up,f:-10*up},armF:{v:'armF',w:[mix(900,838,bk)-14*sin(bk*Math.PI),mix(742,566,bk)],h:mix(14,-62,bk)},face:{worry:1,brow:trk(.4,[[.72,.2,.9],[1.34,.18,1.25]])(t),lid:Math.max(-.08*bk+.02*(1-bk),blink(t,[.7])),gaze:looks([[0,.5,.9],[.76,1,-.05],[1.10,.7,.55],[1.40,1,-.05]])(t),smile:-.3-.3*bk,open:0}},T2,s);}
// ------------------------------------------------------------------ 2. he jumps away from her, hands in the air
const SM=.42;
const trk2=(t,K)=>{const n=K.length;if(t<=K[0][0])return K[0][1];if(t>=K[n-1][0])return K[n-1][1];let i=0;while(t>K[i+1][0])i++;const sl=j=>j<=0||j>=n-1?0:(K[j][1]-K[j-1][1])*(K[j+1][1]-K[j][1])<=0?0:(K[j+1][1]-K[j-1][1])/(K[j+1][0]-K[j-1][0]),h=K[i+1][0]-K[i][0],u=(t-K[i][0])/h;return(2*u**3-3*u*u+1)*K[i][1]+(u**3-2*u*u+u)*h*sl(i)+(-2*u**3+3*u*u)*K[i+1][1]+(u**3-u*u)*h*sl(i+1);};
function handsUp(t,k=1){const [o,w]=V.lip('semm',t),e=em(V,'semm',t),b=sin(t*3.1);const p={x:0,y:6,hip:0,chest:0,sh:3*b,head:0,hair:0,coat:0,coaty:0,legs:stand(ss,{f:14,n:-14}),armN:{v:'upN',u:0,f:0},armF:{v:'upF',u:0,f:0},face:{open:o,wide:w,smile:-.3,brow:.9,worry:1,lid:-.08,gaze:[.8,.1]}};live(V,'semm',p,t,.6);
  const sh=trk(0,[[3.32,.16,1],[3.5,.16,-1],[3.68,.16,1],[3.86,.18,0]])(t);p.armN.u+=4*e-2*b;p.armN.f+=9*e-5*b+16*sh;p.armN.h=(p.armN.f||0)+8*sh;p.armF.u+=5+2*e+2*b;p.armF.f+=15+7*e+5*b+16*sh;p.armF.h=(p.armF.f||0)+8*sh;return p;}
// one arm through a list of poses: [when, how long, [drawn hand, upper arm, forearm, hand (directions on the page)], springiness]. the drawn hand changes while the arm is moving
const AN=(o,p)=>Math.atan2(p[1]-o[1],p[0]-o[0])*180/Math.PI,dirOf=(k,q)=>{const g=ss.cfg.arms[q.v],s0=ss.J['S'+k],f=AN(g.E,g.W);return[q.v,(q.u||0)+AN(s0,g.E),(q.f||0)+f,(q.h??q.f??0)+(g.hand??f)];};
const near1=(b,a)=>{while(b-a>180)b-=360;while(b-a<-180)b+=360;return b;};
const poses=(k,first,K)=>t=>{let v=first[0],a=first.slice(1);for(const [t0,d,P,z]of K){if(t<=t0)break;const u=S.st(t,t0,d,z??.82);a=a.map((q,j)=>q+(near1(P[j+1],q)-q)*u);if(u>.45)v=P[0];}return dirs(ss,k,v,...a);};
// his own hands. he pulls them in and looks at what is on them, holds them out, cannot bear them near him, and then one gives the order while the other is kept well away
const T3=2.92;let H3=null;const own3=t=>{if(!H3){const p=handsUp(T3);H3={N:poses('N',dirOf('N',p.armN),[[T3,.36,['nBack',98,-24,-34]],[3.42,.20,['nBack',86,-14,-16]],[4.16,.26,['nBack',122,26,30]],[4.60,.40,['nBack',124,58,66]],[5.20,.6,['nBack',118,66,72]]]),F:poses('F',dirOf('F',p.armF),[[T3+.08,.36,['fPalm',88,-46,-34]],[3.46,.20,['fPalm',66,-34,-16]],[4.20,.24,['fWave',44,-36,-52]],[4.52,.26,['fPoint',14,-10,-6]],[4.92,.16,['fPoint',22,-20,-22]],[5.08,.18,['fPoint',12,-6,-2]],[5.42,.6,['fRelax',56,26,34]]])};}
  const e=em(V,'semm',t);return{N:H3.N(t),F:H3.F(t),e};};
// the bench, where it stands before he needs it
const BW0=[880,800,103],benchBy=c=>X.bench(c,...BW0,{tint:TI});
// 1.95 to 8.60 is one steady picture: he backs away from Anna to the left of the bench, the old nurse hurries in behind her and stops between them. nobody jumps, nobody goes missing
const CAM2=[985,676,2.0],AX2=1712,FX=x=>430+(x-738)*((AX2-578-430)/584);
function two(c,t){cam(c,...CAM2);Y.draw(c,t,{mins:235.7,one:.0});benchBy(c);c.setTransform(1,0,0,1,0,0);const as=.455,at={x:AX2,y:1062,s:as};annaShade(c,at);const r=1-sm(t,2.1,2.7),b=sin(t*2.6),b1=Math.sin(t*5);
  if(t>5.0)oldNurse(c,t);
  anna.draw(c,{chest:-5*r+b,sh:3*b,head:trk(-6,[[2.2,.4,-2],[4.6,.5,2],[5.50,.35,-3],[6.20,.4,3],[7.45,.35,-2],[8.15,.4,2]])(t),belly:.5+.5*b,armN:{bend:-1,v:'ln',w:[mix(1366,1210,r),mix(640,612,r)+3*b],h:-10*r},armF:{bend:-1,v:'lf',w:[mix(1256,1140,r),mix(642,626,r)+3*b],h:-16*r},face:{worry:1,brow:.8,lid:Math.max(.02,blink(t,[3.1,5.45,7.4])),gaze:looks([[1.9,-1,-.25],[5.50,.55,-1],[5.98,-.5,-1],[6.38,-1,-.6],[7.46,-.35,-1],[8.18,-1,-.3]])(t),open:trk(0,[[2.0,.15,.35],[2.9,.4,0]])(t),grit:sm(t,4.4,4.8)*.7*(1-.6*sm(t,5.5,6.0))}},annaT(at),as);
  // he is still coming up off the floor. a boot goes down behind him (2.00), then two big steps backwards: 2.34, and the last one at 2.68 stops him falling over
  const X=FX(trk2(t,[[1.95,1322],[2.05,1296],[2.34,1066],[2.60,846],[2.82,736],[3.08,730],[3.4,738]])),gy=x=>mix(1015,1050,sm(x,FX(900),FX(1320))),ax={x:X,y:gy(X),s:SM,dir:1},J=ss.J;if(t>=5.72){three(c,t);return;}const p=handsUp(t);
  const ank=(X0,k)=>[X0+(J.legs[k].ank[0]-S.MID.semm)*SM,gy(X0)+(J.legs[k].ank[1]-S.SOLE.semm)*SM];
  // a foot: [when it lands, where]. in the air just before that
  const ft=(k,P,h)=>{let i=0;while(i+1<P.length&&t>P[i+1][0]-P[i+1][2])i++;const [t1,x1,air]=P[i],b2=ank(x1,k);if(!i||t>=t1){const v=inv('semm',ax,...b2),nx=P[i+1],r=nx?18*sm(t,nx[0]-nx[2]-.10,nx[0]-nx[2]):0;return{x:v[0],y:v[1]-r*1.2,a:-r+(i&&t<t1+.12?0:0)};}const q=cl((t-t1+air)/air),e=q*q*(3-2*q),a=ank(P[i-1][1],k),L=cl(Math.abs(x1-P[i-1][1])/300),v=inv('semm',ax,mix(a[0],b2[0],e),mix(a[1],b2[1],e)-h*L*sin(Math.PI*q));return{x:v[0],y:v[1],a:mix(-18,20,sm(q,.1,.8))*(1-sm(q,.82,1))*L,air:1};};
  p.legs={N:ft('N',[[0,FX(1262),0],[2.00,FX(1168),.24],[2.68,FX(700),.30]],44),F:ft('F',[[0,FX(1372),0],[2.34,FX(930),.27],[3.06,FX(764),.27]],40)};
  const hit=(q,w,k)=>t>q-.05?k*Math.exp(-(((t-q-.05)/w)**2)):0;p.x=0;p.y=trk2(t,[[1.95,470],[2.05,400],[2.34,150],[2.55,92],[2.68,96],[2.95,40],[3.4,14]])+hit(2.00,.06,20)+hit(2.34,.07,34)+hit(2.68,.09,60)+5;
  // hips go first, the chest is thrown back, folds forward over the second step, then tips back again when the last boot catches him
  p.hip=trk2(t,[[1.95,10],[2.34,-2],[2.7,4],[3.1,0]]);p.chest+=trk2(t,[[1.95,-2],[2.10,-9],[2.36,7],[2.56,-3],[2.80,-19],[3.12,1],[3.5,-5]])+trk(0,[[4.35,.4,7],[5.1,.5,2]])(t);
  p.head+=trk2(t,[[1.95,4],[2.12,10],[2.36,-8],[2.60,2],[2.80,14],[3.1,-1],[3.3,2]])+trk(0,[[3.3,.3,4],[3.95,.4,-4],[4.4,.3,2]])(t);p.coat=trk2(t,[[1.95,.6],[2.2,2.6],[2.6,2.0],[2.8,-.6],[3.1,0]]);p.hair=trk2(t,[[1.95,-4],[2.15,-9],[2.45,2],[2.7,-8],[2.95,4],[3.3,0]]);
  // hands: the far one is already up between them, the near one shoves off his knee; both go up out of her reach, and swing wide while he is falling
  const kF=sm(t,1.93,2.20),wob=trk2(t,[[2.36,0],[2.58,.3],[2.78,1],[3.02,-.25],[3.25,0]]);
  // the near hand shoves down off the knee till the arm is straight, and the arm flies out to the side and up. (it used to go up in front of his chest, and the elbow folded the wrong way)
  {const q=dirOf('N',{v:'upN',u:p.armN.u-26*wob,f:p.armN.f-30*wob,h:p.armN.h-20*wob}),up=v=>{while(v<180)v+=360;while(v>=540)v-=360;return v;},E=[q[1],up(q[2]),up(q[3])],K=[[1.90,96,20,34],[2.02,98,58,58],[2.12,106,112,108],[2.22,120,174,176],[2.33,132,232,236]],k=sm(t,2.22,2.50),a=[1,2,3].map(j=>mix(trk2(t,K.map(z=>[z[0],z[j]])),E[j-1],k));p.armN=dirs(ss,'N',t<2.16?'nBack':'upN',...a);}
  p.armF={...p.armF,u:mix(52,p.armF.u+26*wob,kF),f:mix(26,p.armF.f+34*wob,kF),h:mix(20,p.armF.h+22*wob,kF)};
  if(t>T3){const q=own3(t),e=q.e;p.armN=q.N;p.armF=q.F;p.armN.f+=-5*e;p.armN.h=(p.armN.h||0)-6*e;p.armF.f+=-5*e;p.armF.h=(p.armF.h||0)-7*e;p.chest+=trk(0,[[2.98,.4,6],[3.42,.2,10],[4.16,.24,-9],[4.52,.3,4],[5.40,.6,1]])(t);p.head+=trk(0,[[2.98,.35,11],[3.42,.2,2],[3.72,.3,9],[4.16,.22,-13],[4.52,.28,-1],[5.40,.6,10]])(t);p.sh+=trk(0,[[3.0,.4,8],[4.16,.2,20],[4.7,.5,4],[5.4,.6,-6]])(t);p.x+=trk(0,[[3.42,.25,14],[4.16,.25,-22],[4.55,.4,4]])(t);p.hair=trk(0,[[4.18,.18,-7],[4.4,.4,0]])(t);p.face.brow=trk(.9,[[3.0,.3,.5],[4.16,.15,1.2],[4.55,.3,.3],[5.4,.5,.9]])(t);}
  p.face.gaze=looks([[1.9,1,.4],[2.96,.55,1],[3.42,1,.35],[3.74,.5,1],[4.17,.95,-.55],[4.5,1,-.12],[5.4,-.35,1]])(t);p.face.lid=Math.max(trk(-.08,[[4.17,.12,.62],[4.40,.2,-.05],[5.4,.5,.2]])(t),blink(t,[2.95,5.42]));
  ss.knees=t<3.3;oval(c,ax.x+14+(t<2.4?30*(2.4-t):0),ax.y+4,(190+60*sm(t,2.3,2.0))*SM,26*SM,SH);put(c,ss,'semm',p,ax);ss.knees=false;}
// ------------------------------------------------------------------ the old nurse hurries in from the right: she is in the corner of his picture at 5.2, and stops beside him at 6.7. x is a place in the corridor
const NT=[4.76,4.97,5.18,5.39,5.60,5.81,6.02,6.23,6.45,6.70],NX=972.5,NK=[[4.7,1934],[5.15,1700],[5.72,1404],[6.22,1144],[6.45,1036],[6.58,990],[6.72,969],[6.88,971],[7.02,NX]],nurseX=t=>trk2(t,NK);
{const N=X.N_,p0=N.part;N.part=function(n,f,...a){const o=this.wk&&this.wk[n];
  // the stride pushes her skirt out in front and holds it back behind, so the legs stay under it
  if(this.wk&&(n==='skirt'||n==='apron')){const {fr,re}=this.wk;return p0.call(this,n,(x,y)=>{const u=sm(y,1050,1960),q=f(x,y);return[q[0]+u*u*(fr*sm(x,1050,1500)-re*(1-sm(x,800,1200))),q[1]-u*u*.10*(fr*sm(x,1200,1540)+re*(1-sm(x,770,1000)))];},...a);}
  if(!o)return p0.call(this,n,f,...a);const L=n==='shoeL',an=L?[1066,1962]:[1412,1958],pv=o.a<0?[an[0]-20,2050]:[an[0]+110,L?2066:2016],W=(x,y)=>{const q=rot([x,y],pv,o.a);return[q[0]+o.x,q[1]+o.y];},t0=[mix(W(...an)[0],1190,.22),1780],b=W(an[0],an[1]+14),I=(x,y)=>[x,y];
  this.poly([[t0[0]-34,t0[1]],[t0[0]+40,t0[1]],[b[0]+38,b[1]],[b[0]-34,b[1]]],I,'#6f6355');this.line([[t0[0]-34,t0[1]],[b[0]-34,b[1]]],I,8);this.line([[t0[0]+40,t0[1]],[b[0]+38,b[1]]],I,8);return p0.call(this,n,W,...a);};}
// v: how a place in the corridor gets on to the page. p: what she does with the rest of her. w: the way she goes: T = when each shoe comes down, x(t), X1 = where both feet end up (if she stops), y, dir, k = her size there, go(t) = how much of a run it is
// the weight: on every footfall the hips drop first, then the shoulders, then the head nods, and they come up again between; the trunk hangs forward over the feet and the free arm pumps. scenes 1 and 6 use this too
// w.path(t) -> {x,y,k} instead of x, y and k: a way that comes nearer or goes further off
function nurseWalk(c,t,v,p,w){const {T,dir}=w,P=w.path||(t=>({x:w.x(t),y:w.y,k:w.k})),{x,y:y0,k}=P(t),go=w.go(t),n=T.length,F={},R=w.run??1;[0,1].forEach(f=>{let i=f;for(let j=f;j<n;j+=2)if(T[j]<=t)i=j;const L=j=>w.X1!==undefined&&j>=n-2?{x:w.X1,y:y0}:P(T[j]+.105),l=L(i);let X1=l.x,y=(l.y-y0)/k,a=0;if(i+2<n){const up=T[i+1]+.03,h=sm(t,T[i+1]-.06,up);if(t<up)a=20*h;else{const u=cl((t-up)/(T[i+2]-up)),e=u*u*(3-2*u),l2=L(i+2),big=cl(Math.abs(l2.x-l.x)/k/950);X1=mix(l.x,l2.x,e);y=(mix(l.y,l2.y,e)-y0)/k-(30+44*big)*sin(Math.PI*u);a=mix(mix(20,34,sm(u,0,.35)),-15*big,sm(u,.35,.9))*(1-sm(u,.92,1));}}F[f?'shoeL':'shoeR']={x:(X1-x)*dir/k,y,a};});
  let i=0;while(i+2<n&&T[i+1]<=t)i++;const u=cl((t-T[i])/(T[i+1]-T[i])),ph=(i+u)*Math.PI,s=sin(ph),up=d=>Math.abs(sin(Math.PI*(u-d))),dn=go*R,bob=dn*(50*up(.14)-24)-(p.dip||0);for(const q in F)F[q].y+=bob;
  const g=v(x,y0-bob*k,k),e=v(x,y0,k);oval(c,e.x+10*e.s/.84,e.y-22*e.s/.84,158*e.s/.84,20*e.s/.84,SH);const ak=[1412+F.shoeR.x,1066+F.shoeL.x],fr=Math.max(0,Math.max(...ak)-1428),re=Math.max(0,872-Math.min(...ak));F.fr=mix(fr,58+.5*fr,go);F.re=mix(re,64+.5*re,go);X.N_.wk=F;
  X.nurseStand(c,{...g,dir},{...p,x:(p.x||0)+dn*62,lean:(p.lean||0)+dn*(20+4.5*(1-up(.18))),sh:(p.sh||0)+dn*(40*up(.24)-26),sway:(p.sway||0)+dn*(1.1*s-1.6),head:(p.head||0)+dn*(8.5*(1-up(.34))-14),arm:p.arm+dn*(27*s+3),fore:p.fore+dn*(13*s-16),hand:p.hand+dn*(6*s-4),cheek:(p.cheek||0)-dn*2.5*(1-up(.24))});X.N_.wk=null;}
const RUN5={T:NT,x:nurseX,X1:NX,y:921,dir:-1,k:.21,go:t=>1-sm(t,6.43,6.60)};
// the stop: the front foot lands (6.45) and she sinks into it; everything above the hips carries on past it, comes to rest over the other foot (6.70), rocks back, and only then the arm goes out to point
const ST5={lean:[[6.40,0],[6.47,2],[6.60,17],[6.74,9],[6.89,-5.5],[7.05,1.2],[7.2,0]],dip:[[6.42,0],[6.57,50],[6.71,26],[6.87,-9],[7.02,3],[7.15,0]],sh:[[6.45,0],[6.61,-34],[6.86,13],[7.05,0]],head:[[6.44,0],[6.56,-6],[6.68,11],[6.85,-7],[7.02,2.5],[7.18,0]],x:[[6.42,0],[6.60,30],[6.74,18],[6.90,-14],[7.08,0]],sway:[[6.45,0],[6.66,2.8],[6.88,-1.6],[7.06,.4],[7.2,0]]};
// ------------------------------------------------------------------ 3. it isn't open
const ARM3={N:poses('N',['nBack',118,66,72],[[5.90,.4,['nBack',120,50,58]],[6.6,.7,['nBack',112,70,76]],[7.52,.5,['nBack',110,64,70]],[8.14,.4,['nBack',98,44,50]]]),F:poses('F',['fRelax',56,26,34],[[6.28,.42,['fPalm',74,-34,-22]],[7.02,.6,['fRelax',74,34,46]],[8.16,.42,['fFlat',62,22,18]]])};
function three(c,t){const ax={x:430,y:1015,s:SM,dir:1};const p=handsUp(t);
  // one hand stays away from him, down by his side; the other asks, sinks, and is forgotten while he looks up at the clock. then he sees the bench
  p.armN=ARM3.N(t);p.armF=ARM3.F(t);p.chest+=trk(1,[[5.9,.35,-4],[6.35,.4,4],[7.45,.4,-6],[8.15,.45,6]])(t);p.head+=trk(8,[[5.88,.28,-3],[6.35,.4,2],[7.5,.3,-10],[8.12,.35,7]])(t);p.sh+=trk(0,[[5.88,.25,10],[6.5,.6,0],[7.5,.35,8],[8.2,.5,0]])(t);p.x+=trk(0,[[5.9,.4,-10],[6.4,.5,8],[7.5,.4,-8],[8.14,.45,22]])(t);p.hip+=trk(0,[[8.14,.45,2]])(t);p.face.gaze=looks([[5,-.35,1],[5.86,1,-.1],[6.75,1,-.35],[7.52,.95,-1],[8.12,.75,.55]])(t);p.face.lid=Math.max(-.08,blink(t,[5.85,7.49,8.1]));p.face.brow=trk(.6,[[5.88,.2,1.2],[7.5,.25,1.3],[8.15,.3,.2]])(t);p.face.worry=trk(1,[[8.15,.35,.35]])(t);
  oval(c,ax.x+14,ax.y+4,190*SM,26*SM,SH);put(c,ss,'semm',p,ax);}
function oldNurse(c,t){const [o,w]=V.lip('nurse',t),e=em(V,'nurse',t),b=sin(t*2.2);
  const pt=trk(0,[[6.80,.30,1.08,.85],[7.36,.24,.6],[7.55,.3,1.25,.85],[8.7,.6,.7]])(t),q=k=>trk2(t,ST5[k]);
  nurseWalk(c,t,(x,y)=>({x:960+(x-985)*2,y:540+(y-676)*2,s:.84}),{dip:q('dip'),lean:trk(0,[[6.88,.35,2.5],[7.4,.4,-1],[7.6,.35,3]])(t)+.5*b+q('lean'),sh:3*b+6*e+q('sh'),sway:sin(t*1.7)*.3+q('sway'),x:6*sin(t*1.1)*sm(t,6.9,7.7)+q('x'),head:trk(1,[[6.82,.3,-4],[7.05,.35,3],[7.45,.3,-4],[8.1,.4,2]])(t)-e*3+q('head'),loose:pt<.42,arm:mix(-34,-1,pt)+1.5*b,fore:mix(-26,0,pt)-7*e,hand:mix(-14,0,pt)-5*e,cheek:1.5*b-3*e,face:{open:o,wide:w,smile:-.9,brow:trk(.4,[[5.8,.25,.9],[7.5,.3,1.1]])(t),worry:1,lid:Math.max(.0,blink(t,[6.70,7.35,8.75])),gaze:looks([[5,.95,-.05],[6.80,-.9,-.05],[7.12,.95,-.1],[7.5,-.9,-.6],[8.0,.95,-.1]])(t)}},RUN5);}
// ------------------------------------------------------------------ at the clock
const BX=1182,BYY=776,BWD=87,SB=ps(776)/1900,TOP=BYY-22.6;    // the bench under the clock, and how big he is there
const view=(c,v)=>cam(c,...v);
// he brings the bench in both hands, by the edges of its seat, leaning back against it. knees and back go down with it: far feet down (9.42, it scrapes), near feet down (9.70), hands off (9.80), a boot on the seat (10.04), his weight goes on to it and it gives a little (10.16), and up
const armsOf=Object.getPrototypeOf(ss).arms;ss.arms=function(k,fr){if(k==='N'&&this.mid)this.mid();else armsOf.call(this,k,fr);};
function four(c,t){view(c,[1150,667,3.2]);Y.draw(c,t,{mins:236});
  const T0=8.50,x0=916,x1=1113,ST=6,DT=.152,W=walk(ss,'semm',t,{x0,x1,y0:mix(BYY+20,BYY+3,sm(t,8.5,9.3)),y1:BYY+3,s0:SB*1.06,s1:SB,t0:T0,steps:ST,dt:DT,lift:.8}),bob=1.7*Math.abs(sin((t-T0)/DT*Math.PI))*(1-sm(t,9.25,9.4));
  // the bench: hl, hr = how far its two ends are off the floor; bend = how far he is down
  const bend=trk(.32,[[8.60,.24,0],[9.12,.32,.66],[9.44,.32,1]])(t),up0=sm(t,8.50,8.78),hr=(mix(24,50,up0)+bob)*(1-sm(t,9.12,9.42)**1.7),hl=t<9.62?mix(mix(24,54,up0)+bob,23,sm(t,9.12,9.60)):23*(1-cl((t-9.62)/.08)**2),jolt=t>9.70&&t<9.84?-1.6*sin((t-9.70)/.14*Math.PI):0,give=2.6*Math.exp(-(((t-10.17)/.07)**2))-1.0*Math.exp(-(((t-10.29)/.06)**2));
  const walkx=W.at.x+mix(48,69,sm(t,9.12,9.52)),bx=t<9.42?walkx:mix(walkx,BX,sm(t,9.42,9.68)),th=Math.asin(cl((hl-hr)/BWD,-1,1))+give*.0016,B=(a,b)=>[bx+a*Math.cos(th)-b*Math.sin(th),BYY-(hl+hr)/2+jolt+a*Math.sin(th)+b*Math.cos(th)];
  const shd=1-cl((hl+hr)/130);c.fillStyle=`rgba(38,30,30,${.12+.22*shd})`;c.beginPath();c.ellipse(bx+3,BYY-2.4,52*(.8+.2*shd),4,0,0,7);c.fill();
  const seat=()=>{c.save();c.translate(...B(0,0));c.rotate(th);c.scale(1,1-give*.018);X.bench(c,0,0,BWD,{tint:TI,bare:1});c.restore();};
  let at=W.at,p;const go=t>=9.84,rel=sm(t,9.78,9.92);
  if(!go){const back=1-sm(t,9.05,9.35);p={x:-10*back,y:mix(20,300,bend)+7*bob*(1-bend),hip:mix(-3,26,bend),chest:mix(-8,72,bend)+5*Math.exp(-(((t-9.74)/.07)**2)),sh:-5*bob*(1-bend)-26*bend,head:mix(9,-22,bend)+4*Math.exp(-(((t-9.74)/.07)**2)),hair:-3*Math.exp(-(((t-9.75)/.08)**2)),coat:mix(.5*sin((t-T0)/DT*Math.PI),-1.1,bend),coaty:.5*bend,legs:W.legs};}
  else{ // the near boot goes up on the seat and is tried; then the back straightens and the other foot leaves the floor
    const eF=cl((t-9.86)/.18),eN=cl((t-10.33)/.24),m=sm(t,10.10,10.62),J=ss.J;at={x:mix(x1,BX-1,m),y:mix(BYY+3,TOP+1,sm(t,10.14,10.64)),s:SB,dir:1};const wa=(X0,Y0,k,dx)=>[X0+(J.legs[k].ank[0]+dx-S.MID.semm)*SB,Y0+(J.legs[k].ank[1]-S.SOLE.semm)*SB],F0=W.legs,ff=(k,q,d1,h)=>{const a=[x1+(F0[k].x-S.MID.semm)*SB,BYY+3+(F0[k].y-S.SOLE.semm)*SB],b=wa(BX-1,TOP+1+give*.8,k,d1),v=inv('semm',at,mix(a[0],b[0],sm(q,.15,1)),mix(a[1],b[1],sm(q,0,.7))-h*sin(Math.PI*q));return{x:v[0],y:v[1],a:q>0&&q<1?18*sin(Math.PI*q):0};};
    const r=sm(t,9.88,10.12),r2=sm(t,10.16,10.66),press=Math.exp(-(((t-10.15)/.08)**2));p={x:26*sm(t,10.0,10.18)*(1-r2),y:mix(mix(300,178,r),6,r2)+34*press,hip:mix(mix(26,16,r),0,r2),chest:mix(mix(72,40,r),-3,r2)+7*press,sh:mix(-26,0,r2)-8*press,head:mix(mix(-22,-14,r),-12,r2),hair:0,coat:mix(-1.1,.2,r)+.5*sin(m*Math.PI),coaty:.5*(1-r)-1.0*sin(m*Math.PI),legs:{F:ff('F',eF,16,8),N:ff('N',eN,-12,7)}};}
  p.face={gaze:looks([[8.4,.9,.1],[9.06,.75,.95],[9.86,.8,1],[10.12,.45,-1]])(t),lid:Math.max(.02,blink(t,[9.72])),brow:trk(.5,[[9.12,.25,.1],[10.12,.2,1]])(t),worry:.5,smile:-.4,open:.0};
  // hands: gN on the front edge (we see its back, the fingers go under the seat), gF over the far edge
  const hN=mix(58,74,bend)+th*57,hF=mix(44,52,bend)+th*57,ha=(g,h,d,a0)=>{const v=inv('semm',at,...g),a=(h+a0)*Math.PI/180;return[v[0]-Math.cos(a)*d,v[1]-Math.sin(a)*d];},gN=B(-23,-15.5),gF=B(12,-26.5);
  const wN=ha(gN,hN,128,-20),wF=ha(gF,hF,96,-14);let clipN=false;
  if(rel<=0){p.armN={v:'nWash',w:wN,h:hN};p.armF={v:'fGrip',w:wF,h:hF};clipN=true;}
  else{ // hands off. the near one goes to his knee and pushes, the far one only keeps his balance. nobody reaches for the clock yet
    ss.set(c,z=>z,1);ss.pose({...p,armN:{},armF:{}});const kn=ss.leg.F.kn,l1=sm(t,9.78,9.90),l2=sm(t,9.90,10.08),l3=sm(t,10.26,10.6),rN=[wN[0]-50*l1,wN[1]-150*l1],K1=[kn[0]-150,kn[1]-120],sN=ss.arm.N.S,K2=[sN[0]+70,sN[1]+520];
    p.armN={v:'nWash',w:[mix(mix(rN[0],K1[0],l2),K2[0],l3),mix(mix(rN[1],K1[1],l2),K2[1],l3)],h:mix(mix(hN,46,l2),70,l3)};
    const sF=ss.arm.F.S,rF=[wF[0]-20*l1,wF[1]-120*l1],G=[sF[0]+300,sF[1]+260];p.armF={v:l2<.45?'fGrip':'fRelax',w:[mix(rF[0],G[0],l2),mix(rF[1],G[1],l2)],h:mix(hF,30,l2)};}
  oval(c,at.x+4,t<10.4?BYY+1.6:TOP+3,t<10.4?24:18,2.6,SH);
  const infront=t<9.9;if(!infront)seat();
  ss.mid=()=>{if(infront)seat();if(clipN){c.save();c.beginPath();[B(-90,-90),B(90,-90),B(90,-14.1),B(-90,-14.1)].forEach((z,i)=>i?c.lineTo(...z):c.moveTo(...z));c.closePath();c.clip();}armsOf.call(ss,'N');if(clipN){c.restore();c.beginPath();c.moveTo(...B(-34,-14.4));c.lineTo(...B(-8,-14.4));c.strokeStyle='#1a1512';c.lineWidth=1;c.stroke();}};
  put(c,ss,'semm',p,at);ss.mid=null;if(process.env.DBG&&clipN)console.log(t.toFixed(2),'miss N',ss.arm.N.W.map((v,i)=>(wN[i]-v).toFixed(0)).join(),'F',ss.arm.F.W.map((v,i)=>(wF[i]-v).toFixed(0)).join());}
// from behind: he opens the glass and gets hold of the big hand
function glass(c,x,y,r,u){if(u<0)return;const a=u*118*Math.PI/180,k=Math.cos(a);c.save();c.translate(x-r,y);c.scale(k||.01,1);c.beginPath();c.arc(r,0,r*.92,0,7);c.fillStyle='rgba(222,236,240,.14)';c.fill();c.lineWidth=r*.10;c.strokeStyle='#1a1512';c.stroke();c.lineWidth=r*.06;c.strokeStyle=TI('#8a633f');c.stroke();c.beginPath();c.moveTo(r*.55,-r*.35);c.lineTo(r*.95,-r*.62);c.moveTo(r*.6,-r*.15);c.lineTo(r*1.25,-r*.58);c.lineWidth=r*.05;c.strokeStyle='rgba(255,255,255,.55)';c.stroke();c.restore();}
function five(c,t){view(c,[1182,622,4.4]);Y.draw(c,t,{mins:236,minute:55});X.bench(c,BX,BYY,BWD,{tint:TI});
  // finger and thumb take the edge of the glass low down on the right, swing it open, let it go, and go up to the big hand
  const op=trk(0,[[10.86,.32,1,.9]])(t),a=op*118*Math.PI/180,gx=1152+(30+30*.94*Math.cos(1.05))*Math.cos(a),gy=543+30*.94*Math.sin(1.05),re=sm(t,11.06,11.27);
  const ri=1-sm(t,10.36,10.70),lo=46*ri+2.5*Math.exp(-(((t-10.62)/.05)**2)),rs=sm(t,10.60,10.86),R0=[1213-6*ri,668+lo],R1=[1232,606],q2=(A,B1,C1,u)=>A.map((v,i)=>(1-u)*(1-u)*v+2*u*(1-u)*B1[i]+u*u*C1[i]);const g1=q2(R0,R1,[gx,gy],rs),tip=[mix(g1[0],1175,re),mix(g1[1],536,re)];
  const p={lean:mix(mix(1.5,9,ri),-2,sm(t,10.7,11.0))+.3*sin(t*6),tip,head:mix(mix(-1,5,ri),-7,sm(t,10.55,10.85))+3*op*(1-re),armL:5*op-3*re+16*ri,up:150+30*re,coat:sin(t*5)*.3+1.2*ri};
  if(op<.5)glass(c,BX,543,30,op);X.semmBack(c,{x:1177-9*ri,y:TOP+2+lo,s:ps(776)/930},p);if(op>=.5)glass(c,BX,543,30,op);if(process.env.DBG)console.log(t,p.miss,p.arm,p.fore);}
function six(c,t){const k=TK.filter(q=>t>=q).length;let m=55;const st_=[55.35,55.9,56.5,57.2,58.1,59.0,60];for(let i=0;i<TK.length;i++)m+=(st_[i]-(i?st_[i-1]:55))*sm(t,TK[i]-.09,TK[i]+.02);const z=13;view(c,[1182,537,z]);Y.draw(c,t,{mins:mix(236.4,240,cl((m-55)/5)),minute:m});const shut=trk(0,[[12.96,.27,1,.92]])(t),op=1*(1-shut);if(op>.5)glass(c,1182,543,30,op);const go=sm(t,12.71,12.80);
  c.setTransform(1,0,0,1,0,0);const cx=960,cy=540+(543-537)*z,a=(m-60)*6,L=30*.64*z,strain=(1-sm(t,12.6,12.7))*1.5*sin(t*34),tp=[cx+Math.sin(a*Math.PI/180)*L*.78,cy-Math.cos(a*Math.PI/180)*L*.78],s=.80,F=X.CH;F.tint=pale(.6);const T=q=>{const r=rot(q,[1285,232],a*.75-4+strain*.3);return[tp[0]+(r[0]-1285)*s-260*go,tp[1]+(r[1]-232)*s+strain+330*go];};if(t<12.715){F.set(c,T,s);F.part('hand',(x,y)=>[x,y]);F.part('cuff',(x,y)=>[x,y]);}
  // the end of the big hand comes out of his fist
  const q0=[cx+Math.sin(a*Math.PI/180)*L*.86,cy-Math.cos(a*Math.PI/180)*L*.86],q1=[cx+Math.sin(a*Math.PI/180)*L,cy-Math.cos(a*Math.PI/180)*L];if(t<12.72){c.strokeStyle='#1a1512';c.lineWidth=2.1*z;c.lineCap='round';c.beginPath();c.moveTo(...q0);c.lineTo(...q1);c.stroke();}
  // done. the fingers open, the wrist turns, finger and thumb take the edge of the glass and swing it shut: the same hand, the same size, all the way (clockh2)
  if(op<=.5){view(c,[1182,537,z]);glass(c,1182,543,30,op);c.setTransform(1,0,0,1,0,0);}
  if(t>=12.715){const an=op*118*Math.PI/180,R=30*z,gx=cx-R+(R+R*.94*.8)*Math.cos(an),gy=cy+R*.94*.6,off=sm(t,12.715,12.80),in_=sm(t,12.765,12.95),A0=[1270,218],h0=rot(A0,[1285,232],-4),P0=[tp[0]+(h0[0]-1285)*s+16*off,tp[1]+(h0[1]-232)*s+44*off],bell_=5*Math.exp(-(((t-12.93)/.03)**2)),h=[mix(P0[0],gx,in_)+40*sin(in_*Math.PI),mix(P0[1],gy,in_)-60*sin(in_*Math.PI)+bell_],turn=mix(mix(-4,-30,in_),4,shut),F2=BK.CH2;F2.tint=pale(.6);
    const lv=sm(t,13.11,13.25);h[0]+=70*lv;h[1]+=330*lv;F2.set(c,q=>{const r=rot(q,A0,turn+16*lv);return[h[0]+(r[0]-A0[0])*s,h[1]+(r[1]-A0[1])*s];},s);const nm=in_<.55||lv>.12?'open':'pinch';F2.part(nm,(x,y)=>[x,y]);F2.part(nm+'C',(x,y)=>[x,y]);}}
// on the bench, facing us. his hands are held away from him
function onBench(c,t,o={}){const [op,w]=V.lip('semm',t),e=em(V,'semm',t),b=sin(t*1.5);const s=ps(776)/1225;const p={stand:1,x:0,y:0,hip:.4*sin(t*.8),chest:.5*sin(t*.8+.5)+(o.chest||0),sh:4*b+(o.sh||0)+4*e,head:(o.head||0)+1.2*sin(t*.7)-2*e,coat:-.5+.12*b,hair:.5*b,pale:o.pale??.75,armN:{v:'outN',u:2*b+(o.out||0)+(o.nu||0),f:3*b+(o.out||0)*1.4+(o.nf||0)},armF:{v:'outF',u:-2*b-(o.out||0),f:-3*b-(o.out||0)*1.4},legs:{F:{x:1040,y:1290},N:{x:930,y:1290}},face:{open:op,wide:w,smile:-.35,brow:o.brow??.5,worry:o.worry??.8,lid:Math.max(o.lid??.05,blink(t,o.bl||[])),gaze:o.gaze||[0,.9]}};
  oval(c,BX+1,TOP+1.5,20,2.2,'rgba(38,26,20,.42)');p.hip+=o.hip||0;p.coat+=o.coat||0;const kx=o.kx||1;semf.draw(c,p,q=>[BX+(q[0]-990)*s*kx,TOP+2+(q[1]-1379)*s],s);}
const shake=t=>BONG.reduce((m,q)=>t<q?m:m+Math.exp(-(t-q)*7)*Math.sin((t-q)*70),0);
function seven(c,t){view(c,[1220,655,3.25]);Y.draw(c,t,{mins:240,sun:1});const sh=shake(t);if(Math.abs(sh)>.01){c.save();c.translate(sh*.5,0);H.clock(c,x=>x,240,{});c.restore();}
  X.bench(c,BX,BYY,BWD,{tint:TI});const g=looks([[12,.2,-.9],[13.2,.7,.35],[14.1,.75,.4],[15.2,.75,.3],[16.0,.95,.1]])(t);const rd=1-sm(t,13.10,13.62);onBench(c,t,{gaze:g,kx:1-.16*rd,hip:-4*rd,coat:1.6*rd-.7*Math.exp(-(((t-13.72)/.12)**2)),nu:trk(118,[[13.16,.50,0,.86]])(t),nf:trk(128,[[13.22,.52,0,.82]])(t),chest:trk(-7,[[13.12,.45,0]])(t),brow:trk(.9,[[13.4,.4,.5],[15.2,.3,.8]])(t),worry:.6,head:trk(-15,[[13.24,.42,2],[15.2,.3,-1]])(t),out:trk(-10,[[13.3,.6,4],[15.2,.3,-6]])(t),pale:.55,bl:[13.15,15.1,16.3],sh:trk(0,[[12.95,.4,-5]])(t)});
  // the nurse, close to us, looking from the clock to the door
  c.setTransform(1,0,0,1,0,0);X.nurseStand(c,{x:1640,y:1790,s:1.62,dir:-1},{lean:1+.4*sin(t*1.6),sh:3*sin(t*1.6),x:4*sin(t),head:trk(-9,[[13.6,.4,-2],[15.4,.35,3],[15.95,.3,-6]])(t),arm:-58,fore:-40,hand:-20,face:{smile:trk(-.3,[[15.6,.5,.2]])(t),brow:trk(1,[[13.7,.4,.6],[15.5,.3,1]])(t),worry:.6,lid:Math.max(.02,blink(t,[13.62,15.42])),gaze:looks([[12,.9,-.8],[13.65,.9,-.25],[15.45,.95,-.3],[16.05,-.1,-.4]])(t)}});}
// ------------------------------------------------------------------ Door Two
const dOp=t=>{const a=sm(t,16.66,16.86),b=1-sm(t,22.02,22.30)**1.4;return t<20?a*(1+.0):b;};
// a walk through the corridor: P = where the feet go, [x,y] from first to last. A step takes dt; how long a step is follows from the way there, so no foot slides. h(y) = size there
function route(P,h,t0,t1,dt){const X=P.map(q=>q[0]),sg=Math.sign(X[X.length-1]-X[0]),n=600,C=[];for(let i=0;i<=n;i++){const u=i/n*(P.length-1),k=Math.min(P.length-2,Math.floor(u)),f=u-k,p=j=>P[Math.max(0,Math.min(P.length-1,j))],cr=a=>{const[A,B,D,E]=[p(k-1)[a],p(k)[a],p(k+1)[a],p(k+2)[a]];return .5*(2*B+(D-A)*f+(2*A-5*B+4*D-E)*f*f+(3*B-A-3*D+E)*f*f*f);};C.push([cr(0),cr(1)]);}
  const L=[0];for(let i=1;i<=n;i++)L.push(L[i-1]+Math.abs(C[i][0]-C[i-1][0])/h((C[i][1]+C[i-1][1])/2));const tot=L[n],st=tot/((t1-t0)/dt),at=d=>{d=Math.max(0,Math.min(tot,d));let lo=0,hi=n;while(hi-lo>1){const m=(lo+hi)>>1;if(L[m]<=d)lo=m;else hi=m;}const f=(d-L[lo])/((L[hi]-L[lo])||1);return[mix(C[lo][0],C[hi][0],f),mix(C[lo][1],C[hi][1],f)];};
  return Object.assign(t=>{const d=tot*(t-t0)/(t1-t0),[x,y]=at(d);return{x,y,s:h(y),dist:d,st,yAt:q=>at(q)[1],u:(t-t0)/(t1-t0)};},{tot,st});}
const inDoor=(c,y,f)=>{c.save();if(y<757){c.beginPath();c.rect(1233,577,98,173);if(y>748)c.rect(900,749.5,900,400);c.clip();}f();c.restore();};
const hM=y=>ps(y)/930*.97,hP=y=>ps(y)/950;
// the same, but how far along is up to us: w.at(d), w.dOf(x) how far somebody is who has got to x
function way(P,h){const r=route(P,h,0,1,1),W=r(0),tot=r.tot,n=400,X=[];for(let i=0;i<=n;i++)X.push(W.yAt?r(i/n).x:0);const sg=Math.sign(X[n]-X[0]);return{tot,at:d=>{const q=r(d/tot);return{x:q.x,y:q.y,s:q.s};},yAt:W.yAt,dOf:x=>{if((x-X[0])*sg<=0)return 0;let i=0;while(i<n&&(X[i+1]-x)*sg<0)i++;return i>=n?tot:tot*(i+(x-X[i])/((X[i+1]-X[i])||1))/n;}};}
// out they come, one, then the other, and they are gone past the edge of the picture before it changes
const V8=[1246,702,2.62],V9=[1200,650,2.3];      // V9 is the empty corridor's picture too: he is left standing in the same frame they walked out of
const R1=route([[1283,746],[1306,772],[1420,846],[1560,905],[1790,985]],hM,16.80,18.52,.249),R2=route([[1282,746],[1296,766],[1392,826],[1530,884],[1790,968]],hM,17.08,18.64,.236);
// before that they are inside the room: they come from behind the left-hand door post, and from deeper in, so smaller. the big one is pulling the doors open as she comes
const inside=(R,t0,K)=>{const rate=(R(t0+1).dist-R(t0).dist),at=(t,a)=>trk2(t,[...K.map(q=>[q[0],q[a]]),[t0,a===1?R(t0).x:R(t0).y],[t0+.07,a===1?R(t0+.07).x:R(t0+.07).y]]);return t=>{const r=R(t);if(t>=t0)return r;const y=at(t,2);return{...r,x:at(t,1),y,s:hM(y),yAt:q=>q<0?at(t0+q/rate,2):r.yAt(q)};};};
const O1=inside(R1,16.80,[[16.50,1204,726],[16.60,1232,731],[16.70,1259,738]]),O2=inside(R2,17.08,[[16.55,1176,722],[16.75,1206,727],[16.93,1243,734]]);
// a runner: weight comes down on each boot, one hand has a fistful of skirt, the other arm pumps
function runner(c,n,r,t){const ph=r.dist/r.st*Math.PI,a=sin(ph-.2),l=Math.exp(-((((ph/Math.PI)%1)/.22)**2));oval(c,r.x+4*r.s,r.y+1,(150-26*Math.abs(sin(ph-.42)))*r.s,16*r.s,SH);
  X.midwife(c,n,{x:r.x,y:r.y,s:r.s,dir:-1},{dist:r.dist,st:r.st,yAt:r.yAt,run:1,wt:1.15,lean:n===1?-8-2*l:-9-2.4*l,head:(n===1?3:4)+5*l,...(n===1?{armN:-44+4*a,foreN:4+3*a,armF:-30+17*a,foreF:22+12*a}:{armN:20-19*a,foreN:-10-15*a,armF:-34+20*a,foreF:-6+16*a})});}
function eight(c,t){view(c,V8);Y.draw(c,t,{mins:240.2,two:dOp(t)});X.bench(c,BX,BYY,BWD,{tint:TI});
  // whoever is still behind his hands is drawn before him
  const op=dOp(t),L=t<16.66?[]:[[1,O1(t)],[2,O2(t)]].sort((a,b)=>a[1].y-b[1].y),go=([n,r])=>inDoor(c,r.y,()=>runner(c,n,r,t));for(const q of L)if(q[1].y<748)go(q);if(op>0)H.leaves(c,TI,2,op);for(const q of L)if(q[1].y>=748&&q[1].y<776)go(q);
  // the door flies open next to him: up go his hands, out of everybody's way
  onBench(c,t,{gaze:looks([[16,.95,.1],[17.4,.9,.45],[18.2,1,.4]])(t),brow:trk(.6,[[16.72,.15,1.2],[17.4,.4,.6]])(t),worry:.7,head:trk(0,[[16.7,.2,5],[17.6,.5,2]])(t),out:trk(-4,[[16.72,.26,31],[17.7,.7,25]])(t),sh:trk(0,[[16.72,.22,10],[17.8,.8,5]])(t),pale:.6,bl:[16.9,18.1]});
  for(const q of L)if(q[1].y>=776)go(q);}
// he holds his hands clear while they pass, and only lets them sink as she goes in through the door
function watch(c,t){const low=trk(0,[[20.55,1.75,1,1]])(t);onBench(c,t,{gaze:looks([[18,1,.4],[19.9,1,.32],[20.9,.95,.15],[22.35,.95,.05]])(t),brow:trk(.5,[[19.4,.4,.8],[21.0,1.0,.55],[22.26,.2,.95],[22.38,.22,.7]])(t),worry:.9,head:trk(3,[[20.3,.9,1],[22.26,.2,-1]])(t),pale:mix(.65,.85,sm(t,21,22.5)),out:mix(25+3*trk(0,[[19.62,.3,1],[20.25,.6,.25]])(t),0,low),sh:mix(6,0,low),bl:[19.3,20.8,22.34]});}
// ------------------------------------------------ and through Door Two, seen from behind them. they walk away from us, over the sill, one after another
const VD=[1258,671,3.55];
// a straight way over the floor: [x,y] from, to; d 0..1000 is how far, evenly in depth, so steps get smaller up the picture. h: page px per drawing px
const away=(A,B,k)=>d=>{const u=d/1000,i=mix(1/(A[1]-646),1/(B[1]-646),u),y=646+1/i,f=(y-A[1])/(B[1]-A[1]);return{x:mix(A[0],B[0],f),y,s:ps(y)/1874*k};};
const DW={anna:{who:'anna',pos:away([1337,784],[1247,731],.93),n:4.6,off:120,K:[[20.2,-60],[20.42,80],[20.80,330],[21.10,545],[21.46,800],[21.9,965],[22.4,1000]],k:.15},
 nurse:{who:'nurse',pos:away([1395,792],[1270,732],.95),n:4.8,off:100,K:[[20.2,-60],[20.42,80],[20.84,340],[21.16,560],[21.52,800],[21.95,965],[22.4,1000]],k:.55},
 young:{who:'young',pos:away([1472,822],[1260,734],.95),n:5.8,off:115,K:[[20.2,-60],[20.42,60],[20.86,330],[21.22,570],[21.60,820],[21.95,965],[22.4,1000]],k:.3},
 big:{who:'big',pos:away([1552,864],[1266,737],.95),n:7.4,off:100,K:[[20.2,-60],[20.42,60],[20.9,340],[21.36,620],[21.78,870],[22.02,975],[22.3,1000]],k:.8}};
const dStep=q=>1000/q.n,dAt=(q,t)=>trk2(t,q.K);
// ... and before the cut, from the edge of the picture to there. the same four in the same order: Anna first, the old nurse's hand on her back, the young one, the big one. P: [time, sideways, how deep], places on the floor.
// T: when each boot comes down (these footsteps are in the sound already), f: which foot is first
const CT=20.42,fl=(X,Z)=>({x:1200+X*500/Z,y:646+500/Z}),lf=p=>[(p.x-1200)/(p.y-646),500/(p.y-646)];
const GR={anna:{P:[[18.40,1.53,.92],[18.72,1.50,1.38],[19.20,1.42,2.05],[19.90,1.16,3.05]],T:[18.38,18.72,18.90,19.23,19.40,19.74,19.92,20.29,20.58,20.90,21.20],f:1},
 nurse:{T:[18.50,18.86,19.21,19.55,19.82,20.21,20.44,20.78,21.09],f:1},
 young:{P:[[18.40,1.72,.58],[18.72,1.70,.95],[19.40,1.63,1.77],[19.90,1.56,2.37]],T:[18.40,18.75,19.07,19.37,19.77,20.20,20.52,20.80,21.07],f:1},
 big:{P:[[18.40,1.74,.28],[18.72,1.72,.50],[19.40,1.68,1.27],[19.90,1.64,1.87]],T:[18.36,18.70,19.05,19.37,19.85,20.36,20.60,20.83,21.05],f:0}};
const KS={anna:.93,nurse:.95,young:.95,big:.95},thru=(w,t)=>DW[w].pos(dAt(DW[w],t));
function where(w,t){if(t>=CT)return thru(w,t);if(w==='nurse'){const a=where('anna',t),h=a.y-646,A=thru('anna',CT),N=thru('nurse',CT),y=646+h*(N.y-646)/(A.y-646);return{x:a.x+h*(N.x-A.x)/(A.y-646),y,s:ps(y)/1874*KS.nurse};}
  const g=GR[w];g.Q=g.Q||[...g.P,...[CT,CT+.2].map(q=>[q,...lf(thru(w,q))])];const p=fl(trk2(t,g.Q.map(q=>[q[0],q[1]])),trk2(t,g.Q.map(q=>[q[0],q[2]])));return{...p,s:ps(p.y)/1874*KS[w]};}
const group=t=>({anna:where('anna',t),nurse:where('nurse',t),young:where('young',t),big:where('big',t)});
const phase=(w,t)=>t<CT?BK.stepOf(t,GR[w].T,GR[w].f):dAt(DW[w],t)/dStep(DW[w])+DW[w].k;
function walkIn(c,w,t,o={}){const q=DW[w],at=where(w,t),ph=phase(w,t)*Math.PI;let go=1,feet;if(t<CT)feet=BK.feetAt(z=>where(w,z),t,GR[w].T,GR[w].f,q.off);else{const d=dAt(q,t);go=cl((dAt(q,t+.05)-dAt(q,t-.05))/.1/420);feet=BK.walkFeet(q.pos,d,dStep(q),q.off,{k:q.k});}
  oval(c,at.x+2,at.y+1,430*at.s,46*at.s,SH);const k=o.w??1;return BK.walker(c,w,at,{ph,go,feet,bob:go*k*(26*Math.abs(sin(ph-.5))-6)-(o.dip||0),roll:go*k*1.5*sin(ph-.3),head:go*-1.2*sin(ph-.2)+(o.head||0),sw:o.sw??1,...o});}
function four4(c,t){const L=[],q=w=>phase(w,t)*Math.PI,pa=q('anna'),ya=where('anna',t).y,hu=trk(0,[[19.62,.3,1],[20.1,.35,0]])(t);let an=null;   // hu: one bad moment on the way
  L.push([ya,()=>{an=walkIn(c,'anna',t,{w:1.5,dip:26*hu,lean:-1.5+1.6*sin(pa*.5+1)-3.5*hu,head:3+2*sin(t*2.1)-6*hu,plait:5*sin(pa-1.1),armL:1.5*sin(pa)});}]);
  L.push([Math.max(where('nurse',t).y,ya+.02),()=>walkIn(c,'nurse',t,{w:.8,hold:an?an.B(1540,790):null,lean:-2-1.5*hu,head:trk(-3,[[19.66,.3,-6],[20.1,.3,-3],[20.7,.4,2],[21.2,.5,-2]])(t),armR:5*sin(pa+.6)})]);
  const y1=q('young'),b1=q('big');L.push([where('young',t).y,()=>walkIn(c,'young',t,{w:.9,lean:-1.5,head:trk(2,[[21.0,.4,-2]])(t),armL:-6+9*sin(y1),armR:-9*sin(y1)})]);
  L.push([where('big',t).y,()=>walkIn(c,'big',t,{w:1.4,lean:-1,roll:2.6*sin(b1-.3),head:2*sin(b1),armL:2*sin(b1),armR:-10*sin(b1)-3+13*sm(t,21.25,21.6),sw:1.2})]);return L.sort((p,q)=>p[0]-q[0]);}
function nine(c,t){view(c,V9);const op=dOp(t);Y.draw(c,t,{mins:mix(240.4,241,sm(t,21,22.5)),two:op});X.bench(c,BX,BYY,BWD,{tint:TI});watch(c,t);for(const [,f]of four4(c,t))f();motes(c,t,10,900,1500,480,740);}
function ten(c,t){view(c,VD);const op=dOp(t);Y.draw(c,t,{mins:mix(240.4,241,sm(t,21,22.5)),two:op});X.bench(c,BX,BYY,BWD,{tint:TI});watch(c,t);
  if(op<=0){motes(c,t,10,900,1500,480,740);return;}const L=four4(c,t),SILL=750.4,ins=f=>{c.save();c.beginPath();c.rect(1233,570,98,190);c.clip();f();c.restore();};
  for(const [y,f]of L)if(y<SILL)ins(f);if(op>0)H.leaves(c,TI,2,op);for(const [y,f]of L)if(y>=SILL)f();motes(c,t,10,900,1500,480,740);}
// left standing there. the clock says how long
function late(c,t){const w=sm(t,24.55,25.35),V0=[1200,650,2.3];const all=(m,dusk,tt)=>{const L=dusk?S.tinter([.70,.72,.86]):x=>x;Y.tint=L;view(c,V0);Y.draw(c,tt,{mins:m,sun:dusk?.55:1});Y.tint=x=>x;X.bench(c,BX,BYY,BWD,{tint:dusk?x=>L(TI(x)):TI});};
  all(241,false,t);if(w>0){c.save();c.globalAlpha=w;all(290,true,t);c.restore();}
  const bb=trk(0,[[26.32,.45,1,.9]])(t);const keep=semf.tint;if(w>.02){const T2=S.tinter([mix(1,.74,w),mix(1,.76,w),mix(1,.90,w)]);semf.tint=x=>T2(TI(x));}
  view(c,V0);onBench(c,t,{gaze:looks([[22,.95,.05],[23.1,-.5,.95],[24.0,.5,.95],[26.35,1,-.05]])(t),brow:trk(.7,[[23.1,.5,.35],[26.35,.3,1]])(t),worry:trk(.9,[[26.4,.5,.6]])(t),head:trk(-1,[[23.05,.6,5],[26.32,.4,-4]])(t),sh:trk(0,[[22.9,.9,-9],[26.35,.4,6],[27.2,.9,-4]])(t),lid:trk(.05,[[23.3,.7,.22],[26.32,.2,0]])(t),pale:.85,out:trk(0,[[23.1,.9,-7]])(t),bl:[23.05,25.6,26.28,27.6]});semf.tint=keep;
  if(w>.4){c.fillStyle=`rgba(255,214,140,${.30*w})`;c.fillRect(1234,748,97,2.4);}   // a warm line of light under the door
  motes(c,t,10,900,1500,480,740);}
const G=S.tinter([.60,.64,.80]);
function last(c,t){LW.tint=x=>G(x==='#aca694'?'#a8a393':x);cam(c,1010,470,2.2);LW.layer(c);c.setTransform(1,0,0,1,0,0);const [o,w]=V.lip('semm',t),e=em(V,'semm',t),b=sin(t*1.3),z=1.52;const f=trk(0,[[30.95,1.1,1]])(t);
  semf.draw(c,{x:0,y:0,chest:0,hands:{L:{up:3*b-14*f,a:1.8*b-4*f+.8*sin(t*17)*(1-f)},R:{up:3*sin(t*1.3-.4)-14*f,a:1.8*sin(t*1.3-.6)-4*f+.8*sin(t*18+1)*(1-f)}},sh:3*b+4*e-7*f,head:1.2*sin(t*.6)-2*e+3*f,hair:.5*b,legs2:false,pale:1,armN:{v:'upN',w:[826+4*f,586+12*f+3*b],h:2*b},armF:{v:'upF',bend:-1,w:[1154-4*f,586+12*f+3*sin(t*1.3-.4)],h:-2*b},face:{open:o,wide:w,smile:-.35,brow:trk(.4,[[28.8,.4,.8],[30.9,.8,.35]])(t),worry:1,wide_:trk(0,[[28.75,.4,.35],[31,.6,0]])(t),lid:Math.max(trk(.12,[[28.75,.3,.02],[31.0,.8,.3]])(t),blink(t,[28.7,30.3,31.05])),gaze:looks([[28,0,.95],[28.78,0,.02],[30.4,-.5,.9],[31.1,.5,.95]])(t)}},q=>[960+(q[0]-1000)*z,350+(q[1]-262)*z],z);const k=sm(t,32.05,32.8);if(k>0){c.fillStyle=`rgba(8,6,6,${k})`;c.fillRect(0,0,1920,1080);}}
function frame(c,t){const n=shot(t);c.setTransform(1,0,0,1,0,0);[one,two,four,five,six,seven,eight,nine,ten,late,last][n](c,t);}
module.exports={END,frame,nurseWalk,C,R1,R2,O1,O2,group,GR,NT,nurseX,DW,dAt,dStep};if(require.main===module)S.run(module.exports);
