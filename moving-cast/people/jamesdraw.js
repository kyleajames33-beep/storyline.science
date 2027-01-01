// James on his knees, bent over a sheet of paper on the ground, pencil in his near fist, the far hand flat on the sheet, tongue out, facing right (Episode 4, scene 7). parts: build_jamesdraw.py
// p as for a single person, and p.tip:[u,v]: where the point of the pencil is on the sheet (u 0..1 left to right, v 0..1 far to near); arm, shoulder and a little of the back follow. p.lift 0..1: pencil off the paper. without p.tip it is where it was drawn ([.27,.72])
// J.sheet(u,v) -> [x,y] on the page (the sheet lies in perspective): p.onPaper=(S,W)=>{...} draws on the sheet, under his hands, with S.line([J.sheet(u,v),...],W,width). p.paper:false without the sheet. p.tongue -1..1 where the tongue is, false = mouth shut without it
// knees on y 938, near edge of the sheet y 985, middle x 560, mu 1600
const {Group,dots,sp,rot,sm,cl,mix}=require('./r1group');
// the four corners of the sheet as drawn: far left, far right, near right, near left
const C=[[744,859],[1317,859],[1431,985],[618,985]],TIP=[873,947];
// a flat sheet seen at a slant: straight lines stay straight, the far half looks shorter
const q0=(C[1][0]-C[0][0])/(C[2][0]-C[3][0]);
const sheet=(u,v)=>{const s=v*1/(v+(1-v)/q0),w=s;return[mix(mix(C[0][0],C[3][0],w),mix(C[1][0],C[2][0],w),u),mix(C[0][1],C[3][1],w)];};
const H={tilt:-14,gaze:[.5,.9],part:'head',neckPart:'neck',neck:[800,455],nk:[[752,500],[806,460]],lidCol:'#f1a471',under:[[[752,420],[820,430],[838,490],[800,492],[754,530]],'#c5794d'],
 before:dots([[873,425,4.4],[872,445.6,4.2],[891,440,3.8],[892,460,3.6],[908,454,3.6],[916,469,3.2],[931,461.6,3.8],[975,461,3],[989,460,2.8],[1020,477,2.2]]),
 eyes:{N:{k:'N',pc:[938,411],pr:[13,17],pk:[22,23],lw:5.6,ring:4.6,rim:4,hi:1},F:{k:'F',pc:[1012,432],pr:[9.5,15],pk:[9,16],lw:5.4,ring:4.4,rim:3.8,hi:1}},
 mouth:{L:[887,500],R:[960,522],h:40,lw:5,bow:12,sag:10},brows:[['bN',[956,362],-1],['bF',[1056,386],1]]};
const A={F:{part:'armF',S:[880,530],E:[985,640],W:[1135,805],plant:true,ew:40,sew:[-30,60]},N:{part:'armN',S:[625,430],E:[590,680],W:[790,835],plant:true,ik:true,ew:56,sew:[-20,90]}};
class JamesDraw extends Group{constructor(){super({art:'jamesdraw',mid:560,sole:938,mu:1600,grip:{o:[0,0]},
 who:{james:{u:1.25,hip:[330,690],up:[.85,-.53],lift:[-.3,-.95],top:330,breath:6,headWith:.4,heads:{front:H},arms:A}},
 order(S,{james:a},p){const q=p.james;S.part('feet',a.still);
  if(q.paper!==false){S.poly(C,a.still,'#f3ebdc');S.line([...C,C[0]],a.still,7);if(q.onPaper)q.onPaper(S,a.still);}
  a.arm('F');S.part('brF',a.still);a.neckOn();S.part('brN',a.still);S.part('torso',a.body);a.headOn();
  if(q.tongue!==false&&!((q.face||{}).open>.06)){const t=(q.tongue||0);S.within([[868,440],[990,476],[966,527],[924,514],[884,503]],a.head,()=>S.part('tongue',(x,y)=>a.head(x+t*13,y+t*4)));}
  const f=a.calc('N',{...A.N,w:undefined});S.part('pencil',f);S.part('armN',f);}});}
 sheet(u,v){return sheet(u,v);}
 draw(c,p,T,s){p={...(p.james||p)};let x=0,y=0;if(p.tip){const t=sheet(...p.tip);x=t[0]-TIP[0];y=t[1]-TIP[1];}y-=34*(p.lift||0);
  // the shoulder and the back go along with the hand, the head looks after it
  const N=(p.arm||{}).N||{};p.arm={...(p.arm||{}),N:{...N,x:(N.x||0)+x,y:(N.y||0)+y}};p.chest=(p.chest||0)+cl(x/260,-.6,1)*1.6;p.head=(p.head||0)-cl(x/260,-.6,1)*2;
  if(!(p.face||{}).gaze)p.face={...(p.face||{}),gaze:[cl(.5+x/420,-.5,.95),cl(.85+y/300,.4,1)]};return super.draw(c,{james:p},T,s);}}
const jamesDraw=()=>new JamesDraw();
module.exports={jamesDraw,JamesDraw,sheet};
