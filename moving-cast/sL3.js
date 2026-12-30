// Episode 2, scene 3. Snow's room, night. Approved sound: preL3.wav
const S=require('./stage'),{cam,cl,mix,sm,rot,sin,cos,trk,dirs,gest}=S;const V=S.talk('L3'),END=37.0;V.END=END;
const RM=require('./room'),R=RM.make('night'),{size}=RM,L=require('./rcast')(V,R),{p:P,person:PE}=L;
const {arm}=require('./lonacts');const snow=L.get('snow'),white=L.get('white'),jay=L.get('jayden'),des=L.get('desl'),mate=L.get('mate');
//        1 plan  2 room  3 plan   4 Jayden, Snow  5 Mate, Snow, Whitehead  6 room: the cough  7 the two of them
const DOWN=12.68,C=[0,1.52,5.24,7.0,DOWN,22.40,25.72],shot=t=>{let i=0;while(i+1<C.length&&t>=C[i+1])i++;return i;};
const look=K=>{const a=K.map(q=>[q[0],.16,q[1]]),b=K.map(q=>[q[0],.16,q[2]]),x=trk(K[0][1],a.slice(1)),y=trk(K[0][2],b.slice(1));return t=>[x(t),y(t)];};
const AT=(n,x,y,dir)=>({x,y,dir,s:L.CAST[n].s*size(y)});
const at={white:AT('white',560,1000,1),snow:AT('snow',826,962,1),jayden:AT('jayden',1146,960,-1),mate:AT('mate',1322,962,-1),desl:AT('desl',1534,1004,-1)};
// ---------------------------------------------------------------- Snow draws
// a stroke starts at each of these moments. the pencil goes to the next door between them
const ST_=[.45,1.47,2.49,3.51,4.53,5.30,5.64],LEN=i=>i<5?.32:.24;
// seven he really draws, one after the other. then it is much later in the night: the picture melts, the moon goes over the map and the marks have come in groups
{const B=RM.BARS;[B[6],B[7]]=[B[7],B[6]];}      // his last stroke goes right under one that is there already: the same front door, and he can reach it
const LATER=5.93,GROUPS=[[5.93,30],[6.08,56],[6.20,84],[6.32,112],[6.44,RM.BARS.length]];
const drawn=t=>{let n=0;ST_.forEach((q,i)=>{n+=cl((t-q)/LEN(i));});return n;},after=t=>GROUPS.reduce((m,[a,n])=>t>=a?n:m,7);
const nib=(()=>{const seq=ST_,pt=i=>RM.penAt(i),e=i=>{const p=pt(i);return[p[0]+15,p[1]-3.2];};return t=>{let i=-1;while(i+1<seq.length&&t>=seq[i+1])i++;const d=LEN(i);if(i<0){const q=pt(0),u=sm(t,0,.42);return{p:[q[0]+mix(16,0,u),q[1]+mix(16,0,u)],up:1-u};}const a=pt(i),b=e(i),f=cl((t-seq[i])/d);if(f<1)return{p:[mix(a[0],b[0],f),mix(a[1],b[1],f)],up:0};const n=seq[i+1];if(n===undefined){const u=sm(t,seq[i]+d,seq[i]+d+.4);return{p:[b[0]+18*u,b[1]+30*u],up:u};}const w=Math.max(.16,Math.min(.5,n-seq[i]-d)),c=pt(i+1),u=sm(t,n-w,n-.02);{const lg=n-seq[i]-d>.3,dr=lg?sm(t,seq[i]+d,seq[i]+d+.26)*(1-u):0;return{p:[mix(b[0],c[0],u)+5*sin(Math.PI*u)-34*dr,mix(b[1],c[1],u)+44*dr],up:dr};}};})();
// Close on the map (1, 3) we only see his drawn arm with the pencil (whole and stiff, from snow-note.png), its point on the line: he stands out of the picture. From across the room (2) he stands beside the map and takes the doors down in his notebook, as he is drawn
// the hand is the clean writing hand of the notebook close-up in scene 9 (lbook.js: art/handlib.json npencil), in Snow's skin, sleeve and white cuff. It comes in from the right, over the street, so that the pump and its slip stay in view
const HAX=require('./handacts'),HLN=require('./art/handlib.json').npencil,NIB=[632,321],HK=.92,TILT=-.95,HANG=150,HF=new S.Fig('white');HF.tint=x=>snow.tint(x);
function hand(c,t){const n=nib(t),m=c.getTransform(),X=[m.a*n.p[0]+m.e,m.d*n.p[1]+m.f],up=n.up,ang=HANG+1.1*sin(t*2.2)+3*up,R_=S.R,K=HK,k=1.12*K,a0=Math.atan2(HLN.W[1]-HLN.A[1],HLN.W[0]-HLN.A[0]),z=ang*R_-a0,cs=cos(z),sn=sin(z),nx=(NIB[0]-HLN.W[0])*k,ny=(NIB[1]-HLN.W[1])*k,w=[X[0]-(nx*cs-ny*sn)+22*up,X[1]-(nx*sn+ny*cs)-6*up];
  const d=[cos(ang*R_),sin(ang*R_)],q=[-d[1],d[0]],P=(u,v)=>[w[0]+d[0]*u*K+q[0]*v*K,w[1]+d[1]*u*K+q[1]*v*K],T=x=>snow.tint(x),fill=(Q,f,lw)=>{c.beginPath();Q.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();c.fillStyle=T(f);c.fill();if(lw){c.strokeStyle=INK_;c.lineWidth=lw;c.lineJoin='round';c.stroke();}},INK_='#1a1512';
  /* (30 Dec) he stands to the left of the map and draws with the hand on that side, so the arm comes in from there: the drawn hand turned over, round the point of the pencil */c.save();c.setTransform(1,0,0,1,0,0);c.translate(X[0],X[1]);c.rotate(TILT);c.scale(-1,1);c.translate(-X[0],-X[1]);c.save();c.beginPath();[P(-36,-500),P(900,-500),P(900,500),P(-36,500)].forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.clip();HF.set(c,p=>p,1);HAX.hand(HF,'npencil',w,ang,k,['#f7c9a2','#d59070','#9a5f42','#fcdcc0']);c.restore();
  fill([P(-8,-56),P(-4,0),P(-8,56),P(-60,60),P(-60,-60)],'#f6f1e4',8*K);fill([P(-8,20),P(-8,52),P(-60,56),P(-60,24)],'#c5b9a3',0);HF.set(c,p=>p,1);{const e=P(-34,0),z=P(-1500,60),L=Math.hypot(z[0]-e[0],z[1]-e[1]);require('./sleeve')(HF,(x,y)=>[x,y],e,[(z[0]-e[0])/L,(z[1]-e[1])/L],64*K,118*K,L,'#4c5f6d','#374756',9*K,1);}
  c.lineCap='round';c.strokeStyle=INK_;c.lineWidth=8*K;c.beginPath();c.moveTo(...P(-116,-66));c.quadraticCurveTo(...P(-122,0),...P(-116,68));c.stroke();c.beginPath();c.arc(...P(-74,34),9*K,0,7);c.lineWidth=5*K;c.stroke();c.restore();}
// (30 Dec, snow-map.png) from across the room we see him do it: his far hand has the pencil on the map
const ATM={snow:AT('snow',752,960,1),white:AT('white',494,1000,1)};const MPT=[1262,382];function toMap(p,at,q,k=1){const g=snow.cfg.arms.map,f0=[MPT[0]-g.W[0],MPT[1]-g.W[1]],w=S.inv('snow',at,q[0],q[1]);let h=0;for(let i=0;i<5;i++){const r=rot(f0,[0,0],h);p.armF={v:'map',w:[w[0]-r[0],w[1]-r[1]],h,bend:1};snow.pose(p);h=Math.max(snow.arm.F.f-26,Math.min(snow.arm.F.f+26,snow.arm.F.f*.7));}const r=rot(f0,[0,0],h);p.armF={v:'map',w:[w[0]-r[0],w[1]-r[1]],h,bend:1};return p;}
function snowDraw(t){const p=P('snow',t),k=ST_.reduce((m,q,i)=>Math.max(m,sm(t,q-.06,q+.02)*(1-sm(t,q+LEN(i),q+LEN(i)+.12))),0),w=k*sin(t*30);p.chest=2+.5*sin(t*1.6);p.head+=5+2*k;p.head-=9;p.armN={u:2+.5*sin(t*1.6),f:-6+.6*sin(t*1.6),h:-4};{let e=0,w_=0;for(let i=-5;i<=5;i++){const g=6-Math.abs(i);e+=g*nib(Math.max(.5,t+i*.05)).p[0];w_+=g;}e=e/w_-944;p.x=(p.x||0)+Math.max(-34,Math.min(60,e*1.5));p.chest+=Math.max(-4,Math.min(10,e*.24));p.hip+=Math.max(-2,Math.min(4,e*.08));}      // he leans to where he draws
  toMap(p,ATM.snow,nib(t).p);void w;p.face.gaze=look([[0,.95,-.3],[1.9,.95,-.3],[2.12,-.75,.05],[2.42,.95,-.3],[3.05,-.75,.05],[3.44,.95,-.3],[4.1,-.75,.05],[4.46,.95,-.3]])(t);p.face.brow=.05;p.face.lid=Math.max(p.face.lid,.10);p.face.smile=-.12;return p;}
// later: the pencil is down, he only looks
function snowLater(t){const p=P('snow',t);p.chest=1+.5*sin(t*1.6);p.head+=2;p.sh=-5;p.armN={u:2,f:-24};p.face.gaze=[.98,.16];p.face.brow=.15;p.face.worry=.7;p.face.lid=Math.max(p.face.lid,.24);p.face.smile=-.35;return p;}
// the name of the pump, in the map's own lettering, on a slip of paper with a line to the ring
function label(c){const m=RM.M,a=-13*S.R,q=(u,v)=>m(u,v),W_=142,u0=30,v0=80,h=25;RM.poly(c,[q(u0+2,v0+3),q(u0+W_+3,v0+3),q(u0+W_+3,v0+h+3),q(u0+2,v0+h+3)],'rgba(60,40,24,.35)');RM.line(c,[q(8,9),q(u0+10,v0+2)],'#a5342a',2.6);RM.poly(c,[q(u0,v0),q(u0+W_,v0),q(u0+W_,v0+h),q(u0,v0+h)],'#efe3c4','#3a2a1e',2);const p=q(u0+W_/2,v0+h/2+.5);c.save();c.translate(...p);c.rotate(a);c.font='17.5px FELL';c.fillStyle='#3a2a1e';c.textAlign='center';c.textBaseline='middle';c.fillText('Broad Street pump',0,0);c.restore();}
// ---------------------------------------------------------------- the ether mask and its hose. on the table, then in Jayden's hand, then back
const JAR=[1100,715],JN=[JAR[0],JAR[1]-84*.8],ON={x:1046,y:707,a:0,k:.62};       // the mask lands right under his hand
// (30 Dec) his own drawn hand on it (jayden-maskface.png, cast.js mkF: at 0,0,0 it is on his face). He asks, tries it on, hears what it does, and takes it off again. He puts it down on the cut at DOWN (its soft tap in the sound), and his hand is just leaving it
const MKF=arm(jay,'F',[[0,'mkF',0,[0,29,30]],[7.58,'mkF',.36,[0,0,0]],[8.72,'mkF',.24,[-13,21,30]],[9.25,'mkF',.55,[2,32,32]],[12.16,'mkF',.50,[12,56,48]]]),JHD=require('./armacts').arm(jay,'F',[[0,'table',0,[8,26,20]],[12.86,'hang',.6]]);
const up=trk(0,[[5.9,.6,1,.95],[12.05,.68,0,.97]]);
const jayG=t=>up(t);
let maskAt=null;
function drawMask(c,t){const u=t-DOWN,fall=0,rk=u<0||u>3?0:5*sin(u*20)*Math.exp(-u*8);const T=(p=>rot([-p[0]*ON.k,p[1]*ON.k],[0,0],-4+rk,[ON.x,ON.y+fall]));RM.shade(c,ON.x-4,731,20);RM.hose(c,T(RM.MASK.end),JN,205);RM.mask(c,T,.8);}
function jayP(t){const p=P('jayden',t),n=shot(t),g=n<3?0:up(t);p.face.gaze=[.9,-.1];
  if(n<=2){p.armN={u:4,f:-6,h:-4};}
  if(n===3){const near=trk(0,[[6.75,.5,1,.9],[8.05,.42,.18,.85],[9.4,.5,.42],[11.4,.4,0]])(t);             // up near his own face, then quickly away from it
    const b=sin(t*1.6),dn=sm(t,12.34,DOWN);       // and just before the cut it starts on its way down
    p.armF=MKF(t,.6*b);if(process.env.MK){const q=process.env.MK.split(',').map(Number);p.armF={v:'mkF',u:q[0],f:q[1],h:q[2]};}
    p.armN={u:mix(4,-6,near),f:mix(-6,-30,near),h:mix(-4,-34,near)};
    p.head+=trk(3,[[6.75,.4,7],[7.62,.34,1],[8.70,.22,-8],[9.45,.35,1],[11.0,.3,-3],[12.0,.5,7],[12.8,.35,0]])(t);p.chest+=trk(0,[[7.60,.35,3],[8.70,.25,-6],[9.45,.5,0],[12.0,.5,2],[12.8,.4,0]])(t);p.sh+=trk(0,[[12.0,.5,-10],[12.8,.4,0]])(t);
    p.face.gaze=look([[6.7,.55,.6],[7.15,.95,-.15],[8.36,.35,.55],[8.62,.95,-.15],[8.98,.6,.45],[9.35,.95,-.15],[11.55,.45,.8],[12.75,.95,-.1]])(t);p.face.brow=trk(.6,[[7.7,.2,.9],[8.60,.14,1.7],[9.3,.3,.7],[11.0,.18,1.3],[12.6,.4,.4]])(t);p.face.worry=trk(0,[[8.62,.15,.8],[11.1,.25,.9],[12.9,.4,.3]])(t);p.face.smile=trk(.3,[[8.62,.15,-.5],[9.3,.3,-.1],[11.1,.25,-.45],[12.9,.4,0]])(t);}
  if(n>=4){p.armF=n===4&&t<13.6?{...JHD(t)}:{u:40,f:94,h:98};p.head+=trk(0,[[15.6,.5,-2],[18.6,.5,3],[21.9,.4,-3]])(t);p.face.gaze=look([[13,.55,-.35],[15.3,.95,-.05],[21.6,.8,-.1],[22.65,.98,-.05],[23.9,-.95,.05],[25.6,.9,0]])(t);p.face.brow=trk(.2,[[18.0,.35,.8],[21.6,.3,.5],[22.7,.2,1.1],[23.9,.3,.6]])(t);p.face.worry=trk(.1,[[22.7,.3,.8]])(t);p.face.smile=trk(.2,[[18.2,.3,-.15],[22.7,.3,-.35]])(t);if(n===5)p.head+=trk(0,[[22.65,.3,3],[23.85,.45,-6]])(t);}
  return p;}
function drawJay(c,t){PE(c,'jayden',jayP(t),at.jayden);}
// the hose runs from the narrow end of the mask to its jar, and his arm comes over it
function jayHand(c,t){const B=jay,sp=S.spot('jayden',at.jayden);RM.hose(c,sp(B.arm.F.hand(872,586)),JN,205);B.set(c,sp,at.jayden.s);B.part('mkF',B.arm.F.fn);B.part('mkH',B.arm.F.hand);}
// ---------------------------------------------------------------- Mate, Whitehead, Des
function mateP(t){const p=P('mate',t),n=shot(t);p.face.gaze=look([[0,.55,-.35],[6.8,.9,-.05],[13.1,.55,-.4],[15.3,.95,-.1],[21.7,.8,-.1],[22.7,.98,-.05],[23.95,-.95,-.05],[25.6,.9,-.1]])(t);p.head+=trk(0,[[13.1,.4,-4],[15.4,.6,2],[18.8,.6,-2],[22.7,.4,3],[23.9,.5,-6]])(t);p.lv.droop=trk(0,[[19,.7,.35],[22.7,.6,.7]])(t);if(n===4&&t<15.3){const g=trk(0,[[13.15,.45,1,.85],[14.9,.55,0]])(t);p.armF={u:mix(6,-26,g),f:mix(16,-36,g),h:mix(16,-28,g)};}return p;}
const list=(t,o={})=>{const b=sin(t*1.6);return{v:'list',u:.6*b+(o.u||0),f:b+(o.f||0),h:b+(o.h||0)};};
// his near hand: held out flat when he talks, on his stomach when he coughs (whole drawn arm, people/white.js flatN)
const br_=t=>sin(t*1.6),wN=arm(white,'N',[[13.12,,0,[2,-6,-6]],[15.34,'flatN',.46,[-6,-26,-30]],[16.9,'flatN',.5,[0,-6,-4]],[17.95,'flatN',.4,[-4,-30,-24]],[19.3,'flatN',.5,[0,-8,-8]],[19.72,'flatN',.36,[-7,-34,-40]],[21.2,,.6,[0,0,0]],[22.40,,.01,[0,-10,-10]],[22.42,'flatN',.30,[-8,-34,-34]],[23.62,,.55,[0,0,0]],[29.98,'flatN',.44,[-6,-28,-32]],[31.3,,.6,[0,0,0]]]);
function whiteP(t){const p=P('white',t),n=shot(t);
  if(n<=3){const rd=t<5.3?1:0;p.armF=list(t,{u:-6,f:-14,h:-8});p.face.gaze=rd?[.75,.35]:[.9,.1];p.head+=2+trk(0,[[1.5,.3,3],[2.4,.3,-1],[2.75,.3,4],[3.7,.3,0],[4.05,.3,5],[5.2,.4,1]])(t);p.face.brow=.15;p.face.worry=.55;p.face.smile=-.25;p.armN={u:p.armN.u+2,f:-8};}
  else if(n===4){const g=trk(0,[[15.35,.42,1,.85],[17.1,.5,.45],[18.0,.4,.95,.85],[19.4,.5,.5],[19.75,.4,1.05,.85],[21.4,.6,0]])(t);p.armF=list(t,{u:14,f:38,h:38});p.armN=wN(t,br_(t));void g;
    p.chest+=trk(0,[[15.3,.4,3],[17.6,.5,-1],[19.7,.5,-4],[21.6,.6,0]])(t);p.head+=trk(0,[[15.3,.35,-4],[16.8,.4,1],[17.5,.35,-3],[18.95,.3,3],[19.7,.4,-6],[21.6,.5,2]])(t);p.face.brow=trk(.3,[[15.3,.3,.9],[17,.4,.3],[18.9,.3,.9],[20.8,.4,.4]])(t);p.face.smile=trk(-.1,[[17.5,.4,.3],[19.0,.35,.7],[21.75,.3,.1]])(t);p.face.worry=trk(.3,[[19.0,.4,0],[21.8,.3,.5]])(t);p.face.gaze=look([[13,.95,-.05],[15.2,.95,-.05],[17.5,.7,-.3],[18.4,.95,0],[21.65,.98,0]])(t);p.sh+=trk(0,[[19.7,.4,8],[21.7,.5,0]])(t);}
  else if(n===5){const k=t<22.62?0:t<23.5?Math.max(0,sin((t-22.62)/.88*Math.PI*2.0))*(1-.35*cl((t-22.62)/.88)):0;p.armF=list(t,{u:14,f:38,h:38});p.chest+=9*k;p.head+=9*k+trk(0,[[23.6,.4,-3],[24.1,.5,2]])(t);p.sh+=16*k;p.face.lid=Math.max(p.face.lid,Math.min(1,k*1.6));p.face.open=k>.25?.28*k:0;p.face.wide=-.5;const f=trk(0,[[22.44,.24,1,.95],[23.72,.5,0]])(t);p.armN=wN(t,0);p.armN.f-=8*k;p.armN.h-=8*k;void f;p.face.worry=trk(.2,[[22.5,.2,.9],[24.2,.5,.6]])(t);p.face.brow=trk(.2,[[23.55,.3,.9]])(t);p.face.gaze=look([[22.3,.95,0],[23.55,.85,-.1],[23.75,.2,.0],[24.15,.98,0]])(t);p.face.smile=trk(-.1,[[23.6,.3,.25],[24.2,.4,-.1]])(t);}
  else{p.armF=list(t,{u:27,f:70,h:76});p.armN=wN(t,br_(t));p.head+=trk(0,[[26.4,.5,2],[28.0,.4,-3],[30.05,.35,-4],[31.4,.4,2],[33.9,.4,4],[35.5,.6,-1]])(t);p.chest+=trk(0,[[30,.4,3],[33.9,.5,-2],[35.5,.6,1]])(t);p.sh+=trk(0,[[33.95,.35,12],[35.0,.5,0]])(t);p.face.brow=trk(.2,[[27.9,.3,.7],[30,.3,1],[31.6,.4,.3],[34,.4,.1],[35.8,.4,.6]])(t);p.face.worry=trk(.3,[[33.9,.4,.8],[35.7,.5,.4]])(t);p.face.smile=trk(-.1,[[30.0,.35,.45],[33.9,.35,-.3],[35.8,.5,.3]])(t);p.face.gaze=look([[25.7,.95,-.1],[29.0,.6,.5],[29.8,.95,-.1],[33.7,.55,.6],[35.3,.95,-.1]])(t);}
  return p;}
// Snow away from the plan, talking
function snowP(t){const n=shot(t);if(n<=2)return snowDraw(t);const p=P('snow',t),q=S.inv('snow',at.snow,...nib(t).p);void q;
  if(n===3){p.head+=trk(0,[[7.9,.4,3],[9.3,.4,-2],[10.75,.45,4],[12.0,.5,1]])(t);p.chest+=trk(1,[[7.95,.5,2],[10.7,.5,-1]])(t);p.face.gaze=look([[6.7,.95,.15],[8.05,.9,.45],[9.3,.95,.1],[10.7,.5,.5],[11.5,.95,.12]])(t);p.face.brow=trk(.1,[[7.95,.3,.4],[9.4,.3,.1],[10.75,.35,.7],[11.9,.5,.2]])(t);p.face.smile=trk(-.05,[[11.4,.5,.35]])(t);const g=trk(0,[[7.95,.45,1,.85],[9.2,.55,0]])(t);p.armF={u:-6*g,f:-26*g,h:-20*g};p.armN={u:2,f:-24-8*trk(0,[[10.7,.4,1],[12,.5,0]])(t)};}
  return p;}
const snow2={...at.snow,dir:-1,x:866},white2={...at.white,x:512};                                // turned to the others
const sF=arm(snow,'F',[[25,,0],[25.80,'palm',.46,[-3,-8,-10]],[27.35,'palm',.5,[3,14,14]],[28.02,'palm',.38,[-4,-12,-14]],[29.6,,.62,[0,0,0]]]);
function snowT(t){const p=P('snow',t),n=shot(t);
  if(n===4||n===5){p.head+=trk(0,[[13.3,.4,-1],[15.3,.5,2],[19.8,.5,-3],[21.55,.35,5],[22.4,.4,0]])(t);p.chest+=trk(0,[[21.5,.4,3],[23,.5,0]])(t);p.face.gaze=look([[13,-.9,-.05],[15.25,.98,0],[23.9,-.95,.1],[25.4,.95,0]])(t);p.face.brow=trk(.1,[[17.6,.35,.7],[21.55,.2,-.15],[22.75,.25,.8],[24.0,.4,.5]])(t);p.face.smile=trk(-.1,[[21.6,.3,-.25]])(t);p.armN={u:2,f:-10-14*trk(0,[[18,.6,1]])(t)};}
  if(n===6){const g=trk(0,[[25.85,.45,1,.85],[27.6,.5,.55],[28.05,.4,1,.85],[29.8,.6,0]])(t);p.armF=sF(t,sin(t*1.6));void g;p.chest+=trk(0,[[25.8,.5,4],[27.8,.4,1],[28.1,.4,5],[29.9,.6,0],[32.0,.4,2],[33.9,.6,0]])(t);p.head+=trk(0,[[25.8,.4,-3],[27.5,.4,2],[28.05,.35,-3],[29.6,.4,1],[30.8,.5,-2],[31.95,.4,4],[32.8,.4,-1],[35.4,.6,2]])(t);p.face.brow=trk(.2,[[25.85,.3,.8],[27.6,.4,.3],[28.0,.3,.9],[30.1,.35,.6],[31.95,.3,.9],[34.2,.5,.2]])(t);p.face.worry=trk(.2,[[33.9,.5,.8]])(t);p.face.smile=trk(-.05,[[31.0,.4,.2],[34.1,.5,-.25],[35.9,.5,.05]])(t);p.face.gaze=look([[25.7,.95,.05],[27.3,.5,.55],[28.0,.95,.05],[31.0,.8,-.1],[31.9,.95,.05],[34.4,.5,.6],[35.35,.95,.05]])(t);}
  return p;}
// Des makes a cup of tea. the kettle tips from his fist; the water lands in the mug
const MUG=[1340,731],pour=trk(0,[[23.4,.75,1,.95],[25.62,.6,0,.95]]);
function desP(t){const p=P('desl',t),n=shot(t),k=n===5?pour(t):0;const sw=2*sin(t*1.9);
  p.armF={v:'kettle',u:-32*k+.5*sin(t*1.6),f:-74*k+.8*sin(t*1.6-.4),h:-40*k};p.ket={a:mix(sw,33+1.2*sin(t*5),k)};
  p.face.gaze=look([[0,.95,-.1],[6.8,.9,0],[13,.95,-.05],[15.3,.95,0],[22.7,.8,.1],[23.3,.55,.85],[24.75,.95,-.05],[25.2,.9,.1]])(t);p.head+=trk(0,[[1.6,.5,2],[23.3,.5,7],[24.7,.3,-2]])(t);p.chest+=5*k;p.face.brow=trk(.2,[[24.75,.2,1.2]])(t);p.face.smile=trk(.45,[[23.4,.5,.8],[24.8,.25,.3]])(t);return p;}
const SPT=[1080,1166];
function stream(c,t){const k=sm(t,24.02,24.2)*(1-sm(t,25.55,25.72));if(k<=0)return;const sp=S.spot('desl',at.desl),W=des.gripAt(),a=(des.p.ket||{}).a||0,q=rot(SPT,des.G,a,W),s=sp(q),e=[MUG[0]-8,MUG[1]-60];c.lineCap='round';for(const [w,col]of[[10,RM.INK],[5.5,'#cfe0dc'],[2,'#f4fbf6']]){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(...s);c.quadraticCurveTo(mix(s[0],e[0],.8)+sin(t*21)*.6,mix(s[1],e[1],.12),e[0]+sin(t*17)*.8,mix(s[1],e[1],sm(t,24.02,24.2)));c.stroke();}}

let MB=null;function mugOn(c){const D=des.D.parts.mug;if(!MB){let a=1e9,b=-1e9,y=-1e9;for(const q of D.sil)for(const v of q){a=Math.min(a,v[0]);b=Math.max(b,v[0]);y=Math.max(y,v[1]);}MB=[(a+b)/2,y];}RM.shade(c,MUG[0],MUG[1]-2,22);des.set(c,q=>[MUG[0]-(q[0]-MB[0])*.372,MUG[1]+(q[1]-MB[1])*.372],.372);des.mug((x,y)=>[x,y]);}
// ---------------------------------------------------------------- the whole room
const Z=[[1002,424,3.05],[1010,638,1.235],[1002,424,3.05],[1112,574,2.28],[920,628,1.62],[1010,638,1.235],[704,604,1.95]];
function frame(c,t){const n=shot(t);cam(c,...Z[n]);if(n===0||n===2){const k=n===2?sm(t,LATER,LATER+.24):0;if(k<1){R.back(c,t,{map:drawn(t)});label(c);hand(c,t);}if(k>0){const x=k<1?melt(c):c;if(x!==c)cam(x,...Z[n]);R.back(x,t,{map:after(t)});label(x);moon(x,t);PE(x,'snow',snowLater(t),at.snow);if(x!==c){c.save();c.setTransform(1,0,0,1,0,0);c.globalAlpha=k;c.drawImage(x.canvas,0,0);c.restore();}}c.setTransform(1,0,0,1,0,0);return;}
  R.back(c,t,{map:n>2?after(t):drawn(t)});label(c);
  if(n===1){PE(c,'white',whiteP(t),ATM.white);PE(c,'snow',snowP(t),ATM.snow);}else if(n<=3){PE(c,'snow',snowP(t),at.snow);if(n!==3)PE(c,'white',whiteP(t),at.white);}else{PE(c,'snow',snowT(t),snow2);PE(c,'white',whiteP(t),white2);}
  if(n!==6){PE(c,'mate',mateP(t),at.mate);drawJay(c,t);R.table(c);things(c,t);if(n===3)jayHand(c,t);PE(c,'desl',desP(t),at.desl);if(n===5)stream(c,t);}
  R.air(c,t);c.setTransform(1,0,0,1,0,0);}
let MC=null;const melt=c=>{const W=c.canvas.width,H=c.canvas.height;if(!MC||MC.width!==W||MC.height!==H)MC=S.createCanvas(W,H);const x=MC.getContext('2d');x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,W,H);return x;};
// hours in half a second: the moon through the window, going over the map
function moon(c,t){const u=cl((t-LATER)/.72),k=sin(Math.PI*u);if(k<=0)return;c.save();c.beginPath();RM.FRAME.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();c.clip();RM.panes(c,mix(1190,770,u),232,150,320,'rgba(196,216,246,'+.34*k+')',-.14,0);c.restore();}
function things(c,t){const n=shot(t);RM.bottle(c,1404,727,.78);RM.tubes(c,1238,716,.62);RM.jar(c,...JAR,.8);mugOn(c);if(n===5&&t>24.3)RM.steam(c,MUG[0]-8,MUG[1]-62,t,sm(t,24.4,25));if(n!==3)drawMask(c,t);}
module.exports={END,frame,C};if(require.main===module)S.run(module.exports);
