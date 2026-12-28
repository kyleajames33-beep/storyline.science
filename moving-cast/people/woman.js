// the loud woman of Broad Street, traced from masters/ep2/people/woman.png. armN: fist on her hip (moves with her). armF: up holding the bucket; p.bucket=false for none, p.swing: degrees
module.exports=K=>{const {cl,mix,sm,rot,mouth}=K,G=[1104,890];return{art:'woman',J:{hip:[640,1020],top:700,neck:[670,640],neckY:[700,630],ny:60,hipN:[490,1300],hipF:[740,1300],knee:[736,1560],ank:[732,1840],toe:[880,1905],heel:[700,1895],legs:{N:{hip:[490,1300],knee:[490,1600],ank:[490,1900]},F:{hip:[740,1300],knee:[736,1560],ank:[732,1840]}},SN:[420,800],SF:[850,810]},
 arms:{armN:{E:[196,930],W:[372,1060],hand:30,ew:44,sew:[-30,110],parts:[['armN']]},armF:{E:[880,1000],W:[1010,920],hand:-20,ew:36,sew:[-30,70],parts:[['armF']]}},
 draw(S,p){require('../soft')(S);const hd=S.head,f=p.face||{},sw=p.skirt||0;
  const skirt=(x,y)=>{const q=S.body(x,y),u=sm(y,1050,1750);return[q[0]+u*sw*34,q[1]-u*Math.abs(sw)*6];};for(const k of['F','N'])S.part('boot'+k,S.leg[k].boot2);
  const aF=p.armF||{};const far=()=>{const g=S.arm.F.hand(...G);if(p.bucket!==false)S.part('bucket',(x,y)=>rot([x,y],G,p.swing||0,g));S.arms('F');};
  S.part('skirt',skirt);S.part('dress',S.body);S.part('collar',S.body);if(!aF.late)far();S.arms('N');S.part('shawl',S.body);
  const op=f.open||0,jw=op*18,bun=p.bun||0;S.part('head',(x,y)=>{const w=sm(y,520,580)*sm(x,600,660),b=sm(x,440,320)*sm(y,250,330),q=b?rot([x,y],[450,430],bun*b):[x,y];return hd(q[0],q[1]+w*jw*(1-sm(y,628,650)*.4));});
  for(const [k,e]of[['N',{pc:[664,427],pr:[10,11],pk:[13,11],lw:7,flick:[-6,3,2,2],rim:4.4,white:'#fffdf8'}],['F',{pc:[768,427],pr:[9,10.6],pk:[10,11],lw:6.4,flick:[-1,2,6,2],rim:4.4,white:'#fffdf8'}]])S.eye(S.D.eyes[k],hd,cl((f.lid??0)+.04),f.gaze||[0,0],e);
  S.line([[628,407],[642,394],[660,389],[676,394],[683,404]],hd,3.2,'#6a4030');S.line([[742,406],[752,395],[766,391],[782,404]],hd,3.2,'#6a4030');
  const mv=(x,y)=>hd(x,y+jw*.15);if(op>.07)mouth(S,mv,[652,522],[754,536],{open:op,wide:f.wide,smile:(f.smile??.4)*.7},{h:50,lw:6.4,sag:14,tick:0});else{const s=(f.smile??.5)*16;S.line([[646,524-s*.5],[660,528-s*.1],[690,535+s*.5],[724,537+s*.4],[756,532-s*.1]],hd,6);}
  const br=f.brow||0,wr=f.worry||0;S.part('browN',(x,y)=>{const q=rot([x,y],[652,362],-wr*9);return hd(q[0],q[1]-br*13);});S.part('browF',(x,y)=>{const q=rot([x,y],[772,364],wr*9);return hd(q[0],q[1]-br*12);});
  S.part('bow',(x,y)=>{const u=sm(y,665,720),a=hd(x,y),b=S.body(x,y);return[mix(a[0],b[0],u),mix(a[1],b[1],u)];});if(aF.late)far();if(S.onTop)S.onTop(S,p);}};};
