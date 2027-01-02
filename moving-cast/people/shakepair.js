// James and Jayden shake hands, both whole, one drawing (Episode 4, the deal). parts: build_shakepair.py. put() as one person: x middle of the picture (620), soles y 1232
// p={james:{head,chest,breath,x,y,face}, jay:{...}, grip:{x,y,turn}}   the joined hands move as one (y -34..26, turn -4..4) and both arms follow. native: James faces right, Jayden left. units per metre 745
const {Group,sp,rot,sm,cl,mix,dots}=require('./r1group');const LN='#9c5a34',LB='#8a4a2c';
const jf={part:'jhead',neckPart:'neck',neck:[366,566],nk:[[372,610],[366,566]],lidCol:'#e8975f',under:[[[342,552],[382,572],[382,596],[372,612],[350,584]],'#c5794d'],
 eyes:{N:{k:'jN',pc:[373,496],pr:[6.6,10.5],pk:[9,7],lw:4.6,ring:3.2,rim:2.6,hi:1},F:{k:'jF',pc:[414,486],pr:[5,9.8],pk:[5,6],lw:4.2,ring:3,rim:2.4,hi:1}},
 before:dots([[358,518,2],[368,517,1.8],[377,518,1.8],[363,524,1.9],[373,524,1.8],[383,520,1.3]],'#d0834f'),mouth:{L:[403,536],R:[424,531],h:17,lw:3.4,bow:6,sag:5},brows:[['jbN',[370,469],-1],['jbF',[408,462],1]]};
const bf={part:'bhead',neckPart:'neckB',neck:[900,290],nk:[[905,345],[900,290]],lidCol:'#c77c4e',under:[[[864,312],[905,268],[920,250],[926,262],[928,316],[900,346],[872,330]],'#ac603e'],
 eyes:{N:{k:'bN',pc:[852,216],pr:[8.4,8.8],pk:[10,8.5],lw:5.4,ring:3.4,rim:2.8,hi:0},F:{k:'bF',pc:[792,229],pr:[7.6,8.4],pk:[7,8],lw:5,ring:3.4,rim:2.8,hi:0}},
 mouth:{L:[816,277],R:[866,257],h:26,lw:4.4,bow:12,sag:8},brows:[['bbN',[840,188],1],['bbF',[770,184],-1]]};
class ShakePair extends Group{constructor(){super({art:'shakepair',mid:620,sole:1232,mu:745,grip:{o:[560,686]},
 who:{james:{hip:[362,800],top:600,breath:3,low:[800,960],heads:{front:jf},headK:1,arms:{N:{part:'jarmN',S:[322,648],E:[408,672],W:[488,680],grip:true,ew:30,sew:[-30,30]},F:{part:'jarmF',S:[428,650],E:[438,740],W:[458,840]}}},
  jay:{hip:[892,670],top:360,breath:5,low:[660,860],heads:{front:bf},headK:1,arms:{F:{part:'barm',S:[786,410],E:[708,540],W:[632,656],grip:true,ew:34,sew:[-50,40]},N:{part:'barmL',S:[1010,400],E:[1028,560],W:[1046,680]}}}},
 order(S,{james:a,jay:b},p){S.part('legL',b.still);S.part('legR',b.still);S.part('shorts',b.low);b.neckOn();S.part('torsoB',b.body);b.arm('N');b.headOn();
  a.arm('F');S.part('legs',a.still);S.part('breech',a.low);a.neckOn();S.part('torso',a.low);for(const [x,y]of[[394,700],[396,715]]){const o=[];for(let i=0;i<14;i++)o.push([x+4*Math.cos(i*.4488),y+4.6*Math.sin(i*.4488)]);o.push(o[0]);S.poly(o,a.low,'#ae8459');S.line(o,a.low,2.4,'#1a1512');}a.headOn();
  b.arm('F');a.arm('N');S.part('bfront',S.gripFn(p));}});}}
const shakePair=()=>new ShakePair();
module.exports={shakePair,ShakePair};
