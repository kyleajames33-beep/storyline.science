// Des washes his hands, dries them on his shorts, and eats the sandwich he left lying about
const R=require('./rig3'),Y=require('./yard3'),{des,HP,C}=require('./des3'),{blendHP,rotv}=require('./hand3'),{sandwich}=require('./sandwich3');
const {D,cl,mix,sm,add,sub,mul,dot,nor,crs,lerp,frame,ring,ball,disc,curve}=R;
const W=1920,H=1080,FPS=24,CUT=11.05,END=18.2;
// how a thing with weight goes from one place to the next: slow start, a touch past, settle
const st=(t,t0,dur,z=.8)=>{const x=t-t0;if(x<=0)return 0;const w=5.2/dur,wd=w*Math.sqrt(1-z*z);return 1-Math.exp(-z*w*x)*(Math.cos(wd*x)+z*w/wd*Math.sin(wd*x));};
const trk=(v0,K)=>t=>{let v=v0,p=v0;for(const [t0,dur,val,z]of K){v+=(val-p)*st(t,t0,dur,z);p=val;}return v;};
// ---- body
const ROOT={x:trk(-70,[[4.35,.7,-12],[7.02,.5,8]]),z:trk(0,[[4.35,.7,-4]])};
const walkX=t=>{const u=cl((t-7.12)/1.95);const a=.16;const f=u<a?u*u/(2*a):u>1-a?1-a-(1-u)**2/(2*a):u-a/2;return f/(1-a);};
const rootX=t=>ROOT.x(t)+walkX(t)*337,rootZ=t=>ROOT.z(t)-walkX(t)*62;
const yaw=trk(-60,[[4.5,.9,-26],[5.75,.7,-14],[7.1,.75,84,.9],[8.62,.7,34]]);
const chYaw=trk(0,[[3.15,.5,-9],[3.95,.6,2],[4.6,.7,0],[6.98,.45,13],[7.5,.6,0],[8.95,.55,9],[9.75,.7,-3],[11.7,.8,-9],[14.5,.8,2]]);
const chPitch=trk(15,[[1.1,.7,17],[2.2,.7,14],[3.1,.6,10],[4.3,.7,-3],[5.6,.5,13],[6.75,.6,1],[7.2,.6,5],[8.85,.6,21],[9.65,.7,2],[10.35,.45,8],[10.7,.6,0],[12.2,.7,-3],[14.9,.8,3]]);
const chRoll=trk(0,[[1.05,.6,3],[2.1,.6,-3],[3.15,.6,-5],[4.0,.6,0],[5.6,.4,3.5],[6.15,.4,-3.5],[6.75,.5,0],[8.9,.6,4],[9.7,.7,0],[12.3,.9,-2.5],[14.9,.9,1.5]]);
const hpPitch=trk(5,[[4.3,.7,0],[5.55,.5,7],[6.75,.5,0],[8.85,.6,10],[9.65,.7,1]]);
const hpRoll=trk(2.5,[[1.2,.7,-3],[2.3,.7,2.5],[4.35,.6,0],[5.6,.4,-4.5],[6.15,.4,4.5],[6.75,.5,0],[8.8,.6,3],[11.9,1.,-2]]);
const sink=trk(4,[[1.1,.6,7],[2.2,.6,3],[4.3,.5,0],[5.55,.45,12],[6.72,.5,0],[8.85,.5,9],[9.65,.6,1]]);
const hdYaw=trk(-66,[[2.95,.45,-82],[4.35,.6,-30],[5.1,.5,-16],[5.75,.45,-10],[6.72,.45,72],[8.2,.6,46],[10.9,.5,38],[11.72,.42,-20],[14.85,.5,12],[15.75,.5,-20]]);
const hdPitch=trk(27,[[1.3,.5,31],[2.4,.5,26],[2.95,.45,6],[3.75,.5,20],[4.4,.5,4],[5.6,.4,25],[6.62,.4,2],[7.35,.6,8],[8.75,.5,25],[9.7,.6,20],[10.28,.35,2],[10.5,.22,9],[10.75,.4,0],[11.72,.4,-3],[12.55,.4,-5],[14.85,.4,17],[15.75,.45,-1],[17.2,.35,5]]);
const hdRoll=trk(-3,[[1.2,.6,5],[2.35,.6,-4],[4.45,.6,-6],[5.2,.5,5],[5.7,.5,0],[7.4,.6,-3],[9.7,.6,6],[10.3,.4,0],[12.5,.5,7],[13.6,.7,2],[14.9,.6,-4],[15.8,.6,3]]);
// ---- feet: where each one is planted, and every step it takes
const bodyPt=(x,z,yw,a,b)=>{const q=frame([x,0,z],yw).at([a,0,b]);return[q[0],q[2]];};
const F0L=bodyPt(-70,0,-60,38,16),F0R=bodyPt(-70,0,-60,-36,-14);
const STEP={L:{at:[...F0L,-52],go:[[4.62,.40,[28,24,-14]],[7.06,.40,[96,-18,62]],[7.86,.40,[274,-74,76]],[8.66,.40,[384,-92,46]]]},R:{at:[...F0R,-80],go:[[4.28,.40,[-46,-14,-46]],[7.46,.40,[180,14,82]],[8.26,.42,[318,-28,34]]]}};
function foot(k,t){let q=STEP[k].at,o={p:[q[0],0,q[1]],yaw:q[2],pitch:0,up:0};for(const [t0,dur,to]of STEP[k].go){if(t<t0-.16)break;const far=Math.hypot(to[0]-q[0],to[1]-q[1]),big=cl(far/170);
    const u=cl((t-t0)/dur),e=u*u*(3-2*u);const pre=cl((t-t0+.16)/.16);                                       // heel peels off first
    let pit=0;if(u<=0)pit=34*big*pre*pre;else if(u<.45)pit=mix(34*big,6,sm(u,0,.45));else if(u<1)pit=mix(6,-24*big,sm(u,.45,.95));else pit=-24*big*(1-cl((t-t0-dur)/.1));
    const lift=Math.sin(Math.PI*u)**.9*(16+30*big);o={p:[mix(q[0],to[0],e),-lift,mix(q[1],to[1],e)],yaw:mix(q[2],to[2],sm(u,.1,.95)),pitch:pit,up:u>0&&u<1?1:0};if(t<t0+dur+.1&&t<t0+dur)return o;if(t>=t0+dur){o.p=[to[0],0,to[1]];o.yaw=to[2];}q=to;}
  return o;}
// ---- the tap
const TURN=trk(18,[[3.42,.34,-62,.9]]);
const FLOW=t=>1-sm(t,3.44,3.66);
// ---- frames of the body at time t, the same sums as des3, so hands can be placed against the body
function bones(t){const L=foot('L',t),Rr=foot('R',t);const x=rootX(t),z=rootZ(t),yw=yaw(t);
  // the hips sink exactly as far as the planted legs need: this is what makes the walk rise and fall
  const need=s=>{let m=0;for(const [k,f]of[['L',L],['R',Rr]]){if(f.up)continue;const h=bodyPt(x,z,yw,(k==='L'?1:-1)*29,0),a=[f.p[0],f.p[2]],d=Math.max(0,Math.hypot(h[0]-a[0],h[1]-a[1])-(f.pitch>0?f.pitch*.9:0));m=Math.max(m,316-Math.sqrt(Math.max(200**2,317.5**2-d*d)));}return m;};
  return{x,z,yw,L,Rr,need:need()};}
const dropAt=t=>{let s=0,w=0;for(let i=-3;i<=3;i++){const g=Math.exp(-i*i/5);s+=g*bones(t+i/48).need;w+=g;}const n=bones(t).need;return Math.max(n,s/w)+Math.max(0,sink(t));};
const GR=9.36;                                  // the moment the fingers close on the sandwich
const SW0={o:[446,-400,60],d:nor([.86,0,.50]),n:[0,1,0]};SW0.s=crs(SW0.n,SW0.d);
const HOLD=[47,3,25];                           // where the sandwich sits in the hand
function pose(t){const b=bones(t),p={x:b.x,z:b.z,yaw:b.yw,drop:dropAt(t),hipPitch:hpPitch(t),hipRoll:hpRoll(t),chest:{yaw:chYaw(t),pitch:chPitch(t),roll:chRoll(t)},feet:{L:b.L,R:b.Rr}};
  const stride=walkX(t)>0&&walkX(t)<1?1:0;const wph=(t-7.06)/.8*2*Math.PI;p.chest.yaw+=stride*7*Math.sin(wph)*sm(t,7.2,7.6)*(1-sm(t,8.5,9.));p.hipRoll+=stride*3*Math.sin(wph+1.2)*(1-sm(t,8.4,8.9));
  const chew=chewAt(t);p.dust=sm(t,5.9,6.6);
  p.shL=trk(0,[[4.4,.5,5],[5.5,.4,0],[8.9,.5,4],[12.5,.4,9],[13.3,.6,0]])(t);p.shR=trk(0,[[1.2,.5,4],[2.2,.5,0],[4.4,.5,5],[5.5,.4,0],[12.5,.4,11],[13.3,.6,0]])(t);
  p.head={yaw:hdYaw(t),pitch:hdPitch(t)+chew.nod,roll:hdRoll(t)};
  const HF=frame([p.x,-398+p.drop,p.z],p.yaw,p.hipPitch,p.hipRoll),hip=v=>HF.at([v[0],v[1]+398,v[2]]),CB=hip([0,-470,0]),CF=frame(CB,p.yaw+p.chest.yaw,p.hipPitch*.4+p.chest.pitch,p.hipRoll*.3+p.chest.roll),che=v=>CF.at([v[0],v[1]+470,v[2]]);
  const NK=che([0,-644,2]),h=p.head,HD=frame(add(NK,frame([0,0,0],mix(p.yaw+p.chest.yaw,h.yaw,.5),h.pitch*.55+p.chest.pitch*.5,h.roll*.5+p.chest.roll*.5).dir([0,-68,10])),h.yaw,h.pitch,h.roll);
  Object.assign(p,{HF,CF,hip,che,HD});
  // ---- hands: each job is a place, a direction and a grip; moving on blends from one job to the next
  const o=Y.outlet(),rub=Math.sin(t*13.2),rub2=Math.sin(t*13.2+1.1),base=[o[0]+8,-404+3*Math.sin(t*2.1),o[2]];
  const ph1=sm(t,1.05,1.3),ph2=sm(t,2.1,2.35);
  const flat=blendHP(HP.flat,HP.cup,.45),lace={c:[[30,44,20],[32,46,22],[34,48,22],[36,48,22]],sp:5,t:[30,44,14]};
  const mixv=(a,b,c)=>lerp(lerp(a,b,ph1),c,ph2);
  const jobs={
   washL:{w:add(base,mixv([70+13*rub,-20,24],[62+3*rub,-26+3*rub2,22],[78+9*rub,-28,20])),d:nor(mixv([-1,.30,-.20],[-.9,.42,-.5],[-.95,.5,-.1])),n:nor(mixv([-.1,.35,-1],[.1,.75,-.8],[.25,.8,-.55])),pose:blendHP(blendHP(flat,lace,ph1),HP.grip,ph2*(.45+.25*rub))},
   washR:{w:add(base,mixv([66-13*rub,8,-14],[60-4*rub,14,-12],[64-7*rub,14,-6])),d:nor(mixv([-1,.18,.16],[-.95,.05,.4],[-1,.10,.12])),n:nor(mixv([0,-.45,1],[0,-.8,.7],[0,-1,.35])),pose:blendHP(blendHP(flat,lace,ph1),HP.flat,ph2)},
   waitR:{w:che([-52,-478,104+4*Math.sin(t*3)]),d:nor(CF.dir([.25,-.25,1])),n:nor(CF.dir([.15,-1,-.2])),pose:HP.cup},
   showL:{w:add(che([74,-566,92]),[0,0,0]),d:nor(CF.dir([.22,-1,.10])),n:nor(CF.dir([-.35,0,-1])),pose:blendHP(HP.open,HP.rest,.15)},
   showR:{w:che([-74,-562,92]),d:nor(CF.dir([-.22,-1,.10])),n:nor(CF.dir([.35,0,-1])),pose:blendHP(HP.open,HP.rest,.15)},
  };
  const HC=lerp(Y.hpt(TURN(t),1),Y.hpt(TURN(t),-1),.5);const ta=(TURN(t)-18)*D*.62;const RY_=v=>rotv(v,[0,1,0],-ta*.8);
  jobs.tapL={w:add(HC,add(RY_([50,-33,10]),[0,0,0])),d:nor(RY_([-.80,.55,-.16])),n:nor(RY_([.5,.8,-.2])),pose:HP.tap};
  // shake: the wrists flick, fingers trail
  const sh=(t0)=>{const x=t-t0;return x<0||x>.62?0:Math.sin(x*2*Math.PI/.2)*Math.exp(-x*2.6);};const fl=sh(5.02);
  const shk=k=>({w:che([k*(66-6*fl),-470-20*fl,120+10*fl]),d:nor(CF.dir([k*.12,.55-1.15*fl,1])),n:nor(CF.dir([0,1,.55-.8*fl])),pose:blendHP(HP.rest,HP.open,cl(.4+fl))});jobs.shakeL=shk(1);jobs.shakeR=shk(-1);
  // wipe: palms down the front of the thighs, twice
  const wp=trk(0,[[5.72,.34,1],[6.06,.24,.1],[6.30,.34,1],[6.62,.3,.2]])(t);const TH=k=>{const kn=k>0?b.L:b.Rr;const hj=hip([k*29,-386,0]);return hj;};
  const wipe=k=>({w:hip([k*50,mix(-438,-348,wp),mix(60,57,wp)]),d:nor(HF.dir([-k*.10,1,-.10])),n:nor(HF.dir([-k*.12,-.08,-1])),pose:blendHP(HP.flat,HP.rest,.12),pole:nor(HF.dir([k*1,.15,-.5]))});jobs.wipeL=wipe(1);jobs.wipeR=wipe(-1);
  // walk: arms swing against the legs, the wrists late
  const sw=k=>{const a=Math.sin(wph+(k>0?Math.PI:0))*sm(t,7.0,7.4),l=Math.sin(wph+(k>0?Math.PI:0)-.7);return{w:che([k*84,-386-10*Math.abs(a),16+66*a]),d:nor(CF.dir([k*-.05,1,.22+.45*l])),n:nor(CF.dir([-k,0,-.25])),pose:HP.rest};};jobs.walkL=sw(1);jobs.walkR=sw(-1);
  const inHand=(S)=>({w:sub(sub(S.o,mul(S.d,HOLD[0])),add(mul(S.s,HOLD[1]),mul(S.n,HOLD[2]))),d:S.d,n:S.n});
  jobs.overR={...inHand({...SW0,o:add(SW0.o,[-26,-46,-14])}),pose:HP.open};
  jobs.grabR={...inHand(SW0),pose:GRIP};
  const mouth=HD.at([0,46,56]);const fw=HD.dir([0,0,1]),lt=HD.dir([1,0,0]),CFl=CF.dir([1,0,0]),CFf=CF.dir([0,0,1]);
  const sHold=(c,tilt,roll)=>{const d=nor(add(mul(CFl,.94),add(mul(CFf,.34),[0,roll,0])));let n=nor(sub([tilt*CFf[0],1,tilt*CFf[2]],mul(d,dot(d,[tilt*CFf[0],1,tilt*CFf[2]]))));const s=crs(n,d);return{o:c,d,n,s};};
  jobs.liftR={...inHand(sHold(che([10,-556,142]),.12,-.12)),pose:GRIP,pole:nor(CF.dir([-.8,.9,-.25]))};
  jobs.biteR={...inHand(sHold(add(mouth,add(mul(fw,30+(1-st(t,10.42,.16,.95)*1)*26),[0,2,0])),.05,-.02)),pose:GRIP,pole:nor(CF.dir([-1,.35,-.1]))};
  jobs.lowR={...inHand(sHold(che([4,-530,132]),.10,-.20)),pose:GRIP,pole:nor(CF.dir([-.62,1,-.3]))};
  jobs.lookR={...inHand(sHold(che([12,-572,140]),-.30,-.16)),pose:GRIP,pole:nor(CF.dir([-.7,1,-.25]))};
  jobs.tableL={w:[404,Y.TB.y-12,22],d:nor([.35,.05,.9]),n:[0,1,0],pose:blendHP(HP.flat,HP.open,.35),pole:nor([.9,.1,-.7])};
  const seq={L:[['washL',-9,1],['tapL',2.98,.46],['showL',3.95,.62],['shakeL',4.88,.3],['wipeL',5.42,.42],['walkL',6.86,.5],['tableL',8.72,.52]],
   R:[['washR',-9,1],['waitR',3.1,.5],['showR',4.05,.66],['shakeR',4.90,.3],['wipeR',5.44,.42],['walkR',6.84,.5],['overR',8.72,.46],['grabR',9.12,.26],['liftR',9.42,.62],['biteR',10.12,.42],['lowR',10.66,.52],['lookR',14.75,.6],['lowR',15.9,.7]]};
  p.hands={};for(const k of['L','R']){let c=null;for(const [n,t0,dur]of seq[k]){const j=jobs[n],pole=j.pole||nor(CF.dir([(k==='L'?1:-1)*.62,.8,-.7]));if(!c){c={...j,pole};continue;}const u=cl(st(t,t0,dur,.88),0,1.04);if(u<=0)continue;const u1=cl(u),arc=Math.sin(Math.PI*cl(u1));
      c={w:lerp(c.w,j.w,u),d:nor(lerp(c.d,j.d,cl(st(t,t0+.03,dur,.8),0,1.08))),n:nor(lerp(c.n,j.n,u1)),pose:blendHP(c.pose,j.pose,cl(st(t,t0+.02,dur*.9,.95))),pole:nor(lerp(c.pole,pole,u1))};}
    p.hands[k]=c;}
  if(t>=GR){const h=p.hands.R;h.pose=blendHP(GRIP,GRIP2,sm(t,GR+.05,GR+.4));}
  // ---- face
  const bl=[.9,2.62,4.28,5.9,7.12,8.35,9.85,11.78,13.9,14.82,15.72,16.7],B=bl.reduce((m,q)=>Math.max(m,t<q-.08?0:t<q?(t-q+.08)/.08:t<q+.05?1:Math.max(0,1-(t-q-.05)/.13)),0);
  const lid=trk(.26,[[2.9,.3,.18],[4.3,.4,.14],[5.55,.3,.26],[6.7,.3,.18],[8.8,.4,.24],[9.7,.4,.30],[10.3,.25,.62],[10.8,.4,.34],[11.8,.3,.12],[12.45,.3,.06],[13.6,.5,.16],[14.85,.3,.42],[15.8,.3,.10],[17.2,.5,.2]])(t);
  const gx=trk(-.1,[[2.88,.2,-.7],[3.7,.3,0],[4.25,.2,.1],[4.75,.25,.7],[5.0,.25,-.5],[5.5,.25,0],[6.64,.2,.7],[7.4,.4,.25],[8.7,.3,.3],[9.7,.3,0],[11.62,.14,-.8],[12.1,.4,-.15],[14.72,.14,.6],[15.2,.4,.25],[15.62,.14,-.7],[16.1,.4,-.15],[16.95,.15,.55],[17.35,.15,-.1]])(t);
  const gy=trk(.6,[[2.88,.2,-.1],[3.7,.3,.8],[4.3,.3,.35],[5.5,.25,.65],[6.62,.2,.1],[8.7,.3,.6],[9.7,.3,.6],[10.5,.3,.4],[11.62,.15,-.1],[14.72,.14,.95],[15.62,.14,-.1],[16.95,.15,.85],[17.35,.15,0]])(t);
  const brow=trk(.8,[[2.95,.4,.8],[4.35,.4,.55],[5.5,.4,.9],[8.7,.4,.85],[10.3,.3,.55],[10.8,.4,.15],[12.42,.25,1.0],[13.2,.5,.55],[14.8,.4,.2],[15.8,.3,.75],[16.9,.4,.4]])(t);
  const worry=trk(.35,[[4.4,.4,.5],[5.5,.4,.6],[12.4,.4,.6],[15.8,.5,1.0]])(t),smile=trk(.9,[[4.45,.4,.95],[5.6,.3,.4],[8.8,.4,.8],[10.8,.4,.75],[13.4,.5,.55],[15.8,.5,-.15]])(t);
  const big=trk(0,[[10.16,.26,1],[10.52,.12,0,.95]])(t);
  p.face={lid:Math.max(lid,B),low:cl(smile*.45)*.6,gaze:[gx,gy],brow,worry,smile,open:cl(big)*17,jaw:cl(big)*17+chew.jaw,chew:chew.side,puff:cl(big)*3+chew.jaw*.12};
  // loose things follow late: hair and moustache trail behind the head
  const q=.09,vy=(hdYaw(t)-hdYaw(t-q))/q,vp=(hdPitch(t)-hdPitch(t-q))/q,vx=(rootX(t)-rootX(t-q))/q;p.drag=[cl(-vy*.028*Math.cos(h.yaw*D)-vx*.028,-14,14),cl(-vp*.03,-7,7)];p.hatPitch=cl(-vp*.012,-3,3);
  return p;}
const GRIP={c:[[2,10,42],[2,12,44],[2,14,44],[2,18,40]],sp:4,t:[44,40,20]},GRIP2={c:[[0,10,56],[0,12,60],[0,14,58],[0,16,50]],sp:4,t:[46,58,24]};
// chewing: round and round, not up and down; it gets slower, stops, then he swallows
const CH=(()=>{const A=[];let a=0;for(let i=0;i<=END*48+10;i++){const t=i/48;A.push(a);const r=trk(0,[[10.78,.3,2.1],[12.3,.3,0],[12.95,.4,1.9],[14.75,.6,1.0],[15.75,.7,0]])(t);a+=Math.max(0,r)/48;}return t=>{const x=t*48,i=Math.floor(x);return mix(A[Math.min(i,A.length-1)],A[Math.min(i+1,A.length-1)],x-i);};})();
function chewAt(t){if(t<10.7)return{jaw:0,side:0,nod:0};const a=CH(t)*2*Math.PI,on=trk(0,[[10.72,.25,1],[12.32,.25,.25],[12.95,.3,1],[15.8,.6,.15],[17.05,.3,0]])(t);const gulp=Math.exp(-(((t-17.02)/.10)**2));return{jaw:on*(3.8-3.8*Math.cos(a))+gulp*3,side:on*(.75+.5*Math.sin(a)),nod:on*1.1*Math.sin(a)-gulp*4};}
function sandAt(p,t){if(t<GR)return{...SW0,bite:0};const h=p.hands.R,d=nor(h.d),n=nor(sub(h.n,mul(d,dot(h.n,d)))),s=crs(n,d);return{o:add(h.w,add(mul(d,HOLD[0]),add(mul(s,HOLD[1]),mul(n,HOLD[2])))),d,n,s,bite:t>=10.60?1:0};}
// ---- drops
const DROPS=(()=>{const q=Y.rnd(77),L=[];for(let i=0;i<15;i++)L.push({t0:3.62+[.05,.34,.8][i%3]+i*.0,skip:i>2,kind:'tap'});
  for(const T of[5.06,5.24,5.43])for(let i=0;i<11;i++)L.push({t0:T+q()*.05,kind:'fling',k:i%2?1:-1,v:[(q()-.5)*330,-60+q()*260,170+q()*260],r:2.6+q()*2.4});
  for(let i=0;i<9;i++)L.push({t0:4.15+q()*.8,kind:'hand',k:i%2?1:-1,r:3});return L.filter(d=>!d.skip);})();
let CACHE={};const poseC=t=>{const k=Math.round(t*960);return CACHE[k]||(CACHE[k]=pose(t));};
function drops(pen,t){for(const d of DROPS){const x=t-d.t0;if(x<0||x>1.1)continue;let o,v=[0,0,0];if(d.kind==='tap'){o=add(Y.outlet(),[0,4,0]);if(o[1]+490*x*x>-100)continue;}else{const h=poseC(d.t0).hands[d.k>0?'L':'R'];o=add(h.w,mul(nor(h.d),d.kind==='fling'?72:-6));if(d.v){const f=poseC(d.t0).CF.dir(d.v);v=f;}}
    const P=add(o,[v[0]*x,v[1]*x+490*x*x,v[2]*x]);if(P[1]>0)continue;const V=[v[0],v[1]+980*x,v[2]],r=d.r||4.4;const H=pen.loft([ball(P,r),ball(sub(P,mul(V,.018)),r*.35)]);pen.ink(H,.5,'#3f6f80');pen.fill(H,Y.S.water);}}
function water(pen,t,p){const f=FLOW(t);if(f<.03)return;const o=Y.outlet(),l=p.hands.L,r=p.hands.R,c=lerp(add(l.w,mul(nor(l.d),40)),add(r.w,mul(nor(r.d),40)),.5),top=c[1]-10,wide=1-sm(t,2.98,3.3);const T=t*9;
  const s1=[];const yb=wide>.05?top:-98;for(let i=0;i<=10;i++){const u=i/10;s1.push([o[0]+1.6*Math.sin(u*7-T*2)*u,mix(o[1],yb,u),o[2]]);}const A=pen.tube(s1,u=>(8.6-2.2*u+.8*Math.sin(u*9-T*2.4))*(.25+.75*f));
  const S=[A];if(wide>.05){for(const [dx,w,ph]of[[-34,5.5,0],[8,6.5,2],[34,4,4]]){const q=[];for(let i=0;i<=10;i++){const u=i/10;q.push([mix(c[0]+dx*.9,Y.BK.x+dx*.55,u)+2.4*Math.sin(u*8-T*2+ph),mix(top+18,-100,u*u*.55+u*.45),o[2]+(dx>0?8:-4)]);}S.push(pen.tube(q,u=>(w*(1-.35*u)+1.1*Math.sin(u*11-T*2.6+ph))*wide));}
    for(let i=0;i<9;i++){const u=((t*2.7+i*.111)%1),a=(i*2.4)%6.28;const P=[c[0]+Math.cos(a)*46*u,top-12*Math.sin(Math.PI*u)+44*u*u,o[2]+22+10*Math.sin(a)];S.push(pen.loft([ball(P,3.4*(1-u*.6))]));}}
  for(const h of S)pen.ink(h,.55,'#4b8496');for(const h of S)pen.fill(h,Y.S.water);for(const [dx,dw]of[[-2.5,1.6]]){pen.line(s1.map(v=>[v[0]+dx,v[1],v[2]+6]),.45,{c:Y.S.waterL});}}
// ---- shadows on the ground, long because the sun is low on the left
const SHX=.95,SHZ=-.34;const shp=v=>[v[0]-v[1]*SHX,0,v[2]+v[1]*-SHZ*-1];
function shadow(pen,L){const H=[];for(const l of L){const Q=l.map(r=>r.map(shp));H.push(...pen.loft(Q));}pen.fill(H,'#a94c30');}
function desShadow(pen,p){const s=[];for(const k of['L','R']){const f=p.feet[k];const an=[f.p[0],f.p[1]-20,f.p[2]],hj=p.hip([(k==='L'?1:-1)*29,-386,0]);s.push([ball([f.p[0],f.p[1]-8,f.p[2]],34),ball(add(an,[0,-50,0]),20),ball(lerp(an,hj,.55),21),ball(hj,36)]);}s.push([ball(p.hip([0,-400,0]),50),ball(p.che([0,-590,0]),58),ball(p.HD.at([0,0,0]),46),ball(p.HD.at([0,-90,0]),54)]);
  const c=pen.c;const H=[];for(const l of s)H.push(...pen.loft(l.map(r=>r.map(shp))));H.push(...pen.loft([ring(-74,126,122,-122,2,20).map(p.HD.at).map(shp)]));pen.fill(H,'#a94c30');}
let SH=null;
function frameAt(ctx,t){const c=ctx;const close=t>=CUT;SH=SH||{};const p=poseC(t);
  const fu=cl((t-7.05)/2.45),follow=-150+412*(fu*fu*fu*(fu*(fu*6-15)+10));
  const cam=close?new R.Cam({x:312,y:-590,cx:960,cy:540,s:1.78,d:2600}):new R.Cam({x:follow,y:-470,cx:960,cy:506,s:1.12});const pen=new R.Pen(c,cam);const hz=close?cam.cy+(-470-cam.y)*cam.s*.6:506;
  const K=close?'c':'w';if(!SH[K])SH[K]=Y.sheets(W,H,Math.round(hz));const px=close?-300:-(follow+60);
  c.setTransform(1,0,0,1,0,0);c.drawImage(SH[K].sky,-200+px*.02,0);c.drawImage(SH[K].hl,-200+px*.08,0);c.drawImage(SH[K].pl,-200+px*.30,0);
  Y.groundPlane(pen,W,H,t);
  // shadows first
  if(!close){for(const lx of[-805,-375])shadow(pen,[[disc([lx,-380,-40],[0,1,0],30),disc([lx,0,-40],[0,1,0],30)]]);shadow(pen,[[disc([Y.TK.x,-398,Y.TK.z],[0,1,0],270,40),disc([Y.TK.x,-520,Y.TK.z],[0,1,0],262,40)]]);shadow(pen,[[disc([Y.BK.x,0,Y.BK.z],[0,1,0],58),disc([Y.BK.x,-118,Y.BK.z],[0,1,0],78)]]);}
  desShadow(pen,p);Y.stones(pen);Y.gum(pen,t);for(const [x,z,s,k]of[[-1060,-330,1.5,3],[700,-900,1,5],[120,-1050,.9,9],[1080,-500,1.2,11]])Y.tuft(pen,x,z,s,t,k);
  if(!close){Y.tank(pen);Y.tapBody(pen,TURN(t));Y.bucketBack(pen,t,FLOW(t));}
  const sd=sandAt(p,t),held=t>=GR;
  const wash=t<3.95;const hook={};
  const J=des(pen,p,{between:()=>{if(wash){water(pen,t,p);}if(held&&t<99)sandwich(pen,sd.o,sd.d,sd.s,sd.n,sd.bite);},hook:held?{R:A=>handOver(pen,A,p,sd)}:{},prints:(pn,g)=>prints(pn,g,t)});
  if(t<4.6)drops(pen,t);
  Y.table(pen);Y.plate(pen);if(!held)sandwich(pen,sd.o,sd.d,sd.s,sd.n,0);
  if(t>=8.6)overTable(pen,p,t,sd,held,J,hook);
  if(t>=4.6)drops(pen,t);
  for(const [x,z,s,k]of[[-830,60,1.2,21],[870,190,1.1,23],[-330,70,.8,29]])Y.tuft(pen,x,z,s,t,k);}
const {hand,inkHand,fillHand,SK,SS}=require('./hand3');
function handOver(pen,A){fillHand(pen,A.hd,{noThumb:true});}
// his hands and forearms come over the table top, so they're drawn again in front of it
function overTable(pen,p,t,sd,held,J,hook){const T=Y.TB,b=[];for(const x of[T.x0-20,T.x1+20])for(const [y,z]of[[T.y-60,T.z0],[T.y+22,T.z1],[T.y+22,T.z0]])b.push([x,y,z]);
  const q=pen.P(b),X0=Math.floor(Math.min(...q.map(v=>v[0]))),X1=Math.ceil(Math.max(...q.map(v=>v[0]))),Y0=Math.floor(Math.min(...q.map(v=>v[1]))),Y1=Math.ceil(Math.max(...q.map(v=>v[1])));
  pen.within([[[X0,Y0],[X1,Y0],[X1,Y1],[X0,Y1]]],()=>{const over=h=>h.w[1]<T.y-6&&h.w[1]+nor(h.d)[1]*70<T.y+10&&h.w[2]+nor(h.d)[2]*70>T.z0;if(over(p.hands.L))J.drawArm(J.AF,'fore');if(over(p.hands.R)){if(held)sandwich(pen,sd.o,sd.d,sd.s,sd.n,sd.bite);J.drawArm(J.AN,'fore',hook.R);}});}
// red dirt on his shorts, and the wet streaks he adds to it
function prints(pen,g,t){pen.within(g.all.concat(g.sF.H),()=>{for(const k of['L','R']){const s=k==='L'?1:-1,G=k===g.near?g.gN:g.gF,u=G.tg,fw=nor(sub(G.kd,mul(u,dot(G.kd,u)))),sd=crs(u,fw);const sgn=dot(sd,g.hip?sub(g.hip([1,0,0]),g.hip([0,0,0])):[1,0,0])>0?1:-1;const at=(q,a)=>{const r=a*D;return add(G.hj,add(mul(u,q),add(mul(sd,sgn*41*Math.sin(r)),mul(fw,43*Math.cos(r)))));};const nz=a=>mul(sd,sgn*Math.sin(a*D))[2]+mul(fw,Math.cos(a*D))[2];
    for(const [q,a,h,w]of[[36,s*12,30,24],[70,s*34,20,20],[22,-s*24,14,14],[88,-s*8,10,18]]){if(nz(a)<.1)continue;const P=[];for(let i=0;i<14;i++){const e=i/14*2*Math.PI,m=1+.22*Math.sin(3*e+q);P.push(at(q+h*.5*m*Math.sin(e),a+w*m*Math.cos(e)));}pen.fill([pen.P(curve(P.concat([P[0]]),3))],'#b0713f');}
    const wet=sm(t,5.75,6.05);if(wet>0)for(let i=0;i<4;i++){const a=s*(4+i*8);if(nz(a)<.1)continue;pen.line(curve([at(14,a),at(14+44*wet,a+1),at(14+86*wet,a-1)],4),1.9,{c:'#99794a'});}}});}
module.exports={frameAt,W,H,FPS,END,CUT,pose,SEQ:null};
if(require.main===module){const fs=require('fs');const T=process.argv[3].split(',').map(Number),cols=+(process.argv[4]||3),sw=+(process.argv[5]||900),sh=sw*9/16;const S=R.createCanvas(cols*sw,Math.ceil(T.length/cols)*sh),s=S.getContext('2d');const cv=R.createCanvas(W,H),c=cv.getContext('2d');T.forEach((t,i)=>{frameAt(c,t);s.drawImage(cv,(i%cols)*sw,Math.floor(i/cols)*sh,sw,sh);s.fillStyle='#d00';s.font='26px sans-serif';s.fillText(t.toFixed(2),(i%cols)*sw+8,Math.floor(i/cols)*sh+28);});fs.writeFileSync(process.argv[2],S.toBuffer('image/jpeg',88));}
