// Mate starts and stops writing without a jump: wr(t,a,b,n0) gives {lines, ik} for pose 'point' of people/matestand.js. a..b = when she writes, n0 = lines already there. outside a..b the pencil rests, the lines stay
const {write}=require('./people/matestand'),{sm,cl}=require('./cast');
const wr=(t,a,b,n0=5,v=.5)=>{const u=cl(t,a,b)-a,q=write(u,n0,v),k=sm(t,a,a+.28)*(1-sm(t,b-.28,b)),N=q.ik.N;return{lines:Math.min(8,n0+u*v),ik:{N:{x:N.x*k,y:N.y*k,a:N.a*k}}};};
module.exports={wr};
