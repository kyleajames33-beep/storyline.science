// the brewer (Episode 2 scene 4), traced from masters/ep2/people/brewer.png. armF: mug | grip (a pole in his fist: S.pole(from,to) in drawing space). p.look: {beard,apron,hair..} colour changes
module.exports=(K,o={})=>{const {cl,mix,sm,rot,mouth,sin}=K;const SN=[400,600],SF=[845,560];
return {art:o.art||'brewer',J:{ny:28,hip:[660,1120],top:520,neck:[640,480],neckY:[540,440],hipN:[510,1130],hipF:[752,1130],knee:[752,1360],ank:[764,1580],toe:[900,1660],heel:[700,1660],
  legs:{N:{hip:[510,1130],knee:[494,1370],ank:[478,1608],toes:0},F:{hip:[752,1130],knee:[752,1360],ank:[764,1580],toes:0}},SN,SF},
  arms:{armN:{E:[330,860],W:[340,1075],hand:80,ew:60,sew:[-60,120],parts:[['armN']]},armF:{E:[945,810],W:[1050,700],hand:-20,ew:50,sew:[-50,90],parts:[['armFm']]},bellyN:{E:[256,880],W:[570,960],hand:15,ew:50,sew:[-60,120],parts:[['bellyN']]},stirN:{E:[420,890],W:[800,945],hand:8,ew:50,sew:[-60,120],parts:[['stirN']]},stirF:{E:[1016,830],W:[1024,640],hand:-88,ew:40,sew:[-50,80],parts:[['stirF']]},grip:{E:[945,810],W:[1050,700],hand:-20,ew:50,sew:[-50,90],parts:[['armFg']]}},
  draw(S,p){const hd=S.head,f=p.face||{},J=S.J;
    const leg=k=>(x,y)=>{const b=S.body(x,y),l=S.leg[k].fn(x,y),w=sm(y,1130,1290);return[mix(b[0],l[0],w),mix(b[1],l[1],w)];};
    const LO=p.legOrder||['F','N'];if(!p.noLegs)for(const k of LO){S.part('boot'+k,S.leg[k].boot2);S.part('leg'+k,leg(k));}
    // the apron: a round belly that moves a little after him, and a loose hem
    const by=p.belly||0,sw=p.coat||0,ap=(x,y)=>{const b=S.body(x,y),u=sm(y,660,900)*(1-sm(y,960,1120)),h=sm(y,1020,1430);return[b[0]+h*h*sw*22,b[1]+u*by*7-h*h*Math.abs(sw)*4];};
    const aF=p.armF||{},aN=p.armN||{};if(aF.under)S.arms('F');S.part('neck',S.neck);S.part('shirt',S.body);S.part('apron',ap);
    const far=()=>{if(aF.v==='stirF'){const A=S.arm.F,e=A.fn(992,820),q=S.body(812,590),L=Math.hypot(q[0]-e[0],q[1]-e[1])+16;require('../sleeve')(S,(x,y)=>[x,y],e,[(q[0]-e[0])/(L-16),(q[1]-e[1])/(L-16)],56,68,L,'#f2ede1','#c1b6a9',9,-1);}S.arms('F');if((aF.v)==='grip'){if(S.onGrip)S.onGrip(S,p);S.part('fingers',S.arm.F.hand);}else if(aF.v==='stirF'){if(S.onGrip)S.onGrip(S,p);S.part('stirFf',S.arm.F.hand);}};if(!aF.under&&!aF.late)far();if(!aN.late)S.arms('N');
    const op=f.open||0,jw=op*22,jaw=(x,y)=>{const w=sm(y,374,430)*sm(x,570,630);return hd(x,y+w*jw);};
    S.part('face',jaw);S.part('ear',hd);if((p.beard??o.beard)!==0)S.part('beard',jaw);
    for(const [k,e]of[['N',{pc:[650,301],pr:[7,8.6],pk:[11,7],lw:6,flick:[-4,3,3,2],rim:4,white:'#fffdf8'}],['F',{pc:[728,300],pr:[6.6,8.6],pk:[8,7],lw:5.6,flick:[-1,1,4,3],rim:4,white:'#fffdf8'}]])S.eye(S.D.eyes[k],hd,cl((f.lid??0)+.05),f.gaze||[0,0],e);
    S.line([[709,268],[705,284],[708,300],[714,314],[720,325]],hd,5.6);
    const mv=(x,y)=>hd(x,y+jw*.15);if(op>.07)mouth(S,mv,[640,378],[734,382],{open:op,wide:f.wide,smile:(f.smile||0)*.6+.3,skin:'#f4bf9b'},{h:46,lw:6,sag:12,tick:0});else{const s=(f.smile??.7)*15;S.line([[626,384-s*.8],[634,382-s*.55],[660,382+s*.35],[692,383+s*.55],[722,382+s*.2],[742,382-s*.45]],hd,5.4);}
    const br=f.brow||0,wr=f.worry||0;S.part('browN',(x,y)=>{const q=rot([x,y],[640,258],-wr*9);return hd(q[0],q[1]-br*13);});S.part('browF',(x,y)=>{const q=rot([x,y],[736,256],wr*9);return hd(q[0],q[1]-br*12);});
    if(o.cap)S.part('cap',hd);if(aF.late)far();if(aN.late)S.arms('N');if(S.onTop)S.onTop(S,p);}};};
