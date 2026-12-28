// Lizzie's arms for giving and taking the kettle (scenes 6 and 11): a sleeve and a real hand from shoulder to wherever the hand is, so nothing swaps
// reachArm(liz,'F'|'N',{n:hand shape,to:[x,y] in her own coordinates,k:size},onlyHand)   rest: where her hands hang
const {mix,cos,sin}=require('./core'),HA=require('./handacts'),SKN=['#fbcaa9','#d99981','#9a5f42','#fde0c8'],LSH={F:[796,722],N:[548,730]},REST={F:[905,1150],N:[500,1165]};
const reachArm=(B,w,q,only)=>{const s0=B.body(...LSH[w]),to=q.to,d=Math.hypot(to[0]-s0[0],to[1]-s0[1]),a=Math.atan2(to[1]-s0[1],to[0]-s0[0]),wr=[to[0]-50*cos(a),to[1]-50*sin(a)],m=[(s0[0]+wr[0])/2-(q.n==='relax'?14:0),(s0[1]+wr[1])/2+Math.max(q.n==='palmup'?84:16,200-d*.42)];
  const hd=e=>HA.hand(B,q.n,wr,q.n==='palmup'?mix(e,0,.7):e,q.k,SKN,{fat:2});if(only){hd(Math.atan2(wr[1]-m[1],wr[0]-m[0])*180/Math.PI);return;}
  const cap=(r,f)=>B.poly(Array.from({length:22},(_,i)=>[s0[0]+r*cos(i*Math.PI/11),s0[1]+r*sin(i*Math.PI/11)]),(x,y)=>[x,y],f);cap(56,'#17110f');HA.reach(B,[s0,m,wr],96,68,'#b8402c','#8b2f20',hd);cap(48,'#b8402c');};
// draw her with those arms. liz.far, liz.near: the two hands
const draw=(put,B)=>{const sk=B.arms;B.arms=function(k,f){if(!f)reachArm(B,k,k==='F'?B.far:B.near);};put();B.arms=sk;};
module.exports={reachArm,draw,REST};
