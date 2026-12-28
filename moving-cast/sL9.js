// Episode 2, scene 9. Every door. Approved sound: preL9.wav
const S=require('./stage'),{cam,cl,mix,sm,rot,sin,cos,trk}=S;const V=S.talk('L9'),END=43.3;V.END=END;
const LS=require('./lstreet'),{DYE}=require('./ldoors'),day=LS.make('day'),dusk=LS.make('dusk'),win=LS.make('winter'),OF=require('./leley'),O=OF.make();
const L=require('./lcast')(V,day);const BR={sole:1692,mid:640,ny:28,s:.36,f:0,n:0,step:250};Object.assign(L.CAST,{brewer2:BR,brewer4:BR,navvy:{sole:1888,mid:640,ny:30,s:.355,f:0,n:0,step:260}});
const {p:P,at:AT,get}=L;const {GlobalFonts}=require('@napi-rs/canvas');GlobalFonts.registerFromPath(__dirname+'/art/im-fell-french-canon-sc.ttf','SignE');
const white=get('white'),widow=get('widow'),oldman=get('oldman'),woman=get('woman'),eley=get('eley'),navvy=get('navvy');get('brewer2');get('brewer4');const BOOK=require('./lbook')();
const T=trk,look=K=>{const x=trk(K[0][1],K.slice(1).map(q=>[q[0],.16,q[1]])),y=trk(K[0][2],K.slice(1).map(q=>[q[0],.16,q[2]]));return t=>[x(t),y(t)];};
//        A widow  B cross  C old man  D doors, the book  E the woman  F office  G closer  H alone
const C=[0,4.98,5.88,11.70,19.34,23.5,30.2,37.7,39.75],shot=t=>{let i=0;while(i+1<C.length&&t>=C[i+1])i++;return i;};
// colours of the light on everyone
const tints={};const lightOn=(l,sh)=>{const k=l.join();const f=tints[k]||(tints[k]=S.tinter(l));for(const n in L.F)L.F[n].tint=f;L.shade=sh;};
const person=(c,n,p,at)=>L.person(c,n,p,at);
// ---------------------------------------------------------------- Whitehead at a door: fist up, knocks; the little book in his other hand
const small=(c)=>{const H=white.arm.N.hand,s=white.s,Tt=white.T;const q=(x,y)=>Tt(H(x,y)),pl=(Q,f,lw)=>{c.beginPath();Q.forEach((a,i)=>{const b=q(...a);i?c.lineTo(...b):c.moveTo(...b);});c.closePath();if(lw){c.strokeStyle='#1a1512';c.lineWidth=lw*s;c.lineJoin='round';c.stroke();}c.fillStyle=f;c.fill();};
  pl([[376,1118],[506,1112],[514,1304],[382,1310]],'#1a1512',9);pl([[384,1124],[512,1118],[518,1300],[390,1306]],'#efe5cb',5);pl([[376,1118],[498,1112],[506,1298],[382,1306]],'#7a4a31',7);pl([[376,1118],[398,1117],[404,1305],[382,1306]],'#5a3524');};
const PKT=[[780,1050],[846,1041],[980,1024],[990,1300],[770,1300]];      // the pocket of his coat
const seam=[[784,1050],[838,1043],[893,1033]];
// his hand and the hanky in it move as one stiff piece, only the sleeve bends
{const part=white.part;white.part=function(n,W){if(n!=='armFd')return part.call(this,n,W);const H=this.arm.F.hand,F=this.arm.F.fn;return part.call(this,n,(x,y)=>{const d=Math.min(x-903,(x<925?742:x<990?742+(x-925)*.56:x<1040?778+(x-990)*.3:793)-y),w=sm(d,-3,4),a=F(x,y);if(!w)return a;const b=H(x,y);return[mix(a[0],b[0],w),mix(a[1],b[1],w)];});};}
{const arms=white.arms;white.arms=function(k,f){if(k==='N'&&!f&&white.bk)small(this.c);if(k==='F'&&!f&&white.seam)this.line(seam,this.body,7);if(k==='F'&&!f&&white.pkt){const c=this.c,S_=this,T_=this.T;const q=PKT.map(([x,y])=>T_(S_.body(x,y)));c.save();c.beginPath();c.rect(-9999,-9999,29999,29999);q.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();c.clip('evenodd');arms.call(this,k,f);c.restore();return this;}return arms.call(this,k,f);};}
const bookArm=(t,o=0)=>({w:[600+3*sin(t*1.5),948+3*sin(t*1.5-.5)+o],h:-116,bend:1});
// raps: a knock starts at each of these; three taps
const rap=(t,K)=>K.reduce((m,k)=>{const u=t-k;return m+[.0,.17,.34].reduce((a,d)=>a+Math.max(0,1-Math.abs(u-d)/.07),0);},0);
function atDoor(t,o){const p=P('white',t);white.bk=true;p.armN=bookArm(t);const up=o.up(t),r=rap(t,o.K||[]);
  if(up>.03){const a=[[82,60],[92,-68]];p.armF=up>.42?{v:'knock',u:mix(34,0,up)-3*r,f:mix(96,2,up)-13*r,h:mix(80,2,up)-9*r}:{u:-20*up/.42,f:-62*up/.42,h:-60*up/.42};}else p.armF={u:0,f:0};
  p.chest+=2*up+1.6*r;p.head+=1.2*r;return p;}
// ---------------------------------------------------------------- a street with one door that matters. S_ {ST,num,paint,open,who(c),w(p)...}
function street(c,t,ST,v,o){ST.num=[o.n1??17,o.num];const pn=[o.p1||DYE.black,o.paint];if(!ST.paint||ST.paint[1]!==pn[1]||ST.paint[0]!==pn[0]||ST.nn!==ST.num.join()){ST.paint=pn;ST.nn=ST.num.join();ST.st={};}cam(c,...v);lightOn(ST.light,ST.shade);
  ST.back(c,t,{d1:o.d1||0,d2:o.d2||0,in1:o.in1,in2:o.in2,w1:o.w1,w2:o.w2});}
const inHall=(n,p,x,dir,s)=>c=>{const B=get(n);c.fillStyle='rgba(10,6,8,.35)';c.beginPath();c.ellipse(x,1250,70,9,0,0,7);c.fill();const f=B.tint;B.tint=h=>f(h);S.put(c,B,n,p,AT(n,x,1250,dir,s));c.fillStyle='rgba(18,12,16,.10)';};
// A: the widow
const opA=T(0,[[1.02,.5,1,.95]]),upA=T(1,[[1.0,.5,0]]);
function whA(t){const p=atDoor(t,{up:upA,K:[.35]});p.head+=T(0,[[1.2,.4,4],[1.65,.35,-2],[3.2,.4,3],[4.4,.5,8]])(t);p.face.gaze=look([[0,.95,0],[1.3,.95,.05],[4.35,.5,.9]])(t);p.face.brow=T(.2,[[1.6,.3,.5],[3.4,.4,0]])(t);p.face.worry=T(.3,[[1.2,.4,.9]])(t);p.face.smile=T(0,[[3.8,.5,-.4]])(t);return p;}
function wdA(t){const p=P('widow',t);p.head+=T(5,[[1.3,.5,0],[3.6,.4,-2],[4.4,.6,7]])(t);p.face.gaze=look([[0,.6,.6],[1.5,.95,-.05],[4.5,.5,.8]])(t);p.face.worry=T(.7,[[4.3,.5,1]])(t);p.face.smile=-.3;p.face.lid=Math.max(p.face.lid,T(.15,[[4.5,.6,.35]])(t));return p;}
function A(c,t){street(c,t,day,[2226,988,1.47],{num:12,paint:DYE.green,d2:opA(t),in2:inHall('widow',wdA(t),2176,1,.335)});person(c,'white',whA(t),AT('white',2356,1300,-1));day.air(c,t,{leaves:.6,flies:0});}
// C: the old man
const opC=T(0,[[7.12,.42,1,.95]]),upC=T(0,[[5.95,.42,1],[7.15,.45,0]]);
function whC(t){const p=atDoor(t,{up:upC,K:[6.55]});p.head+=T(0,[[7.3,.35,-3],[8.6,.4,2],[10.0,.35,-4],[11.0,.4,4]])(t);p.face.gaze=look([[5.8,.95,0],[7.4,.95,-.02],[11.1,.5,.9]])(t);p.face.brow=T(.2,[[7.4,.25,.8],[9,.4,.3],[10.1,.25,.9],[11.1,.4,.1]])(t);p.face.smile=T(0,[[7.4,.4,.2],[10.2,.4,-.1]])(t);return p;}
function omC(t){const p=P('oldman',t),k=V.on('oldman',t);const wv=T(0,[[7.62,.30,1],[9.35,.42,0]])(t),fl=T(0,[[7.98,.16,1],[8.2,.2,0],[8.62,.16,1],[8.86,.22,.2],[9.3,.3,0]])(t);
  // "That stuff?": the hand comes up and pushes it away, twice, then hangs again
  if(wv>.40)p.armF={u:mix(40,-2,(wv-.4)/.6)-2*fl,f:mix(92,-12,(wv-.4)/.6)+9*fl,h:mix(84,-30,(wv-.4)/.6)+44*fl};else p.armF={v:'rest',u:-20*wv/.4,f:-70*wv/.4,h:-74*wv/.4};p.chest+=T(3,[[7.8,.3,-3],[9.0,.35,3],[10.3,.4,-4]])(t);p.head+=T(-4,[[7.8,.3,3],[8.7,.35,-5],[10.2,.35,5],[11.5,.4,-1]])(t);p.hair=3*sin(t*4)*k;p.face.smile=T(.6,[[7.8,.3,.1],[8.7,.3,-.1],[10.2,.4,.8]])(t);p.face.brow=T(.4,[[7.8,.25,1],[8.7,.3,.2],[10.3,.3,1]])(t);p.face.gaze=look([[7,.95,.02],[10.3,.9,.05]])(t);return p;}
function Cc(c,t){street(c,t,day,[622,975,1.55],{num:12,paint:DYE.green,n1:9,p1:DYE.blue,d1:opC(t),in1:inHall('oldman',omC(t),574,-1,.342)});person(c,'white',whC(t),AT('white',326,1300,1));day.air(c,t,{leaves:1.7,flies:0});}
// ---------------------------------------------------------------- the book: which mark is made when
const KN=[12.9,13.8,14.65,15.45,16.2,16.9,17.55],MK=KN.map(q=>q+.55);
const HO=[{ST:day,num:26,paint:DYE.brown,who:'brewer2',to:['n','v']},{ST:day,num:33,paint:DYE.black,who:'navvy',to:['d','x']},{ST:dusk,num:31,paint:DYE.red,who:'woman',to:['d','x']},{ST:dusk,num:24,paint:DYE.cream,who:'navvy',two:1,to:['d','v']},{ST:win,num:55,paint:DYE.green,who:null,to:['d','x']},{ST:win,num:7,paint:DYE.blue,who:'brewer4',to:['n','v']},{ST:win,num:63,paint:DYE.black,shut:1,to:['d','x']}];
const EV=[];{const add=(t,to,m,o={})=>EV.push({t,to,m,d:.18,...o});add(5.35,'d','x',{d:.35,pen:1});add(11.9,'n','v',{d:.3,pen:1});const auto=(a,b,list)=>{const l=list.split(' ');l.forEach((q,i)=>add(mix(a,b,(i+.5)/l.length),q[0],q[1],{d:.04}));};auto(12.35,12.85,'dx dx nv dx nx');
  const F=['dx dx dx nv','dx dx dv dx nv nv','dx dx nx dx nv','dx dx dx dx nv nv','dx dx dx dv nv nv nv','dx dx dx nx nv nv dx'];HO.forEach((h,k)=>{add(MK[k],h.to[0],h.to[1],{pen:1});if(k<6)auto(MK[k]+.22,KN[k+1]+.34,F[k]);});auto(18.28,18.42,'dx dx nv');add(18.52,'d','v',{d:.2,pen:1,me:1});}
const pages=t=>{const o={drank:[],didnt:[]};for(const e of EV){if(t<e.t)continue;(e.to==='d'?o.drank:o.didnt).push({m:e.m,u:cl((t-e.t)/e.d),...(e.me?{me:cl((t-e.t-.22)/.18)}:{})});}return o;};
const PENS=[];{const n={d:0,n:0};for(const e of EV){const i=n[e.to]++;if(e.pen)PENS.push({...e,i,s:BOOK.slot(e.to==='d'?0:1,i)});}}
function pen(t){const at=(e,u)=>BOOK.nib(e.m,...e.s,e.i,u);let k=-1;while(k+1<PENS.length&&t>=PENS[k+1].t)k++;const a=PENS[k],b=PENS[k+1];if(a&&t<a.t+a.d+(a.me?.22:0)){if(t<a.t+a.d)return{p:at(a,(t-a.t)/a.d),up:0,a:0};const v=cl((t-a.t-a.d)/.26);return{p:[a.s[0]+34+44*v,a.s[1]+10-8*Math.abs(sin(v*9))],up:0,a:0};}
  if(!b||(b.t-t>1.6&&a&&a.t<6)){const v=a?sm(t,a.t+a.d+(a.me?.2:0),a.t+a.d+.45):0,q=a?at(a,1):[0,0];return{p:[q[0]+(a&&a.me?60+230*v:150*v),q[1]+(a&&a.me?170:120)*v],up:30*v,a:3*v};}
  const q=a?at(a,1):[b.s[0]+150,b.s[1]+130],r=at(b,0),t0=a?Math.max(a.t+a.d,b.t-1.2):b.t-.7,v=sm(t,t0,b.t-.03);return{p:[mix(q[0],r[0],v)+60*sin(Math.PI*v),mix(q[1],r[1],v)+46*sin(Math.PI*v)],up:26*sin(Math.PI*v)+(a?0:20*(1-v)),a:2*sin(Math.PI*v)};}
// D: door after door, autumn into winter
const slideIn=k=>k?sm:0;
function Dd(c,t){let k=0;while(k+1<HO.length&&t>=KN[k+1]-.13)k++;const h=HO[k],nx=KN[k+1],into=k?1-sm(t,KN[k]-.13,KN[k]+.0):0,out=nx?sm(t,nx-.27,nx-.13):0,pan=nx&&out>0?330*out*out:-560*into*into;const mv=Math.max(out>0&&nx?out:0,into);
  const o0=KN[k]+.13,op=h.shut?0:sm(t,o0,o0+.13);const X=2552+pan,ST=h.ST;let f=null;
  if(h.who){const n=h.who,p=P(n,t),pop=sm(t,o0+.03,o0+.2);p.chest+=4*(1-pop);p.head+=-6*(1-pop);p.face.gaze=[.95,0];
    if(n==='navvy'){p.armN={u:4,f:52,h:52};p.armF={u:-8,f:-14,h:-10};p.face.smile=h.two?.5:-.7;p.face.worry=h.two?0:1;p.head+=h.two?-3:8*pop;const base=navvy.tint;f=inHall(n,p,2166,1,.335);const TW=require('./people/navvy.js')(S).TWO;const g=f;f=c=>{const o=navvy.tint;if(h.two)navvy.tint=x=>o(TW[x]||x);g(c);navvy.tint=o;};}
    else if(n==='woman'){p.bucket=false;p.armF={u:30,f:70,h:60};p.face.smile=-.7;p.face.worry=1;p.face.brow=0;p.head+=9*pop;f=inHall(n,p,2160,1,.322);}
    else{p.face.smile=.9;p.face.brow=.5;p.armF={...(p.armF||{}),u:-6,f:-10};p.belly=3*sin(t*3);f=inHall(n,p,2160,1,.335);}}
  street(c,t,ST,[X,1010,1.5],{num:h.num,paint:h.paint,d2:op,in2:f});if(ST!==day)ST.pump(c,t,{handle:false,drip:false});else ST.pump(c,t,{handle:false,drip:false});
  // he strides along with the picture, so the street goes past him and his feet land each time
  const wx=X-196,up=T(0,[[12.45,.35,1]])(t)*(1-.96*mv)*(h.shut?1-sm(t,18.05,18.4):1-.97*sm(t,KN[k]+.2,KN[k]+.36));const p=atDoor(t,{up:()=>up,K:h.shut?KN:KN.map(q=>q-.05)});p.scarf=ST===win;p.scarfx=6*sin(t*2);white.bk=true;
  if(mv>.02){const q=(out>0&&nx?out*.5:.5+.5*(1-into)),a=sin(q*Math.PI);p.legs.F.x-=130*cos(q*Math.PI*2-.4)*a;p.legs.N.x+=130*cos(q*Math.PI*2-.4)*a;p.legs.F.y-=26*a*(k%2);p.legs.N.y-=26*a*(1-k%2);p.y=8+12*a;p.chest+=5*a;p.coat=-.8*a;}
  p.head+=T(0,[[13.1,.2,-3],[13.5,.2,4],[14.0,.2,-2],[14.35,.2,6],[14.85,.2,-2],[15.2,.2,6],[15.7,.2,-3],[16.0,.2,4],[16.4,.2,2],[16.75,.25,8],[17.1,.2,-1],[17.45,.2,5],[17.9,.3,9],[18.5,.4,14]])(t);p.face.worry=T(.3,[[14.2,.3,.7],[16.5,.4,1]])(t);p.face.smile=T(.1,[[14.2,.4,-.3],[16.5,.4,-.6]])(t);p.face.gaze=[.9,t%.85>.45?.6:0];if(t>18)p.face.gaze=[.6,.95];
  person(c,'white',p,AT('white',wx,1300,-1));ST.air(c,t,{leaves:1.7,flies:0});
  c.setTransform(1,0,0,1,0,0);const g=sm(t,12.32,12.78),lv=sin(t*1.7);BOOK.draw(c,{x:mix(960,1372,g),y:mix(548,560,g)+3*lv,k:mix(1.36,1.02,g),a:mix(-1.5,2.2,g)+.3*lv},pages(t),pen(t));}
function Bb(c,t){A(c,4.97);c.setTransform(1,0,0,1,0,0);c.fillStyle='rgba(20,16,24,.28)';c.fillRect(0,0,1920,1080);const u=sm(t,4.9,5.22);BOOK.draw(c,{x:960,y:mix(900,556,u)+3*sin(t*1.7),k:1.36,a:mix(3,-1.5,u)+.3*sin(t*1.7)},pages(t),pen(t));}
// E: she opens before he can knock
const opE=T(0,[[19.62,.30,1,.95]]),upE=T(0,[[19.3,.3,1],[19.95,.4,0]]);
function whE(t){const p=atDoor(t,{up:upE,K:[]});p.scarf=1;p.scarfx=8*sin(t*1.8);p.chest+=T(0,[[19.68,.2,-5],[20.6,.6,0]])(t);p.head+=T(4,[[19.68,.2,-5],[20.8,.5,3],[21.7,.4,1],[22.4,.4,9]])(t);p.face.brow=T(.1,[[19.66,.12,1.2],[20.8,.5,.4],[22.4,.4,.1]])(t);p.face.worry=T(.4,[[20.6,.5,1]])(t);p.face.smile=T(-.1,[[22.3,.4,-.6]])(t);p.face.gaze=look([[19,.95,.05],[22.35,.45,.9],[23.1,.95,0]])(t);return p;}
function wmE(t){const p=P('woman',t);p.bucket=false;p.armF={u:34,f:80,h:60};p.head+=T(0,[[20.0,.3,-3],[21.4,.3,4],[21.9,.3,-4],[23.2,.4,2]])(t);p.chest+=T(3,[[20,.3,0],[21.9,.35,4]])(t);p.face.smile=T(-.3,[[21.9,.3,0]])(t);p.face.worry=T(.7,[[21.9,.3,.4]])(t);p.face.brow=T(.1,[[21.85,.25,.7]])(t);p.face.gaze=[.95,0];p.bun=2*sin(t*2);return p;}
function Ee(c,t){street(c,t,win,[2226,988,1.47],{num:31,paint:DYE.red,d2:opE(t),in2:inHall('woman',wmE(t),2162,1,.325)});person(c,'white',whE(t),AT('white',2356,1300,-1));win.air(c,t);}
// ---------------------------------------------------------------- the office
const FW={x:452,y:1222,s:.445},FE={x:1072,y:1066,s:.40};
function whF(t){const p=P('white',t);white.bk=false;p.scarf=1;p.armN={u:p.armN.u-2,f:p.armN.f-6};p.head+=T(0,[[25.8,.4,-2],[27.2,.4,3],[29.9,.5,0],[32.7,.5,5],[33.1,.4,1],[35.6,.5,7],[37.0,.4,4]])(t);p.chest+=T(0,[[25.8,.5,2],[33.1,.5,4]])(t);const g=T(0,[[25.9,.45,1],[27.6,.5,.5],[28.3,.4,1],[30.1,.6,0],[33.2,.5,.5],[35.4,.6,0]])(t);p.armF={u:-10*g,f:-52*g+3*g*sin(t*2.2),h:-44*g};
  p.face.gaze=look([[23.4,.8,-.35],[25.3,.95,-.05],[27.1,.4,.7],[28.2,.95,-.05],[32.4,.3,.8],[33.1,.95,-.05],[35.7,.4,.8],[36.3,.95,0],[37.2,.3,.85]])(t);p.face.brow=T(.2,[[25.9,.4,.5],[30.4,.4,.7],[33.1,.4,.3]])(t);p.face.worry=T(.7,[[32.4,.5,1]])(t);p.face.smile=T(-.1,[[32.5,.5,-.4],[36.9,.5,-.6]])(t);return p;}
function elF(t){const p=P('eley',t);p.head+=T(7,[[25.7,.6,0],[28.6,.5,4],[30.3,.4,-3],[31.4,.4,2],[33.3,.5,4],[36.0,.5,-3],[37.1,.6,9]])(t);p.chest+=1.5;p.armF={u:4,f:10};p.armN={u:p.armN.u,f:p.armN.f-10};
  p.face.gaze=look([[23.4,.35,-.35],[25.6,.95,.02],[29.4,.6,.6],[30.3,.95,0],[31.5,.75,-.35],[32.6,.7,.5],[33.4,.95,0],[35.7,.72,-.38],[37.1,.5,.8]])(t);p.face.worry=T(.7,[[31.4,.5,1]])(t);p.face.brow=T(0,[[30.3,.3,.4],[36.2,.4,.5]])(t);p.face.smile=T(-.35,[[36.2,.4,-.1],[37.2,.4,-.45]])(t);p.face.lid=Math.max(p.face.lid,T(.12,[[37.0,.5,.35]])(t));return p;}
function Ff(c,t){cam(c,...(shot(t)===5?[812,834,1.36]:[772,752,1.78]));lightOn(OF.light,OF.shade);O.back(c,t,{bottle:(c,x,y)=>{c.fillStyle='rgba(24,18,24,.3)';c.beginPath();c.ellipse(x+22,y-1,40,5,0,0,7);c.fill();eley.bottle(c,x,y,.395);}});person(c,'eley',elF(t),AT('eley',FE.x,FE.y,-1,FE.s));O.desk(c);person(c,'white',whF(t),AT('white',FW.x,FW.y,1,FW.s));}
// ---------------------------------------------------------------- alone in the snow with his hanky
const HP=()=>0;
function whH(t){const p=P('white',t);white.bk=false;p.scarf=1;p.scarfx=12*sin(t*1.5);const a=T(0,[[38.35,.7,1],[41.05,.8,0]])(t);const b=HP(t),out=sm(t,42.35,42.95);
  p.head+=T(-3,[[38.4,.6,9],[40.6,.5,11],[42.4,.7,-5]])(t);p.face.gaze=look([[37.7,.6,-.2],[38.4,.7,.75],[40.4,.75,.75],[41.2,.4,.95],[42.4,.9,-.25]])(t);p.face.worry=T(.7,[[42.4,.6,.35]])(t);p.face.brow=T(.1,[[39.6,.5,.4],[42.4,.5,.3]])(t);p.face.smile=T(-.3,[[42.4,.7,-.05]])(t);p.face.lid=Math.max(p.face.lid,T(.12,[[40.3,.5,.3],[42.3,.5,.05]])(t));p.chest+=T(0,[[40.2,.7,3],[42.4,.8,-1]])(t);
  const o1=sm(t,40.85,41.32),o2=sm(t,41.27,41.72),o3=sm(t,41.66,42.02),hold=[1006+2*sin(t*1.4),776-24*a];white.pkt=t>40.8&&t<42.66;const u1=sm(t,42.3,42.64),u2=sm(t,42.6,43.0);
  const Wx=mix(mix(mix(hold[0],1118,o1),842,o2),838,o3),Wy=mix(mix(mix(hold[1]+70*(1-a)*(1-o1),884,o1),906,o2),1100,o3);
  if(t<42.04)p.armF={v:'low',w:[Wx,Wy],h:mix(mix(-4+3*sin(t*1.3),84,o1),163,o2),bend:t<41.32?1:-1};else p.armF={v:'armF',w:[mix(mix(846,884,u1),922,u2),mix(mix(1100,914,u1),1046,u2)],h:mix(mix(10,4,u1),2,u2),bend:-1};p.pk=b;return p;}
function Hh(c,t){street(c,t,win,shot(t)===7?[2480,1120,1.18]:[2352,1136,2.25],{num:40,paint:DYE.brown,d2:0});win.pump(c,t,{handle:false,drip:false});const p=whH(t),at=AT('white',2300,1560,1);
  person(c,'white',p,at);win.air(c,t);}
function frame(c,t){const n=shot(t);white.bk=false;white.pkt=false;white.seam=n===8;[A,Bb,Cc,Dd,Ee,Ff,Ff,Hh,Hh][n](c,t);c.setTransform(1,0,0,1,0,0);}
module.exports={END,frame,C};if(require.main===module)S.run(module.exports);
