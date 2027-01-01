// The market man in the lane (Episode 4), old soft scars, basket hanging from his near hand, standing, facing right. parts: build_marketman.py (marketman.png)
// pose: hang. look: front. soles y 1517 (near), 1512 (far), middle x 450. mu 888 (1.70 m). hips, knees, feet: standing.js; stride(u,170) one real step
// the basket hangs from his fingers and stays upright by itself; p.hang swings it (degrees, -6..6; stride gives none: add e.g. 4*sin)
const {Standing,stride,addArm,sp,rot,sm,cl,mix}=require('./standing');const LID='#eeaf80',LN='#c98a5e';
const N={k:'N',part:'armN',S:[285,430],E:[236,640],W:[226,860],hang:true},F={k:'F',first:true,part:'armF',S:[605,430],E:[650,640],W:[676,850]};
const front={part:'head',neck:[462,300],neckTo:70,neckPart:'neck',under:[[[412,240],[520,316],[512,400],[470,372],[412,310]],'#dd9c6f'],lidCol:LID,
 eyes:{N:{k:'N',pc:[491,180],pr:[8.2,11.4],pk:[10,5],lw:6.4,rim:3,hi:0,flick:[-1,2,1,3]},F:{k:'F',pc:[558,179],pr:[7.4,11],pk:[6,4],lw:6,rim:2.6,hi:0,flick:[1,1,2,2]}},mouth:{L:[493,258],R:[547,261],h:32,lw:5,bow:9,sag:8},brows:[['browN',[488,140],-1],['browF',[562,138],1]],
 lines:[[[[507,222],[490,240],[480,254],[478,267]],3.4,'#8f5c38'],[[[419,240],[425,256],[429,266]],3.2,'#8f5c38'],[[[498,151],[505,157],[508,166]],3,'#8f5c38']]};
class MarketMan extends Standing{constructor(){super({art:'marketman',mid:450,sole:1517,hip:[450,790],top:390,breath:5,lowTo:60,body:'torso',kneeW:70,LEG:{N:{S:[385,820],E:[372,1090],W:[345,1385]},F:{S:[550,820],E:[552,1085],W:[542,1380]}},
 heads:{front},poses:{hang:{headLate:true,back:[F],front:[N]}}});this.mu=888;}
 armDraw(a,cur,p,bd,e,sw,now){if(a.hang){const S=this,fn=require('../twinplus').limb(a,S.now('N',p,bd,e),bd,a),g=[226,912],o=fn(...g);S.part('basket',(x,y)=>{const q=rot([x,y],g,p.hang||0);return[q[0]+o[0]-g[0],q[1]+o[1]-g[1]];});}super.armDraw(a,cur,p,bd,e,sw,now);}}
const marketMan=()=>new MarketMan();
module.exports={marketMan,MarketMan,stride,addArm};
