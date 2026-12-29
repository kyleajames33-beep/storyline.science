// Lizzie giving and taking (scenes 6 and 11): her own drawn arms, turned towards the thing as far as a drawn arm may go (people/tubearm.js). With the kettle in her hands use p.hold='kettle' (the drawing), not this
// reachArm(liz,'F'|'N',{to:[x,y] in her own coordinates},onlyHand)   rest: where her hands hang
const {real}=require('./people/tubearm'),REST={F:[903,1100],N:[464,1120]};
const reachArm=(B,w,q,only)=>real(B,w,q.to,only);
// draw her with those arms. liz.far, liz.near: the two hands
const draw=(put,B)=>{const sk=B.arms;B.arms=function(k,f){if(!f)reachArm(B,k,k==='F'?B.far:B.near);};put();B.arms=sk;};
module.exports={reachArm,draw,REST};
