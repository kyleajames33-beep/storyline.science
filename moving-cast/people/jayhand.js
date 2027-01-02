// Jayden standing, turned to the LEFT (dir 1 = left), his right hand held out for a handshake, and the same hand under his mouth (Episode 4, the deal). parts: build_jayhand.py
// poses: hand (right arm held out to the left, palm to us, thumb up) | spit (looks: front, spit). soles y 1605, middle x 540
const {Plus,sp,rot,sm,cl,mix,limb,ang,len,cos,sin,R}=require('../twinplus');const LID='#c77c4e',LN='#8a4a2c';
const H={k:'F',part:'armH',S:[408,548],E:[286,686],W:[168,800]},L={k:'N',part:'armL',S:[706,540],E:[724,765],W:[748,930]};
const front={part:'head',neck:[556,420],neckTo:90,neckPart:'neck',under:[[[504,434],[560,380],[572,344],[589,346],[592,440],[560,500],[512,462]],'#ac603e'],lidCol:LID,
 eyes:{N:{k:'N',pc:[495,314],pr:[11,11.5],pk:[13,11],lw:7,rim:4,hi:0,flick:[-1,3,2,2]},F:{k:'F',pc:[415,331],pr:[10,11],pk:[9,11],lw:6.6,rim:4,hi:0,flick:[-2,2,0,3]}},
 brows:[['browN',[485,277],1],['browF',[391,270],-1]],mouth:{L:[444,396],R:[512,370],h:34,lw:5.4,bow:16,sag:10,lip:LN}};
class JayHand extends Plus{constructor(){super({art:'jayhand',mid:540,sole:1605,hip:[556,900],top:500,breath:7,lowTo:160,body:'torso',
 legs(S,p,lo){S.part('legL',S.still);S.part('legR',S.still);S.part('shorts',lo);},
 heads:{front},poses:{hand:{back:[],front:[L,H]}}});this.mu=960;}}
const jayHand=()=>new JayHand();
module.exports={jayHand,JayHand};
