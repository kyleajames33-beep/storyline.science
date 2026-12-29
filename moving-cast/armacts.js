// semmacts.js for anybody: whole drawn arms, and the way from one to the next. the change of drawing happens while the arm moves, where the two hands come closest to each other.
//   const F=arm(B,'F',[[0,'hangF'],[9.7,'armF',.5],[10.8,'armF',.6,[4,-8,-6]]]);   p.armF=F(t)
// each entry: when it starts, which drawing (a name in the arms table), how long it takes, [shoulder, forearm, hand] away from how it was drawn. limits: docs/rigging-rules.md
const {cl,mix}=require('./core');const R=Math.PI/180,rt=(x,y,d)=>{const c=Math.cos(d*R),s=Math.sin(d*R);return[x*c-y*s,x*s+y*c];};
const seat=(B,k,v,u,f)=>{const g=B.cfg.arms[v],S=B.J['S'+k],e=rt(g.E[0]-S[0],g.E[1]-S[1],u),w=rt(g.W[0]-g.E[0],g.W[1]-g.E[1],f);return[S[0]+e[0]+w[0],S[1]+e[1]+w[1]];};
const MEM=new Map();
// where the hands of two drawings come closest, with neither bent further than allowed. from = the arm on its way out, to = the arm on its way in
function meet(B,k,a,b,o={}){const id=B.cfg.art+k+a+b+JSON.stringify(o);if(MEM.has(id))return MEM.get(id);const U=o.u||14,E=o.e||42;let m=1e9,r=null;const L=v=>{const q=[];for(let u=-U;u<=U;u+=3.5)for(let e=-E;e<=E;e+=4)q.push([u,u+e,seat(B,k,v,u,u+e)]);return q;},P=L(a),Q=L(b);
  for(const p of P)for(const q of Q){const d=Math.hypot(p[2][0]-q[2][0],p[2][1]-q[2][1]),c=d+Math.abs(p[0])*1.0+Math.abs(p[1]-p[0])*.45+Math.abs(q[0])*1.0+Math.abs(q[1]-q[0])*.45;if(c<m){m=c;r={a:[p[0],p[1],p[0]+(p[1]-p[0])*1.25],b:[q[0],q[1],q[0]+(q[1]-q[0])*1.0],gap:d};}}MEM.set(id,r);return r;}
const Z=[0,0,0],es=x=>x*x*(3-2*x);
const arm=(B,k,L,o={})=>t=>{let i=L.length-1;while(i>0&&t<L[i][0])i--;const [t0,v,d,off]=L[i],P=L[i-1],zb=off||Z,x=i?cl((t-t0)/(d||.55)):1;if(!i||x>=1)return{v,u:zb[0],f:zb[1],h:zb[2]};const za=P[3]||Z;
  if(P[1]===v){const q=es(x);return{v,u:mix(za[0],zb[0],q),f:mix(za[1],zb[1],q),h:mix(za[2],zb[2],q)};}
  const M=meet(B,k,P[1],v,o),c=.42;if(x<c){const q=(x/c)**1.8;return{v:P[1],u:mix(za[0],M.a[0],q),f:mix(za[1],M.a[1],q),h:mix(za[2],M.a[2],q)};}const q=(1-(x-c)/(1-c))**2.6;return{v,u:mix(zb[0],M.b[0],q),f:mix(zb[1],M.b[1],q),h:mix(zb[2],M.b[2],q)};};
module.exports={arm,meet,seat};
