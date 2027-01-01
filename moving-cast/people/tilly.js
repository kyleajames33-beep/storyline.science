// Tilly, twelve (Episode 4), standing, facing right. parts: build_tilly.py (tilly.png, tilly-hand.png, tilly-bag.png)
// poses: stand | hand (far hand held out, palm up) | bag (bag on her near shoulder, near hand on the strap) | baghand (bag, and the far hand held out). look: front (one head, gaze and up to 12 degrees of head do the rest)
// soles y 1510 (near), 1477 (far), middle x 475. mu 1090 units per metre. hips, knees, feet: see standing.js; stride(u) is one step. p.plait: her plaits swing (degrees, -10..10), they hang down by themselves when the head turns
const {Standing,stride,addArm,sp,rot,sm,cl,ang,mix}=require('./standing');const LID='#e2a671',LN='#a86f44';
const N={k:'N',part:'armN',S:[345,470],E:[322,680],W:[334,848]},F={k:'F',first:true,part:'armF',S:[596,455],E:[612,640],W:[650,832]},H={k:'F',part:'handF',S:[598,455],E:[632,620],W:[792,660]},B={k:'N',part:'armB',S:[345,470],E:[290,628],W:[410,585]};
const PL={plait:true,with:true};
const front={part:'head',neck:[462,330],neckTo:70,neckPart:'neck',under:[[[438,285],[508,300],[508,372],[470,372],[438,340]],'#c58d5d'],lidCol:LID,
 eyes:{N:{k:'N',pc:[493,204],pr:[6.8,12.6],pk:[12,8],iris:'#4b3324',lw:6,rim:1.6,hi:1,flick:[1,1,-1,1]},F:{k:'F',pc:[573,199],pr:[5,11.6],pk:[5,7],iris:'#4b3324',lw:5.6,rim:1.6,hi:1,flick:[1,1,-1,1]}},
 mouth:{L:[513,272],R:[568,272],h:38,lw:5.2,bow:12.5,sag:10,lip:'#c58d5d'},brows:[['browN',[488,152],-1],['browF',[577,148],1]]};
class Tilly extends Standing{constructor(){super({art:'tilly',mid:475,sole:1510,hip:[480,800],top:440,breath:5,lowTo:120,body:'torso',pants:['brF','brN'],hem:[800,930],
 LEG:{N:{S:[415,820],E:[397,1100],W:[368,1345]},F:{S:[553,815],E:[541,1095],W:[522,1325]}},
 behind(S,p,bd){const P=S.arms(S.cur);if(P.bag)S.part('bagB',S.bag=(x,y)=>{const b=bd(x,y);return rot(b,[300,500],(p.bag||0));});},
 heads:{front},poses:{stand:{headLate:true,back:[F],front:[N,PL]},hand:{sw:.45,way:{F:-1},headLate:true,back:[H],front:[N,PL]},bag:{bag:1,headLate:true,back:[F],front:[{fixed:'strap',with:true},PL,B]},baghand:{bag:1,sw:.45,way:{F:-1},headLate:true,back:[H],front:[{fixed:'strap',with:true},PL,B]}}});this.mu=1090;}
 armDraw(a,cur,p,bd,e,sw,now){if(!a.plait)return super.armDraw(a,cur,p,bd,e,sw,now);const S=this,hd=S.head,A=ang(hd(0,0),hd(100,0)),one=(n,pv,k)=>{const o=hd(...pv);S.part(n,(x,y)=>{const w=sm(y,pv[1]+10,pv[1]+150),q=rot([x,y],pv,A*(1-w)+(p.plait||0)*k*w);return[q[0]+o[0]-pv[0],q[1]+o[1]-pv[1]];});};one('plaitF',[530,325],.8);one('plaitN',[380,285],1);}}
const tilly=()=>new Tilly();
module.exports={tilly,Tilly,stride,addArm};
