// Mary in her hat, furious (Episode 3, scene 11). parts: build_maryforkhat.py. poses: reach (near arm stretched back behind her), down (the arm hangs, fork in her fist), fork (fork upright in front of her). go reach > down > fork: the arm comes round from behind with the fork
const {Person,sp,eyes,fold}=require('../rgtwin'),{boots,rot2}=require('./maryhat');
const A='maryforkhat',EE=eyes(A,{N:'N',F:'F'},{rest:.4,N:{pr:[8.4,11.4]},F:{pr:[6,10.4]}});
const AF={k:'F',part:'armF',S:[770,450],E:[800,630],W:[885,820],lim:{u:[-8,6],f:[-14,10]}};
const maryForkHat=()=>new Person({art:A,also:{rot2},mid:600,sole:1505,hip:[620,660],top:400,body:'torso',low:['low'],legs:boots({bootN:['bootN',[440,1350]],bootF:['bootF',[716,1350]]}),
 heads:{side:{part:'head',neck:[690,366],neckTo:80,neckPart:'neck',under:[[[640,310],[690,346],[730,368],[720,396],[718,430],[708,450],[694,436],[682,414],[634,358]],'#e8a37c'],eyes:EE,brows:[['browN',[738,212],-1],['browF',[808,212],1]],mouth:{L:[760,318],R:[800,311],h:32,bow:13,lw:5,lip:'#d98f6c'},
  before(S,W,f){S.line(sp([[791,206],[787,224],[789,241],[796,251],[807,256],[814,264]]),W,4.6);}}},
 poses:{reach:{back:[AF],front:[{k:'N',part:'reachN',S:[540,440],E:[400,535],W:[225,635]}]},
  down:{sw:.14,back:[AF],front:[{k:'N',part:'downN',S:[545,439],E:[495,654],W:[450,894]}]},
  fork:{sw:.56,body:'torsoK',back:[AF],front:[{k:'N',part:['forkT','forkH'],S:[562,440],E:[555,636],W:[850,570],w:1,pad:[24,'#ffc59e']},{k:'N',part:'forkS',with:true,S:[562,440],E:[555,636],W:[850,570],w:0}]}}});
module.exports={maryForkHat};
