// The Reverend Henry Whitehead, traced from masters/ep2/people/white.png and its pose sheets (build_white8.py). Every arm is whole, from the drawing where he has it like that.
// armN: down (white) | flatN: hand down flat in front of him, on a table or a book (white-sit)
// armF: down (white) | knock: fist up (white-knock) | list: holds the paper (white-list) | low: hanky, lowered (white-down) | hanky: over his nose (white-hanky) | flat: the other hand flat (white-sit)
//   | frame: his hand round the edge of something flat; B.hold=(S,H)=>... draws it between his palm and his fingers, H(x,y) = the paper's own place in white-list.png (its right edge runs 1100,640 to 1100,770)
//   | count, hank: NOT whole arms (a hand from the sheets on his sleeve). On the wanted list; don't use them again
// raised arms come out from behind the edge of the coat, as drawn. p.armF.over = in front. p.scarf: winter scarf
module.exports=K=>{const {cl,mix,sm,rot,mouth}=K;const SN=[480,640],SF=[842,640];
return {art:'white',J:{ny:34,hip:[650,1100],top:600,neck:[668,520],neckY:[560,480],hipN:[562,1110],hipF:[742,1110],knee:[740,1400],ank:[736,1600],toe:[900,1680],heel:[684,1670],
  legs:{N:{hip:[562,1110],knee:[556,1420],ank:[548,1640],toes:0},F:{hip:[742,1110],knee:[740,1400],ank:[736,1606],toes:0}},SN,SF},
  arms:{flatN:{E:[400,880],W:[570,1060],hand:20,ew:44,sew:[-40,110],parts:[['armNt']]},armN:{E:[418,850],W:[436,1075],hand:85,ew:44,sew:[-40,110],parts:[['armN']]},armF:{E:[888,850],W:[922,1048],hand:80,ew:38,sew:[-40,90],pad:[40,'#28282d'],parts:[['armF']]},
    pencN:{E:[520,890],W:[790,752],hand:-27,ew:46,sew:[-40,110],parts:[['pencN']]},count:{E:[930,810],W:[1040,610],hand:-70,ew:44,sew:[-40,90],parts:[['armFq']]},cntN:{E:[400,900],W:[670,800],hand:-25,ew:50,sew:[-40,130],parts:[['cntN']]},cntF:{E:[950,900],W:[950,780],hand:-80,ew:30,sew:[-40,120],parts:[['cntS','body'],['cntF']]},fix:{E:[985,700],W:[1050,500],hand:-70,ew:48,sew:[-50,100],parts:[['fixF']]},knock:{E:[930,810],W:[1040,610],hand:-70,ew:44,sew:[-40,90],parts:[['armFk']]},flat:{E:[892,860],W:[930,1010],hand:80,ew:38,sew:[-40,90],parts:[['armFt']]},frame:{E:[905,850],W:[1090,740],hand:-20,ew:44,sew:[-40,90],parts:[['armFg']]},list:{E:[905,850],W:[1000,770],ew:44,sew:[-40,90],parts:[['armFl']]},low:{E:[930,870],W:[1020,770],hand:-60,ew:44,sew:[-40,90],parts:[['armFd']]},hank:{E:[888,850],W:[922,1048],hand:80,ew:38,sew:[-40,90],pad:[40,'#28282d'],parts:[['armFw']]},hanky:{E:[940,790],W:[850,570],hand:-130,ew:44,sew:[-40,90],parts:[['armFh']]}},
  draw(S,p){const hd=S.head,f=p.face||{},cs=p.coat||0,cy=p.coaty||0;
    // the skirts swing after him, and a knee that comes forward or goes back takes the cloth in front of it along
    const LG=S.J.legs,kn=k=>S.leg[k].kn[0]-S.body(...LG[k].hip)[0]-(LG[k].knee[0]-LG[k].hip[0]),kN=p.noLegs?0:kn('N'),kF=p.noLegs?0:kn('F');
    const skirt=(k,q=0,x0,x1)=>(x,y)=>{const b=S.body(x,y),u=sm(y,1010,1390),w=x0===undefined?.5:sm(x,x0,x1),push=u*(Math.max(0,q)*mix(.12,.60,w)+Math.min(0,q)*mix(.55,.10,w));return[b[0]+u*u*(cs*k*24)+push,b[1]-u*u*(Math.abs(cs*k)*6+cy*10)-Math.abs(push)*.10];};
    const leg=k=>(x,y)=>{const b=S.body(x,y),l=S.leg[k].fn(x,y),w=sm(y,1100,1230);return[mix(b[0],l[0],w),mix(b[1],l[1],w)];};
    const aF=p.armF||{},aN=p.armN||{},late=aF.late||aF.v==='hanky',uF=!aF.over&&!late&&(aF.under||!/^(count|hank|cntF)$/.test(aF.v||''));
    const far=()=>{S.arms('F');if(aF.v==='frame'){if(S.hold)S.hold(S,S.arm.F.hand);S.part('gripf',S.arm.F.hand);}};
    if(aF.behind)far();S.part('coatB',skirt(.7,(kN+kF)*.35));const LO=p.legOrder||['F','N'];if(!p.noLegs)for(const k of LO){S.part('boot'+k,S.leg[k].boot2);S.part('leg'+k,leg(k));}
    if(uF&&!aF.behind)far();S.part('coatF',skirt(1,kF,780,890));S.part('coatN',skirt(1,kN,430,730));S.part('bands',S.body);if(!uF&&!late&&!aF.behind)far();if(!aN.late)S.arms('N');S.part('neck',S.neck);S.part('collar',S.neck);
    const op=f.open||0,jw=op*20,h=p.hair||0,hr=(x,y)=>{const w=sm(Math.hypot(x-690,y-330),120,260),q=rot([x,y],[680,280],h*w);return hd(q[0],q[1]);};
    if(p.scarf)S.part('scarf',(x,y)=>{const a=S.neck(x,y),u=sm(y,600,860);return[a[0]+u*(p.scarfx||0),a[1]];});
    S.part('face',(x,y)=>{const w=sm(y,428,476)*sm(x,600,660);return hd(x,y+w*jw*.8);});
    for(const [k,e]of[['N',{pc:[690,342],pr:[8,10],pk:[12,10],lw:5,flick:[-3,2,3,1],rim:4,white:'#fffdf8'}],['F',{pc:[774,341],pr:[7.4,10],pk:[8,10],lw:5.6,flick:[-1,1,3,2],rim:4,white:'#fffdf8'}]])S.eye(S.D.eyes[k],hd,cl((f.lid??0)+.02),f.gaze||[0,0],e);
    S.line([[749,312],[746,332],[752,352],[759,365]],hd,5.4);
    const mv=(x,y)=>hd(x,y+jw*.15);if(op>.07)mouth(S,mv,[676,434],[764,442],{open:op,wide:f.wide,smile:(f.smile||0)*.6,skin:'#fbc6a6'},{h:42,lw:6,sag:9,tick:0});else{const s=(f.smile??.1)*13;S.line([[670,440-s*.5],[680,438-s*.2],[706,441+s*.8],[734,444+s],[765,441+s*.2]],hd,5);}
    S.part('hair',hr);S.part('ear',hd);const br=f.brow||0,wr=f.worry||0;S.part('browN',(x,y)=>{const q=rot([x,y],[682,290],-wr*9);return hd(q[0],q[1]-br*14);});S.part('browF',(x,y)=>{const q=rot([x,y],[782,290],wr*9);return hd(q[0],q[1]-br*13);});
    if(late)far();if(aN.late)S.arms('N');if(S.onTop)S.onTop(S,p);}};};
