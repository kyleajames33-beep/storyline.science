// PC Lewis of number forty (Lizzie's dad), traced from masters/ep2/people/cop.png. Ill and hiding it. p.sweat: time, makes the drops run (leave out for none). p.pale 0..1
module.exports=K=>{const {cl,mix,sm,rot,mouth}=K;const SN=[470,690],SF=[868,700];
return {art:'cop',J:{hip:[690,1050],top:640,neck:[690,590],neckY:[640,560],ny:30,hipN:[585,1080],hipF:[790,1080],knee:[766,1430],ank:[762,1770],toe:[925,1850],heel:[704,1838],
  legs:{N:{hip:[585,1080],knee:[558,1450],ank:[548,1800],toes:0},F:{hip:[790,1080],knee:[766,1430],ank:[762,1770],toes:0}},SN,SF},
  arms:{armN:{E:[428,952],W:[434,1196],hand:85,ew:46,sew:[-40,110],parts:[['armN']]},armF:{E:[908,950],W:[942,1168],hand:82,ew:42,sew:[-40,100],parts:[['armF']]}},
  draw(S,p){require('../soft')(S);const hd=S.head,f=p.face||{},cs=p.coat||0,cy=p.coaty||0;
    const tail=k=>(x,y)=>{const b=S.body(x,y),u=sm(y,1060,1480);return[b[0]+u*u*(cs*k*30),b[1]-u*u*(Math.abs(cs*k)*7+cy*10)];};
    const leg=k=>(x,y)=>{const b=S.body(x,y),l=S.leg[k].fn(x,y),w=sm(y,1080,1230);return[mix(b[0],l[0],w),mix(b[1],l[1],w)];};
    S.part('tailB',tail(.7));for(const k of(p.legOrder||['F','N'])){S.part('boot'+k,S.leg[k].boot2);S.part('leg'+k,leg(k));}
    const aF=p.armF||{},aN=p.armN||{},und=!aF.over&&!aF.late;if(und)S.arms('F');S.part('neck',S.neck);S.part('tailF',tail(1));S.part('tailN',tail(1));S.part('coat',S.body);S.part('belt',S.body);if(aF.over)S.arms('F');if(!aN.late)S.arms('N');
    const op=f.open||0,jw=op*18;S.part('burnF',hd);S.part('ear',hd);S.part('face',(x,y)=>{const w=sm(y,520,570)*sm(x,656,716);return hd(x,y+w*jw);});
    for(const [k,e]of[['N',{pc:[694,435],pr:[8.4,10],pk:[12,8],lw:6,flick:[-4,3,2,1],rim:4.4,white:'#fffdf8'}],['F',{pc:[781,435],pr:[7.8,9.6],pk:[8,8],lw:5.6,flick:[-1,1,3,2],rim:4.4,white:'#fffdf8'}]])S.eye(S.D.eyes[k],hd,cl((f.lid??0)*.88+.12),f.gaze||[0,0],e);
    S.line([[669,425],[680,413],[694,407],[706,409],[714,418]],hd,3.4,'#6a4030');S.line([[760,418],[772,409],[786,409],[797,420]],hd,3.4,'#6a4030');S.line([[758,398],[752,418],[756,430],[764,444],[766,456]],hd,6);
    const mv=(x,y)=>hd(x,y+jw*.18);if(op>.07)mouth(S,mv,[694,526],[772,530],{open:op,wide:f.wide,smile:(f.smile??.2)*.6,skin:'#d9c1ab'},{h:40,lw:6,sag:9,tick:0});else{const s=(f.smile??.4)*16;S.line([[690,530-s*.6],[702,531-s*.1],[728,532+s*.5],[752,532+s*.4],[772,530-s*.15]],hd,5.4);}
    S.part('hair',hd);const br=f.brow||0,wr=f.worry||0;S.part('browN',(x,y)=>{const q=rot([x,y],[694,392],-wr*8);return hd(q[0],q[1]-br*11);});S.part('browF',(x,y)=>{const q=rot([x,y],[790,392],wr*8);return hd(q[0],q[1]-br*10);});
    if(p.sweat!==undefined)for(const [x0,y0,x1,y1,T,o]of[[642,372,636,500,3.4,0],[628,410,640,520,4.1,1.7],[800,420,808,540,3.8,.9]]){const u=((p.sweat+o)%T)/T,g=u<.35?0:(u-.35)/.65,z=cl(u/.25)*(1-cl((u-.92)/.08)),x=mix(x0,x1,g*g),y=mix(y0,y1,g*g);if(z>.05){const Q=[[x,y-13*z],[x+4*z,y-3*z],[x+5.4*z,y+4*z],[x+3*z,y+8.5*z],[x-3*z,y+8.5*z],[x-5.4*z,y+4*z],[x-4*z,y-3*z]];S.poly(Q,hd,'#e4eef4');S.line(Q.concat([Q[0]]),hd,2.6,'#5d7486');}}
    S.part('hat',(x,y)=>{const q=rot([x,y],[600,372],p.hat||0);return hd(q[0],q[1]);});if(aF.late)S.arms('F');if(aN.late)S.arms('N');if(S.onTop)S.onTop(S,p);}};};
