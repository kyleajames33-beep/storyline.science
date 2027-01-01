// James Phipps at thirty (Episode 4), standing, facing right. parts: build_james30.py (james30.png; the held-out arm from james30-arm.png)
// poses: hang (both arms hang, sleeves rolled to the elbow) | arm (near arm held out, palm up, sleeve rolled right up, the row of scars; p.arm.N.u 0..62 lowers it, so he can raise it into the picture). hang>arm only on a cut (the sleeve). look: front (one head; for looking down at his arm: head 11, gaze [.5,1], lid .25)
// soles y 1524 (near), 1508 (far), middle x 480. mu 874 units per metre (1.72 m). hips, knees, feet: standing.js, stride(u) one step (d 190). p.scars: 0..1 how strongly the scars show (1)
const {Standing,stride,addArm,sp,rot,sm,cl,mix}=require('./standing');const LID='#ee9f6b',LN='#b9744a';
const N={k:'N',part:'armN',S:[325,440],E:[300,650],W:[295,845]},F={k:'F',first:true,part:'armF',S:[606,450],E:[640,650],W:[668,845]},O={k:'N',part:'armO',scars:true,S:[358,455],E:[560,522],W:[820,478]};
// his face, the same in his other drawings: M = [[a,b,c],[d,e,f]] lays it on another page (see james.js)
const FACE={neck:[470,320],eyes:{N:{k:'N',pc:[495,199],pr:[4.8,9.4],pk:[11,6],iris:'#43291d',lw:6.4,rim:1.8,hi:0,flick:[1,1,0,1]},F:{k:'F',pc:[557.5,194],pr:[3.8,8.6],pk:[3.5,5],iris:'#43291d',lw:5.4,rim:0,hi:0,flick:[2,0,0,1]}},mouth:{L:[496,266],R:[554,275],h:40,lw:5,bow:11,sag:9},brows:[['browN',[492,150],-1],['browF',[560,148],1]]};
const scarRow=(S,P,fn,k=1,r=6.2)=>{if(k<=0)return;for(const [x,y]of P){const el=q=>{const o=[];for(let i=0;i<16;i++){const a=i/16*2*Math.PI;o.push([x+q*Math.cos(a),y+q*Math.sin(a)]);}return o;};S.poly(el(r),fn,'#d98a5e');S.poly(el(r-1.9),fn,'#fbdcc2');}};
class James30 extends Standing{constructor(){super({art:'james30',mid:480,sole:1524,hip:[480,760],top:400,breath:5,lowTo:60,body:'torso',kneeW:75,
 LEG:{N:{S:[415,800],E:[384,1090],W:[355,1365]},F:{S:[560,800],E:[551,1080],W:[541,1345]}},
 heads:{front:{part:'head',neckPart:'neck',neckTo:80,under:[[[432,262],[520,320],[514,400],[470,360],[430,320]],'#e48c58'],lidCol:LID,...FACE}},
 poses:{hang:{headLate:true,back:[F],front:[N]},arm:{headLate:true,back:[F],front:[O]}}});this.mu=874;}
 armDraw(a,cur,p,bd,e,sw,now){super.armDraw(a,cur,p,bd,e,sw,now);if(a.scars)scarRow(this,this.D.scars,this.held.N,p.scars??1);}}
const james30=()=>new James30();
module.exports={james30,James30,FACE,scarRow,LID,stride,addArm};
