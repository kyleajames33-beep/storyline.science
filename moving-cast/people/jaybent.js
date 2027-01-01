// Jayden bent forward, out of breath, hands on his knees, looks DOWN to the LEFT at somebody on the ground (Episode 4, scene 10). parts: build_jaybent.py (jay-bent.png)
// one pose: bent. both hands lie on the knees and go with them. p.chest -1..4 (plus = up a little), breath: he pants (breath 0..1, about 2 a second). p.x -20..20, p.y -10..14: the knees give, hands and feet stay
// soles y 1500 (right foot), 1462 (left foot). middle x 540
const {Plus}=require('../twinplus'),{standLegs,onKnee}=require('./r3legs');const LID='#c77c4e',LN='#8a4a2c';
const F={k:'F',part:'armF',S:[326,546],E:[370,720],W:[410,870],plant:true},N={k:'N',part:'armN',S:[612,456],E:[680,670],W:[690,872],plant:true};
const LEG={F:{part:'legF',S:[540,770],E:[420,965],W:[392,1260],knee:1,fd:[-.3,1],fz:[-50,10]},N:{part:'legN',S:[750,760],E:[716,965],W:[736,1290],knee:1,fd:[-.3,1],fz:[-50,10]}};
const front={part:'head',neck:[446,430],neckTo:110,neckPart:'neck',lidCol:LID,
 eyes:{N:{k:'N',pc:[331,368],pr:[14,18],pk:[14,15],lw:8,rim:4.2,hi:0,flick:[0,3,0,3]},F:{k:'F',pc:[234,384],pr:[11.4,16],pk:[10,13],lw:7.4,rim:4,hi:0,flick:[0,3,0,3]}},
 brows:[['browN',[312,292],1],['browF',[208,314],-1]],mouth:{L:[288,474],R:[360,470],h:50,lw:7,bow:18,sag:13,lip:LN},lines:[]};
class JayBent extends Plus{constructor(){super({art:'jaybent',mid:540,sole:1500,hip:[690,720],top:470,breath:12,lowTo:120,body:'torso',
 legs:standLegs(LEG,{shorts:'shorts',sy:[720,840],sx:[660,600]}),heads:{front},poses:{bent:{back:[F],front:[N],headLate:true}}});this.mu=1285;}
 armDraw(a,cur,p,bd,e,sw){super.armDraw(a,cur,onKnee(this,a,p),bd,e,sw);}}
const jayBent=()=>new JayBent();
module.exports={jayBent,JayBent};
