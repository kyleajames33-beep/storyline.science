// Plus with what the crew of Episode 4 needs (1 Jan 2027, list R5). twinplus.js itself is not touched
// - a hand that is bent back beside its own upper arm goes with the forearm (limb of ep3twin.js), so no thumb is pulled long
//   arm.hw:[a,b] how far off the upper arm's own line something must lie to belong to the hand (units, usual 45,85), arm.pw how wide the hand is, arm.tr:[a,b] from where on along the forearm
// - arm.stiff:['part',..] parts that are stiff with the hand. arm.hide(name,p): leave a part out. arm.show(p): leave the whole arm out. arm.after(S,W,p): draw on, W = stiff with the hand
// - legs2(S,p,lo,LEG,names) hips, knees, ankles as in jayrest.js: p.foot:{N:[dx,dy,turn],F:[...]} (units, degrees), p.x/p.y move the hips, the feet stay, the knees give
const {Plus,sp,...C}=require('../twinplus');const {cl,mix,sm,rot,cos,sin,R,ang,len}=C;
const near=(a,b)=>{while(b-a>180)b-=360;while(b-a<-180)b+=360;return b;};
function limb(A,B,bd,o={}){const l1=len(A.S,A.E),l2=len(A.E,A.W),z1=len(B.S,B.E)/l1,z2=len(B.E,B.W)/l2,d1=[(A.E[0]-A.S[0])/l1,(A.E[1]-A.S[1])/l1],d2=[(A.W[0]-A.E[0])/l2,(A.W[1]-A.E[1])/l2],a1=ang(B.S,B.E)-ang(A.S,A.E),a2=ang(B.E,B.W)-ang(A.E,A.W),n=[d1[0]+d2[0],d1[1]+d2[1]],nl=Math.hypot(...n)||1,ew=o.ew||45,sew=o.sew||[-60,70],h=B.h||0,[h0,h1]=o.hw||[45,85],pw=o.pw||105;
 const st=(p,O,d,z,a,to)=>{const t=(p[0]-O[0])*d[0]+(p[1]-O[1])*d[1],L=O===A.S?l1:l2,k=(t<0?0:t>L?L:t)*(z-1);return rot([p[0]+d[0]*k,p[1]+d[1]*k],O,a,to);};
 return(x,y)=>{const u=st([x,y],A.S,d1,z1,a1,B.S),t=(x-A.S[0])*d1[0]+(y-A.S[1])*d1[1],w0=sm(t,...sew);let q=u;if(w0<1){const b=bd(x,y);q=[mix(b[0],u[0],w0),mix(b[1],u[1],w0)];}
  const ex=x-A.E[0],ey=y-A.E[1],t2=ex*d2[0]+ey*d2[1],pp=Math.abs(ex*d2[1]-ey*d2[0]);let w=o.w!==undefined?o.w:sm((ex*n[0]+ey*n[1])/nl,-ew,ew);if(o.w===undefined)w=Math.max(w,sm(t2,l2*(o.tr||[.76])[0],l2*(o.tr||[0,1.12])[1])*(1-sm(pp,pw,pw+35))*sm(Math.abs(ex*d1[1]-ey*d1[0]),h0,h1));if(!w)return q;
  let l=st([x,y],A.E,d2,z2,a2,B.E);if(h){const v=sm((x-A.W[0])*d2[0]+(y-A.W[1])*d2[1],-26,26);if(v){const r=rot(l,B.W,h);l=[mix(l[0],r[0],v),mix(l[1],r[1],v)];}}return[mix(q[0],l[0],w),mix(q[1],l[1],w)];};}
// - things held in both hands: pose.hold={c:[x,y] its middle, k how much it goes with the chest (.6)}, arms with grip:true hold it, {obj:'part'|[parts]|fn(S,W,p)} in back/mid/front draws it. p.hold={x,y,a} moves it, hands and elbows follow
// - g.borrow, g.jaw, g.puff, H.face: as in ep3twin.js, so Des has yesterday's head (people/desstand.js: HEADP, heads, G) in every new drawing
const ap=(M,x,y)=>[M[0][0]*x+M[0][1]*y+M[0][2],M[1][0]*x+M[1][1]*y+M[1][2]];
class Crew extends Plus{constructor(g){super(g);if(g.mu)this.mu=g.mu;for(const b of g.borrow||[]){const q=C.art(b.from),f=a=>a.map(p=>ap(b.M,p[0],p[1]));this.D={...this.D,parts:{...this.D.parts},eyes:{...this.D.eyes}};for(const [n,o]of Object.entries(b.parts||{})){const p=q.parts[o];this.D.parts[n]={sil:p.sil.map(f),cols:p.cols.map(([c,Q])=>[c,Q.map(f)])};}if(b.head){this.hM=b.M;this.hN=new Set(b.head);for(const n of b.head)this.D.parts[n]=q.parts[n];Object.assign(this.D.eyes,q.eyes);}}}
 draw(c,p,T,s){const S=this;S.op=cl((p.face||{}).open||0);S.jw=(p.face||{}).jaw??S.op;return super.draw(c,p,T,s);}
 jawW(n,W){const pf=this.g.puff&&this.g.puff[n];if(pf){const k=1-((this.p.face||{}).puff??1);if(k)return(x,y)=>{const w=(1-sm(Math.hypot(x-pf.c[0],y-pf.c[1]),pf.r*.2,pf.r*1.5))*k*pf.k;return W(x+(pf.c[0]+pf.to[0]-x)*w,y+(pf.c[1]+pf.to[1]-y)*w);};}const j=this.g.jaw&&this.g.jaw[n],o=this.jw;if(!j||!o)return W;const h=(j.h||16)*o;return(x,y)=>{const w=sm(y,j.y0,j.y1)*sm(x,j.x0,j.x1);return W(x-w*h*.12,y+w*h);};}
 part(n,W){const M=this.hM;if(M&&!this.inF&&this.hN.has(n)){const V=W;W=(x,y)=>V(...ap(M,x,y));}return super.part(n,this.jawW(n,W));}
 faceDraw(H,W,f){if(H.face){const M=this.hM;this.inF=1;H.face(this,H,M&&!H.own?(x,y)=>W(...ap(M,x,y)):W,f);this.inF=0;return;}super.faceDraw(H,W,f);}
 // where a held thing is: [dx,dy,turn]
 hoff(p,bd){const P=this.g.poses[this.cur]||{},h=P.hold;if(!h)return[0,0,0];const o=bd(...h.c),k=h.k??.6,m=p.hold||{},X=p.x||0,Y=p.y||0;return[(o[0]-h.c[0]-X)*k+X+(m.x||0),(o[1]-h.c[1]-Y)*k+Y+(m.y||0),m.a||0];}
 objW(p,bd){const h=(this.g.poses[this.cur]||{}).hold||{c:[0,0]},[x,y,a]=this.hoff(p,bd);return(u,v)=>{const q=a?rot([u,v],h.c,a):[u,v];return[q[0]+x,q[1]+y];};}
 now(k,p,bd,e){const S=this,A=S.joints(S.cur,k),h=(S.g.poses[S.cur]||{}).hold;if(!A||!h||!A.grip||p.to)return super.now(k,p,bd,e);const [dx,dy,a]=S.hoff(p,bd),W=rot(A.W,h.c,a),m=(p.arm||{})[k]||{},q={...p,arm:{...p.arm,[k]:{...m,x:(m.x||0)+W[0]+dx-A.W[0],y:(m.y||0)+W[1]+dy-A.W[1]}}};
  const r=Plus.prototype.now.call(S,k,{...q,x:0,y:0,arm:{...q.arm}},bd,e);return{...r,h:near(0,a+(m.h||0)-(ang(r.E,r.W)-ang(A.E,A.W)))};}
 armDraw(a,cur,p,bd,e,sw){const S=this;if(a.show&&!a.show(p))return;if(a.obj){const W=S.objW(p,S.body);S.held.obj=W;if(typeof a.obj==='function')a.obj(S,W,p);else for(const n of[].concat(a.obj)){if(a.hide&&a.hide(n,p))continue;S.part(n,W);}return;}if(a.cloth){S.part(a.cloth,S.cloth);return;}if(a.fixed){S.part(a.fixed,bd);return;}if(a.fn){a.fn(S,p,bd,e);return;}const l=(a.lean??(S.g.poses[cur]||{}).lean)||0,b=l?(x,y)=>bd(...S.unlean([x,y],l)):bd;if(a.both)return super.armDraw(a,cur,p,bd,e,sw);
  const J=S.now(a.k,p,b,e),fn=S.held[a.k]=limb(a,J,b,a),t=ang(J.E,J.W)-ang(a.E,a.W)+(J.h||0),W=(x,y)=>rot([x,y],a.W,t,J.W);S.hand=S.hand||{};S.hand[a.k]=W;
  for(const n of[].concat(a.part)){if(a.hide&&a.hide(n,p))continue;S.part(n,a.stiff&&a.stiff.includes(n)?W:fn);}if(a.after)a.after(S,W,p,fn);}
}
// one leg: A = joints as drawn {S,E,W}, f=[dx,dy,turn] where the ankle is off its place, X,Y how far the hip has moved. bend: which way the knee gives, 1 or -1 (as drawn when left out)
function legTo(A,f,X,Y,bend){const [dx,dy,h]=f||[0,0,0],H=[A.S[0]+X,A.S[1]+Y],T=[A.W[0]+dx,A.W[1]+dy],l1=len(A.S,A.E),l2=len(A.E,A.W),D=len(H,T),z=D>(l1+l2)*.9995?D/(l1+l2)*1.0005:1,L1=l1*z,L2=l2*z,a0=ang(H,T);
 const sg=bend||(((A.E[0]-A.S[0])*(A.W[1]-A.S[1])-(A.E[1]-A.S[1])*(A.W[0]-A.S[0]))>=0?1:-1),a=(a0-sg*Math.acos(cl((L1*L1+D*D-L2*L2)/(2*L1*D),-1,1))/R)*R,E=[H[0]+cos(a)*L1,H[1]+sin(a)*L1];
 return{B:{S:H,E,W:T,h:near(0,(h||0)-(ang(E,T)-ang(A.E,A.W)))},th:near(0,ang(H,E)-ang(A.S,A.E))};}
// where the legs go: {N:fn,F:fn,th:{N,F}}. LEG={N:{S,E,W},F:{...}}, o.bend, o.ew, o.sew
function legs2(S,p,LEG,o={}){const q=p.foot||{},X=p.x||0,Y=p.y||0,r={th:{}};for(const k of['F','N']){const A=LEG[k],f=q[k];if(!f&&!X&&!Y){r[k]=S.still;r.th[k]=0;continue;}const {B,th}=legTo(A,f,X,Y,(o.bend||{})[k]||o.bendAll);r[k]=C.limb(A,B,S.still,{ew:o.ew||60,sew:o.sew||[-90,-40]});r.th[k]=th;}return r;}
module.exports={Plus,Crew,legTo,legs2,near,sp,...C,limb};
