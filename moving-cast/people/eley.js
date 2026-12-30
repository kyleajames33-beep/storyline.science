// Mr Eley (cartridge factory), traced from masters/ep2/people/eley.png. armN: down (black band). armF: 'bot' holds the bottle (p.armF.no: hand without it), or down (default).
// B.bottle(c,x,y,s,{a,dir}): the bottle alone, standing with its base at x,y (a: extra tilt). B.botAt after drawing: where the held bottle is
module.exports=K=>{const {cl,mix,sm,rot,mouth}=K;const SN=[452,640],SF=[884,640];
const B=new K.Biped({art:'eley',J:{hip:[670,1060],top:620,neck:[690,525],neckY:[565,490],hipN:[575,1080],hipF:[772,1080],ny:30,knee:[766,1330],ank:[766,1584],toe:[935,1662],heel:[708,1646],
  legs:{N:{hip:[575,1080],knee:[560,1350],ank:[546,1614],toes:0},F:{hip:[772,1080],knee:[766,1330],ank:[766,1584],toes:0}},SN,SF},
  arms:{armN:{E:[410,868],W:[424,1084],hand:85,ew:44,sew:[-40,110],parts:[['armN']]},armF:{E:[911,849],W:[930,1054],hand:80,ew:40,sew:[-20,120],parts:[['armFd']]},hang:{E:[928,850],W:[945,1068],hand:86,ew:34,sew:[-20,120],parts:[['hangF']]},bot:{E:[918,870],W:[1006,888],hand:-10,ew:36,sew:[-40,90],parts:[['armFs']]}},
  draw(S,p){require('../soft')(S);const hd=S.head,f=p.face||{},cs=p.coat||0,cy=p.coaty||0;
    const push=require('./cloth')(S,960,1330),skirt=(k,q,x0,x1)=>(x,y)=>{const b=S.body(x,y),u=sm(y,940,1330),h0=push(x,y,q,x0,x1),hk=q==='F'?push(x,1330,q,x0,x1):0,h=q==='B'?h0*.12:hk>0?mix(h0,hk*1.35*sm(y,930,1150),sm(hk,50,120)):h0;return[b[0]+u*u*(cs*k*24)+h,b[1]-u*u*(Math.abs(cs*k)*6+cy*10)-Math.abs(h)*.10];};
    const leg=k=>(x,y)=>{const b=S.body(x,y),l=S.leg[k].fn(x,y),w=sm(y,1070,1200);return[mix(b[0],l[0],w),mix(b[1],l[1],w)];};
    const aF=p.armF||{},aN=p.armN||{},bh=aF.behind??((aF.u||0)>5&&!aF.v&&!aF.w);if(bh)S.arms('F');S.part('coatB',skirt(.7,'B'));const LO=p.legOrder||['F','N'];if(!p.noLegs)for(const k of LO){S.part('boot'+k,S.leg[k].boot2);S.part('leg'+k,leg(k));}
    const far=()=>{S.arms('F');if(aF.v==='bot'){const h=S.arm.F.hand;S.botAt=h;if(!aF.no){S.part('bot',h);S.part('thru',h);}else if(S.left)S.left(S);S.part('thumb',S.arm.F.fn);S.part('fing',h);}};
    const und=aF.under??(!aF.late&&!aF.over);if(und&&!bh)far();S.part('neck',S.neck);S.part('vest',S.body);S.part('coatF',skirt(1,'F',780,920));S.part('coatN',skirt(1,'N',420,660));if(!und&&!aF.late&&!bh)far();if(!aN.late)S.arms('N');S.part('collar',S.neck);
    const op=f.open||0,jw=op*18;S.part('hairF',hd);S.part('burnF',hd);S.part('ear',hd);S.part('face',(x,y)=>{const w=sm(y,446,500)*sm(x,660,720);return hd(x,y+w*jw);});
    for(const [k,e]of[['N',{pc:[702,354],pr:[8.4,10],pk:[12,8],lw:6,flick:[-4,3,2,1],rim:4.4,white:'#fffdf8'}],['F',{pc:[794,354],pr:[7.6,9.6],pk:[8,8],lw:5.6,flick:[-1,1,3,2],rim:4.4,white:'#fffdf8'}]])S.eye(S.D.eyes[k],hd,cl((f.lid??0)*.86+.14),f.gaze||[0,0],e);
    S.line([[674,345],[684,334],[700,329],[716,331],[723,340]],hd,3.4);S.line([[773,338],[784,332],[798,332],[810,344]],hd,3.4);S.line([[773,322],[766,340],[770,354],[778,366]],hd,6);
    const mv=(x,y)=>hd(x,y+jw*.18);if(op>.07)mouth(S,mv,[706,460],[790,460],{open:op,wide:f.wide,smile:(f.smile??-.2)*.6,skin:'#f6c5a1'},{h:40,lw:6,sag:9,tick:0});else{const s=(f.smile??-.35)*16;S.line([[702,460-s*.55],[716,458-s*.1],[744,456+s*.6],[772,456+s*.4],[790,460-s*.4]],hd,5.4);}
    S.part('hair',hd);const br=f.brow||0,wr=f.worry||0;S.part('browN',(x,y)=>{const q=rot([x,y],[698,312],-wr*8);return hd(q[0],q[1]-br*13);});S.part('browF',(x,y)=>{const q=rot([x,y],[800,314],wr*8);return hd(q[0],q[1]-br*12);});
    if(aF.late)far();if(aN.late)S.arms('N');if(S.onTop)S.onTop(S,p);}});
B.bottle=(c,x,y,s,o={})=>{B.set(c,q=>{const r=rot(q,[1072,990],-13+(o.a||0),[0,0]);return[x+(o.dir||1)*r[0]*s,y+r[1]*s];},s);B.part('bot',(a,b)=>[a,b]);};return B;};
