// Jayden on the step with the round bandaid on his left arm, hands hanging between his knees (Episode 4, scene 15). parts: build_jaybandaid.py (jay-bandaid.png). front view, head turned to the RIGHT (to his bandaid)
// one pose: sit. both forearms rest on the knees (plant). p.head -12..5: -8 to -12 lifts the face so that he can look at somebody beside him on the right. chest -2..3, breath
// soles y 1506, he sits at y 1040. middle x 510. the bandaid is at 682,624 (S.band = where it is now, drawing units)
const {Plus,limb}=require('../twinplus');const LID='#c77c4e',LN='#8a4a2c';
const N={k:'N',part:'armN',S:[306,560],E:[230,792],W:[392,892],plant:true},F={k:'F',part:'armF',S:[668,566],E:[744,792],W:[592,892],plant:true};
const front={part:'head',neck:[510,470],neckTo:100,neckPart:'neck',under:[[[456,410],[500,470],[545,515],[530,540],[490,520],[450,470]],'#ac603e'],lidCol:LID,
 eyes:{N:{k:'N',pc:[571,379],pr:[14.6,16],pk:[15,13],lw:8,rim:4.2,hi:0,flick:[0,3,0,4]},F:{k:'F',pc:[662,388],pr:[10,15],pk:[8,12],lw:7,rim:3.8,hi:0,flick:[0,3,0,3]}},
 brows:[['browN',[580,306],-1],['browF',[688,318],1]],mouth:{L:[562,452],R:[620,471],h:44,lw:6,bow:17,sag:12,lip:LN},lines:[]};
class JayBandaid extends Plus{constructor(){super({art:'jaybandaid',mid:510,sole:1506,hip:[500,900],top:560,breath:7,lowTo:40,waist:[760,890],body:'torso',
 legs(S){S.part('shorts',S.still);S.part('legN',S.still);S.part('legF',S.still);},heads:{front},poses:{sit:{front:[N,F],headLate:true}}});this.mu=1318;}
 draw(c,p,T,s){super.draw(c,{...p,pose:'sit'},T,s);this.band=this.held.F(682,624);return this;}}
const jayBandaid=()=>new JayBandaid();
module.exports={jayBandaid,JayBandaid};
