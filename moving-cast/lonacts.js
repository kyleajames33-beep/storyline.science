// one drawn arm to the next, for anybody (after semmacts.js: Kyle, 29 Dec: whole drawn arms, never bent into a pose nobody drew).
//   const A=arm(snow,'F',[[0],[7.9,'palm',.5,[0,-6,-4]],[9.2,,.6]]);   p.armF=A(t)
// each entry: [when it starts, which drawing (nothing = hanging), how long it takes, [u,f,h] = how far off the drawing it is held]. The change from one drawing to the other
// happens where the two hands come closest, while the arm is moving fast. b: breath in degrees
const {cl,mix}=require('./core');const RT=(v,d)=>{const c=Math.cos(d*Math.PI/180),s=Math.sin(d*Math.PI/180);return[v[0]*c-v[1]*s,v[0]*s+v[1]*c];};
const at=(S,g,u,f)=>{const e=RT([g.E[0]-S[0],g.E[1]-S[1]],u),w=RT([g.W[0]-g.E[0],g.W[1]-g.E[1]],f);return[S[0]+e[0]+w[0],S[1]+e[1]+w[1]];},CA=new Map();
// the place where drawing A (turned a little) and drawing B (turned a little) have the hand nearly in the same spot
function meet(B,side,a,b){const S=B.J['S'+side],P=B.cfg.arms[a||'arm'+side],Q=B.cfg.arms[b||'arm'+side],id=[B.cfg.art,side,a,b].join();if(CA.has(id))return CA.get(id);let m=1e9,r=null;const A=[],Z=[];
  for(let u=-20;u<=20;u+=4)for(let f=-46;f<=46;f+=2)if(Math.abs(f-u)<=46){const c=Math.abs(u)*1.3+Math.abs(f)*.55;A.push([u,f,at(S,P,u,f),c]);Z.push([u,f,at(S,Q,u,f),c]);}
  for(const p of A)for(const q of Z){const g=Math.hypot(p[2][0]-q[2][0],p[2][1]-q[2][1]),d=g+p[3]+q[3];if(d<m){m=d;r={a:[p[0],p[1]],b:[q[0],q[1]],gap:g};}}CA.set(id,r);return r;}
const ease=k=>k*k*(3-2*k),out=q=>1-(1-q)**2.6;
function arm(B,side,L,o={}){const D=B.cfg.arms;return(t,b=0)=>{let i=L.length-1;while(i>0&&t<L[i][0])i--;const Z=L[i],Y=L[i-1]||[0],k=i?cl((t-Z[0])/(Z[2]||.5)):1,z=Z[3]||[0,0,0],y=Y[3]||[0,0,0],vz=Z[1],vy=Y[1];let v=vz,q;
    if(k>=1)q=z;else if(vz===vy)q=z.map((w,j)=>mix(y[j],w,ease(k)));
    else{const c=.42,m=meet(B,side,vy,vz),a=[m.a[0],m.a[1],m.a[1]*1.1],e=[m.b[0],m.b[1],m.b[1]*.8];if(k<c){v=vy;const r=(k/c)**1.8;q=y.map((w,j)=>mix(w,a[j],r));}else{const r=out((k-c)/(1-c));q=z.map((w,j)=>mix(e[j],w,r));}}
    const s=side==='N'?1:-1,h=v?1:.6;return{...(v?{v}:{}),u:q[0]+s*b*.25,f:q[1]+s*b*h,h:(q[2]??q[1])+s*b*h};};}
// somebody walks up and stops: o.from = how far behind his place he starts (his own units, + = the way he faces), o.t1 = when his last foot is down, o.step, o.dt, o.f / o.n = where the feet stand at the end.
// returns W with W.dress(p,t) (gait.js), and tells the drawing which step is the first and the last one (the front-on shoe)
function stride(B,o){const D=o.from,n=Math.max(1,Math.ceil(Math.abs(D)/(o.step||340))),dt=o.dt||.40,a=o.first||'F',b=a==='F'?'N':'F',off={F:o.f||0,N:o.n||0},to=o.to||0,L=[];for(let i=1;i<=n;i++)L.push([i%2?a:b,o.t1-(n+1-i)*dt,i===n?to+off[i%2?a:b]:to-D*(1-i/n)]);L.push([(n+1)%2?a:b,o.t1,to+off[(n+1)%2?a:b]]);
  const air=o.air||Math.min(.40,dt*.9),W=require('./gait').walk(B,to-D,L,air,!!o.back),dr=W.dress;W.steps=L;W.t0=L[0][1]-air;W.t1=o.t1;
  W.dress=(p,t,q)=>{dr(p,t,q);for(const k of['F','N']){const S=L.filter(z=>z[0]===k),i=S.findIndex(z=>t<z[1]);if(!S.length)continue;const j=i<0?S.length-1:i,l=p.legs[k];l.last=j===S.length-1;l.first=j===0;l.u=cl((t-S[j][1]+air)/air);if(i<0&&t>S[j][1]+.05)delete l.air;else if(i===0&&t<S[0][1]-air)delete l.air;}return p;};return W;}
// how far a drawn arm must turn so that the wrist is at w (his own coordinates) when he stands as in p: [u,f,h], to use in the lists above
// one change by hand: k 0 = drawing a (held y off), 1 = drawing b (held z off)
function one(B,side,a,b,k,y=[0,0,0],z=[0,0,0]){const T=arm(B,side,[[0,a,0,y],[1,b,1,z]]);return T(1+cl(k));}
const wr=x=>{while(x>180)x-=360;while(x<-180)x+=360;return x;};
function aim(B,p,k,v,w,h){const s=B.J['S'+k],q=B.cfg.arms[v],L=p.legs||{N:{x:B.J.hipN[0],y:B.J.hipN[1]+400,a:0},F:{x:B.J.hipF[0],y:B.J.hipF[1]+400,a:0}},bend=(q.W[0]-s[0])*(q.E[1]-s[1])-(q.W[1]-s[1])*(q.E[0]-s[0])>0?1:-1;B.pose({...p,legs:L,['arm'+k]:{v,w,h,bend}});const a=B.arm[k];return[wr(a.u),wr(a.f),h];}
// the same walk, coming towards us: from {x0,y0,s0} to {x1,y1,s1} on the page, D = how long the way is in his own units. returns W(p,t,o): dresses p and gives where to put him; W.u(t) how far he is, 0..1
function approach(B,o){const W=stride(B,{from:o.D,t1:o.t1,step:o.step,dt:o.dt,air:o.air,first:o.first,f:o.f,n:o.n}),D=o.D,P=u=>{const k=1+u/D;return[mix(o.x0,o.x1,k),mix(o.y0,o.y1,k),mix(o.s0,o.s1,Math.min(1,k))];},LG=B.J.legs,L=k=>{const q=LG[k];return Math.hypot(q.knee[0]-q.hip[0],q.knee[1]-q.hip[1])+Math.hypot(q.ank[0]-q.knee[0],q.ank[1]-q.knee[1]);},R={F:L('F')*.9985,N:L('N')*.9985};
  const legs=t=>{const g=W(t),r=P(g.x),out={x:g.x,y:g.y,at:r,legs:{}};for(const k of['F','N']){const l=g.legs[k],f=P(l.x-LG[k].ank[0]);out.legs[k]={...l,x:LG[k].ank[0]+(f[0]-r[0])/r[2]*(o.dir||1),y:l.y+(f[1]-r[1])/r[2]};}return out;};
  const need=t=>{const g=legs(t);let m=0;for(const k of['F','N']){const l=g.legs[k],q=LG[k].hip;if(l.air||(l.nx&&l.y<LG[k].ank[1]-8))continue;const d=Math.min(Math.abs(l.x-q[0]),R[k]*.7);m=Math.max(m,l.y-Math.sqrt(R[k]**2-d*d)-q[1]);}return m;};
  const f=(p,t,q)=>{W.dress(p,t,q);const g=legs(t);let n=0,w=0;for(let i=-4;i<=4;i++){const e=Math.exp(-i*i/5);n+=e*need(t+i/90);w+=e;}for(const k of['F','N'])p.legs[k]={...p.legs[k],x:g.legs[k].x,y:g.legs[k].y};p.x-=g.x;p.y+=Math.max(0,n/w)-g.y*.75;if(p.y<0)p.y=0;return{x:g.at[0],y:g.at[1],s:g.at[2],dir:o.dir||1};};f.u=t=>1+W.root(t)/D;f.t1=o.t1;return f;}
module.exports={arm,meet,stride,aim,one,approach};
