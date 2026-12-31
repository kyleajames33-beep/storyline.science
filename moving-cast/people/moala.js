// Doctor Moala standing (Episode 3). parts: build_moala.py. poses: hang, plead (hand on her heart, the other held out), heart (only the hand on her heart), open (only the hand held out), bag (bag in the far hand). looks: front
const {Twin,sp,mix,rot}=require('../twin');
const AN={k:'N',part:'armN',S:[165,590],E:[150,860],W:[160,1090]},AF={k:'F',part:'armF',S:[545,580],E:[575,860],W:[618,1080]};
const HN=[{k:'N',part:'heartH',S:[145,590],E:[125,790],W:[310,640],ew:40,at:[18,0]},{k:'N',part:'heartS',with:true,S:[145,590],E:[125,790],W:[310,640],w:0}],OF={k:'F',part:'openF',S:[525,580],E:[520,800],W:[645,765],at:[18,0]};
const moala=()=>new Twin({art:'moala',mid:380,sole:1900,hip:[375,1030],top:520,breath:8,low:[],body:'torso',
 legs(S,p,W){S.part('shoeF',W);S.part('legF',W);S.part('shoeN',W);S.part('legN',W);S.part('hips',W);},
 heads:{front:{part:'head',back:'pony',neck:[370,440],neckTo:120,neckPart:'neck',under:[[[310,400],[430,430],[442,520],[434,582],[400,550],[340,490]],'#aa6542'],eyes:{N:{k:'N',pc:[403,272],pr:[12,15],pk:[14,9],iris:'#48271b',lw:6.2,rim:4,flick:[-6,1,2,3]},F:{k:'F',pc:[489,272],pr:[10,14],pk:[8,9],iris:'#48271b',lw:5.8,rim:4}},brows:[['browN',[390,222],-1],['browF',[488,216],1]],mouth:{L:[398,360],R:[482,362],h:36,bow:16,lw:5,lip:'#aa6542'},
  before(S,W,f){S.line(sp([[372,246],[396,237],[426,244]]),W,3,'#8a4d30');S.line(sp([[474,244],[488,238],[504,246]]),W,3,'#8a4d30');S.line(sp([[376,299],[394,303],[416,297]]),W,3,'#aa6542');}}},
 poses:{hang:{back:[AF],front:[AN]},plead:{sw:.62,back:[OF],front:HN},heart:{sw:.62,back:[AF],front:HN},open:{back:[OF],front:[AN]},bag:{back:[{k:'F',part:['bag','bagarm'],S:[545,580],E:[575,860],W:[618,1080]}],front:[AN]}}});
module.exports={moala};
