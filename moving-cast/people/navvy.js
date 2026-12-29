// the London workman, traced from masters/ep2/people/workman.png. p.hold(S) draws what is in his two fists (needs the crowbar arms). p.look: 2 = the other bloke
module.exports=K=>{const {cl,mix,sm,rot,mouth}=K;const SN=[392,690],SF=[884,690];const TWO={'#86592f':'#5b6270','#5f3d20':'#3f4552','#a3754a':'#7b8494','#4a5a33':'#7a4a34','#36432a':'#573222','#5d6e42':'#91593f','#b8392c':'#3f6a86','#8c2820':'#2c4c62','#d25a45':'#5f8ca8','#6e4322':'#3a3230','#4a2c15':'#262020','#7a5433':'#5f5a50','#5a3b22':'#454138','#947049':'#7c766a'};
return {art:'navvy',TWO,J:{ny:30,hip:[580,1080],top:600,neck:[640,560],neckY:[620,500],hipN:[486,1100],hipF:[728,1100],knee:[762,1440],ank:[746,1716],toe:[960,1830],heel:[676,1812],
  legs:{N:{hip:[486,1100],knee:[430,1450],ank:[392,1746],toes:0},F:{hip:[728,1100],knee:[768,1440],ank:[746,1716],toes:0}},SN,SF},
  // hanging (default): the brewer's own hanging arm in his colours. waveF: the old man's raised arm. barN + barF: as he is drawn, both hands on a crowbar (build_navvy9.py)
  arms:{armN:{E:[326,921],W:[341,1106],hand:86,ew:46,sew:[-30,110],parts:[['armN']]},armF:{E:[931,926],W:[918,1108],hand:94,ew:44,sew:[-30,110],parts:[['armF']]},waveF:{E:[956,892],W:[1096,718],hand:-50,ew:40,sew:[-20,90],parts:[['waveF']]},
    barN:{E:[272,930],W:[440,872],hand:0,ew:46,sew:[-40,110],parts:[['barN']]},barF:{E:[904,952],W:[872,1120],hand:110,ew:42,sew:[-40,90],parts:[['barF']]}},
  // anything held (p.hold) goes in his two fists: the crowbar arms
  fists(S,p){if(!p.hold||(p.armN||{}).v||(p.armF||{}).v)return p;p={...p,armN:{...(p.armN||{}),v:'barN'},armF:{...(p.armF||{}),v:'barF'}};S.pose(p);return p;},
  far(S,p){const v=(p.armF||{}).v;return v!=='barF';},
  near(S,p){S.arms('N');if((p.armN||{}).v==='barN'){if(p.hold)p.hold(S);else S.part('bar',S.body);S.part('barNh',S.arm.N.fn);}else S.within([[370,540],[520,530],[520,770],[488,770],[470,700],[452,650],[424,606]],S.body,()=>S.part('vestN',S.body));},
  draw(S,p){const g=S.cfg;p=g.fists(S,p);const hd=S.head,f=p.face||{};const leg=k=>(x,y)=>{const b=S.body(x,y),l=S.leg[k].fn(x,y),w=sm(y,1080,1260);return[mix(b[0],l[0],w),mix(b[1],l[1],w)];};
    for(const k of p.legOrder||['F','N']){S.part('boot'+k,S.leg[k].boot2);S.part('leg'+k,leg(k));}
    const back=g.far(S,p);if(back&&!(p.armF||{}).late)S.arms('F');S.part('shirt',S.body);S.part('vestF',S.body);S.part('vestN',S.body);if(!(p.armN||{}).late)g.near(S,p);if(!back)S.arms('F');
    const op=f.open||0,jw=op*20;S.part('scarfB',S.neck);S.part('hair',hd);S.part('ear',hd);S.part('face',(x,y)=>{const w=sm(y,470,540)*sm(x,570,650);return hd(x,y+w*jw);});
    for(const [k,e]of[['N',{pc:[676,374],pr:[9,12],pk:[13,11],lw:6,flick:[-3,2,3,1],rim:4.4,white:'#fffdf8'}],['F',{pc:[776,374],pr:[8.4,12],pk:[11,11],lw:5.6,flick:[-1,1,3,2],rim:4.4,white:'#fffdf8'}]])S.eye(S.D.eyes[k],hd,cl((f.lid??0)+.02),f.gaze||[0,0],e);
    S.line([[752,350],[749,370],[756,388],[766,400]],hd,5);mouth(S,(x,y)=>hd(x,y+jw*.15),[650,466],[776,484],{open:op,wide:f.wide,smile:f.smile??.6},{h:44,lw:6,sag:20});S.part('nose',hd);
    const br=f.brow||0,wr=f.worry||0;S.part('browN',(x,y)=>{const q=rot([x,y],[668,316],-wr*9);return hd(q[0],q[1]-br*14);});S.part('browF',(x,y)=>{const q=rot([x,y],[790,320],wr*9);return hd(q[0],q[1]-br*13);});S.part('fringe',hd);S.part('cap',(x,y)=>{const q=rot([x,y],[640,290],p.cap||0);return hd(q[0],q[1]-(p.capy||0));});S.part('scarf',S.neck);
    if((p.armN||{}).late)g.near(S,p);if(back&&(p.armF||{}).late)S.arms('F');if(S.onTop)S.onTop(S,p);}};};
