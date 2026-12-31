// the laundry boss (Episode 3, scene 12): account book under one arm, the other hand lets coins fall. parts: build_boss.py. pose pay
// p.coins [{x,y,a,k}]: the coins, where each one is (the drawing's coordinates), turned by a degrees (p.arm.N u above 0 lifts the hand), k -1..1 how it lies as it spins. drop(k,to): one coin, k 0 between his fingers .. 1 at to=[x,y]. his fingertips are at (108,475)
const {Person,sp,eyes,rot}=require('../rgtwin'),{boots,rot2}=require('./maryhat');
const A='boss',EE=eyes(A,{N:'N',F:'F'},{rest:.4,lw:5.4,rim:3.6,N:{flick:[-2,-1,3,1],shutBow:.02},F:{flick:[-3,-1,2,1],shutBow:.02}});
const drop=(k,to=[90,640])=>{const u=Math.max(0,Math.min(1,k));return{x:108+(to[0]-108)*u,y:458+(to[1]-458)*u*u,a:u*300,k:Math.cos(u*7)};};
class Boss extends Person{armDraw(a,cur,p,bd,e,sw){const S=this;if(a.part==='armN')for(const c of p.coins||[]){const f=Math.abs(c.k??1)<.24?.24*(Math.sign(c.k)||1):c.k??1,W=(x,y)=>{const r=rot([x,y],[115,516],38),q=rot([115+(r[0]-115),516+(r[1]-516)*Math.abs(f)],[115,516],(c.a||0)-38);return[q[0]-115+c.x,q[1]-516+c.y];};S.part('coin',W);}super.armDraw(a,cur,p,bd,e,sw);}}
const boss=()=>new Boss({art:A,also:{rot2},mid:610,sole:1508,hip:[630,770],top:380,breath:6,body:'torso',low:['low'],legs:boots({shoeA:['shoeA',[560,1420]],shoeB:['shoeB',[730,1430]]}),
 heads:{side:{part:'head',neck:[660,330],neckTo:36,neckPart:'neck',under:[[[610,310],[700,284],[704,324],[664,350],[634,364],[612,342]],'#e8a37c'],eyes:EE,brows:[['browN',[690,128],1],['browF',[612,106],-1]],mouth:{L:[592,264],R:[637,269],h:36,bow:12,lw:4.4,lip:'#d9916b'},
  before(S,W,f){const c='#c9835e';S.line(sp([[652,162],[660,147],[676,140],[692,146],[702,160],[704,176]]),W,3,c);S.line(sp([[590,148],[596,134],[608,126],[622,126],[632,134]]),W,3,c);S.line(sp([[652,188],[660,200],[674,207],[684,208]]),W,2.8,c);S.line(sp([[636,122],[639,142],[634,160],[622,176],[606,190],[597,198]]),W,5);}}},
 poses:{pay:{back:[{k:'N',part:'armN',S:[545,440],E:[330,450],W:[190,365],ew:60,sew:[-30,90],lim:{u:[-7,7],f:[-12,12]}}],front:[{k:'F',part:'bookarm',S:[810,440],E:[920,650],W:[700,680],w:1,lim:{u:[-2,2],f:[-2,2]}}]}}});
module.exports={boss,drop};
