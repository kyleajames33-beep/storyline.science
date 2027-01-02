// Twin with a few things more (31 Dec 2026, Episode 3, Doctor Moala's and Jayden's own poses). Same tables and same p as twin.js, plus:
// poses.X.lean: how far the body leans in this pose, degrees (the arms' joints are then given as drawn in that pose; where they sit on the upright body is worked out here). g.waist:[y where the lean is full, y where it starts]
// arm.plant:true  the hand lies on something: it stays where it is when the body breathes or leans, the elbow gives. p.arm.N.x / .y then moves the hand and the arm follows
// heads.X.lines / linesTop:[[points,width,colour],...] small lines of the face, under / over the eyes. mouth.lips:{up,low,hu,hl} lips in colour
// arm.level:true  what the hand carries stays level however the arm bends (a box, a glass)
// g.bodyFn(S,p) how the body moves when it doesn't sit or stand (somebody lying down)
// g.behind(S,p,bd,lo) things behind the person, g.front(S,p,bd,lo) in front; pieces that hang (blanket): S.sway
const {Twin,limb,between,sp,...C}=require('./twin');const {cl,mix,sm,rot,sin,cos,R}=C;
const ang=(a,b)=>Math.atan2(b[1]-a[1],b[0]-a[0])/R,len=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1]),near=(a,b)=>{while(b-a>180)b-=360;while(b-a<-180)b+=360;return b;};
// a mouth with lips, corners L and Rr. closed: a line with a lip over and under it
function lipMouth(F,W,m,f){const op=cl(f.open||0),s=f.smile??0,q=m.lips,g=sm(s,-.34,.42),k0=1-g,wd=(f.wide||0)*(.35+.65*g),h=(m.h||32)*op*(1-.25*Math.max(0,wd)),dx=op>.03?wd*8*op-(op>.55?(op-.55)*14*(1-Math.max(0,wd)):0)-(m.R[0]-m.L[0])*.08*k0*sm(op,.1,.5):0,L=[m.L[0]-dx,m.L[1]],Q=[m.R[0]+dx*.8,m.R[1]],n=18,sag=(m.bow||14)*s*(s<0?.6:1),top=[],bot=[],ul=[],ll=[],bend=m.bend||0,pk=m.pk||.5;
  for(let i=0;i<=n;i++){const u=i/n,k=4*u*(1-u),x=mix(L[0],Q[0],u),y=mix(L[1],Q[1],u)+bend*k,b=y+sag*k,a=Math.pow(k,.62),t=b-(op*3)*k+h*.30*k0*(1-a);top.push([x,t]);const bt=b+h*.30*k0+h*(1-.30*k0)*a;bot.push([x,Math.max(bt,t)]);
   const e=sm(u,.04,.3)*(1-sm(u,.7,.98)),dip=1-.32*Math.exp(-Math.pow((u-pk)/.09,2));ul.push([x,t-(q?q.hu*(1+.55*Math.min(0,s)):0)*e*dip]);ll.push([x,Math.max(bt,t)+(q?q.hl:0)*Math.pow(cl(k),.8)]);}
  if(q){F.poly(top.concat(ul.slice().reverse()),W,q.up);F.poly(bot.concat(ll.slice().reverse()),W,q.low);if(q.edge!==0)F.line(ll.slice(5,-4),W,q.edge||2.6);}
  if(h<3){F.line(top,W,m.lw||5);return;}
  const M=top.concat(bot.slice().reverse());F.poly(M,W,m.inside||'#4a1a1a');F.within(M,W,()=>{const t=top.map(([x,y])=>[x,y-3]),th=Math.min(11,h*.34)*(.6+.4*g);if(op>.18)F.poly(t.concat(top.map(([x,y],i)=>[x,y+th*Math.pow(cl(4*(i/n)*(1-i/n)),.3)]).reverse()),W,'#f8f2e6');if(op>.42){const g_=[],cx=(L[0]+Q[0])/2;for(let i=0;i<22;i++){const a=i/22*2*Math.PI;g_.push([cx+2+(Q[0]-L[0])*.27*cos(a),(L[1]+Q[1])/2+sag*.4+bend+h*1.0+h*.34*sin(a)]);}F.poly(g_,W,'#c9665a');}});F.line(M.concat([M[0]]),W,m.lw||5);}
class Plus extends Twin{constructor(g){super(g);const [a,b]=g.waist||[g.hip[1]-150,g.hip[1]+20];S_(this,a,b);}
 joints(pose,k){const S=this,P=S.arms(pose);let j=super.joints(pose,k);if(!j)return j;if(j.atS){j={...j,S:[j.S[0]+j.atS[0],j.S[1]+j.atS[1]]};}if(!P.lean)return j;const at=S.unlean(j.S,P.lean),d=[at[0]-j.S[0],at[1]-j.S[1]],m=q=>[q[0]+d[0],q[1]+d[1]];return{...j,S:m(j.S),E:m(j.E),W:m(j.W)};}
 poseAt(p){const u=cl(p.to?p.u||0:0),e=u*u*(3-2*u),g=this.g;return{e,sw:(g.poses[p.to]||{}).sw??.5};}
 draw(c,p,T,s){const S=this,g=S.g;S.set(c,T,s);S.p=p;S.held={};const f=p.face||{},br=p.breath||0,ch=p.chest||0,X=p.x||0,Y=p.y||0,[hx,hy]=g.hip,{e,sw}=S.poseAt(p),ln=S.ln=mix((g.poses[p.pose]||{}).lean||0,p.to?(g.poses[p.to]||{}).lean||0:(g.poses[p.pose]||{}).lean||0,e);
  S.lb=(x,y)=>S.leanPt([x,y],ln);
  const bd=S.body=g.bodyFn?g.bodyFn(S,p):(x,y)=>{const w=sm(y,hy+20,g.top),l=S.leanPt([x,y],ln),q=rot(l,g.hip,ch*w);return[q[0]+X,q[1]+Y-br*(g.breath||7)*w];};
  const cur=S.cur=p.to&&e>=sw?p.to:p.pose,P=S.arms(cur),v=cl(p.lookTo?p.lu||0:0),ev=v*v*(3-2*v),L0=p.look||P.look||Object.keys(g.heads)[0],second=!!p.lookTo&&ev>=.5,lk=second?p.lookTo:L0,H=g.heads[lk];
  let dx=0,dy=0,da=0;if(p.lookTo&&p.lookTo!==L0){const a=g.heads[L0],b=g.heads[p.lookTo],k=second?ev-1:ev,mv=g.turn&&(g.turn[L0+'>'+p.lookTo]||(g.turn[p.lookTo+'>'+L0]||[]).map(z=>-z))||[];const D=mv.length?mv:[b.neck[0]-a.neck[0],b.neck[1]-a.neck[1],0];dx=k*D[0];dy=k*D[1];da=k*D[2];}
  const hp=mix((g.poses[p.pose]||{}).headTurn||0,(g.poses[p.to||p.pose]||{}).headTurn||0,e),ha=(p.head||0)+da+hp,o=bd(...H.neck),hd=S.head=(x,y)=>{const q=rot([x,y],H.neck,ha);return[q[0]+o[0]-H.neck[0]+dx+(p.hx||0),q[1]+o[1]-H.neck[1]+dy+(p.hy||0)];};
  const lo=(x,y)=>{const w=1-sm(y,hy-10,hy+(g.lowTo||140)),b=bd(x,y);return[mix(x+X,b[0],w),mix(y+Y,b[1],w)];};S.low=lo;S.still=(x,y)=>[x+X,y+Y];
  const order=(list)=>{for(const a of list||[])S.armDraw(a,cur,p,bd,e,sw);};
  // hair behind: hangs a little after the head
  if(g.behind)g.behind(S,p,bd,lo);const hb=S.hb=(x,y)=>{const q=hd(x,y),b=bd(x,y),w=(H.backTo?sm(y,...H.backTo):0)*.7;return[mix(q[0],b[0],w),mix(q[1],b[1],w)];};if(H.back&&!P.backLate)for(const n of[].concat(H.back))S.part(n,hb);
  if(g.legs)g.legs(S,p,lo);for(const n of P.low||g.low||[])S.part(n,lo);
  order(P.back);if(H.back&&P.backLate)for(const n of[].concat(H.back))S.part(n,hb);
  const nk=(x,y)=>{const a=bd(x,y),b=hd(x,y),w=sm(y,H.neck[1]+(H.neckTo??110),H.neck[1]+(H.neckFrom||0))*(H.neckK||.6);return[mix(a[0],b[0],w),mix(a[1],b[1],w)];};
  if(H.under)S.poly(H.under[0],nk,H.under[1]);if(H.neckPart)S.part(H.neckPart,nk);
  S.cloth=g.cloth?g.cloth(S,p,bd):bd;for(const n of[].concat(P.body||g.body))n.cloth?S.part(n.cloth,S.cloth):S.part(n,bd);if(g.overBody)g.overBody(S,p,bd,nk);
  order(P.mid);const face=()=>{S.part(H.part,hd);S.faceDraw(H,hd,f);if(H.top)for(const n of H.top)S.part(n,hd);if(g.overHead)g.overHead(S,p,hd,bd);};if(!P.headLate)face();if(g.front)g.front(S,p,bd,lo);order(P.front);if(P.headLate)face();if(g.last)g.last(S,p,bd,lo);if(S.onTop)S.onTop(S,p);return S;}
 now(k,p,bd,e){const S=this;bd=S.body;const a=S.joints(p.pose,k),b=p.to?S.joints(p.to,k):null,m=(p.arm||{})[k]||{};let J=a||b;if(!J)return null;const pl=mix((a||b).plant?1:0,p.to&&b?(b.plant?1:0):(a||b).plant?1:0,p.to?e:0),stiff=mix((a||b).h||0,(b||a).h||0,p.to?e:0);
  if(b&&a)J=between(a,b,e,(S.g.poses[p.to].way||{})[k]);else J={S:J.S,E:J.E,W:J.W};
  const l0=S.lb(...J.S),r0=[l0[0]-J.S[0]+(p.x||0),l0[1]-J.S[1]+(p.y||0)],home=[J.W[0]+r0[0],J.W[1]+r0[1]];
  if(m.u||m.f){const E=rot(J.E,J.S,m.u||0),W=rot(J.W,J.S,m.u||0);J={S:J.S,E,W:rot(W,E,m.f||0)};}
  const o=bd(...J.S),d=[o[0]-J.S[0],o[1]-J.S[1]],mv=q=>[q[0]+d[0],q[1]+d[1]],r={S:mv(J.S),E:mv(J.E),W:mv(J.W),h:(m.h||0),hw:m.hw,hl:m.hl};
  const x=m.x||0,y=m.y||0,ik=m.ik!==false&&(m.ik||pl>0||x||y);
  if(ik){const t=[mix(r.W[0],home[0],pl)+x,mix(r.W[1],home[1],pl)+y],l1=len(r.S,r.E),l2=len(r.E,r.W),D=len(r.S,t),sg=((r.E[0]-r.S[0])*(r.W[1]-r.E[1])-(r.E[1]-r.S[1])*(r.W[0]-r.E[0]))>=0?1:-1,z=D>(l1+l2)*.999?D/(l1+l2)*1.001:1,L1=l1*z,L2=l2*z,c1=cl((L1*L1+D*D-L2*L2)/(2*L1*D),-1,1),th=ang(r.S,t)*R-sg*Math.acos(c1);r.E=[r.S[0]+cos(th)*L1,r.S[1]+sin(th)*L1];r.W=t;}
  else if(x||y){r.W=[r.W[0]+x,r.W[1]+y];r.E=[r.E[0]+x*.5,r.E[1]+y*.5];}
  // a planted hand keeps lying the way it was drawn
  const D=S.joints(S.cur,k)||a||b;if(D&&(D.level||pl>.5&&D.flat!==false)){const z=near(0,ang(r.E,r.W)-ang(D.E,D.W));r.h+=-z*(D.flat??1)*(D.level?1:sm(pl,.5,1));}return r;}
 // a piece drawn in a leaning pose is put upright before the body leans it
 armDraw(a,cur,p,bd,e,sw){if(a.cloth){this.part(a.cloth,this.cloth);return;}if(a.fixed){this.part(a.fixed,bd);return;}const l=(a.lean??(this.g.poses[cur]||{}).lean)||0,S=this,b=l?(x,y)=>bd(...S.unlean([x,y],l)):bd;super.armDraw(a,cur,p,b,e,sw);}
 faceDraw(H,W,f){const S=this,L=H.lines||[];if(H.lid0)f={...f,lid:H.lid0+(1-H.lid0)*cl(f.lid||0)};if(H.lidCol&&f.lid>.04)for(const k of['F','N'])if((H.eyes||{})[k])S.poly(S.D.eyes[H.eyes[k].k],W,H.lidCol);for(const [P,w,c]of L)S.line(P.length>2?sp(P):P,W,w,c);const m=H.mouth;if(m&&m.lips){H.mouth=null;super.faceDraw({...H,before:H.before},W,f);H.mouth=m;lipMouth(S,W,m,f);if(H.after)H.after(S,W,f);}else super.faceDraw(H,W,f);for(const [P,w,c]of H.linesTop||[])S.line(P.length>2?sp(P):P,W,w,c);}
}
function S_(S,a,b){const hip=S.g.hip;S.leanPt=(q,l)=>l?rot(q,hip,l*sm(q[1],b,a)):q;S.unlean=(q,l)=>rot(q,hip,-l);}
// draw only what lies on one side of a line (a table comes between): fn draws, side(S) gives the outline in the drawing's coordinates
const clipped=(S,Q,W,fn)=>S.within(Q,W,fn);
module.exports={Plus,lipMouth,limb,between,sp,clipped,ang,len,...C};
