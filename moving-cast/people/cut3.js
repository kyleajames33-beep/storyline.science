// Jayden on a stool (left, faces right, eyes screwed shut) holds James's hand with both of his; James on his stool in the middle, calm; Doctor Jenner on a stool on the right, facing left, James's left arm in his hand, the small knife in the other (Episode 4, scene 7). parts: build_cut3.py
// p={jay:{...},james:{...},jenner:{...},hold:{x,y,turn},grip:{x,y,turn}}. hold = James's right hand between both of Jayden's; grip = James's left arm with Jenner's hand under it
// jay.yell 0..1: his mouth, shut and wavy up to .5, then open, the chin goes down with it. jenner.knife 0..1: 0 = as drawn, the tip just over the arm; 1 = drawn back and up (forearm turns at the elbow). the cut itself is never shown
const {Group,dots,sp,rot,sm,cl,mix}=require('./r1group');const JL='#ee9f68',DL='#e0a06d',LN='#a2643c';
const jface={gaze:[.5,0],tilt:-3,part:'jhead',neckPart:'jneck',neck:[682,366],nk:[[692,415],[684,366]],lidCol:JL,under:[[[658,354],[716,380],[708,412],[694,420],[664,392]],'#c5794d'],before:dots([[668,312,2.5],[680,310,1.9],[691,309,2.1],[701,305,1.7],[676,321,2.3],[689,317,2.1],[700,312,1.4],[753,293,1.6],[758,287,1.5],[764,294,1.5],[759,300,1.2]]),
 eyes:{N:{k:'jN',pc:[687,277],pr:[8.4,12],pk:[11,7],lw:4.8,ring:3,rim:2.8,hi:1},F:{k:'jF',pc:[737,263],pr:[6.8,11.6],pk:[8,6],lw:4.4,ring:2.8,rim:2.6,hi:1}},
 mouth:{L:[707,326],R:[750,319],h:25,lw:3.8,bow:10,sag:7},brows:[['jbN',[672,240],-1],['jbF',[724,221],1]]};
const dface={gaze:[-.1,.95],tilt:24,part:'dhead',neckPart:'dneck',neck:[1160,235],nk:[[1190,275],[1160,235]],back:'dtail',lidCol:DL,
 eyes:{N:{k:'dN',pc:[1089,193],pr:[9.4,10.4],pk:[9,11],lw:5,ring:3.2,rim:2.8,hi:1},F:{k:'dF',pc:[1046,212],pr:[7.4,9],pk:[6,9],lw:3.6,ring:0,rim:2.4,hi:1}},
 mouth:{L:[1096,269],R:[1129,242],h:25,lw:4.2,bow:9,sag:7},brows:[['dbN',[1066,150],1],['dbF',[1014,180],-1]],lines:[[[[1066,182],[1068,172],[1076,166],[1085,166]],2.4,LN]]};
const shut={part:'yhead',neckPart:'yneck',neck:[305,330],nk:[[320,385],[308,330]],under:[[[280,314],[345,336],[346,350],[322,396],[300,366]],'#ac603e']},
 yell={...shut,part:'yyell',warp:(x,y,p)=>{const k=mix(.68,1,sm(p.yell||0,.5,1));return[x,y<246?y:246+(y-246)*mix(1,k,sm(x,262,300))];}};
const A={jay:{N:{part:'yarmN',S:[232,450],E:[245,565],W:[400,575],grip:'hold',ew:30,sew:[20,50]},F:{part:'yarmF',S:[385,440],E:[340,545],W:[410,560],grip:'hold',ew:24,sew:[20,50]}},
 james:{R:{part:'jarmR',S:[600,455],E:[535,535],W:[478,568],grip:'hold',ew:20,sew:[-6,26]},L:{part:'jarmL',S:[782,465],E:[862,486],W:[1000,490],grip:true,ew:30,sew:[-6,30]}},
 jenner:{N:{part:'darmN',S:[1300,285],E:[1300,495],W:[1040,545],grip:true,ew:44,sew:[-30,70]},F:{part:'dslF',S:[1100,310],E:[1140,470],W:[1055,425],ew:26,sew:[-30,60]}}};
class Cut3 extends Group{constructor(){super({art:'cut3',mid:768,sole:985,mu:755,grips:{hold:{o:[440,580]},grip:{o:[985,505]}},grip:{o:[985,505]},
 who:{jay:{u:.8,hip:[200,640],top:340,breath:3.5,heads:{shut,yell},arms:A.jay},james:{u:.6,hip:[695,650],top:420,breath:3,heads:{front:jface},arms:A.james},jenner:{u:.87,hip:[1310,640],top:240,breath:3.5,low:[660,870],heads:{front:dface},arms:A.jenner}},
 order(S,{jay:y,james:a,jenner:d},p){const J=p.jenner||{},sw=J.sway||0,coat=(x,v)=>{const b=v>640?[x,v]:d.body(x,v),w=sm(v,560,860);return[b[0]+sw*12*w,b[1]];};
  S.part('dstat',d.still);const f=d.arm('F');S.part('dhandF',f);
  S.poly([[1168,400],[1200,440],[1215,500],[1150,500]],d.body,'#1a1512');S.part('dvest',d.body);S.part('dfront',d.body);d.neckOn();S.part('dcrav',d.body);S.part('dcoat',coat);d.backOn();d.headOn();
  S.part('ystat',y.still);S.part('jstat',a.still);S.part('ytorso',y.body);y.neckOn();y.headOn();a.neckOn();S.part('jtorso',a.body);a.headOn();
  y.arm('F');a.arm('R');S.part('yfing',S.gripFn(p,'hold'));y.arm('N');d.arm('N');a.arm('L');S.part('dhandN',S.held.jennerN);}});}
 draw(c,p,T,s){const q={...p,jay:{...(p.jay||{})},jenner:{...(p.jenner||{})}};if((q.jay.yell||0)>=.5)q.jay.look='yell';else q.jay.look='shut';const k=q.jenner.knife||0,F=(q.jenner.arm||{}).F||{};q.jenner.arm={...(q.jenner.arm||{}),F:{...F,f:(F.f||0)+15*k,h:(F.h||0)-5*k}};return super.draw(c,q,T,s);}}
const cut3=()=>new Cut3();
module.exports={cut3,Cut3};
