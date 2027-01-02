// People made of twin drawings (31 Dec 2026, Episode 3): several drawings of one person that share the same body, so an arm, a head or a hat from any of them fits. One table per person says which traced parts make up a pose and where the joints were drawn; everything else is here.
// new Twin({art, mid, sole, hip:[x,y], top, heads:{...}, poses:{...}, low:[...]})   mid/sole: where the feet stand. hip: what the body leans round. top: height of the shoulders (the lean is full there)
// heads.X = {part, back:'hair drawn behind the body', neck:[x,y] the pivot, neckPart, under:[polygon,colour] skin behind the collar, eyes:{N:{k:'name in D.eyes',pc,pr,pk,...as Fig.eye},F:{...}}, brows:[['browN',[x,y],-1],['browF',[x,y],1]], mouth:{L,R,h,lw,shut:fn?}, extra(S,hd,f)}
// poses.X = {body:'torso', back:[arm...], front:[arm...]}   arm = {k:'N'|'F', part:'armN', S,E,W (joints as drawn), hand:true if it holds something (then S.held[k] is where), both:true one piece for both arms (moves as a whole), at:[dx,dy] when its drawing's body stood a little to one side, with:true a piece from another drawing that follows this pose's arm (S,E,W are its own, as drawn), over:'part drawn after it'}
// draw(c,p,T,s)  p: {pose, to, u (0..1 change of pose), look, lookTo, lu (0..1 change of head), chest, breath, head, hx, hy, x, y, face:{lid,gaze,brow,worry,open,wide,smile}, arm:{N:{u,f,x,y},F:{...}} small moves in degrees/units}
const C=require('./core');const {cl,mix,sm,rot,mouth,sin,cos,R}=C;
const sp=(P,n=6)=>{const o=[];for(let i=0;i+1<P.length;i++){const a=P[Math.max(0,i-1)],b=P[i],c=P[i+1],d=P[Math.min(P.length-1,i+2)];for(let k=0;k<n;k++){const t=k/n,f=j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t*t*t);o.push([f(0),f(1)]);}}o.push(P[P.length-1]);return o;};
const ang=(a,b)=>Math.atan2(b[1]-a[1],b[0]-a[0])/R,len=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1]),near=(a,b)=>{while(b-a>180)b-=360;while(b-a<-180)b+=360;return b;};
// a drawn arm (joints A) laid along the joints it has now (B). bd: how the body moves the shoulder. ew: how wide the bend at the elbow is. w: 0 the whole piece belongs to the upper arm, 1 to the forearm (for an arm folded over itself, drawn in two pieces)
function limb(A,B,bd,o={}){const l1=len(A.S,A.E),l2=len(A.E,A.W),z1=len(B.S,B.E)/l1,z2=len(B.E,B.W)/l2,d1=[(A.E[0]-A.S[0])/l1,(A.E[1]-A.S[1])/l1],d2=[(A.W[0]-A.E[0])/l2,(A.W[1]-A.E[1])/l2],a1=ang(B.S,B.E)-ang(A.S,A.E),a2=ang(B.E,B.W)-ang(A.E,A.W),n=[d1[0]+d2[0],d1[1]+d2[1]],nl=Math.hypot(...n)||1,ew=o.ew||45,sew=o.sew||[-60,70],h=B.h||0;
 const st=(p,O,d,z,a,to)=>{const t=(p[0]-O[0])*d[0]+(p[1]-O[1])*d[1],L=O===A.S?l1:l2,k=(t<0?0:t>L?L:t)*(z-1);return rot([p[0]+d[0]*k,p[1]+d[1]*k],O,a,to);};
 return(x,y)=>{const u=st([x,y],A.S,d1,z1,a1,B.S),t=(x-A.S[0])*d1[0]+(y-A.S[1])*d1[1],w0=sm(t,...sew);let q=u;if(w0<1){const b=bd(x,y);q=[mix(b[0],u[0],w0),mix(b[1],u[1],w0)];}const w=o.w!==undefined?o.w:sm(((x-A.E[0])*n[0]+(y-A.E[1])*n[1])/nl,-ew,ew);if(!w)return q;let l=st([x,y],A.E,d2,z2,a2,B.E);if(h){const v=sm((x-A.W[0])*d2[0]+(y-A.W[1])*d2[1],-26,26);if(v){const r=rot(l,B.W,h);l=[mix(l[0],r[0],v),mix(l[1],r[1],v)];}}
  // B.hw, B.hl: how wide and how long the hand looks (1 = as drawn), for a hand that turns its edge to us on the way to another drawing
  if(B.hw!==undefined||B.hl!==undefined){const v=sm((x-A.W[0])*d2[0]+(y-A.W[1])*d2[1],-34,30);if(v){const aa=(ang(B.E,B.W)+h)*R,c=cos(aa),s=sin(aa),px=l[0]-B.W[0],py=l[1]-B.W[1],al=(px*c+py*s)*mix(1,B.hl??1,v),ac=(-px*s+py*c)*mix(1,B.hw??1,v);l=[B.W[0]+al*c-ac*s,B.W[1]+al*s+ac*c];}}return[mix(q[0],l[0],w),mix(q[1],l[1],w)];};}
// joints between two poses: by angle and length, never by a straight line, the short way round unless way:1|-1 says otherwise
function between(A,B,u,way){const f=(a,b)=>{b=near(a,b);if(way===1&&b<a)b+=360;if(way===-1&&b>a)b-=360;return mix(a,b,u);},a1=f(ang(A.S,A.E),ang(B.S,B.E)),a2=f(ang(A.E,A.W),ang(B.E,B.W)),l1=mix(len(A.S,A.E),len(B.S,B.E),u),l2=mix(len(A.E,A.W),len(B.E,B.W),u),S=[mix(A.S[0],B.S[0],u),mix(A.S[1],B.S[1],u)],E=[S[0]+cos(a1*R)*l1,S[1]+sin(a1*R)*l1];return{S,E,W:[E[0]+cos(a2*R)*l2,E[1]+sin(a2*R)*l2]};}
class Twin extends C.Fig{constructor(g){super(g.art);this.g=g;this.held={};}
 arms(pose){const P=this.g.poses[pose];if(!P)throw Error(this.g.art+': no pose '+pose);return P;}
 joints(pose,k){const P=this.arms(pose);for(const a of[...(P.back||[]),...(P.mid||[]),...(P.front||[])]){if(a.with)continue;if(a.both){if(a.both[k])return{...a.both[k],piece:a};continue;}if(a.k===k)return a.at?{...a,S:[a.S[0]+a.at[0],a.S[1]+a.at[1]],E:[a.E[0]+a.at[0],a.E[1]+a.at[1]],W:[a.W[0]+a.at[0],a.W[1]+a.at[1]]}:a;}return null;}
 draw(c,p,T,s){const S=this,g=S.g;S.set(c,T,s);S.p=p;const f=p.face||{},br=p.breath||0,ch=p.chest||0,X=p.x||0,Y=p.y||0,[hx,hy]=g.hip,len_=hy-g.top;
  const bd=S.body=(x,y)=>{const w=sm(y,hy+20,g.top),q=rot([x,y],g.hip,ch*w);return[q[0]+X,q[1]+Y-br*(g.breath||7)*w];};
  const u=cl(p.to?p.u||0:0),e=u*u*(3-2*u),sw=(g.poses[p.to]||{}).sw??.5,cur=p.to&&e>=sw?p.to:p.pose,P=S.arms(cur),v=cl(p.lookTo?p.lu||0:0),ev=v*v*(3-2*v),L0=p.look||Object.keys(g.heads)[0],second=!!p.lookTo&&ev>=.5,lk=second?p.lookTo:L0,H=g.heads[lk];
  // the two heads meet halfway
  let dx=0,dy=0,da=0;if(p.lookTo&&p.lookTo!==L0){const a=g.heads[L0],b=g.heads[p.lookTo],k=second?ev-1:ev,mv=g.turn&&(g.turn[L0+'>'+p.lookTo]||(g.turn[p.lookTo+'>'+L0]||[]).map(z=>-z))||[];const D=mv.length?mv:[b.neck[0]-a.neck[0],b.neck[1]-a.neck[1],0];dx=k*D[0];dy=k*D[1];da=k*D[2];}
  const ha=(p.head||0)+da,o=bd(...H.neck),hd=S.head=(x,y)=>{const q=rot([x,y],H.neck,ha);return[q[0]+o[0]-H.neck[0]+dx+(p.hx||0),q[1]+o[1]-H.neck[1]+dy+(p.hy||0)];};
  const lo=(x,y)=>{const w=1-sm(y,hy-10,hy+140),b=bd(x,y);return[mix(x+X,b[0],w),mix(y+Y,b[1],w)];};S.low=lo;
  const order=(list)=>{for(const a of list||[])S.armDraw(a,cur,p,bd,e,sw);};
  if(H.back)for(const n of[].concat(H.back))S.part(n,hd);
  if(g.legs)g.legs(S,p,lo);const lowLate=P.lowLate;if(!lowLate)for(const n of P.low||g.low||[])S.part(n,lo);
  order(P.back);
  const nk=(x,y)=>{const a=bd(x,y),b=hd(x,y),w=sm(y,H.neck[1]+(H.neckTo??110),H.neck[1])*.6;return[mix(a[0],b[0],w),mix(a[1],b[1],w)];};
  if(H.under)S.poly(H.under[0],nk,H.under[1]);if(H.neckPart)S.part(H.neckPart,nk);
  for(const n of[].concat(P.body||g.body))S.part(n,bd);if(H.collar&&!P.noCollar)S.part(H.collar,bd);
  order(P.mid);const face=()=>{S.part(H.part,hd);S.faceDraw(H,hd,f);if(H.top)for(const n of H.top)S.part(n,hd);};if(!P.headLate)face();order(P.front);if(P.headLate)face();if(S.onTop)S.onTop(S,p);return S;}
 // where an arm's joints are now
 now(k,p,bd,e){const S=this,a=S.joints(p.pose,k),b=p.to?S.joints(p.to,k):null,m=(p.arm||{})[k]||{};let J=a||b;if(!J)return null;if(b&&a)J=between(a,b,e,(S.g.poses[p.to].way||{})[k]);else J={S:J.S,E:J.E,W:J.W};
  if(m.u||m.f){const E=rot(J.E,J.S,m.u||0),W=rot(J.W,J.S,m.u||0);J={S:J.S,E,W:rot(W,E,m.f||0)};}
  const o=bd(...J.S),d=[o[0]-J.S[0]+(m.x||0)*0,o[1]-J.S[1]],mv=q=>[q[0]+d[0],q[1]+d[1]];const r={S:mv(J.S),E:mv(J.E),W:mv(J.W),h:m.h||0,hw:m.hw,hl:m.hl};if(m.x||m.y){r.W=[r.W[0]+(m.x||0),r.W[1]+(m.y||0)];r.E=[r.E[0]+(m.x||0)*.5,r.E[1]+(m.y||0)*.5];}return r;}
 armDraw(a,cur,p,bd,e,sw){const S=this;if(a.both){const k=p.to?(cur===p.to?1-e:e):0,m=(p.arm||{}).N||{},W=(x,y)=>{const b=bd(x,y),w=sm(y,S.g.top-20,S.g.top+140);return[b[0]+(m.x||0)*w,b[1]+(k*(a.drop??46)+(m.y||0))*w];};if(a.bothBack)S.part(a.bothBack,W);S.part(a.part,W);S.held.N=S.held.F=W;return;}
  const J=S.now(a.k,p,bd,e),fn=limb(a,J,bd,a);S.held[a.k]=fn;if(a.pad&&len(a.E,a.W)&&Math.abs(near(ang(a.E,a.W)-ang(a.S,a.E),ang(J.E,J.W)-ang(J.S,J.E))-(ang(a.E,a.W)-ang(a.S,a.E)))>30){const q=S.T(J.E);S.c.fillStyle=S.tint(a.pad[1]);S.c.beginPath();S.c.arc(q[0],q[1],a.pad[0]*S.s,0,7);S.c.fill();}
  for(const n of[].concat(a.part))S.part(n,fn);}
 faceDraw(H,W,f){const S=this,lid=cl(f.lid||0),g=f.gaze||[0,0],w=(f.worry||0),b=f.brow||0;if(H.before)H.before(S,W,f);
  for(const k of['F','N']){const e=(H.eyes||{})[k];if(!e)continue;const E=S.D.eyes[e.k];S.eye(E,W,lid,g,{hi:1,white:'#fffdf8',lw:6.6,rim:4.4,...e});if(e.ring&&lid<.6)S.line(E.concat([E[0]]),W,e.ring);}
  for(const [n,o,d]of H.brows||[])S.part(n,(x,y)=>{const q=rot([x,y],o,d*w*12);return W(q[0],q[1]-b*12);});
  const m=H.mouth;if(m){const op=f.open||0,s=f.smile??0;if(op>.06)mouth(S,W,m.L,m.R,{open:op,wide:f.wide,smile:s,fv:f.fv},{h:m.h||32,lw:m.lw||5,sag:m.sag||9,tick:0});else{const {L,R:r}=m,k=(m.bow||18)*s;S.line(sp([L,[mix(L[0],r[0],.3),mix(L[1],r[1],.3)+k],[mix(L[0],r[0],.66),mix(L[1],r[1],.66)+k],r]),W,m.lw||5);if(m.lip)S.line(sp([[mix(L[0],r[0],.25),mix(L[1],r[1],.25)+15+k*.8],[mix(L[0],r[0],.5),mix(L[1],r[1],.5)+17+k],[mix(L[0],r[0],.75),mix(L[1],r[1],.75)+15+k*.8]]),W,3,m.lip);}}
  if(H.after)H.after(S,W,f);}
}
module.exports={Twin,limb,between,sp,...C};
