// Craig sitting on a step (Episode 3), his near paw open on the step beside him, or up at his mouth. Traced by build_craigsit.py. coordinates = the drawing's. feet y 1160, middle x 760, the paw's palm at (180,1050)
// p: breath, chest, head, hx, hy, paw: 0 open on the step .. 1 at his mouth, chew: -1..1, cheek 0..1, face:{lid,gaze,brow,open,wide}
const C=require('../core'),{sp}=require('./marysit');const {cl,mix,sm,rot,mouth,sin,cos,R}=C;
const S0=[392,650],E0=[292,870],W0=[262,1030],S1=[392,650],E1=[400,770],W1=[660,560];
const SW=.6,mp=u=>u<.5?u*1.08:.63+(u-.5)*.74;      // the drawn waiting arm to .54, the drawn arm at his mouth from .63: nothing in between is ever shown
class CraigSit extends C.Fig{constructor(){super('craigsit');}
 // the joints of the arm as it swings: the drawn waiting arm for the first half, the drawn arm at the mouth for the second
 arm(u){const e=u*u*(3-2*u),A=(p,q)=>Math.atan2(q[1]-p[1],q[0]-p[0])/R,L=(p,q)=>Math.hypot(q[0]-p[0],q[1]-p[1]);let a0=A(S0,E0),a1=A(S1,E1),b0=A(E0,W0),b1=A(E1,W1)+360;const ua=mix(a0,a1,sm(e,0,.8)),fa=mix(b0,b1,e),l1=mix(L(S0,E0),L(S1,E1),e),l2=mix(L(E0,W0),L(E1,W1),e),E=[S0[0]+cos(ua*R)*l1,S0[1]+sin(ua*R)*l1],W=[E[0]+cos(fa*R)*l2,E[1]+sin(fa*R)*l2];return{e,ua,fa,E,W,a0,a1,b0,b1,l1,l2,L};}
 armFn(u,bd,upper){const Q=this.arm(u),M=u>=SW,S=S0,E=M?E1:E0,W=M?W1:W0,o=bd(...S0),dua=Q.ua-(M?Q.a1:Q.a0),dfa=Q.fa-(M?Q.b1:Q.b0),z1=Q.l1/Q.L(S,E),z2=Q.l2/Q.L(E,W),du=[(E[0]-S[0])/Q.L(S,E),(E[1]-S[1])/Q.L(S,E)],df=[(W[0]-E[0])/Q.L(E,W),(W[1]-E[1])/Q.L(E,W)],n=[du[0]+df[0],du[1]+df[1]],nl=Math.hypot(...n)||1;
  const st=(p,o_,d,z,a,to)=>{const t=(p[0]-o_[0])*d[0]+(p[1]-o_[1])*d[1],k=cl(t,0,1e4)*(z-1);return rot([p[0]+d[0]*k,p[1]+d[1]*k],o_,a,to);};
  return(x,y)=>{const b=bd(x,y),up=st([x,y],S,du,z1,dua,o),EE=[Q.E[0]+o[0]-S0[0],Q.E[1]+o[1]-S0[1]],lo=st([x,y],E,df,z2,dfa,EE),t=((x-S[0])*du[0]+(y-S[1])*du[1]),w0=sm(t,-90,60),q=[mix(b[0],up[0],w0),mix(b[1],up[1],w0)],w=M?(upper?sm(y,700,810):Math.max(sm(y,700,810),sm(x,400,490))):sm(((x-E[0])*n[0]+(y-E[1])*n[1])/nl,-55,55);return[mix(q[0],lo[0],w),mix(q[1],lo[1],w)];};}
 palm(u0,bd){const u=mp(u0);const f=this.armFn(u,bd||((x,y)=>[x,y]));return u>=SW?f(700,545):f(182,1044);}
 draw(c,p,T,s){const S=this;S.set(c,T,s);const f=p.face||{},br=p.breath||0,ch=p.chest||0,u=mp(cl(p.paw||0));
  const bd=S.body=(x,y)=>{const w=sm(y,1060,520),q=rot([x,y],[760,1100],ch*w),g=sm(y,1080,820)*(1-sm(y,700,300));return[q[0]+(x-760)*br*.014*g,q[1]-br*7*w];};
  const pv=[790,560],o=bd(...pv),cw=p.chew||0,hd=S.head=(x,y)=>{const j=sm(y,500,560)*(1-sm(Math.abs(x-825),120,190));const q=rot([x+cw*7*j,y+Math.abs(cw)*3*j],pv,p.head||0);return[q[0]+o[0]-pv[0]+(p.hx||0),q[1]+o[1]-pv[1]+(p.hy||0)];};
  S.part('body',bd);S.part('head',hd);const lid=cl(f.lid||0),g=f.gaze||[0,0];
  for(const [k,pc]of[['N',[700,326]],['F',[914,326]]])S.eye(S.D.eyes[k],hd,lid,g,{pc,pr:[12,12.5],pk:[26,11],iris:'#4a2114',lw:6.6,rim:5,flick:[-8,3,6,2],hi:1,white:'#ffffff'});
  const b=f.brow||0;S.part('browN',(x,y)=>{const q=rot([x,y],[680,270],(f.tilt||0)*4);return hd(q[0],q[1]-b*12);});S.part('browF',(x,y)=>{const q=rot([x,y],[930,270],-(f.tilt||0)*4);return hd(q[0],q[1]-b*12);});
  const op=f.open||0,k=cl(p.cheek||0),mv=(x,y)=>hd(x+cw*5,y);
  if(op>.05){S.line([[843,466],[841,500]],hd,5);mouth(S,hd,[768,512],[902,512],{open:op,wide:f.wide,smile:-.5},{h:46,lw:6.4,sag:10,tick:0});}
  else{const m=[[745,533],[765,521],[795,511],[838,506],[872,511],[893,520],[908,532]],n=[[752,520],[775,516],[800,512],[838,515],[868,519],[888,517],[905,510]];S.line([[843,466],[841,mix(506,514,k)]],hd,5);S.line(sp(m.map((q,i)=>[mix(q[0],n[i][0],k),mix(q[1],n[i][1],k)])),mv,6.4);
   if(k>.15){S.line(sp([[750,498],[741,510],[744,526],[752,534]].map(([x,y])=>[x,mix(515,y,k)])),mv,5.4);S.line(sp([[902,492],[911,506],[909,520],[899,530]].map(([x,y])=>[x,mix(512,y,k)])),mv,5.4);}}
  if(S.under)S.under(S,p,bd);if(u>=SW){S.part('armMu',S.armFn(u,bd,1));S.part('armMf',S.armFn(u,bd));}else{const q=S.arm(u),e=S.T(bd(...q.E)),pad=(x,y,r)=>{c.fillStyle=S.tint('#fb832c');c.beginPath();c.arc(x,y,r*s,0,7);c.fill();};if(u>.3)pad(e[0],e[1],46);S.part('armP',S.armFn(u,bd));if(u>.42){const h=(q.ua+q.fa)/2*R,k=sm(u,.42,.5),m=S.T(bd(q.E[0]-14,q.E[1]-34));pad(m[0],m[1],36*k);}}if(S.onTop)S.onTop(S,p,bd);return S;}
}
module.exports={CraigSit};
