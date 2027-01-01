// Tilly stands on the left and holds Jayden's hand; Jayden in the middle on a chair, eyes screwed shut; Doctor Moala on the right on a chair, one hand on his arm, the needle in the other (Episode 4, scene 14, 24.4 s). parts: build_jab3.py (jab3.png, jab3-yell.png)
// p={tilly:{...},jay:{...},moala:{...},hand:{x,y,turn}}   blocks as in r3group.js ({head,hx,hy,chest,breath,face,arm}); hand = Tilly's and Jayden's hands in each other (x -8..8, y -12..12, turn -6..6)
// jay.yell 0..1: under .5 the wavy shut mouth, from .5 on the open one, the jaw goes down with it up to 1. his eyes were only ever drawn shut
// tilly.wince 0..1: from .5 on one eye shut and teeth together (as in jab3-yell); under .5 her brows go up
// moala.needle 0..1: 0 in the arm (the tip is behind the edge of the arm), 1 = 7 cm in front of it. her other hand lies on his arm and goes with it
// limits: heads -6..6, chest -3..3, tilly.arm.N u -4..5, jay.arm.F u -3..3 (f -4..4). legs and chairs stand still. soles y 1003, middle x 740
const {Group,sp,rot,sm,cl,mix,ang}=require('./r3group');
const tE={N:{k:'tN',pc:[409,214],pr:[6,11],pk:[9,6],iris:'#4b3324',lw:5,ring:3,rim:2.4,hi:1},F:{k:'tF',pc:[461,209],pr:[4.4,10],pk:[5,5],iris:'#4b3324',lw:4.6,ring:2.8,rim:2.4,hi:1}};
const TU=[[[352,256],[376,280],[400,296],[392,318],[374,322],[346,296]],'#c58d5d'];
const tface={gaze:[.95,.05],part:'thead',neckPart:'tneck',neck:[372,290],nk:[[372,330],[372,290]],under:TU,lidCol:'#e2a671',eyes:tE,mouth:{L:[424,271],R:[452,265],h:24,lw:3.6,bow:8,sag:6},brows:[['tbrN',[410,177],-1],['tbrF',[467,173],1]]};
const twince={...tface,eyes:{F:tE.F},mouth:null,after(S,W){S.line(sp([[379,219],[389,211.5],[401,209.5],[413,214],[424,225]]),W,6);const Q=[[397,275],[401,266],[410,260],[424,259],[438,262],[450,262],[448,270],[443,277],[425,277],[406,278]];S.poly(Q,W,'#f8f2e6');S.line(sp([[401,267.5],[424,267.5],[448,268]]),W,2);for(const x of[415,428,437])S.line([[x,264],[x,272]],W,1.8);S.line(sp(Q.concat([Q[0]])),W,4);}};
const shut={part:'jhead',neckPart:'jneck',neck:[712,272],nk:[[712,318],[712,276]],under:[[[668,246],[674,232],[750,236],[752,272],[746,304],[722,330],[690,296]],'#ac603e']};
const yell={...shut,part:'jyell',warp:(x,y,p)=>{const k=mix(.62,1,sm(p.yell||0,.5,1));return[x,y<212?y:212+(y-212)*mix(1,k,sm(x,650,692))];}};
const mface={gaze:[-.55,.55],part:'mhead',neckPart:'mneck',neck:[1124,246],nk:[[1118,310],[1124,246]],under:[[[1134,214],[1150,236],[1146,290],[1112,336],[1098,290],[1096,262]],'#aa6542'],back:'mtail',backTo:[[1160,210],[1220,270]],lidCol:'#c07d52',
 eyes:{N:{k:'mN',pc:[1075,180],pr:[7.6,10],pk:[9,8],iris:'#4b2f20',lw:5,ring:3,rim:2.4,hi:1},F:{k:'mF',pc:[1020,198],pr:[6.6,9],pk:[7,7],iris:'#4b2f20',lw:4.6,ring:2.8,rim:2.4,hi:1}},mouth:{L:[1042,241],R:[1090,224],h:26,lw:3.8,bow:9,sag:7},brows:[['mbrN',[1064,139],1],['mbrF',[1003,161],-1]],lines:[[[[1053,255],[1063,257],[1076,250]],2.2,'#9c573b']]};
const A={tilly:{F:{part:'tarmF',S:[416,345],E:[400,475],W:[445,548],grip:'hand',ew:28,sew:[-40,40]},N:{part:'tarmN',S:[280,345],E:[252,470],W:[222,590],ew:30,sew:[-30,30]}},
 jay:{N:{part:'jarmN',S:[604,300],E:[600,488],W:[505,548],grip:'hand',ew:30,sew:[-30,40]},F:{part:'jarmF',S:[826,310],E:[832,500],W:[822,690],ew:36,sew:[-30,30]}},
 moala:{N:{part:'marmN',S:[1190,440],E:[1110,535],W:[890,440],plant:true,on:(x,y,m,S)=>S.held.jayF(x,y),ew:34,sew:[-30,30]},F:{part:'marmF',S:[1062,320],E:[1040,490],W:[955,385],plant:true,ew:30,sew:[-30,40]}}};
const HUB=[880,348],TIP=[846,358];
class Jab3 extends Group{constructor(){super({art:'jab3',mid:740,sole:1003,mu:675,grips:{hand:{o:[478,560]}},grip:{o:[478,560]},
 who:{tilly:{u:.65,hip:[310,550],top:330,breath:3,heads:{front:tface,wince:twince},arms:A.tilly},jay:{u:.65,hip:[700,565],top:300,breath:3,heads:{shut,yell},arms:A.jay},moala:{u:.65,hip:[1200,565],top:300,breath:3,heads:{front:mface},arms:A.moala}},
 order(S,{tilly:t,jay:j,moala:d},p){S.part('jchair',t.still);S.part('mchair',t.still);
  d.backOn();d.neckOn();const f=d.calc('F');S.line([HUB,TIP],f,4.6);S.line([HUB,TIP],f,2,'#c9ced4');d.arm('F');S.part('mtorso',d.body);S.part('mstat',d.still);d.headOn();
  S.part('tstat',t.still);t.arm('F');t.neckOn();S.part('ttorso',t.body);const a=ang(t.head(0,0),t.head(100,0)),pl=(n,v,k)=>{const o=t.head(...v);S.part(n,(x,y)=>{const w=sm(y,v[1]+6,v[1]+90),q=rot([x,y],v,a*(1-w)+((p.tilly||{}).plait||0)*k*w);return[q[0]+o[0]-v[0],q[1]+o[1]-v[1]];});};pl('tplF',[410,300],.8);t.headOn();pl('tplN',[322,250],1);t.arm('N');
  S.part('jstat',j.still);j.neckOn();S.part('jtorso',j.body);j.headOn();j.arm('N');S.part('jfing',S.gripFn(p,'hand'));j.arm('F');d.arm('N');S.part('msleeve',d.body);}});}
 draw(c,p,T,s){const t=p.tilly||{},j=p.jay||{},d=p.moala||{},w=t.wince||0,n=d.needle||0,F=(d.arm||{}).F||{},tf=t.face||{};
  return super.draw(c,{...p,tilly:{...t,look:w>=.5?'wince':'front',face:{smile:-.5,...tf,brow:(tf.brow||0)+.45*w,worry:(tf.worry||0)+.8*w}},jay:{...j,look:(j.yell||0)>=.5?'yell':'shut'},moala:{...d,face:{smile:.9,...(d.face||{})},arm:{...(d.arm||{}),F:{...F,x:(F.x||0)+46*n,y:(F.y||0)-12*n}}}},T,s);}}
const jab3=()=>new Jab3();
module.exports={jab3,Jab3};
