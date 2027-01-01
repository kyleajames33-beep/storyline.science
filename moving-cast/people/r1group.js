// Drawings of several people in one (Episode 4, list R1). One traced drawing, and for every person in it his own body, head, face, breath and arms; hands that touch belong to one grip and move as one.
// new Group({art,mid,sole,mu, grip:{o:[x,y]} middle of the hands that touch, who:{james:{hip,top,breath,low:[y from,y to] (below the hips he stands still; between them p.x/p.y fade out), heads, turn, arms:{N:{part,S,E,W,grip:true|plant:true},...}}}, order:(S,m)=>{...}})
// draw(c,p,T,s)   p={james:{head,chest,breath,hx,hy,x,y,look,lookTo,lu,face:{...},arm:{N:{u,f,x,y,h}}}, jenner:{...}, grip:{x,y,turn}}   the names inside each block mean the same as for the single people
// inside order: m.james.body/low/still/head/neck are the ways of moving, m.james.headOn(), .neckOn(), .arm('N')
const {Plus,limb,sp,rot,sm,cl,mix,ang,len,cos,sin,R,...C}=require('../twinplus');
// the arm between a shoulder and a hand that are both given: the drawn bend is kept, a little longer or shorter (never pops)
const soft=(A,S,W)=>{const a=ang(S,W)-ang(A.S,A.W),k=len(S,W)/len(A.S,A.W),e=rot(A.E,A.S,a,S);return[S[0]+(e[0]-S[0])*k,S[1]+(e[1]-S[1])*k];};
const ik=(A,S,W)=>{const l1=len(A.S,A.E),l2=len(A.E,A.W),D=len(S,W),sg=((A.E[0]-A.S[0])*(A.W[1]-A.E[1])-(A.E[1]-A.S[1])*(A.W[0]-A.E[0]))>=0?1:-1,z=D>(l1+l2)*.999?D/(l1+l2)*1.001:1,L1=l1*z,L2=l2*z,t=ang(S,W)*R-sg*Math.acos(cl((L1*L1+D*D-L2*L2)/(2*L1*D),-1,1));return[S[0]+cos(t)*L1,S[1]+sin(t)*L1];};
const near0=a=>{while(a>180)a-=360;while(a<-180)a+=360;return a;};
class Group extends Plus{constructor(g){super({hip:[0,0],top:-1,heads:{},poses:{},...g});this.mu=g.mu;}
 man(n,all){const S=this,G=S.g,g=G.who[n],p=all[n]||{},[hx,hy]=g.hip,br=(p.breath||0)*(g.breath||5),ch=p.chest||0,X=p.x||0,Y=p.y||0,m={n,g,p};
  const wl=g.low?y=>1-sm(y,g.low[0],g.low[1]):()=>1;
  // the trunk turns about the hip, full at the shoulders. g.up: [x,y] which way "up" is when he doesn't sit or stand
  const k=g.up?((x,y)=>{const d=(x-hx)*g.up[0]+(y-hy)*g.up[1];return sm(d,-20,g.top);}):((x,y)=>sm(y,hy+20,g.top)),bu=g.up||[0,-1];
  m.body=g.body?g.body(S,p,m):(x,y)=>{const w=k(x,y),q=rot([x,y],g.hip,ch*w);return[q[0]+X+(g.lift||bu)[0]*br*w,q[1]+Y+(g.lift||bu)[1]*br*w];};
  m.still=(x,y)=>[x,y];m.low=(x,y)=>{const w=wl(y);if(g.low&&y>g.low[0])return[x+X*w,y+Y*w];return m.body(x,y);};
  const v=cl(p.lookTo?p.lu||0:0),ev=v*v*(3-2*v),L0=p.look||Object.keys(g.heads)[0],second=!!p.lookTo&&ev>=.5,lk=second?p.lookTo:L0,H=m.H=g.heads[lk];let dx=0,dy=0,da=0;
  if(p.lookTo&&p.lookTo!==L0){const a=g.heads[L0],b=g.heads[p.lookTo],q=second?ev-1:ev,mv=(g.turn||{})[L0+'>'+p.lookTo]||((g.turn||{})[p.lookTo+'>'+L0]||[]).map(z=>-z);const D=mv.length?mv:[b.neck[0]-a.neck[0],b.neck[1]-a.neck[1],0];dx=q*D[0];dy=q*D[1];da=q*D[2];}
  const o=m.body(...H.neck),ha=(p.head||0)+da+(g.headWith??.35)*ch,K=H.k||g.headK||1,sh=H.at||[0,0];
  m.head=(x,y)=>{const q=rot([x,y],H.neck,ha);return[(q[0]-H.neck[0])*K+o[0]+dx+(p.hx||0)+sh[0],(q[1]-H.neck[1])*K+o[1]+dy+(p.hy||0)+sh[1]];};
  // the neck goes with the body below and with the head above: H.nk=[[x,y] where it is the body's,[x,y] where it is the head's]
  const [na,nb]=H.nk||[[H.neck[0],H.neck[1]+(H.neckTo??50)],H.neck],nl=len(na,nb),nd=[(nb[0]-na[0])/nl,(nb[1]-na[1])/nl];
  m.neck=(x,y)=>{const a=m.body(x,y),b=m.head(x,y),w=sm((x-na[0])*nd[0]+(y-na[1])*nd[1],0,nl)*(H.neckK||.7);return[mix(a[0],b[0],w),mix(a[1],b[1],w)];};
  m.neckOn=()=>{if(H.under)S.poly(H.under[0],m.neck,H.under[1]);if(H.neckPart)S.part(H.neckPart,m.neck);};
  m.headOn=()=>{S.part(H.part,H.warp?(x,y)=>m.head(...H.warp(x,y,p)):m.head);S.face(H,m.head,p.face||{},g.u||1);if(H.top)for(const t of H.top)S.part(t,m.head);};
  m.backOn=()=>{for(const t of[].concat(H.back||[])){const f=H.backTo;S.part(t,f?(x,y)=>{const a=m.head(x,y),b=m.body(x,y),w=sm((x-f[0][0])*(f[1][0]-f[0][0])+(y-f[0][1])*(f[1][1]-f[0][1]),0,len(f[0],f[1])**2);return[mix(a[0],b[0],w),mix(a[1],b[1],w)];}:m.head);}};
  m.joint=(k,A=g.arms[k])=>{const q=(p.arm||{})[k]||{},S0=m.body(...A.S);let r;
   if(A.grip){const gp=all[A.grip===true?'grip':A.grip]||{},GO=(G.grips||{})[A.grip]||G.grip,t=(gp.turn||0),W0=rot(A.W,GO.o,t),W=[W0[0]+(gp.x||0)+(q.x||0),W0[1]+(gp.y||0)+(q.y||0)],E=A.ik?ik(A,S0,W):soft(A,S0,W);r={S:S0,E,W,h:near0(t-(ang(E,W)-ang(A.E,A.W)))+(q.h||0)};}
   else if(A.plant){const w=A.on?A.on(A.W[0],A.W[1],m,S):A.W,W=[w[0]+(q.x||0),w[1]+(q.y||0)],E=A.ik?ik(A,S0,W):soft(A,S0,W);r={S:S0,E,W,h:-near0(ang(E,W)-ang(A.E,A.W))+(q.h||0)};}
   else{const b=A.with==='body'?ch*k2(g,A.S):0,dd=[S0[0]-A.S[0],S0[1]-A.S[1]],E=rot(A.E,A.S,(q.u||0)+b),W=rot(rot(A.W,A.S,(q.u||0)+b),E,q.f||0);r={S:S0,E:[E[0]+dd[0],E[1]+dd[1]],W:[W[0]+dd[0],W[1]+dd[1]],h:q.h||0};if(q.x||q.y){r.W=[r.W[0]+(q.x||0),r.W[1]+(q.y||0)];r.E=ik(A,r.S,r.W);}}
   return r;};
  m.calc=(k,A=g.arms[k])=>S.held[n+k]=limb(A,m.joint(k,A),A.bd?A.bd(m):m.body,A);
  m.arm=(k,parts,A=g.arms[k])=>{const fn=m.calc(k,A);for(const t of[].concat(parts||A.part))S.part(t,fn);return fn;};
  return m;}
 gripFn(all,name='grip'){const gp=all[name]||{},o=((this.g.grips||{})[name]||this.g.grip).o;return(x,y)=>{const q=rot([x,y],o,gp.turn||0);return[q[0]+(gp.x||0),q[1]+(gp.y||0)];};}
 draw(c,p,T,s){const S=this,W=Object.keys(S.g.who);if(W.length===1&&!p[W[0]])p={[W[0]]:p};/* somebody alone: p as for a single person */S.set(c,T,s);S.p=p;S.held={};const m={};for(const n in S.g.who)m[n]=S.man(n,p);S.m=m;S.g.order(S,m,p);return S;}
}
// a face in a drawing of any size and any slant. H.tilt: degrees that turn the drawn head upright (a head lying on its back has 42); eyes, lids, brows and mouth then work along the head, not along the page. gaze stays as on the page: x right, y down. u: size of this head against the single drawings
const core=require('../core');
Group.prototype.face=function(H,hd,f,u=1){const S=this,a=H.tilt||0,O=H.neck,up=a?q=>rot(q,O,a):q=>q,W=a?(x,y)=>hd(...rot([x,y],O,-a)):hd,lid=cl(H.lid0?H.lid0+(1-H.lid0)*cl(f.lid||0):f.lid||0),w=f.worry||0,b=f.brow||0;let g=f.gaze||H.gaze||[0,0];if(a){g=rot(g,[0,0],a);g=[cl(g[0],-1,1),cl(g[1],-1,1)];}
 if(H.before)H.before(S,hd,f);for(const [P,l,c]of H.lines||[])S.line(P.length>2?sp(P):P,hd,l,c);
 for(const k of['F','N']){const e=(H.eyes||{})[k];if(!e)continue;const E0=S.D.eyes[e.k],E=a?E0.map(up):E0;if(H.lidCol&&lid>.04)S.poly(E,W,H.lidCol);if(lid>=.93){/* shut: a quiet curve along the lower rim */const ys=E.map(q=>q[1]),y0=Math.min(...ys),y1=Math.max(...ys),xs=E.map(q=>q[0]),x0=Math.min(...xs),x1=Math.max(...xs),h=y1-y0,o=[];if(e.shut)o.push(...e.shut.map(up));else for(let i=0;i<=8;i++){const v=i/8*2-1;o.push([mix(x0,x1,.03+.94*i/8),y1-h*.30*v*v]);}S.line(e.shut?sp(o):o,W,e.lw||4);continue;}
  S.eye(E,W,lid,g,{hi:1,white:'#fffdf8',...e,pc:up(e.pc),rim:0,lw:.01});
  // the rim all round, the upper lid thicker, no little spikes at the corners
  const xs=E.map(q=>q[0]),x0=Math.min(...xs),x1=Math.max(...xs),L=[],B=[],n=18;for(let i=1;i<n;i++){const x=mix(x0,x1,i/n);let p=1e9,q=-1e9;for(let j=0;j<E.length;j++){const s=E[j],t=E[(j+1)%E.length];if((s[0]-x)*(t[0]-x)<=0&&s[0]!==t[0]){const y=mix(s[1],t[1],(x-s[0])/(t[0]-s[0]));p=Math.min(p,y);q=Math.max(q,y);}}if(q<p)continue;L.push([x,mix(p,q,lid)]);B.push([x,q]);}
  if(lid<.1&&e.ring!==0)S.line(E.concat([E[0]]),W,e.ring||e.rim||3);else if(e.ring!==0)S.line(B,W,e.rim||e.ring||3);S.line(lid<.1?L.slice(1,-1):L,W,e.lw||4);}
 for(const [n,o,d]of H.brows||[]){const o2=up(o);S.part(n,(x,y)=>{const q=rot(up([x,y]),o2,d*w*12);return W(q[0],q[1]-b*12*u);});}
 const m=H.mouth;if(m){const L=up(m.L),r=up(m.R),op=f.open||0,s=f.smile??0;if(op>.06)core.mouth(S,(x,y)=>W(x*u,y*u),[L[0]/u,L[1]/u],[r[0]/u,r[1]/u],{open:op,wide:f.wide,smile:s},{h:(m.h||18)/u,lw:m.lw||3,sag:(m.sag||5)/u,tick:0});else if(m.wave&&s<.15){/* lips pressed together in a wave */const o=[];for(let i=0;i<=24;i++){const v=i/24;o.push([mix(L[0],r[0],v),mix(L[1],r[1],v)+m.wave*(1-Math.max(0,s)/.15)*sin(v*15)*Math.sqrt(Math.max(0,4*v*(1-v)))+(m.bow||8)*s*4*v*(1-v)]);}S.line(o,W,m.lw||3);}else{const k=(m.bow||8)*s;S.line(sp([L,[mix(L[0],r[0],.3),mix(L[1],r[1],.3)+k],[mix(L[0],r[0],.66),mix(L[1],r[1],.66)+k],r]),W,m.lw||3);if(m.lip)S.line(sp([[mix(L[0],r[0],.25),mix(L[1],r[1],.25)+15*u+k*.8],[mix(L[0],r[0],.5),mix(L[1],r[1],.5)+17*u+k],[mix(L[0],r[0],.75),mix(L[1],r[1],.75)+15*u+k*.8]]),W,3*u,m.lip);}}
 if(H.after)H.after(S,hd,f);};
const k2=(g,q)=>sm(q[1],g.hip[1]+20,g.top);
// freckles: [[x,y,radius],...] for H.before
const dots=(L,c='#cb8050')=>(S,W)=>{for(const [x,y,r]of L){const o=[];for(let i=0;i<14;i++){const a=i/14*6.2832;o.push([x+r*Math.cos(a),y+r*Math.sin(a)]);}S.poly(o,W,c);}};
// somebody alone with several poses (twins): everything as in twinplus.js, only the face is the one above. g.u: size of the head against the single drawings, g.mu: units per metre
class Solo extends Plus{constructor(g){super(g);this.mu=g.mu;}faceDraw(H,W,f){Group.prototype.face.call(this,H,W,f,this.g.u||1);}}
module.exports={Solo,dots,Group,soft,ik,Plus,limb,sp,rot,sm,cl,mix,ang,len,cos,sin,R,...C};
