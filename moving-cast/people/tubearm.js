// a whole arm drawn as one smooth sleeve with a real hand from the hand library, for a reach no drawn arm fits. const arm=require('./people/tubearm')
// arm(B,{s:shoulder,to:where the palm goes,el:elbow control point (optional),n:hand,k:size,ang:turn of the hand,flip,W:[wide at shoulder,at cuff],col:[cloth,shade],skin:[4 colours],hold:how far the wrist is from the palm},only) all in the person's own coordinates. only: just the hand
const {rot,cos,sin,R}=require('../core'),HA=require('../handacts');
const LIZ={W:[96,68],col:['#b8402c','#8b2f20'],skin:['#fbcaa9','#d99981','#9a5f42','#fde0c8'],k:.5},COP={W:[112,86],col:['#323b54','#252c41'],skin:['#f4c9ab','#d69a80','#80503c','#fde0c8'],k:.4};
module.exports=(B,q,only)=>{const {s,to,n='relax',k,flip,W,col,skin,hold=50,ang}=q,d=Math.hypot(to[0]-s[0],to[1]-s[1]);let el=q.el;const m0=el||[(s[0]+to[0])/2,(s[1]+to[1])/2+Math.max(16,200-d*.42)];
  const a=ang===undefined?Math.atan2(to[1]-m0[1],to[0]-m0[0])/R:ang,wr=[to[0]-hold*cos(a*R),to[1]-hold*sin(a*R)],hd=()=>HA.hand(B,n,wr,a,k,skin,{fat:2,flip});if(only){const u=[cos(a*R),sin(a*R)],z=[wr[0]+u[0]*4,wr[1]+u[1]*4],Z=(x,y)=>[z[0]+u[0]*x-u[1]*y,z[1]+u[1]*x+u[0]*y];B.within([Z(0,-400),Z(600,-400),Z(600,400),Z(0,400)],(x,y)=>[x,y],hd);return wr;}      // only the hand, from the cuff on
  const cap=(r,f)=>B.poly(Array.from({length:22},(_,i)=>[s[0]+r*cos(i*Math.PI/11),s[1]+r*sin(i*Math.PI/11)]),(x,y)=>[x,y],f);cap(W[0]/2+8,'#17110f');HA.reach(B,[s,m0,wr],W[0],W[1],col[0],col[1],hd);cap(W[0]/2,col[0]);return wr;};
module.exports.LIZ=LIZ;module.exports.COP=COP;
