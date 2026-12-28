// Scene 7, Clean hands. An enormous basin of chlorine, a queue of students, and down in the cracks of a finger.
const S=require('./stage'),{Flat,poly,line}=require('./hall'),A=require('./act5'),K=require('./props5'),M=require('./micro7'),{walk}=require('./stepper'),{hold:grip,scrub,flex,laced,tip,slip}=require('./handacts');const {cam,put,spot,inv,lerp,stand,dirs,trk,blink,cl,mix,sm,rot,sin,cos}=S;const {live,em,breath,chew,looks,weight,oval,arc,ikd}=A;const INK='#1a1512';
S.SOLE.student=1968;S.MID.student=560;S.SOLE.student2=1950;S.MID.student2=560;S.SOLE.student3=1952;S.MID.student3=560;
const V=S.talk('7'),END=42.6,RN=[104,78,78],RF=[82,82,83];
const jay=S.make('jay2'),jayM=S.make('jayden_mask'),des=S.make('des'),desT=S.make('des_thumb'),mate=S.make('mate'),semm=S.make('semm'),stu=S.make('student'),st2=S.make('student2'),st3=S.make('student3');
const PT=S.tinter([.965,.965,.95]);for(const f of[jay,jayM,des,desT,mate,semm,stu,st2,st3])f.tint=PT;
const ROOM=new Flat('basinwall'),POD=new Flat('pod');ROOM.tint=S.tinter([.93,.94,.95]);POD.tint=S.tinter([.98,.95,.93]);
const C=[0,7.25,11.9,14.05,17.2,18.85,20.6,26.6,35.3],shot=t=>{let i=0;while(i+1<C.length&&t>=C[i+1])i++;return i;};
const sz=y=>.30*(y-430)/570;
const BAS=[985,728],BS=1.8,BO={h:15,deep:36,water:'#bfe0d6'};
// how each pair of eyes is: watering. low lids, quick blinks
const wet=(t,k,a)=>Math.max(a,blink(t,k));
const legs=(B,f=6,n=-6)=>stand(B,{f,n});
// ------------------------------------------------------------------ Jayden: collar over his nose, except when he talks
const upT=trk(1,[[5.35,.38,0,.9],[10.35,.42,1,.9]]);
function jayP(t){const n=shot(t),[o,w]=V.lip('jay',t),e=em(V,'jay',t),m=n<=3;const at={x:n>=8?1392:n===7?632:625,y:n>=8?1006:1000,s:sz(1000)*.867,dir:n>=8?-1:1};
  const p={...weight([[4.2,.9,9],[9.0,.9,-7],[15.4,.8,8],[28.4,.9,-8],[33.2,.9,8],[37.9,.9,-6]])(t),legs:legs(jay),chest:2+e*3,sh:breath(t,1)*1.5,head:e*-3,armN:{u:4+breath(t)*.6,f:-6,h:-4},armF:n<=3?{u:40,f:97,h:103}:dirs(jay,'F','rest',83,81,82),face:{open:o,wide:w,smile:-.3,brow:.35+e*.4,worry:.55,lid:.2}};
  if(m){const q=upT(t);p.armF={v:'mask',u:mix(3,0,q),f:mix(6,-2,q)+1.2*breath(t),h:mix(12,-2,q),sx:mix(6,0,q),sy:mix(48,-46,q)};
    p.chest+=trk(1,[[5.4,.4,-2],[7.6,.5,1],[9.5,.3,-2],[10.4,.4,2],[15.4,.4,-3]])(t);p.head+=trk(-3,[[2.95,.4,-6],[5.4,.4,-3],[7.6,.35,-8],[9.45,.25,-2],[9.8,.25,-8],[10.5,.4,-4],[12.6,.4,-1],[14.35,.35,2],[15.5,.3,-7]])(t);p.sh+=trk(0,[[7.75,.3,9],[9.3,.5,0],[10.4,.35,6],[11.4,.6,1]])(t);
    p.face.gaze=looks([[0,.9,.35],[1.35,-.6,-.3],[2.9,1,-.25],[4.3,.9,.4],[5.3,1,-.3],[7.6,1,-.35],[9.4,.8,0],[9.9,1,-.35],[10.9,.9,.45],[11.9,1,0],[14.4,-.6,-.2],[15.0,1,0]])(t);p.face.brow=trk(.35,[[5.4,.3,.7],[7.7,.25,1.15],[9.4,.4,.5],[15.35,.25,1]])(t)+e*.3;p.face.lid=wet(t,[.8,1.9,3.4,4.9,6.95,8.6,10.2,11.3,13.1,14.2,15.9,16.8],trk(.36,[[7.7,.25,.12],[9.4,.4,.34],[15.35,.25,.1]])(t));p.face.smile=-.45;return[p,at];}
  if(n===7){const h=trk(0,[[26.95,.45,1,.85],[29.05,.7,.0],[31.6,.5,.85,.85],[33.4,.8,0]])(t);if(t<30.4)p.armF=arc(jay,'F',h,[83,81,82],[58,-20,-2],'rest','point',.42);else if(h>.004)p.armN=arc(jay,'N',h/.85,[106,79,81],[98,8-10*e,18],'armN','armN');
    p.chest+=trk(1,[[26.95,.5,5],[29.3,.5,-1],[31.6,.5,4],[33.8,.6,0]])(t);p.head+=trk(-4,[[26.95,.4,-7],[29.2,.4,-2],[31.6,.4,-8],[33.9,.5,-1]])(t);p.face.gaze=looks([[26.6,1,-.35],[29.3,1,-.3],[30.4,.9,.45],[31.5,1,-.35],[34.0,1,-.2],[34.6,.7,.4]])(t);p.face.brow=trk(.5,[[29.3,.4,.8],[31.6,.4,.5],[33.9,.35,1]])(t)+e*.3;p.face.worry=trk(.7,[[33.9,.4,.9]])(t);p.face.smile=trk(-.65,[[29.4,.5,-.05],[31.4,.3,-.6],[33.95,.5,-.9]])(t);p.face.lid=wet(t,[28.8,30.3,32.9,34.5],.1);return[p,at];}
  p.head+=trk(0,[[35.5,.3,-9],[36.6,.5,-2],[38.6,.4,1],[41.0,.5,-3]])(t);p.chest+=trk(1,[[35.5,.3,-7],[36.4,.6,2]])(t);p.sh+=trk(0,[[35.5,.25,16],[36.5,.7,-6]])(t);p.hair=trk(0,[[35.5,.2,-6],[35.8,.5,0]])(t);{const k=trk(0,[[35.5,.32,1,.85],[36.7,.7,0]])(t);if(k>.004)p.armN=arc(jay,'N',k,[106,79,81],[86,-34,-50],'armN','armN');}p.face.gaze=looks([[35.3,1,-.1],[35.6,1,-.35],[36.6,1,-.25],[38.55,.8,-.2],[40.9,1,-.2]])(t);p.face.brow=trk(.4,[[35.5,.2,1.4],[36.8,.5,.6],[38.7,.4,.8]])(t);p.face.worry=trk(.3,[[38.7,.4,.6]])(t);p.face.smile=trk(-.7,[[36.7,.5,.4],[38.8,.5,-.1],[41.0,.5,.3]])(t);p.face.lid=blink(t,[36.4,38.45,40.6]);return[p,at];}
// ------------------------------------------------------------------ Des
const hold=(t,dx=0,dy=0,h=0)=>({v:'sand',w:[840+dx,900+dy+4*breath(t)],h:4+h});
const thT=trk(0,[[36.05,.55,1,.82],[40.0,1.0,.62],[41.9,.9,.5]]);
function desP(t){const n=shot(t),[o,w]=V.lip('des',t),e=em(V,'des',t);const at={x:n>=8?1010:n===1||n===7?300:420,y:1000,s:.30,dir:1};
  const p={...weight([[4.6,.9,-9],[10,.9,8],[15.2,.8,-8],[37.6,.9,9]])(t),legs:legs(des,10,-8),chest:1+e*2.5,sh:breath(t)*1.5,head:e*-3,armN:{u:3+breath(t,1)*.6,f:-4,h:-4},armF:hold(t,-10,40),face:{open:o*34,wide:w,jaw:o*16,smile:.3,brow:.3+e*.4,worry:.6,lid:.3}};
  if(n<=3){const c=chew(t,trk(0,[[3.6,.4,.9],[12.6,.5,0]])(t));Object.assign(p.face,{jaw:p.face.jaw+c.jaw,chew:c.chew,bulge:c.bulge*cl((t-3.4)*3)*cl((13-t)*3),tash:c.tash});
    p.chest+=trk(-1,[[1.15,.5,4],[2.9,.5,0],[14.0,.4,5],[15.4,.4,-2]])(t);p.head+=trk(2,[[.5,.45,-7],[1.2,.35,4],[2.9,.5,-1],[14.0,.35,6],[15.35,.3,-5]])(t);p.sh+=trk(0,[[.5,.45,10],[1.25,.4,0]])(t);
    const g=trk(0,[[14.0,.4,1,.85],[15.6,.7,0]])(t);p.armF=hold(t,-10+36*g,40-70*g,6*g);
    p.face.gaze=looks([[0,1,.2],[1.2,1,.35],[2.6,1,-.1],[5.5,1,.1],[7.6,1,-.1],[12.6,1,0],[15.2,1,.05]])(t);p.face.lid=wet(t,[.6,2.5,4.1,6.2,8.1,10.8,12.9,14.0,15.8,16.7],trk(.42,[[1.2,.3,.3],[2.8,.4,.42],[14.0,.3,.22],[15.6,.4,.36]])(t));p.face.smile=trk(.1,[[1.2,.3,.5],[2.9,.5,.1],[14.0,.3,.5]])(t);return[p,at];}
  const c=chew(t,n===7?.9:trk(0,[[39.0,.4,0]])(t));Object.assign(p.face,n===7?c:{});p.face.worry=.25;p.face.lid=wet(t,[27.7,30.9,33.4,36.9,39.3,41.4],.08);p.face.gaze=[1,0];if(n===7)return[p,at];
  // the thumb
  const k=thT(t),b=sin(cl((t-36.6)/.34)*Math.PI)+.7*sin(cl((t-37.05)/.34)*Math.PI);if(k>.004)p.armN=arc(desT,'N',k,RN,[125+3*b,-97-7*b,-97-9*b],'armN','thumb',.42);
  p.chest+=trk(0,[[35.52,.35,-7],[36.1,.5,-1],[37.9,.7,1],[40.2,.8,3]])(t);p.head+=trk(3,[[35.5,.35,-3],[36.3,.4,1],[38.7,.45,5],[40.3,.6,8],[41.5,.5,3]])(t);p.sh+=trk(0,[[36.0,.4,8],[37.9,.6,2],[40.3,.6,-3]])(t);
  p.face.gaze=looks([[35.3,1,0],[35.55,-1,-.1],[36.25,1,.1],[38.6,1,-.05],[40.4,.6,.5],[41.35,-.9,.05],[42.1,1,.05]])(t);p.face.smile=trk(.5,[[36.2,.3,1],[38.9,.5,.35],[41.4,.5,.6]])(t);p.face.brow=trk(.5,[[36.2,.3,1],[38.8,.4,.45],[40.4,.4,.75]])(t)+e*.3;p.face.worry=trk(.1,[[38.8,.5,.5]])(t);return[p,at];}
// ------------------------------------------------------------------ Mate
function mateP(t){const n=shot(t),e=em(V,'mate',t);const at=n>=8?{x:1238,y:992,s:sz(992)*.877,dir:-1}:{x:n===1||n===7?150:262,y:985,s:sz(985)*.877,dir:1};
  const p={...weight([[3.4,.9,8],[8.8,.9,-8],[14.8,.9,8],[37.2,.9,-9],[40.4,.8,8]])(t),chest:3+e*3,head:4-e*5,legs:stand(mate),armN:{v:'book',u:-3,f:-10},armF:{u:6,f:26},lv:{t,wind:.45,droop:.35,bloom:0,kick:0},face:{gaze:[.9,.2],lid:.22,low:.18,worry:.6,big:1}};
  if(n<=7){p.lv.droop=trk(.45,[[1.4,.6,.7],[7.8,.4,.2],[9.8,.7,.6],[15.4,.4,.2]])(t);p.head+=trk(0,[[1.3,.5,-6],[7.8,.4,-5],[10.2,.6,2],[14.4,.5,-3]])(t);p.face.gaze=looks([[0,1,.3],[1.4,.8,-.4],[3.1,1,-.3],[5.7,1,-.1],[7.7,1,-.3],[12.6,1,-.1],[14.4,.7,-.4],[15.0,1,0]])(t);p.face.lid=wet(t,[1.0,2.8,5.0,7.1,9.6,12.0,14.7,16.2],.3);p.face.low=.28;return[p,at];}
  // "It does not always go where you ask."
  const g=trk(0,[[38.55,.5,1,.86],[40.2,.35,.7],[40.55,.4,1],[41.4,.8,.15]])(t);p.armF={u:mix(6,-20,g),f:mix(26,-16-10*e,g)};p.lv.droop=trk(.05,[[35.6,.4,-.25],[36.8,.6,.1],[38.7,.5,.4],[41.4,.6,.55]])(t);p.lv.bloom=trk(0,[[35.55,.35,.9],[38.6,.6,0]])(t);p.lv.kick=7*Math.exp(-Math.max(0,t-35.55)*2.2)*sin((t-35.55)*13)*(t>35.55?1:0);p.y+=-26*sin(cl((t-35.6)/.34)*Math.PI);p.chest+=trk(0,[[38.5,.5,4],[41.4,.6,0]])(t);p.head+=trk(0,[[35.6,.4,-6],[38.5,.45,2],[39.9,.4,-3],[41.5,.5,6]])(t);
  p.face.low=.05;p.face.worry=trk(.1,[[38.6,.4,.7]])(t);p.face.gaze=looks([[35.3,1,0],[35.6,1,.1],[36.6,1,-.35],[39.5,1,.15],[40.4,1,-.35],[41.6,.8,.35]])(t);p.face.lid=wet(t,[35.5,38.3,40.35,41.9],.1);return[p,at];}
// ------------------------------------------------------------------ Semmelweis, behind his basin, one hand on the rim
function semmP(t){const n=shot(t),[o,w]=V.lip('semm',t),e=em(V,'semm',t);const at={x:948,y:946,s:sz(946)*.985,dir:-1};
  const p={...weight([[2.6,.9,-7],[8.3,.9,7],[13,.9,-6],[28.6,.9,7],[33,.9,-6]])(t),legs:legs(semm,6,-4),chest:4+e*3,sh:breath(t,2)*2,head:2-e*3,coat:0,armN:{},armF:{},face:{open:o*.95,wide:w,smile:-.1,brow:.1+e*.45,worry:.45,lid:.16,gaze:[1,.2]}};
  p.chest+=trk(1,[[3.0,.6,4],[5.7,.6,0],[7.55,.5,4],[10.5,.6,1],[12.3,.6,-1],[15,.5,0],[29.0,.6,3],[31.5,.6,0],[33.6,.6,4]])(t);
  p.head+=trk(0,[[1.3,.4,-3],[2.95,.4,3],[4.3,.4,-1],[5.75,.35,-3],[7.55,.4,2],[9.5,.35,-3],[10.55,.4,5],[11.6,.4,-2],[12.4,.4,3],[15.75,.25,8],[16.05,.35,3],[27.1,.4,-1],[29.1,.4,2],[29.9,.4,-5],[30.8,.4,4],[31.7,.4,-1],[33.6,.45,8],[34.9,.5,3]])(t);
  const rim=inv('semm',at,BAS[0]-BS*67,BAS[1]-2),rock=2*sin(t*1.1),HA=34,go_=rot([1106,812],[982,802],HA+20);p.armF={v:'fGrip',w:[rim[0]-(go_[0]-982),rim[1]-(go_[1]-802)+rock*.3],h:HA+20-0,bend:1};
  const pt=trk(0,[[2.75,.55,1,.85],[5.3,.7,0],[10.35,.5,1,.86],[11.7,.7,0]])(t),dip=sin(cl((t-3.35)/.4)*Math.PI)+sin(cl((t-4.35)/.4)*Math.PI)+sin(cl((t-10.95)/.4)*Math.PI),st_=2*sin(t*1.25)+sin(t*2.3),REST=[102+.5*st_,80+st_,80+st_];
  // the tip of the finger lands on the water: from there back to the wrist
  const HP=48,HP2=43,o_=rot([857,692],[622,806],HP+23.2),o2=rot([857,692],[622,806],HP2+23.2),tipTo=(x,y,o_)=>{const q=inv('semm',at,x,y);return[q[0]-(o_[0]-622),q[1]-(o_[1]-806)];},PW=tipTo(BAS[0]-48,BAS[1]-1+13*dip,o_),up=0;   // "very clean hands": the student is holding them up, so he only looks round at them
  // "between the fingers. now the backs": he watches the student's hands and points at what has been missed
  const su=trk(0,[[16.45,.6,1,.88],[27.0,.65,0]])(t),jab=t=>[17.42,17.66,18.24,18.5].reduce((m,q)=>m+sin(cl((t-q)/.2)*Math.PI),0)+.6*[26.72].reduce((m,q)=>m+sin(cl((t-q)/.2)*Math.PI),0),SW=tipTo(BAS[0]-33+6*jab(t)+2*sin(t*2.3),BAS[1]-38+9*jab(t)-4*sm(t,18.05,18.3),o2);
  // the hand comes up behind the bowl and over the rim, never through it
  const LFT=(k,A)=>{const z=sin(cl(k)*Math.PI);return A.map((v,i)=>v+[26,-52,-34][i]*z);};p.over=0;if(up>.004)p.armN=arc(semm,'N',up,LFT(up*.9,REST),[112,-6-5*e,-26+4*sin(t*2.1)],'nBack','nBack');
  else if(su>.004){p.armN=arc(semm,'N',su,LFT(su,REST),[...ikd(semm,p,'N','nPoint',SW),HP2],'nBack','nPoint',.42);p.over=su>.55;}
  else{p.armN=arc(semm,'N',pt,LFT(pt,REST),[...ikd(semm,p,'N','nPoint',PW),HP],'nBack','nPoint',.42);p.over=pt>.55;}
  p.face.gaze=looks([[0,.9,.6],[1.35,1,.05],[2.9,.9,.75],[4.2,1,.3],[5.8,1,.35],[7.5,1,.35],[10.5,.8,.8],[11.35,1,.35],[12.3,-.9,.1],[14.35,1,.1],[15.0,-1,.1],[16.5,-.6,.8],[26.6,1,.35],[28.75,.8,.55],[29.2,1,.35],[29.95,-1,.15],[30.85,1,.35],[31.6,1,.35],[33.55,.7,.85],[34.7,1,.4]])(t);p.face.worry=trk(.45,[[33.5,.6,.9]])(t);p.face.lid=wet(t,[1.25,4.15,6.6,7.45,9.8,11.3,12.25,14.3,16.0,28.0,30.4,31.55,33.5,34.65],trk(.24,[[7.5,.4,.12],[10.4,.4,.24],[33.6,.5,.36]])(t));p.face.smile=trk(-.1,[[30.3,.6,.25],[33.4,.6,-.2]])(t);return[p,at];}
// ------------------------------------------------------------------ the student
const GO=15.85,STEP=78,stX=t=>t<17.2?1203:1125;
const washing=t=>t>=16.5;
function stuP(t){const n=shot(t),[o,w]=V.lip('stu',t),e=em(V,'stu',t);const at={x:stX(t)+(n===0||n===1?(n?190:40):0),y:965,s:sz(965),dir:-1},J=stu.J,D=J.legs.N.ank[0]-J.legs.F.ank[0];
  const p={...weight([[3.1,.9,9],[8.2,.9,-9],[13.2,.7,7]])(t),chest:1+e*3,sh:breath(t,3)*1.6,head:e*-3,coat:0,roll:0,armN:{u:2+breath(t)*.6,f:-3,h:-2},armF:{u:-3,f:-2,h:0},face:{open:o,wide:w,smile:.5,brow:.2+e*.4,worry:0,lid:.05,gaze:[1,.1]}};
  p.legs={F:{x:J.legs.F.ank[0]+6,y:J.legs.F.ank[1],a:0},N:{x:J.legs.F.ank[0]+D-4,y:J.legs.N.ank[1],a:0}};
  if(n<=1){p.face.gaze=looks([[0,1,.1],[3.2,1,.25],[6.0,1,0],[7.7,.9,-.1],[10.8,.8,.5]])(t);p.face.lid=blink(t,[2.1,5.2,7.9,11.0]);p.head+=trk(0,[[3.2,.5,4],[7.7,.4,-3],[10.9,.5,4]])(t);return[p,at];}
  if(n<=3){ // "They're clean." ... "Smell 'em." ... oh
    const up=trk(0,[[11.95,.5,1,.82],[15.98,.3,1]])(t),sm_=trk(0,[[14.62,.42,1,.85],[15.38,.24,0,.85]])(t),ro=sm(t,15.72,16.2),dn=trk(0,[[16.18,.4,1,.9]])(t),sh_=3*sin((t-12.6)*7)*cl((t-12.6)*4)*cl((13.75-t)*3);
    p.roll=ro;
    const uN=[85,-68+sh_,-72+sh_*1.5],uF=[55,-78-sh_,-72-sh_*1.5];
    if(dn<=0){const T_=uN.map((a,i)=>mix(a,[28,-62,-85][i],sm_));p.armN={...arc(stu,'N',up,RN,T_,'armN','up',.42),sx:30*sm_,sy:-60*sm_,late:sm_>.25};p.armF=arc(stu,'F',up,RF,uF,'armF','upF',.42);}
    const hd_=trk(0,[[14.6,.4,12],[15.38,.2,-13],[15.9,.35,-7],[16.35,.4,-9]])(t);p.head+=trk(0,[[12.3,.4,-5],[14.35,.35,-1]])(t)+hd_;p.chest+=trk(0,[[12.2,.45,-3],[14.6,.4,6],[15.38,.22,-7],[15.95,.4,0],[16.2,.4,9]])(t);p.sh+=trk(0,[[12.1,.4,10],[13.8,.5,2],[15.38,.18,16],[15.9,.4,9]])(t);p.hair=trk(0,[[15.4,.18,9],[15.65,.4,0]])(t);
    p.face.gaze=looks([[11.9,1,0],[13.9,1,0],[14.3,1,-.05],[14.62,.6,.9],[15.4,.9,.5],[15.72,1,.1],[16.2,.8,.9]])(t);p.face.lid=wet(t,[12.2,13.6,15.7],trk(.03,[[14.8,.2,.75],[15.36,.12,-.05],[16.15,.35,.42]])(t));p.face.brow=trk(.35,[[14.3,.3,.7],[14.7,.3,.2],[15.38,.15,1.2],[16.0,.4,.5]])(t)+e*.4;p.face.worry=trk(0,[[15.36,.2,1.1]])(t);p.face.smile=trk(.8,[[14.4,.4,.35],[15.36,.18,-.9]])(t);if(t>15.36&&t<16.1)p.face.open=Math.max(p.face.open,.42*sin(cl((t-15.36)/.7)*Math.PI));
    // one step to the basin, sleeves going up on the way
    const st=(t0)=>{const u=cl((t-t0)/.36),q=u*u*(3-2*u);return{x:STEP/at.s*q,y:-30*sin(Math.PI*u),a:u<=0||u>=1?0:u<.4?16*sin(u/.4*Math.PI/2):mix(16,0,sm(u,.4,.95)),air:u>0&&u<1};},f=st(GO),g=st(GO+.32),bx=STEP/at.s*sm(t,GO-.02,GO+.66);p.legs.F.x+=f.x;p.legs.F.y+=f.y;p.legs.F.a=f.a;p.legs.N.x+=g.x;p.legs.N.y+=g.y;p.legs.N.a=g.a;p.x+=bx;p.y+=trk(6,[[16.2,.4,20]])(t);
    p.y+=58*cl(deep(t));p.chest+=5*cl(deep(t));if(dn>0){const q=washS(t,{...at,x:at.x-STEP},p),sh1=v=>[v[0]+STEP/at.s,v[1]],tn=ikd(stu,p,'N','nWash',sh1(q.N.w)),tf=ikd(stu,p,'F','fWash',sh1(q.F.w));p.armN=arc(stu,'N',dn,uN,[...tn,q.N.h-23.2],'up','nWash',.45);p.armF=arc(stu,'F',dn,uF,[...tf,q.F.h-23.2],'upF','fWash',.45);if(dn>.985){p.armN={...q.N,w:sh1(q.N.w)};p.armF={...q.F,w:sh1(q.F.w)};}}
    return[p,at];}
  // hands in the bowl. later: a last rub, out, a look at both, a sniff ("Smell 'em"), and a step back out of the way
  const g=GOBACK(t);p.legs=g.legs;p.x+=g.x;const L1=lift(t),L2=sm(L1,.42,1),dn=trk(0,[[31.35,.7,1,.92]])(t),m=cl(rub(t)/2)*(1-cl(deep(t))),r=sin((PH(t)-.1)*2*Math.PI)*m,ln=1-sm(t,27.0,27.8);
  p.y=mix(g.y,26,ln)+4*Math.abs(r)+58*cl(deep(t));p.chest+=3+8*ln+2.6*r+5*cl(deep(t));p.sh+=7*sin((PH(t)-.1)*2*Math.PI-1)*m;p.head+=trk(-3,[[26.9,.4,1],[27.5,.45,5],[28.7,.4,1],[29.75,.45,11],[30.45,.3,-5],[31.0,.4,1],[33.5,.4,-3]])(t);
  const q=washS(t,at,p);p.armN=q.N;p.armF=q.F;
  if(L2>.004){const sn=trk(0,[[29.7,.5,1,.88],[30.75,.5,0]])(t),tw=8*sin(cl((t-28.1)/1.1)*2*Math.PI),a0=[...ikd(stu,p,'N','nWash',q.N.w),q.N.h-23.2],b0=[...ikd(stu,p,'F','fWash',q.F.w),q.F.h-23.2],mx=(A,B,u)=>A.map((v,i)=>mix(v,B[i],u));
    if(dn<.004){p.armN=arc(stu,'N',L2,a0,mx([88,-34,-40+tw],[68,-70,-52],sn),'nWash','nBack',.3);p.armF=arc(stu,'F',L2,b0,[86,-42,-46-tw],'fWash','fPalm',.3);}
    else{p.armN=arc(stu,'N',dn,[88,-34,-40+tw],[102+breath(t),82,80],'nBack','nBack');p.armF=arc(stu,'F',dn,[86,-42,-46-tw],[84,80,80],'fPalm','fRelax',.45);}
    p.armN.late=sn>.2;}
  p.face.gaze=looks([[17,.85,.9],[27.45,1,.3],[28.1,.9,.45],[28.6,1,.2],[29.7,.9,.7],[30.55,1,.1],[31.3,1,.15],[33.65,1,-.05]])(t);p.face.lid=wet(t,[27.1,28.5,30.5,31.9,33.6],trk(.36,[[27.3,.3,.12],[29.85,.25,.6],[30.4,.15,0],[31.2,.4,.12]])(t));p.face.worry=trk(.8,[[28.0,.5,.35],[30.4,.25,0],[33.6,.4,.5]])(t);p.face.brow=trk(.2,[[27.5,.4,.5],[30.4,.2,1.05],[31.2,.5,.4],[33.6,.3,.8]])(t);p.face.smile=trk(-.6,[[28.0,.5,-.25],[30.42,.3,.45],[33.6,.5,-.2]])(t);return[p,at];}
const GOBACK=walk(stu,0,[['N',31.45,-165],['F',31.9,-165]],.4,true),lift=trk(0,[[27.08,.9,1,.9]]);
// hard and fast, because somebody is watching: between the fingers, down, the backs, down, between the fingers again, and out
const rub=trk(0,[[17.26,.16,2.5],[17.93,.1,.5],[18.28,.14,3.0],[26.72,.12,.3],[26.9,.2,0]]),PH=(()=>{const a=[0];for(let i=1;i<48*12;i++)a.push(a[i-1]+Math.max(0,rub(16.4+i/48))/48);return t=>{const x=cl((t-16.4)*48,0,a.length-2),i=Math.floor(x);return mix(a[i],a[i+1],x-i);};})();
const deep=trk(0,[[16.34,.4,1,.92],[17.12,.34,0,.88],[17.86,.28,1,.94],[18.16,.26,0,.88],[26.66,.28,1,.94],[27.04,.46,0,.92]]);
// two people's worth of nerves in one pair of hands: the hold changes only while they are under the water
const kindS=t=>t<17.15?'palm':t<18.13?'lace':t<20?'over':t<26.95?'lace':'palm';
function washS(t,at,p){const k=kindS(t),m=1.12*cl(rub(t)/2),d=cl(deep(t),0,1.05),up=1-d,b=inv('student',at,BAS[0]+24,BAS[1]-4),q=scrub(k,PH(t)-.1,m),A_=16+11*d,L=cl(lift(t)/.42),sw=sin(t*9)*d,fold=k==='palm'?30:k==='lace'?44:26;
  const n=q.n.map((w,i)=>w*(i===0&&k==='lace'?1.5:1)*up+[-8+9*sw,-6-5*sw,-5+4*sw][i]*d),SL=slip(k,d,sw),f=q.f.map((w,i)=>w*up+SL[i]),sp=(g,s_)=>g&&g.map((z,i)=>z&&[z[0]*up+(s_>0?(i===4?fold:k==='lace'?[26,12,4,0][i]:0)*sm(d,.35,.9):0),z[1]*up,z[2]*up]);
  const g=grip(k,{x:b[0]-mix(118,72,d)-10*L,y:b[1]-mix(k==='over'?134:k==='lace'?122:104,k==='over'?-88:-122,d)-60*L,a:A_-3*L,n,f,fn:sp(q.fn,1),ff:sp(q.ff,-1),fl:q.fl});if(d>.7)g.F.apart=1;return g;}
// ------------------------------------------------------------------ the queue
const qP=(i,t)=>{const s=i*2.7,a=A.live;const w=u=>.6*sin(u*.8+s)+.4*sin(u*1.37+s*3);const p={x:16*w(t),chest:1.4*w(t-.3),head:2*w(t*1.1-.6),arm:4*w(t-.5),sh:2*sin(t*1.6+s),face:{lid:0,gaze:[1,.1]}};
  if(i===2){p.head+=trk(0,[[6.1,.5,-5],[7.8,.4,4],[12.8,.4,-4],[14.4,.4,2],[15.45,.25,-9],[16.3,.5,-2]])(t);p.chest+=trk(0,[[15.45,.25,-4],[16.4,.5,0]])(t);p.face.gaze=looks([[0,1,.1],[6,.9,-.3],[7.8,1,.1],[12.8,1,-.1],[14.6,1,.1],[15.9,.1,.9],[16.6,1,.1]])(t);p.face.lid=blink(t,[1.7,4.4,7.7,10.1,12.7,14.5,15.85]);p.arm+=trk(0,[[15.8,.4,-9],[16.8,.5,0]])(t);}
  else{p.head+=trk(0,[[7.9,.4,-4],[12.9,.5,-6],[14.5,.4,0],[15.5,.25,-7],[16.4,.5,-1]])(t);p.face.gaze=looks([[0,1,0],[3.4,1,.2],[7.8,1,-.1],[12.9,1,0],[15.0,1,.05],[16.0,.2,.8],[16.8,1,0]])(t);p.face.lid=blink(t,[2.6,5.7,8.8,11.4,13.4,15.0,16.6]);}return p;};
// ------------------------------------------------------------------ the place
function stool(c){const T=ROOM.tint,x=BAS[0],W1=T('#8a5d3b'),W2=T('#64422b'),W3=T('#a87a50'),P=(q,f,w=2.6)=>poly(c,q,f,INK,w);oval(c,x+16,1000,178,20,'rgba(40,32,28,.30)');
  for(const s of[-1,1])P([[x+s*76-8,800],[x+s*76+8,800],[x+s*74+7,972],[x+s*74-7,972]],W2);P([[x-70,914],[x+70,914],[x+70,926],[x-70,926]],W2,2.2);
  for(const s of[-1,1])P([[x+s*98-s*4,944],[x+s*76,908],[x+s*76,921],[x+s*98-s*4,960]],W2,2.2);
  P([[x-104,822],[x+104,822],[x+102,850],[x-102,850]],W2);for(const s of[-1,1]){P([[x+s*98-12,820],[x+s*98+12,820],[x+s*96+11,1002],[x+s*96-11,1002]],W1);line(c,[[x+s*98+3,836],[x+s*97+2,900],[x+s*96+4,970]],W2,1.6);}
  P([[x-88,946],[x+88,946],[x+88,961],[x-88,961]],W1);
  P([[x-116,806],[x-96,782],[x+96,782],[x+116,806]],W3);line(c,[[x-60,783],[x-70,805]],W1,1.8);line(c,[[x+10,783],[x+8,805]],W1,1.8);line(c,[[x+72,783],[x+82,805]],W1,1.8);P([[x-116,806],[x+116,806],[x+116,822],[x-116,822]],W1);line(c,[[x-90,814],[x-30,815]],W2,1.5);line(c,[[x+20,813],[x+84,815]],W2,1.5);}
const wob=t=>t<16.6?.18+.3*sin(cl((t-3.3)/1.6)*Math.PI):.85-.65*sm(t,27.4,29.4);
// rings on the water, from where the fingers go in
function rings(c,t){const pk=[3.55,4.55,11.15].reduce((a,k)=>Math.max(a,t>k?1-sm(t,k+.2,k+1.3):0),0),A_=t>16.5?.25+.6*cl(rub(t)/1.4)*(1-sm(t,27.0,27.5))-.25*sm(t,28.4,30):pk*.7;if(A_<.03)return;const x0=BAS[0]+(t>16.5?0:-48);c.save();c.beginPath();c.ellipse(BAS[0],BAS[1]+8,99,16.2,0,0,7);c.clip();c.strokeStyle='#f4fcfa';for(let i=0;i<4;i++){const T=1.05,u=((t+i*T/4)%T)/T,a=(1-u)*A_;if(a<.03)continue;c.lineWidth=1.5*(1-.5*u);c.globalAlpha=a;c.beginPath();c.ellipse(x0,BAS[1]+9,14+80*u,3+13*u,0,0,7);c.stroke();}c.restore();}
// the water climbs for a moment where the hands go in
const HUMP=t=>[16.62,17.15,18.15,26.95].reduce((m,q)=>m+11*Math.exp(-(((t-q)/(t<q?.07:.10))**2)),0);
// whatever is below the water line is seen through the water
function under(c,t){c.save();c.beginPath();c.ellipse(BAS[0],BAS[1]+8.2,98,15.6,0,0,7);c.rect(BAS[0]-10,BAS[1]-4,96,14);c.clip();const y=BAS[1]+10,P=[[BAS[0]-110,y+30]];for(let i=0;i<=44;i++){const x=BAS[0]-110+i*5;P.push([x,y-HUMP(t)*Math.exp(-(((x-BAS[0]-36)/44)**2))+.8*sin(x*.16+t*3)+.5*sin(x*.31-t*4.1)]);}P.push([BAS[0]+110,y+30]);c.globalAlpha=.66;poly(c,P,'#bfe0d6');c.restore();}
const dropAt=(c,x,y,k,b=.5)=>{c.fillStyle='#d9efe9';c.strokeStyle='#5f8a86';c.lineWidth=.5;c.beginPath();c.ellipse(x,y,(1.7+.8*b)*k,(2+.9*b)*k*1.15,0,0,7);c.fill();c.stroke();};
function drops(c,t){const m=cl(rub(t)/2);
  if(t>16.55&&t<27.05&&(m>.1||t<17.0)){const k0=t<17.0?1:m;for(let i=0;i<8;i++){const T=.42+.03*(i%3),k=Math.floor((t+i*.09)/T),u=((t+i*.09)%T)/T,a=sin((k*37+i*91)*12.9),b=sin((k*17+i*53)*78.2)*.5+.5,v=t<17.0?1.4:1;if(b>k0+.05)continue;const x=BAS[0]+a*40+a*60*u*T,y=BAS[1]-4-(60+50*b)*v*u*T+300*(u*T)**2;if(y<BAS[1]+6)dropAt(c,x,y,1-.45*u,b);}}
  // off the lowest point of each hand, wherever that is just then, straight back into the bowl
  if(t>27.2&&t<29.6)for(const [k,t0]of DRIP7){const u=(t-t0)/.34;if(u<-.35||u>1)continue;const q=lowest(k,t0),y1=BAS[1]+6;if(!q||Math.abs(q[0]-BAS[0])>88||q[1]>y1-8)continue;if(u<0){const w=lowest(k,t);if(w)dropAt(c,w[0],w[1]+1,.55*(1+u/.35),.2);continue;}dropAt(c,q[0],mix(q[1]+2,y1,u*u),1,.35);}}
const DRIP7=[['N',27.34],['F',27.38],['N',27.50],['F',27.56],['N',27.74],['F',27.86],['N',28.10],['F',28.30],['N',28.72]],LOW={};
function lowest(k,t0){const id=k+t0.toFixed(3);if(id in LOW)return LOW[id];const [p,at]=stuP(t0);live(V,'student',p,t0,.4);stu.set(null,spot('student',at),at.s);stu.pose(p);flex(stu,p);const A_=stu.arm[k],v=A_.v,ax=v.W[0]-v.E[0],ay=v.W[1]-v.E[1],T=spot('student',at);let b=null;for(const Q of stu.D.parts[v.parts[0][0]].sil)for(const z of Q){if((z[0]-v.W[0])*ax+(z[1]-v.W[1])*ay<0)continue;const w=T(A_.fn(z[0],z[1]));if(!b||w[1]>b[1])b=w;}return LOW[id]=b;}
// the smell: thin flat ribbons off the water, drifting to whoever isn't used to it
function fumes(c,t){for(let i=0;i<5;i++){const T=5.2,u=((t+i*T/5)%T)/T,x0=BAS[0]-90+i*42,dir=i<3?-1:-.35,P=[],Q=[];for(let k=0;k<=14;k++){const v=k/14,g=v*.42,y=BAS[1]-8-(u*230+g*170),x=x0+dir*(u*170+g*120)+16*sin(v*6+t*1.5+i*2)*(.3+u),w=(1-Math.abs(v*2-1))*(5+9*u);P.push([x-w,y]);Q.push([x+w,y]);}c.fillStyle='rgba(222,236,180,'+(.46*Math.min(1,u*5)*(1-u))+')';poly(c,P.concat(Q.reverse()),c.fillStyle);}}
function motes(c,t,f){for(let i=0;i<22;i++){const s=(i*.618)%1,x=140+((s*1700+t*(5+6*s)+16*sin(t*.4+i))%1700),y=300+(((i*.377)%1)*600+16*sin(t*.5+i*2)-t*(2+s*3)+6000)%600;c.fillStyle='rgba(255,246,214,'+(.22+.16*sin(t*.7+i*3))+')';c.beginPath();c.arc(x,y,1+s*1.2,0,7);c.fill();}}
// daylight from the windows: flat bands across the room, a little stronger and weaker as the clouds go
function beams(c,t){const a=.085+.025*sin(t*.31)+.012*sin(t*.83+1);for(const x of[176,1618]){c.fillStyle=`rgba(255,240,196,${a})`;poly(c,[[x,250],[x+176,250],[x+400,1010],[x+20,1010]],c.fillStyle);}}
const shade=(c,at,B,dx=0)=>oval(c,at.x+4*(at.dir||1)+dx,at.y-3,225*at.s,34*at.s*1.05,'rgba(40,32,28,.30)');
// tears: they well up at the lid, then run
function tear(c,B,n,at,x,y,len,t,ph,T=3.1){const u=((t+ph)%T)/T,g=sm(u,.0,.22),r=sm(u,.30,.80),k=1-sm(u,.80,.92);if(g*k<.03)return;const q=spot(n,at)(B.head(x-6*r,y+len*r)),R=7.4*at.s*g*k*1.25;c.fillStyle='#e4f4f8';c.strokeStyle='#5d8796';c.lineWidth=.5+R*.10;c.beginPath();c.moveTo(q[0],q[1]-R*2.1);c.bezierCurveTo(q[0]+R*.3,q[1]-R*.9,q[0]+R,q[1]-R*.3,q[0]+R,q[1]+R*.35);c.arc(q[0],q[1]+R*.35,R,0,Math.PI);c.bezierCurveTo(q[0]-R,q[1]-R*.3,q[0]-R*.3,q[1]-R*.9,q[0],q[1]-R*2.1);c.fill();c.stroke();}
const TEAR={jayden:[[566,392,34,0],[676,390,30,1.5]],des:[[612,372,44,.8],[700,372,20,2.2]],semm:[[592,366,54,1.9]],student:[[594,352,60,.4]]};
function world(c,t){const n=shot(t);ROOM.layer(c,'room');ROOM.sun(c,t,.9);beams(c,t);
  const P={jayden:[n<=3?jayM:jay,...jayP(t)],des:[des,...desP(t)],mate:[mate,...mateP(t)],semm:[semm,...semmP(t)],student:[stu,...stuP(t)]};
  for(const k in P)live(V,k,P[k][1],t,k==='student'&&t>15.8&&t<17.2?.3:k==='student'&&n>=4?.4:k==='semm'?.55:1);
  const go=k=>{const [B,p,at]=P[k];put(c,B,k,p,at);if(TEAR[k]&&t<35.3)for(const [x,y,l,ph]of TEAR[k]){if(n===7&&k!=='jayden'&&k!=='des'&&ph>1)continue;tear(c,B,k,at,x,y,l,t,ph);}};
  const qx=n===7||n===1?70:0,q2={x:1408+qx,y:975,s:sz(975)*.985,dir:-1},q3={x:1562+qx,y:985,s:sz(985)*.985,dir:-1};
  for(const k in P)if(k!=='student'&&k!=='semm')shade(c,P[k][2]);shade(c,P.student[2],0,t<17.2?-STEP*sm(t,GO,GO+.6):0);shade(c,q2);shade(c,q3);
  put(c,st3,'student3',qP(3,t),q3);put(c,st2,'student2',qP(2,t),q2);go('mate');go('des');go('jayden');go('semm');go('student');
  stool(c);oval(c,BAS[0]+4,BAS[1]+68,92,9,'rgba(40,24,14,.35)');K.basinBack(c,BAS[0],BAS[1],BS,0,wob(t),t,BO);
  rings(c,t);
  // hands on the rim and in the water go between the back of the bowl and the front
  const arms=(k,ks,x0,x1,y0,oval_)=>{const [B,p,at]=P[k];c.save();const m=c.getTransform(),X=v=>(Math.round(v*m.a+m.e)-m.e)/m.a,Y_=v=>(Math.round(v*m.d+m.f)-m.f)/m.d;c.beginPath();c.rect(X(x0),Y_(y0),X(x1)-X(x0),Y_(BAS[1]+30)-Y_(y0));c.clip();if(oval_){c.beginPath();c.ellipse(BAS[0],BAS[1],129,30,0,0,7);c.clip();}B.set(c,spot(k,at),at.s);B.pose(p);flex(B,p);for(const a of ks){const A_=B.arm[a];for(const [nm,how]of A_.v.parts)B.part(nm,how==='hand'?A_.hand:A_.fn);if(a==='N')laced(B,p);}c.restore();};
  arms('semm',['F'],BAS[0]-170,BAS[0]-97,BAS[1]-34);if(P.semm[1].over)arms('semm',['N'],BAS[0]-170,BAS[0]+60,BAS[1]-34);if(washing(t)&&t<27.6){arms('student',['F'],BAS[0]-130,BAS[0]+130,BAS[1]-40,1);arms('student',['N'],BAS[0]-130,BAS[0]+160,BAS[1]-40);}under(c,t);drops(c,t);K.basinFront(c,BAS[0],BAS[1],BS,0,BO);fumes(c,t);motes(c,t);}
// ------------------------------------------------------------------ the other wall, where there is a door again
const DS=.6,DX=650,DY=292,openT=trk(0,[[35.45,1.0,1,.80]]);
function pod(c,t){const O=openT(t),f=q=>[DX+(q[0]-812)*DS,DY+(q[1]-76)*DS];oval(c,DX+165,DY+576,205,14,'rgba(40,24,14,.35)');
  // what is on the other side: home, bright and orange
  c.save();c.beginPath();for(const F of POD.Y.open){F.forEach((q,i)=>{const [x,y]=f(q);i?c.lineTo(x,y):c.moveTo(x,y);});c.closePath();}c.clip();const x0=DX+30,x1=DX+290;c.fillStyle='#ffe6a0';c.fillRect(x0-20,DY,x1-x0+60,620);c.fillStyle='#fff3c8';poly(c,[[x0+120,DY],[x0+230,DY],[x0+90+20*sin(t*.5),DY+620],[x0-60,DY+620]],c.fillStyle);poly(c,[[x0+300,DY],[x0+380,DY],[x0+260+14*sin(t*.5+1),DY+620],[x0+190,DY+620]],'#fff3c8');c.restore();
  c.save();c.translate(DX,DY);c.scale(DS,DS);c.translate(-812,-76);POD.layer(c,'frame');c.restore();
  // the leaf, hinged on the left: shut over the opening, then all the way round
  const a=(1-O)*180,k=-cos(a*S.R)*1,wd=Math.abs(k),shut=k>0;if(wd>.012){c.save();if(shut){c.translate(DX+50*DS,DY+24*DS);c.scale(DS*1.2*wd,DS);c.translate(-487,-100);}else{c.translate(DX+8,DY);c.scale(DS*wd,DS);c.translate(-812,-76);}POD.layer(c,'leaf');c.restore();}
  if(O>.05){c.fillStyle=`rgba(255,226,140,${.34*O})`;poly(c,[[DX+50,DY+572],[DX+262,DY+572],[DX+430,DY+760],[DX+30,DY+760]],c.fillStyle);}}
function other(c,t){c.save();c.translate(1920,0);c.scale(-1,1);ROOM.layer(c,'room');ROOM.sun(c,t,.9);beams(c,t);c.restore();pod(c,t);
  const P={jayden:[jay,...jayP(t)],des:[desT,...desP(t)],mate:[mate,...mateP(t)]};for(const k in P)live(V,k,P[k][1],t);for(const k in P)shade(c,P[k][2]);for(const k of['mate','jayden','des'])put(c,P[k][0],k,P[k][1],P[k][2]);
  const O=openT(t);if(O>.05){c.fillStyle=`rgba(255,214,120,${.06*O})`;c.fillRect(0,0,1920,1080);}motes(c,t);}
const VIEW=[[772,690,1.55],[862,628,2.3],[1200,640,1.86],[1000,622,1.2],[1032,712,4.3],0,0,[900,632,2.25],[1000,652,1.46]];
function frame(c,t){const n=shot(t);if(n===5||n===6){c.setTransform(1,0,0,1,0,0);n===5?M.skin(c,t-C[5]):M.crack(c,t-C[6],1.5);}else{cam(c,...VIEW[n]);n===8?other(c,t):world(c,t);}const b=sm(t,42.1,42.55);if(b>0){c.setTransform(1,0,0,1,0,0);c.fillStyle='rgba(8,7,8,'+cl(b)+')';c.fillRect(0,0,1920,1080);}}
module.exports={END,frame,C};if(require.main===module)S.run(module.exports);
