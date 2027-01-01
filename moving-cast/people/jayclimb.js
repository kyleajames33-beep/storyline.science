// Jayden climbing out of the copper door, facing LEFT: one leg out already, the other still over the edge, the near hand on the frame (Episode 4). parts: build_jayclimb.py
// one pose: climb. p.leg:{L,R} turns a leg at the hip (L = the one he stands on), p.arm as ever. sole of the standing foot y 1385, its middle x 410. U = 1072 units per metre
const {Plus,sp,rot,sm,cl}=require('../twinplus');const LID='#c77c4e',LN='#8a4a2c';
const F={k:'F',part:'armF',S:[400,520],E:[290,590],W:[195,650]},N={k:'N',part:'armN',S:[610,410],E:[840,430],W:[735,310]};
const front={part:'head',neck:[470,430],neckTo:110,neckPart:'neck',under:[[[380,450],[450,410],[520,395],[530,430],[480,520],[440,490]],'#ac603e'],lidCol:LID,
 eyes:{N:{k:'N',pc:[352,329],pr:[10.5,15],pk:[12,8],lw:6,rim:3.6,hi:0,flick:[0,2,0,2]},F:{k:'F',pc:[275,324],pr:[7.6,13.6],pk:[7,6],lw:5.4,rim:3.2,hi:0,flick:[0,2,0,2]}},
 brows:[['browN',[370,268],1],['browF',[278,252],-1]],mouth:{L:[302,424],R:[345,428],h:30,lw:5,bow:13,sag:9,lip:LN},lines:[]};
class JayClimb extends Plus{constructor(){super({art:'jayclimb',mid:410,sole:1385,hip:[600,700],top:420,breath:6,lowTo:60,body:'torso',
 legs(S,p,lo){const q=p.leg||{},L=(k,o)=>(x,y)=>{const r=rot([x,y],o,q[k]||0);return lo(r[0],r[1]);};S.part('legR',L('R',[690,660]));S.part('legL',(x,y)=>{const r=rot([x,y],[540,740],q.L||0),k=rot(r,[460+(r[0]-x)*.0,960],0);return S.still(k[0],k[1]);});S.part('shorts',(x,y)=>{const w=sm(y,700,850)*(1-sm(x,585,650)),r=rot([x,y],[540,740],(q.L||0)*w),s=lo(r[0],r[1]);return s;});},
 heads:{front},poses:{climb:{back:[F],front:[N],headLate:true}}});}}
const jayClimb=()=>new JayClimb();
module.exports={jayClimb,JayClimb};
