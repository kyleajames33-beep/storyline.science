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
des.cfg={...des.cfg,arms:{...des.cfg.arms,openN:{E:[444,844],W:[566,936],hand:30,ew:34,sew:[-30,60],parts:[['armOpN']]}}};
const T=trk,SF=.46,SN=.85,LETGO=CL+.125,LANDS=CL+.42,GRAB=CL+.44;        // his far hand never leaves its place on the iron. the near one drops the spanner and comes under it
// the spanner: three hard pulls, each one moves it a little, and on the last it gives
const SA=trk(17,[[1.0,.5,21],[2.4,.4,24],[4.2,.5,27],[6.75,.35,29,.6],[7.62,.42,33,.9],[8.42,.46,38,.9],[9.12,.62,44,.95],[CL,.08,50,.9],[CL+.045,.2,24,.9]]);
const heave=t=>t<7?T(.45,[[1.0,.4,.95],[1.5,.4,.5],[2.4,.4,.95],[3.0,.5,.5]])(t):T(.4,[[7.58,.30,1.15,.8],[8.06,.3,.5],[8.38,.32,1.35,.8],[8.88,.26,.7],[9.10,.42,1.65,.95]])(t);
// where his feet are: [when, how long, where to]
const STEP={F:[3126,[9.70,.15,3104],[10.62,.2,3140],[11.12,.2,3204],[11.64,.2,3337]],N:[3262,[10.36,.2,3236],[10.90,.2,3286],[11.42,.2,3408]]};
const footAt=(k,t)=>{const [x0,...Q]=STEP[k];let x=x0,l=0;for(const [t0,d,x1]of Q){const u=cl((t-t0)/d);if(u<=0)break;l=u<1?sin(Math.PI*u):0;x=mix(x,x1,u*u*(3-2*u));}return[x,l];};
const BX=T(3194,[[CL,.3,3178,.8],[10.2,.5,3190],[10.80,.42,3228],[11.14,.36,3262],[11.44,.44,3372,.95]]);
const plant=(p,at,t)=>{for(const [k,ax]of[['F',626],['N',459]]){const [x,l]=footAt(k,t);p.legs[k]={x:545+(at.x-x)/at.s,y:1735-15*l-(at.y-at.y0)/at.s,a:k==='N'?5*l:6*l};}};
// the iron, once it is off: where his far hand has it and how it lies
const HG=t=>{if(t>=C[4])return[3420-90+1.2*sin(t*1.5),1188+1.6*sin(t*1.5-.5)];const x=BX(t);return[mix(BOLT[0]+off(SF,AX)[0],x,T(0,[[CL,.55,1,.9]])(t))+T(0,[[CL,.5,-92],[10.62,.4,-108],[11.08,.4,-80],[11.62,.5,-90]])(t),T(BOLT[1]+off(SF,AX)[1],[[CL+.01,.27,1232,.66],[10.12,.40,1190,.7],[10.60,.34,1200,.8],[10.98,.34,1174,.7],[11.48,.45,1190]])(t)+(t>12?1.6*sin(t*1.5-.5):0)];},
  HF=t=>t>=C[4]?8+.8*sin(t*1.5):T(AX,[[CL+.02,.2,77,.8],[CL+.15,.42,-7,.7],[10.14,.4,9,.8],[10.60,.36,2],[11.0,.36,-3],[11.50,.45,8]])(t)+(t>12?.8*sin(t*1.5):0);
const held=t=>{const g=HG(t),f=HF(t),o=off(SF,f);return{a:[g[0]-o[0],g[1]-o[1]],f,x:t>=C[4]?3420:BX(t)};};
// hands: where the thing he holds goes through each closed hand, from the wrist
const inF=(p,at,q,h)=>{const w=S.inv('desl',at,q[0],q[1]),o=rot([54,-34],[0,0],h);p.armF={v:'hold',w:[w[0]-o[0],w[1]-o[1]],h,over:1};},
  inN=(p,at,q,h,v='fistN')=>{const w=S.inv('desl',at,q[0],q[1]),o=rot([47,38],[0,0],h);p.armN={v,w:[w[0]-o[0],w[1]-o[1]],h,late:1};};
const spEnd=(o,a)=>[o[0]+cos(a*S.R)*188,o[1]+sin(a*S.R)*188];
// the spanner's jaw: on the bolt; it slips off as the nut goes; then it drops from his hand and lands when we hear it
const HN0=t=>{const e=spEnd(BOLT,SA(CL)),u=cl((t-CL)/(LETGO-CL));return[e[0]+10*u,e[1]+31*u*u+20*u];};
const spanAt=t=>{if(t<CL)return{x:BOLT[0],y:BOLT[1],a:SA(t)};const pull=t=>{const h=HN0(t),a=SA(t);return{x:h[0]-188*cos(a*S.R),y:h[1]-188*sin(a*S.R),a};};if(t<LETGO)return pull(t);const q=pull(LETGO),u=cl((t-LETGO)/(LANDS-LETGO));return{x:mix(q.x,3022,u),y:mix(q.y,1572,.35*u+.65*u*u),a:mix(q.a,4,sm(u,0,1))};};
function desP(t){const p=P('desl',t),n=shot(t),h0=t<CL,h=h0?null:held(t),E=h0?heave(t):0;
  const at=AT('desl',h0?3194:h.x,PV,-1);at.y0=PV;if(t<C[4]){at.y=PV+T(-6,[[CL,.5,4]])(t);at.y0=at.y;plant(p,at,t);}else at.y=PV+4;
  p.at=at;p.ket={off:1};
  if(h0){p.hip=4+7*E;p.chest=11+16*E+(t>9.2?.7*sin(t*34)*sm(t,9.2,9.4):0);p.y=5+44*E;p.x=8+8*E;p.sh=6+7*E;p.head=0+5*E+T(0,[[7.5,.3,-9],[8.95,.3,3]])(t);
    const a=SA(t),e=spEnd(BOLT,a),g=off(SF,AX);inF(p,at,[BOLT[0]+g[0],BOLT[1]+g[1]],90-AX);inN(p,at,e,-a-6);
    p.face.gaze=look([[0,.8,.5],[7.5,.95,-.15],[8.95,.8,.6]])(t);p.face.worry=.3+.4*E;p.face.lid=Math.max(p.face.lid,t>9.05?.75*sm(t,9.08,9.35):.35*E*(t<7.4?1:.5));p.face.smile=T(.1,[[7.5,.3,.8],[9,.3,-.3]])(t);p.face.brow=T(0,[[7.5,.3,.6],[9,.2,-.5]])(t);return p;}
  p.tuck=t>CL+.1;
  // the weight comes on: knees go, shoulders go, then he gets his back into it and leans away from it
  const w=t<C[4]?T(1.75,[[CL,.24,2.1,.6],[10.14,.42,.7,.7],[10.58,.34,1.5,.8],[10.96,.34,.55,.7],[11.62,.45,.7]])(t):.7,lean=t<C[4]?T(37,[[CL,.26,42,.6],[10.14,.44,-3,.75],[10.58,.36,17,.8],[10.96,.36,-7,.7],[11.62,.5,-3]])(t):-3;
  p.hip=T(14,[[10.1,.5,-2]])(t);p.chest=lean+.8*sin(t*1.5);p.y=8+40*w+(t>12?2*sin(t*1.5):0);p.x=T(18,[[10.1,.5,0]])(t);p.sh=T(15,[[CL,.22,-20,.6],[10.5,.5,-13]])(t);
  p.head=T(8,[[CL,.3,14],[10.14,.4,2],[10.60,.32,8],[10.98,.32,-3],[11.62,.4,0],[12.12,.4,-1],[14.9,.5,4],[16.6,.4,0]])(t);
  const gf=[h.a[0]+off(SF,h.f)[0],h.a[1]+off(SF,h.f)[1]],gn=[h.a[0]+off(SN,h.f)[0],h.a[1]+off(SN,h.f)[1]];inF(p,at,gf,90-h.f);
  const sp=spanAt(Math.min(t,LETGO)),e=spEnd([sp.x,sp.y],sp.a),hn=-h.f-6;
  if(t<LETGO)inN(p,at,e,-sp.a-6);else if(t<GRAB){const u=sm(t,LETGO,GRAB);inN(p,at,e,-sp.a-6);const w0=p.armN.w;inN(p,at,gn,hn);const w1=p.armN.w;p.armN={v:'openN',w:[mix(w0[0],w1[0],u)-26*sin(Math.PI*u),mix(w0[1],w1[1],u)-20*sin(Math.PI*u)],h:mix(-8,38,u),late:1};}else inN(p,at,gn,hn);
  p.face.gaze=n<=3?look([[CL,.7,.9],[10.36,.95,-.1],[10.58,.95,.8],[11.0,-.95,.05],[11.52,.95,.1],[12.0,.95,.0],[14.0,.9,.1],[15.0,.95,.5]])(t):look([[17.9,.95,0],[23,.95,0],[25.5,.6,.9],[26.4,.95,0]])(t);p.face.brow=T(1.2,[[10.2,.3,.2],[10.62,.3,.5],[11.05,.3,.9],[11.7,.3,.3],[12.1,.4,.5]])(t);p.face.worry=T(.7,[[12.1,.4,.6],[14.4,.5,1]])(t);p.face.smile=T(-.4,[[12.1,.4,.35],[14.4,.4,0]])(t);p.face.lid=Math.max(p.face.lid,t<11?T(0,[[10.06,.08,.9],[10.34,.2,0]])(t):0);
  if(t<11)p.face.open=Math.max(p.face.open,T(0,[[CL+.02,.12,17,.9],[10.0,.2,0]])(t));
  return p;}
function desAll(c,t){const p=desP(t),h=t<CL?null:held(t),sp=spanAt(t);
  des.onTop=null;des.mid=()=>{const TT=des.T,s=des.s;if(h)iron(c,h.a,h.f);if(t<LETGO)spanner(c,sp.x,sp.y,sp.a);des.set(c,TT,s);};
  des.mid2=t>=LETGO&&t<LETGO+.09?()=>{const TT=des.T,s=des.s;spanner(c,sp.x,sp.y,sp.a,.98);des.set(c,TT,s);}:null;
  PE(c,'desl',p,p.at);}
// what he is holding goes in front of his body and behind his fists: drawn just before his far arm
// the far sleeve lies on the shirt: no gap at the armpit, and its fold line starts softly
{const part=des.part;des.part=function(n,W){if(n!=='sleeveF'||!(this.p||{}).tuck)return part.call(this,n,W);this.poly([[612,664],[648,650],[676,852],[640,846]],W,'#75818b');part.call(this,n,W);this.poly([[634,632],[656,640],[668,742],[657,752],[642,742]],W,'#75818b');};}
{const arms=des.arms;des.arms=function(k,front){if(k==='F'&&!front&&des.mid){const m=des.mid;des.mid=null;m();}if(k==='N'&&!front&&des.mid2){const m=des.mid2;des.mid2=null;m();}return arms.call(this,k,front);};}
// ---------------------------------------------------------------- the crowd, and the policeman
function crowd(c,t){const push=T(0,[[.3,.6,1],[1.7,.5,.4],[3.3,.6,.2],[5.2,.4,1],[6.9,.6,.3]])(t);
  let p=P('widow',t);p.head+=4;p.chest+=3*push;p.face.gaze=[.95,-.05];p.face.worry=.7;PE(c,'widow',p,AT('widow',1452,PV-18));
  p=P('oldman',t);p.armF={v:'rest',u:1.5*sin(t*1.3),f:-3+2*sin(t*1.3-.4)};p.chest+=4*push;p.hair=2*sin(t*2.1);p.face={...p.face,smile:.1,gaze:[.95,-.05],worry:.3};p.head+=T(0,[[5.3,.4,-3],[7,.5,2]])(t);PE(c,'oldman',p,AT('oldman',1580,PV-8));
  p=P('woman',t);p.chest+=6*push+T(0,[[1.5,.35,4],[3.2,.4,-2],[5.3,.3,7],[6.8,.5,0]])(t);p.hip+=2*push;p.head+=T(0,[[1.5,.35,-5],[3.2,.4,1],[5.3,.3,-7],[6.8,.4,2]])(t);const g=T(0,[[1.45,.4,1],[3.3,.5,.1],[5.3,.3,1.25],[6.8,.6,.1]])(t);p.armF={u:-16*g,f:-26*g+2*sin(t*2),h:-20*g};p.swing=5*sin(t*3.1)+7*g*sin(t*5.2);p.bun=2*sin(t*2.6)+3*push*sin(t*6);p.skirt=.3*push*sin(t*3);p.face.gaze=look([[0,.95,0],[3.3,.95,-.08]])(t);p.face.brow=T(.2,[[1.5,.3,.8],[3.3,.4,-.1],[5.3,.25,1],[7,.4,.2]])(t);p.face.worry=T(.3,[[3.4,.4,0]])(t);p.face.smile=T(-.2,[[3.5,.4,-.6],[5.3,.3,-.2]])(t);PE(c,'woman',p,AT('woman',1728,PV+10));}
function copA(c,t){const p=P('cop',t),pu=T(0,[[.5,.5,1],[1.8,.5,.4],[5.3,.3,1.1],[6.9,.6,.4]])(t),b=sin(t*2.2);p.sweat=t;p.hip=-3*pu;p.chest+=-3-4*pu;p.head+=5+T(0,[[3.4,.8,6],[5.3,.4,0]])(t);p.armF={u:-62-8*pu+2*b,f:-98-9*pu+3*b,h:-100-8*pu,over:1};p.armN={u:13+2*b*.4,f:20+4*pu,h:22};p.face.gaze=look([[0,.95,.1],[3.6,.4,.8],[5.2,.95,.05]])(t);p.face.lid=Math.max(p.face.lid,T(.15,[[3.6,.5,.5],[5.25,.3,.12]])(t));p.face.worry=.8;p.face.smile=-.1;PE(c,'cop',p,AT('cop',2186,PV+4,-1));}
// ---------------------------------------------------------------- Snow, Whitehead and Jayden
const WX=2362,SX=2606,WX2=WX+66,SX2=SX+62;
// two sidesteps to get out of the way, one foot and then the other. dx: how far off he still is when it starts, in his own units
const aside=(p,t,t0,d,dx)=>{const e=(a)=>{const u=cl((t-a)/d);return[u*u*(3-2*u),u>0&&u<1?sin(Math.PI*u):0];},n=e(t0),f=e(t0+d*.95),w=sm(t,t0+.04,t0+d*1.9);p.legs.N={...p.legs.N,x:p.legs.N.x+dx*(1-n[0]),y:p.legs.N.y-24*n[1]};p.legs.F={...p.legs.F,x:p.legs.F.x+dx*(1-f[0]),y:p.legs.F.y-24*f[1]};p.x+=dx*(1-w);p.y=(p.y||0)+16*sin(Math.PI*w);return p;};
function snowP(t){const p=P('snow',t),n=shot(t);const tk=T(0,[[3.35,.4,1],[5.2,.5,0],[24.4,.4,.7],[26.0,.5,0],[30.65,.4,1],[33.8,.6,0]])(t);p.chest+=2*tk;if(tk>.02)p.armN={u:p.armN.u-5*tk,f:p.armN.f-34*tk};p.head+=T(0,[[3.35,.4,-2],[7.5,.5,2],[12.2,.5,1],[22.1,.4,1],[24.4,.35,-2],[26.3,.5,2],[30.65,.4,4],[32.0,.4,-3],[34.0,.5,1],[36.4,.3,4],[36.9,.4,-2]])(t);
  p.face.gaze=look([[0,.95,.02],[7.5,-.9,.0],[9.7,-1,.1],[12.12,.95,0],[16.5,-.9,.25],[17.3,-.2,.85],[17.72,.8,.5],[18.40,.95,.45],[19.5,.95,.25],[19.84,.95,-.05],[20.22,.95,-.28],[20.58,.95,-.5],[20.95,.95,-.45],[21.75,.95,-.1],[22.1,-.95,0],[26.2,.95,.02]])(t);p.face.brow=T(.15,[[3.35,.3,.5],[5.3,.3,.8],[9.7,.15,1],[10.6,.5,.3],[18.42,.18,1],[19.3,.5,.4],[24.4,.3,.3],[30.65,.4,.5],[36.4,.25,.9]])(t);p.face.worry=T(.2,[[13.8,.5,.8],[24.4,.5,.4],[30.6,.4,.5],[36.4,.3,0]])(t);p.face.smile=T(0,[[36.4,.35,.75]])(t);return p;}
// from the stumble on, Snow is no onlooker: he starts and leans towards them, puts out a hand to help (19.7), and then he can only follow them with his eyes and his whole head
function snowSees(p,t){const on=T(0,[[18.44,.16,1,.7],[19.3,.6,.8],[21.9,.3,0]])(t),up=T(0,[[19.80,.24,.35],[20.18,.24,.62],[20.55,.26,1],[21.5,.4,.7]])(t),h=T(0,[[19.64,.5,.62,.95],[20.36,.6,0]])(t);
  p.chest+=T(0,[[18.44,.2,7,.7],[19.0,.5,4],[19.62,.3,8],[20.36,.6,3],[21.6,.5,0]])(t);p.hip+=1.5*on;p.sh=(p.sh||0)+T(0,[[18.44,.14,13,.7],[18.95,.4,6],[20.4,.7,0]])(t);p.head+=T(0,[[18.44,.16,-7,.7],[18.8,.3,2],[19.4,.4,0]])(t)-10*up;
  if(h>.02)p.armF=S.gest(snow,'F',h,'palm',[60,10,2],undefined,.34);
  p.face.brow=mix(p.face.brow,1.05,on);p.face.worry=mix(p.face.worry,1.3,on);p.face.smile=mix(p.face.smile,-.75,on);p.face.lid=t<19.5?mix(p.face.lid,0,on):p.face.lid;p.face.open=Math.max(p.face.open||0,T(0,[[18.46,.12,.32],[19.0,.3,.12],[19.72,.2,.22],[20.3,.3,0]])(t));return p;}
function whiteSees(p,t){const on=sm(t,18.44,18.62)*(1-sm(t,21.8,22.08)),up=T(0,[[19.76,.24,.35],[20.12,.24,.65],[20.52,.26,1],[21.5,.4,.7]])(t),h=T(0,[[19.90,.62,1,.95],[21.5,.6,0]])(t);p.head-=11*up;p.chest-=2*up;p.sh=(p.sh||0)+T(0,[[19.62,.4,7],[20.7,.6,-2]])(t)*on;
  p.armN={u:p.armN.u-2*h,f:p.armN.f-112*h,h:-118*h};p.face.brow=mix(p.face.brow,1,on);p.face.worry=mix(p.face.worry,1.3,on);p.face.smile=mix(p.face.smile,-.9,on);p.face.open=Math.max(p.face.open||0,T(0,[[19.7,.2,.2],[20.5,.4,.06],[21.2,.4,0]])(t));return p;}
function whiteP(t){const p=P('white',t),n=shot(t);p.head+=T(0,[[3.4,.5,2],[17.9,.5,4],[21.1,.5,9],[22.1,.1,2],[26.2,.4,-4],[28.2,.4,3],[30.4,.5,0],[34.0,.35,-4],[35.6,.5,3],[36.95,.6,1]])(t);p.chest+=T(0,[[26.2,.4,3],[30.5,.5,0],[34.0,.4,3],[36.9,.6,-1]])(t);
  const a=T(0,[[26.25,.4,1],[27.6,.4,.35],[28.7,.4,.95],[30.4,.6,0],[34.0,.4,.9],[36.2,.6,0]])(t);p.armF={v:a>.45?'low':'armF',u:0,f:0};if(a<=.45)p.armF={u:-10*a,f:-20*a,h:-14*a};else p.armF={u:6*(1-a),f:26-30*a,h:24-30*a};if(a>.45)delete p.armF.v;p.armN={u:p.armN.u-6*a,f:p.armN.f-46*a,h:-40*a};
  p.face.gaze=n===4?look([[16.4,-.9,.2],[17.5,-.4,.8],[17.85,.6,.8],[18.4,.9,.55],[19.35,.95,.4],[19.80,.95,.05],[20.16,.95,-.2],[20.54,.95,-.5],[20.95,.95,-.45],[21.75,.9,.0]])(t):look([[0,.95,-.1],[9.7,.95,.1],[22.1,.95,-.12],[28.9,.6,.6],[29.8,.95,-.12],[36.88,1,.18]])(t);p.face.brow=T(.2,[[9.7,.2,1],[11,.5,.2],[18.44,.18,1.1],[19.3,.5,.2],[21.1,.4,.3],[26.2,.3,.6],[30.7,.4,.2],[34,.3,.7],[36.9,.6,.1]])(t);p.face.worry=T(.3,[[17.9,.5,1],[26.2,.4,.3],[32.2,.4,.5],[36.9,.6,.9]])(t);p.face.smile=T(0,[[17.9,.4,-.5],[26.2,.4,.1],[36.9,.6,-.35]])(t);return p;}
function jayP(t){const p=P('jayden',t),n=shot(t);p.head+=T(0,[[7.5,.4,-3],[9.7,.12,-6],[10.6,.4,2],[22.1,.35,-2],[24.3,.4,2]])(t);
  const off=T(0,[[11.42,.28,1],[12.0,.5,.0]])(t),ask=T(0,[[22.15,.35,1],[24.3,.6,0]])(t);if(off>.02){p.armF={u:40-86*off,f:94-190*off,h:98-200*off};p.armN={u:4-34*off,f:-6-118*off,h:-4-112*off};p.chest-=6*off;p.head+=4*off*sin(t*16);}else if(ask>.02)p.armF={u:40-24*ask,f:94-66*ask,h:98-74*ask};
  p.face.gaze=look([[0,.95,-.1],[9.7,.9,.2],[10.6,.95,-.1],[13.7,.95,.0],[22,.95,-.12]])(t);p.face.brow=T(.2,[[9.68,.12,1],[11.0,.4,.3],[11.4,.2,.9],[12.2,.4,.3],[22.1,.3,.8]])(t);p.face.worry=T(.1,[[11.4,.2,.8],[14,.4,.9],[22.1,.4,.4],[24.4,.4,.8]])(t);p.face.smile=T(.2,[[13.7,.4,-.2],[22.1,.3,.2],[24.5,.4,-.2]])(t);return p;}
// ---------------------------------------------------------------- the policeman at the wall, and Lizzie
const CX=3040,CY=1486,LX=2786,LY=1604;const ARM=require('./people/tubearm');
// his far arm as one smooth sleeve when it is folded over his stomach (a drawn arm bent that far breaks at the elbow)
{const arms=cop.arms;cop.arms=function(k,f){if(k==='F'&&this.belly){if(!f)ARM(this,this.belly);return;}if(k==='N'&&this.bellyN){if(!f)ARM(this,this.bellyN);return;}return arms.call(this,k,f);};}
function copC(c,t){const p=P('cop',t);p.sweat=t;p.face.smile=T(.1,[[13.7,.4,.45],[15.4,.6,.1],[16.5,.5,.5]])(t);const g=go('cop',p,t,{t0:9.75,from:610,dt:.39,step:285,lean:6}),l=T(0,[[11.75,.6,1,.9],[16.32,.4,.35,.9]])(t),off_=T(0,[[16.32,.4,1,.85]])(t);p.chest+=7*off_;p.hip+=2*off_;p.x+=-14*off_;p.head+=-7*off_;p.sh+=5*off_;p.hip+=-2*l;p.chest+=-9*l+1.5*sin(t*1.9)*l;p.x+=(l>0?14*l:0);p.head+=12*l+T(0,[[13.7,.4,-9],[15.0,.6,3],[16.2,.4,0]])(t);p.y+=10*l;
  if(l>.02){const e=sin(t*1.9)*4;cop.pose(p);const w0=cop.arm.F.W.slice();p.armF={w:[mix(w0[0],872,l),mix(w0[1],1030+e,l)],h:mix(0,58,l),bend:1,over:1};}
  if(shot(t)===3){const b=sin(t*1.9);cop.pose(p);const S1=cop.body(872,704);cop.belly={...ARM.COP,s:S1,to:cop.body(772,1000+4*b),el:[S1[0]+118,S1[1]+300+3*b],n:'nback',ang:184,hold:46,k:.36};}
  p.face.lid=Math.max(p.face.lid,T(.2,[[12.0,.5,.75],[13.65,.3,.25],[14.9,.5,.7],[15.95,.35,.3]])(t));p.face.gaze=look([[9.7,.9,.1],[13.65,.95,-.1],[14.8,.5,.8],[15.95,-.7,.95]])(t);p.face.worry=.9;p.face.brow=T(0,[[13.7,.3,.4]])(t);
  const hd=T(0,[[15.75,.5,1]])(t);p.armN={u:mix(p.armN.u,12,hd),f:mix(p.armN.f,4,hd),h:mix(p.armN.f,6,hd)};PE(c,'cop',p,AT('cop',CX,CY));cop.belly=null;cop.pose(p);const h=cop.arm.N.hand(446,1262);return S.spot('cop',AT('cop',CX,CY))(h);}
function lizC(c,t,hand){if(t<13.2)return;const p=P('liz',t);const g=go('liz',p,t,{t0:13.3,from:760,dt:.235,step:235,lean:3});p.face.worry=.7;p.face.smile=-.05;p.head+=-7*sm(t,15.2,15.9);{const st=cl((t-16.24)/.26),e=st*st*(3-2*st),pl=T(0,[[16.30,.4,1,.8]])(t);p.legs.N={...p.legs.N,x:p.legs.N.x-104*e,y:p.legs.N.y-26*sin(Math.PI*st),a:st<1?-9*sin(Math.PI*st):0};p.x-=52*pl;p.y=(p.y||0)+14*pl;p.chest-=8*pl;p.hip-=4*pl;p.head+=6*pl;p.braid=(p.braid||0)-6*pl;}/* Come on, Dad: a step back, and she pulls */p.face.gaze=look([[13.4,.95,-.3],[15.6,.8,-.95]])(t);const r=T(0,[[15.72,.42,1,.95]])(t);if(t>15.4){const at=AT('liz',LX,LY);const w=S.inv('liz',at,hand[0],hand[1]);liz.pose(p);const s0=liz.body(806,708),F0=liz.body(905,1150),to=[mix(F0[0],w[0]-6,r)+36*sin(Math.PI*r),mix(F0[1],w[1]+4,r)],q={...ARM.LIZ,s:s0,to,n:r>.85?'fist':'relax',el:[mix((s0[0]+F0[0])/2+14,mix(s0[0],to[0],.52)+10,r),mix((s0[1]+F0[1])/2+16,mix(s0[1],to[1],.5)+74,r)]};p.armF={over:1};const sk=liz.arms;liz.arms=function(k,f){if(k==='F'){if(!f)ARM(liz,q);return;}return sk.call(this,k,f);};PE(c,'liz',p,AT('liz',LX,LY));liz.arms=sk;}else PE(c,'liz',p,AT('liz',LX,LY));
  // his big hand closes round hers: it is drawn again, over her fingers
  if(r>.55){cop.set(c,S.spot('cop',AT('cop',CX,CY)),AT('cop',CX,CY).s);const A=cop.arm.N;cop.within([[360,1214],[540,1200],[560,1360],[360,1360]],A.hand,()=>cop.part('armN',A.fn));}}
// ---------------------------------------------------------------- she walks him home
const sc=(a,b)=>y=>mix(a,b,cl((1560-y)/(1560-1236)));
// they set off from where he was leaning, right of the pump, and cross in front of the pump, Snow and Whitehead to number forty
// hand in hand from the wall, across the front of the pump and the trough. His knees go (18.42). She backs in under his arm, his weight comes down on her (18.9), she braces, and they take the next step as one
const CF={F:[[10,3040,1486],[16.88,2945,1532],[17.46,2640,1592],[18.05,2279,1592],[19.56,2151,1592],[20.24,2028,1590]],N:[[10,3040,1486],[17.17,2800,1582],[17.75,2444,1592],[18.42,2227,1592],[19.90,2133,1592]]};
const LF={F:[[10,2786,1604],[16.92,2610,1604],[17.29,2430,1602],[17.66,2229,1600],[18.03,2060,1600],[18.84,2090,1602],[19.38,1990,1600],[20.02,1883,1590]],N:[[10,2756,1604],[16.74,2690,1604],[17.10,2520,1603],[17.47,2340,1601],[17.85,2139,1600],[18.27,2024,1600],[18.62,2152,1602],[19.70,2008,1600]]};
// their weight never jumps: the hips stay as low as the lower foot needs until it has left the step, then rise smoothly
const hips=(n,F,o)=>{const memo={},raw=t=>{const k=Math.round(t*96);if(memo[k]===undefined){const q={chest:0},a=L.path(n,q,k/96,{...F,...o}).at;memo[k]=a.y+(L.get(n).J.hip[1]-S.SOLE[n]+q.y)*a.s;}return memo[k];};return(p,at,t)=>{let v=0,w=0;const up=0;for(let i=-3;i<=3;i++){let m=-1e9;let f=-1e9;for(let j=-3;j<=3;j++){const r=raw(t+(i+j)/32);m=Math.max(m,r);if(Math.abs(j)<2)f=Math.max(f,r);}m=mix(f+1,m,up);const g=1+cos(i*Math.PI/4);v+=m*g;w+=g;}p.y=(v/w-at.y)/at.s-L.get(n).J.hip[1]+S.SOLE[n];};};
// a trouser leg bent double never shows through itself
{const part=cop.part;cop.part=function(n,W){const l=/^leg[NF]$/.test(n)&&this.leg&&this.leg[n[3]];if(!l||Math.abs(l.a1-l.a2)<48)return part.call(this,n,W);const d=this.D.parts[n],c=this.c;c.fillStyle=this.tint(S.INK);this.trace(d.sil,W);c.fill('nonzero');const kn=this.J.legs[n[3]].knee,far=r=>{let x=0,y=0;for(const v of r){x+=v[0]/r.length;y+=v[1]/r.length;}return Math.hypot(x-kn[0],y-kn[1])>95;};d.cols.forEach(([k,q],i)=>{c.fillStyle=this.tint(k);this.trace(i?q.filter(far):q,W);c.fill('nonzero');});};}
const HC=hips('cop',CF,{dir:-1,s:sc(.37,.335),lift:13}),HL=hips('liz',LF,{dir:-1,s:sc(.285,.258),lift:13,air:.26});
const AW=S.spot,fall=T(0,[[18.34,.26,1,.72],[18.84,.34,.62,.8],[19.24,.3,.42],[19.50,.24,.85,.8],[19.76,.3,.45]]),duck=T(0,[[18.40,.22,1,.9],[18.72,.24,0,.9]]),load=T(0,[[18.86,.2,1,.62],[19.2,.3,.62],[19.54,.2,.95,.7],[19.8,.3,.6]]),over=t=>sm(t,18.46,18.88);
function home(t){const p=P('cop',t),q=P('liz',t);p.sweat=t;const a=L.path('cop',p,t,{...CF,dir:-1,s:sc(.37,.335),lean:17,lift:13}),b=L.path('liz',q,t,{...LF,dir:-1,s:sc(.285,.258),lean:mix(6,2,sm(t,17.9,18.2)),lift:13,air:.26});HC(p,a.at,t);HL(q,b.at,t);const f=fall(t),d=duck(t),w=load(t),r=over(t),u=sm(t,19.0,19.3);
  // he: rocks back as the knees go, then all of him comes forward and down on to her
  p.y+=9+92*f;p.x=T(0,[[18.26,.24,-34,.8],[18.60,.34,38,.8],[19.3,.4,24]])(t);p.hip+=T(6,[[18.26,.24,-5],[18.60,.34,9]])(t);p.chest+=T(0,[[18.26,.24,-17,.8],[18.58,.34,7,.75],[19.3,.4,3],[19.54,.24,8],[19.8,.3,3]])(t);p.head+=2*sin((t-16.88)*Math.PI/.29)*(1-sm(t,17.9,18.2))+T(6,[[18.28,.24,-9,.7],[18.60,.32,18,.7],[19.35,.5,11]])(t)+1.2*sin(t*4);p.sh=T(0,[[18.8,.3,10]])(t);p.coat+=T(0,[[18.3,.2,.7],[18.7,.3,-.5],[19.2,.4,0]])(t);
  p.face.lid=T(.55,[[18.28,.14,.12],[18.62,.2,.9],[19.3,.4,.55]])(t);p.face.brow=T(0,[[18.28,.14,.9],[18.7,.3,-.1]])(t);p.face.worry=.95;p.face.smile=-.4;p.face.open=T(0,[[18.30,.12,.38],[18.72,.3,.10],[19.2,.3,0]])(t);p.face.gaze=[.7,.6];
  p.fling=T(0,[[18.26,.24,1,.75],[18.74,.42,0,.9]])(t);
  // she: feels the pull, looks up, backs in and ducks, comes up under his arm, dips as the weight lands, then pushes
  q.y+=64*d+46*w;q.x+=T(0,[[18.30,.2,-12],[18.66,.3,-4],[19.0,.3,0]])(t);q.hip+=T(0,[[18.30,.2,-5],[18.88,.24,-9],[19.26,.24,5],[19.5,.24,-5],[19.74,.3,2]])(t);q.chest+=T(0,[[18.30,.2,-7],[18.44,.2,9],[18.74,.24,-10],[19.26,.24,8],[19.52,.24,-5],[19.76,.3,5]])(t);q.head+=T(-3,[[18.28,.2,-10],[18.44,.18,12],[18.76,.22,-6],[18.92,.2,4],[19.28,.3,-4]])(t);q.sh=T(0,[[18.8,.2,14],[18.92,.2,-8]])(t);
  q.face.worry=T(.7,[[18.28,.16,1.2],[19.24,.3,.7]])(t);q.face.brow=T(.1,[[18.28,.14,.9],[18.9,.2,-.5],[19.3,.3,.2]])(t);q.face.lid=t>18.2&&t<19.7?T(.02,[[18.90,.12,.6],[19.12,.2,.05]])(t):q.face.lid;q.face.gaze=look([[16.5,-.6,-.7],[17.02,.9,.0],[17.72,-.6,-.7],[18.74,-.75,-.75],[19.22,.95,.0]])(t);q.face.smile=T(-.1,[[18.3,.2,-.35]])(t);q.skirt=(q.skirt||0)+T(0,[[18.5,.2,.6],[18.8,.3,-.4],[19.1,.3,0]])(t);
  // his hand: in hers, then behind her head and round over her far shoulder
  p.armF={u:-10,f:-13,h:-8,over:1};cop.pose(p);liz.pose(q);const Q=AW('liz',b.at),sL=Q(liz.body(520,706)),sC=AW('cop',a.at)(cop.arm.F.S);let h=[mix(sC[0],sL[0],.46),sL[1]+44];const far=Q(liz.body(796,628)),top=[Q(liz.body(690,430))[0],Q(liz.body(690,430))[1]];
  // v: his wrist. dir: which way his hand points in his own drawing, 0 = as drawn, straight down
  const v=[mix(mix(h[0],top[0]+20,sm(r,0,.6)),far[0],sm(r,.45,1)),mix(mix(h[1]-26,top[1],sm(r,0,.5)),far[1],sm(r,.55,1))],to=S.inv('cop',a.at,v[0],v[1]);p.armF={w:to,h:0,over:1,bend:1};cop.pose(p);p.armF.h=mix(cop.arm.F.f*.7,-26,sm(r,.5,1));cop.pose(p);
  return{p,q,a:a.at,b:b.at,r,u,hand:AW('cop',a.at)(cop.arm.F.hand(950,1246))};}
// the order things lie in: her near arm goes behind his back, he is behind her, his hand comes over her shoulder in front, and her other hand takes hold of it
function drawPair(c,t){const {p,q,a,b,r,hand}=home(t),I=(x,y)=>S.inv('liz',b,x,y);const shade=o=>{const w=o.s*170;c.fillStyle=L.shade;c.beginPath();c.ellipse(o.x+14,o.y+2,w*1.15,w*.17,0,0,7);c.fill();c.beginPath();c.ellipse(o.x+w,o.y-6,w*1.2,w*.11,-.05,0,7);c.fill();};
  liz.pose(q);cop.pose(p);{const g=p.fling,S1=cop.body(476,712),b=cop.body(640,1000+5*sin(t*1.9)),o=[S1[0]-300,S1[1]+190];cop.bellyN={...ARM.COP,s:S1,to:[mix(b[0],o[0],g),mix(b[1],o[1],g)-40*sin(Math.PI*cl(g))],el:[mix(S1[0]-120,S1[0]-170,g),mix(S1[1]+300,S1[1]+30,g)],n:g>.45?'relax':'nback',ang:g>.45?undefined:-4,flip:g>.45,hold:46,k:g>.45?.43:.36};}const M2=(u,v,k)=>[mix(u[0],v[0],k),mix(u[1],v[1],k)],sN=liz.body(524,714),sF=liz.body(812,708),HL_=I(...hand),cp=(x,y)=>I(...AW('cop',a)(cop.body(x,y)));
  // near arm: lets go of his hand behind her head, catches him by the front of his coat, then slides round his side to his back
  const c1=sm(t,18.62,18.84),c2=sm(t,19.20,19.32),c3=sm(t,19.30,19.42),belly=cp(800,1010),side=cp(892,1010),bk=cp(640,1010),to=M2(M2(M2(HL_,belly,c1),side,c2),bk,c3),behind=c3>.02,nr={...ARM.LIZ,s:sN,to,n:c1>.6?'nback':'fist',flip:c1>.6,k:c1>.6?.4:.5,el:[mix(sN[0],to[0],.5),mix(sN[1],to[1],.5)+mix(Math.max(60,190-.55*Math.hypot(to[0]-sN[0],to[1]-sN[1])),96,c1)*(1-.5*c3)]};
  // far arm: swings, then comes up and holds on to his hand
  const grab=sm(t,18.90,19.10),F0=liz.body(905,1150),sw=T(0,[[16.6,.3,1],[18.2,.3,0]])(t)*34*sin((t-16.74)*Math.PI/.185),G=(()=>{const z=I(...AW('cop',a)(cop.arm.F.hand(962,1290)));return[z[0]-4,z[1]];})(),fr={...ARM.LIZ,s:sF,to:[mix(F0[0]+sw,G[0],grab)+70*sin(Math.PI*grab),mix(F0[1],G[1],grab)],n:grab>.8?'fist':'relax',el:[mix((sF[0]+F0[0])/2+14,sF[0]+176,grab),mix((sF[1]+F0[1])/2+16,sF[1]+290,grab)],ang:grab>0?mix(80,-112,grab):undefined};
  if(behind){liz.set(c,AW('liz',b),b.s);ARM(liz,nr);}shade(b);PE(c,'cop',p,a);cop.bellyN=null;
  // his arm comes out from behind her neck and lies over her far shoulder; her plait and head are in front of it
  const sk=liz.arms,pt=liz.part;liz.arms=function(k,f){if(f)return;if(k==='F'){ARM(liz,fr);}else if(!behind)ARM(liz,nr);};
  liz.part=function(n,W){if(n==='braidF'&&r>.55){const T_=this.T,z=this.s;c.save();this.trace([[[752,300],[1400,300],[1400,1500],[752,1500]]],this.body);c.clip();cop.set(c,AW('cop',a),a.s);cop.part('armF',cop.arm.F.fn);c.restore();this.set(c,T_,z);}return pt.call(this,n,W);};
  q.armF={over:1};q.armN=r>.12&&c1<.45?{}:{late:1};S.put(c,liz,'liz',q,b);liz.arms=sk;liz.part=pt;
  if(r<.3){cop.set(c,AW('cop',a),a.s);const A=cop.arm.F;cop.within([[850,1200],[1040,1190],[1060,1380],[840,1380]],A.hand,()=>cop.part('armF',A.fn));}
  if(grab>.6){liz.set(c,AW('liz',b),b.s);ARM(liz,fr,true);}}
// up the steps they go away from us (people/lizback.js, people/copback.js). They have turned round, so she is on the other side of the picture now, but it is the same hold: his right arm across her back with the hand on her right shoulder, her left arm round him, his left hand on his stomach
const UPC=19.62,ITC=20.88,climb=require('./people/climb'),HA=require('./handacts');Object.assign(L.CAST,{lizback:{sole:1588,mid:625,s:.311,f:0,n:0,ny:6,step:230},copback:{sole:1762,mid:590,s:.405,f:0,n:0,ny:-20,step:280}});const lizb=L.get('lizback'),copb=L.get('copback');
// only the end of it is seen: his front foot comes down inside the door (20.98), he hangs on her while his weight goes over it, and the other foot is dragged in over the sill after it (21.24)
const LU={start:{x:2206,y:1306},steps:[['F',20.10,20.34,2222,1246],['N',20.52,20.76,2222,1246],['F',21.02,21.22,2240,1243]],rise:.34};
const CU={start:{x:2098,y:1306},steps:[['F',20.66,20.98,2110,1246],['N',21.01,21.24,2126,1246],['F',21.36,21.56,2128,1242]],rise:.36,lift:5};
// how heavily he hangs on her: a drop each time his weight goes on to the next leg. It never lets go altogether
const sagU=T(.8,[[20.95,.18,1.15,.8],[21.14,.2,.6]]),haulU=T(0,[[20.98,.24,.55,.9],[21.24,.26,.1]]);
function upHome(t){const p=P('copback',t),q=P('lizback',t),z=climb(t,CU),y=climb(t,LU),g=sagU(t),v=haulU(t),a=AT('copback',z.x,z.y,1,sc(.405,.367)(z.y)),b=AT('lizback',y.x,y.y,1,sc(.311,.283)(y.y));climb.legs(p,z,a,copb.J);climb.legs(q,y,b,lizb.J);
  // the foot that is dragged hangs from the toe
  if(z.N.air)p.legs.N.a=24;
  // bent over his bad stomach all the way: knees never straight, back round, head hanging towards her
  p.y+=44+44*g;p.x=22+18*g-6*v;p.hip=7+5*g;p.chest=20+8*g-3*v;p.head=20+9*g-5*v;p.hy=26+10*g;p.sh=-14-6*g+4*v;p.coat=-.3*g+.35*v;
  q.y+=16+22*g;q.x=-12*g+16*v;q.hip=-6*g+5*v;q.chest=-6*g+11*v;q.head=-2-8*g+9*v;q.sh=-7*g+7*v;q.skirt=-.35*g+.45*v;q.braid=-4*g+6*v;
  q.armN={u:0,f:0,skip:1};q.armF={u:-14*v+5*g,f:-34*v+4*g};lizb.pose(q);
  // her other hand gets hold of the door frame and she pulls on it; the hand stays where it is while she goes past
  const gr=sm(t,19.84,20.02)*(1-sm(t,21.10,21.30));if(gr>0){const J_=S.inv('lizback',b,2314,1108),W0=lizb.arm.F.W.slice(),F0=lizb.arm.F.f;q.armF={w:[mix(W0[0],J_[0],gr),mix(W0[1],J_[1],gr)],h:mix(F0,-46,gr),bend:1};lizb.pose(q);}
  const S1=S.spot('lizback',b)(lizb.body(770,662)),w=S.inv('copback',a,S1[0]-44,S1[1]-20);p.armF={w,h:24,bend:1,skip:1};
  // his left hand is in front of him, on his stomach: from behind only the elbow shows
  p.coat+=1.1*sm(t,21.04,21.24);p.armN={u:16+3*g-14*sm(t,21.04,21.24),f:-62,h:-70};
  // her left arm is round his back. It lets go of him, goes to the edge of the open door and has hold of it (21.12) before the door moves (21.27)
  const e=REACH(t);q.chest-=2*e;q.sh+=3*e;q.head-=3*e;lizb.pose(q);copb.pose(p);const B=S.spot('copback',a)(copb.body(492,925)),k=S.inv('lizback',b,...B),d=S.inv('lizback',b,EDGE(t)+HO,DY),s0=lizb.body(506,684),wr=[mix(k[0]+30,d[0],e),mix(k[1],d[1],e)-34*sin(Math.PI*e)];
  const hug={...ARM.LIZ,s:s0,to:[wr[0]-46,wr[1]],hold:46,el:[mix((s0[0]+wr[0])/2,Math.max((s0[0]+wr[0])/2,wr[0]+110),e),mix(Math.max(s0[1],wr[1])+54,wr[1]+34,e)],n:e>.55?'hold':'relax',flip:e>.55,ang:180,k:HK/b.s};q.armN={u:0,f:0,skip:1};lizb.pose(q);return{p,q,a,b,hug};}
const DY=1050,HO=15,HK=.165,REACH=t=>sm(t,20.93,21.12);
const EDGE=t=>{const o=DOOR(t),d=LS.DOORS[1],an=o*74*S.R;return d.x+(d.x1-d.x)*cos(an)*mix(1,1/(1+sin(an)/sin(74*S.R)*.194),.3);};
function drawUp(c,t){const {p,q,a,b,hug}=upHome(t);PE(c,'lizback',q,b);PE(c,'copback',p,a);lizb.set(c,S.spot('lizback',b),b.s);lizb.pose(q);ARM(lizb,hug);copb.set(c,S.spot('copback',a),a.s);copb.pose(p);copb.arms('F');}
// the door lands on its sound. Her hand has hold of the edge and draws it shut behind them
const SLAM=21.71,DOOR=t=>1-Math.pow(cl((t-21.27)/(SLAM-21.27)),1.6);
function doorHand(c,t){const k=1-sm(t,SLAM-.13,SLAM-.04);if(t<21.27||k<=0)return;const x=EDGE(t);c.save();c.beginPath();c.rect(x-60,DY-80,63,160);c.clip();lizb.set(c,v=>v,1);HA.hand(lizb,'hold',[x+HO+24*(1-k),DY],180,HK,['#fbcaa9','#d99981','#9a5f42','#fde0c8'],{fat:1.6,flip:true});c.restore();}
// ---------------------------------------------------------------- pictures
const V_=[[2461,1110,.88],[2116,1150,1.62],[2984,1134,1.7],[2844,1186,1.36],[2400,1176,1.2],[2874,1162,1.42],[2650,1112,2.08]];
const VUP=[2044,1004,1.8],VTW=[2612,1060,2.86];
function frame(c,t){const n=shot(t),up_=n===4&&t>=ITC,tw_=n===4&&t>=UPC&&!up_;cam(c,...(up_?VUP:tw_?VTW:V_[n]));
  ST.back(c,t,{d2:n===3?1:n===4?DOOR(t):0,in2:c=>{if(up_&&t>=21.27){drawUp(c,t);c.fillStyle=`rgba(20,14,16,${.34*sm(t,21.27,21.6)})`;c.fillRect(1900,500,500,800);}}});
  const pump=()=>ST.pump(c,t,{handle:t<CL});
  if(n===0){crowd(c,t);PE(c,'white',whiteP(t),AT('white',WX,PV-14));PE(c,'snow',snowP(t),AT('snow',SX,PV-4,-1));copA(c,t);pump();PE(c,'jayden',jayP(t),AT('jayden',3440,PV,-1));desAll(c,t);}
  else if(n===1){crowd(c,t);PE(c,'white',whiteP(t),AT('white',WX,PV-14));PE(c,'snow',snowP(t),AT('snow',SX,PV-4,-1));copA(c,t);pump();}
  else if(n===2||n===3){if(n===3)PE(c,'white',whiteP(t),AT('white',WX,PV+2));const h=t>9.6?copC(c,t):null;PE(c,'snow',snowP(t),AT('snow',SX,PV-4,n===3?1:-1));pump();PE(c,'jayden',jayP(t),AT('jayden',3470+28*T(0,[[11.4,.25,1,.95]])(t),PV-6,-1));if(h)lizC(c,t,h);desAll(c,t);if(t>=LETGO+.09){const q=spanAt(t);spanner(c,q.x,q.y,q.a,.98);}}
  else if(n===4){PE(c,'white',aside(whiteSees(whiteP(t),t),t,16.72,.30,(WX2-WX)/.39),AT('white',WX2,PV+2,-1));PE(c,'snow',aside(snowSees(snowP(t),t),t,16.98,.26,(SX2-SX)/.365),AT('snow',SX2,PV-4,-1));pump();
    // the falter happens clear of the two men, in front of their own step, so nobody's face is behind his hat
    if(tw_)return void(ST.air(c,t,{}),c.setTransform(1,0,0,1,0,0));if(!up_)drawPair(c,t);if(up_){if(t<21.27)drawUp(c,t);doorHand(c,t);return void(ST.air(c,t,{}),c.setTransform(1,0,0,1,0,0));}}
  else{PE(c,'white',whiteP(t),AT('white',WX2,PV+2));PE(c,'snow',snowP(t),AT('snow',SX2,PV-4,-1));pump();if(n===5){PE(c,'jayden',jayP(t),AT('jayden',3066,PV+4,-1));desAll(c,t);}}
  ST.air(c,t,{});c.setTransform(1,0,0,1,0,0);}
module.exports={END,frame,C:[...C,UPC,ITC].sort((a,b)=>a-b)};if(require.main===module)S.run(module.exports);
