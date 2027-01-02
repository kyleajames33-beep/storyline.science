// James and Jayden shake hands, both whole, one drawing, elbows bent at their sides (Episode 4, the deal; takes the place of shakepair.js, whose arms were stretched stiff). parts: build_shakepair2.py. put() as one person: x middle of the picture (600), soles y 1232
// p={james:{head,chest,breath,x,y,face}, jay:{...}, grip:{x,y,turn}}   the joined hands move as one and both forearms turn in the elbow. native: James faces right, Jayden left. units per metre 745
const {Group,sp,rot,sm,cl,mix,dots}=require('./r1group');const LN='#9c5a34';
const A=q=>typeof q[0]==='number'?[q[0]+64,q[1]]:q.map(A),B=q=>typeof q[0]==='number'?[q[0]-105,q[1]]:q.map(B);
const jf={part:'jhead',neckPart:'neck',neck:A([366,566]),nk:A([[372,610],[366,566]]),lidCol:'#e8975f',under:[A([[342,552],[382,572],[382,596],[372,612],[350,584]]),'#c5794d'],
 eyes:{N:{k:'jN',pc:A([373,496]),pr:[6.6,10.5],pk:[9,7],lw:4.6,ring:3.2,rim:2.6,hi:1},F:{k:'jF',pc:A([414,486]),pr:[5,9.8],pk:[5,6],lw:4.2,ring:3,rim:2.4,hi:1}},
 before:dots([[422,518,2],[432,517,1.8],[441,518,1.8],[427,524,1.9],[437,524,1.8],[447,520,1.3]],'#d0834f'),mouth:{L:A([403,536]),R:A([424,531]),h:17,lw:3.4,bow:6,sag:5},brows:[['jbN',A([370,469]),-1],['jbF',A([408,462]),1]]};
const bf={part:'bhead',neckPart:'neckB',neck:B([900,290]),nk:B([[905,345],[900,290]]),lidCol:'#c77c4e',under:[B([[864,312],[905,268],[920,250],[926,262],[928,316],[900,346],[872,330]]),'#ac603e'],
 eyes:{N:{k:'bN',pc:B([852,216]),pr:[8.4,8.8],pk:[10,8.5],lw:5.4,ring:3.4,rim:2.8,hi:0},F:{k:'bF',pc:B([792,229]),pr:[7.6,8.4],pk:[7,8],lw:5,ring:3.4,rim:2.8,hi:0}},
 mouth:{L:B([816,277]),R:B([866,257]),h:26,lw:4.4,bow:12,sag:8},brows:[['bbN',B([840,188]),1],['bbF',B([770,184]),-1]]};
class ShakePair2 extends Group{constructor(){super({art:'shakepair2',mid:600,sole:1232,mu:745,grip:{o:[556,706]},
 who:{james:{hip:[426,800],top:600,breath:3,low:[800,960],heads:{front:jf},headK:1,arms:{N:{part:'jarmN',S:[380,640],E:[390,722],W:[498,706],grip:true,ik:true,ew:26,sew:[-26,24]},F:{part:'jarmF',S:[488,650],E:[496,740],W:[516,840]}}},
  jay:{hip:[787,670],top:360,breath:5,low:[660,860],heads:{front:bf},headK:1,arms:{F:{part:'barm',S:[690,392],E:[684,642],W:[606,686],grip:true,ik:true,ew:52,sew:[-50,40]},N:{part:'barmL',S:[905,400],E:[923,560],W:[941,680]}}}},
 order(S,{james:a,jay:b},p){S.part('legL',b.still);S.part('legR',b.still);S.part('shorts',b.low);b.neckOn();S.part('torsoB',b.body);b.arm('N');b.headOn();
  a.arm('F');S.part('legs',a.still);S.part('breech',a.low);a.neckOn();S.part('torso',a.low);for(const [x,y]of[[453.5,658],[454.5,681],[455,709]]){const o=[];for(let i=0;i<15;i++)o.push([x+4*Math.cos(i*.4488),y+4.6*Math.sin(i*.4488)]);S.poly(o,a.low,'#ae8459');S.line(o,a.low,2.4,'#1a1512');}a.headOn();
  b.arm('F');a.arm('N');S.part('bfront',S.gripFn(p));}});}}
const shakePair2=()=>new ShakePair2();
module.exports={shakePair2,ShakePair2};
