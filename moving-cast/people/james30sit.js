// James Phipps at thirty sitting on the garden wall, hands on his knees, facing right (Episode 4). parts: build_james30sit.py (james30-sit.png, james30-sitlook.png)
// pose: sit (both hands planted on the knees, near sleeve rolled up, row of scars). looks: up | down (at the first scars; his lids hang, f.awake 0..1 lifts them). lookTo/lu changes them, he blinks by himself in the middle; eyes first (gaze [-.6,1]), 0.9 s or more
// seat: the underside of his thighs, y 1062 from x 190 to 360 (top of the wall), soles y 1518 (near), 1508 (far), middle x 520. mu 985 (same head as standing). seat to sole 0.46 m
// body: chest +-2.5, breath, arm.N/F.x,y up to 12 units (the hands slide); p.x,p.y stay 0. p.scars 0..1
const {Plus,sp,sm,cl,mix}=require('../twinplus'),{LID,scarRow}=require('./james30');
const N={k:'N',part:'armN',S:[255,505],E:[205,735],W:[425,880],plant:true,scars:true},F={k:'F',part:'armF',S:[545,500],E:[590,715],W:[735,850],plant:true};
const ey=(k,pc,pk,x={})=>({k,pc,pr:[5.4,10.6],pk,iris:'#43291d',lw:7,rim:1.8,hi:0,flick:[1,1,0,1],...x});
const heads={up:{part:'headU',neck:[400,345],neckPart:'neckU',neckTo:90,under:[[[356,290],[452,366],[448,440],[400,400],[352,350]],'#e48c58'],lidCol:LID,eyes:{N:ey('NU',[436,220],[13,7]),F:ey('FU',[504,216],[4,6],{pr:[4.4,9.6],lw:6,rim:0,flick:[2,0,0,1]})},mouth:{L:[437,296],R:[502,306],h:45,lw:5.6,bow:13,sag:10},brows:[['browNU',[432,166],-1],['browFU',[505,164],1]]},
 down:{part:'headD',neck:[392,385],neckPart:'neckD',neckTo:60,under:[[[330,345],[452,395],[448,450],[390,420],[334,375]],'#e48c58'],lidCol:'#f7a672',lid0:.62,eyes:{N:ey('ND',[398,294],[12,13],{pr:[7,8],lw:6.4,flick:[-1,-3,0,1]}),F:ey('FD',[479,319],[11,13],{pr:[6.4,7.8],lw:6,flick:[0,-1,1,1]})},
  linesTop:[[[[373,279],[380,268],[396,263],[412,267],[421,276],[426,290],[424,300]],2.2,'#d98556'],[[[462,302],[470,296],[481,294],[493,298],[501,307],[503,316],[500,324]],2.2,'#d98556']],mouth:{L:[373,358],R:[419,391],h:30,lw:3.6,bow:11,sag:8},brows:[['browND',[418,248],-1],['browFD',[506,280],1]]}};
class James30Sit extends Plus{constructor(){super({art:'james30sit',mid:520,sole:1518,hip:[390,850],top:480,breath:6,lowTo:40,body:'torso',legs(S){S.part('legF',S.still);S.part('legN',S.still);},
 heads,turn:{'up>down':[14,24,11]},poses:{sit:{headLate:true,back:[F],front:[N]}}});this.mu=985;}
 armDraw(a,cur,p,bd,e,sw){super.armDraw(a,cur,p,bd,e,sw);if(a.scars)scarRow(this,this.D.scars,this.held.N,p.scars??1,7);}
 faceDraw(H,W,f){const p=this.p,v=p.lookTo?p.lu||0:0,k=sm(v,.22,.44)*(1-sm(v,.56,.8));const g=k?{...f,lid:Math.max(f.lid||0,k)}:f;super.faceDraw(H.lid0?{...H,lid0:H.lid0*(1-cl(f.awake||0))}:H,W,g);}}
const james30Sit=()=>new James30Sit();
module.exports={james30Sit,James30Sit};
