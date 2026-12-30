// Scene 5, Downstairs. Cold stone, sheets, a basin, and Jakob's coat.
const S=require('./stage'),{Place}=require('./place'),A=require('./act5'),K=require('./props5'),{walk}=require('./gait'),{hold:grip,scrub,flex,laced,tip,slip}=require('./handacts');const {cam,put,inv,lerp,stand,dirs,foot,trk,blink,cl,mix,sm,rot,sin,cos}=S;const {live,em,breath,chew,looks,weight,oval,arc,ikd}=A;const RN=[104,78,78],RF=[82,82,83];
const V=S.talk('5'),END=62.4,Y=new Place('morgue'),old=require('/home/claude/w/desflat/scene.js');
const W5=require('./semmwash');const {crew,sand:SAND,fit,go:step}=require('./crewacts');const jay=S.make('jay2'),des=S.make('des5'),mate=S.make('mate'),semm=S.make('semm');
const PT=S.tinter([.90,.905,.96]),RT=S.tinter([.77,.80,.88]),LT=S.tinter([1.02,1,.94]);for(const f of[jay,des,mate,semm])f.tint=PT;Y.tint=RT;
const C=[0,5.3,7.3,11.75,19.54,25.4,28.0,30.2,41.9,47.3,53.6,59.5];
const shot=t=>{let i=0;while(i+1<C.length&&t>=C[i+1])i++;return i;};
const sz=y=>.32*(y-480)/570;
const DX=330,BAS=[577,743];                                   // the washstand, and the middle of its basin
const HOOK=[170,522],CS=.55;                                  // Jakob's hook, and the size of the coat
// put a walk (stepper.js) under somebody: body, feet, and any hand that was given a place (.w) go along. A hand with .w that is not moved like this stays behind in the air while its owner walks off
const carry=(p,g,o={})=>{p.x=(p.x||0)+g.x;p.y=g.y;p.legs={F:{...g.legs.F,x:g.legs.F.x+(o.f||0)},N:{...g.legs.N,x:g.legs.N.x+(o.n||0)}};for(const k of['armF','armN']){const a=p[k];if(a&&a.w)p[k]={...a,w:[a.w[0]+g.x,a.w[1]+(g.y-3)*.8]};}return p;};
const swing=(p,g0,k,t,per,ph0,a=16)=>{const z=sin((t-ph0)*Math.PI/per)*g0;if(k!=='F')p.armN={u:(p.armN.u||0)+a*z,f:(p.armN.f||0)+a*1.2*z,h:(p.armN.h||0)+a*z};if(k!=='N'&&p.armF&&!p.armF.w)p.armF={...p.armF,u:(p.armF.u||0)-a*z,f:(p.armF.f||0)-a*1.2*z,...(p.armF.h!==undefined?{h:p.armF.h-a*z}:{})};};
// ------------------------------------------------------------------ Jayden
// where the sandwich is just now, and the arm that puts Jayden's fingertip a hand's breadth from it, with one small jab
// The sandwich stays in one hand, his left. Facing right that is the far hand (arm `sand`: we see his fingers on the bread, the thumb is behind it).
// Facing left it is the near one, and we look at the same hand from the other side: palm up under the bread, thumb on our side of it, fingers behind. That is arm `sandN`: the drawn near arm (armNw) to the wrist, and the `grip` hand of handlib.json turned palm up
des.cfg.arms={...des.cfg.arms,sandN:{E:[470,915],W:[700,961],ew:40,parts:[]}};des.D.parts.armFr=JSON.parse(require('fs').readFileSync(__dirname+'/art/des.json')).parts.armFr;      // his far hand hangs loose, as in the other scenes
const GRIP=JSON.parse(require('fs').readFileSync(__dirname+'/art/handlib.json')).grip,GK=.76,GA=11.3*S.R+Math.atan2(GRIP.W[1]-GRIP.A[1],GRIP.W[0]-GRIP.A[0]),GM=(x,y)=>{const u=(x-GRIP.W[0])*GK,v=-(y-GRIP.W[1])*GK*mix(.76,1,sm(x,1545,1640)),c=cos(GA),n=sin(GA);return[700+u*c-v*n,961+u*n+v*c];};
des.D.parts.gripN={sil:GRIP.part.sil.map(q=>q.map(z=>GM(...z))),cols:GRIP.part.cols.map(([k,Q])=>[{'#fabf93':'#f3a56f','#d98f6c':'#d9805a','#a8603f':'#b8623c','#fcd9bf':'#f3a56f'}[k]||k,Q.map(q=>q.map(z=>GM(...z)))])};
const BRD=(x,y)=>rot([x,y],[826,806],9,[812,952]);           // where the bread is in that hand
// the bread by itself: the one in his other hand, with the side where the fingers were finished off (as in s12.js)
function loaf(W){const X=(a,b)=>[(a*1.087-30)/2.5+729.7,(b*1.087-30)/2.5+573.7];des.poly([X(385,185),X(455,175),X(476,250),X(470,470),X(440,560),X(250,572),X(300,470),X(385,430)],W,'#b07a45');
  des.within([X(-20,-10),X(500,-10),X(500,190),X(388,196),X(352,260),X(352,330),X(385,430),X(410,445),X(405,570),X(320,575),X(-20,640)],W,()=>des.part('handS',W));des.poly([X(380,190),X(446,190),X(452,330),X(430,452),X(300,462),X(300,300)],W,'#f1deae');des.line([X(466,180),X(476,255),X(471,460),X(445,556),X(320,573)],W,9);des.line([X(300,480),X(450,462)],W,7);des.line([X(330,515),X(448,496)],W,7,'#7f9f49');}
{const A0=Object.getPrototypeOf(des).arms,FAT=4.5,THUMB=[[1520,322],[1537,340],[1556,362],[1578,389],[1610,405],[1642,428],[1664,441],[1678,442],[1688,432],[1690,415],[1682,399],[1668,386],[1650,376],[1637,364],[1622,346],[1590,318]].map(q=>GM(...q)).map((q,i,Q)=>{const a=Q[Math.max(0,i-1)],b=Q[Math.min(Q.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]);return[q[0]-(b[1]-a[1])/l*FAT/2,q[1]+(b[0]-a[0])/l*FAT/2];});des.arms=function(k,front){const a=(this.p||{})['arm'+k]||{};if(k!=='N'||a.v!=='sandN')return A0.call(this,k,front);if(front)return;const A=this.arm.N,c=this.c;
  this.within([[150,600],[704,600],[694,1100],[150,1100]],A.fn,()=>this.part('armNw',A.fn));this.within([[691,800],[1000,700],[1000,1200],[688,1100]],A.hand,()=>{for(const q of des.D.parts.gripN.sil)this.line(q.concat([q[0]]),A.hand,FAT);this.part('gripN',A.hand);});this.line([[693,944],[691,984]],A.hand,8,'#f3a56f');
  c.save();this.trace([[[0,0],[2000,0],[2000,2000],[0,2000]],THUMB],A.hand);c.clip('evenodd');loaf((x,y)=>A.hand(...BRD(x,y)));c.restore();};}      // the bread goes in behind his thumb and in front of his fingers
const bread=(t,q=[800,700])=>{const[p,at]=desP(t);live(V,'des',p,t,1);des.set(null,S.spot('des',at),at.s);des.pose(p);return S.spot('des',at)(des.arm.F.hand(...q));};
const PTIP=[1060,660],PWR=[892,790],pointAt=(p,at,t)=>{const b=bread(cl(t,7.8,9.5)),j=sin(cl((t-8.35)/.34)*Math.PI),h=-64,g=inv('jayden',at,b[0]+27-6*j,b[1]+19-4*j),o=rot(PTIP,PWR,h);return[...ikd(jay,p,'F','point',[g[0]-(o[0]-PWR[0]),g[1]-(o[1]-PWR[1])]),h];};
const inJ=walk(jay,-582,[['F',12.02,-300],['N',12.38,0],['F',12.70,0]],.30),onJ=walk(jay,-430,[['N',48.72,-215],['F',49.10,0],['N',49.42,0]],.32);
// "you brought the sandwich?": his arm goes right up at it (depth/board4.png) and comes down again. the finger: arms folded round himself. "but he wasn't having a baby": an open hand
const SANDW=crew(jay,{F:[[0,'hang'],[7.12,'palm',.42,[0,-6,-6]],[7.54,'fist',.2],[7.74,'raise',.36],[8.34,'raise',.14,[-3,-6,-8]],[8.48,'raise',.2],[9.25,'fist',.3],[9.55,'palm',.24,[2,10,10]],[9.79,'hang',.62]]}),FINGER=crew(jay,{N:[[0,'armN'],[38.55,'foldN',.55],[46.1,'armN',.6]],F:[[0,'hang'],[38.55,'foldF',.55],[46.1,'hang',.6]]}),BABY=crew(jay,{F:[[0,'hang'],[53.85,'palm',.5,[2,4,4]],[54.75,'palm',.3,[-2,-6,-8]],[55.15,'palm',.35,[3,6,8]],[56.0,'hang',.65]]});
function jayP(t){const n=shot(t),[o,w]=V.lip('jay',t),e=em(V,'jay',t);let at,p;
  const base=(W)=>({...W,chest:2+e*3,sh:breath(t,1)*1.5,head:e*-3,armN:{u:4+breath(t)*.6,f:-6,h:-4},armF:dirs(jay,'F','rest',83,81+breath(t)*.7,82),face:{open:o,wide:w,smile:-.25,brow:.2+e*.4,lid:.03}});const RST=[83,81,82];
  if(n<=2){ // down the last step, and he stops there
    const s=.219,x0=775,y0=862,st_=n===2?-1:1;at={x:x0,y:y0,s,dir:st_};const DXs=-70/s,DYs=-50/s;const J=jay.J,D=J.legs.N.ank[0]-J.legs.F.ank[0];
    const step=(t0)=>{const u=cl((t-t0)/.40),e2=u*u*(3-2*u);return u<=0?{x:DXs,y:DYs,a:0,air:0}:u>=1?{x:0,y:0,a:0,air:0}:{x:DXs*(1-e2),y:DYs*(1-sm(u,.35,1))-34*sin(Math.PI*u),a:u<.4?20*sin(u/.4*Math.PI/2):mix(20,-8,sm(u,.4,.9)),air:1};};
    const f=n?{x:0,y:0,a:0}:step(.22),g=n?{x:0,y:0,a:0}:step(.70);const b=n?1:sm(t,.28,1.12);
    p=base({x:DXs*(1-b),y:DYs*(1-(n?1:sm(t,.45,1.05)))+6+(n?0:26*Math.exp(-(((t-.70)/.13)**2))+30*Math.exp(-(((t-1.2)/.14)**2))),hip:0});
    p.legs={F:{x:J.ank[0]+f.x+4,y:J.ank[1]+f.y,a:f.a},N:{x:J.ank[0]+D+g.x,y:J.ank[1]+J.ny+g.y,a:g.a,front:n>0||t<.76||t>.98}};
    // the smell reaches him
    const sn=trk(0,[[1.25,.35,1],[3.2,.5,.55],[5.4,.4,.2]])(t),dp=trk(0,[[4.75,.5,1],[7.6,.4,.2]])(t);
    p.head+=trk(0,[[.1,.4,5],[1.2,.35,-7],[2.0,.4,-2],[4.8,.5,7],[6.7,.4,3],[7.35,.35,-9],[9.7,.5,-6]])(t);p.chest+=trk(3,[[1.22,.4,-5],[3.2,.5,-1],[4.8,.5,2],[7.35,.4,-2]])(t);p.sh+=6*sn-6*dp;p.hair=trk(0,[[1.15,.25,6],[1.35,.5,0]])(t);
    p.face.brow+=.5*sn+.3*dp;p.face.worry=.5*sn+.7*dp;p.face.smile=-.3-.4*sn-.6*dp;
    p.face.gaze=looks([[0,.3,.8],[1.25,.4,0],[1.75,1,0],[3.2,1,.05],[4.85,.8,.55],[5.45,.9,.3],[6.3,.2,.1],[7.3,.8,-.9],[8.0,.55,-.1],[9.6,.8,-.9],[11.0,.5,-.2]])(t);p.face.lid=Math.max(.03,blink(t,[1.15,3.35,4.8,6.25,8.6,10.9]));
    if(n===2){SANDW(p,t,breath(t));p.face.smile=trk(-.7,[[7.4,.3,-.6],[10.0,.5,-.35]])(t);p.face.brow=trk(.5,[[7.4,.3,1]])(t);}
    return[p,at];}
  if(n===3){at={x:978,y:985,s:sz(985)*.867,dir:1};p=base(weight([[13.5,.9,10],[17.6,.9,-8]])(t));p.legs=stand(jay,{f:6,n:-6});p.armF={v:'hang'};if(t<13.1)step(p,inJ,t,{f:6,n:-6});p.chest+=trk(1,[[12.6,.6,4],[17.0,.6,-1]])(t);p.head+=trk(0,[[12.5,.5,3],[14.7,.5,6],[17.2,.5,-2],[20.1,.35,2]])(t);p.face.gaze=looks([[11,.9,.2],[13.4,1,.55],[15.2,.9,0],[17.4,1,.5],[20.15,.7,.1]])(t);p.face.worry=.7;p.face.brow=.45;p.face.smile=-.4;p.face.lid=Math.max(.04,blink(t,[12.9,15.6,18.3,20.6]));return[p,at];}
  if(n>=4&&n<=6){at={x:1005,y:985,s:sz(985)*.867,dir:-1};p=base(weight([[22.6,.9,10],[28.2,.5,18],[29.3,.5,6]])(t));p.legs=stand(jay,{f:6,n:-6});p.chest+=trk(2,[[22.4,.7,5],[28.15,.45,10],[29.15,.45,0]])(t);p.head+=trk(0,[[22.4,.6,4],[28.1,.4,9],[29.15,.4,-5]])(t);p.face.gaze=looks([[19,.2,-.3],[20.35,.7,-.2],[20.75,.95,-.1],[21.2,.9,0],[22.6,.95,.7],[24.4,.9,0],[27.9,.9,.2],[28.2,.95,1],[29.12,1,-.35]])(t);p.face.brow=trk(.2,[[28.3,.3,.9],[29.15,.3,1.25]])(t);p.face.worry=trk(.3,[[28.3,.4,.8]])(t);p.face.smile=trk(-.45,[[28.3,.4,-.7]])(t);p.face.lid=Math.max(.02,blink(t,[23.1,29.1]));return[p,at];}
  if(n<=8){at={x:975,y:985,s:sz(985)*.867,dir:-1};p=base(weight([[32.5,.9,-8],[37.6,.9,10],[44.5,.9,-6]])(t));p.legs=stand(jay,{f:6,n:-6});p.chest+=trk(1,[[33,.7,3],[38.6,.5,-4],[42.5,.7,2],[46.3,.5,5]])(t);p.head+=trk(0,[[32.4,.5,3],[35.2,.5,-1],[38.55,.35,-6],[40.4,.5,2],[46.2,.5,8]])(t);p.sh+=trk(0,[[38.55,.3,14],[39.8,.6,0]])(t);p.face.gaze=looks([[30,1,0],[30.85,.9,-.1],[32.4,1,0],[38.3,1,.35],[40.5,.95,0],[42.1,1,0],[46.4,.9,.75]])(t);p.face.brow=trk(.2,[[38.5,.25,1.1],[40.4,.5,.4],[46.2,.5,.7]])(t);p.face.worry=trk(.2,[[38.5,.3,.9],[46.2,.5,1]])(t);p.face.smile=trk(-.4,[[38.5,.3,-.7]])(t);FINGER(p,t,breath(t)*.6);p.face.lid=Math.max(.02,blink(t,[31.6,34.7,38.45,41.2,43.6,46.15]));return[p,at];}
  at={x:872,y:978,s:sz(978)*.867,dir:-1};p=base(weight([[49.6,.9,8],[54.0,.5,16],[56.2,.8,4],[59.95,.4,-14]])(t));p.legs=stand(jay,{f:6,n:-6});p.armF={v:'hang'};if(t<49.7)step(p,onJ,t,{f:6,n:-6});
  p.chest+=trk(2,[[50.2,.7,-1],[53.85,.45,7],[56.1,.6,2],[59.95,.35,-5]])(t);p.head+=trk(3,[[48.2,.5,6],[51.9,.5,0],[53.85,.4,-3],[54.8,.4,3],[56.1,.5,-2],[57.6,.5,3],[59.95,.3,-10]])(t);
  if(t>53.5)BABY(p,t,breath(t));
  p.face.gaze=looks([[47,1,.1],[48.5,1,.5],[51.7,.9,-.1],[53.5,1,0],[55.9,1,-.05],[59.95,.7,-1]])(t);p.face.brow=trk(.4,[[51.6,.4,.8],[53.9,.3,1],[56.1,.5,.7],[59.95,.2,1.2]])(t);p.face.worry=trk(.8,[[53.9,.4,.6]])(t);p.face.smile=-.6;p.face.lid=Math.max(.02,blink(t,[49.6,52.4,55.95,58.3,59.9]));return[p,at];}
// ------------------------------------------------------------------ Des and his sandwich
const FINX=(()=>{const p=old.P(9);return p.legs.F.x-626;})();
function eat(tt){const q=old.P(tt);q.x-=FINX;q.armF={v:q.bitten?'sand':'whole',w:[q.armF.w[0]-FINX,q.armF.w[1]],h:q.armF.h};return q;}
const hold=(t,dx=0,dy=0,h=0)=>({v:'sand',w:[840+dx,900+dy+4*breath(t)],h:4+h});
const near=(p,t)=>{p.armN={v:'sandLow',u:breath(t)*.5,f:breath(t)*.9,h:breath(t,1)*.9};p.armF={v:'hang',u:breath(t,2)*.5,f:breath(t,2)*.7,h:breath(t,2)*.7};return p;};      // depth/coat.png: the sandwich hangs in his near hand
// he leaves the washstand to its owner, goes round behind it, and finds the coat; later he backs off to make room
const WD=(1-.0)/1,toCoat=(()=>{const s=sz(962);return walk(des,0,[['F',28.42,400],['N',28.86,800],['F',29.30,1200],['N',29.74,1590],['F',30.14,1775]],.36);})(),inD=walk(des,-536,[['N',12.06,-250],['F',12.44,0],['N',12.78,0]],.31);
const COATH=crew(des,{F:[[0,'reach',0,[4,12,14]],[30.45,'reach',.5],[32.9,'reach',.7,[3,8,10]],[40.3,'hang',.6]]});
const TURN=47.94,goD=walk(des,0,[['F',47.50,330],['N',47.90,700],['F',48.30,1000]],.34),offD=walk(des,624,[['F',48.16,420],['N',48.52,170],['F',48.88,0],['N',49.22,0]],.30,true);
function desP(t){const n=shot(t),[o,w]=V.lip('des',t),e=em(V,'des',t);let at,p;const Ld=stand(des,{f:10,n:-8});
  if(n<=2){at={x:640,y:772,s:.2526,dir:1};const c0=n<1?0:1;p=eat(cl(t-2.59,2.5,8.0));p.armF.v='sand';
    if(n===0){p=eat(2.55);p.armF={v:'sand',w:[838,880+6*breath(t)],h:6};p.head=trk(2,[[1.6,.5,5],[3.8,.4,1]])(t);const c=chew(t,trk(.9,[[3.9,.4,.3]])(t));p.face={lid:Math.max(.12,blink(t,[.9,3.3])),gaze:looks([[0,.7,.6],[1.5,1,.35],[3.85,.95,.1]])(t),brow:.4,smile:.5,...c};}
    if(t>8.6){const k=sm(t,8.6,9.2),q={...p,chest:trk(1,[[9.7,.4,-3],[10.9,.6,1]])(t)+e*2,head:trk(1,[[9.0,.4,5],[9.7,.35,-2],[10.9,.5,7]])(t)-e*3,armF:{v:'sand',w:[trk(858,[[9.6,.45,900],[10.9,.6,862]])(t),trk(826,[[9.6,.45,770],[10.9,.6,812]])(t)],h:trk(0,[[9.6,.45,12],[10.9,.6,2]])(t)},face:{lid:Math.max(.05,blink(t,[9.35,11.0])),gaze:looks([[8,1,.55],[9.1,.7,.8],[9.7,1,.5],[10.95,.75,.75]])(t),brow:trk(.5,[[9.6,.3,.9],[10.9,.5,.5]])(t),smile:1,open:o*34,wide:w,jaw:o*16}};p=lerp(p,q,k);p.armF.v='sand';}
    {const d=trk(0,[[6.95,.55,1,.4],[9.5,.45,0]])(t);p.armF={...p.armF,w:[mix(p.armF.w[0],880,d),mix(p.armF.w[1],860,d)]};}
    p.legs=Ld;fit(des,p);return[p,at];}
  const calm=()=>({legs:Ld,chest:1+e*2.5,sh:breath(t)*1.5,head:e*-3,armN:{u:3+breath(t,1)*.6,f:-4,h:-4},armF:hold(t),face:{open:o*34,wide:w,jaw:o*16,smile:.3,brow:.3+e*.4}});
  if(n===3){at={x:835,y:962,s:sz(962),dir:1};p={...calm(),...weight([[14.6,.9,-10],[19,.9,8]])(t)};const c=chew(t,trk(.8,[[13.4,.8,0]])(t));p.head+=trk(1,[[13.6,.7,5],[17.2,.6,1]])(t);Object.assign(p.face,c,{gaze:looks([[11,1,.1],[13.5,1,.5],[17,1,.1],[20.1,.8,.1]])(t),lid:Math.max(.08,blink(t,[12.4,14.9,18.8])),smile:trk(.2,[[12.3,.5,-.4]])(t),worry:trk(0,[[12.6,.6,.8]])(t)});p.armF=SAND(des,0,trk(0,[[13.4,.8,1]])(t),t);if(t<13.0)step(p,inD,t,{f:10,n:-8,F:false});return[p,at];}
  if(n<=6){at={x:862,y:952,s:sz(952),dir:-1};p={...calm(),...weight([[23,.9,8]])(t)};Object.assign(p.face,{gaze:looks([[19,-.3,-.3],[20.3,.3,-.25],[20.85,1,-.1],[21.5,1,.35],[24.6,.9,.1],[27.6,1,.1]])(t),lid:Math.max(.08,blink(t,[22.3,24.6,27.9])),worry:.6,smile:-.2});near(p,t);
    if(t>28.0){p.x=0;p.y=0;p.hip=0;p.chest=1;p.head=2;p.armF={v:'hang'};step(p,toCoat,t);}return[p,at];}
  if(n===7){ // he has found the coat: he faces it with the sleeve between his fingers (depth/coat.png), and listens over his shoulder
    at={x:382,y:1012,s:sz(1012),dir:-1};p={...calm(),...weight([[30.45,.7,8],[33.0,.8,-4],[40.3,.6,-12]])(t)};near(p,t);COATH(p,t,breath(t)*.7);p.armN={v:'sandLow',u:breath(t)*.5,f:breath(t)*.9,h:breath(t,1)*.9};
    p.chest+=trk(3,[[30.75,.5,6],[32.3,.6,2],[38.5,.4,-2],[40.35,.45,1]])(t);p.head+=trk(8,[[30.7,.4,-3],[32.6,.5,5],[35.6,.6,8],[38.55,.35,-3],[40.35,.4,-6]])(t);p.sh+=trk(0,[[38.55,.3,12],[39.8,.6,0]])(t);
    p.face.gaze=looks([[30,1,.35],[30.72,-.75,0],[32.6,.9,.2],[34.4,-.7,.1],[36.4,.8,.5],[38.4,-.75,.1],[40.2,-.85,-.05]])(t);p.face.brow=trk(.5,[[30.75,.3,.8],[33,.5,.35],[38.5,.25,1.1],[40.35,.3,.8]])(t);p.face.worry=trk(.2,[[38.5,.3,.8]])(t);p.face.smile=trk(-.1,[[38.5,.3,-.6]])(t);p.face.lid=Math.max(.05,blink(t,[30.68,34.3,37.1,40.15]));return[p,at];}
  if(n===8){at={x:396,y:1012,s:sz(1012),dir:1};p={...calm(),...weight([[43.5,.9,-8]])(t)};near(p,t);p.chest+=trk(3,[[42.6,.7,1]])(t);p.head+=trk(2,[[42.6,.5,0],[44.9,.6,6]])(t);p.face.gaze=looks([[41,1,0],[45.2,.6,.7]])(t);p.face.brow=trk(.6,[[42.6,.6,.4]])(t);p.face.worry=trk(.5,[[44.8,.5,.9]])(t);p.face.smile=-.6;p.face.lid=Math.max(trk(.05,[[45.0,.5,.25]])(t),blink(t,[43.2,46.4]));return[p,at];}
  // he goes round behind the washstand as Semmelweis comes round the front of it, turns while the doctor is between us and him, and backs off to make room
  const pre=t<TURN;at=pre?{x:396,y:955,s:sz(955),dir:1}:{x:728,y:955,s:sz(955),dir:-1};p={...calm(),...weight([[50.4,.9,8],[59.95,.4,-12]])(t)};near(p,t);if(t<49.6){p.x=0;p.y=0;p.hip=0;step(p,pre?goD:offD,t,pre?{}:{f:10,n:-8});}
  p.head+=trk(5,[[51.8,.5,2],[56.4,.6,4],[59.95,.3,-9]])(t);p.chest+=trk(0,[[59.95,.35,-5]])(t);Object.assign(p.face,{gaze:looks([[47,1,.1],[47.62,.5,.5],[47.95,1,.1],[48.7,1,.4],[51.9,1,0],[53.9,.9,.2],[56.2,1,0],[59.95,.8,-.9]])(t),lid:Math.max(.1,blink(t,[48.7,51.3,54.9,57.7,59.9])),worry:.9,smile:-.6,brow:trk(.5,[[59.95,.2,1.1]])(t)});return[p,at];}
// ------------------------------------------------------------------ Mate
const inM=walk(mate,-2390,[['F',11.98,-2060],['N',12.31,-1650],['F',12.64,-1230],['N',12.97,-810],['F',13.30,-400],['N',13.64,0],['F',13.98,0]],.29),onM=walk(mate,-405,[['F',48.90,-200],['N',49.28,0],['F',49.62,0]],.32);
function mateP(t){const n=shot(t),e=em(V,'mate',t);let at;const p={x:0,y:6,chest:3+e*3,head:4-e*5,legs:stand(mate),armN:{v:'book',u:-3,f:-10},armF:{u:6,f:26},lv:{t,wind:.45,droop:.2,bloom:0,kick:0},face:{gaze:[.9,.2],lid:.08,low:0,worry:.2,big:1}};
  if(n<=2){at={x:505,y:700,s:.2526*.877,dir:1};p.lv.droop=trk(0,[[1.4,.7,.5]])(t);p.face.gaze=looks([[0,.8,.7],[1.6,1,.2],[4.0,1,.1],[7.6,.8,.35]])(t);p.face.lid=Math.max(.1,blink(t,[1.5,4.2,8.1]));p.x=trk(0,[[1.4,.6,-10]])(t);p.head+=trk(0,[[1.4,.5,-6],[4.1,.6,2]])(t);}
  else if(n===3){at={x:1120,y:952,s:sz(952)*.877,dir:1};const W=weight([[13.2,.9,8],[19.7,.6,14]])(t);Object.assign(p,W);if(t<14.2)step(p,inM,t,{N:false,F:false});p.chest+=trk(0,[[19.3,.5,5]])(t);p.head+=trk(0,[[14.8,.7,4],[19.9,.4,-6]])(t);p.lv.droop=trk(.2,[[13,1,.55],[19.9,.5,-.1]])(t);p.face.gaze=looks([[11,1,.2],[13.6,1,.6],[16.6,1,.1],[19.6,1,-.35]])(t);p.face.worry=trk(.2,[[13,.8,.7],[19.8,.5,.3]])(t);p.face.lid=Math.max(.1,blink(t,[12.2,15.1,17.8,19.7]));}
  else if(n<=6){at={x:1142,y:958,s:sz(958)*.877,dir:-1};p.lv.droop=trk(-.1,[[21.4,.9,.35]])(t);p.face.gaze=looks([[19,-.7,-.35],[20.2,.2,-.35],[20.5,.9,-.3],[21.5,1,.35],[28.9,1,.05]])(t);p.face.worry=trk(.5,[[21.5,.8,.2]])(t);p.chest+=trk(4,[[20.1,.4,8],[21.2,.7,0]])(t);p.head+=trk(-4,[[20.1,.35,-9],[21.2,.6,0]])(t);p.face.lid=Math.max(.1,blink(t,[21.25,23.9,28.8]));}
  else if(n<=8){at={x:1105,y:958,s:sz(958)*.877,dir:-1};p.lv.droop=trk(.2,[[38.5,.4,.8],[41,1,.4]])(t);p.lv.kick=0;p.face.gaze=[1,.1];p.face.worry=.6;p.face.lid=Math.max(.1,blink(t,[31.3,35.9,40.0,44.2]));p.head+=trk(0,[[34,.8,4],[38.5,.4,-6],[40.5,.7,2]])(t);}
  else{at={x:1010,y:955,s:sz(955)*.877,dir:-1};if(t<49.9)step(p,onM,t,{N:false,F:false});p.lv.droop=trk(.5,[[59.95,.4,-.3]])(t);p.face.gaze=looks([[47,1,.3],[59.95,.9,-.6]])(t);p.face.worry=.7;p.face.lid=Math.max(.1,blink(t,[50.6,54.4,59.9]));p.head+=trk(3,[[59.95,.35,-8]])(t);}
  return[p,at];}
// ------------------------------------------------------------------ Semmelweis
// a habit, not a wash: palms, water, palms, one lazy rub of the back of one hand, a rinse, and that is it
const rub=trk(0,[[21.72,.3,1.75],[22.7,.4,1.35],[23.0,.25,.2],[23.85,.3,1.5],[24.7,.3,.1],[25.62,.2,1.25],[26.42,.2,0],[27.2,.2,1.3],[27.55,.2,0]]),PH=(()=>{const a=[0];for(let i=1;i<48*8;i++)a.push(a[i-1]+Math.max(0,rub(21.3+i/48))/48);return t=>{const x=cl((t-21.3)*48,0,a.length-2),i=Math.floor(x);return mix(a[i],a[i+1],x-i);};})();
// how far his hands are down in the water. down there they part, and the hold changes where nobody can see it
const deep=trk(1,[[21.34,.5,0,.9],[23.05,.4,1,.9],[23.62,.45,0,.9],[24.85,.4,1,.9],[25.22,.5,0,.9],[26.4,.36,1,.9],[26.98,.5,0,.92]]);
const outT=trk(0,[[27.05,.75,1,.92]]),openT=trk(0,[[27.52,.4,1,.9]]);        // hands come out of the water, then away from each other
const flick=t=>[28.12,28.36].reduce((m,q,i)=>{const u=t-q;return m+(u<0?0:(1-.25*i)*Math.exp(-u*9)*sin(cl(u/.05)*Math.PI/2)*cos(u*16));},0);
function washP(t,at,p){const m=cl(rub(t)/1.3),d=cl(deep(t),0,1.05),L=cl(outT(t)),O=cl(openT(t)),b=inv('semm',at,BAS[0],BAS[1]),k=t>=25.05&&t<26.62?'over':'palm',q=scrub(k,PH(t)-.2,m),A_=16+11*d+5*L,sw=sin(t*7.5)*d;
  const up=1-d,F=flick(t),v=(i,s_)=>i.map(z=>z&&z.map((w,j)=>j?w:w));
  // near hand leads; in the water they swish past each other
  const n=q.n.map((w,i)=>w*up+[-8+9*sw,-6-5*sw,-5+4*sw][i]*d+[-30,-8,-9][i]*O+[4,24,38][i]*F),SL=slip(k,d,sw),f=q.f.map((w,i)=>w*up+SL[i]+[26,-18,-15][i]*O+[4,20,32][i]*F);
  const fold=k==='over'?24:26,sp=(g,s_)=>g&&g.map((z,i)=>z&&[z[0]*up+(i<4?(1.5-i)*-3.4*O*s_:-8*O*s_+(s_>0?fold*sm(d,.35,.9):0)),z[1]*up+.06*O,z[2]*up+6*F]);
  return grip(k,{x:b[0]-mix(118,k==='over'?66:34,d)-10*L,y:b[1]-mix(k==='over'?132:108,k==='over'?-60:-80,d)-62*L-3*Math.abs(q.n[0]/17),a:A_,n,f,fn:sp(q.fn,1),ff:sp(q.ff,-1)});}
const SHEET=[1372,772],pullT=()=>0;      // he leaves the sheet alone now: no drawing has him with a hand on it
const RUN0=60.45;
// he walks round in front of the washstand to the coat while Des backs off behind it, so nobody just swaps sides
const CROSS=1480,crossOver=walk(semm,0,[['N',47.24,330],['F',47.60,720],['N',47.96,1110],['F',48.32,CROSS],['N',48.64,CROSS]],.34);
// to the washstand from the far end, while Mate asks; and a step back from it when he is done
const toBowl=walk(semm,-2038,[['F',19.70,-1560],['N',20.02,-1040],['F',20.35,-520],['N',20.68,-110],['F',21.00,0],['N',21.30,0]],.29),fromBowl=walk(semm,334,[['N',30.50,120],['F',30.88,0],['N',31.2,0]],.30,true);
const {acts,reach}=require('./semmacts'),ACT5=acts([[0,'fold'],[3.55,'hang',.55],[6.0,'fold',.7],[12.3,'palmF',.6],[14.6,'palms',.6],[16.9,'fold',.7],[19.1,'hang',.45],[30,'hang',.1],[32.3,'palmF',.55],[34.4,'hang',.65],[36.7,'show',.55],[40.1,'hang',.7],[41.95,'ring',.5],[43.3,'palmF',.45],[43.95,'fold',.6],[46.35,'hang',.5],[51.9,'palmF',.6],[54.2,'fold',.7],[56.9,'palms',.8],[59.75,'hang',.35]]);
const OFF5=walk(semm,0,[['F',60.72,360],['N',61.02,800],['F',61.32,1240],['N',61.62,1680],['F',61.92,2120],['N',62.22,2560]],.27);
function semmP(t){const n=shot(t),[o,w]=V.lip('semm',t),e=em(V,'semm',t);let at,p={legs:stand(semm,{f:6,n:-4}),chest:2+e*3,sh:breath(t,2)*2,head:2-e*3,coat:0,armN:{u:2+breath(t)*.7,f:-3,h:-2},armF:{u:-3,f:-2},face:{open:o*.95,wide:w,smile:-.35,brow:.1+e*.45,worry:.5,lid:.12,gaze:[.8,0]}};
  if(n<=2){at={x:1235,y:1004,s:sz(1004)*.985,dir:-1};Object.assign(p,weight([[2.9,.7,-10]])(t));p.head+=trk(4,[[2.8,.45,-3],[4.7,.6,5]])(t);p.chest+=trk(2,[[2.8,.5,-2]])(t);p.face.gaze=looks([[0,.3,.7],[2.4,1,.05],[4.95,.7,.6]])(t);p.face.lid=Math.max(.12,blink(t,[2.35,4.9]));p.y=1;ACT5(p,t,{b:breath(t)});return[p,at];}
  if(n===3){at={x:1258,y:1012,s:sz(1012)*.985,dir:1};const q=pullT(t),k=trk(0,[[12.1,.6,1,.9],[19.14,.36,.0]])(t);Object.assign(p,weight([[12.2,.7,16],[17.0,.8,6],[19.15,.4,-10]])(t));p.y+=14*k;p.chest+=trk(1,[[12.1,.6,10],[16.9,.8,6],[19.15,.4,-1]])(t);p.head+=trk(3,[[12.1,.6,8],[15.0,.7,5],[17.1,.8,9],[19.2,.36,-5]])(t);
    p.y=1;p.chest*=.6;ACT5(p,t,{b:breath(t)});
    p.face.gaze=looks([[11,.7,.9],[14.1,.95,.4],[15.0,.7,.95],[17.2,.6,1],[19.22,.2,-.1],[19.36,-.8,.1]])(t);p.face.lid=Math.max(trk(.2,[[17.1,.5,.42],[19.2,.25,.1]])(t),blink(t,[13.6,16.3,18.6,19.24]));p.face.worry=.6;return[p,at];}
  if(n<=6){at={x:694,y:1000,s:sz(1000)*.985,dir:-1};const a=(PH(t)-.2)*2*Math.PI,D=cl(deep(t),0,1.05),m=cl(rub(t)/1.3)*(1-.55*cl(D)),r=sin(a)*m,r2=sin(a-1)*m,L=cl(outT(t)),O=cl(openT(t)),wp=trk(0,[[28.50,.62,1]])(t);
    // he bends over the bowl and his two drawn arms go with him: the body brings the hands to the water, the arms only rub
    p.hip=2+2.5*D;p.chest=8+7*D-trk(0,[[27.2,.6,4],[28.5,.6,8]])(t);p.x=0;p.y=0;const b=inv('semm',at,BAS[0]+mix(5,3,D),BAS[1]+mix(-15,15,D)-25*L);W5.over(semm,p,b,D);
    p.x*=1-wp*.55;p.y=mix(p.y,12,wp)+2.5*Math.abs(cos(a))*m;p.chest+=r*1.6;p.sh+=r2*3;p.head=trk(8,[[21.8,.5,4],[24.2,.5,8],[27.8,.5,3],[28.5,.4,9],[29.5,.5,1]])(t)-e*3+2*D;
    const w=1-sm(t,20.62,21.10),wx=1-sm(t,20.74,21.20),G5={chest:3,head:-1,armN:{},armF:{}};if(t<21.5){toBowl.dress(G5,t);for(const k of['x','y','hip','chest','head'])p[k]=mix(p[k],G5[k]||0,k==='x'?wx:w);p.legs=G5.legs;}
    const q={r,r2,d:D-3.4*(1-sm(t,20.96,21.28)),o:O,f:flick(t)};
    // p.arms: the same again when breathing and swaying have moved his shoulders, or the hands would slide off each other
    if(t<21.3)p.arms=()=>W5.change(semm,p,(t-20.50)/.62,q,G5.armN,G5.armF);      // they come up over the rim in the last step and go straight down into the water
    // two shakes over the bowl, then he wipes them down his coat, which is the coat he has just been downstairs in: the drawn hanging arms, two strokes
    else if(wp>.004){const go=trk(0,[[29.05,.24,1,.95],[29.30,.22,.1,.95],[29.54,.26,1,.95],[29.84,.4,0,.95]])(t);p.arms=()=>W5.change(semm,p,(t-28.50)/.55,q,{u:-3*go,f:-15*go,h:-9*go},{u:-2*go,f:-13*go,h:-8*go},true);p.sh+=3*sin(cl(go)*Math.PI);}
    else p.arms=()=>W5.wash(semm,p,q);
    p.arms();
    p.coat=r*.10;p.face.gaze=looks([[19,.95,.45],[20.9,.8,.9],[22.5,1,.3],[24.3,.75,.95],[28,.8,.8],[28.6,.3,.95],[29.55,.9,0]])(t);p.face.lid=Math.max(trk(.28,[[22.5,.3,.14],[24.3,.3,.28],[28,.3,.24],[29.5,.3,.12]])(t),blink(t,[22.4,24.2,29.5]));return[p,at];}
  if(n<=8){at={x:790,y:1000,s:sz(1000)*.985,dir:-1};Object.assign(p,weight([[32.0,.8,8],[35.6,.9,-8],[40.0,.8,6],[43.4,.9,-8]])(t));
    p.chest+=trk(1,[[32.2,.6,4],[35.2,.6,0],[37.3,.5,5],[40.0,.7,1],[42.0,.6,-1],[45.4,.7,5]])(t);p.head+=trk(0,[[30.9,.4,-3],[32.3,.5,5],[33.4,.5,0],[35.0,.6,3],[37.3,.5,8],[39.6,.6,3],[42.1,.5,-2],[43.6,.6,2],[45.3,.7,11]])(t);
    // "it caught Jakob's finger": he shows it on his own hand (depth/showme.png). "barely a scratch": this big
    p.y=1;ACT5(p,t,{b:breath(t)});if(t<31.5)fromBowl.dress(p,t,{N:t<30.1?undefined:undefined});if(t>46.86)crossOver.dress(p,t);
    p.face.gaze=looks([[30,.9,.3],[30.9,1,0],[32.4,.95,.15],[33.5,.9,0],[35.3,.7,.6],[36.6,1,0],[37.6,.6,.95],[39.4,1,.05],[42.2,1,0],[43.9,.6,.4],[45.4,.5,1]])(t);p.face.worry=trk(.5,[[45.2,.6,.95]])(t);p.face.lid=Math.max(trk(.12,[[45.4,.5,.42]])(t),blink(t,[30.8,33.3,36.5,39.3,41.6,43.8,45.3]));p.face.brow=.15+e*.4;return[p,at];}
  if(n<=10){ // at the coat. he straightens the glasses, and then he hears it
    at={x:362,y:1004,s:sz(1004)*.985,dir:-1};Object.assign(p,weight([[48.2,.8,14],[51.6,.9,6],[57.0,1.2,-10]])(t));p.y=1;ACT5(p,t,{b:breath(t)});if(t<49.2){const q={chest:0,armN:{},armF:{}};crossOver.dress(q,t);p.x=q.x-CROSS;p.y=q.y;p.legs={F:{...q.legs.F,x:q.legs.F.x-CROSS},N:{...q.legs.N,x:q.legs.N.x-CROSS}};p.chest+=q.chest;p.hip=q.hip;p.coat=q.coat;p.coaty=q.coaty;p.armN=q.armN;p.armF=q.armF;}const g=GL(t),h=inv('semm',at,g[0],g[1]);const k=trk(0,[[48.42,.58,1,.88],[51.3,.9,.0]])(t);
    p.chest+=trk(4,[[48.25,.6,8],[51.0,.8,3],[56.2,1.0,-3]])(t);p.head+=trk(3,[[48.2,.6,8],[51.0,.7,3],[53.0,.6,6],[55.9,.7,-2],[57.8,.9,7]])(t);
    const nd=trk(0,[[48.95,.5,1],[49.75,.5,.55]])(t),hw=trk(-12,[[48.95,.5,-26],[49.75,.5,-17]])(t),own=trk(0,[[57.75,.9,1,.92]])(t);
    // the pointing arm is a whole drawing too (showN); its fingertip pushes the glasses straight
    if(k>.004){const {one}=require('./semmacts'),r=reach(semm,p,'N','showN',[h[0]-6*nd,h[1]+10-9*nd]);if(k<.42||t>51.3&&k<.42)p.armN={...one('N',undefined,'showN',Math.min(k,.41)),...(k<.05?{}:{})};else{const z=cl((k-.42)/.58),b=one('N',undefined,'showN',.42+.58*z);p.armN={v:'showN',u:r.u*z+b.u,f:r.f*z+b.f,h:r.h*z+b.h};}}
    p.face.gaze=looks([[47,.8,.5],[50.9,.95,.35],[52.2,.6,.8],[55.6,.2,.2],[56.4,-.6,0],[57.8,.6,.95],[59.2,.6,.9]])(t);p.face.worry=trk(.7,[[56.0,.8,1.1]])(t);p.face.brow=trk(.1,[[55.8,.8,.75]])(t)+e*.3;p.face.lid=Math.max(trk(.24,[[55.8,.5,.0],[57.4,.8,-.1]])(t),blink(t,[48.1,50.8,53.2,55.5,57.55]));return[p,at];}
  // "Doctor! She can't wait!"
  at={x:345,y:1040,s:sz(1040)*.985,dir:1};p.x=0;p.y=0;p.armN={};p.armF={};ACT5(p,t,{b:breath(t)});p.chest=trk(3,[[59.92,.3,-5],[60.35,.45,5]])(t);p.head=trk(2,[[59.92,.25,-9],[60.5,.5,-3]])(t);p.sh+=trk(0,[[59.9,.25,12],[60.4,.5,0]])(t);OFF5.dress(p,t);
  p.face.gaze=[.9,-.6];p.face.brow=.9;p.face.worry=.7;p.face.lid=Math.max(-.12,blink(t,[59.9]));return[p,at];}
// where he pulls the sheet, where the cuff hangs, where the glasses are
const pullOff=t=>{const q=pullT(t);return[-15*q,5*q];};
const swT=t=>{let a=0;for(const [q,m]of[[30.6,1.6],[33.2,-1.0],[48.95,1.0],[49.4,-.8]])if(t>q)a+=m*Math.exp(-(t-q)*.75)*sin((t-q)*3.0);return a+(t>30.2&&t<47.3?.6:0);};
const liftT=trk(0,[[30.5,.5,.45],[32.9,.7,.2],[40.3,.5,0]]);
const PULL=t=>[24*liftT(t),-22*liftT(t)],CUF=t=>[HOOK[0]+(1165-983)*CS+PULL(t)[0],HOOK[1]+(700-190)*CS+PULL(t)[1]];
const GL=t=>[HOOK[0]+(1085-983)*CS,HOOK[1]+(470-190)*CS];
const strT=trk(0,[[49.0,.8,1,.92]]);
// ------------------------------------------------------------------ the room
function lamp(c,t){const a=.9*sin(t*1.05)+.35*sin(t*1.9+1);c.save();c.translate(1118,86);c.rotate(a*S.R);c.translate(-1118,-86);const f=.5+.3*sin(t*9.1)+.2*sin(t*14.7+1);c.fillStyle='rgba(255,206,110,'+(.10+.04*f)+')';c.beginPath();c.ellipse(1118,272,96+4*f,86+4*f,0,0,7);c.fill();Y.tint=LT;Y.layer(c,'lamp',t);Y.tint=RT;const h=26+7*f,x=1118+2*sin(t*7.3);c.fillStyle='#ffe08a';c.beginPath();c.moveTo(1109,288);c.bezierCurveTo(1101,270,x-4,266,x,288-h-8);c.bezierCurveTo(x+4,266,1135,270,1127,288);c.closePath();c.fill();c.fillStyle='#fff6d6';c.beginPath();c.ellipse(1118,281,5,8,0,0,7);c.fill();c.restore();}
function light(c,t){let g=c.createRadialGradient(1118,380,60,1118,560,1150);g.addColorStop(0,'rgba(255,205,120,.20)');g.addColorStop(.45,'rgba(255,190,110,.06)');g.addColorStop(.62,'rgba(20,22,40,.10)');g.addColorStop(1,'rgba(12,14,30,.52)');c.fillStyle=g;c.fillRect(-300,-300,2600,1800);c.fillStyle='rgba(255,214,140,.10)';c.beginPath();c.ellipse(1105,985,430,74,0,0,7);c.fill();c.fillStyle='rgba(205,225,240,'+(.10+.02*sin(t*.4))+')';c.beginPath();[[1148,432],[1222,432],[1330,760],[1040,760]].forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.fill();}
function motes(c,t){for(let i=0;i<20;i++){const s=(i*.618)%1,x=520+((s*900+t*(4+5*s)+16*sin(t*.4+i))%900),y=330+(((i*.377)%1)*560+16*sin(t*.5+i*2)-t*(2+s*3)+5600)%560;c.fillStyle='rgba(255,238,200,'+(.16+.14*sin(t*.7+i*3))+')';c.beginPath();c.arc(x,y,1+s*1.1,0,7);c.fill();}}
function drawSheet(c,t){const o=t>=C[3]?pullOff(t):[0,0],ws=t>=C[3]?1-.75*sm(pullT(t),0,1):1;for(const [col,Q]of Y.L.sheet){c.fillStyle=S.tinter([.86,.88,.95])(col);c.beginPath();for(const f of Q){for(let i=0;i<f.length;i+=4){const x=f[i],y=f[i+1],d=Math.exp(-(((x-SHEET[0])/110)**2)-(((y-SHEET[1])/70)**2)),X=x+o[0]*d+ws*3*sin(y*.09)*Math.exp(-(((x-1400)/60)**2)),Z=y+o[1]*d+sm(y,800,850)*1.4*sin(t*1.1+x*.02);i?c.lineTo(X,Z):c.moveTo(X,Z);}c.closePath();}c.fill('evenodd');}}
const greyT=trk(0,[[23.5,3.2,1,.95]]);
// rings on the water, from where his fingers go in
function rings(c,t){const m=cl(rub(t)/1.4);c.save();c.beginPath();c.ellipse(BAS[0],BAS[1]+2,60,9.6,0,0,7);c.clip();for(let i=0;i<4;i++){const T=1.05,u=((t+i*T/4)%T)/T,a=(1-u)*(t<27.2?.25+.6*m:.55*(1-sm(t,28.2,29.6)));if(a<.03)continue;c.lineWidth=.9*(1-.5*u);c.strokeStyle=K.hexmix('#f2fbfb','#b9b8b2',greyT(t));c.globalAlpha=a;c.beginPath();c.ellipse(BAS[0]-8,BAS[1]+4,9+50*u,1.8+8*u,0,0,7);c.stroke();}c.restore();}
// the water climbs for a moment where the hands go in
const HUMP=t=>[23.3,25.1,26.6].reduce((m,q)=>m+6.5*Math.exp(-(((t-q)/(t<q?.07:.16))**2)),0);
// what is below the water line is seen through the water
function under(c,t){if(t<21.2||t>28.0)return;c.save();c.beginPath();c.ellipse(BAS[0],BAS[1]+4,55.6,7.9,0,0,7);c.rect(BAS[0]-40,BAS[1]-6,90,10);c.clip();const y=BAS[1]+4.6,P=[[BAS[0]-66,y+20]];for(let i=0;i<=41;i++){const x=BAS[0]-66+i*3.2;P.push([x,y-HUMP(t)*Math.exp(-(((x-BAS[0]-8)/34)**2))+.45*sin(x*.27+t*3)+.3*sin(x*.52-t*4.1)]);}P.push([BAS[0]+66,y+20]);c.globalAlpha=.66+.2*sm(deep(t),.4,.9);c.fillStyle=K.hexmix('#a9cbd2','#6f706c',greyT(t));c.beginPath();P.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.fill();c.restore();}
// he leans over the bowl: his coat is behind it, his forearms and hands are over it
// hands that are down in the water do not come out under the bowl. only the arms are left out there, not the coat behind them
function noHands(c,f){const A0=semm.arms;semm.arms=function(k,q){c.save();c.beginPath();c.rect(-300,-300,2600,1800);c.rect(BAS[0]-110,BAS[1]+16,190,130);c.clip('evenodd');A0.call(this,k,q);c.restore();};f();delete semm.arms;}
function hands(c,t,[B,p,at]){const put1=(ks,x0,x1)=>{c.save();const m=c.getTransform(),X=v=>(Math.round(v*m.a+m.e)-m.e)/m.a,Y1=v=>(Math.round(v*m.d+m.f)-m.f)/m.d;c.beginPath();c.rect(X(x0),Y1(BAS[1]-20),X(x1)-X(x0),Y1(BAS[1]+30)-Y1(BAS[1]-20));c.clip();if(ks[0]==='F'){c.beginPath();c.ellipse(BAS[0],BAS[1],74.5,18,0,Math.PI,2*Math.PI);c.lineTo(BAS[0]+90,BAS[1]+30);c.lineTo(BAS[0]-90,BAS[1]+30);c.closePath();c.clip();}B.set(c,S.spot('semm',at),at.s);B.pose(p);flex(B,p);for(const a of ks){const A_=B.arm[a];for(const [nm,how]of A_.v.parts||[])B.part(nm,how==='hand'?A_.hand:A_.fn);if(a==='N'){laced(B,p);if((p.armF||{}).v==='washF')B.part('armFwG',B.arm.F.fn);}}c.restore();};put1(['F'],BAS[0]-80,BAS[0]+72);put1(['N'],BAS[0]-80,BAS[0]+78);}
// his sleeve side of the arm lies over the rim, not under it
function overRim(c,[B,p,at]){c.save();const m=c.getTransform(),X=v=>(Math.round(v*m.a+m.e)-m.e)/m.a,Y1=v=>(Math.round(v*m.d+m.f)-m.f)/m.d;c.beginPath();c.rect(X(BAS[0]+58),Y1(BAS[1]-14),X(BAS[0]+98)-X(BAS[0]+58),Y1(BAS[1]+4)-Y1(BAS[1]-14));c.clip();B.set(c,S.spot('semm',at),at.s);B.pose(p);flex(B,p);B.arms('N');c.restore();}
function water(c,t){ // splashes while he washes, drips after
  const m=cl(rub(t)/1.4);if(t>21.4&&m>.1)for(let i=0;i<6;i++){const T=.40+.03*(i%3),k=Math.floor((t+i*.083)/T),u=((t+i*.083)%T)/T,a=Math.sin((k*37+i*91)*12.9),b=Math.sin((k*17+i*53)*78.2)*.5+.5,vx=a*70,vy=-50-40*b,x=BAS[0]+a*22+vx*u*T,y=BAS[1]-4+vy*u*T+300*(u*T)**2;if(y<BAS[1]+4){c.fillStyle=K.hexmix('#d7ecf0','#9a9b96',greyT(t));c.beginPath();c.ellipse(x,y,(1+.4*b)*(1-.5*u),(1.2+.6*b)*(1-.5*u),0,0,7);c.fill();c.lineWidth=.3;c.strokeStyle='#4e6d76';c.stroke();}}
  // off his fingertips, back into the bowl. two good shakes at the end
  if(t>27.05&&t<C[7])for(const [k,i,t0,vx]of DRIP){const T=vx?.42:.30,u=(t-t0)/T;if(u<0||u>1)continue;const q=from(k,i,t0),y1=BAS[1]+3,x=q[0]+vx*u*T,y=vx?q[1]+10*u*T+620*(u*T)**2:mix(q[1]+1.5,y1,u*u);if(y>y1&&Math.abs(x-BAS[0])<56)continue;c.fillStyle='#d3dede';c.strokeStyle='#4e6d76';c.lineWidth=.3;c.beginPath();c.ellipse(x,y,1.25,vx?1.5:1.35+1.1*u,0,0,7);c.fill();c.stroke();}}
const DRIP=[['N',1,27.22,0],['F',0,27.30,0],['N',0,27.36,0],['N',2,27.46,0],['F',1,27.55,0],['N',1,27.64,0],['F',0,27.74,0],['N',3,27.80,0],['N',1,27.90,0],['F',1,27.97,0],['N',0,28.13,-60],['F',0,28.13,-85],['N',2,28.14,-30],['F',1,28.15,-55],['N',1,28.37,-50],['F',0,28.37,-75],['F',2,28.38,-40]],SPOT={},from=(k,i,t0)=>{const id=k+i+t0;if(!SPOT[id]){const [p,at]=semmP(t0);semm.set(null,S.spot('semm',at),at.s);semm.pose(p);flex(semm,p);SPOT[id]=S.spot('semm',at)(W5.tip(semm,k,i));}return SPOT[id];};
function shade(c,at,n){oval(c,at.x+4*(at.dir||1),at.y-3,225*at.s,34*at.s*1.05,'rgba(28,24,30,.34)');}
function world(c,t){const n=shot(t);Y.layer(c,'land',t);light(c,t);lamp(c,t);K.coat(c,HOOK[0],HOOK[1],CS,swT(t),strT(t),S.tinter([.86,.86,.92]),t>=30.2&&t<47.3?PULL(t):[0,0]);
  const P={jayden:[jay,...jayP(t)],des:[des,...desP(t)],mate:[mate,...mateP(t)],semm:[semm,...semmP(t)]};
  for(const k in P)live(V,k,P[k][1],t,k==='semm'&&(n===4||n===5||n===11)?.35:k==='jayden'&&t<1.3?sm(t,.9,1.3):1);
  if(P.semm[1].arms)P.semm[1].arms();
  const go=k=>{const [B,p,at]=P[k];put(c,B,k,p,at);},sh=k=>{const[,p,at]=P[k];shade(c,{...at,x:at.x+(at.dir||1)*(p.x||0)*at.s});};
  const washstand=()=>{c.save();c.translate(DX,0);Y.layer(c,'stand',t);c.restore();oval(c,BAS[0]+4,BAS[1]+37,58,7,'rgba(30,18,12,.35)');};
  const bowl=f=>f?K.basinFront(c,BAS[0],BAS[1],1,g):K.basinBack(c,BAS[0],BAS[1],1,g,cl(rub(t))*.9+.1,t);const g=t<21.3?0:t<30.2?greyT(t):1;
  oval(c,BAS[0]-10,1040,150,20,'rgba(28,24,30,.34)');
  if(n<=2){go('mate');go('des');go('jayden');Y.layer(c,'rail',t);washstand();bowl(0);bowl(1);sh('semm');drawSheet(c,t);go('semm');}
  else if(n===3){Y.layer(c,'rail',t);washstand();bowl(0);bowl(1);const dz=!global.TALL;/* on a phone he would only be a slice at the edge: he is just out of the picture */sh('mate');if(dz)sh('des');sh('jayden');sh('semm');drawSheet(c,t);go('mate');if(dz)go('des');go('jayden');go('semm');}
  else if(n<=6){Y.layer(c,'rail',t);drawSheet(c,t);for(const k of['mate','des','jayden','semm'])sh(k);go('mate');go('des');go('jayden');washstand();if(t>20.93&&t<28.70)noHands(c,()=>go('semm'));else go('semm');bowl(0);rings(c,t);if(t>20.93&&t<28.70)hands(c,t,P.semm);under(c,t);bowl(1);if(t>21.2&&t<27.4&&deep(t)>.05)overRim(c,P.semm);water(c,t);}
  else if(n<=8){Y.layer(c,'rail',t);drawSheet(c,t);for(const k of['mate','jayden','semm'])sh(k);go('mate');go('jayden');if(t<31.2){washstand();go('semm');}else{go('semm');washstand();}bowl(0);bowl(1);sh('des');go('des');}
  else if(n<=10){Y.layer(c,'rail',t);drawSheet(c,t);for(const k of['mate','des','jayden'])sh(k);go('mate');go('des');go('jayden');washstand();bowl(0);bowl(1);sh('semm');go('semm');}
  else{ // the nurse's shadow on the stairs
    const u=trk(0,[[59.62,.4,1,.9]])(t);c.save();c.beginPath();[[405,185],[470,236],[472,600],[405,600]].forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));[[472,240],[578,232],[580,640],[472,600]].forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.clip();c.translate(618-92*u,428-18*u+3*sin(t*9)*cl((t-59.9)*4)*cl((61.8-t)*4));c.scale(1.25,1.25);c.fillStyle='rgba(14,14,20,.55)';c.beginPath();for(let q=0;q<=9;q++){const a=(150+q*24)*S.R,b=(162+q*24)*S.R;q?0:c.moveTo(33*cos(a)-5,33*sin(a)-6);c.quadraticCurveTo(45*cos(b)-5,45*sin(b)-6,33*cos(a+24*S.R)-5,33*sin(a+24*S.R)-6);}c.lineTo(25,2);c.lineTo(33,9);c.lineTo(25,13);c.lineTo(24,24);c.lineTo(8,30);c.lineTo(10,42);c.bezierCurveTo(40,48,50,66,54,90);c.lineTo(58,220);c.lineTo(-60,220);c.bezierCurveTo(-58,120,-60,62,-34,50);c.lineTo(-14,42);c.lineTo(-16,26);c.closePath();c.fill();{const w=.5+.5*sin(t*7)*cl((t-59.9)*5)*cl((61.9-t)*5);c.beginPath();c.moveTo(34,62);c.lineTo(74,58);c.lineTo(48+4*w,16);c.lineTo(38+4*w,20);c.lineTo(52,50);c.lineTo(30,78);c.fill();c.beginPath();c.ellipse(41+4*w,12,9,12,.4,0,7);c.fill();}c.restore();
    Y.layer(c,'rail',t);drawSheet(c,t);for(const k of['mate','des','jayden'])sh(k);go('mate');go('des');go('jayden');washstand();bowl(0);bowl(1);const [,p,at]=P.semm;shade(c,{...at,x:at.x+p.x*at.s});go('semm');}
  motes(c,t);}
const VIEW=[[905,640,1.35],[742,522,2.4],[706,476,3.15],[1130,652,1.5],[722,738,1.7],[563,736,5],[772,642,2.3],[566,716,1.72],[706,592,2.5],[566,694,1.88],[602,600,2.55],[772,641,1.24]];
function frame(c,t){cam(c,...VIEW[shot(t)]);world(c,t);const b=1-sm(t,.0,.45)+sm(t,61.85,62.35);if(b>0){c.setTransform(1,0,0,1,0,0);c.fillStyle='rgba(8,7,8,'+cl(b)+')';c.fillRect(0,0,1920,1080);}}
module.exports={END,frame,C};if(require.main===module)S.run(module.exports);
