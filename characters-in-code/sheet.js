const fs=require('fs');const R=require('./rig3');const {des,REST,HP}=require('./des3');
const N=7,W=430,H=1000,cv=R.createCanvas(W*N,H),c=cv.getContext('2d');c.fillStyle='#ded8cc';c.fillRect(0,0,W*N,H);
const Y=(process.argv[2]||'0,30,50,75,90,-45,150').split(',').map(Number);
Y.forEach((y,i)=>{const cam=new R.Cam({cx:W*(i+.5),cy:540,s:.98,x:0,y:-430});const pen=new R.Pen(c,cam);
 const F=R.frame([0,0,0],y),pt=(a,Y,b)=>F.at([a,Y,b]);
 const p=JSON.parse(JSON.stringify(REST));Object.assign(p,{yaw:y,feet:{L:{p:pt(34,0,0),yaw:y+16,pitch:0},R:{p:pt(-34,0,0),yaw:y-16,pitch:0}},hands:{L:{w:pt(92,-374,16),d:F.dir([.05,1,.12]),n:F.dir([-1,0,-.2]),pose:HP.rest},R:{w:pt(-92,-374,16),d:F.dir([-.05,1,.12]),n:F.dir([1,0,-.2]),pose:HP.rest}}});p.head={yaw:y*1.1,pitch:0,roll:0};
 des(pen,p);});
fs.writeFileSync('/tmp/main/des/sheet.png',cv.toBuffer('image/png'));
