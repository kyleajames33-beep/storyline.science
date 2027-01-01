// a few steps for somebody who stands three-quarters to us (2 Jan 2027, Episode 4 batch 1: "almost everyone remains in their original position").
// pace(x0, [[foot, from, to, where],...]) in px of the picture -> at(t, m, mu, dir) = {x, y, foot}: x goes into {x} of put, foot and y into p (drawings with p.foot).
// feet stay where they land, the body travels between them, sinks when they are apart, the knee lifts the foot. leg: length of the leg in units. turn: 1 if the drawing faces right, -1 if it faces left
const {cl,mix}=require('./core');
function pace(x0,steps){const ft=(k,t)=>{let x=x0,l=0,u=-1;for(const [f,a,b,w]of steps){if(f!==k)continue;if(t>=b)x=w;else if(t>a){u=(t-a)/(b-a);const e=u*u*(3-2*u);l=Math.sin(Math.PI*Math.pow(u,.85));x=mix(x,w,e);break;}else break;}return{x,l,u};};
 const mid=t=>.5*(ft('N',t).x+ft('F',t).x),root=t=>{let n=0,w=0;for(let i=-4;i<=4;i++){const g=Math.exp(-i*i/7);n+=g*mid(t+i*.035);w+=g;}return n/w;};
 return(t,m,mu,dir=1,leg=570,turn=1)=>{const s=m/mu,N=ft('N',t),F=ft('F',t),x=root(t),foot={};for(const [k,q]of[['N',N],['F',F]]){const d=(q.x-x)/s*dir;if(Math.abs(d)<.5&&!q.l)continue;foot[k]=[d,-.055*mu*q.l,q.u<0?0:turn*(q.u<.45?16*Math.sin(q.u/.45*Math.PI):-9*Math.sin((q.u-.45)/.55*Math.PI))];}
  const h=Math.max(Math.abs(N.x-x),Math.abs(F.x-x))/s;return{x,foot,y:Math.max(0,leg-Math.sqrt(Math.max(1,leg*leg-h*h*.8))),go:cl(Math.abs(root(t+.05)-root(t-.05))/.1/m/.5)};};}
module.exports={pace};
