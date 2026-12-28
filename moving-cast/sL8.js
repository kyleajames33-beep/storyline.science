// Episode 2, scene 8. The handle. Approved sound: preL8.wav
const S=require('./stage'),{cam,cl,mix,sm,rot,sin,cos,trk}=S;const V=S.talk('L8'),END=38.7;V.END=END;
const LS=require('./lstreet'),ST=LS.make('day'),L=require('./lcast')(V,ST),{p:P,at:AT,person:PE,go}=L;
const snow=L.get('snow'),white=L.get('white'),jay=L.get('jayden'),des=L.get('desl'),cop=L.get('cop'),liz=L.get('liz'),woman=L.get('woman'),oldman=L.get('oldman'),widow=L.get('widow');const PUMP=new S.Fig('lpump');PUMP.tint=S.tinter([1.1,1.06,1.02]);
//        A crowd  B woman  C Des   D mate?  E home  F over?  G prove
const C=[0,3.32,7.42,12.12,17.88,22.1,30.62],shot=t=>{let i=0;while(i+1<C.length&&t>=C[i+1])i++;return i;};const PV=1548,CL=9.65;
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
const WX=2362,SX=2606;
function snowP(t){const p=P('snow',t),n=shot(t);const tk=T(0,[[3.35,.4,1],[5.2,.5,0],[24.4,.4,.7],[26.0,.5,0],[30.65,.4,1],[33.8,.6,0]])(t);p.chest+=2*tk;if(tk>.02)p.armN={u:p.armN.u-5*tk,f:p.armN.f-34*tk};p.head+=T(0,[[3.35,.4,-2],[7.5,.5,2],[12.2,.5,1],[22.1,.4,1],[24.4,.35,-2],[26.3,.5,2],[30.65,.4,4],[32.0,.4,-3],[34.0,.5,1],[36.4,.3,4],[36.9,.4,-2]])(t);
  p.face.gaze=look([[0,.95,.02],[7.5,-.9,.0],[9.7,-1,.1],[12.12,.95,0],[17.9,.95,.2],[22.1,-.95,0],[26.2,.95,.02]])(t);p.face.brow=T(.15,[[3.35,.3,.5],[5.3,.3,.8],[9.7,.15,1],[10.6,.5,.3],[24.4,.3,.3],[30.65,.4,.5],[36.4,.25,.9]])(t);p.face.worry=T(.2,[[13.8,.5,.8],[24.4,.5,.4],[30.6,.4,.5],[36.4,.3,0]])(t);p.face.smile=T(0,[[36.4,.35,.75]])(t);return p;}
function whiteP(t){const p=P('white',t),n=shot(t);p.head+=T(0,[[3.4,.5,2],[17.9,.5,4],[21.1,.5,9],[22.1,.1,2],[26.2,.4,-4],[28.2,.4,3],[30.4,.5,0],[34.0,.35,-4],[35.6,.5,3],[36.95,.6,1]])(t);p.chest+=T(0,[[26.2,.4,3],[30.5,.5,0],[34.0,.4,3],[36.9,.6,-1]])(t);
  const a=T(0,[[26.25,.4,1],[27.6,.4,.35],[28.7,.4,.95],[30.4,.6,0],[34.0,.4,.9],[36.2,.6,0]])(t);p.armF={v:a>.45?'low':'armF',u:0,f:0};if(a<=.45)p.armF={u:-10*a,f:-20*a,h:-14*a};else p.armF={u:6*(1-a),f:26-30*a,h:24-30*a};if(a>.45)delete p.armF.v;p.armN={u:p.armN.u-6*a,f:p.armN.f-46*a,h:-40*a};
  p.face.gaze=n===4?look([[17.9,.95,.05],[19.6,.95,-.1],[21.15,.9,.05]])(t):look([[0,.95,-.1],[9.7,.95,.1],[22.1,.95,-.12],[28.9,.6,.6],[29.8,.95,-.12],[36.88,1,.18]])(t);p.face.brow=T(.2,[[9.7,.2,1],[11,.5,.2],[21.1,.4,.3],[26.2,.3,.6],[30.7,.4,.2],[34,.3,.7],[36.9,.6,.1]])(t);p.face.worry=T(.3,[[17.9,.5,1],[26.2,.4,.3],[32.2,.4,.5],[36.9,.6,.9]])(t);p.face.smile=T(0,[[17.9,.4,-.5],[26.2,.4,.1],[36.9,.6,-.35]])(t);return p;}
function jayP(t){const p=P('jayden',t),n=shot(t);p.head+=T(0,[[7.5,.4,-3],[9.7,.12,-6],[10.6,.4,2],[22.1,.35,-2],[24.3,.4,2]])(t);
  const off=T(0,[[11.42,.28,1],[12.0,.5,.0]])(t),ask=T(0,[[22.15,.35,1],[24.3,.6,0]])(t);if(off>.02){p.armF={u:40-86*off,f:94-190*off,h:98-200*off};p.armN={u:4-34*off,f:-6-118*off,h:-4-112*off};p.chest-=6*off;p.head+=4*off*sin(t*16);}else if(ask>.02)p.armF={u:40-24*ask,f:94-66*ask,h:98-74*ask};
  p.face.gaze=look([[0,.95,-.1],[9.7,.9,.2],[10.6,.95,-.1],[13.7,.95,.0],[22,.95,-.12]])(t);p.face.brow=T(.2,[[9.68,.12,1],[11.0,.4,.3],[11.4,.2,.9],[12.2,.4,.3],[22.1,.3,.8]])(t);p.face.worry=T(.1,[[11.4,.2,.8],[14,.4,.9],[22.1,.4,.4],[24.4,.4,.8]])(t);p.face.smile=T(.2,[[13.7,.4,-.2],[22.1,.3,.2],[24.5,.4,-.2]])(t);return p;}
// ---------------------------------------------------------------- the policeman at the wall, and Lizzie
const CX=3040,CY=1486,LX=2832,LY=1604;
function copC(c,t){const p=P('cop',t);p.sweat=t;p.face.smile=T(.1,[[13.7,.4,.45],[15.4,.6,.1],[16.5,.5,.5]])(t);const g=go('cop',p,t,{t0:9.75,from:610,dt:.39,step:285,lean:6}),l=T(0,[[11.75,.6,1,.9]])(t);p.hip+=-2*l;p.chest+=-9*l+1.5*sin(t*1.9)*l;p.x+=(l>0?14*l:0);p.head+=12*l+T(0,[[13.7,.4,-9],[15.0,.6,3],[16.2,.4,0]])(t);p.y+=10*l;
  if(l>.02){const e=sin(t*1.9)*4;cop.pose(p);const w0=cop.arm.F.W.slice();p.armF={w:[mix(w0[0],872,l),mix(w0[1],1030+e,l)],h:mix(0,58,l),bend:1,over:1};}
  p.face.lid=Math.max(p.face.lid,T(.2,[[12.0,.5,.75],[13.65,.3,.25],[14.9,.5,.7],[15.95,.35,.3]])(t));p.face.gaze=look([[9.7,.9,.1],[13.65,.95,-.1],[14.8,.5,.8],[15.95,-.7,.95],[17.2,-.5,.95]])(t);p.face.worry=.9;p.face.brow=T(0,[[13.7,.3,.4]])(t);
  const hd=T(0,[[15.75,.5,1]])(t);p.armN={u:mix(p.armN.u,12,hd),f:mix(p.armN.f,4,hd),h:mix(p.armN.f,6,hd)};PE(c,'cop',p,AT('cop',CX,CY));cop.pose(p);const h=cop.arm.N.hand(446,1262);return S.spot('cop',AT('cop',CX,CY))(h);}
function lizC(c,t,hand){if(t<13.2)return;const p=P('liz',t);const g=go('liz',p,t,{t0:13.3,from:760,dt:.235,step:235,lean:3});p.face.worry=.7;p.face.smile=-.05;p.head+=-7*sm(t,15.2,15.9);p.face.gaze=look([[13.4,.95,-.3],[15.6,.8,-.95]])(t);const r=T(0,[[15.72,.42,1,.95]])(t);if(r>.01){const at=AT('liz',LX,LY);const w=S.inv('liz',at,hand[0],hand[1]);liz.pose(p);const w0=liz.arm.F.W.slice(),h=-96;const o=rot([898-896,1118-1044],[0,0],h);p.armF={w:[mix(w0[0],w[0]-o[0],r),mix(w0[1],w[1]-o[1],r)],h:mix(0,h,r),bend:-1,over:1};}PE(c,'liz',p,AT('liz',LX,LY));}
// ---------------------------------------------------------------- she walks him home
const sc=(a,b)=>y=>mix(a,b,cl((1560-y)/(1560-1236)));
// they set off from where he was leaning, right of the pump, and cross in front of the pump, Snow and Whitehead to number forty
const CF={F:[[17.70,3020,1540],[18.24,2830,1588],[18.96,2560,1592],[19.70,2305,1588],[20.40,2146,1440],[21.0,2146,1248]],N:[[17.9,2930,1575],[18.60,2695,1592],[19.33,2430,1592],[20.06,2196,1556],[20.72,2146,1330],[21.2,2152,1240]]};
const LF={F:[[17.65,2770,1592],[18.1,2600,1592],[18.8,2355,1592],[19.48,2116,1560],[20.1,2046,1330],[20.7,2030,1240]],N:[[17.8,2690,1592],[18.45,2480,1592],[19.14,2232,1592],[19.8,2066,1450],[20.42,2032,1262],[20.95,2036,1240]]};
// their weight never jumps: the hips stay as low as the lower foot needs until it has left the step, then rise smoothly
const hips=(n,F,o)=>{const memo={},raw=t=>{const k=Math.round(t*96);if(memo[k]===undefined){const q={chest:0},a=L.path(n,q,k/96,{...F,...o}).at;memo[k]=a.y+(L.get(n).J.hip[1]-S.SOLE[n]+q.y)*a.s;}return memo[k];};return(p,at,t)=>{let v=0,w=0;const up=sm(t,19.2,19.5);for(let i=-3;i<=3;i++){let m=-1e9;let f=-1e9;for(let j=-3;j<=3;j++){const r=raw(t+(i+j)/32);m=Math.max(m,r);if(Math.abs(j)<2)f=Math.max(f,r);}m=mix(f+1,m,up);const g=1+cos(i*Math.PI/4);v+=m*g;w+=g;}p.y=(v/w-at.y)/at.s-L.get(n).J.hip[1]+S.SOLE[n];};};
// a trouser leg bent double never shows through itself
{const part=cop.part;cop.part=function(n,W){const l=/^leg[NF]$/.test(n)&&this.leg&&this.leg[n[3]];if(!l||Math.abs(l.a1-l.a2)<48)return part.call(this,n,W);const d=this.D.parts[n],c=this.c;c.fillStyle=this.tint(S.INK);this.trace(d.sil,W);c.fill('nonzero');const kn=this.J.legs[n[3]].knee,far=r=>{let x=0,y=0;for(const v of r){x+=v[0]/r.length;y+=v[1]/r.length;}return Math.hypot(x-kn[0],y-kn[1])>95;};d.cols.forEach(([k,q],i)=>{c.fillStyle=this.tint(k);this.trace(i?q.filter(far):q,W);c.fill('nonzero');});};}
const HC=hips('cop',CF,{dir:-1,s:sc(.37,.335),lift:13}),HL=hips('liz',LF,{dir:-1,s:sc(.285,.258),lift:13});
function home(t){const p=P('cop',t),q=P('liz',t);p.sweat=t;const a=L.path('cop',p,t,{...CF,dir:-1,s:sc(.37,.335),lean:17,lift:13}),b=L.path('liz',q,t,{...LF,dir:-1,s:sc(.285,.258),lean:2,lift:13});HC(p,a.at,t);HL(q,b.at,t);p.y+=9;p.head+=6+2*sin(t*4);p.hip+=6+2*sin(t*4.1);p.face.lid=.55;p.face.worry=.9;p.face.gaze=[.7,.6];q.face.worry=.7;q.face.gaze=[-.6,-.7];q.head-=3;
  p.armF={u:-10,f:-13,h:-8,over:1};cop.pose(p);let h=S.spot('cop',a.at)(cop.arm.F.hand(950,1262));{liz.pose({...q,armN:{}});const A=liz.arm.N,Q=S.spot('liz',b.at),s0=Q(A.S),ln=(Math.hypot(A.E[0]-A.S[0],A.E[1]-A.S[1])+Math.hypot(A.W[0]-A.E[0],A.W[1]-A.E[1])+72)*b.at.s*.93,d=Math.hypot(h[0]-s0[0],h[1]-s0[1]);if(d>ln){const m=[mix(s0[0],h[0],ln/d),mix(s0[1],h[1],ln/d)],w=S.inv('cop',a.at,m[0],m[1]);cop.pose(p);const W=cop.arm.F.W,H=cop.arm.F.hand(950,1262);p.armF={w:[W[0]+w[0]-H[0],W[1]+w[1]-H[1]],h:-8,over:1,bend:1};cop.pose(p);h=S.spot('cop',a.at)(cop.arm.F.hand(950,1262));}}const w=S.inv('liz',b.at,h[0],h[1]);const o=rot([470-462,1140-1066],[0,0],50);q.armN={w:[w[0]-o[0],w[1]-o[1]],h:50,bend:-1,late:1};return{p,q,a:a.at,b:b.at};}
// up the steps they go away from us (people/lizback.js, people/copback.js): his arm across her shoulders, hers round his back. One boot at a time, she is always a step ahead
const UPC=19.78,climb=require('./people/climb'),HA=require('./handacts');Object.assign(L.CAST,{lizback:{sole:1588,mid:625,s:.311,f:0,n:0,ny:6,step:230},copback:{sole:1762,mid:590,s:.405,f:0,n:0,ny:-20,step:280}});const lizb=L.get('lizback'),copb=L.get('copback');
const LU={start:{x:2070,y:1391},steps:[['F',19.88,20.12,2070,1306],['N',20.28,20.50,2072,1306],['F',20.56,20.80,2094,1246],['N',20.92,21.12,2112,1238]],rise:.36};
const CU={start:{x:2240,y:1496},steps:[['F',19.46,19.74,2238,1391],['N',20.02,20.26,2236,1391],['F',20.32,20.58,2232,1306],['N',20.76,20.98,2228,1306],['F',20.94,21.16,2222,1246],['N',21.18,21.36,2216,1238]],rise:.38};
function upHome(t){const p=P('copback',t),q=P('lizback',t),z=climb(t,CU),y=climb(t,LU),a=AT('copback',z.x,z.y,-1,sc(.405,.367)(z.y)),b=AT('lizback',y.x,y.y,-1,sc(.311,.283)(y.y));climb.legs(p,z,a,copb.J);climb.legs(q,y,b,lizb.J);
  const h=(t-19.6)*Math.PI/.62,k=1-sm(t,21.2,21.5);p.chest=9+2.2*sin(h)*k;p.hip=3+1.4*sin(h)*k;p.head=11+2*sin(h-.6)*k;p.sh=-8;p.coat=-.35*sin(h+.5)*k;q.chest=1-1.6*sin(h)*k;q.hip=-1.2*sin(h)*k;q.head=-2-1.6*sin(h-.5)*k;q.skirt=.3*sin(h+.6)*k;q.braid=4*sin(h-.7)*k;
  q.armN={u:0,f:0,skip:1};q.armF={u:4*sin(h),f:6*sin(h)-4};lizb.pose(q);const S1=S.spot('lizback',b)(lizb.body(770,662)),w=S.inv('copback',a,S1[0]+44,S1[1]-20);p.armF={w,h:24,bend:1,skip:1};
  copb.pose(p);const B=S.spot('copback',a)(copb.body(560,930)),g=S.inv('lizback',b,B[0]-22,B[1]);q.armN={v:'hug',w:g,h:0,bend:1,skip:1};lizb.pose(q);q.armN.h=lizb.arm.N.f+14;return{p,q,a,b};}
function drawUp(c,t){const {p,q,a,b}=upHome(t);PE(c,'lizback',q,b);PE(c,'copback',p,a);lizb.set(c,S.spot('lizback',b),b.s);lizb.pose(q);lizb.arms('N');copb.set(c,S.spot('copback',a),a.s);copb.pose(p);copb.arms('F');}
// the door lands on its sound. Her hand has hold of the edge and draws it shut behind them
const SLAM=21.71,DOOR=t=>1-Math.pow(cl((t-21.27)/(SLAM-21.27)),1.6);
function doorHand(c,t){const o=DOOR(t),k=sm(t,21.27,21.33)*(1-sm(t,SLAM-.13,SLAM-.04));if(k<=0)return;const d=LS.DOORS[1],W_=d.x1-d.x,an=o*74*S.R,x=d.x+W_*cos(an)*mix(1,1/(1+sin(an)/sin(74*S.R)*.194),.3),y=1088;c.save();c.beginPath();c.rect(x-60,y-80,63,160);c.clip();lizb.set(c,v=>v,1);HA.hand(lizb,'hold',[x+17+24*(1-k),y+4],180,.2,['#fbcaa9','#d99981','#9a5f42','#fde0c8'],{fat:1.6,flip:true});c.restore();}
// ---------------------------------------------------------------- pictures
const V_=[[2461,1110,.88],[2116,1150,1.62],[2984,1134,1.7],[2844,1186,1.36],[2470,1096,1.13],[2874,1162,1.42],[2650,1112,2.08]];
const VUP=[2212,1066,1.46];
function frame(c,t){const n=shot(t),up_=n===4&&t>=UPC;cam(c,...(up_?VUP:V_[n]));let H_=null;if(n===4)H_=home(up_?UPC:t);const inside=n===4&&H_.b.y<1262,inC=n===4&&H_.a.y<1262;
  
  ST.back(c,t,{d2:n===4?DOOR(t):0,in2:c=>{if(up_&&t>=21.27){drawUp(c,t);c.fillStyle=`rgba(20,14,16,${.34*sm(t,21.27,21.6)})`;c.fillRect(1900,500,500,800);}}});
  const pump=()=>ST.pump(c,t,{handle:t<CL});
  if(n===0){crowd(c,t);PE(c,'white',whiteP(t),AT('white',WX,PV-14));PE(c,'snow',snowP(t),AT('snow',SX,PV-4,-1));copA(c,t);pump();PE(c,'jayden',jayP(t),AT('jayden',3440,PV,-1));desAll(c,t);}
  else if(n===1){crowd(c,t);PE(c,'white',whiteP(t),AT('white',WX,PV-14));PE(c,'snow',snowP(t),AT('snow',SX,PV-4,-1));copA(c,t);pump();}
  else if(n===2||n===3){if(n===3)PE(c,'white',whiteP(t),AT('white',WX,PV+2));const h=t>9.6?copC(c,t):null;PE(c,'snow',snowP(t),AT('snow',SX,PV-4,n===3?1:-1));pump();PE(c,'jayden',jayP(t),AT('jayden',3470+28*T(0,[[11.4,.25,1,.95]])(t),PV-6,-1));if(h)lizC(c,t,h);desAll(c,t);if(t>=LETGO+.09){const q=spanAt(t);spanner(c,q.x,q.y,q.a,.98);}}
  else if(n===4){PE(c,'white',whiteP(t),AT('white',WX,PV+2,-1));PE(c,'snow',snowP(t),AT('snow',SX,PV-4,-1));pump();if(up_){if(t<21.27)drawUp(c,t);doorHand(c,t);return void(ST.air(c,t,{}),c.setTransform(1,0,0,1,0,0));}if(!inside){const a=H_.b,w=a.s*170;c.fillStyle=L.shade;c.beginPath();c.ellipse(a.x+14,a.y+2,w*1.15,w*.17,0,0,7);c.fill();c.beginPath();c.ellipse(a.x+w,a.y-6,w*1.2,w*.11,-.05,0,7);c.fill();}if(!inC)PE(c,'cop',H_.p,H_.a);if(!inside)S.put(c,liz,'liz',H_.q,H_.b);}
  else{PE(c,'white',whiteP(t),AT('white',WX,PV+2));PE(c,'snow',snowP(t),AT('snow',SX,PV-4,-1));pump();if(n===5){PE(c,'jayden',jayP(t),AT('jayden',3066,PV+4,-1));desAll(c,t);}}
  ST.air(c,t,{});c.setTransform(1,0,0,1,0,0);}
module.exports={END,frame,C:[...C,UPC].sort((a,b)=>a-b)};if(require.main===module)S.run(module.exports);
