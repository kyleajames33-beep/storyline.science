// Semmelweis in 1861, writing. Traced from depth/semmold.png. He faces left and down; his desk and letters come with him. p.w (0..1): where the pen is along its line
module.exports=K=>{const {cl,mix,sm,rot,mouth,sin}=K;const J={hip:[975,960],top:500,neck:[1012,500],neckY:[560,470],hipN:[950,960],hipF:[1000,960],knee:[1000,1160],ank:[1000,1360],toe:[1060,1400],heel:[980,1400],SN:[1262,500],SF:[832,510]};
return {art:'semmold',J,arms:{armN:{E:[1392,790],W:[1176,830],hand:176,ew:46,sew:[-60,80],parts:[['armN']]},armF:{E:[690,776],W:[752,808],hand:20,ew:30,sew:[-60,70],parts:[['armF']],front:[['handF','hand']]}},
  draw(S,p){const hd=S.head,f=p.face||{},op=f.open||0,jw=op*16;S.part('back',S.body);S.part('neck',S.neck);if(S.D.parts.lap)S.part('lap',S.body);S.part('body',S.body);
    const jaw=(x,y)=>{const w=sm(y,470,506)*(1-sm(x,1010,1050));return hd(x,y+w*jw);};S.part('head',jaw);
    for(const [k,e]of[['N',{pc:[970,362],pr:[9,9.5],pk:[12,8],lw:6,flick:[-4,4,8,-2],rim:3.4,white:'#fbf6ec'}],['F',{pc:[888,371],pr:[7.5,9.5],pk:[8,8],lw:5.6,flick:[-5,4,4,-3],rim:3.4,white:'#fbf6ec'}]])S.eye(S.D.eyes[k],hd,cl((f.lid??0)+.14),f.gaze||[0,0],e);
    if(op>.07)mouth(S,(x,y)=>hd(x,y+jw*.2),[926,478],[978,476],{open:op,wide:f.wide,smile:-.1},{h:36,lw:5,sag:8,tick:0});else S.line([[937,480],[950,478+((f.smile||0)*4)],[966,479]],hd,4);
    S.part('tash',(x,y)=>hd(x,y-op*2.4+(f.tashy||0)));
    const br=f.brow||0,wr=f.worry||0,bw=(Q,o,a)=>{const W=(x,y)=>{const q=rot([x,y],o,a);return hd(q[0],q[1]-br*13);};S.poly(Q,W,'#3a3230');S.line(Q.concat([Q[0]]),W,4);};
    bw([[925,313],[938,317],[960,314],[986,313],[1000,320],[1012,332],[984,327],[960,329],[936,329]],[966,322],wr*8);bw([[846,341],[858,332],[874,327],[893,318],[896,332],[878,337],[862,343],[851,351]],[872,335],-wr*8);
    const ext=p.ext||0;S.part('desk',(x,y)=>[x,y>1076?y+ext:y]);S.part('well',(x,y)=>[x,y]);if(S.onDesk)S.onDesk(S,p);S.arms('N');S.arms('F');S.arms('F',true);}};};
