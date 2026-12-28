const fs=require('fs');const R=require('./rig3');const {des,REST,HP}=require('./des3');
const W=560,H=560,T=[[0,0,{}],[35,0,{lid:.3}],[50,0,{gaze:[.6,.2],open:11,jaw:9}],[60,22,{lid:.45,gaze:[.3,.9]}],[-40,-6,{lid:.05,brow:.8,open:5,jaw:4,gaze:[-.5,-.2]}],[25,8,{lid:1}],[50,30,{lid:.5,gaze:[0,1]}],[80,0,{open:14,jaw:14}]];
const cv=R.createCanvas(W*4,H*2),c=cv.getContext('2d');c.fillStyle='#ded8cc';c.fillRect(0,0,W*4,H*2);
T.forEach(([y,pt,f],i)=>{c.save();c.beginPath();c.rect(W*(i%4),H*Math.floor(i/4),W,H);c.clip();const cam=new R.Cam({cx:W*(i%4+.5),cy:H*(Math.floor(i/4)+.55),s:1.75,x:10*Math.sign(y),y:-700});const pen=new R.Pen(c,cam);const by=y*.6;
 const F=R.frame([0,0,0],by),q=(a,Y,b)=>F.at([a,Y,b]);const p=JSON.parse(JSON.stringify(REST));Object.assign(p,{yaw:by,feet:{L:{p:q(34,0,0),yaw:by+16,pitch:0},R:{p:q(-34,0,0),yaw:by-16,pitch:0}},hands:{L:{w:q(92,-374,16),d:F.dir([.05,1,.12]),n:F.dir([-1,0,-.2]),pose:HP.rest},R:{w:q(-92,-374,16),d:F.dir([-.05,1,.12]),n:F.dir([1,0,-.2]),pose:HP.rest}}});p.head={yaw:y,pitch:pt,roll:0};p.face={...REST.face,...f};des(pen,p);c.restore();});
fs.writeFileSync('/tmp/main/des/heads.png',cv.toBuffer('image/png'));
// hands
const c2=R.createCanvas(1800,560),d=c2.getContext('2d');d.fillStyle='#ded8cc';d.fillRect(0,0,1800,560);const {hand,inkHand,fillHand}=require('./hand3');
let i=0;for(const [k,n] of [['rest',[1,0,.2]],['open',[0,0,1]],['open',[0,0,-1]],['flat',[.6,0,.8]],['cup',[0,-.7,.7]],['grip',[-1,0,.2]],['pinch',[.5,.3,-.8]],['tap',[-.6,.6,.5]]]){for(const sd of['R','L']){const cam=new R.Cam({cx:110+i*225,cy:sd==='R'?200:480,s:1.9,x:0,y:0,d:5000});const pen=new R.Pen(d,cam);const h=hand(pen,[0,0,0],k==='cup'?[1,0,.3]:[0,-1,0],n,sd,HP[k]);inkHand(pen,h);fillHand(pen,h);}i++;}
fs.writeFileSync('/tmp/main/des/hands.png',c2.toBuffer('image/png'));
