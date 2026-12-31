// Mary pointing with the wooden spoon, one hand on her hip, bossy (Episode 3, scene 2). parts: build_marypoint.py. one pose: point. wag the spoon with p.arm.F {u,f} (a few degrees)
const {Person,sp,eyes,fold}=require('../rgtwin'),{boots,rot2}=require('./maryhat');
const A='marypoint',EE=eyes(A,{N:'N',F:'F'},{rest:.4,N:{pr:[8.4,11.4]},F:{pr:[6.4,10.6]}});
const maryPoint=()=>new Person({art:A,also:{rot2},mid:330,sole:1385,hip:[340,600],top:370,body:'torso',low:['low'],legs:boots({bootN:['bootN',[213,1230]],bootF:['bootF',[405,1230]]}),
 heads:{side:{part:'head',neck:[310,322],neckTo:70,neckPart:'neck',under:[[[256,290],[350,318],[347,345],[360,376],[356,406],[334,384],[296,362],[264,338]],'#e8a37c'],eyes:EE,brows:[['browN',[316,174],-1],['browF',[384,156],1]],mouth:{L:[354,260],R:[395,250],h:30,bow:12,lw:5,lip:'#d98f6c'},
  before(S,W,f){S.line(sp([[368,167],[366,182],[371,196],[380,204],[391,206],[397,212]]),W,4.6);}}},
 poses:{point:{back:[{k:'F',part:'pointF',S:[425,400],E:[565,402],W:[715,392],ew:30,sew:[-20,50],lim:{u:[-7,7],f:[-12,14]}}],front:[{k:'N',part:'hipN',S:[190,410],E:[50,520],W:[165,640],lim:{u:[-4,4],f:[-4,4]}}]}}});
module.exports={maryPoint};
