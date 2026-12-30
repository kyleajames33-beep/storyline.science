// Episode 2, scene 11: Number forty. Lizzie gives the kettle back. Then Mrs Lewis, her window, and a hat on a hook. Approved sound: preL11.wav
const S=require('./stage'),{Place}=require('./place'),{cam,cl,mix,sm,rot,sin,cos,trk,R}=S;const V=S.talk('L11'),END=25.6;V.END=END;const T=(v,K=[])=>trk(v,K);
const LS=require('./lstreet'),ST=LS.make('day'),OUT=Object.assign(LS.make('day'),{num:['','']}),LC=require('./lcast'),L=LC(V,ST),LR=LC(V,{light:[1,.965,.93],shade:'rgba(38,22,24,.34)'}),K=require('./gkit'),INK='#1a1512',H=new Place('forty');
for(const l of[L,LR])Object.assign(l.CAST,{mum:{sole:1732,mid:640,ny:36,s:.362,f:0,n:0,step:240}});
//        0 the door (and closer, from GIVE on: the kettle changes hands on that cut)  1 the room  2 the two of them  3 the window  4 the hat  5 the room, nobody moves
const GIVE=1.96,C=[0,GIVE,3.08,7.56,16.46,19.86,23.52],shot=t=>{let i=0;while(i+1<C.length&&t>=C[i+1]-1e-6)i++;return Math.max(0,i-1);};
const ACT=require('./armacts'),climb=require('./people/climb');
const poly=(c,Q,f,w,st)=>{c.beginPath();Q.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();if(f){c.fillStyle=f;c.fill();}if(w){c.strokeStyle=st||INK;c.lineWidth=w;c.lineJoin='round';c.stroke();}};
const line=(c,Q,w,st=INK)=>{c.beginPath();Q.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.strokeStyle=st;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.stroke();};
const add=(p,t,o)=>{for(const k of['head','chest','hip','x'])if(o[k])p[k]+=o[k](t);for(const k of['brow','worry','smile'])if(o[k])p.face[k]=o[k](t);if(o.g){const G=o.g,i=j=>T(G[0][j],G.slice(1).map(q=>[q[0],.16,q[j]]))(t);p.face.gaze=[i(1),i(2)];}return p;};
for(const l of[L,LR]){l.get('jayden');l.get('mate');l.get('white');l.get('desl');}
// ================================================================ the kettle goes back
const des=L.get('desl'),liz=L.get('liz'),GX=des.G,kF=(x,y)=>[2*GX[0]-x,y],dk=des.kettle;des.kettle=W=>dk.call(des,(x,y)=>W(...kF(x,y)));
{const d2=LR.get('desl'),k2=d2.kettle;void k2;}
for(const l of[liz]){const Q0=l.D.parts.ket;if(!Q0.clean){const lo=q=>q.every(v=>v[1]>942)&&Math.max(...q.map(v=>v[0]))<962;Q0.cols=Q0.cols.map(([c,Q])=>[c,Q.filter(q=>!lo(q))]);Q0.sil=Q0.sil.map(q=>q.map(([x,y])=>[x,Math.min(y,967)]));Q0.clean=1;}}
// (29 Dec) both have been drawn with it: she holds it up by its handle, and he carries it by its handle. So it changes hands on the cut, and nobody's arm is bent to get it across
const dD={x:1882,y:1502,dir:1,s:.372},ZK=1.34;
const DF=ACT.arm(des,'F',[[0,'hang'],[1.18,'palm',.5,[6,8,6]],[1.75,'palm',.4,[2,2,0]]]);
function desD(t){const p=L.p('desl',t),b=sin(t*1.6);
  if(t<GIVE){const a=DF(t);p.armF={...a,f:a.f+b,h:a.h+b};p.ket={off:1};}
  else{const u=1-sm(t,2.12,2.86),w=t-2.5,sw=w>0?2.6*sin(w*5.6)*Math.exp(-w*1.7):0;p.armF={v:'kettle',u:-26*u+.4*b,f:-44*u+b,h:-30*u+b};p.ket={a:3*sin((t-GIVE)*6)*Math.exp(-(t-GIVE)*2)+sw};}
  add(p,t,{g:[[0,.9,-.1],[.95,.95,-.12],[1.25,.85,.25],[2.35,.95,-.12]],head:T(0,[[1.2,.4,3],[2.4,.45,-1]]),chest:T(0,[[1.15,.5,4],[2.3,.6,0]]),brow:T(.1,[[1.2,.25,.8],[2.5,.4,.4]]),worry:T(.4,[[2.3,.4,.7]]),smile:T(.0,[[1.3,.3,.3],[2.4,.3,.75]])});return p;}
// she comes out over the sill, one foot and then the other
const LST={start:{x:2182,y:1262},steps:[['F',.60,.88,2168,1300],['N',.90,1.18,2168,1300]]};
const lizAt=t=>{const q=climb(t,LST,liz.J);return{x:q.x,y:q.y,dir:-1,s:.285,q};};
const BK=require('./lonacts').arm(liz,'F',[[0,'reachF',0,[4,12,8]],[2.12,,.62]]);      // her hand is still out where his took it, and goes back
function lizD(t,a){const p=L.p('liz',t);if(t>.5&&t<1.3)climb.legs(p,a.q,a,liz.J);
  add(p,t,{g:[[0,.9,-.1],[1.15,.8,.35],[1.55,.95,-.15],[1.9,.85,.25],[2.35,.95,-.15]],worry:T(.7,[[2.3,.4,.45]]),brow:T(.1,[[1.4,.3,.5]]),smile:T(-.25,[[1.5,.4,.05],[2.4,.4,.2]]),head:T(3,[[1.3,.4,-3],[2.4,.4,-4]])});
  const out=sm(t,1.18,1.66);if(t<GIVE){p.hold='kettle';p.ks=ZK;p.chest+=3*out;p.ob=[10*out,-6*out];p.tilt=1.6*sin((t-.6)*7)*sm(t,.6,.75)*Math.exp(-Math.max(0,t-1.18)*2);}
  else{const u=1-sm(t,2.0,2.7);p.chest+=3*u;p.armF=BK(t);p.armN={u:1.5*sin(t*1.7)*.4,f:sin(t*1.7-.4),h:sin(t*1.7-.4)};}
  return p;}
function lizOut(c,t,a){S.put(c,liz,'liz',lizD(t,a),a);if(t<GIVE&&liz.ketAt)liz.kw=S.spot('liz',a)(liz.ketAt(1010,880));}
const glint=(c,x,y,k,s)=>{if(k<=0||k>=1)return;const r=s*sin(Math.PI*k);c.fillStyle='#fffdf0';c.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4+.2*k,q=i&1?r*.16:r;c.lineTo(x+cos(a)*q,y+sin(a)*q);}c.closePath();c.fill();};
function door(c,t){if(t<GIVE)cam(c,1960,1122,1.27);else cam(c,2026,1078,1.92);const o=T(0,[[.10,.72,1,.97]])(t),a=lizAt(t),out=a.y>1287;
  ST.back(c,t,{d2:o,in2:out?null:()=>lizOut(c,t,a)});ST.pump(c,t,{handle:false});
  const m=L.p('mate',t);add(m,t,{g:[[0,.9,-.05],[1.3,.95,.1]],head:T(1,[[1.3,.5,3]])});m.armN={v:'shut',u:-4,f:-16};m.lv.droop=.25;L.person(c,'mate',m,L.at('mate',1322,1512,1));
  const j=L.p('jayden',t);j.armF={v:'hang',u:.3*sin(t*1.6),f:sin(t*1.6),h:sin(t*1.6)};add(j,t,{g:[[0,.9,-.1],[1.2,.95,.0]],head:T(1,[[.9,.4,-2]]),worry:T(.4),smile:T(-.1,[[2.4,.4,.25]]),brow:T(.3)});L.person(c,'jayden',j,L.at('jayden',1470,1508,1));
  const w=L.p('white',t);w.scarf=1;add(w,t,{g:[[0,.9,0],[1.1,.95,.05],[2.55,.95,-.2]],head:T(1,[[1.0,.5,4]]),worry:T(.9),brow:T(.1),smile:T(-.5)});L.person(c,'white',w,L.at('white',1672,1506,1));
  const lp=()=>{if(out){c.fillStyle='rgba(40,26,24,.40)';c.beginPath();c.ellipse(a.x+8,a.y+2,52,8,0,0,7);c.fill();}lizOut(c,t,a);};
  if(out)lp();L.person(c,'desl',desD(t),dD);
  if(t>1.0){if(t<GIVE&&liz.kw)glint(c,liz.kw[0],liz.kw[1],(t-1.42)/.40,20);}
  ST.air(c,t,{});}
// ================================================================ her front room
const QS=.96,AT=(n,x,y,d)=>LR.at(n,x,y,d,LR.CAST[n].s*QS),WX=[400,709,118,603];
const PG=760,PSC=.62,PX=548,pw=(x,y)=>[PX-(x-2838)*PSC,PG+(y-1540)*PSC];      // the pump, a step or two outside
function outside(c,t){c.save();c.beginPath();c.rect(WX[0]+4,WX[2]+4,WX[1]-WX[0]-8,WX[3]-WX[2]-6);c.clip();
  c.save();c.translate(392,82);c.scale(.31,.31);c.translate(-1560,0);OUT.back(c,t,{haze:0});c.restore();
  c.fillStyle='rgba(222,226,222,.40)';c.fillRect(WX[0],WX[2],320,500);
  // washing water light sliding over the road, a bit of mist going by
  for(let i=0;i<4;i++){const x=((t*(7+2*i)+i*190)%700)+230,y=430+i*42;c.save();c.translate(x,y);c.scale(1,.16);const g=c.createRadialGradient(0,0,6,0,0,150);g.addColorStop(0,'rgba(240,240,232,.34)');g.addColorStop(1,'rgba(240,240,232,0)');c.fillStyle=g;c.beginPath();c.arc(0,0,150,0,7);c.fill();c.restore();}
  c.save();c.transform(-PSC,0,0,PSC,PX+2838*PSC,PG-1540*PSC);OUT.pump(c,t,{handle:false});c.restore();
  // the drip. it lands out of sight, when we hear it
  const sp=pw(...LS.SPOUT);for(const td of[17.3,18.4,21.2,24.6]){const f=.34,a=td-f-.75,b=td-f;if(t>a&&t<td){const g=cl((t-a)/.75),y=t<b?sp[1]+4+5*g:sp[1]+9+232*Math.pow((t-b)/f,2),r=t<b?1.5+4*g:5;c.fillStyle='#dff1f6';c.strokeStyle='#4d7f92';c.lineWidth=1.8;c.beginPath();c.ellipse(sp[0],y,r*.8,r*1.15,0,0,7);c.fill();c.stroke();}}
  c.restore();}
function curtain(c,t,d){const X=d<0?WX[0]-14:WX[1]+14,w=T(0),sw=k=>3*sin(t*.9+k+d);void w;const Q=(a,b)=>[X-d*a,b],col='#a08d70',sh='#7d6b54';
  c.beginPath();c.moveTo(...Q(-6,104));c.lineTo(...Q(104,104));c.quadraticCurveTo(...Q(96+sw(0),300),...Q(34,440));c.lineTo(...Q(30,462));c.quadraticCurveTo(...Q(56+sw(1),540),...Q(48+2*sw(2),652));c.lineTo(...Q(-8,650));c.closePath();c.fillStyle=col;c.fill();c.save();c.clip();
  for(const [a,b,e]of[[78,26,40],[46,16,20],[14,4,2]]){c.beginPath();c.moveTo(...Q(a,104));c.quadraticCurveTo(...Q(a-4+sw(0),300),...Q(b,446));c.quadraticCurveTo(...Q(e+4+sw(1),540),...Q(e+sw(2),660));c.lineTo(...Q(e-13+sw(2),660));c.quadraticCurveTo(...Q(e-10+sw(1),540),...Q(b-8,446));c.quadraticCurveTo(...Q(a-22+sw(0),300),...Q(a-20,104));c.closePath();c.fillStyle=sh;c.fill();}c.restore();
  c.beginPath();c.moveTo(...Q(-6,104));c.lineTo(...Q(104,104));c.quadraticCurveTo(...Q(96+sw(0),300),...Q(34,440));c.lineTo(...Q(30,462));c.quadraticCurveTo(...Q(56+sw(1),540),...Q(48+2*sw(2),652));c.lineTo(...Q(-8,650));c.closePath();c.strokeStyle=INK;c.lineWidth=4.4;c.lineJoin='round';c.stroke();
  poly(c,[Q(-10,438),Q(36,434),Q(38,458),Q(-10,464)],'#5f5061',4);}
const HAT=new S.Fig('cop');HAT.tint=LR.TI;const HK=[1008,306];
function hook(c){poly(c,[[880,290],[1136,290],[1136,316],[880,316]],'#6d4b33',4.4);line(c,[[888,296],[1128,296]],2.4,'#94694a');for(const x of[920,1008,1096]){line(c,[[x,304],[x,318]],11);line(c,[[x,304],[x,318]],5,'#a57b52');c.beginPath();c.arc(x,322,7.5,0,7);c.fillStyle='#a57b52';c.fill();c.strokeStyle=INK;c.lineWidth=3.6;c.stroke();}
  const s=.335,T_=(x,y)=>rot([HK[0]+(x-676)*s,HK[1]+6+(y-150)*s],HK,5);c.save();c.globalAlpha=1;HAT.set(c,([x,y])=>T_(x+34,y+26),s);const I=(x,y)=>[x,y];c.fillStyle='rgba(50,28,28,.30)';HAT.trace(HAT.D.parts.hat.sil,I);c.fill();HAT.set(c,([x,y])=>T_(x,y),s);HAT.part('hat',I);c.restore();}
function chair(c,x,y){const W='#7b5437',WS='#5a3b27',WL='#a0734d',P=(Q,f,w=4.6)=>poly(c,Q.map(([a,b])=>[x+a,y+b]),f,w),l=(Q,w,s)=>line(c,Q.map(([a,b])=>[x+a,y+b]),w,s);c.fillStyle='rgba(38,22,24,.32)';c.beginPath();c.ellipse(x+14,y+2,104,13,0,0,7);c.fill();
  P([[-20,-140],[-8,-140],[-10,-18],[-20,-18]],WS);P([[78,-140],[90,-140],[92,-18],[82,-18]],WS);l([[-12,-66],[84,-66]],12);l([[-12,-66],[84,-66]],5,WS);
  P([[-78,-318],[-64,-322],[-52,-150],[-48,0],[-62,0],[-68,-150]],W);P([[-14,-334],[0,-336],[4,-160],[-10,-158]],WS);
  for(const [a,b,e,f,h]of[[-66,-296,-10,-310,32],[-62,-240,-8,-254,28],[-60,-188,-6,-200,24]]){P([[a,b],[(a+e)/2,(b+f)/2-7],[e,f],[e+2,f+h],[(a+e)/2,(b+f)/2+h-5],[a+2,b+h]],W);l([[a+5,b+6],[(a+e)/2,(b+f)/2],[e-4,f+7]],2.6,WL);}
  P([[-66,-138],[2,-164],[100,-156],[60,-124]],'#c2a56e');for(const u of[.25,.5,.75])l([[mix(-66,60,u),mix(-138,-124,u)],[mix(2,100,u),mix(-164,-156,u)]],2.4,'#8d7346');l([[-32,-150],[80,-140]],2.4,'#8d7346');P([[-66,-138],[60,-124],[60,-110],[-66,-124]],W);P([[60,-124],[100,-156],[100,-144],[60,-110]],WS);
  P([[46,-112],[60,-110],[58,0],[46,0]],W);l([[-56,-54],[50,-46]],13);l([[-56,-54],[50,-46]],6,W);l([[-72,-300],[-62,-150]],2.6,WL);}
// eyes: across to her, and past her to the window
const HER=[.95,.08],PUMP=[.98,-.02];
function room(c,t){const n=shot(t);cam(c,...[0,[1024,630,1.36],[966,560,1.88],[1000,590,1.56],[1028,500,2.16],[1024,630,1.36]][n]);
  outside(c,t);RMstill('room',c,x=>H.layer(x,'room',0));RMstill('sash',c,x=>H.layer(x,'sash',0));
  // daylight on the glass and on the boards
  const cloud=.75+.25*sin(t*.33+1);for(const [a,b,w]of[[430,150,26],[474,150,12],[628,400,20]])poly(c,[[a,b+150],[a+w,b+150],[a+w+44,b+30],[a+44,b+30]],'rgba(255,255,255,'+.13*cloud+')');
  c.save();c.translate(690,950);c.scale(1,.24);{const g=c.createRadialGradient(0,0,20,0,0,330);g.addColorStop(0,'rgba(255,238,204,'+.26*cloud+')');g.addColorStop(1,'rgba(255,238,204,0)');c.fillStyle=g;c.beginPath();c.arc(0,0,330,0,7);c.fill();}c.restore();
  curtain(c,t,-1);curtain(c,t,1);line(c,[[356,102],[752,102]],15);line(c,[[356,102],[752,102]],7,'#8a6242');for(const x of[356,752]){c.beginPath();c.arc(x,102,10,0,7);c.fillStyle='#8a6242';c.fill();c.strokeStyle=INK;c.lineWidth=4;c.stroke();}
  hook(c);chair(c,528,926);
  const z=p=>{if((t>15.2&&t<19.7)||t>23.4)p.face.lid=.03;return p;};
  // Lizzie, beside her mum
  const l=z(LR.p('liz',t));add(l,t,{g:[[3,.95,-.15],[7.5,.9,-.5],[10.1,.95,-.15],[12.7,.9,-.5],[16.9,.95,-.12],[19.3,.9,-.5],[20.2,.95,-.15]],worry:T(.7,[[15.8,.4,1]]),brow:T(.2,[[17.2,.4,.5]]),smile:T(-.3),head:T(0,[[7.6,.4,-3],[10.2,.4,1],[12.8,.4,-3],[17,.5,1],[19.3,.3,-3],[20.4,.4,1]])});LR.person(c,'liz',l,AT('liz',692,938,1));
  // the four of them, just inside the door
  const m=z(LR.p('mate',t));m.armN={v:'shut',u:-4,f:-16};add(m,t,{g:[[3,.95,-.05],[17.45,.98,-.12],[20.2,.95,0]],head:T(2,[[7.8,.5,4],[17.45,.4,-3],[20.3,.6,3]])});m.lv.droop=T(.45,[[17.5,.7,.95]])(t);m.lv.bloom=0;LR.person(c,'mate',m,AT('mate',1604,960,-1));
  const j=z(LR.p('jayden',t));j.armF={v:'hang',u:.3*sin(t*1.6),f:sin(t*1.6),h:sin(t*1.6)};add(j,t,{g:[[3,.95,-.05],[14.5,.95,-.02],[16.05,1,-.12],[19.2,.95,.0],[20.6,-.75,-.25],[22.0,.9,.75]],head:T(1,[[13.4,.4,-2],[16.05,.4,-5],[19.3,.4,0],[22.1,.6,7]]),chest:T(1,[[16.1,.4,-1.5],[19.4,.6,1]]),worry:T(.5,[[13.4,.3,.8],[16.1,.3,1]]),brow:T(.1,[[13.4,.25,.7],[16.05,.22,1.3],[19.4,.5,.4]]),smile:T(-.15,[[16.1,.3,-.6]])});LR.person(c,'jayden',j,AT('jayden',1290,952,-1));
  const d=z(LR.p('desl',t));d.armF={v:'kettle',u:sin(t*1.5),f:1.2*sin(t*1.5-.4)};d.ket={a:1.2*sin(t*1.9)};add(d,t,{g:[[3,.9,.0],[16.95,.98,-.05],[19.25,.95,.1],[22.0,.6,.8]],head:T(1,[[4.6,.5,4],[16.95,.4,-3],[19.4,.5,2],[22.2,.7,8]]),worry:T(.8,[[16.9,.3,1]]),brow:T(.1,[[16.95,.25,1],[19.4,.5,.3]]),smile:T(-.1,[[16.95,.3,-.4]])});LR.person(c,'desl',d,AT('desl',1462,966,-1));
  // Mrs Lewis. she points at it without looking
  const M=z(LR.p('mum',t)),pt=T(0,[[14.55,.5,1,.86],[16.35,.8,0]])(t),op=M.face.open;M.armN={u:2+1.2*sin(t*1.5)+20*pt,f:4+1.5*sin(t*1.5-.5)+42*pt,h:4+46*pt};M.armF={u:.8*sin(t*1.6),f:-2-1.2*sin(t*1.6)};M.tail=1.4*sin(t*1.3);
  add(M,t,{g:[[3,.95,-.12],[6.9,.75,.7],[7.6,.55,.85],[9.0,.92,-.1],[12.6,.95,-.12],[14.4,.8,.25],[15.3,.95,-.12],[17.75,.98,-.02],[18.45,.95,-.2],[21.95,.95,-.12]],head:T(0,[[7.0,.5,8],[9.1,.4,1],[12.7,.35,-1],[14.55,.4,3],[15.4,.4,0],[18.4,.35,-4],[19.1,.25,3],[20.0,.5,0],[24.0,.9,3]]),chest:T(1,[[7.0,.6,3],[9.2,.5,1],[14.55,.5,-2],[16.4,.6,1]]),worry:T(.9,[[14.5,.4,.6],[18.3,.3,1.1]]),brow:T(.1,[[9.1,.3,.35],[14.5,.3,.5],[18.3,.3,1.1],[21,.6,.9]])});M.face.smile=-.35-1.2*op;M.head+=0;LR.person(c,'mum',M,AT('mum',896,960,1));
  // Whitehead
  const w=z(LR.p('white',t));w.scarf=1;const g=T(0,[[10.25,.45,1,.85],[12.3,.7,0]])(t);w.armF={u:-3*g,f:-26*g,h:-20*g};
  add(w,t,{g:[[3,.95,.1],[5.35,.7,.85],[6.4,.95,.1],[12.5,.95,.1],[15.35,1,-.12],[17.9,.9,.2],[18.7,.95,.1],[20.12,.82,-1],[21.5,.95,.08],[24.6,.7,.8]],head:T(1,[[5.2,.5,7],[6.4,.5,2],[10.2,.4,4],[12.7,.5,1],[15.35,.4,-3],[17.9,.5,4],[20.12,.45,-9],[21.45,.5,3],[24.6,.8,8]]),chest:T(2,[[5.2,.6,4],[10.2,.5,6],[12.8,.6,2],[15.4,.5,-1],[17.9,.6,2]]),worry:T(.9,[[13.3,.3,1.1],[20.1,.4,1.2]]),brow:T(.1,[[13.3,.25,.5],[15.35,.25,1.1],[18,.5,.3],[20.1,.35,.7],[21.6,.4,.2]])});w.face.smile=-.35-1.3*w.face.open;if(t>19.9&&t<21.6)w.face.lid=.03;LR.person(c,'white',w,AT('white',1152,970,-1));
  // dust, turning over in the light
  for(let i=0;i<16;i++){const q=(i*.618)%1,x=440+((q*560+t*(3+4*q)+12*sin(t*.4+i))%560),y=240+(((i*.377)%1)*640+10*sin(t*.5+i*2)-t*(1.5+2*q)+6400)%640;c.fillStyle='rgba(255,246,220,'+(.16+.14*sin(t*.8+i*3)).toFixed(3)+')';c.beginPath();c.arc(x,y,1.6+1.2*q,0,7);c.fill();}}
const RMstill=(()=>{const own={};const f=require('./room').still;return(k,c,fn)=>f(own,c,k,fn);})();
function frame(c,t){c.setTransform(1,0,0,1,0,0);(shot(t)?room:door)(c,t);c.setTransform(1,0,0,1,0,0);}
module.exports={END,frame,C};if(require.main===module)S.run(module.exports);
