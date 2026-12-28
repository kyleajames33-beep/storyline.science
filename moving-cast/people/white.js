// The Reverend Henry Whitehead, traced from masters/ep2/people/white.png and its pose sheets.
// armN: down. armF: down | knock (fist up) | list (holds the paper) | hanky (over his nose) | low (hanky in his hand, lowered) | hank (hanky in his hand, any bend). p.scarf: winter scarf
module.exports=K=>{const {cl,mix,sm,rot,mouth}=K;const SN=[480,640],SF=[842,640];
return {art:'white',J:{hip:[650,1100],top:600,neck:[668,520],neckY:[560,480],hipN:[562,1110],hipF:[742,1110],knee:[740,1400],ank:[736,1600],toe:[900,1680],heel:[684,1670],
  legs:{N:{hip:[562,1110],knee:[556,1420],ank:[548,1640],toes:0},F:{hip:[742,1110],knee:[740,1400],ank:[736,1606],toes:0}},SN,SF},
  arms:{armN:{E:[418,850],W:[436,1075],hand:85,ew:44,sew:[-40,110],parts:[['armN']]},armF:{E:[888,850],W:[922,1048],hand:80,ew:38,sew:[-40,90],pad:[40,'#28282d'],parts:[['armF']]},
    count:{E:[930,810],W:[1040,610],hand:-70,ew:44,sew:[-40,90],parts:[['armFq']]},knock:{E:[930,810],W:[1040,610],hand:-70,ew:44,sew:[-40,90],parts:[['armFk']]},list:{E:[905,850],W:[1000,770],ew:44,sew:[-40,90],parts:[['armFl']]},low:{E:[930,870],W:[1020,770],hand:-60,ew:44,sew:[-40,90],parts:[['armFd']]},hank:{E:[888,850],W:[922,1048],hand:80,ew:38,sew:[-40,90],pad:[40,'#28282d'],parts:[['armFw']]},hanky:{E:[940,790],W:[850,570],hand:-130,ew:44,sew:[-40,90],parts:[['armFh']]}},
  draw(S,p){const hd=S.head,f=p.face||{},cs=p.coat||0,cy=p.coaty||0;
    const skirt=k=>(x,y)=>{const b=S.body(x,y),u=sm(y,960,1390);return[b[0]+u*u*(cs*k*24),b[1]-u*u*(Math.abs(cs*k)*6+cy*10)];};
    const leg=k=>(x,y)=>{const b=S.body(x,y),l=S.leg[k].fn(x,y),w=sm(y,1100,1230);return[mix(b[0],l[0],w),mix(b[1],l[1],w)];};
    S.part('coatB',skirt(.7));const LO=p.legOrder||['F','N'];if(!p.noLegs)for(const k of LO){S.part('boot'+k,S.leg[k].boot2);S.part('leg'+k,leg(k));}
    const aF=p.armF||{},aN=p.armN||{};const uF=aF.under||!aF.v||aF.v==='armF';if(uF)S.arms('F');S.part('coatF',skirt(1));S.part('coatN',skirt(1));S.part('bands',S.body);if(!uF&&!aF.late)S.arms('F');if(!aN.late)S.arms('N');S.part('neck',S.neck);S.part('collar',S.neck);
    const op=f.open||0,jw=op*20,h=p.hair||0,hr=(x,y)=>{const w=sm(Math.hypot(x-690,y-330),120,260),q=rot([x,y],[680,280],h*w);return hd(q[0],q[1]);};
    if(p.scarf)S.part('scarf',(x,y)=>{const a=S.neck(x,y),u=sm(y,600,860);return[a[0]+u*(p.scarfx||0),a[1]];});
    S.part('face',(x,y)=>{const w=sm(y,428,476)*sm(x,600,660);return hd(x,y+w*jw*.8);});
    for(const [k,e]of[['N',{pc:[690,342],pr:[8,10],pk:[12,10],lw:6,flick:[-3,2,3,1],rim:5,white:'#fffdf8'}],['F',{pc:[774,341],pr:[7.4,10],pk:[8,10],lw:5.6,flick:[-1,1,3,2],rim:5,white:'#fffdf8'}]])S.eye(S.D.eyes[k],hd,cl((f.lid??0)+.02),f.gaze||[0,0],e);
    S.line([[749,312],[746,332],[752,352],[759,365]],hd,5.4);
    const mv=(x,y)=>hd(x,y+jw*.15);if(op>.07)mouth(S,mv,[676,434],[764,442],{open:op,wide:f.wide,smile:(f.smile||0)*.6,skin:'#fbc6a6'},{h:42,lw:6,sag:9,tick:0});else{const s=(f.smile??.1)*13;S.line([[670,440-s*.5],[680,438-s*.2],[706,441+s*.8],[734,444+s],[765,441+s*.2]],hd,5);}
    S.part('hair',hr);S.part('ear',hd);const br=f.brow||0,wr=f.worry||0;S.part('browN',(x,y)=>{const q=rot([x,y],[682,290],-wr*9);return hd(q[0],q[1]-br*14);});S.part('browF',(x,y)=>{const q=rot([x,y],[782,290],wr*9);return hd(q[0],q[1]-br*13);});
    if(aF.late)S.arms('F');if(aN.late)S.arms('N');if(S.onTop)S.onTop(S,p);}};};
