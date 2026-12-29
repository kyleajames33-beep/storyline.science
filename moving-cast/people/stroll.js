// gait.js for the street: every footfall is a time and a place on the ground, the ground may rise or fall a little on the way (from the wall to the kerb, up or down a step).
//   const W=stroll(L,'cop',{x0:2300,y0:1592,start:[2950,1545],steps:[['F',16.88,2880,1570],...],air:.26,dir:-1,s:.37});   const at=W.dress(p,t,{N:false});   PE(c,'cop',p,at)
// steps: [which foot, when it lands, x of the person standing on it, y of the ground there]. o in dress as in gait.js (N/F:false leaves that arm alone, k: how much the arms swing)
const {walk}=require('../gait'),{cl,mix}=require('../core');
module.exports=(L,n,q)=>{const B=L.get(n),s=q.s||L.CAST[n].s,d=q.dir||1,x0=q.x0??q.steps[q.steps.length-1][2],u=x=>(x-x0)*d/s,W=walk(B,u(q.start[0]),q.steps.map(([k,t,x])=>[k,t,u(x)]),q.air||.36,!!q.back),ny=L.CAST[n].ny;
  const G={F:[[-9,q.start[1]]],N:[[-9,(q.startN||q.start)[1]]]};for(const [k,t,,y]of q.steps)G[k].push([t,y??G[k][G[k].length-1][1]]);
  const gy=(k,t)=>{const g=G[k],A=(q.air||.36);let i=0;while(i+1<g.length&&t>=g[i+1][0]-A)i++;if(!i)return g[0][1];const v=cl((t-g[i][0]+A)/A);return mix(g[i-1][1],g[i][1],v*v*(3-2*v));};
  // the ground under him is the lower of his two feet, taken smoothly, so a leg never has to be longer than it is
  const yAt=t=>{let a=0,w=0;for(let i=-4;i<=4;i++){const g=5-Math.abs(i),T=t+i*.03;a+=g*Math.max(gy('F',T),gy('N',T));w+=g;}return a/w;};
  const P=Object.assign(t=>W(t),{W,yAt,x:t=>x0+W.root(t)*s*d,t0:q.steps[0][1]-(q.air||.36),t1:q.steps[q.steps.length-1][1],
    dress(p,t,o){W.dress(p,t,o);const y=yAt(t);for(const k of['F','N']){p.legs[k]={...p.legs[k],y:p.legs[k].y+(gy(k,t)-y)/s+(k==='N'&&ny!==undefined&&B.J.ny!==undefined?ny-B.J.ny:0)};if(!p.legs[k].air)delete p.legs[k].air;}return{x:x0,y,dir:d,s};}});return P;};
