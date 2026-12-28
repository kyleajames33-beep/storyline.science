// the widow of Broad Street, traced from masters/ep2/people/widow.png. armN down; armF: her hand on her chest
module.exports=K=>{const {cl,mix,sm,rot,mouth}=K;return{art:'widow',J:{hip:[690,960],top:600,neck:[690,510],neckY:[590,500],ny:36,hipN:[600,1280],hipF:[740,1280],knee:[738,1540],ank:[736,1820],toe:[880,1880],heel:[706,1866],legs:{N:{hip:[600,1280],knee:[598,1560],ank:[594,1856]},F:{hip:[740,1280],knee:[738,1540],ank:[736,1820]}},SN:[508,740],SF:[880,740]},
 arms:{armN:{E:[498,930],W:[526,1130],hand:80,ew:40,sew:[-40,110],parts:[['armN']]},armF:{E:[890,910],W:[832,826],hand:-135,ew:30,sew:[-30,70],parts:[['armF']]}},
 draw(S,p){require('../soft')(S);const hd=S.head,f=p.face||{},sw=p.skirt||0;
  const skirt=(x,y)=>{const q=S.body(x,y),u=sm(y,1000,1700);return[q[0]+u*sw*30,q[1]-u*Math.abs(sw)*6];};for(const k of['F','N'])S.part('boot'+k,S.leg[k].boot2);
  S.part('waist',S.body);S.part('skirt',skirt);S.part('waist',S.body);S.arms('N');S.part('neckd',S.body);S.part('neck',S.neck);S.part('shawl',S.body);
  const op=f.open||0,jw=op*15;S.part('head',(x,y)=>{const w=sm(y,452,500)*sm(x,680,730);return hd(x,y+w*jw);});
  for(const [k,e]of[['N',{pc:[714,337],pr:[8.6,10.6],pk:[11,9],lw:6.4,flick:[-4,3,3,2],rim:4.2,white:'#fffdf8'}],['F',{pc:[801,337],pr:[8,10.4],pk:[8,9],lw:6,flick:[-1,2,5,3],rim:4.2,white:'#fffdf8'}]])S.eye(S.D.eyes[k],hd,cl((f.lid??0)+.08),f.gaze||[0,0],e);
  S.line([[688,319],[700,309],[716,304],[728,307],[735,317]],hd,3.2,'#6a4030');S.line([[783,319],[792,309],[804,307],[816,320]],hd,3.2,'#6a4030');S.line([[784,297],[775,314],[776,333],[785,350]],hd,5.4);
  const mv=(x,y)=>hd(x,y+jw*.15);if(op>.07)mouth(S,mv,[724,452],[784,452],{open:op,wide:f.wide,smile:(f.smile??-.2)*.5},{h:32,lw:5.4,sag:8,tick:0});else{const s=(f.smile??-.2)*12;S.line([[722,455-s*.5],[738,452],[758,452+s*.5],[786,453-s*.3]],hd,5);}
  const br=f.brow||0,wr=f.worry||0;S.part('browN',(x,y)=>{const q=rot([x,y],[712,288],-wr*8);return hd(q[0],q[1]-br*11);});S.part('browF',(x,y)=>{const q=rot([x,y],[806,288],wr*8);return hd(q[0],q[1]-br*10);});
  S.part('bow',(x,y)=>{const u=sm(y,530,590),a=hd(x,y),b=S.body(x,y);return[mix(a[0],b[0],u),mix(a[1],b[1],u)];});S.arms('F');if(S.onTop)S.onTop(S,p);}};};
