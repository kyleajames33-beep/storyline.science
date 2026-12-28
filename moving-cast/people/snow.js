// Doctor John Snow, traced from masters/ep2/people/snow.png (arms from snow-explain, snow-note). armN: down, note (pencil). armF: down, palm, book
module.exports=K=>{const {cl,mix,sm,rot,mouth}=K;const SN=[490,690],SF=[806,690];
return {art:'snow',J:{hip:[650,1180],top:640,neck:[680,560],neckY:[600,505],hipN:[572,1190],hipF:[734,1190],knee:[716,1530],ank:[712,1830],toe:[880,1905],heel:[672,1890],
  legs:{N:{hip:[572,1190],knee:[556,1550],ank:[534,1868],toes:0},F:{hip:[734,1190],knee:[720,1530],ank:[712,1838],toes:0}},SN,SF},
  arms:{armN:{E:[440,930],W:[446,1190],hand:85,ew:46,sew:[-40,110],parts:[['armN']]},note:{E:[430,985],W:[655,975],ew:50,sew:[-40,110],parts:[['armNw']]},
    armF:{E:[822,930],W:[856,1170],hand:80,ew:40,sew:[-40,90],parts:[['armF']]},palm:{E:[846,960],W:[1010,880],hand:-8,ew:46,sew:[-40,90],parts:[['armFp']]},book:{E:[868,930],W:[900,1050],ew:40,sew:[-40,90],parts:[['armFw']]}},
  draw(S,p){const hd=S.head,f=p.face||{},cs=p.coat||0,cy=p.coaty||0;
    const skirt=k=>(x,y)=>{const b=S.body(x,y),u=sm(y,1020,1480);return[b[0]+u*u*(cs*k*26),b[1]-u*u*(Math.abs(cs*k)*6+cy*10)];};
    const leg=k=>(x,y)=>{const b=S.body(x,y),l=S.leg[k].fn(x,y),w=sm(y,1180,1330);return[mix(b[0],l[0],w),mix(b[1],l[1],w)];};
    S.part('coatB',skirt(.7));const LO=p.legOrder||['F','N'];if(!p.noLegs)for(const k of LO){S.part('boot'+k,S.leg[k].boot2);S.part('leg'+k,leg(k));}
    const aF=p.armF||{},aN=p.armN||{};const uF=aF.under||!aF.v||aF.v==='armF';if(uF)S.arms('F');S.part('neck',S.neck);S.part('vest',S.body);S.part('coatF',skirt(1));S.part('coatN',skirt(1));if(!uF&&!aF.late)S.arms('F');if(!aN.late)S.arms('N');S.part('collar',S.neck);
    const op=f.open||0,jw=op*22;S.part('hairF',hd);S.part('ear',hd);S.part('face',(x,y)=>{const w=sm(y,446,500)*sm(x,650,720);return hd(x-w*jw*.08,y+w*jw);});
    for(const [k,e]of[['N',{pc:[728,340],pr:[8,10.5],pk:[13,9],lw:7,flick:[-7,4,5,-1],rim:5,white:'#fffdf8'}],['F',{pc:[812,340],pr:[7.4,10],pk:[8,9],lw:6.4,flick:[-1,1,7,4],rim:5,white:'#fffdf8'}]])S.eye(S.D.eyes[k],hd,cl((f.lid??0)+.04),f.gaze||[0,0],e);
    S.line([[787,316],[789,334],[796,350],[803,368]],hd,7);
    const mv=(x,y)=>hd(x,y+jw*.18);if(op>.07)mouth(S,mv,[716,455],[792,466],{open:op,wide:f.wide,smile:(f.smile||0)*.6,skin:'#f7c9a2'},{h:46,lw:6,sag:10,tick:0});else{const s=(f.smile??.1)*13;S.line([[712,460-s*.5],[720,460-s*.3],[740,462+s*.7],[766,464+s],[794,463+s*.2]],hd,5);}
    S.part('hair',hd);const br=f.brow||0,wr=f.worry||0;S.part('browN',(x,y)=>{const q=rot([x,y],[720,280],-wr*9);return hd(q[0],q[1]-br*14);});S.part('browF',(x,y)=>{const q=rot([x,y],[824,276],wr*9);return hd(q[0],q[1]-br*13);});
    if(aF.late)S.arms('F');if(aN.late)S.arms('N');if(S.onTop)S.onTop(S,p);}};};
