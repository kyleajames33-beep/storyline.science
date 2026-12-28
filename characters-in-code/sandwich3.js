// a sandwich with real sides, so it can be turned over, held and bitten
const R=require('./rig3');const {add,mul,curve}=R;const Y=require('./yard3');
const K={bread:'#e9c98f',breadS:'#c99f62',crust:'#a8703a',ham:'#e08d86',let_:'#86a84a',ch:'#f0b93e'};
// outline seen from above: u to the fingers, v to the mouth; bites eat into the +v edge
function outline(b){const h=39,P=[];const c=(x,y,a0,a1,r)=>{for(let i=0;i<=5;i++){const a=(a0+(a1-a0)*i/5)*R.D;P.push([x+r*Math.cos(a),y+r*Math.sin(a)]);}};
  c(h-9,-h+9,-90,0,9);
  if(b<=0)c(h-9,h-9,0,90,9);else{P.push([h,h-30*b]);for(const [cx,r]of[[22,17],[0,18],[-22,17]])for(let i=0;i<=7;i++){const a=(18+144*i/7)*R.D;P.push([cx+r*Math.cos(a),h+2-r*Math.sin(a)*b*1.15]);}P.push([-h,h-22*b]);}
  if(b<=0)c(-h+9,h-9,90,180,9);c(-h+9,-h+9,180,270,9);return P;}
function sandwich(pen,o,d,s,n,bite){const O=outline(bite),N=O.length,at=(u,v,q)=>add(o,add(mul(d,u),add(mul(s,v),mul(n,q))));
  // layers, top (q=-16) to bottom (q=16)
  const LY=[[-17,-5,0,K.bread,K.crust],[-5,-1,3,K.let_,K.let_],[-1,2,1,K.ch,K.ch],[2,5,2,K.ham,K.ham],[5,17,0,K.bread,K.crust]];
  const wall=(q0,q1,g)=>{const W=[];for(let i=0;i<N;i++){const a=O[i],b=O[(i+1)%N],e=(p)=>{const l=Math.hypot(...p)||1;return[p[0]+p[0]/l*g,p[1]+p[1]/l*g];};const A=e(a),B=e(b),w=q=>g>2?1.8*Math.sin(q*1.9):0;const P=pen.P([at(A[0],A[1],q0),at(B[0],B[1],q0),at(B[0],B[1],q1+w(i+1)),at(A[0],A[1],q1+w(i))]);const m=(a[1]+b[1])/2,inner=bite>0&&m>8&&Math.abs((a[0]+b[0])/2)<38;let ar=0;for(let k=0;k<4;k++){const u=P[k],v=P[(k+1)%4];ar+=u[0]*v[1]-v[0]*u[1];}W.push({H:P,face:ar>0,inner,z:(at(A[0],A[1],0)[2]+at(B[0],B[1],0)[2])/2});}return W;};
  const cap=q=>pen.P(O.map(([u,v])=>at(u,v,q)));
  const all=[];const rows=LY.map(([a,b,g,c,cr])=>({w:wall(a,b,g),c,cr}));for(const r of rows)for(const w of r.w)all.push(R.hull(w.H));const T=cap(-17),B=cap(17);
  pen.ink([...all,R.hull(T)].slice(0,all.length));pen.ink([T]);pen.ink([B]);
  const up=n[2]<0;                                          // which slice we can see the face of: top face if its outside points at us
  const c=pen.c,vis=(-n[2]>0);const V=pen.cam;const eye=[V.x,V.y,V.z+V.d],toEye=R.sub(eye,o),topSeen=R.dot(toEye,n)<0;
  if(!topSeen){pen.fill([T],K.breadS);}else pen.fill([B],K.breadS);
  const facing=w=>{const m=w;return m;};
  for(const r of (topSeen?rows.slice().reverse():rows)){const W=r.w.slice().sort((a,b)=>a.z-b.z);for(const w of W){const H=[R.hull(w.H)];const col=w.inner?(r.cr===K.crust?K.bread:r.c):r.cr;c.fillStyle=col;pen.path(H);c.fill();c.strokeStyle=col;c.lineWidth=1.2;c.stroke();}}
  const F=topSeen?T:B;pen.ink([F],.45);pen.fill([F],K.crust);const q=topSeen?-17.2:17.2;const I=pen.P(O.map(([u,v])=>{const l=Math.hypot(u,v)||1,g=bite>0&&v>6?0:4.5;return at(u-u/l*g,v-v/l*g,q);}));pen.fill([I],K.bread);}
module.exports={sandwich};
