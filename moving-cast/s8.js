// Scene 8, March. A year later. Approved sound: pre8.wav
const S=require('./stage'),F=require('./office');const {cam,trk,cl,mix,sm,sin,cos,gest,dirs,blink,rot,stand}=S;const V=S.talk('8');const END=50.2;
const A=require('./acting')(S,V),{des,jay,semm,mate,person,T,TI}=A;const anna=S.make('annab'),SMELL=new S.Fig('smell'),WRAP=new S.Fig('smellwrap'),BOWL=new S.Fig('bowl'),WASH=new S.Fig('washp');for(const f of[anna,SMELL,WRAP,BOWL,WASH])f.tint=TI;
// one child, a year old by now, in every shot (people/babyone.js; its face from build_smellwrap.py)
const ONE=require('./people/babyone')(S);anna.D.parts.babyhead=WRAP.D.parts.head;anna.D.parts.body.cols.push(['#5f7fa3',[[[296,836],[340,830],[360,940],[312,916],[292,892]]]]);S.SOLE.annab=1888;S.MID.annab=490;
const DS=.372,SS=.343,JS=.322,AS=.337,MS=.325,C=[6.9,12.75,17.55,26.55,35.55,40.55];
const YEAR=[['Apr',57],['May',36],['June',6],['July',3],['Aug',5],['Sept',12],['Oct',11],['Nov',11],['Dec',8],['Jan',10],['Feb',2],['Mar',null]],CW=700/12,COL=i=>660+CW*(i+.5);
// the sum he is doing on the plaster: the ones before
const SUM=['39','38','32','16','10','6','11','57','36'],WT=[-9,1.30,3.90,8.95,10.45,11.95,17.2,18.8,20.4];      // 39 is there already, 38 and 32 while Jayden goes along the board
const SY0=474,DY=37,XRT=[512,556,600],PX=i=>XRT[i%3],PY=i=>SY0+Math.floor(i/3)*DY;      // the sum: three to a row, at the height of his hand, so his arm hardly has to leave the way it was drawn
const NW=s=>s.length*18.2,WD=.66,prog=(t,i)=>cl((t-WT[i])/WD);
function sum(c,t){c.save();c.font='29px HW';c.fillStyle=c.strokeStyle='#0f0a08';c.lineWidth=1.25;c.lineJoin=c.lineCap='round';c.textAlign='right';      // written over firmly, so it can be read on a phone
  SUM.forEach((s,i)=>{const a=prog(t,i);if(a<=0)return;c.save();c.beginPath();c.rect(PX(i)-NW(s)-6,PY(i)-32,a>=1?NW(s)+12:(NW(s)+8)*a,44);c.clip();c.fillText(s,PX(i),PY(i));c.strokeText(s,PX(i),PY(i));c.restore();});c.restore();}
// where the point of the pencil is: on the stroke it is making, then back to the start of the next line, so that the hand is off what he has just written
const tipT=t=>{let i=-1;for(let k=0;k<WT.length;k++)if(t>=WT[k]-.34)i=k;if(i<0)i=0;const n=i,s=SUM[n],x0=PX(n)-NW(s)-3,yb=PY(n)-10,a=prog(t,n),on=a>0&&a<1,rest=m=>[PX(m)+4,PY(m)+16];const pen=[x0+(NW(s)+5)*a,yb+(on?8.5*sin(a*Math.PI*2*(s.length>1?3:1.6)):0)],pre=rest(Math.max(0,n-1)),aft=rest(n),go=sm(t,WT[i]-.30,WT[i]-.02),off=sm(t,WT[i]+WD+.04,WT[i]+WD+.34);return[mix(mix(pre[0],pen[0],go),aft[0],off),mix(mix(pre[1],pen[1],go),aft[1],off),on];};
const writing=t=>WT.reduce((m,q)=>Math.max(m,sm(t,q-.12,q)*(1-sm(t,q+.62,q+.8))),0);
function wall(c,t,people,o={}){F.B.layer(c,'room',t);F.board(c,{months:YEAR,upto:12,names:true});F.sign(c,'Door One: mothers who died');sum(c,t);people();F.motes(c,t,14,420,1580);}
// where everybody is on this side of the room, in every shot: the doctor at the left end, at his sum; Jayden where March is; Des by the other door
const {crew:CREW,go:STEP}=require('./crewacts');
const SX=332,JX=1160,DX8=1488,{walk}=require('./gait'),{reach,acts}=require('./semmacts');
const carry=(p,g,o={})=>{p.x=(p.x||0)+g.x;p.y=(p.y||0)+g.y;p.legs={F:{...g.legs.F,x:g.legs.F.x+(o.f||0)},N:{...g.legs.N,x:g.legs.N.x+(o.n||0)}};for(const k of['armF','armN']){const a=p[k];if(a&&a.w)p[k]={...a,w:[a.w[0]+g.x,a.w[1]+g.y*.8]};}return p;};      // a hand with a place of its own has to come along
const swing=(p,z,k,a=14)=>{if(k!=='F')p.armN={...p.armN,u:(p.armN.u||0)+a*z,f:(p.armN.f||0)+a*1.2*z,...(p.armN.h!==undefined?{h:p.armN.h+a*z}:{})};if(k!=='N')p.armF={...p.armF,u:(p.armF.u||0)-a*z,f:(p.armF.f||0)-a*1.2*z,...(p.armF.h!==undefined?{h:p.armF.h-a*z}:{})};};
const FXJ=T(COL(0),[[.7,.45,COL(1)],[1.45,.4,COL(2)],[1.95,.35,COL(3)],[2.4,.35,COL(4)],[2.75,.35,COL(5)],[3.05,.35,COL(6)],[3.35,.35,COL(7)],[3.65,.35,COL(8)],[3.95,.35,COL(9)],[4.3,.4,COL(10)],[4.75,.5,COL(11)]]),FYJ=T(446,[[1.4,.4,452],[4.6,.5,418]]);
function year(c,t){cam(c,846,474,1.74);wall(c,t,()=>{
    semmWrites(c,t);
    const fx=FXJ(t),fy=FYJ(t)+2*sin(t*2.3),bx=mix(fx-147,JX,sm(t,4.8,5.3))+2*sin(t*5)*sm(t,.5,1)*(1-sm(t,4.6,5)),at={x:bx,y:1004-3*Math.abs(sin(t*5.2))*sm(t,.5,1)*(1-sm(t,4.6,5)),s:JS,dir:1},h=S.inv('jayden',at,fx,fy);
    const j=A.add(A.jayP(t),t,{head:T(-6,[[1.5,.5,-3],[2.6,.5,-6],[4.7,.4,-9],[5.15,.35,-3],[6.2,.4,0]]),chest:T(1,[[4.7,.5,-2],[5.2,.4,2]]),gx:T(1,[[5.4,.16,.9]]),gy:T(-.7,[[1.5,.3,-.4],[4.6,.2,-.9],[5.5,.16,-.2]]),brow:T(.3,[[1.6,.4,.9],[4.8,.3,1.2]]),smile:T(.1,[[1.8,.5,.8],[4.7,.4,.35]])});const lo=sm(t,6.2,6.9);
    // his arm is really up (depth/board4.png), the tip of his finger on the month; only shoulder and elbow turn, a little
    j.armF={v:'raise'};{const g=reach(jay,j,'F','raise',[h[0],h[1]],[1017,220]);j.armF=g;if(t>=6.2){ // he has said it: the arm comes down, and he looks round for the doctor
      CREW(jay,{F:[[0,'raise',0,[g.u,g.f,g.h]],[6.2,'fist',.24,[0,10,10]],[6.44,'palm',.2,[4,26,26]],[6.64,'hang',.3]]})(j,t);
      j.face.gaze=[T(.9,[[6.42,.16,-.9]])(t),T(-.2,[[6.42,.16,0]])(t)];j.head+=T(0,[[6.40,.4,7]])(t);j.chest+=-3*lo;j.x-=14*lo;}}
    person(c,jay,'jayden',j,at);},{});F.caption(c,'April 1848','A year later',sm(t,.5,.9)*(1-sm(t,3.9,4.4)),{right:1});}
// he stands at the left end, past the board, with nothing in his head but the sum on the plaster in front of him
function semmWrites(c,t){const tip=tipT(t),at={x:SX,y:1000,s:SS,dir:1},h=S.inv('semm',at,tip[0],tip[1]);
  const up=T(0,[[7.2,.16,1],[8.5,.16,0],[11.4,.16,1],[12.2,.16,0],[17.95,.16,1],[18.6,.16,0],[22.1,.18,1],[23.6,.18,0]])(t),dn=T(0,[[23.6,.18,1]])(t);      // 1: he looks up from it, at whoever is talking to him
  const s=A.add(A.semmP(t),t,{head:T(5,[[7.1,.4,1],[8.6,.5,6],[11.35,.4,2],[12.4,.5,6],[17.9,.4,3],[19.2,.5,7],[21.8,.5,1],[23.8,.5,8],[25.2,.6,12]]),chest:T(3,[[7.2,.5,0],[8.8,.5,3],[23.9,.6,6]]),gx:()=>mix(mix(.85,1,up),.5,dn),gy:()=>mix(mix(cl((tip[1]-470)/160,.1,.6),.02,up),.9,dn),brow:T(.2,[[17.9,.4,.7],[24.0,.5,1]]),worry:T(.3,[[17.8,.5,.8],[23.9,.5,1]])});
  // he writes with the arm that is next to the wall
  // the arm is the drawn one with the pencil in it (pencilF); only shoulder and elbow turn, a little. when he has done, it sinks, pencil still in the hand
  const rest=T(0,[[22.6,.9,1]])(t),g=reach(semm,s,'F','pencilF',[h[0],h[1]]);s.armF={v:'pencilF',u:mix(g.u,16,rest),f:mix(g.f,44,rest),h:mix(g.h,40,rest)};
  person(c,semm,'semm',s,at);}
function both(c,t){cam(c,760,610,1.5);wall(c,t,()=>{semmWrites(c,t);
    const j=A.add(A.jayP(t),t,{head:T(-2,[[7.4,.4,2],[9.5,.35,-5],[11.3,.4,1],[12.3,.35,-3]]),chest:T(1,[[9.5,.4,4],[11.6,.5,-1]]),gx:()=>.95,gy:()=>-.15,brow:T(.4,[[8.4,.3,.9],[9.5,.3,1.2],[12.0,.2,1.5]]),smile:T(.1,[[9.4,.3,.3],[12.0,.35,1]])});// he comes forward to hear it said, and on "Nobody" he goes up on his toes
    j.x+=T(0,[[9.45,.5,30],[11.0,.6,16],[11.95,.35,34]])(t);j.y+=5;j.hip+=T(0,[[9.45,.5,2]])(t);const up=T(0,[[11.98,.26,1,.7],[12.5,.35,.35]])(t);j.sh+=10*up;j.y-=9*up;j.chest+=T(0,[[9.45,.45,4],[11.2,.6,1]])(t)-3*up;j.armN={u:j.armN.u-5*up,f:j.armN.f-14*up,h:j.armN.h-16*up};j.armF={u:mix(40,34,up),f:mix(94,78,up),h:mix(98,80,up)};person(c,jay,'jayden',j,{x:JX,y:1004,s:JS,dir:-1});});}
function grin(c,t){if(t<15.2)cam(c,1286,588,1.86);else cam(c,930,600,1.42);wall(c,t,()=>{if(t>=15.2)semmWrites(c,t);
    const d=A.add(A.desP(t),t,{head:T(-2,[[13.2,.35,4],[14.6,.4,-1],[15.4,.5,3]]),chest:T(0,[[13.1,.45,-3],[15.4,.6,1]]),gx:T(.9,[[15.5,.18,.95]]),brow:T(.4,[[13.1,.3,1.1],[15.6,.5,.4]]),smile:T(.6,[[13.1,.3,1],[15.6,.5,.4]]),worry:T(0,[[15.7,.5,.6]])});person(c,des,'des',d,{x:DX8,y:1000,s:DS,dir:-1});
    const t2=t>=15.2,j=A.add(A.jayP(t),t,{head:T(-4,[[13.0,.3,2],[13.7,.3,-4],[14.8,.4,3],[16.0,.35,-4],[17.2,.4,3]]),chest:T(0,[[12.9,.4,3],[15.3,.5,-1],[16.0,.4,3]]),smile:T(1,[[14.9,.5,.3],[15.5,.4,-.2]]),brow:T(1.2,[[14.9,.4,.3],[16.0,.3,.9]]),gx:T(.9,[[14.7,.16,-.8],[15.25,.05,.95]]),gy:T(-.3,[[15.3,.2,-.1]]),worry:T(0,[[15.5,.4,.6]])});person(c,jay,'jayden',j,{x:JX,y:1004,s:JS,dir:t2?-1:1});});}
// Des comes over from the other end, on his feet
const DB8=840,overD=walk(des,-(DX8-DB8)/DS,[['F',20.00,-1480],['N',20.36,-1110],['F',20.72,-740],['N',21.08,-370],['F',21.42,0],['N',21.72,0]],.33);
function before(c,t){cam(c,588,520,1.98);wall(c,t,()=>{semmWrites(c,t);if(t>19.6){const d=A.add(A.desP(t,{low:LOWB}),t,{head:T(2,[[21.0,.5,4],[21.8,.4,-1],[23.4,.5,5],[25.3,.6,8]]),chest:T(3,[[21.8,.45,5],[23.6,.6,3]]),gx:T(.9,[[24.2,.18,.6],[25.4,.18,.4]]),gy:T(.1,[[24.2,.18,.3],[25.4,.18,.8]]),brow:T(.4,[[21.8,.3,1],[24.6,.5,.8]]),worry:T(.4,[[21.8,.4,1]]),smile:()=>.35});if(t<22.1)STEP(d,overD,t,{f:14,n:-10,F:false});person(c,des,'des',d,{x:DB8,y:1002,s:DS,dir:-1});}});}
// ---------------------------------------------------------------- the office side: Anna at the door
function room(c,t,people,o={}){F.O.layer(c,'room',t);F.windowLight(c,t);F.list(c,{tiny:1});F.clock(c,592,372,46,615);F.O.layer(c,'desk',t);people();F.lamp(c,t);F.motes(c,t);}
// what the little one does: finds Mate's leaf, reaches for it and laughs; then the doctor is the most interesting thing in the room
const BHD=T(-2,[[27.3,.45,-12,.9],[29.0,.6,-3,.9],[31.6,.5,4],[33.2,.35,-5],[34.6,.6,2]]),BHX=T(0,[[27.3,.45,-12,.9],[29.0,.6,0,.9]]),BAR=T(0,[[27.5,.55,1,.85],[28.92,.6,0,.9]]);
function babyP(t){const fun=sm(t,27.75,28.0)*(1-sm(t,28.7,29.0));return{one:1,head:2.6*sin(t*1.9)+BHD(t)+3.5*fun*Math.abs(sin((t-27.7)*6.2)),hx:BHX(t),hy:-3*fun*Math.abs(sin((t-27.7)*6.2)),gaze:AC.looks([[26,.8,-.2],[27.22,-.95,-.45],[28.98,.85,-.25],[31.35,.9,.35],[33.15,.9,-.45],[34.6,.85,-.1]])(t),lid:blink(t,[27.22,28.95,31.2,33.9]),arm:BAR(t),wag:1.1*sin(t*2.3)+2.6*fun*sin(t*11),kick:1.1*sin(t*2.7)+1.2*fun*sin(t*9)};}
function annaP(t){return{x:0,y:0,chest:1.5+A.br(t,4,.5),sh:A.br(t,4,2),head:0,legs:stand(anna),armN:{},armF:{u:0,f:0},skirt:.05*sin(t*1.1),braid:2*sin(t*1.3),face:{smile:.7,brow:.1,worry:.1,gaze:[.7,.1],lid:Math.max(.05,blink(t,[27.4,30.1,32.0,34.3]))},baby:babyP(t)};}
// he comes over to her from his desk
const toHer=walk(semm,-1290,[['F',28.16,-900],['N',28.56,-470],['F',28.98,-60],['N',29.42,0],['F',29.80,0]],.36),off8=walk(semm,-160,[['N',34.30,120],['F',34.72,540],['N',35.14,960],['F',35.56,1380]],.36),ATD=acts([[0,'hang'],[30.95,'palmF',.65],[32.05,'palms',.6],[33.55,'hang',.5]]);
function atDoor(c,t){const early=t<29.2;if(t>=34.12&&!early)cam(c,690,560,2.5);else cam(c,mix(640,800,sm(t,27.95,29.45)),640,1.72);room(c,t,()=>{      // the picture goes with him as he walks in. (it used to hop 160 to the right in one frame, at 29.2)
    const k=T(0,[[26.6,.9,1,.95]])(t);
    if(early){const m=A.mateP(t,{shut:1});const bite=t>27.75?Math.abs(sin((t-27.75)*6.2))*(t<29.1?1:0):0;m.head=6+3*bite;m.chest=5;m.face.gaze=[.9,.8];m.face.big=t>27.8?.75:1;m.face.worry=t>27.8?.6:0;m.lv.bloom=.2;m.lv.droop=T(.2,[[27.6,.4,.75]])(t);m.lv.kick=0;person(c,mate,'mate',m,{x:372,y:992,s:MS,dir:1});}
    else{const m=A.mateP(t,{shut:1});m.head=T(4,[[31.4,.5,1],[33.3,.35,-4],[34.7,.6,2]])(t);m.chest=T(5,[[29.6,.6,2]])(t);m.face.gaze=[T(.9,[[34.5,.18,1]])(t),T(.5,[[29.4,.16,-.1],[31.7,.16,.25],[33.2,.16,-.25]])(t)];m.face.big=T(.75,[[29.6,.3,.9],[33.2,.2,1.1]])(t);m.face.worry=T(.6,[[29.8,.5,.1],[33.2,.3,.7]])(t);m.lv.bloom=.2;m.lv.droop=T(.75,[[29.5,.6,.2],[33.3,.4,.5]])(t);m.lv.kick=0;person(c,mate,'mate',m,{x:372,y:992,s:MS,dir:1});}
    const a=annaP(t);a.head=T(0,[[26.8,.5,3],[28.0,.4,9],[29.1,.4,-2],[30.6,.5,2],[33.3,.35,-4],[34.6,.6,-1]])(t);a.chest+=T(3,[[27.4,.6,0],[29.5,.5,4],[33.5,.5,0]])(t);if(early){a.face.gaze=[T(.8,[[27.9,.16,-.9]])(t),T(0,[[27.9,.16,.9]])(t)];a.face.smile=T(.6,[[28.0,.3,1]])(t);}
    else{a.face.gaze=[.85,T(-.2,[[31.6,.16,.3],[33.2,.14,-.25]])(t)];a.face.brow=T(.1,[[33.2,.2,1.1],[34.5,.5,.5]])(t);a.face.smile=T(.7,[[33.3,.3,.1],[34.9,.5,.5]])(t);a.face.worry=T(.1,[[33.3,.3,.5]])(t);}
    const o=T(0,[[29.35,.5,1,.8]])(t);const dn=T(0,[[34.28,1.25,1,.96]])(t);a.armF=early?{u:6,f:44,h:52}:{u:mix(mix(6,2,o),7,dn),f:mix(mix(44,8,o),46,dn),h:mix(mix(52,8,o),58,dn)};const atA={x:early?mix(470,600,k):600,y:1000-(early?7*Math.abs(sin(k*Math.PI*2.5)):0),s:AS,dir:1};person(c,anna,'annab',a,atA);
    if(early&&t>27.9){const s=A.semmP(t);toHer.dress(s,t);s.head+=2;s.face.gaze=[.9,.05];person(c,semm,'semm',s,{x:1062,y:1000,s:SS,dir:-1});}
    if(!early){const s=A.add(A.semmP(t),t,{head:T(3,[[30.2,.5,-1],[31.3,.5,5],[32.2,.4,10],[33.1,.35,-3],[33.9,.4,2]]),chest:T(0,[[31.1,.5,5],[32.3,.35,-3],[33.2,.4,2]]),gx:T(.9,[[31.2,.16,.8],[32.02,.16,.75],[32.75,.18,.5],[33.08,.16,.95],[33.95,.16,.5]]),gy:T(0,[[31.2,.16,.35],[32.02,.16,1],[32.75,.18,.85],[33.08,.16,0]]),brow:T(.2,[[32.3,.3,.9],[33.2,.3,1]]),worry:T(.3,[[32.2,.35,1]]),smile:T(-.1,[[30.4,.5,.3],[32.2,.3,-.4]])});
      // he opens a hand to her, and sees it. then the other one. "Wait." and he goes to wash them
      ATD(s,t,{b:A.br(t,2,1)});if(t<29.9)toHer.dress(s,t);if(t>=34.12){off8.dress(s,t);s.head=2;s.face.gaze=[.9,.2];}
      person(c,semm,'semm',s,{x:1062,y:1000,s:SS,dir:t<34.12?-1:1});}});}
// every finger. slowly, all of it: the soap goes back in its dish, palm over the back, fingers laced, the thumb, rinse, and then he looks at them
const HA=require('./handacts'),AC=require('./act5'),{arc,ikd}=AC;
const BC8=[1111,735],WS=[86,15.4],DISH=[1238,781];
const deep8=T(0,[[37.16,.34,1,.93],[37.46,.42,0,.93],[38.36,.34,1,.93],[38.66,.42,0,.93],[39.46,.36,1,.93],[39.92,.55,0,.93]]),kind8=t=>t<37.41?'over':t<38.61?'lace':t<39.74?'fist':'palm';
const rub8=T(0,[[36.38,.25,1.35],[37.12,.2,.2],[37.56,.25,1.45],[38.32,.2,.2],[38.78,.25,1.55],[39.42,.2,0]]),PH8=(()=>{const q=[0];for(let i=1;i<48*6;i++)q.push(q[i-1]+Math.max(0,rub8(35.5+i/48))/48);return t=>{const x=cl((t-35.5)*48,0,q.length-2),i=Math.floor(x);return mix(q[i],q[i+1],x-i);};})();
const put8=T(1,[[35.52,.34,0,.95]]),back8=T(0,[[35.92,.52,1,.93]]),out8=T(0,[[40.0,.6,1,.92]]),foam8=t=>sm(t,35.0,36.9)*(1-.92*sm(t,39.52,39.72));
const soap=(c,x,y,a)=>{const P=[[-23,1],[-20,-6],[-9,-11],[7,-13],[20,-9],[23,-1],[21,8],[9,12],[-13,12],[-22,8]],W=(p,q)=>{const z=a*S.R;return[x+p*cos(z)-q*sin(z),y+p*sin(z)+q*cos(z)];},f=(Q,col,lw)=>{c.beginPath();const n=Q.length,m=i=>{const u=Q[(i+n)%n],v=Q[(i+1+n)%n];return W((u[0]+v[0])/2,(u[1]+v[1])/2);};c.moveTo(...m(-1));for(let i=0;i<n;i++)c.quadraticCurveTo(...W(...Q[i]),...m(i));c.closePath();if(col){c.fillStyle=TI(col);c.fill();}if(lw){c.lineWidth=lw;c.strokeStyle='#1a1512';c.stroke();}};f(P,'#f3ede0');f([[-22,3],[-10,1],[0,4],[10,0],[22,1],[21,8],[9,12],[-13,12],[-22,8]],'#cfc4ae');f(P,null,2);};
function handsP(t,at,s){const k=kind8(t),d=cl(deep8(t),0,1.05),up=1-d,m=cl(rub8(t)/1.2),b=S.inv('semm',at,BC8[0]-14,BC8[1]-3),q=HA.scrub(k,PH8(t),m),sw=sin(t*6.5)*d,SL=HA.slip(k,d,sw),O=cl(out8(t)),A_=16+11*d-2*O,fo=k==='palm'?30:k==='lace'?44:26;
  const n=q.n.map((w,i)=>w*up+[-6+8*sw,-6-4*sw,-5+3*sw][i]*d+[-16,10,-12][i]*O),f=q.f.map((w,i)=>w*up+SL[i]+[26,-14,-10][i]*O),sp=(g,z_)=>g&&g.map((z,i)=>z&&[z[0]*up+(z_>0?(i===4||(k==='fist'&&!i)?fo:k==='lace'?[26,12,4,0][i]:0)*sm(d,.35,.9):0)+(i<4?(1.5-i)*-3*O*z_:-7*O*z_),z[1]*up+.05*O,z[2]*up+3*O]);
  const h=HA.hold(k,{x:b[0]-mix(k==='fist'?140:118,70,d)-6*O,y:b[1]-mix({over:134,lace:126,fist:120,palm:112}[k],{over:-92,lace:-126,fist:-106,palm:-120}[k],d)-58*O,a:A_,n,f,fn:sp(q.fn,1),ff:sp(q.ff,-1),fl:q.fl});if(d>.7)h.F.apart=1;return h;}
const WDX=+(process.env.WDX||300);      // the washstand stands by his desk, clear of where the two of them were
function wash(c,t){cam(c,1010+WDX,610,1.9);room(c,t,()=>{c.translate(WDX,0);const s_=.615,o=q=>[1040+(q[0]/1.5-960)*s_,330+(q[1]/1.5-80)*s_],d=cl(deep8(t)),m=cl(rub8(t)/1.2),pu=cl(put8(t)),bk=cl(back8(t)),O=cl(out8(t)),fm=foam8(t),r=sin(PH8(t)*2*Math.PI)*m*(1-d);
    c.fillStyle='rgba(40,30,34,.30)';c.beginPath();c.ellipse(985,1010,190,16,0,0,7);c.fill();
    const E=(x,y,a_,b_,f,st)=>{const q=o([x*1.5,y*1.5]);c.beginPath();c.ellipse(q[0],q[1],a_*s_,b_*s_,-.01,0,7);if(f){c.fillStyle=TI(f);c.fill();}if(st){c.strokeStyle='#1a1512';c.lineWidth=st;c.stroke();}},PL=(Q,f,w)=>{c.beginPath();Q.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.closePath();if(f){c.fillStyle=TI(f);c.fill();}if(w){c.lineWidth=w;c.strokeStyle='#1a1512';c.stroke();}};
    // the stool, with the dish and the soap as things of their own
    const cut=[[1199,752],[1276,752],[1276,793],[1199,793]];c.save();c.beginPath();c.rect(-300,-300,3000,2000);cut.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.closePath();c.clip('evenodd');BOWL.set(c,o,s_/1.5);BOWL.part('stool',(x,y)=>[x,y]);c.restore();
    c.save();c.beginPath();cut.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.clip();PL([[1190,763],[1300,775],[1300,800],[1190,800]],'#a87a50');c.strokeStyle='#1a1512';c.lineWidth=2.2;c.beginPath();c.moveTo(1190,763.5);c.lineTo(1300,775);c.stroke();c.restore();
    const el=(x,y,a_,b_,f,w)=>{c.beginPath();c.ellipse(x,y,a_,b_,0,0,7);if(f){c.fillStyle=TI(f);c.fill();}if(w){c.lineWidth=w;c.strokeStyle='#1a1512';c.stroke();}};
    el(DISH[0]+3,DISH[1]+7,33,7,'#64422b');el(DISH[0],DISH[1]+2,33,10,'#cfc6b4',2.2);el(DISH[0],DISH[1]-1,33,9.4,'#f1ece0',2);el(DISH[0],DISH[1]-.5,26,6,'#b9ad98',1.2);
    // he bends a long way over for the soap dish, less for the bowl
    const lean=(1-bk),at={x:958,y:1012,s:.372,dir:1},s=A.semmP(t);s.x=8+44*lean;s.y+=10+20*lean+84*d+3*Math.abs(r);s.hip=1+3*lean+2.5*d;s.chest+=8+13*lean+8*d+1.6*r;s.sh+=2*sin(PH8(t)*2*Math.PI-1)*m;s.head+=T(-4,[[35.95,.5,6],[37.2,.4,9],[37.7,.5,6],[39.0,.5,11],[39.9,.5,5],[40.2,.4,9]])(t)+r*.6;
    s.face.lid=Math.max(T(.26,[[36.1,.3,.34],[39.95,.3,.2]])(t),blink(t,[36.2,38.5,39.75]));s.face.gaze=AC.looks([[35.5,1,.75],[36.05,.85,1],[40.0,.9,.85]])(t);s.face.brow=T(.25,[[38.7,.4,.5],[40.0,.4,.75]])(t);s.face.worry=.6;s.face.smile=-.2;
    const q=handsP(Math.max(t,36.3),at,s),nw=T(-26,[[36.12,.32,0,.9]])(t);s.armN={...q.N,w:[q.N.w[0]-10*(1-bk),q.N.w[1]+nw],late:0};
    let sp=null;if(bk<.995){ // his left hand with the soap in it
      const G=[1094,806],ha=38-6*pu,lift=S.inv('semm',at,DISH[0]-6*pu,DISH[1]-9-26*pu),o_=rot(G,[982,802],ha+20),gw=[lift[0]-(o_[0]-982),lift[1]-(o_[1]-802)],g0=[...ikd(semm,s,'F','fGrip',gw),ha],g1=[...ikd(semm,s,'F','fOver',q.F.w),q.F.h-20],z=sin(cl(bk)*Math.PI);s.armF=arc(semm,'F',bk,g0.map((v,i)=>v+[-14,-50,-34][i]*z),g1,'fGrip','fOver',.42);if(s.armF.v==='fOver'){const cu=1-sm(bk,.45,.95);s.armF.fx=[0,1,2,3].map(i=>[(16+7*i)*cu,.55*cu,46*cu]).concat([[-14*cu,.1*cu,0]]);}
      if(t<35.9){semm.set(c,S.spot('semm',at),at.s);semm.pose(s);const w=S.spot('semm',at)(semm.arm.F.hand(...G));sp=[w[0]+1,w[1]+1,10*pu-2];}}else s.armF=q.F;
    s.armF.over=true;
    // the soap: in his hand, then in the dish
    if(sp)soap(c,...sp);else soap(c,DISH[0],DISH[1]-8,-2);
    {const A0=semm.arms;if(bk>.9)semm.arms=function(k,q){c.save();c.beginPath();c.rect(-300,-300,3000,2000);c.rect(BC8[0]-95,BC8[1]+15.5,190,130);c.clip('evenodd');A0.call(this,k,q);c.restore();};person(c,semm,'semm',s,at);delete semm.arms;}      // hands down in the water do not come out under the bowl
    // his arms once more on a sheet of their own, to lay over whatever part of the bowl they are in front of
    const M8=c.getTransform(),L8=wash.cv||(wash.cv=S.createCanvas(1920,1080)),l=L8.getContext('2d');l.setTransform(1,0,0,1,0,0);l.clearRect(0,0,1920,1080);l.setTransform(M8);const T8=S.spot('semm',at);semm.set(l,T8,at.s);semm.pose(s);HA.flex(semm,s);
    const lay=(ks,path)=>{l.save();l.setTransform(1,0,0,1,0,0);l.clearRect(0,0,1920,1080);l.setTransform(M8);semm.set(l,T8,at.s);for(const k of ks)semm.arms(k);if(ks.includes('N'))HA.laced(semm,s);l.restore();c.save();c.beginPath();path();c.clip();c.setTransform(1,0,0,1,0,0);c.drawImage(L8,0,0);c.restore();semm.set(c,T8,at.s);};
    E(1076,728,171,42,'#f1ece0',3.4);E(1076,731,152,33,'#cfc6b4',2);E(1076,738,140,25,'#a9bcc0',0);
    c.strokeStyle=TI('#dfe9ea');c.lineWidth=1.8;for(let i=0;i<4;i++){const k=((t*.9+i/4)%1);c.globalAlpha=(1-k)*.9*(1-.6*O);c.beginPath();c.ellipse(BC8[0]-8+3*r,BC8[1],(30+100*k)*s_,(6+17*k)*s_,0,0,7);c.stroke();}c.globalAlpha=1;
    lay(['F','N'],()=>{c.ellipse(BC8[0],BC8[1]-6.5,108.5,29.5,0,Math.PI,2*Math.PI);c.lineTo(BC8[0]+100,BC8[1]-2);c.ellipse(BC8[0],BC8[1]-4.6,93.5,20.3,0,0,Math.PI);});
    // what is below the water line is seen through the water, with foam on it
    const wl=BC8[1]+3,hump=[37.4,38.6,39.73].reduce((a,q)=>a+7*Math.exp(-(((t-q)/(t<q?.08:.16))**2)),0);c.save();c.beginPath();c.ellipse(BC8[0],BC8[1],WS[0],WS[1]+1,0,0,7);c.rect(BC8[0]-66,BC8[1]-8,120,12);c.clip();c.globalAlpha=.62+.25*sm(d,.4,.9);c.fillStyle=TI('#a9bcc0');c.beginPath();c.moveTo(BC8[0]-100,BC8[1]+40);for(let i=0;i<=50;i++){const x=BC8[0]-100+i*4;c.lineTo(x,wl-hump*Math.exp(-(((x-BC8[0]+6)/38)**2))+.6*sin(x*.2+t*3)+.4*sin(x*.4-t*4));}c.lineTo(BC8[0]+100,BC8[1]+40);c.fill();c.restore();
    const drift=t*.7,FO=[];c.save();c.beginPath();c.ellipse(BC8[0],BC8[1]+1,WS[0]-1,WS[1]-.5,0,0,7);c.rect(BC8[0]-70,BC8[1]-32,140,33);c.clip();for(let i=0;i<13;i++){const a=i*2.4+.12*sin(drift+i),ra=(i%3===0?.55:.86)+.04*sin(t*1.3+i),g=sm(t,34.6+i*.11,35.8+i*.14);FO.push([BC8[0]+cos(a)*WS[0]*ra,BC8[1]+1+sin(a)*WS[1]*ra*.86,(3.2+2.6*((i*.618)%1))*g]);}
    // where his hands go in, the foam closes over them
    if(d>.03)for(let i=0;i<9;i++)FO.push([BC8[0]-46+i*9.5+2*sin(t*4+i),BC8[1]+1+3*sin(i*2.1)-hump*.7,(4.5+2.4*((i*.618)%1))*sm(d,.15,.8)*fm]);{const pl=[37.41,38.61].reduce((m,q)=>Math.max(m,Math.exp(-(((t-q)/(t<q?.10:.15))**2))),0);if(pl>.08)for(const [x,y,rr]of[[-50,-5,7],[-43,-13,7.5],[-34,-17,8],[-24,-15,8],[-15,-9,7.5],[-6,-4,6.5],[-30,-7,8],[-40,-3,6]])FO.push([BC8[0]+x,BC8[1]+y*pl+2,rr*pl]);}   // the plunge heaps the foam up over his hands
    HA.foam(c,FO.sort((a,b)=>a[1]-b[1]),t,1);c.restore();
    // foam on his skin: it sits on the hand and goes with it
    if(fm>.05&&d<.98){const W=S.spot('semm',at),N=semm.arm.N,F=semm.arm.F,P=[];const on=(A_,x,y,rr)=>{const w=W(A_.fn(x,y));if(w[1]<wl-1)P.push([...w,rr*.72*fm*(1-sm(d,.6,.95))]);};for(const [x,y,rr]of FOAM[kind8(t)]||FOAM.over)on(N,x,y,rr);if(bk>.98)for(const [x,y,rr]of(FOAM[kind8(t)+'F']||[]))on(F,x,y,rr);HA.foam(c,P,t,1);}
    BOWL.set(c,o,s_/1.5);BOWL.part('front',(x,y)=>[x,y]);
    // an arm that comes over the rim lies on it, not under it
    if(d>.05)lay(['N'],()=>c.rect(BC8[0]-150,BC8[1]-60,58,61));if(bk<.62)lay(['F'],()=>c.rect(BC8[0]+58,BC8[1]-60,200,140));
    // drops off his fingertips
    for(const [k,i,t0]of DROP8){const u=(t-t0)/.30;if(u<0||u>1)continue;const q=dropAt8(k,i,t0,at);if(!q||q[1]>BC8[1]-8)continue;const y=mix(q[1]+2,BC8[1]+2,u*u);if(y<q[1])continue;c.beginPath();c.ellipse(q[0],y,1.7,1.9+1.4*u,0,0,7);c.fillStyle='#e6f0f1';c.fill();c.lineWidth=.8;c.strokeStyle='#7f9aa0';c.stroke();}});}
// spots for the foam, in the drawing of each hand
const FOAM={over:[[652,801,9],[678,810,12],[697,793,8],[695,826,9],[722,816,8],[747,829,6]],lace:[[655,787,9],[683,792,11],[685,767,7],[708,791,8],[675,809,8]],fist:[[645,778,8],[667,780,10],[691,781,8],[676,802,8],[688,760,6]],palm:[]};
const DROP8=[['N',1,40.04],['F',0,40.12],['N',2,40.2],['F',1,40.28],['N',0,40.33],['F',2,40.4]],DM8={},dropAt8=(k,i,t0,at)=>{const id=k+i+t0;if(!(id in DM8)){const s=A.semmP(t0);s.x=8;s.y+=10+84*cl(deep8(t0));s.hip=1+2.5*cl(deep8(t0));s.chest+=8+8*cl(deep8(t0));const q=handsP(t0,at,s);s.armN=q.N;s.armF=q.F;semm.set(null,S.spot('semm',at),at.s);semm.pose(s);HA.flex(semm,s);DM8[id]=S.spot('semm',at)(HA.tip(semm,k,i));}return DM8[id];};
const LOWB=T(0,[[19.0,1.0,.25]]);
const BC=[2142,752];
// she takes it in both of hers. nobody speaks. Three small things happen, with room round each:
//   42.95 she breathes him in: shoulders and chest up, held a moment, let go    45.75 her grip softens, and she opens her eyes to him    47.75 his shoulders finally come down
const BREATH=T(0,[[42.95,1.2,1,.95],[44.72,1.05,-.30,.95],[45.85,1.1,0,.95]]),SOFT=T(0,[[45.75,.75,1,.95]]),OPENS=T(0,[[46.22,.42,1,.95]]),LETGO=T(0,[[47.42,.4,-.16,.95],[47.78,.95,1,.86]]);
// her eyes, closed in the drawing: skin over the lashes, then the same eyes she has in the doorway. o 0 shut .. 1 open, g where she looks
const EYE_N=[[1142,350],[1143.5,341],[1149,333],[1159,328],[1170,328.5],[1180,334],[1187,342],[1184,350.5],[1176,357.5],[1163,361.5],[1150,358.5]].map(q=>[q[0]*1.5,q[1]*1.5]),EYE_F=[[1092,363],[1091,353],[1095,344],[1102,341],[1109,346],[1113,355],[1112.5,361],[1106,366],[1098,367.5]].map(q=>[q[0]*1.5,q[1]*1.5]);
function herEyes(F,W,o,g){if(o<.03)return;const P=(L,c)=>F.poly(L.map(q=>[q[0]*1.5,q[1]*1.5]),W,c);P([[1140,356],[1144,350],[1145,337],[1158,332],[1176,333],[1190,337],[1193,343],[1180,357],[1163,363.5],[1146,362]],'#fbc39c');P([[1090,368],[1089,358],[1092,349],[1102,346],[1110,350],[1114,358],[1113,364],[1104,370],[1095,371]],'#fbc39c');
  // big soft pupils, arched lids, the lower lid pushed up a little by the smile
  const l=1-.97*o,lash=(L,w)=>F.line(L.map(q=>[q[0]*1.5,q[1]*1.5]),W,w);F.eye(EYE_F,W,l,g,{pc:[1101.5*1.5,355*1.5],pr:[10,17],pk:[5,7],lw:7,flick:[-1,1,2,1],hi:1,low:.5*o});F.eye(EYE_N,W,l,g,{pc:[1164*1.5,345.5*1.5],pr:[15.5,20.5],pk:[13,7],lw:9.5,flick:[0,3,7,-4],hi:1,low:.5*o});if(o>.5){const k=(o-.5)*2;lash([[1185,338],[1190+3*k,335-2*k]],5.5);lash([[1187,342],[1193+3*k,341-k]],5);}}
// her mouth, whole, now that his hand moves off it. k: how much she smiles
function herMouth(F,W,k){const P=L=>L.map(q=>[q[0]*1.5,q[1]*1.5]);F.poly(P([[1113,417],[1122,421],[1136,423],[1152,419.5],[1166,413],[1176,409],[1177,418],[1166,427],[1160,437],[1142,443],[1126,443],[1115,436]]),W,'#fbc39c');F.poly(P([[1121,424],[1128,420.5],[1135,421.5],[1143,419],[1156,418.5],[1166,416],[1150,424.5],[1134,428.5],[1122,429]]),W,'#ee9f80');F.poly(P([[1123,431],[1136,430.5],[1150,427],[1158,424.5],[1153,433],[1140,437.5],[1127,437]]),W,'#ee9f80');
  F.line(P([[1119,428+k],[1127,429.5+k],[1137,428.5+k],[1150,424.5+.5*k],[1163,418.5-.6*k],[1172+k,412.5-2.2*k]]),W,5);F.line(P([[1170+k,410.5-2.4*k],[1174.5+k,412-2*k],[1176+k,415.5-1.5*k]]),W,3.4);F.line(P([[1131,439.5],[1140,440],[1149,436.5]]),W,2.6,'#a8603f');}
// the end. his clean hand, open. hers comes up under his wrist, and she bends to it, eyes shut, and breathes in. everybody whole (annab, semm): his palm is the one from depth/showme.png, her open hand the one from vienna/anna-baby.png
const HA8={x:752,y:1003,s:.337,dir:1},HS8={x:1074,y:1000,s:.345,dir:-1};
function hand(c,t){cam(c,912,512,2.72);room(c,t,()=>{const br_=BREATH(t),so=SOFT(t),op=OPENS(t),lg=LETGO(t),up=T(0,[[41.55,1.25,1,.95]])(t),nod=T(0,[[46.98,.34,5,.95],[47.32,.42,0,.95]])(t),lf=cl(T(0,[[47.95,1.1,1,.95]])(t),0,1),come=T(0,[[40.60,.62,1,.92]])(t),low=op*.55;
    // him: he holds it out to her and hardly dares to. everything he has been holding up since April goes down at the end: shoulders first, then the head, then the face
    const s=A.semmP(t);s.x=6*sin(t*.7);s.chest=2+1.5*up+A.br(t,1,.5)+3.5*Math.max(0,lg);s.sh=10+6*Math.max(0,br_)+A.br(t,2,2)-30*lg;s.head=T(5,[[41.7,.8,8],[43.0,.6,9],[46.9,.6,7]])(t)+3*lg;s.armN={u:A.br(t,.6),f:A.br(t,.8,.4),h:0};
    s.armF={v:'showF',u:mix(5,-13,up)-1.2*br_+1.5*so,f:mix(9,-19,up)-1.6*br_+2*so,h:mix(8,-12,up)-1*br_+2*so};
    s.face.gaze=[mix(.8,.92,op),T(.75,[[43.2,.3,.45],[46.45,.2,.08]])(t)];s.face.lid=Math.max(.06+.12*lf,blink(t,[41.7,45.35,47.62]));s.face.brow=T(.3,[[40.8,.4,.8],[43.0,.6,.6],[46.5,.3,.9],[47.9,.9,.25]])(t);s.face.worry=mix(.95,.35,lf);s.face.smile=mix(-.25,.75,lf);
    // her: down to his hand, a little closer as she breathes in, then up and back to look at him
    const a=annaP(t);a.chest=mix(3,16,up)-2.5*Math.max(0,br_)-5*low+A.br(t,.6);a.sh=11*br_+A.br(t,2,1)-4*so;a.head=mix(5,19,up)+2.2*Math.max(0,br_)+2.4*so-19*low+nod;a.x=10*up;a.face.lid=Math.max(cl(T(.12,[[41.95,.45,1,.95]])(t))*(1-op),op*blink(t,[48.85]));a.face.gaze=[.92,mix(.7,-.42,op)];a.face.smile=.35+.25*so+.35*op;a.face.brow=T(.1,[[41.9,.6,.3],[42.95,1.0,.55],[45.8,.7,.15]])(t);a.face.worry=T(.35,[[42.95,1.0,.5],[45.8,.7,.05]])(t);
    a.baby={...a.baby,head:2.2*sin(t*1.2)+T(3,[[43.0,.6,-1],[46.6,.5,-6]])(t),gaze:AC.looks([[40,.95,.15],[43.1,.95,-.15],[45.2,.8,-.75],[46.5,.95,-.4]])(t),lid:blink(t,[42.4,44.9,48.1])};
    // her hand goes where his wrist is and stays under it
    semm.set(null,q=>q,1);semm.pose({...s,legs:s.legs||stand(semm)});const W=S.spot('semm',HS8)(semm.arm.F.W),tg=S.inv('annab',HA8,W[0]-mix(38,19,come),W[1]+mix(92,35,come));a.armF={bend:1,w:tg,h:mix(34,mix(2,-16,up),come)+3*so};
    person(c,anna,'annab',a,HA8);person(c,semm,'semm',s,HS8);if(process.env.DBG){const A_=anna.arm.F;console.log(t.toFixed(2),'her u',A_.u.toFixed(0),'el',(A_.f-A_.u).toFixed(0),'wr',(A_.h-A_.f).toFixed(0),'miss',Math.hypot(tg[0]-A_.W[0],tg[1]-A_.W[1]).toFixed(0));}});}
function frame(c,t){if(t<C[0])year(c,t);else if(t<C[1])both(c,t);else if(t<C[2])grin(c,t);else if(t<C[3])before(c,t);else if(t<C[4])atDoor(c,t);else if(t<C[5])wash(c,t);else hand(c,t);const k=Math.max(sm(t,END-.75,END-.06),1-sm(t,0,.35));if(k>0){c.setTransform(1,0,0,1,0,0);c.fillStyle=`rgba(12,9,8,${k})`;c.fillRect(0,0,1920,1080);}}
module.exports={END,frame,init(){}};if(require.main===module)S.run(module.exports);
