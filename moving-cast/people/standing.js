// Somebody who stands on joints (Episode 4): hips, knees, ankles. The feet stay where they are, the hips go (p.x, p.y), the knees give, each leg of the shorts or trousers goes with its thigh. Used by tilly, kid(n), james30, marketman
// g.LEG={N:{S:hip,E:knee,W:ankle},F:{...}}, g.pants:[far piece, near piece], g.hem:[y where the cloth starts to follow the thigh, y where it does fully], g.follow: how much of the thigh's turn the cloth takes (1 long trousers in one piece with the leg)
// p.foot:{N:[dx,dy,turn],F:[...]} the ankle off its place (units, turn in degrees, + is toes down). p.legClip as in jayrest
const {Plus,sp,rot,sm,cl,mix,limb,ang,len,cos,sin,R}=require('../twinplus');
class Standing extends Plus{constructor(g){super({...g,legs(S,p,lo){const q=p.foot||{},X=p.x||0,Y=p.y||0,fn={},th={},LEG=g.LEG,[h0,h1]=g.hem||[0,1],fo=g.follow??.7;
  const P0=S.arms(S.cur),w0=S.poseAt(p);for(const a of P0.back||[])if(a.first)S.armDraw(a,S.cur,p,S.body,w0.e,w0.sw,true);
  for(const k of['F','N']){const A=LEG[k],f=q[k];if(!f&&!X&&!Y){fn[k]=S.still;th[k]=0;continue;}
   const [dx,dy,h]=f||[0,0,0],H=[A.S[0]+X,A.S[1]+Y],T=[A.W[0]+dx,A.W[1]+dy],l1=len(A.S,A.E),l2=len(A.E,A.W),D=len(H,T),z=D>(l1+l2)*.9995?D/(l1+l2)*1.0005:1,L1=l1*z,L2=l2*z,a=ang(H,T)*R-Math.acos(cl((L1*L1+D*D-L2*L2)/(2*L1*D),-1,1)),E=[H[0]+cos(a)*L1,H[1]+sin(a)*L1];
   fn[k]=limb(A,{S:H,E,W:T,h:(h||0)-(ang(E,T)-ang(A.E,A.W))},S.still,{ew:g.kneeW||60,sew:[-90,-40]});th[k]=ang(H,E)-ang(A.S,A.E);}
  const cloth=k=>(x,y)=>{const b=lo(x,y),w=sm(y,h0,h1);if(!w||!th[k])return b;const r=rot([x,y],LEG[k].S,th[k]*fo);return[mix(b[0],r[0]+X,w),mix(b[1],r[1]+Y,w)];};
  const [pF,pN]=g.pants||[];S.part('legF',fn.F);if(pF)S.part(pF,cloth('F'));const near=()=>{S.part('legN',fn.N);if(pN)S.part(pN,cloth('N'));};if(!p.legClip)near();else{S.c.save();p.legClip(S.c);near();S.c.restore();}if(g.overLegs)g.overLegs(S,p,lo,fn,th);}});}
 // the far arm (first:true) hangs behind the legs, as in the drawn steps
 armDraw(a,cur,p,bd,e,sw,now){if(a.first&&!now)return;super.armDraw(a,cur,p,bd,e,sw);}}
// one real step, as the drawn step pictures have it: the far foot goes first, the near one follows, the hips go along. u 0..1, d: how long (units). Everything in p is added to what you have: put(c,P,{...p,...stride(u)},at). At u=1 he stands d units further on: then move `at` by d*m/mu and start from 0 again
const ez=x=>x*x*(3-2*x),hump=x=>Math.sin(Math.PI*x);
function stride(u,d=150,o={}){u=cl(u);if(!u)return{x:0,y:0,foot:{},chest:0,arm:{},plait:0};const f=cl(u/.54),n=cl((u-.46)/.54),b=cl((u-.06)/.9),up=o.up||1,back=d<0?-1:1,F=[d*ez(f),-17*up*Math.pow(hump(f),.9),back*(9*hump(cl(f/.62))-9*hump(cl((f-.55)/.45)))],N=[d*ez(n),-20*up*Math.pow(hump(n),.9),back*(15*hump(cl((u-.34)/.5))-8*hump(cl((n-.6)/.4)))];
 return{x:d*ez(b),y:9*hump(u)*Math.min(1,Math.abs(d)/150),foot:{F,N},chest:back*1.6*hump(u),arm:{N:{u:back*-9*hump(cl(u/.8)),f:back*-5*hump(cl(u/.8))},F:{u:back*4*hump(cl(u/.8)),f:back*-4*hump(u)}},plait:back*(7*hump(cl(u/.7))-5*hump(cl((u-.55)/.45)))};}
// two sets of small moves of the arms added up
const addArm=(a={},b={})=>{const o={};for(const k of['N','F']){const x=a[k]||{},y=b[k]||{};o[k]={...x,...y};for(const n of['u','f','h','x','y'])if(x[n]||y[n])o[k][n]=(x[n]||0)+(y[n]||0);}return o;};
module.exports={Standing,stride,addArm,Plus,sp,rot,sm,cl,mix,limb,ang,len,cos,sin,R};
