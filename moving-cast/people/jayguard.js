// Jayden in front of somebody, legs apart, both arms spread wide, palms to us (Episode 4, scene 6). parts: build_jayguard.py (jay-guard.png). looks to the RIGHT
// one pose: wide. arms: p.arm.N / .F {u,f}: N is the arm on the left of the picture. u up to 32 degrees up or down, f up to 35 either way (on the left plus is up, on the right minus is up). p.lower 0..1 lowers both arms by 32 degrees at once
// stands: p.x, p.y move the hips (x up to 45, y 0..25 down), the feet stay, knees give; p.foot as in jayrest. soles y 1230 (left), 1222 (right). middle x 640
const {Plus}=require('../twinplus'),{standLegs}=require('./r3legs');const LID='#c77c4e',LN='#8a4a2c';
const N={k:'N',part:'armN',S:[520,404],E:[352,390],W:[214,384]},F={k:'F',part:'armF',S:[720,404],E:[888,390],W:[1040,386]};
const LEG={N:{part:'legN',S:[560,720],E:[446,905],W:[392,1092],fd:[-.3,1],fz:[-45,5]},F:{part:'legF',S:[716,720],E:[782,905],W:[832,1092],fd:[.3,1],fz:[-45,5]}};
const front={part:'head',neck:[604,318],neckTo:70,neckPart:'neck',under:[[[574,280],[620,290],[652,310],[656,345],[636,384],[590,350]],'#ac603e'],lidCol:LID,
 eyes:{N:{k:'N',pc:[636,203],pr:[9.6,13],pk:[13,8],lw:5.4,rim:3.2,hi:0,flick:[0,2,0,2]},F:{k:'F',pc:[703,203],pr:[6.6,12],pk:[7,6],lw:4.8,rim:3,hi:0,flick:[0,2,0,2]}},
 brows:[['browN',[636,178],-1],['browF',[706,176],1]],mouth:{L:[661,276],R:[698,275],h:32,lw:4.8,bow:12,sag:8,lip:LN},lines:[]};
class JayGuard extends Plus{constructor(){super({art:'jayguard',mid:640,sole:1230,hip:[640,715],top:400,breath:6,lowTo:110,body:'torso',
 legs:standLegs(LEG,{shorts:'shorts',sy:[700,790],sx:[610,660]}),heads:{front},poses:{wide:{back:[],front:[N,F],headLate:true}}});this.mu=823;}
 draw(c,p,T,s){const l=(p.lower||0)*32,a=p.arm||{},n=a.N||{},f=a.F||{};return super.draw(c,l?{...p,arm:{N:{...n,u:(n.u||0)-l,f:(n.f||0)-l*.3},F:{...f,u:(f.u||0)+l,f:(f.f||0)+l*.3}}}:p,T,s);}}
const jayGuard=()=>new JayGuard();
module.exports={jayGuard,JayGuard};
