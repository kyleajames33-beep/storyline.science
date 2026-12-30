// Episode 2, scene 5. The bottle. Approved sound: preL5.wav
const S=require('./stage'),{cam,cl,mix,sm,rot,sin,cos,trk}=S;const V=S.talk('L5'),END=44.5;V.END=END;
const ST_=require('./lstreet'),ST=ST_.make('day'),L=require('./lcast')(V,ST),{p:P,at:AT,person:PE}=L;const {GlobalFonts}=require('@napi-rs/canvas');GlobalFonts.registerFromPath(__dirname+'/art/im-fell-french-canon-sc.ttf','SignE');
const {arm,stride}=require('./lonacts');
const snow=L.get('snow'),white=L.get('white'),jay=L.get('jayden'),des=L.get('desl'),mate=L.get('mate'),eley=L.get('eley');
// everybody comes in on gait.js and is standing by the time the talking starts
const WA=stride(white,{from:930,step:310,dt:.38,t1:1.15,f:4}),WB={snow:stride(snow,{from:1160,step:290,dt:.40,t1:22.34,f:4}),white:stride(white,{from:1110,step:280,dt:.40,t1:22.46,first:'N',f:4}),desl:stride(des,{from:1140,step:285,dt:.40,t1:22.40,f:14,n:-10}),jayden:stride(jay,{from:1150,step:290,dt:.40,t1:22.58,first:'N',f:6,n:-6}),mate:stride(mate,{from:1140,step:285,dt:.40,t1:22.66})};
//        1 street  2 close  3 street  4 factory  5 eley, snow  6 eley, des  7 the step
const C=[0,6.55,15.75,20.75,26.55,34.9,41.95],shot=t=>{let i=0;while(i+1<C.length&&t>=C[i+1])i++;return i;};
const PV=1548,look=K=>{const a=K.map(q=>[q[0],.16,q[1]]),b=K.map(q=>[q[0],.16,q[2]]),x=trk(K[0][1],a.slice(1)),y=trk(K[0][2],b.slice(1));return t=>[x(t),y(t)];};
// ---------------------------------------------------------------- the board on the factory wall
function board(c){const x=808,y=730,w=282,h=138,q=(a,b,e,f,r,col)=>{c.fillStyle=col;c.beginPath();c.roundRect(a,b,e,f,r);c.fill();};q(x+5,y+9,w,h,8,'rgba(50,28,24,.45)');q(x,y,w,h,8,'#1a1512');q(x+5,y+5,w-10,h-10,5,'#2f4a43');q(x+5,y+5,w-10,9,5,'#46675d');c.strokeStyle='#c9ab62';c.lineWidth=3;c.strokeRect(x+14,y+16,w-28,h-32);
  c.fillStyle='#ecdcae';c.textAlign='center';c.textBaseline='middle';c.font='44px SignE';c.fillText('Eley Bros.',x+w/2,y+52);c.font='28px SignE';c.fillText('cartridges',x+w/2,y+94);for(const [a,b]of[[x+11,y+11],[x+w-11,y+11],[x+11,y+h-11],[x+w-11,y+h-11]]){c.fillStyle='#1a1512';c.beginPath();c.arc(a,b,3.4,0,7);c.fill();}}
// ---------------------------------------------------------------- the five by the pump side of the street, before 20.75
const X1={white:1370,snow:1725,jayden:1965,desl:2215,mate:2465};
const list=(t,u=0,o={})=>{const b=sin(t*1.6);return{v:'list',u:u+.6*b+(o.u||0),f:u+b+(o.f||0),h:u+b+(o.h||0)};};
function whiteA(t){const p=P('white',t),n=shot(t);const on=t<1.7;if(on)WA.dress(p,t,{F:false});
  p.armF=list(t,0,{f:trk(0,[[1.0,.4,-6],[4.9,.5,3],[6.9,.4,-4],[12.0,.6,14],[17.8,.5,8]])(t)});if(!on)p.armN={u:p.armN.u+trk(0,[[7.0,.4,-14],[9.0,.5,4],[12.4,.5,0]])(t),f:p.armN.f+trk(0,[[7.0,.4,-40],[9.0,.5,-12],[12.4,.5,-4]])(t)};
  p.head+=trk(0,[[1.0,.3,-4],[3.2,.4,1],[6.9,.4,-6],[9.3,.5,-9],[10.6,.6,-11],[12.0,.5,-3],[13.0,.5,8],[15.9,.6,2]])(t);p.chest+=trk(0,[[1.0,.4,3],[6.9,.5,-3],[12.2,.6,2],[13.0,.6,5],[16,.5,1]])(t);p.sh+=trk(0,[[10.5,.8,12],[12.0,.5,0],[13.1,.7,-8]])(t);
  p.face.brow=trk(.4,[[.9,.3,.9],[3,.4,.4],[6.9,.3,.7],[11.9,.25,.1],[12.9,.3,-.1],[16.0,.4,.3]])(t);p.face.worry=trk(.2,[[11.9,.3,.7],[13,.4,1],[17.9,.5,.5]])(t);p.face.smile=trk(.3,[[1.4,.4,.0],[6.9,.4,.8],[11.8,.25,-.1],[12.9,.4,-.6],[17.9,.4,0]])(t);p.face.lid=Math.max(p.face.lid,trk(0,[[9.3,.5,.62],[11.75,.18,0],[13.2,.3,.3],[14.3,.3,.05]])(t));
  p.face.gaze=look([[0,.95,0],[2.6,.6,.8],[3.6,.95,0],[7,.95,-.1],[9.2,.4,-.7],[11.8,.7,.1],[12.4,.3,.5],[13.2,.2,.9],[14.2,.95,.1],[15.9,.5,.7],[16.6,.95,0]])(t);
  // "That's their factory": he looks round behind him, and the arm on that side swings back a little with him (nobody has drawn his thumb over his shoulder)
  const th=trk(0,[[19.25,.42,1,.8]])(t);if(th>.001){p.armN={u:mix(p.armN.u,26,th),f:mix(p.armN.f,28,th),h:mix(p.armN.f,22,th)};p.chest-=6*th;p.head-=6*th;p.face.gaze=look([[19,.95,0],[19.3,-1,-.05],[20.35,.95,0]])(t);}
  return p;}
function snowA(t){const p=P('snow',t);p.head+=trk(0,[[.3,.4,3],[5.6,.4,-2],[6.6,.5,1],[8.0,.6,3],[12.95,.4,-3],[14.4,.5,1],[15.9,.6,7],[17.0,.35,-2],[19.5,.4,-4]])(t);p.chest+=trk(0,[[.6,.5,-3],[5.6,.5,1],[13,.5,2],[17.0,.5,3]])(t);
  p.face.gaze=look([[0,.95,0],[14.3,-.9,.1],[15.7,.3,.9],[16.8,.95,0]])(t);p.face.brow=trk(.1,[[.8,.3,.6],[2.2,.4,.2],[5.6,.3,.7],[7.2,.4,.2],[12.9,.3,.9],[14.4,.4,.2],[15.9,.4,-.2],[17,.3,.6]])(t);p.face.worry=trk(.1,[[3.6,.4,.6],[15.9,.5,.6]])(t);
  p.armN={u:p.armN.u+trk(0,[[16.0,.5,-6],[17,.4,0]])(t),f:p.armN.f-trk(0,[[17.0,.5,22],[18.6,.5,2]])(t)};p.face.smile=trk(-.2,[[4.3,.4,-.45],[8.2,.5,-.3],[13.0,.3,-.1],[14.6,.4,-.35]])(t);p.sh+=trk(0,[[4.45,.5,-7],[12.95,.4,3],[15.9,.6,-3]])(t);return p;}
function jayA(t){const p=P('jayden',t);p.head+=trk(0,[[1,.4,2],[12.9,.3,-5],[14.2,.3,3],[16,.5,5],[19.4,.4,-3]])(t);p.face.gaze=look([[0,.95,-.1],[5.6,.8,-.15],[7,.95,-.1],[16,.6,.6],[17,.8,-.15],[18.5,.95,-.1]])(t);p.face.brow=trk(.15,[[1.2,.3,.7],[4,.5,.2],[13,.3,.9],[15.9,.4,.3]])(t);p.face.worry=trk(0,[[3.4,.4,.7],[14.1,.4,.5]])(t);p.face.smile=trk(.2,[[3.6,.4,-.2],[9.6,.4,.3],[13,.4,0]])(t);
  p.chest+=trk(0,[[13.95,.4,6],[15.9,.5,1]])(t);return p;}
function desA(t){const p=P('desl',t);p.head+=trk(0,[[1.2,.5,3],[4,.6,-1],[9,.6,-6],[12.9,.4,2],[16,.6,4]])(t);p.face.gaze=look([[0,.95,0],[9.3,.6,-.8],[12.4,.95,0],[16,.6,.5],[17.2,.95,0]])(t);p.face.worry=trk(.2,[[3.6,.4,.8]])(t);p.face.smile=trk(.4,[[3.6,.4,.1]])(t);return p;}
function mateA(t){const p=P('mate',t);p.head+=trk(0,[[1,.5,-3],[5.6,.5,3],[14.2,.5,-3]])(t);p.lv.droop=trk(0,[[3.8,.8,.5]])(t);return p;}
function group(c,t,X){PE(c,'mate',mateA(t),AT('mate',X.mate,PV-22,-1));PE(c,'desl',desA(t),AT('desl',X.desl,PV-14,-1));PE(c,'jayden',jayA(t),AT('jayden',X.jayden,PV+2,-1));PE(c,'snow',snowA(t),AT('snow',X.snow,PV+4,-1));PE(c,'white',whiteA(t),AT('white',X.white,PV+12,1));}
// ---------------------------------------------------------------- at the factory door
const EY={x:452,y:1392,s:.395},BT={x:584,y:1281};           // where Mr Eley stands (bottom step), and where the bottle ends up (top step)
const X4={snow:890,white:1225,desl:1475,jayden:1705,mate:1905},T0=20.75;
const low=trk(0,[[21.0,.75,1,.9],[22.0,.7,.62,.9],[22.45,.7,0,.9]]),bend=trk(0,[[40.1,.66,1,.9]]);      // he only bows to it, the bottle sinks as far as his drawn arm lets it, and on the cut it stands there
function eleyP(t){const p=P('eley',t),dn=low(t),bd=bend(t);p.chest=.8+.4*sin(t*1.3)+13*dn;p.hip+=4*dn;p.head+=trk(5,[[20.9,.5,16],[22.5,.6,4],[23.2,.4,-4],[26.8,.4,2],[28.9,.5,-2],[32.3,.7,13],[34.9,.6,8],[37.5,.5,-4],[39.3,.35,3]])(t);
  p.armF={v:'bot',u:-6+1.2*sin(t*1.3-.4)+26*dn+trk(0,[[32.3,.8,-10],[35.2,1,0]])(t),f:-4+1.5*sin(t*1.3-.8)+24*dn+trk(0,[[32.3,.8,-18],[35.2,1,0]])(t),h:-2+10*dn+trk(0,[[32.3,.8,-12],[35.2,1,0]])(t)};
  p.face.gaze=look([[20.7,.5,.9],[22.6,.7,.7],[23.3,.95,.05],[27.4,.6,.6],[28.7,.95,.05],[31.0,.3,.4],[32.2,.75,.8],[35.9,.5,.9],[37.4,.95,.0],[39.6,.6,.6],[40,.7,.95]])(t);p.face.worry=trk(.5,[[26.8,.4,.7],[30.6,.5,1],[37.5,.4,.7]])(t);p.face.brow=trk(0,[[23.2,.3,.5],[26.7,.4,.1],[33.3,.5,.4]])(t);p.face.smile=trk(-.35,[[30.4,.6,-.05],[32.4,.6,-.4]])(t);p.face.lid=Math.max(p.face.lid,trk(.1,[[23.1,.25,0],[32.2,.5,.2],[35.5,.6,.3],[37.4,.3,.05]])(t));
  if(bd>.001&&t<BD.a){p.hip+=5*bd;p.chest+=17*bd;p.head+=11*bd;p.y=(p.y||0)+40*bd;p.sh=(p.sh||0)-6*bd;p.armF.u+=20*bd;p.armF.f+=34*bd;p.armF.h+=22*bd;p.armN={u:-3*bd,f:-7*bd,h:-5*bd};}
  return p;}
// he bends right down and stands the bottle on the step (a whole pose of its own, people/eleybend.js): BD.a that drawing takes over, BD.b the bottle stands, BD.c he lets go and comes up again
const BD={a:40.62,b:41.12,c:41.34},EB=require('./people/eleybend')(S),EAT=()=>{const a=AT('eley',EY.x+EOX*EY.s,EY.y+EOY*EY.s,1,EY.s);return a;};EB.tint=(...q)=>eley.tint(...q);EB.kit.tint=(...q)=>eley.tint(...q);let B0=null;
const [EOX,EOY]=(()=>{const X=require('./art/poses.json').ebE.X;return[640-(X[0][0]*640+X[0][2]),1694-(X[1][1]*1694+X[1][2])];})();      // that drawing was moved to put his neck where it always is; this puts his shoes back
const toE=(x,y)=>[S.MID.eley+(x-EY.x)/EY.s,S.SOLE.eley+(y-EY.y)/EY.s];
function eleyDown(c,t){if(!B0){const p=eleyP(BD.a-.001);eley.pose({...p,legs:{N:{x:546,y:1614,a:0},F:{x:766,y:1584,a:0}}});const h=eley.arm.F.hand;const a=h(0,0),b=h(100,0);B0={at:h(1072,990).map((v,i)=>i?v-EOY:v-EOX),tilt:13+Math.atan2(b[1]-a[1],b[0]-a[0])/S.R};}
  const k=sm(t,BD.a-.10,BD.b),up=sm(t,BD.c,BD.c+.75),p=P('eley',t),T=toE(BT.x-EOX*EY.s,BT.y-EOY*EY.s);p.chest=mix(mix(-7,19,k),-4,up)+.3*sin(t*1.3);p.y=mix(mix(-8,44,k),-6,up);p.head=mix(mix(-3,3,k),-4,up);p.hip=0;
  const w=[mix(B0.at[0],T[0],k),mix(B0.at[1],T[1],k**1.25)];p.tilt=B0.tilt*(1-sm(k,.2,.9));if(t<BD.c)p.base=w;else{p.no=1;p.base=[mix(T[0],T[0]+10,up),mix(T[1],T[1]-250,up)];p.tilt=-14*up;}
  p.face.gaze=[.8,.95];p.face.worry=.8;p.face.smile=-.5;p.face.lid=Math.max(p.face.lid,.12);{const w=EY.s*170,x=EY.x;c.fillStyle=L.shade;c.beginPath();c.ellipse(x+14,EY.y+2,w*1.15,w*.17,0,0,7);c.fill();c.beginPath();c.ellipse(x+w,EY.y-6,w*1.2,w*.11,-.05,0,7);c.fill();}
  if(t>=BD.b-.05){c.fillStyle='rgba(48,44,60,.34)';c.beginPath();c.ellipse(BT.x+20,BT.y+1,34,6,0,0,7);c.fill();}if(t>=BD.c)eley.bottle(c,BT.x,BT.y,EY.s,{a:0});S.put(c,EB,'eley',p,EAT());if(process.env.DBG)console.log(t.toFixed(2),'short by',EB.short.toFixed(0));}
function whiteB(t){const p=P('white',t),dn=trk(0,[[27.75,1.0,.55,.95],[36.15,1.35,1.55,.97]])(t);if(t<23)WB.white.dress(p,t,{F:false});p.armF=list(t,0,{u:20*dn,f:36*dn,h:36*dn});p.head+=trk(-1,[[23.4,.4,1],[26.9,.35,-5],[27.8,.6,4],[32.75,.6,7],[33.9,.4,3],[36.1,.8,11]])(t);p.sh+=trk(0,[[26.9,.3,8],[27.9,.8,-5],[36.2,1.2,-13]])(t);p.face.gaze=look([[20.7,.95,0],[27.85,.6,.7],[28.9,.95,0],[32.7,.45,.9],[33.85,.95,.05],[34.72,.9,.4],[36.0,.35,.95],[39.45,.9,.1],[40.6,.9,.5]])(t);p.face.brow=trk(.2,[[26.9,.25,1],[28.4,.5,.4]])(t);p.face.worry=trk(.3,[[27.4,.4,.9]])(t);p.face.smile=trk(0,[[27.8,.5,-.5],[36.1,.6,-.75]])(t);p.face.lid=Math.max(p.face.lid,trk(0,[[36.05,.5,.22],[39.4,.3,.05]])(t));return p;}
function snowB(t){const p=P('snow',t);if(t<23)WB.snow.dress(p,t);p.head+=trk(-2,[[23.1,.4,2],[26.4,.4,-1],[28.8,.5,2],[31.5,.5,4],[33.4,.4,0],[34.58,.5,10],[37.75,.5,5],[39.45,.4,2],[41.0,.6,8]])(t);p.chest+=trk(0,[[23.1,.5,4],[26.3,.5,1],[34.66,.55,5],[39.6,.7,3]])(t);p.sh+=trk(0,[[34.6,.7,-11]])(t);p.face.gaze=look([[20.7,.95,-.1],[27.0,.8,.35],[28.8,.95,-.1],[34.36,.8,.8],[37.7,.95,.35],[39.35,.95,-.1],[40.5,.8,.85]])(t);p.face.brow=trk(.2,[[23.1,.3,.5],[27,.4,.6],[29,.5,.3],[34.42,.22,.9],[35.2,.7,.35]])(t);p.face.worry=trk(.2,[[27,.4,.45],[31.4,.5,.7],[34.42,.3,1.25]])(t);p.face.smile=trk(-.2,[[27.1,.4,-.32],[34.46,.3,-.75]])(t);p.face.lid=Math.max(p.face.lid<.6||t<34.2||t>35?p.face.lid:0,trk(0,[[34.8,.6,.24],[39.35,.3,.08],[41.0,.5,.25]])(t));return p;}
// Des and his hat: when we see him again (34.9) he has it off, and holds it by the brim in front of his chest, in the fist he was drawn with. (Nobody has drawn him taking it off.)
const HATON=34.9;
function desB(t){const p=P('desl',t);p.armF={u:0,f:1.2*sin(t*1.5),v:'hang'};if(t<23)WB.desl.dress(p,t);p.face.gaze=look([[20.7,.95,-.05],[27,.7,.2],[28.8,.95,-.05],[35.1,.7,.5],[36.6,.95,-.05]])(t);p.face.worry=trk(.2,[[28.9,.5,.8],[33.4,.5,1.1]])(t);p.face.smile=trk(.4,[[23,.4,.2],[33.5,.5,.0],[37.4,.4,.45],[39.4,.6,.1]])(t);p.face.brow=trk(.2,[[33.4,.4,.5]])(t);p.head+=trk(0,[[33.6,.6,3],[35.2,.4,8],[36.6,.6,3],[37.3,.4,-1],[40,.6,6]])(t);
  des.hatOff=false;if(t>=HATON){// hat in hand: it hangs in front of him from his near hand (people/desl.js, brim), and sinks a little as the bottle goes down
    const b=1.0*sin(t*1.5),d=trk(0,[[37.3,.7,-2],[39.6,1.1,5]])(t);p.armN={v:'brim',u:.3*b,f:-20+b+d,h:-16+b+d};p.brim={at:[262,350],a:38+1.3*sin(t*1.5-.7)+d*.8};des.hatOff=(x,y)=>[x,y];}
  return p;}
function jayB(t){const p=P('jayden',t);if(t<23.2){p.armF={v:'hang'};WB.jayden.dress(p,t);}p.face.gaze=look([[20.7,.95,-.2],[27,.8,.1],[28.8,.95,-.2],[35.4,.6,.7],[37.4,.9,-.1],[38.8,.95,-.2]])(t);p.face.worry=trk(.2,[[27,.4,.7],[33.4,.5,1]])(t);p.face.smile=trk(.1,[[23,.4,-.15],[33.4,.5,-.3]])(t);p.head+=trk(-2,[[33.6,.6,3],[35.4,.6,8],[37.5,.5,2]])(t);return p;}
function mateB(t){const p=P('mate',t);if(t<23.2)WB.mate.dress(p,t,{N:false,k:.35});p.lv.droop=trk(.2,[[28.9,1,.7],[33.4,1,1]])(t);p.head+=trk(0,[[33.6,.8,6]])(t);return p;}
const stood=(c,t)=>{c.fillStyle='rgba(48,44,60,.34)';c.beginPath();c.ellipse(BT.x+20,BT.y+1,34,6,0,0,7);c.fill();eley.bottle(c,BT.x,BT.y,EY.s,{a:13*0});};
function factory(c,t){const w=n=>PV+{mate:-22,desl:-10,jayden:4,snow:2,white:14}[n];if(t>=BD.a)eleyDown(c,t);else{const p=eleyP(t);PE(c,'eley',p,AT('eley',EY.x,EY.y,1,EY.s));}const n=shot(t);if(n===3){PE(c,'mate',mateB(t),AT('mate',X4.mate,w('mate'),-1));PE(c,'jayden',jayB(t),AT('jayden',X4.jayden,w('jayden'),-1));}if(n!==4){const q=desB(t);PE(c,'desl',q,AT('desl',X4.desl+(t>=HATON?42:0),w('desl'),-1));}PE(c,'snow',snowB(t),AT('snow',X4.snow,w('snow'),-1));PE(c,'white',whiteB(t),AT('white',X4.white,w('white'),-1));}
// ---------------------------------------------------------------- the bottle on the step. He goes in
// the shot opens on his fingers coming off it. he straightens up out of sight, the door opens, and his boots go up the step and in
// the bottle stands there. Beside it his shoes and the skirts of his coat; the door is opened over our heads, and he goes up and in past it
const EW=require('./people/stroll')(L,'eley',{x0:EY.x,start:[EY.x,EY.y],steps:[['F',42.56,530,1306],['N',42.92,640,1262],['F',43.24,752,1250],['N',43.6,840,1250]],air:.30,s:EY.s});
// how high his hips are, taken over a few frames: he rises onto the step in one go
const EYH=t=>{let a=0,w=0;for(let i=-5;i<=5;i++){const g=6-Math.abs(i),T=t+i/40;a+=g*(EW.W(T).y*EY.s+EW.yAt(T));w+=g;}return a/w;};
const DOORT=trk(0,[[42.10,.38,1,.99],[43.04,.34,0,.99]]);
function step(c,t){const d=DOORT(t),p=P('eley',t);p.head=12;p.chest+=5;p.armN={u:0,f:-2};let at=AT('eley',EY.x,EY.y,1,EY.s);const wk=t>42.2;if(wk){p.chest-=2*sm(t,42.2,42.5);at=EW.dress(p,t,{F:false,k:.7});p.y+=(EYH(t)-(EW.W(t).y*EY.s+EW.yAt(t)))/EY.s;}
  p.armF={v:'hang',u:0,f:-2,h:-3};const inside=at.y<1287,him=()=>S.put(c,eley,'eley',p,at);
  // in the doorway he is behind the frame, and the door comes round in front of him
  ST.back(c,t,{d1:d,in1:t>42.5?him:null,haze:0});if(t<=42.92){c.save();if(t>42.5){const D=ST_.DOORS[0];c.beginPath();c.rect(D.x-260,D.y1-2,900,300);c.rect(D.x-260,900,260+16,400);c.clip();}him();c.restore();}stood(c,t);}
eley.cfg={...eley.cfg,arms:{...eley.cfg.arms,none:{E:[911,849],W:[930,1054],hand:80,ew:40,sew:[-20,120],parts:[]}}};
const V_=[[1885,1180,1.16],[1660,1090,1.74],[1845,1180,1.16],[1130,1130,1.08],[845,1052,1.70],[985,1106,1.36],[600,1236,3.0]];
function frame(c,t){const n=shot(t);cam(c,...(n===5&&t>=BD.a?[600,1134,2.02]:V_[n]));if(n===6){step(c,t);c.setTransform(1,0,0,1,0,0);return;}ST.back(c,t,{});if(n>=3)board(c);if(n>=3)factory(c,t);ST.pump(c,t,{});if(n<3)group(c,t,X1);ST.air(c,t,{});c.setTransform(1,0,0,1,0,0);}
module.exports={END,frame,C};if(require.main===module)S.run(module.exports);
