// Scene 3, Everything it isn't. His office. Approved sound: mix3.wav
const S=require('./stage'),F=require('./office');const {cam,put,shadow,lerp,stand,trk,st,blink,cl,mix,sm,rot,sin,cos,foot,sink,dirs,gest,inv}=S;const V=S.talk('3');
const des=S.make('des'),jay=S.make('jayden'),semm=S.make('semm');S.SOLE.semm=1945;S.MID.semm=470;S.SOLE.priest=1940;
const PV=new S.Fig('jaybend'),PH=new S.Fig('phone');
const EVE=S.tinter([.93,.93,.90]);for(const f of[des,jay,semm,PV,PH])f.tint=EVE;
const END=60.5,C=[2.95,11.35,19.35,30.35,36.45,46.75,53.95,56.0];
const DS=.372,SS=.343,JS=.322,GY=1004;
const SH='rgba(40,30,34,.30)';
const br=(t,p=0,k=1)=>sin(t*1.6+p)*k;
// talking heads: small nods that land on the loud bits, never every word
const nod=(w,t)=>{const a=V.lip(w,t),b=V.lip(w,t-.12);return(a[0]*.6+b[0]*.4);};
// ---- walking in: feet first
function walk(B,t,o){const n=o.falls.length,f={F:[[],[]],N:[[],[]]};o.falls.forEach((q,i)=>{const k=(i+(o.first||0))%2?'N':'F';f[k][0].push(q);f[k][1].push(o.at[i]);});const J=B.J,A=o.air||.34,L={};for(const k of['F','N']){const jj=J.legs?{ank:J.legs[k].ank,toe:[J.toe[0]+(J.legs[k].ank[0]-J.ank[0]),J.toe[1]+(J.legs[k].ank[1]-J.ank[1])],heel:[J.heel[0]+(J.legs[k].ank[0]-J.ank[0]),J.heel[1]+(J.legs[k].ank[1]-J.ank[1])]}:J;const q=foot(jj,f[k][0],f[k][1],t,{air:A});L[k]=J.legs?q:{...q,x:q.x+(k==='N'?J.hipN[0]-J.hipF[0]:0),y:q.y+(k==='N'?17:0)};}
  return L;}
// steps for a person: from x0 to x1 (drawing units) starting t0, step length and time
function gait(t0,x0,x1,step,dt){const n=Math.max(2,Math.round((x1-x0)/step)),fl=[t0-2*dt,t0-dt],at=[x0-step*.0,x0];for(let i=0;i<n;i++){fl.push(t0+dt*(i+1));at.push(Math.min(x1,x0+step*(i+1)));}fl.push(t0+dt*(n+1));at.push(x1);return{falls:fl,at,t1:t0+dt*(n+1),n,dt,t0,x0,x1,step};}
function gaitBody(g,t){const u=cl((t-g.t0+g.dt*.4)/(g.t1-g.t0)),r=mix(g.x0,g.x1,cl(u<.12?u*u/.24:u>.88?1-(1-u)*(1-u)/.24:(u-.06)/.88)),w=sm(t,g.t0-.1,g.t0+.25)*(1-sm(t,g.t1-.35,g.t1+.05)),h=(t-g.t0)/(2*g.dt)*2*Math.PI;return{r,w,h};}
// ---- Des
const DB=(t,B)=>blink(t,B);
function desBase(t){const q=V.lip('des',t),p={x:0,y:0,hip:-1,chest:2+br(t,1,.5),sh:br(t,1,2),head:nod('des',t)*-3+trk(1,[[3.2,.6,-2],[5.8,.5,2],[9.0,.6,-1],[11.6,.35,6],[12.9,.4,-2],[14.9,.35,3],[17.9,.5,-3],[20.0,.6,2],[24.0,.6,-2],[31.0,.4,4],[33.4,.5,-2],[37.4,.5,2],[41,.6,-1]])(t),legs:stand(des,{f:14,n:-10}),face:{}};
  p.armN={u:-2,f:-8,h:-6};const up=biteT(t);{const lo=LOW(t);p.armF={v:'sand',w:[mix(mix(842,770,up),900,lo)+3*sin(t*1.1),mix(mix(846,690,up),986,lo)],h:mix(mix(0,-12,up),36,lo)};}
  const ch=chew(t),a=t*2*Math.PI*1.7;p.face={open:Math.max(q[0]*30,up>.5?26*sm(up,.5,.9):0),wide:q[1],jaw:q[0]*16+(up>.5?24*sm(up,.5,.9):0)+ch*(4-4*cos(a)),chew:ch*sin(a),bulge:ch*.8,tash:ch*1.4*sin(a+.6),smile:.45,brow:trk(.15,[[11.6,.3,.9],[12.9,.4,.4],[15.0,.3,1.1],[18.2,.5,.3],[32.6,.2,1],[33.8,.4,.4]])(t),worry:trk(0,[[15.0,.4,.5],[19.5,.6,.1]])(t),lid:Math.max(.04,blink(t,[1.2,4.4,7.7,10.6,13.0,16.4,19.4,22.7,25.8,28.4,31.3,34.4,38.0,41.6,44.9])),gaze:[.8,.05]};return p;}
const BITES=[8.3,40.9],LOW=trk(0,[[18.5,.7,.32],[22.35,.9,.85],[29.4,.9,.35]]);const biteT=t=>BITES.reduce((m,b)=>Math.max(m,sm(t,b-.55,b-.05)*(1-sm(t,b+.12,b+.6))),0);const chew=t=>BITES.reduce((m,b)=>Math.max(m,sm(t,b+.2,b+.45)*(1-sm(t,b+1.9,b+2.4))),0)*(1-V.on('des',t));
// ---- Semmelweis
function semmBase(t){const q=V.lip('semm',t),p={x:0,y:0,hip:0,chest:2+br(t,2,.5),sh:br(t,2,2),head:-nod('semm',t)*3,legs:stand(semm,{f:8,n:-4}),armN:{u:2+br(t,2,.5),f:-4},armF:{u:2,f:-4},face:{open:q[0],wide:q[1],smile:-.1,lid:Math.max(.02,blink(t,[1.9,5.4,7.0,9.8,12.6,14.9,17.5,21.0,24.2,27.6,30.2,34.9,38.4,42.2,44.0,48.4,51.8])),gaze:[.8,.05],brow:.1},coat:0};return p;}
// ---- Jayden
function jayBase(t){const q=V.lip('jay',t),p={x:0,y:0,hip:0,chest:2+br(t,.4,.6),sh:br(t,.4,2),head:-nod('jay',t)*3,legs:stand(jay,{f:6,n:-6}),armN:{u:4+br(t,.5,.6),f:-6,h:-4},armF:{u:40,f:92,h:96},face:{open:q[0],wide:q[1],smile:.02,lid:Math.max(.02,blink(t,[1.5,4.1,6.6,9.5,14.2,18.6,21.8,25.1,27.9,31.0,33.9,36.9,39.8,43.4,46.4,49.6])),gaze:[.8,0],brow:.15},hair:0};return p;}
// a gesture = where an arm goes at a time; FK numbers slide on springs
const arm=(K,v)=>t=>({v,u:K.u(t),f:K.f(t),h:K.h?K.h(t):undefined});
const T=trk;
// ================================================================= shots
// he starts out in the corridor, behind the door frame. the falls are the ones the sound has
const GS=gait(.15,-1560,0,330,.40),GJ=gait(.75,-1600,0,320,.36);
// the floor runs a little downhill in the picture from the corridor to where he stands: his feet are on it all the way
const ramp=(p,k)=>{const D=jay.J.hipN[0]-jay.J.hipF[0];p.y+=p.x*k;for(const q of['F','N']){const L=p.legs[q];L.y+=(L.x-jay.J.ank[0]-(q==='N'?D:0))*k;}};
// what can be seen of somebody who is still in the corridor: nothing on this side of the near door post
const DOORWAY=c=>{c.beginPath();[[221,0],[1920,0],[1920,1080],[330,1080],[221,1000]].forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();c.clip();};
function entering(B,g,t,p){const q=gaitBody(g,t),L=walk(B,t,{falls:g.falls,at:g.at,air:g.dt*.86});p.x=q.r+0;p.legs=L;p.y=q.w*12*(1-cos(2*q.h-.9))/2;let need=0;const J=B.J,l=B.L1+B.L2;for(const k of['F','N']){if(L[k].air)continue;const hk=(J.legs?J.legs[k].hip:J['hip'+k]),d=Math.min(Math.abs(L[k].x-hk[0]-p.x),l*.7);need=Math.max(need,L[k].y-Math.sqrt(l*l-d*d)-(hk[1]));}p.y=Math.max(p.y,need);p.chest+=q.w*(4+1.5*sin(2*q.h));p.hip+=q.w*1.5*sin(q.h);p.head+=q.w*(-2+1.4*sin(2*q.h+.6));const s=sin(q.h);p.armN={u:mix(p.armN.u||0,-20*cos(q.h),q.w),f:mix(p.armN.f||0,-22*cos(q.h-.4)-14,q.w)};return{q,s};}
function wide(c,t){cam(c,960,540,1);room(c,t,()=>{
    const d=desBase(t);d.face.gaze=[.9,-.5];d.head-=4;put(c,des,'des',d,{x:1356,y:1012,s:DS,dir:-1});
    const s=semmBase(t),g=entering(semm,GS,t,s);s.armF={u:mix(2,22*cos(g.q.h),g.q.w),f:mix(-4,18*cos(g.q.h-.4)-10,g.q.w)};s.coat=g.q.w*(-1.1+.5*sin(2*g.q.h));s.face.gaze=[.9,0];person(c,semm,'semm',s,{x:1048,y:996,s:SS,dir:1});
    const j=jayBase(t),h=entering(jay,GJ,t,j);j.armF={u:mix(40,30+20*cos(h.q.h),h.q.w),f:mix(92,60+18*cos(h.q.h-.4),h.q.w),h:mix(96,70,h.q.w)};j.face.gaze=[trk(.9,[[1.5,.3,.2],[2.3,.3,.9]])(t),-.3];ramp(j,.085);c.save();if(t<2.4)DOORWAY(c);person(c,jay,'jayden',j,{x:640,y:1002,s:JS,dir:1,sy:j.x*.085*JS});c.restore();});}
function person(c,B,n,p,at){const w=at.s*170;const x=at.x+(at.dir||1)*(p.x||0)*at.s,y=at.y+(at.sy||0);c.fillStyle=SH;c.beginPath();c.ellipse(x+14,y+2,w*1.15,w*.17,0,0,7);c.fill();c.beginPath();c.ellipse(x+w*1.0,y-6,w*1.2,w*.11,-.05,0,7);c.fill();put(c,B,n,p,at);}
function room(c,t,people,o={}){F.O.layer(c,'room',t);F.windowLight(c,t);F.list(c,{tiny:o.tiny||0});F.clock(c,592,372,46,225);if(o.hall)o.hall();if(!o.over)F.O.layer(c,'desk',t);people();if(o.over)F.O.layer(c,'desk',t);F.lamp(c,t);F.motes(c,t);}
// the trio, talking: Jayden and Semmelweis face each other, Des reads the list behind them
function trio(c,t,o={}){cam(c,o.cx||970,o.cy||662,o.z||1.5);room(c,t,()=>{
    const d=desBase(t);const read=t<11.4;d.face.gaze=read?[1,-.7]:[.8,.05];if(read){d.head-=6;}else{d.face.gaze=[T(.8,[[25.25,.16,.5],[26.25,.16,.8]])(t),T(.05,[[25.25,.16,.9],[26.25,.16,0]])(t)];d.face.smile=T(.45,[[18.6,.6,.25],[22.5,.6,-.1],[29.3,.5,.4]])(t);d.face.worry+=T(0,[[22.5,.6,.6],[29.3,.6,0]])(t);d.head+=T(0,[[22.4,.8,5],[25.2,.4,9],[26.3,.4,3],[28.95,.35,-3]])(t);d.x+=T(0,[[22.6,.9,-14],[28.9,.6,0]])(t);d.sh-=T(0,[[22.4,.8,8],[28.9,.5,0]])(t);}person(c,des,'des',d,{x:1356,y:1012,s:DS,dir:-1});
    const s=semmBase(t);
    if(t<11.4){const e1=T(0,[[5.62,.42,1,.8],[6.72,.5,0]])(t),e2=T(0,[[6.95,.45,1,.85],[8.45,.75,0]])(t);          // "midwives": over there. "doctors": that is him, a hand on his own chest. then both just drop
      if(e1>.02)s.armF=gest(semm,'F',e1,'fPalm',[72,-38,-6]);if(e2>.02)s.armN=gest(semm,'N',e2,'nBack',[129,-13,-5]);s.sh-=T(0,[[8.5,.6,9],[10.7,.6,0]])(t);s.chest+=T(0,[[5.6,.5,3],[8.4,.5,-3],[10.7,.6,1]])(t);s.head+=T(0,[[3.3,.5,3],[5.6,.4,-2],[6.9,.4,2],[8.35,.4,-5],[10.0,.5,4]])(t);s.face.brow=T(.1,[[5.6,.4,.4],[8.3,.4,.9],[10.5,.5,.1]])(t);s.face.worry=T(.1,[[8.3,.5,.8]])(t);s.face.gaze=[T(.85,[[8.5,.16,.2],[9.5,.16,.85]])(t),T(.35,[[8.5,.16,.8],[9.5,.16,.3]])(t)];}
    else{const bell=T(0,[[21.0,.45,1,.8],[24.0,.6,0]])(t),ring=bell*Math.max(0,sin((t-21.5)*7.4))*(t>21.4&&t<23.7?1:0),emb=T(0,[[28.95,.5,1,.9]])(t);            // rings a little bell that isn't there
      {const rg=t>21.4&&t<23.9?sin((t-21.4)*7.4)*sm(t,21.4,21.7)*(1-sm(t,23.5,23.9)):0;s.armF=gest(semm,'F',bell,'fFist',[64,-74+9*rg,-46+30*sin((t-21.52)*7.4)*Math.abs(rg)]);}if(emb>.02&&t>28)s.armF=HEADARM(emb,t);s.chest+=T(0,[[19.6,.5,2],[23.7,.6,-2],[26.6,.4,1],[28.6,.5,5]])(t);s.head+=T(1,[[19.6,.4,-2],[21.2,.5,3],[23.8,.5,-3],[26.0,.4,3],[28.5,.4,9],[29.7,.5,5]])(t);s.face.brow=T(.3,[[21,.4,.8],[24,.5,.5],[28.5,.3,.7]])(t);s.face.worry=T(.3,[[24,.6,.8],[28.5,.4,1]])(t);s.face.gaze=[T(.85,[[21.1,.16,1],[22.4,.2,.8],[28.5,.14,-.1],[29.6,.16,.85]])(t),T(.35,[[21.1,.16,-.2],[22.4,.2,.35],[28.5,.14,.9],[29.6,.16,.35]])(t)];}
    person(c,semm,'semm',s,{x:1048,y:996,s:SS,dir:-1});
    const j=jayBase(t),ask=T(0,[[2.9,.5,1],[5.3,.7,0],[19.95,.6,-.7],[24.4,.7,-1.1],[26.3,.5,1],[28.9,.6,.2]])(t);j.x+=15*ask;j.y+=3*Math.abs(ask);j.hip+=.8*ask;j.sh+=T(0,[[20.35,.8,-7],[26.2,.5,0]])(t);j.armN={u:4-5*ask+br(t,.5,.6),f:-6-6*ask,h:-4-4*ask};j.chest+=T(0,[[2.9,.4,4],[5.4,.6,0],[8.3,.5,-2],[26.4,.4,4],[28.6,.5,-1]])(t);j.head+=T(0,[[2.85,.35,-4],[4.4,.4,1],[7.0,.5,4],[9.0,.5,-1],[20.35,.6,5],[21.7,.5,2],[24.55,.5,8],[25.8,.5,1],[26.3,.35,-5],[28.8,.4,3]])(t);j.face.brow=T(.2,[[2.9,.3,.8],[5.6,.4,.2],[24.0,.4,1],[26.4,.3,.7],[28.9,.25,1.2]])(t);j.face.smile=T(.25,[[20.3,.6,-.25],[24.2,.5,-.5],[28.95,.3,.7]])(t);j.face.worry=T(0,[[20.4,.6,.7],[28.9,.4,0]])(t);j.face.gaze=[T(.85,[[24.7,.16,.4],[25.7,.16,.85]])(t),T(-.3,[[21.25,.16,-.05],[23.3,.2,-.35],[24.7,.16,.75],[25.7,.16,-.3]])(t)];person(c,jay,'jayden',j,{x:640,y:1002,s:JS,dir:1});},o);}
const HEADARM=(u,t)=>gest(semm,'F',u,'headF',[24+1.5*sin((t-29)*7)*sm(t,29.3,29.6),-126+3*sin((t-29)*7)*sm(t,29.3,29.6),-128]);
// Des and the doctor, close, with the last line of the list between them
function bell(c,t){cam(c,1040,590,1.84);room(c,t,()=>{
    // Jayden is still where he was, and follows it: Des, the doctor, Des, and what the doctor says last
    {const j=jayBase(t);j.face.gaze=[T(.85,[[11.95,.16,1],[13.4,.16,.8],[15.2,.16,1],[17.75,.16,.8],[18.5,.16,.55]])(t),T(-.3,[[11.95,.16,-.35],[13.4,.16,-.28],[18.5,.16,.1]])(t)];j.head+=T(-1,[[11.9,.4,-4],[13.5,.5,1],[15.3,.4,-3],[17.1,.35,3],[18.5,.6,6]])(t);j.chest+=T(0,[[12.0,.5,2],[15.2,.5,3],[17.2,.5,-1]])(t);j.face.brow=T(.3,[[11.95,.3,.7],[13.6,.5,.3],[17.0,.25,1],[18.5,.6,.5]])(t);j.face.smile=T(.1,[[12.1,.4,.35],[13.9,.6,0],[15.6,.5,.3],[17.4,.5,-.3]])(t);j.face.worry=T(0,[[17.3,.5,.7]])(t);j.x+=T(0,[[15.0,.8,8],[17.6,.9,-4]])(t);person(c,jay,'jayden',j,{x:640,y:1002,s:JS,dir:1});}
    const s=semmBase(t);s.head+=T(-2,[[11.75,.4,5],[13.05,.4,-8],[14.35,.45,2],[17.0,.3,-5],[17.7,.4,5],[18.6,.5,8]])(t);s.chest+=T(0,[[13.2,.5,2],[17.0,.35,-4],[17.8,.5,1]])(t);s.face.gaze=[T(.9,[[12.0,.16,.6],[13.02,.14,-1],[14.35,.16,.9],[18.4,.16,.2]])(t),T(0,[[12.0,.16,-.6],[13.02,.14,.05],[18.4,.16,.8]])(t)];s.face.brow=T(.2,[[13.2,.3,.5],[16.9,.2,1.3],[18.0,.4,.5]])(t);s.face.worry=T(.3,[[16.9,.3,1]])(t);s.face.lid=Math.max(T(.05,[[16.9,.2,-.12],[18.2,.3,.1]])(t),blink(t,[12.6,14.9,18.55]));s.x+=T(0,[[13.1,.5,-12],[14.7,.6,0],[17.0,.35,-16],[18.0,.7,-4]])(t);person(c,semm,'semm',s,{x:1048,y:996,s:SS,dir:1});
    const d=desBase(t),pt=T(0,[[11.55,.4,1,.8],[13.0,.5,.0]])(t);d.face.gaze=[T(.9,[[13.2,.16,1],[17.7,.16,1]])(t),T(-.3,[[13.0,.16,.1]])(t)];d.armN={u:pt*-56,f:pt*-96-4,h:pt*-100};d.chest+=T(0,[[11.5,.4,4],[13.1,.5,-2],[14.95,.4,5],[17.3,.5,0],[18.55,.6,-3]])(t);d.x+=T(0,[[14.9,.5,16],[17.4,.6,4],[18.55,.7,-10]])(t);d.head+=T(0,[[18.5,.6,4]])(t);d.face.smile=T(.45,[[18.6,.6,.25]])(t);person(c,des,'des',d,{x:1356,y:1012,s:DS,dir:-1});});}
// the priest goes by
const priest=require('./people/priest.js')(Object.assign({},S,{TALK:V}));
function door(c,t){cam(c,632,560,1.72);room(c,t,()=>{
    const look=T(0,[[31.55,.35,1],[34.6,.5,.6]])(t);const x=mix(120,560,cl((t-31.4)/3.6));void x;
    const j=jayBase(t);j.face.gaze=[T(.2,[[31.5,.14,1]])(t),-.1];j.head+=T(2,[[31.5,.35,-3],[32.9,.25,2],[34.4,.6,-1]])(t);j.face.brow=T(.2,[[32.7,.18,1.3],[34.6,.5,.7]])(t);j.face.smile=T(.2,[[33.0,.3,-.2],[35.0,.5,.35]])(t);person(c,jay,'jayden',j,{x:640,y:1002,s:JS,dir:-1});
    const s=semmBase(t);s.face.gaze=[T(.3,[[31.7,.14,1]])(t),0];s.head+=T(4,[[31.7,.4,-1],[33.6,.4,6]])(t);s.face.lid=Math.max(T(.05,[[33.5,.3,.35]])(t),blink(t,[31.2,34.3,35.6]));s.face.worry=.7;person(c,semm,'semm',s,{x:1048,y:996,s:SS,dir:-1});},{hall:()=>{if(!priest)return;c.save();c.beginPath();[[221,195],[345,268],[345,912],[221,1000]].forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();c.clip();priest.walkBy(c,t);c.restore();}});}
// a microscope, says his hand: curled round nothing, up to his eye
jay.cfg.arms.tube={...jay.cfg.arms.grip,parts:[],front:[['fGrip']]};      // the same hand, in front of his face
jay.onTop=(B,p)=>{if((p.armF||{}).v!=='tube')return;B.part('sleeveF',B.arm.F.sl);B.part('shirt',B.body);B.arms('N');B.part('sleeveN',B.arm.N.sl);};      // but his upper arm stays on the far side of him
const TUBE=(m,j)=>{jay.set(null,z=>z,1);jay.pose({...j,armN:{},armF:{}});const q=jay.head(700,364),h=-62,o=rot([82,-39],[0,0],h),w=[q[0]-o[0],q[1]-o[1]],k=ikF(jay,j,'grip',w,1);return S.dirs(jay,'F',m<.22?'armF':m<.5?'grip':'tube',mix(82,k[0]>180?k[0]-360:k[0],m*m*m),mix(80,k[1]>90?k[1]-360:k[1],m),mix(80,h+Math.atan2(-39,82)/S.R,m));};
const ikF=(B,p,v,w,bend)=>{B.pose({...p,armN:{},armF:{}});const s=B.arm.F.S,q=B.cfg.arms[v],r=B.J.SF,l1=Math.hypot(q.E[0]-r[0],q.E[1]-r[1]),l2=Math.hypot(q.W[0]-q.E[0],q.W[1]-q.E[1]),dx=w[0]-s[0],dy=w[1]-s[1],d=cl(Math.hypot(dx,dy),Math.abs(l1-l2)+6,(l1+l2)*.995),b=Math.acos(cl((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1))*bend,a=Math.atan2(dy,dx),A=a+b,E=[s[0]+cos(A)*l1,s[1]+sin(A)*l1],W=[s[0]+cos(a)*d,s[1]+sin(a)*d];return[A/S.R,Math.atan2(W[1]-E[1],W[0]-E[0])/S.R];};
function germs(c,t){cam(c,1010,600,1.86);room(c,t,()=>{
    {const d=desBase(t);d.face.gaze=[T(.85,[[42.5,.16,.95],[43.9,.16,.8]])(t),T(.1,[[40.9,.16,.35],[43.6,.16,.15],[44.2,.16,.4],[45.4,.16,.1]])(t)];d.head+=T(0,[[43.8,.4,4],[45.4,.5,0]])(t);d.x+=T(0,[[37.6,.8,-10],[43.7,.6,8],[45.6,.7,-4]])(t);person(c,des,'des',d,{x:1356,y:1012,s:DS,dir:-1});}
    const s=semmBase(t),show=T(0,[[43.92,.4,1,.82],[45.3,.6,0]])(t),lookh=T(0,[[42.6,.35,1],[43.6,.4,0]])(t);
    s.armF=show>.02?gest(semm,'F',show,'fPalm',[76+34*sin(cl(show)*Math.PI),-42-10*sin(cl(show)*Math.PI),-8]):{u:0+lookh*8,f:lookh*-22};{const tap=t>44.1&&t<44.8?5*Math.abs(sin((t-44.1)*9)):0,sn=T(0,[[43.98,.4,1,.82],[45.3,.6,0]])(t);s.armN=sn>.02?gest(semm,'N',sn,'nPoint',[88,-20+tap,-20+tap]):{};}
    s.head+=T(0,[[37.2,.3,4],[38.6,.3,-5],[40.2,.5,3],[42.55,.35,9],[43.7,.35,-3],[45.6,.4,4]])(t);s.chest+=T(0,[[38.5,.4,3],[40.3,.6,-1],[43.8,.4,4],[45.6,.6,0]])(t);s.face.brow=T(.1,[[38.5,.25,1],[40.2,.5,.4],[43.7,.3,.8]])(t);s.face.gaze=[T(.85,[[42.5,.14,.1],[43.6,.14,.9]])(t),T(.3,[[42.5,.14,1],[43.6,.14,.3]])(t)];s.face.worry=.3;person(c,semm,'semm',s,{x:1048,y:996,s:SS,dir:-1});
    const j=jayBase(t),h=T(0,[[40.72,.4,1,.8],[43.44,.42,0,.95]])(t),tw=t>41.05&&t<42.0?1:0,wig=t>42.5?1-sm(t,43.3,43.44):0,k=sm(t,41.98,42.28);      // tiny: between finger and thumb. then his own open hand, where you get them
    if(h>.004)j.armF=S.dirs(jay,'F',h<.18?'armF':t<42.13?'pinch':'armF',mix(113.5,mix(66,74,k),h),mix(45.2,mix(-58+3*tw*sin(t*9),-26,k),h),mix(49.2,mix(-34+7*tw*sin(t*9+1),-22+7*wig*sin(t*12),k),h));if(h>.3)j.armF.open=1;
    {const m=T(0,[[45.42,.42,1,.86],[46.38,.4,0]])(t);if(m>.02){j.armF=TUBE(m,j);j.squint=sm(m,.7,.9);}}j.sh+=T(0,[[37.1,.25,8],[37.9,.4,0]])(t);j.x+=T(0,[[37.05,.4,10],[38.9,.5,-6],[40.0,.4,12],[43.9,.4,-10],[45.3,.4,10]])(t);j.armN={u:4+br(t,.5,.6),f:-6-10*h,h:-4-6*h};j.chest+=T(0,[[37.0,.35,4],[38.8,.5,-1],[40.0,.4,4],[43.8,.5,-2],[45.3,.4,3]])(t);j.head+=T(0,[[37.0,.3,-4],[38.9,.4,2],[40.0,.35,-3],[41.3,.4,3],[42.3,.4,-2],[44.0,.35,4],[45.3,.35,-5]])(t);j.face.brow=T(.4,[[40.0,.3,.9],[43.9,.25,1.3],[45.3,.3,.8]])(t);j.face.smile=T(.3,[[40.0,.4,.6],[43.9,.3,-.1],[45.4,.3,.5]])(t);j.face.gaze=[T(.85,[[40.95,.14,1],[41.75,.14,.85],[42.2,.14,.7],[43.4,.14,.85],[44.0,.14,.6],[45.2,.14,.85]])(t),T(-.3,[[40.95,.14,.05],[41.75,.14,-.3],[42.2,.14,.8],[43.4,.14,-.3],[44.0,.14,.3],[45.2,.14,-.3]])(t)];person(c,jay,'jayden',j,{x:640,y:1002,s:JS,dir:1});});}
// the microscope comes across the desk
// it sticks, it goes, it stops short (47.02 to 47.63, as it sounds)
const SCX=t=>{const u=cl((t-47.02)/.60);return u<.16?.55*u*u/.16:u<.80?.088+(u-.16)*1.292:.915+.085*(1-(1-(u-.8)/.2)**2);};
// his near arm is on our side of the microscope: it is drawn last. and Jayden can shut one eye
const semmArms=Object.getPrototypeOf(semm).arms;semm.arms=function(k,fr){if(k==='N'&&this.armLast)return;semmArms.call(this,k,fr);};
{const e0=jay.eye;let q=0;jay.eye=function(E,W,lid,g,e){const sq=(this.p&&this.p.squint)||0,near=(q++)%2===0;return e0.call(this,E,W,near?Math.max(lid,sq):Math.max(-.1,lid-.12*sq),g,e);};}
function table(c){F.poly(c,[[-200,846],[2200,846],[2200,1200],[-200,1200]],'#17110f');F.poly(c,[[-200,850],[2200,850],[2200,930],[-200,930]],EVE('#7a5236'));F.poly(c,[[-200,934],[2200,934],[2200,1200],[-200,1200]],EVE('#5d3c27'));c.strokeStyle=EVE('#5f3f2a');c.lineWidth=2;for(let i=0;i<9;i++){c.beginPath();c.moveTo(-60+i*230,864+(i*37)%52);c.bezierCurveTo(40+i*230,860+(i*37)%52,90+i*230,870+(i*37)%52,150+i*230,863+(i*37)%52);c.stroke();}}
function scope(c,t){cam(c,948,600,1.74);const px=px0(t),SA={x:1048,y:1010,s:SS,dir:-1};let sP;room(c,t,()=>{
    {const d=desBase(t);d.face.gaze=[T(.8,[[48.7,.16,.95],[51.8,.16,.8]])(t),T(.35,[[47.7,.16,.2],[48.7,.16,.6],[51.8,.16,.15]])(t)];d.head+=T(0,[[47.0,.4,3],[48.8,.5,6],[51.7,.5,0]])(t);d.face.lid=Math.max(.04,blink(t,[47.9,50.9,52.7]));person(c,des,'des',d,{x:1356,y:1012,s:DS,dir:-1});}
    // Semmelweis takes it by the pillar, low down, leans on it and walks it across. his shoulder goes with it
    const s=sP=semmBase(t),on=1-T(0,[[47.82,.5,1,.95]])(t),go=SCX(t),lean=trk(.55,[[46.75,.25,.75],[47.02,.5,1.12],[47.62,.16,.98],[47.85,.55,0]])(t);
    s.y=mix(150,176,go)*on+10*sin(Math.PI*go)*on;s.hip=6*lean;s.chest+=mix(14,27,go)*on;s.hx=-38*on;s.hy=-6*on;s.head+=-11*on+T(4,[[47.9,.5,-1],[48.65,.5,8],[49.55,.3,-3],[50.05,.4,5],[50.55,.35,-3],[52.5,.4,8],[53.2,.4,1]])(t);s.sh+=-16*lean;
    // he comes along with it: the shoulder stays behind the hand
    {semm.set(c,z=>z,1);semm.pose({...s,armN:{},armF:{}});const q=S.spot('semm',SA)(semm.arm.N.S);s.x=(q[0]-(px+mix(249,247,go)))/SS*on;}
    const jolt=t>47.62?1.2*Math.exp(-(t-47.62)*9)*sin((t-47.62)*40):0;s.chest+=jolt;
    s.face.gaze=[T(.55,[[47.7,.2,.85],[48.66,.2,.8],[49.52,.12,.95],[50.02,.14,.8]])(t),T(.85,[[47.75,.2,.1],[48.66,.35,.95],[49.52,.12,.38],[50.02,.14,.9],[50.62,.2,.7]])(t)];s.face.brow=T(.1,[[47.0,.2,-.2],[47.8,.3,.3],[49.5,.2,1.1],[50.05,.4,.5],[52.5,.3,.6]])(t);s.face.worry=T(.1,[[49.5,.3,.5]])(t);s.face.smile=T(-.1,[[52.4,.4,.5]])(t);s.face.lid=Math.max(.02,blink(t,[47.72,50.6,52.35]));
    // where the hand is: on the pillar, then back to his side
    const hw=inv('semm',SA,px+95,812),ha=40,co=[Math.cos(ha*S.R),Math.sin(ha*S.R)],w=[hw[0]-118*co[0],hw[1]-118*co[1]],arr=sm(t,46.70,46.92);
    if(on>.985)s.armN={v:'nWash',w:[mix(w[0]-70,w[0],arr),mix(w[1]-60,w[1],arr)],h:ha+8*(1-arr)+22};
    else{semm.set(c,z=>z,1);const f0=[...ik_(semm,s,'N','nWash',w),ha];const u=1-on;s.armN=arcN(u,f0,[103,82,80]);}
    semm.armLast=true;person(c,semm,'semm',s,SA);semm.armLast=false;
    // Jayden. a quick look at the right end, then he bends down, very sure of himself, to the wrong one. one drawing all the way
    const j=jayBase(t),dn=T(0,[[48.52,.62,1,.92]])(t)-T(0,[[51.62,.6,1,.92]])(t),look=T(0,[[47.98,.22,1],[48.44,.25,0]])(t),ja={x:610,y:1030,s:JS,dir:1};
    j.hip=6*dn;j.chest+=3+5*look+44*dn;j.head+=-7*look+10*dn+T(0,[[49.3,.3,4],[49.9,.35,-2],[50.3,.3,2],[51.2,.35,-1]])(t);j.sh-=10*dn;j.hair=T(0,[[48.7,.3,5],[49.15,.4,0],[51.7,.3,-5],[52.2,.4,0]])(t);
    j.squint=sm(t,48.95,49.12)*(1-sm(t,51.6,51.75));j.face.gaze=[T(.8,[[47.98,.12,1],[48.44,.12,.85],[49.1,.12,1],[51.75,.14,.9]])(t),T(.35,[[47.05,.2,.55],[47.98,.12,-.12],[48.44,.12,.95],[49.1,.14,-.05],[51.75,.14,.3],[52.6,.16,-.3]])(t)];
    j.face.brow=T(.4,[[47.98,.2,1],[48.5,.25,.5],[49.0,.25,-.25],[50.3,.25,.5],[51.7,.3,.7]])(t);j.face.smile=T(.3,[[48.36,.25,.75],[49.05,.3,-.05],[51.9,.35,.05]])(t);j.face.lid=Math.max(.02,blink(t,[47.92,51.78,53.3]));
    j.armN={u:4-34*dn,f:-6-30*dn,h:-4-20*dn};j.armF={u:40+T(-6,[[48.5,.5,-30]])(t),f:92,h:96};
    // his open eye comes to the end of the lens
    j.x=0;j.y=30;const y0=j.y;jay.set(c,z=>z,1);jay.pose(j);const H=jay.head(697,362),G=inv('jayden',ja,px-31,714);j.x+=(G[0]-H[0])*dn;j.y+=(G[1]-H[1])*dn+1.5*sin(t*1.7)*dn;jay.p=j;put(c,jay,'jayden',j,ja);
  },{});table(c);{const s_=.66,wb=t>47.6?.9*Math.exp(-(t-47.62)*8)*sin((t-47.62)*34)*sm(t,47.6,47.64):-.5*sin(Math.PI*cl((t-47.02)/.6)),o=q=>{const r=rot(q,[770,1005],wb);return[r[0]*s_+px-820*s_,r[1]*s_+862-946*s_];};c.fillStyle='rgba(25,14,10,.35)';c.beginPath();c.ellipse(px+66,882,120,13,0,0,7);c.fill();PV.set(c,o,s_);PV.part('scope',(x,y)=>[x,y]);}
  // his arm, on this side of it
  semm.set(c,S.spot('semm',SA),SA.s);semm.pose(sP);if(process.env.DBG&&sP.armN.w)console.log(t.toFixed(2),'hand off by',Math.hypot(semm.arm.N.W[0]-sP.armN.w[0],semm.arm.N.W[1]-sP.armN.w[1]).toFixed(1));semmArms.call(semm,'N');semmArms.call(semm,'N',true);}
const {ikd:ik_}=(()=>{const D2R=Math.PI/180;return{ikd:(B,p,k,v,w,bend=1)=>{B.pose({...p,armN:{},armF:{}});const s=B.arm[k].S,q=B.cfg.arms[v],r=B.J['S'+k],l1=Math.hypot(q.E[0]-r[0],q.E[1]-r[1]),l2=Math.hypot(q.W[0]-q.E[0],q.W[1]-q.E[1]),dx=w[0]-s[0],dy=w[1]-s[1],d=cl(Math.hypot(dx,dy),Math.abs(l1-l2)+6,(l1+l2)*.995),b=Math.acos(cl((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1))*bend,a=Math.atan2(dy,dx),A=a+b,E=[s[0]+cos(A)*l1,s[1]+sin(A)*l1],W=[s[0]+cos(a)*d,s[1]+sin(a)*d];return[A/D2R,Math.atan2(W[1]-E[1],W[0]-E[0])/D2R];}};})();
const arcN=(u,from,to)=>S.dirs(semm,'N',u<.45?'nWash':'armN',...from.map((a,i)=>mix(a,to[i],u)));
const px0=t=>mix(945,800,SCX(t));
// he writes it down, politely
function writing(c,t){cam(c,1000,560,3.0);const u=cl((t-54.08)/1.22);room(c,t,()=>{const wx=742+u*400+3*sin(t*31),wy=600+6*sin(t*24)-4*cos(t*17),lift=T(0,[[55.42,.4,1]])(t);const s=.40,ox=wx+lift*150,oy=wy+lift*110;c.save();semm.set(c,q=>[ox-(q[0]-829)*s,oy+(q[1]-773)*s],s);
      const A=6+3*sin(t*9);const W=(x,y)=>rot([x,y],[829,773],A);
      // his sleeve comes up from below the picture, then the hand with the pencil
      semm.part('nPencil',W);const q0=[418,905],d=[-.92,.39],n=[.39,.92],P2=(a,o)=>[q0[0]+d[0]*a+n[0]*o,q0[1]+d[1]*a+n[1]*o];semm.poly([P2(60,-66),P2(1800,-142),P2(1800,142),P2(60,66)],W,'#70354d');semm.poly([P2(60,14),P2(1800,38),P2(1800,142),P2(60,66)],W,'#522337');semm.line([P2(60,-66),P2(1800,-142)],W,10);semm.line([P2(60,66),P2(1800,142)],W,10);semm.within([[336,800],[480,800],[480,1020],[336,1020]],W,()=>semm.part('slNn',W));c.restore();},{tiny:cl(u)});}
// Jayden keeps a copy
function photo(c,t){cam(c,980,470,2.05);const u=T(0,[[56.05,.7,1,.9]])(t),bob=1.5*sin(t*1.3);room(c,t,()=>{const x=mix(1300,1156,u),y=mix(1010,640,u)+bob,s=1.0;const o=q=>[x+(q[0]-890)*s,y+(q[1]-420)*s];c.save();PH.set(c,o,s);PH.part('phone',(a,b)=>[a,b]);
      const Q=PH.D.scr.map(o);c.beginPath();Q.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();c.clip();const z=.118,cx=o([888,335]);c.save();c.translate(cx[0],cx[1]);c.rotate(.04);c.scale(z,z);c.translate(-1003,-450);F.O.layer(c,'room',t);F.list(c,{tiny:1});c.restore();const fl=t>58.95?Math.exp(-(t-58.95)*7):0;if(fl>.01){c.fillStyle=`rgba(255,255,255,${fl})`;c.fillRect(0,0,1920,1080);}c.restore();const f2=t>58.95?Math.exp(-(t-58.95)*9)*.35:0;if(f2>.01){c.fillStyle=`rgba(255,255,255,${f2})`;c.fillRect(0,0,1920,1080);}},{tiny:1});}
function frame(c,t){if(t<C[0])wide(c,t);else if(t<C[1])trio(c,t);else if(t<C[2])bell(c,t);else if(t<C[3])trio(c,t);else if(t<C[4])door(c,t);else if(t<C[5])germs(c,t);else if(t<C[6])scope(c,t);else if(t<C[7])writing(c,t);else photo(c,t);
  const k=1-cl((END-t)/.5)*1;if(k>0&&t>END-.45){c.setTransform(1,0,0,1,0,0);c.fillStyle=`rgba(12,9,8,${cl(k)})`;c.fillRect(0,0,1920,1080);}}
module.exports={END,frame,init(){}};if(require.main===module)S.run(module.exports);
