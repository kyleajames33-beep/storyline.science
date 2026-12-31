// Twin with what Des, Mate, Bev and Kevin need (Episode 3, 31 Dec 2026). twin.js itself is not touched
// - held things: in a pose, {obj:'name', part:'bucket'} in back/mid/front is a thing of its own, and pose.hold={c:[x,y] its middle, k:['N','F'] whose hands are on it, fix:1 if it lies on something and doesn't breathe with him}. p.hold={x,y,a} moves it: the hands stay on it, the elbows follow
// - p.ik={N:{x,y,a},F:{...}}: move a hand from where it was drawn (a: turned by so many degrees), elbow follows. unlike p.arm it never stretches the arm
// - arm.stiff=['spoon',..]: parts that are stiff with the hand. arm.hide(name,p): leave a part out
// - pose.plant={N:1}: this hand lies on something and stays there when the body breathes or leans
// - g.jaw={head part:{y0,y1,x0,x1}}: the chin goes down when the mouth opens. - H.face(S,H,W,f): draws the whole face instead of Twin's own
const {Twin,limb,between,sp,...C}=require('../twin');const {cl,mix,sm,rot,mouth,sin,cos,R}=C;
const ang=(a,b)=>Math.atan2(b[1]-a[1],b[0]-a[0])/R,len=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1]),wrap=x=>{while(x>180)x-=360;while(x<-180)x+=360;return x;};
function ik(S,W,A){let l1=len(A.S,A.E),l2=len(A.E,A.W),d=len(S,W);const mx=(l1+l2)*.998;if(d>mx){const k=d/mx;l1*=k;l2*=k;}const lo=Math.abs(l1-l2)*1.03;d=Math.max(d,lo);const sg=Math.sign((A.E[0]-A.S[0])*(A.W[1]-A.S[1])-(A.E[1]-A.S[1])*(A.W[0]-A.S[0]))||1,g=ang(S,W),b=Math.acos(cl((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1))/R,t=(g-sg*b)*R;return[S[0]+cos(t)*l1,S[1]+sin(t)*l1];}
// twin.js's limb, with one thing more: whatever lies along the forearm goes with the forearm, also where a sharply bent arm brings the hand back beside the upper arm (or half the hand stays behind and its outline gets fat)
function limb3(A,B,bd,o={}){const l1=len(A.S,A.E),l2=len(A.E,A.W),z1=len(B.S,B.E)/l1,z2=len(B.E,B.W)/l2,d1=[(A.E[0]-A.S[0])/l1,(A.E[1]-A.S[1])/l1],d2=[(A.W[0]-A.E[0])/l2,(A.W[1]-A.E[1])/l2],a1=ang(B.S,B.E)-ang(A.S,A.E),a2=ang(B.E,B.W)-ang(A.E,A.W),n=[d1[0]+d2[0],d1[1]+d2[1]],nl=Math.hypot(...n)||1,ew=o.ew||45,sew=o.sew||[-60,70],h=B.h||0;
 const st=(p,O,d,z,a,to)=>{const t=(p[0]-O[0])*d[0]+(p[1]-O[1])*d[1],L=O===A.S?l1:l2,k=(t<0?0:t>L?L:t)*(z-1);return rot([p[0]+d[0]*k,p[1]+d[1]*k],O,a,to);};
 return(x,y)=>{const u=st([x,y],A.S,d1,z1,a1,B.S),t=(x-A.S[0])*d1[0]+(y-A.S[1])*d1[1],w0=sm(t,...sew);let q=u;if(w0<1){const b=bd(x,y);q=[mix(b[0],u[0],w0),mix(b[1],u[1],w0)];}
  const ex=x-A.E[0],ey=y-A.E[1],t2=ex*d2[0]+ey*d2[1],pp=Math.abs(ex*d2[1]-ey*d2[0]);let w=o.w!==undefined?o.w:sm((ex*n[0]+ey*n[1])/nl,-ew,ew);if(o.w===undefined)w=Math.max(w,sm(t2,l2*.76,l2*1.12)*(1-sm(pp,o.pw||105,(o.pw||105)+35))*sm(Math.abs(ex*d1[1]-ey*d1[0]),45,85));if(!w)return q;
  let l=st([x,y],A.E,d2,z2,a2,B.E);if(h){const v=sm((x-A.W[0])*d2[0]+(y-A.W[1])*d2[1],-26,26);if(v){const r=rot(l,B.W,h);l=[mix(l[0],r[0],v),mix(l[1],r[1],v)];}}return[mix(q[0],l[0],w),mix(q[1],l[1],w)];};}
const ap=(M,x,y)=>[M[0][0]*x+M[0][1]*y+M[0][2],M[1][0]*x+M[1][1]*y+M[1][2]];
class Twin3 extends Twin{
 // g.borrow=[{from:'desstand',M:[[a,b,c],[d,e,f]],parts:{newName:'part'},head:['headB','tash',...],eyes:true}]: pieces of another drawing of the same person. parts are moved for good; head pieces keep their own coordinates and go through M while drawing (so his face is the very same one everywhere)
 constructor(g){super(g);for(const b of g.borrow||[]){const q=C.art(b.from),f=a=>a.map(p=>ap(b.M,p[0],p[1]));this.D={...this.D,parts:{...this.D.parts},eyes:{...this.D.eyes}};for(const [n,o]of Object.entries(b.parts||{})){const p=q.parts[o];this.D.parts[n]={sil:p.sil.map(f),cols:p.cols.map(([c,Q])=>[c,Q.map(f)])};}
  if(b.head){this.hM=b.M;this.hN=new Set(b.head);for(const n of b.head)this.D.parts[n]=q.parts[n];Object.assign(this.D.eyes,q.eyes);}}}
 draw(c,p,T,s){const S=this,g=S.g;S.op=cl((p.face||{}).open||0);S.jw=(p.face||{}).jaw??S.op;S.oW=null;return super.draw(c,p,T,s);}
 jawW(n,W){const pf=this.g.puff&&this.g.puff[n];if(pf){const k=1-((this.p.face||{}).puff??1);if(k)return(x,y)=>{const w=(1-sm(Math.hypot(x-pf.c[0],y-pf.c[1]),pf.r*.2,pf.r*1.5))*k*pf.k;return W(x+(pf.c[0]+pf.to[0]-x)*w,y+(pf.c[1]+pf.to[1]-y)*w);};}const j=this.g.jaw&&this.g.jaw[n],o=this.jw;if(!j||!o)return W;const h=(j.h||16)*o;return(x,y)=>{const w=sm(y,j.y0,j.y1)*sm(x,j.x0,j.x1);return W(x-w*h*.12,y+w*h);};}
 part(n,W){const M=this.hM;if(M&&!this.inF&&this.hN.has(n)){const V=W;W=(x,y)=>V(...ap(M,x,y));}return super.part(n,this.jawW(n,W));}
 cfg(p,e){const P=this.g.poses,sw=(P[p.to]||{}).sw??.5;return P[p.to&&e>=sw?p.to:p.pose];}
 // where the held thing is
 objAt(p,bd,e){const S=this,P=S.cfg(p,e),h=P.hold,m=p.hold||{};if(!h)return null;const o=h.fix?[h.c[0]+(p.x||0),h.c[1]+(p.y||0)]:bd(...h.c);if(!p.to)return q=>rot(q,h.c,m.a||0,[o[0]+(m.x||0),o[1]+(m.y||0)]);
  let dx=0,dy=0;for(const k of h.k){const A=S.joints(P===S.g.poses[p.to]?p.to:p.pose,k),J=S.now0(k,p,bd,e);dx+=(J.W[0]-A.W[0])/h.k.length;dy+=(J.W[1]-A.W[1])/h.k.length;}return q=>[q[0]+dx,q[1]+dy];}
 // g.ways={'hang>shock':{N:1}}: which way round an arm turns from one pose to another (twin.js only knows it per pose)
 now0(k,p,bd,e){const w=p.to&&(this.g.ways||{})[p.pose+'>'+p.to];if(!w)return super.now(k,p,bd,e);const P=this.g.poses[p.to],o=P.way;P.way=w;const r=super.now(k,p,bd,e);P.way=o;return r;}
 now(k,p,bd,e){const S=this,J=S.now0(k,p,bd,e);if(!J)return J;const P=S.cfg(p,e),h=P.hold,m=(p.ik||{})[k],on=h&&h.k.includes(k),pl=(P.plant||{})[k];if(p.to||(!on&&!m&&!pl))return J;const A=S.joints(p.pose,k);let W,a;
  if(pl){W=[A.W[0]+((m||{}).x||0)+(p.x||0),A.W[1]+((m||{}).y||0)+(p.y||0)];a=(m||{}).a||0;}else
  if(on){const o=S.objAt(p,bd,e);W=o(A.W);a=(p.hold||{}).a||0;if(m){W=[W[0]+(m.x||0),W[1]+(m.y||0)];a+=m.a||0;}}else{W=[J.W[0]+(m.x||0),J.W[1]+(m.y||0)];a=m.a||0;}
  const E=ik(J.S,W,A);return{S:J.S,E,W,h:wrap(a-(ang(E,W)-ang(A.E,A.W)))};}
 armDraw(a,cur,p,bd,e,sw){const S=this;if(a.obj){const W=S.objAt(p,bd,e)||bd;S.held.obj=W;if(a.draw)a.draw(S,W,p);else for(const n of[].concat(a.part))S.part(n,(x,y)=>W([x,y]));return;}
  if(a.show&&!a.show(p))return;
  if(a.both)return super.armDraw(a,cur,p,bd,e,sw);
  // stiff things in a hand: they turn with the hand and never bend, however far they stick out
  const J=S.now(a.k,p,bd,e),fn=S.held[a.k]=limb3(a,J,bd,a),t=ang(J.E,J.W)-ang(a.E,a.W)+(J.h||0),W=(x,y)=>rot([x,y],a.W,t,J.W);if(a.stiff)S.held[a.k]=W;
  for(const n of[].concat(a.part)){if(a.hide&&a.hide(n,p))continue;S.part(n,a.stiff&&a.stiff.includes(n)?W:fn);}if(a.after)a.after(S,W,p);}
 faceDraw(H,W,f){if(H.face){const M=this.hM;this.inF=1;H.face(this,H,M&&!H.own?(x,y)=>W(...ap(M,x,y)):W,f);this.inF=0;return;}super.faceDraw(H,W,f);}
}
// a hair, a wisp, steam: a line that gets thin at both ends or at its tip
const taper=(S,W,P,w,col,two)=>{const q=sp(P,7),L=[],Q=[];q.forEach((a,i)=>{const b=q[Math.min(i+1,q.length-1)],z=q[Math.max(i-1,0)],l=Math.hypot(b[0]-z[0],b[1]-z[1])||1,u=i/(q.length-1),k=w/2*(two?Math.sqrt(Math.max(0,4*u*(1-u))):(1-u*.8)),n=[-(b[1]-z[1])/l*k,(b[0]-z[0])/l*k];L.push([a[0]+n[0],a[1]+n[1]]);Q.push([a[0]-n[0],a[1]-n[1]]);});S.poly(L.concat(Q.reverse()),W,col);};
module.exports={Twin3,Twin,limb:limb3,between,sp,ik,taper,...C};
