// Mrs Lewis of number forty, in mourning. Traced from masters/ep2/people/mum.png. armN hangs down; armF holds her shawl shut
module.exports=K=>{const {cl,mix,sm,rot,mouth}=K;return{art:'mum',J:{hip:[670,870],top:560,neck:[668,490],neckY:[560,480],ny:36,hipN:[588,1100],hipF:[724,1100],knee:[726,1350],ank:[726,1600],toe:[850,1680],heel:[696,1660],legs:{N:{hip:[588,1100],knee:[588,1360],ank:[588,1640]},F:{hip:[724,1100],knee:[726,1350],ank:[726,1600]}},SN:[512,680],SF:[838,680]},
 arms:{armN:{E:[506,890],W:[530,1036],hand:75,ew:40,sew:[-40,110],parts:[['armN']]},armF:{E:[862,836],W:[790,800],hand:-160,ew:30,sew:[-30,70],parts:[['armF']]}},
 draw(S,p){require('../soft')(S);const hd=S.head,f=p.face||{},sw=p.skirt||0;
  const skirt=(x,y)=>{const q=S.body(x,y),u=sm(y,900,1500);return[q[0]+u*sw*30,q[1]-u*Math.abs(sw)*6];};for(const k of['F','N'])S.part('boot'+k,S.leg[k].boot2);
  S.part('skirt',skirt);S.part('waist',S.body);if(!(p.armN||{}).late)S.arms('N');S.part('neckd',S.body);S.part('neck',S.neck);S.part('tails',(x,y)=>{const a=(p.tail||0)*sm(y,800,1060);return S.body(...rot([x,y],[730,800],a));});S.part('shawl',S.body);
  const op=f.open||0,jw=op*15;S.part('head',(x,y)=>{const w=sm(y,424,480)*sm(x,650,700);return hd(x,y+w*jw);});
  for(const [k,e]of[['N',{pc:[692,336],pr:[8.8,10.6],pk:[11,9],lw:7,flick:[-6,3,2,2],rim:4.4,white:'#fffdf8'}],['F',{pc:[776,336],pr:[8.2,10.4],pk:[9,9],lw:6.4,flick:[-1,2,5,3],rim:4.4,white:'#fffdf8'}]])S.eye(S.D.eyes[k],hd,cl((f.lid??0)+.08),f.gaze||[0,0],e);
  const mv=(x,y)=>hd(x,y+jw*.15);if(op>.07)mouth(S,mv,[698,434],[760,434],{open:op,wide:f.wide,smile:(f.smile??-.2)*.5},{h:34,lw:5.6,sag:9,tick:0});else{const s=(f.smile??-.2)*12;S.line([[696,434-s*.5],[714,436],[738,436+s*.5],[762,433-s*.3]],hd,5.6);}
  const br=f.brow||0,wr=f.worry||0;S.part('browN',(x,y)=>{const q=rot([x,y],[690,284],-wr*7);return hd(q[0],q[1]-br*11);});S.part('browF',(x,y)=>{const q=rot([x,y],[784,284],wr*7);return hd(q[0],q[1]-br*10);});
  if((p.armN||{}).late)S.arms('N');S.arms('F');if(S.onTop)S.onTop(S,p);}};};
