// Episode 2, scene 8. The handle. Approved sound: preL8.wav
const S=require('./stage'),{cam,cl,mix,sm,rot,sin,cos,trk}=S;const V=S.talk('L8'),END=38.7;V.END=END;
const LS=require('./lstreet'),ST=LS.make('day'),L=require('./lcast')(V,ST),{p:P,at:AT,person:PE,go}=L;
const snow=L.get('snow'),white=L.get('white'),jay=L.get('jayden'),des=L.get('desl'),cop=L.get('cop'),liz=L.get('liz'),woman=L.get('woman'),oldman=L.get('oldman'),widow=L.get('widow');const PUMP=new S.Fig('lpump');PUMP.tint=S.tinter([1.1,1.06,1.02]);
//        A crowd  B woman  C Des   D mate?  E home  F over?  G prove
const C=[0,3.32,7.42,12.12,16.56,22.1,30.62],shot=t=>{let i=0;while(i+1<C.length&&t>=C[i+1])i++;return i;};const PV=1548,CL=9.65;
const look=K=>{const x=trk(K[0][1],K.slice(1).map(q=>[q[0],.16,q[1]])),y=trk(K[0][2],K.slice(1).map(q=>[q[0],.16,q[2]]));return t=>[x(t),y(t)];};
// ---------------------------------------------------------------- the spanner and the handle
const BOLT=[2912,985];
function spanner(c,x,y,a,s=1){c.save();c.translate(x,y);c.rotate(a*S.R);c.scale(s,s);const pth=()=>{c.beginPath();c.moveTo(24,-10);c.lineTo(196,-9);c.quadraticCurveTo(214,-20,232,-10);c.quadraticCurveTo(244,2,232,14);c.quadraticCurveTo(214,24,196,12);c.lineTo(24,12);c.quadraticCurveTo(12,34,-14,30);c.lineTo(-20,14);c.lineTo(2,12);c.lineTo(8,0);c.lineTo(2,-12);c.lineTo(-20,-14);c.lineTo(-14,-30);c.quadraticCurveTo(12,-34,24,-10);c.closePath();};c.lineJoin='round';pth();c.strokeStyle='#1a1512';c.lineWidth=8;c.stroke();c.fillStyle='#8d9196';c.fill();c.save();pth();c.clip();c.fillStyle='#686c72';c.fillRect(-30,3,280,40);c.fillStyle='#b5babd';c.fillRect(-10,-9,200,4);c.restore();c.beginPath();c.arc(219,2,7,0,7);c.fillStyle='#1a1512';c.fill();c.restore();}
const KW=LS.K*.85,AX=68.8;           // the handle, held: eye at a, pointing along f
const hW=(a,f)=>(x,y)=>{const v=rot([x,y],[1580,478],f-AX,[0,0]);return[a[0]+v[0]*KW,a[1]+v[1]*KW];};
function iron(c,a,f){PUMP.set(c,q=>q,KW);PUMP.part('handle',hW(a,f));}
// a place on the iron handle, s 0 (by the eye) .. 1 (where the hook turns up), measured from the eye when it lies at f degrees
const off=(s,f)=>{const A=[[1586,505],[1604,520],[1608,560],[1612,600],[1621,640],[1636,670]],u=cl(s)*(A.length-1),i=Math.min(A.length-2,Math.floor(u)),q=[mix(A[i][0],A[i+1][0],u-i),mix(A[i][1],A[i+1][1],u-i)],v=rot(q,[1580,478],f-AX,[0,0]);return[v[0]*KW,v[1]*KW];};
const T=trk,SF=.46,LETGO=CL+.05,LANDS=CL+.42,ACT=require('./armacts'),LON=require('./lonacts'),stroll=require('./people/stroll');
// a hand that is on something: the place pl in the drawing of that arm is put on q (in the street). the hand itself stays the way it was drawn, rel degrees off
const hand=(B,n,p,at,k,q,pl,o={})=>{const v=o.v,V=B.cfg.arms[v||'arm'+k],f0=[pl[0]-V.W[0],pl[1]-V.W[1]],w=S.inv(n,at,q[0],q[1]);let h=o.rel||0;for(let i=0;i<4;i++){const r=rot(f0,[0,0],h);p['arm'+k]={...(v?{v}:{}),w:[w[0]-r[0],w[1]-r[1]],h,bend:o.bend??1,...(o.more||{})};B.pose(p);h=(o.abs===undefined?B.arm[k].f+(o.rel||0):Math.max(B.arm[k].f-(o.max||34),Math.min(B.arm[k].f+(o.max||34),o.abs)));}const r=rot(f0,[0,0],h);p['arm'+k].w=[w[0]-r[0],w[1]-r[1]];p['arm'+k].h=h;B.pose(p);return p;};
// where two hands can meet: as near as possible to the wished place, but inside what both drawn arms can do (nearly straight at most, bent 40 degrees at least). A,B: [figure, name, pose, at, 'N'|'F', place in the hand]
const annul=(B,n,p,at,k,pl)=>{B.pose(p);const V=B.cfg.arms['arm'+k],s=B.J['S'+k],l1=Math.hypot(V.E[0]-s[0],V.E[1]-s[1]),l2=Math.hypot(pl[0]-V.E[0],pl[1]-V.E[1]),z=at.s;return{c:S.spot(n,at)(B.arm[k].S),hi:(l1+l2)*.985*z,lo:Math.sqrt(l1*l1+l2*l2+2*l1*l2*cos(40*S.R))*z};};
const meetAt=(A,B_,M)=>{const D=[annul(...A),annul(...B_)];let m=M.slice();for(let i=0;i<24;i++)for(const d of D){const v=[m[0]-d.c[0],m[1]-d.c[1]],l=Math.hypot(...v)||1,q=cl(l,d.lo,d.hi);m=[d.c[0]+v[0]/l*q,d.c[1]+v[1]/l*q];}return m;};
// one drawn fist does all of it (29 Dec): it pulls the spanner, and when the nut gives and the handle comes off, that same hand has it. The place in the middle of the fist, and how a thing lies in it: 113 - (turn of the hand), measured in the street
const PLM=[922,778],LIES=h=>113-h;
// three hard pulls, each one moves it a little, and on the last it gives
const SA=trk(38,[[1.0,.5,42],[2.4,.4,45],[4.2,.5,47],[6.75,.35,49,.6],[7.62,.42,54,.9],[8.42,.46,60,.9],[9.12,.62,68,.95],[CL,.05,74,.9]]);
const heave=t=>t<7?T(.45,[[1.0,.4,.95],[1.5,.4,.5],[2.4,.4,.95],[3.0,.5,.5]])(t):T(.4,[[7.58,.30,1.15,.8],[8.06,.3,.5],[8.38,.32,1.35,.8],[8.88,.26,.7],[9.10,.42,1.65,.95]])(t);
// where his feet are: [when, how long, where to]
const X0=3168,STEP={F:[3128,[9.72,.16,3112],[10.62,.2,3146],[11.12,.2,3210],[11.64,.2,3341]],N:[3236,[10.36,.2,3222],[10.90,.2,3278],[11.42,.2,3424]]};
const footAt=(k,t)=>{const [x0,...Q]=STEP[k];let x=x0,l=0;for(const [t0,d,x1]of Q){const u=cl((t-t0)/d);if(u<=0)break;l=u<1?sin(Math.PI*u):0;x=mix(x,x1,u*u*(3-2*u));}return[x,l];};
const BX=T(X0,[[CL,.3,3160,.8],[10.2,.5,3178],[10.80,.42,3222],[11.14,.36,3262],[11.44,.44,3372,.95]]);
const plant=(p,at,t)=>{for(const k of['F','N']){const [x,l]=footAt(k,t),a=des.J.legs[k].ank;p.legs[k]={x:545+(at.x-x)/at.s,y:a[1]-15*l-(at.y-at.y0)/at.s,a:k==='N'?5*l:6*l,...(l?{air:1,last:t>11.3,u:.4}:{})};}};
const spEnd=(o,a)=>[o[0]+cos(a*S.R)*188,o[1]+sin(a*S.R)*188];
// the spanner's jaw is on the bolt until the nut goes; then it drops from his hand and lands when we hear it
const spanAt=t=>{if(t<LETGO)return{x:BOLT[0],y:BOLT[1],a:SA(t)};const u=cl((t-LETGO)/(LANDS-LETGO)),a=SA(LETGO);return{x:mix(BOLT[0],3022,u),y:mix(BOLT[1],1572,.30*u+.70*u*u),a:mix(a,4,sm(u,0,1))};};
// after that: how his arm goes under the weight [when, how long, value]. 0 0 30 = as drawn, the handle upright in his fist
let A0=null;const heavy=(t)=>{if(!A0){const q=desP(CL-.001,1);des.pose(q);const a=des.arm.F;A0=[a.u,a.f,a.h];}const K=(i,L_)=>T(A0[i],L_)(t);
  return{v:'hold',u:K(0,[[CL+.03,.24,12,.7],[10.12,.4,-9,.7],[10.62,.3,5],[11.05,.36,-6],[11.62,.45,0]]),f:K(1,[[CL+.03,.24,36,.7],[10.12,.42,-12,.7],[10.62,.3,13],[11.05,.36,-8],[11.62,.45,0]]),h:K(2,[[CL+.03,.24,62,.7],[10.12,.42,20,.7],[10.62,.3,38],[11.05,.36,20],[11.62,.45,30]])};};
function desP(t,raw){const p=P('desl',t),n=shot(t),h0=t<CL,E=h0?heave(t):0,late=t>=C[4],x=h0?X0:late?3420:BX(t),at=AT('desl',x,PV,-1);at.y0=PV;if(!late){at.y=PV+T(-6,[[CL,.5,4]])(t);at.y0=at.y;plant(p,at,t);}else at.y=PV+4;
  p.at=at;p.ket={off:1};
  if(h0){p.hip=2+3*E;p.chest=5+9*E+(t>9.2?.7*sin(t*34)*sm(t,9.2,9.4):0);p.y=4+7*E;p.x=2+10*E;p.sh=5+5*E;p.head=1+4*E+T(0,[[7.5,.3,-9],[8.95,.3,3]])(t);
    p.armN={u:8-13*E,f:2-22*E,h:2-20*E};if(!raw||raw===1)hand(des,'desl',p,at,'F',spEnd(BOLT,SA(t)),PLM,{v:'hold',abs:126-SA(t),max:30});
    p.face.gaze=look([[0,.8,.5],[7.5,.95,-.15],[8.95,.8,.6]])(t);p.face.worry=.3+.4*E;p.face.lid=Math.max(p.face.lid,t>9.05?.75*sm(t,9.08,9.35):.35*E*(t<7.4?1:.5));p.face.smile=T(.1,[[7.5,.3,.8],[9,.3,-.3]])(t);p.face.brow=T(0,[[7.5,.3,.6],[9,.2,-.5]])(t);return p;}
  // the weight comes on: it pulls him down and forward, then he gets his back into it, leans away from it and it walks him backwards
  const w=late?0:T(.18,[[CL+.02,.26,1,.7],[10.12,.42,.10,.7],[10.58,.30,.26,.8],[10.98,.34,.06,.7],[11.62,.45,.08]])(t);
  p.hip=late?0:T(5,[[CL,.26,9],[10.1,.5,-2],[11.7,.5,0]])(t);p.chest=(late?-1:T(18,[[CL,.26,25,.6],[10.14,.44,-6,.75],[10.58,.36,8,.8],[10.96,.36,-7,.7],[11.62,.5,-1]])(t))+.8*sin(t*1.5);p.y=(late?4:6+62*w)+(t>12?1.5*sin(t*1.5):0);p.x=late?0:T(18,[[10.1,.5,0]])(t);p.sh=T(10,[[CL,.22,-12,.6],[10.5,.5,-4],[12,.5,0]])(t);
  p.head=T(8,[[CL,.3,12],[10.14,.4,2],[10.60,.32,8],[10.98,.32,-3],[11.62,.4,0],[12.12,.4,-1],[14.9,.5,4],[16.6,.4,0]])(t);
  p.armF=heavy(t);const b=.8*sin(t*1.5);p.armF.f+=b;p.armF.h+=b;
  p.armN=late?{u:.8*sin(t*1.5),f:-2+1.2*sin(t*1.5-.4),h:-2+1.2*sin(t*1.5-.4)}:{u:T(-13,[[CL,.2,20,.7],[10.1,.4,-12],[10.58,.3,14],[10.98,.3,-8],[11.6,.5,0]])(t),f:T(-34,[[CL,.2,8,.7],[10.1,.4,-30],[10.58,.3,2],[10.98,.3,-26],[11.6,.5,-2]])(t),h:T(-31,[[CL,.2,10,.7],[10.1,.4,-26],[10.58,.3,4],[10.98,.3,-20],[11.6,.5,-2]])(t)};
  p.face.gaze=n<=3?look([[CL,.7,.9],[10.36,.95,-.1],[10.58,.95,.8],[11.0,-.95,.05],[11.52,.95,.1],[12.0,.95,.0],[14.0,.9,.1],[15.0,.95,.5]])(t):look([[17.9,.95,0],[23,.95,0],[25.5,.6,.9],[26.4,.95,0]])(t);p.face.brow=T(1.2,[[10.2,.3,.2],[10.62,.3,.5],[11.05,.3,.9],[11.7,.3,.3],[12.1,.4,.5]])(t);p.face.worry=T(.7,[[12.1,.4,.6],[14.4,.5,1]])(t);p.face.smile=T(-.4,[[12.1,.4,.35],[14.4,.4,0]])(t);p.face.lid=Math.max(p.face.lid,t<11?T(0,[[10.06,.08,.9],[10.34,.2,0]])(t):0);
  if(t<11)p.face.open=Math.max(p.face.open,T(0,[[CL+.02,.12,17,.9],[10.0,.2,0]])(t));
  return p;}
function desAll(c,t){const p=desP(t),sp=spanAt(t),at=p.at;if(shot(t)===3)at.x+=62;      // on the cut he has a bit more room
  // what he is holding is drawn just before his far arm, so his fingers close over it
  des.mid=()=>{const TT=des.T,s=des.s;if(t<CL)spanner(c,sp.x,sp.y,sp.a);if(t>=CL){const g=TT(des.arm.F.hand(...PLM)),k=sm(t,CL,CL+.20),f=mix(AX,LIES(des.arm.F.h),k),o=off(SF,f);iron(c,[mix(BOLT[0],g[0]-o[0],k),mix(BOLT[1],g[1]-o[1],k)],f);if(t<LETGO)spanner(c,sp.x,sp.y,sp.a);}des.set(c,TT,s);};
  PE(c,'desl',p,at);des.mid=null;}
{const arms=des.arms;des.arms=function(k,front){if(k==='F'&&!front&&des.mid){const m=des.mid;des.mid=null;m();}return arms.call(this,k,front);};}
// ---------------------------------------------------------------- the crowd, and the policeman
function crowd(c,t){const push=T(0,[[.3,.6,1],[1.7,.5,.4],[3.3,.6,.2],[5.2,.4,1],[6.9,.6,.3]])(t);
  let p=P('widow',t);p.head+=4;p.chest+=3*push;p.face.gaze=[.95,-.05];p.face.worry=.7;PE(c,'widow',p,AT('widow',1452,PV-18));
  p=P('oldman',t);p.armF={v:'rest',u:1.5*sin(t*1.3),f:-3+2*sin(t*1.3-.4)};p.chest+=4*push;p.hair=2*sin(t*2.1);p.face={...p.face,smile:.1,gaze:[.95,-.05],worry:.3};p.head+=T(0,[[5.3,.4,-3],[7,.5,2]])(t);PE(c,'oldman',p,AT('oldman',1580,PV-8));
  p=P('woman',t);p.chest+=6*push+T(0,[[1.5,.35,4],[3.2,.4,-2],[5.3,.3,7],[6.8,.5,0]])(t);p.hip+=2*push;p.head+=T(0,[[1.5,.35,-5],[3.2,.4,1],[5.3,.3,-7],[6.8,.4,2]])(t);const g=T(0,[[1.45,.4,1],[3.3,.5,.1],[5.3,.3,1.25],[6.8,.6,.1]])(t);p.armF={u:-16*g,f:-26*g+2*sin(t*2),h:-20*g};p.swing=5*sin(t*3.1)+7*g*sin(t*5.2);p.bun=2*sin(t*2.6)+3*push*sin(t*6);p.skirt=.3*push*sin(t*3);p.face.gaze=look([[0,.95,0],[3.3,.95,-.08]])(t);p.face.brow=T(.2,[[1.5,.3,.8],[3.3,.4,-.1],[5.3,.25,1],[7,.4,.2]])(t);p.face.worry=T(.3,[[3.4,.4,0]])(t);p.face.smile=T(-.2,[[3.5,.4,-.6],[5.3,.3,-.2]])(t);PE(c,'woman',p,AT('woman',1728,PV+10));}
// (30 Dec, cop-crowd.png) he stands facing them, one arm out, palm up: stay back please. Even here he sags for a moment, and his other hand goes to his stomach
const CSF=ACT.arm(cop,'F',[[0,'stop'],[3.5,'stop',.8,[9,15,10]],[5.12,'stop',.32,[-5,-9,-6]],[6.9,'stop',.6]]),CSN=ACT.arm(cop,'N',[[0,'armN'],[3.62,'bellyN',.6],[5.3,'armN',.55]]);
function copA(c,t){const p=P('cop',t),pu=T(0,[[.5,.5,1],[1.8,.5,.4],[5.3,.3,1.1],[6.9,.6,.4]])(t),ill=T(0,[[3.55,.7,1],[5.2,.3,0]])(t),b=sin(t*2.2);p.sweat=t;p.hip=1.2*pu;p.chest=1+3*pu+8*ill+.6*b;p.head=-1+T(0,[[1.5,.3,-3],[3.3,.4,0],[5.25,.25,-4],[6.9,.4,0]])(t)+12*ill;p.sh=2*b-8*ill;p.y=(p.y||0)+5*ill;p.armF=CSF(t,b);p.armF.u-=4*pu;p.armF.f-=4*pu-b;p.armF.h-=4*pu;p.armN=CSN(t,.5*b);
  p.face.gaze=look([[0,.9,-.1],[1.5,.7,.1],[3.6,.4,.8],[5.2,.95,-.1]])(t);p.face.brow=T(.3,[[1.5,.3,.7],[3.6,.4,-.2],[5.2,.2,.9],[6.9,.5,.3]])(t);p.face.worry=T(.3,[[3.55,.5,1],[5.3,.4,.4]])(t);p.face.smile=T(.25,[[3.55,.5,-.4],[5.3,.4,.1]])(t);p.face.lid=Math.max(p.face.lid,T(.05,[[3.6,.5,.75],[5.15,.2,.05]])(t));PE(c,'cop',p,AT('cop',2166,PV+4,-1));}
// ---------------------------------------------------------------- Snow, Whitehead and Jayden
const WX=2362,SX=2606,WX2=WX+66,SX2=SX+62;
// two sidesteps to get out of the way, one foot and then the other. dx: how far off he still is when it starts, in his own units
const aside=(p,t,t0,d,dx)=>{const e=(a)=>{const u=cl((t-a)/d);return[u*u*(3-2*u),u>0&&u<1?sin(Math.PI*u):0];},n=e(t0),f=e(t0+d*.95),w=sm(t,t0+.04,t0+d*1.9);p.legs.N={...p.legs.N,x:p.legs.N.x+dx*(1-n[0]),y:p.legs.N.y-24*n[1]};p.legs.F={...p.legs.F,x:p.legs.F.x+dx*(1-f[0]),y:p.legs.F.y-24*f[1]};p.x+=dx*(1-w);p.y=(p.y||0)+16*sin(Math.PI*w);return p;};
function snowP(t){const p=P('snow',t),n=shot(t);const tk=T(0,[[3.35,.4,1],[5.2,.5,0],[24.4,.4,.7],[26.0,.5,0],[30.65,.4,1],[33.8,.6,0]])(t);p.chest+=2*tk;if(tk>.02)p.armN={u:p.armN.u-5*tk,f:p.armN.f-34*tk};p.head+=T(0,[[3.35,.4,-2],[7.5,.5,2],[12.2,.5,1],[22.1,.4,1],[24.4,.35,-2],[26.3,.5,2],[30.65,.4,4],[32.0,.4,-3],[34.0,.5,1],[36.4,.3,4],[36.9,.4,-2]])(t);
  p.face.gaze=look([[0,.95,.02],[7.5,-.9,.0],[9.7,-1,.1],[12.12,.95,0],[16.5,-.9,.25],[17.3,-.2,.85],[17.72,.8,.5],[18.40,.95,.45],[19.5,.95,.25],[19.84,.95,-.05],[20.22,.95,-.28],[20.58,.95,-.5],[20.95,.95,-.45],[21.75,.95,-.1],[22.1,-.95,0],[26.2,.95,.02]])(t);p.face.brow=T(.15,[[3.35,.3,.5],[5.3,.3,.8],[9.7,.15,1],[10.6,.5,.3],[18.42,.18,1],[19.3,.5,.4],[24.4,.3,.3],[30.65,.4,.5],[36.4,.25,.9]])(t);p.face.worry=T(.2,[[13.8,.5,.8],[24.4,.5,.4],[30.6,.4,.5],[36.4,.3,0]])(t);p.face.smile=T(0,[[36.4,.35,.75]])(t);return p;}
// from the stumble on, Snow is no onlooker: he starts and leans towards them, puts out a hand to help (19.7), and then he can only follow them with his eyes and his whole head
const SNF=LON.arm(snow,'F',[[0],[19.66,'palm',.46,[8,22,16]],[20.42,,.6]]);
function snowSees(p,t){const on=T(0,[[18.44,.16,1,.7],[19.3,.6,.8],[21.9,.3,0]])(t),up=T(0,[[19.80,.24,.35],[20.18,.24,.62],[20.55,.26,1],[21.5,.4,.7]])(t),h=T(0,[[19.64,.5,.62,.95],[20.36,.6,0]])(t);
  p.chest+=T(0,[[18.44,.2,7,.7],[19.0,.5,4],[19.62,.3,8],[20.36,.6,3],[21.6,.5,0]])(t);p.hip+=1.5*on;p.sh=(p.sh||0)+T(0,[[18.44,.14,13,.7],[18.95,.4,6],[20.4,.7,0]])(t);p.head+=T(0,[[18.44,.16,-7,.7],[18.8,.3,2],[19.4,.4,0]])(t)-10*up;
  void h;p.armF=SNF(t,sin(t*1.6));
  p.face.brow=mix(p.face.brow,1.05,on);p.face.worry=mix(p.face.worry,1.3,on);p.face.smile=mix(p.face.smile,-.75,on);p.face.lid=t<19.5?mix(p.face.lid,0,on):p.face.lid;p.face.open=Math.max(p.face.open||0,T(0,[[18.46,.12,.32],[19.0,.3,.12],[19.72,.2,.22],[20.3,.3,0]])(t));return p;}
function whiteSees(p,t){const on=sm(t,18.44,18.62)*(1-sm(t,21.8,22.08)),up=T(0,[[19.76,.24,.35],[20.12,.24,.65],[20.52,.26,1],[21.5,.4,.7]])(t),h=T(0,[[19.90,.62,1,.95],[21.5,.6,0]])(t);p.head-=11*up;p.chest-=2*up;p.sh=(p.sh||0)+T(0,[[19.62,.4,7],[20.7,.6,-2]])(t)*on;
  // he half lifts his hands, as if there was something to do, and lets them sink
  p.armN={u:p.armN.u-7*h,f:p.armN.f-40*h,h:-34*h};p.armF={u:-8*h,f:-34*h,h:-28*h};p.face.brow=mix(p.face.brow,1,on);p.face.worry=mix(p.face.worry,1.3,on);p.face.smile=mix(p.face.smile,-.9,on);p.face.open=Math.max(p.face.open||0,T(0,[[19.7,.2,.2],[20.5,.4,.06],[21.2,.4,0]])(t));return p;}
function whiteP(t){const p=P('white',t),n=shot(t);p.head+=T(0,[[3.4,.5,2],[17.9,.5,4],[21.1,.5,9],[22.1,.1,2],[26.2,.4,-4],[28.2,.4,3],[30.4,.5,0],[34.0,.35,-4],[35.6,.5,3],[36.95,.6,1]])(t);p.chest+=T(0,[[26.2,.4,3],[30.5,.5,0],[34.0,.4,3],[36.9,.6,-1]])(t);
  const a=T(0,[[26.25,.4,1],[27.6,.4,.35],[28.7,.4,.95],[30.4,.6,0],[34.0,.4,.9],[36.2,.6,0]])(t);p.armF={u:-3*a,f:-9*a,h:-7*a};p.armN={u:p.armN.u-7*a,f:p.armN.f-42*a,h:-36*a};
  p.face.gaze=n===4?look([[16.4,-.9,.2],[17.5,-.4,.8],[17.85,.6,.8],[18.4,.9,.55],[19.35,.95,.4],[19.80,.95,.05],[20.16,.95,-.2],[20.54,.95,-.5],[20.95,.95,-.45],[21.75,.9,.0]])(t):look([[0,.95,-.1],[9.7,.95,.1],[22.1,.95,-.12],[28.9,.6,.6],[29.8,.95,-.12],[36.88,1,.18]])(t);p.face.brow=T(.2,[[9.7,.2,1],[11,.5,.2],[18.44,.18,1.1],[19.3,.5,.2],[21.1,.4,.3],[26.2,.3,.6],[30.7,.4,.2],[34,.3,.7],[36.9,.6,.1]])(t);p.face.worry=T(.3,[[17.9,.5,1],[26.2,.4,.3],[32.2,.4,.5],[36.9,.6,.9]])(t);p.face.smile=T(0,[[17.9,.4,-.5],[26.2,.4,.1],[36.9,.6,-.35]])(t);return p;}
const JF=ACT.arm(jay,'F',[[0,'hang'],[11.36,'spread',.26,[-6,-12,-14]],[12.02,'hang',.5],[22.13,'spread',.42],[24.2,'hang',.55]]),JN=ACT.arm(jay,'N',[[0,'armN'],[11.36,'spreadN',.26,[6,8,8]],[12.02,'armN',.5],[22.18,'spreadN',.42],[24.2,'armN',.55]]);
function jayP(t){const p=P('jayden',t),n=shot(t);p.head+=T(0,[[7.5,.4,-3],[9.7,.12,-6],[10.6,.4,2],[22.1,.35,-2],[24.3,.4,2]])(t);
  // he jumps out of the way of it with both arms out (11.4), and later asks with both hands
  const of_=T(0,[[11.38,.24,1],[12.0,.5,0]])(t);p.armF=JF(t);p.armN=JN(t);p.chest-=6*of_;p.head+=3*of_*sin(t*16);
  p.face.gaze=look([[0,.95,-.1],[9.7,.9,.2],[10.6,.95,-.1],[13.7,.95,.0],[22,.95,-.12]])(t);p.face.brow=T(.2,[[9.68,.12,1],[11.0,.4,.3],[11.4,.2,.9],[12.2,.4,.3],[22.1,.3,.8]])(t);p.face.worry=T(.1,[[11.4,.2,.8],[14,.4,.9],[22.1,.4,.4],[24.4,.4,.8]])(t);p.face.smile=T(.2,[[13.7,.4,-.2],[22.1,.3,.2],[24.5,.4,-.2]])(t);return p;}
// ---------------------------------------------------------------- the policeman by the wall, and Lizzie
const CX=2984,CY=1536,LX=2764,LY=1558;
// the insides of the hanging hands, in the drawings: his near one and his far one, hers (both only turn as far as a drawn arm may)
const HD_={copN:[446,1300],copF:[958,1262],lizN:[474,1110],lizF:[906,1086]};
const inC=stroll(L,'cop',{x0:CX,start:[2150,CY],steps:[['F',9.34,2276],['N',9.75,2402],['F',10.16,2507],['N',10.57,2650],['F',10.98,2764],['N',11.39,2882],['F',11.80,CX],['N',12.10,CX]].map(q=>[...q,CY]),air:.34});
const inL=stroll(L,'liz',{x0:LX,start:[2070,1604],steps:[2106,2180,2255,2330,2405,2480,2552,2618,2676,2726,LX,LX].map((x,i)=>[i%2?'N':'F',12.36+.30*i,x,x>2700?LY:1604]),air:.27});
// (30 Dec) as he is drawn in cop-lean.png: his palm on the wall, his other hand on his stomach
const CBN=ACT.arm(cop,'N',[[0,'armN'],[12.06,'bellyN',.5],[14.95,'armN',.55]]),CWF=ACT.arm(cop,'F',[[0,'armF'],[12.12,'wallF',.5],[16.20,'armF',.5]]),WPL=[1205,470];let WQ=null;
function copP(t){const p=P('cop',t);p.sweat=t;p.face.smile=T(.1,[[13.7,.4,.45],[15.4,.6,.1],[16.5,.5,.5]])(t);const walk=t<12.4,l=T(0,[[11.95,.6,1,.9],[13.64,.4,.35],[15.0,.6,.95],[16.2,.4,.55]])(t),b=sin(t*1.9);let at=AT('cop',CX,CY);if(walk)at=inC.dress(p,t,{k:.8});
  p.hip+=2*l;p.chest+=11*l+1.2*b*l;p.head+=12*l+T(0,[[13.7,.4,-8],[15.0,.6,2],[16.2,.4,-3]])(t);p.sh=(p.sh||0)-7*l+3*b*l;p.y=(p.y||0)+17*l;if(t>=12.06){p.armN=CBN(t,.4*b);p.armF=CWF(t,0);}
  // pulled off his feet, almost: he starts to come
  const pl=T(0,[[16.30,.3,1,.8]])(t);p.x=(p.x||0)-26*pl;p.chest-=5*pl;
  // from when it lies flat on the wall the palm stays there, whatever the rest of him does
  if(t>12.6&&t<16.2){if(!WQ){WQ=1;const z=copP(12.6);cop.pose(z);WQ=S.spot('cop',z.at)(cop.arm.F.hand(...WPL));}if(WQ!==1)hand(cop,'cop',p,at,'F',WQ,WPL,{v:'wallF',rel:0});}
  p.face.lid=Math.max(p.face.lid,T(.2,[[12.0,.5,.75],[13.65,.3,.25],[14.9,.5,.7],[15.95,.35,.3]])(t));p.face.gaze=look([[9.7,.9,.1],[13.65,.95,-.1],[14.8,.5,.8],[15.95,-.7,.95]])(t);p.face.worry=.9;p.face.brow=T(0,[[13.7,.3,.4]])(t);p.at=at;return p;}
function lizP(t){const p=P('liz',t),at=t<16.05?inL.dress(p,t,{k:.7}):AT('liz',LX,LY);p.face.worry=.7;p.face.smile=-.05;p.head+=-7*sm(t,15.2,15.9);p.chest+=4*sm(t,15.6,16.1);
  // Come on, Dad: a step back, and she pulls
  const st=cl((t-16.24)/.26),e=st*st*(3-2*st),pl=T(0,[[16.30,.4,1,.8]])(t);p.legs.N={...p.legs.N,x:p.legs.N.x-96*e,y:p.legs.N.y-26*sin(Math.PI*st),a:st<1?-9*sin(Math.PI*st):0,...(st>0&&st<1?{air:1}:{})};p.x=(p.x||0)-46*pl;p.y=(p.y||0)+12*pl;p.chest-=11*pl;p.hip-=4*pl;p.head+=6*pl;p.braid=(p.braid||0)-6*pl;
  p.face.gaze=look([[12.4,.95,-.2],[15.4,.8,-.95]])(t);p.at=at;return p;}
// her far hand goes up and takes hold of his near hand (15.7), and keeps it
const TAKE=T(0,[[15.60,.46,1,.95]]);
function pairC(c,t){const p=copP(t);if(t<12.3){PE(c,'cop',p,p.at);return;}const q=lizP(t),k=TAKE(t);
  if(k>0){cop.pose(p);liz.pose(q);const a=S.spot('cop',p.at)(cop.arm.N.hand(...HD_.copN)),l=S.spot('liz',q.at),h0=l(liz.arm.F.hand(...HD_.lizF)),R_=l([liz.body(826,690)[0]+352,liz.body(826,690)[1]+92]),M=meetAt([liz,'liz',q,q.at,'F',HD_.lizF],[cop,'cop',p,p.at,'N',HD_.copN],[mix(a[0],R_[0],.55),mix(a[1],R_[1],.45)]),m=[mix(h0[0],M[0],k)+10*sin(Math.PI*k),mix(h0[1],M[1],k)];
    const g=sm(k,.55,1);hand(cop,'cop',p,p.at,'N',[mix(a[0],M[0],g),mix(a[1],M[1],g)],HD_.copN,{rel:0});hand(liz,'liz',q,q.at,'F',m,HD_.lizF,{rel:12*k});}
  PE(c,'cop',p,p.at);return{p,q,k};}
function lizC(c,t,h){const {p,q,k}=h;q.armF={...q.armF,over:1};PE(c,'liz',q,q.at);
  // his big hand closes round hers: it is drawn again, over her fingers
  if(k>.8){cop.set(c,S.spot('cop',p.at),p.at.s);cop.pose(p);const A=cop.arm.N;cop.within([[350,1206],[540,1200],[560,1370],[350,1370]],A.hand,()=>cop.arms('N'));}}
// ---------------------------------------------------------------- she walks him home
// a trouser leg bent double never shows through itself
{const part=cop.part;cop.part=function(n,W){const l=/^leg[NF]$/.test(n)&&this.leg&&this.leg[n[3]];if(!l||Math.abs(l.a1-l.a2)<48)return part.call(this,n,W);const d=this.D.parts[n],c=this.c;c.fillStyle=this.tint(S.INK);this.trace(d.sil,W);c.fill('nonzero');const kn=this.J.legs[n[3]].knee,far=r=>{let x=0,y=0;for(const v of r){x+=v[0]/r.length;y+=v[1]/r.length;}return Math.hypot(x-kn[0],y-kn[1])>95;};d.cols.forEach(([k,q],i)=>{c.fillStyle=this.tint(k);this.trace(i?q.filter(far):q,W);c.fill('nonzero');});};}
// (30 Dec) as they are drawn in cop-lizzie.png: his arm over her shoulders, her arm round his back, his other hand on his stomach. His knees go (18.42): he sinks on to her, she gets her feet apart and holds him, and pushes him up again (18.9 to 19.3), and they go on
const HC=stroll(L,'cop',{dir:-1,x0:2320,start:[2962,1572],steps:[['F',16.88,2888,1586],['N',17.17,2768,1600],['F',17.46,2640,1600],['N',17.75,2512,1600],['F',18.05,2376,1600],['N',18.42,2300,1600],['F',19.56,2236,1600],['N',19.90,2166,1600]],air:.26});
const CLZ=require('./people/copliz')(S);CLZ.B.tint=liz.tint;const KR=.997/1.296,AW=S.spot,fall=T(0,[[18.34,.26,1,.72],[18.84,.34,.66,.8],[19.24,.32,.20],[19.52,.24,.5,.8]]),load=T(0,[[18.44,.24,1,.62],[19.2,.3,.62],[19.54,.2,.95,.7]]);
// her feet: when each one lands, and how much further out than usual
const LF={lo:[[16.3],[16.80],[17.14],[17.48],[17.82],[18.16],[18.54,95],[19.50],[19.84]],li:[[16.3],[16.63],[16.97],[17.31],[17.65],[17.99],[18.34,-10],[19.34],[19.67]]},AIR_=.17;
const lizFoot=(k,t,root)=>{const G=LF[k];let i=0;while(i+1<G.length&&t>=G[i+1][0]-AIR_)i++;const at_=([T_,d])=>root(T_+.10)+(d||0),z=cl((t-G[i][0]+AIR_)/AIR_),x=i?mix(at_(G[i-1]),at_(G[i]),z*z*(3-2*z)):at_(G[i]),up=i&&z<1?sin(Math.PI*z):0;return{x:-(x-root(t))/KR,y:-30*up,a:(k==='lo'?-10:8)*up};};
function home(t){const p=P('cop',t),q=P('liz',t);p.sweat=t;const a=HC.dress(p,t,{F:false,N:false,k:0}),f=fall(t),w=load(t),X=p.x,Y=p.y||0,b_=sin(t*2.3);
  p.armN={v:'bellyN',u:.8*b_-3*f,f:1.2*b_-3*f,h:b_};p.armF={v:'overF',u:-5*f,f:-6*f};
  // he: rocks back as the knees go, then all of him comes forward and down on to her
  p.y+=3+30*f;p.x+=T(0,[[18.26,.24,-10,.8],[18.60,.34,16,.8],[19.3,.4,8]])(t);p.hip+=T(3,[[18.26,.24,-3],[18.60,.34,5]])(t);p.chest+=9+5*f+T(0,[[18.26,.24,-8,.8],[18.58,.34,5,.75],[19.3,.4,2],[19.54,.24,4]])(t);p.head+=T(5,[[18.28,.24,-8,.7],[18.60,.32,14,.7],[19.35,.5,8]])(t)+1.2*sin(t*4);p.sh=(p.sh||0)-3-6*f;p.coat=(p.coat||0)+T(0,[[18.3,.2,.6],[18.7,.3,-.4],[19.2,.4,0]])(t);
  p.face.lid=T(.55,[[18.28,.14,.12],[18.62,.2,.9],[19.3,.4,.55]])(t);p.face.brow=T(0,[[18.28,.14,.9],[18.7,.3,-.1]])(t);p.face.worry=.95;p.face.smile=-.4;p.face.open=T(0,[[18.30,.12,.38],[18.72,.3,.10],[19.2,.3,0]])(t);p.face.gaze=[.7,.6];
  // she: goes down with him, takes the weight, and gets under it (she faces him: + is towards him)
  q.legs=null;q.x=0;q.y=Y*.5+34*f-10*w*sm(t,18.9,19.3);q.chest=T(1,[[18.32,.2,-5],[18.66,.3,9],[19.24,.3,5],[19.5,.3,2]])(t)+.8*sin(t*9)*(1-w);q.head=T(0,[[18.30,.2,-6],[18.86,.2,5],[19.28,.3,-2]])(t);q.sh=6*w;q.braid=3*sin(t*9);
  q.face.worry=T(.8,[[18.28,.16,1.2],[19.24,.3,.8]])(t);q.face.brow=T(.1,[[18.28,.14,.9],[18.9,.2,-.4],[19.3,.3,.2]])(t);q.face.lid=T(.02,[[18.90,.12,.55],[19.12,.2,.05]])(t);q.face.smile=T(-.1,[[18.3,.2,-.35]])(t);q.face.gaze=[.75,-.75];
  const root=HC.W.root;q.li=lizFoot('li',t,root);q.lo=lizFoot('lo',t,root);const drop=-q.y;for(const k of['li','lo'])q[k].y+=0*drop;return{p,q,a,X};}
function drawPair(c,t){const {p,q,a,X}=home(t),Q=AW('cop',a),M=v=>Q([1024+X-(v[0]-690)*KR,1137+(v[1]-945)*KR]),k=a.s*KR,sh=M([690,1760]);
  // (her feet are on the ground: only what is above them sinks)
  c.fillStyle=L.shade;c.beginPath();c.ellipse(sh[0]+8,sh[1]-2,62,9,0,0,7);c.fill();CLZ.back(c,q,M,k);PE(c,'cop',p,a);CLZ.front(c,q,M,k);}
// ---------------------------------------------------------------- the door. seen from behind (people/lizback.js, people/copback.js): she is in already, and he still has her hand, the same one. His front foot comes down inside (20.98), he hangs on her while his weight goes over it, and the other foot is dragged in over the sill after it (21.24)
const UPC=19.62,ITC=20.88,climb=require('./people/climb');Object.assign(L.CAST,{lizback:{sole:1588,mid:625,s:.311,f:0,n:0,ny:6,step:230},copback:{sole:1762,mid:590,s:.405,f:0,n:0,ny:-20,step:280}});const lizb=L.get('lizback'),copb=L.get('copback');
const LU={start:{x:2250,y:1246},steps:[['F',21.00,21.22,2262,1243],['N',21.44,21.66,2270,1241]],rise:.34};
const CU={start:{x:2086,y:1306},steps:[['F',20.66,20.98,2108,1246],['N',21.01,21.24,2124,1246],['F',21.36,21.56,2136,1242]],rise:.36,lift:5};
const sagU=T(.8,[[20.95,.18,1.15,.8],[21.14,.2,.6]]);
// the door lands on its sound. His left hand has hold of the edge of it as he comes in (21.05), and draws it after him
const SLAM=21.71,DOOR=t=>1-Math.pow(cl((t-21.27)/(SLAM-21.27)),1.6),DY=1040;
const EDGE=t=>{const o=DOOR(t),d=LS.DOORS[1],an=o*74*S.R;return d.x+(d.x1-d.x)*cos(an)*mix(1,1/(1+sin(an)/sin(74*S.R)*.194),.3);};

function upHome(t){const p=P('copback',t),q=P('lizback',t),z=climb(t,CU),y=climb(t,LU),g=sagU(t),a=AT('copback',z.x,z.y,1,.383),b=AT('lizback',y.x,y.y,-1,.292);climb.legs(p,z,a,copb.J);climb.legs(q,y,b,lizb.J);if(z.N.air)p.legs.N.a=24;      // the foot that is dragged hangs from the toe
  p.y+=14+16*g;p.x=8+12*g;p.hip=4+4*g;p.chest=11+6*g;p.head=13+7*g;p.sh=-10-5*g;p.coat=-.3*g;q.y+=8+14*g;q.x=-8*g;q.hip=-3*g;q.chest=2-5*g;q.head=-2-5*g;q.sh=-6*g;q.skirt=-.3*g;q.braid=-4*g;q.armF={u:4,f:2};
  // (30 Dec, cop-lizzie-back.png) his arm lies over her shoulders, hers is round his back
  q.head=(q.head||0);p.armF={v:'overR',skip:1};q.armF={v:'roundR',skip:1};lizb.pose(q);copb.pose(p);hand(copb,'copback',p,a,'F',S.spot('lizback',b)(lizb.body(505,690)),[1120,865],{v:'overR',rel:4,more:{skip:1}});hand(lizb,'lizback',q,b,'F',S.spot('copback',a)(copb.body(620,880)),[1095,700],{v:'roundR',rel:0,more:{skip:1}});
  const k=sm(t,20.90,21.08)*(1-sm(t,21.44,21.56));copb.pose(p);const n0=S.spot('copback',a)(copb.arm.N.hand(350,1128)),e=[EDGE(t)-2,DY];p.hold=k;if(k>0){const D=annul(copb,'copback',p,a,'N',[350,1128]),m=[mix(n0[0],e[0],k),mix(n0[1],e[1],k)],v=[m[0]-D.c[0],m[1]-D.c[1]],l=Math.hypot(...v),z=cl(l,D.lo,D.hi)/l;hand(copb,'copback',p,a,'N',[D.c[0]+v[0]*z,D.c[1]+v[1]*z],[350,1128],{rel:0});}return{p,q,a,b,k};}
function drawUp(c,t,low){const {p,q,a,b}=upHome(t);PE(c,'lizback',q,b);PE(c,'copback',p,a);lizb.set(c,S.spot('lizback',b),b.s);lizb.pose(q);lizb.arms('F');copb.set(c,S.spot('copback',a),a.s);copb.pose(p);copb.arms('F');}
// that arm comes back round the edge of the door: it is on this side of it until the door comes round and takes it in
function doorHand(c,t){const {p,a}=upHome(t);if(t>=21.34)return;      /* once the door has gone past his hand, the hand is behind it */copb.set(c,S.spot('copback',a),a.s);copb.pose(p);const x=EDGE(t),q=sm(t,21.27,21.46),y=a.y-mix(1140,690,q)*a.s;c.save();c.beginPath();c.rect(x-200,y,200+4,900);c.clip();copb.arms('N');c.restore();}
// ---------------------------------------------------------------- pictures
const V_=[[2461,1110,.88],[2116,1150,1.62],[2984,1134,1.7],[2880,1186,1.36],[2400,1176,1.2],[2874,1162,1.42],[2650,1112,2.08]];
const VUP=[2044,1004,1.8],VTW=[2612,1060,2.86];
function frame(c,t){const n=shot(t),up_=n===4&&t>=ITC,tw_=n===4&&t>=UPC&&!up_;cam(c,...(up_?VUP:tw_?VTW:V_[n]));
  ST.back(c,t,{d2:n===3?1:n===4?DOOR(t):0,in2:c=>{if(up_){drawUp(c,t);c.fillStyle=`rgba(20,14,16,${.34*sm(t,21.27,21.6)})`;c.fillRect(1900,500,500,800);}}});
  // the foot that is still outside, below the sill, in front of the step
  if(up_&&t<21.3){const d=LS.DOORS[1];c.save();c.beginPath();c.rect(d.x-60,d.y1-3,d.x1-d.x+60,90);c.clip();drawUp(c,t);c.restore();}
  const pump=()=>ST.pump(c,t,{handle:t<CL});
  if(n===0){crowd(c,t);PE(c,'white',whiteP(t),AT('white',WX+34,PV-14));PE(c,'snow',snowP(t),AT('snow',SX,PV-4,-1));copA(c,t);pump();PE(c,'jayden',jayP(t),AT('jayden',3440,PV,-1));desAll(c,t);}
  else if(n===1){crowd(c,t);PE(c,'white',whiteP(t),AT('white',WX+34,PV-14));PE(c,'snow',snowP(t),AT('snow',SX,PV-4,-1));copA(c,t);pump();}
  else if(n===2||n===3){if(n===3)PE(c,'white',whiteP(t),AT('white',WX,PV+2));const h=t>8.8?pairC(c,t):null;PE(c,'snow',snowP(t),AT('snow',SX,PV-4,n===3?1:-1));pump();PE(c,'jayden',jayP(t),AT('jayden',3470+(n===3?56:0)+28*T(0,[[11.4,.25,1,.95]])(t),PV-6,-1));if(h)lizC(c,t,h);desAll(c,t);if(t>=LETGO){const q=spanAt(t);spanner(c,q.x,q.y,q.a,.98);}}
  else if(n===4){PE(c,'white',aside(whiteSees(whiteP(t),t),t,16.72,.30,(WX2-WX)/.39),AT('white',WX2,PV+2,-1));PE(c,'snow',aside(snowSees(snowP(t),t),t,16.98,.26,(SX2-SX)/.365),AT('snow',SX2,PV-4,-1));pump();
    // the falter happens clear of the two men, in front of their own step, so nobody's face is behind his hat
    if(tw_)return void(ST.air(c,t,{}),c.setTransform(1,0,0,1,0,0));if(!up_)drawPair(c,t);if(up_){doorHand(c,t);return void(ST.air(c,t,{}),c.setTransform(1,0,0,1,0,0));}}
  else{PE(c,'white',whiteP(t),AT('white',WX2,PV+2));PE(c,'snow',snowP(t),AT('snow',SX2,PV-4,-1));pump();if(n===5){PE(c,'jayden',jayP(t),AT('jayden',3066,PV+4,-1));desAll(c,t);}}
  ST.air(c,t,{});c.setTransform(1,0,0,1,0,0);}
module.exports={END,frame,C:[...C,UPC,ITC].sort((a,b)=>a-b)};if(require.main===module)S.run(module.exports);