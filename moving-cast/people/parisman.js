// the two doctors in Paris share one build: legs, coat in two panels that swing, waistcoat, two arms, a bearded head
module.exports=(K,g)=>{const {cl,mix,sm,rot,mouth}=K;g.draw=(S,p)=>{const hd=S.head,f=p.face||{},cs=p.coat||0,cy=p.coaty||0;
  const skirt=k=>(x,y)=>{const b=S.body(x,y),u=sm(y,960,1420);return[b[0]+u*u*(cs*k*26),b[1]-u*u*(Math.abs(cs*k)*5+cy*9)];},leg=k=>(x,y)=>{const b=S.body(x,y),l=S.leg[k].fn(x,y),w=sm(y,1050,1220);return[mix(b[0],l[0],w),mix(b[1],l[1],w)];};
  if((p.armF||{}).behind){S.arms('F');}S.part('coatB',skirt(.7));for(const k of(p.legOrder||['F','N'])){S.part('boot'+k,S.leg[k].boot2);S.part('leg'+k,leg(k));}
  const aF=p.armF||{},aN=p.armN||{};const far=()=>{if(p.preF)p.preF(S);S.arms('F');if(p.chalk&&!/^(give|gave|take|reach)F$/.test(p.armF&&p.armF.v)){const c=p.chalkQ||g.chalk;S.poly(c,S.arm.F.hand,'#f4f2ea');S.line(c.concat([c[0]]),S.arm.F.hand,6);S.line([c[1],[(c[1][0]+c[4][0])/2+2,(c[1][1]+c[4][1])/2+4],c[4]],S.arm.F.hand,3.4,'#9d9a90');}/* p.chalkQ: where the chalk is just then, in this hand's own drawing */};
  S.part('vest',S.body);S.part('neck',S.neck);S.part('coatF',skirt(1));if(!aF.over){if(!aF.behind)far();S.part('shF',S.body);}S.part('coatN',skirt(1));if(aF.over){far();S.part('shF',S.body);}if(!aN.late){S.arms('N');S.part('shN',S.body);}
  if(g.gold)S.line([[392,936],[420,950],[446,946],[462,920],[472,878]],S.body,6,'#c9a03c');
  const op=f.open||0,M=g.mouth,jw=op*17,jaw=(x,y)=>{const w=sm(y,M.jaw[0],M.jaw[1])*sm(x,320,390);return hd(x-w*jw*.1,y+w*jw);};S.part('head',jaw);
  for(const k of['N','F'])S.eye(S.D.eyes[k],hd,cl((f.lid??0)+.10),f.gaze||[0,0],{...g.eyes[k],low:f.low});
  for(const q of g.nose)S.line(q,hd,5.4);
  if(op>.07)mouth(S,(x,y)=>hd(x,y+jw*.12),M.L,M.R,{open:op,wide:f.wide,smile:(f.smile||0)*.5},{h:42,lw:5.4,sag:9,tick:0});else S.line(M.rest.map(([x,y],i)=>[x,y+(f.smile||0)*[-4,1,2,1,-4][i]]),hd,5);
  if(g.glasses){for(const [x,y,r]of[[395,306,31],[486,306,29]]){const o=[];for(let i=0;i<=26;i++){const a=i/26*2*Math.PI;o.push([x+r*Math.cos(a),y+r*.83*Math.sin(a)]);}S.line(o,hd,7.5,'#2a211b');S.line(o,hd,3,'#a58a55');}S.line([[425,297],[440,288],[457,298]],hd,6.4,'#2a211b');S.line([[515,318],[524,332],[523,400],[518,448],[508,494]].map(q=>q),(x,y)=>{const w=sm(y,360,490),a=hd(x,y),b=S.body(x,y);return[mix(a[0],b[0],w),mix(a[1],b[1],w)];},3.4,'#3a322a');}
  const br=f.brow||0,wr=f.worry||0,B=g.brow,bw=(Q,o,a)=>{const W=(x,y)=>{const q=rot([x,y],o,a);return hd(q[0],q[1]-br*12);};S.poly(Q,W,B.c);S.line(Q.concat([Q[0]]),W,4.4);};bw(B.N,B.cN,-wr*9);bw(B.F,B.cF,wr*9);
  if(aN.late){S.arms('N');S.part('shN',S.body);}if(S.onTop)S.onTop(S,p);};return g;};
