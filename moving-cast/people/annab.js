// Anna standing with her baby on her hip (vienna/anna-baby.png), facing right
module.exports=K=>{const {cl,mix,sm,rot,mouth,sin}=K,ONE=require('./babyone')(K);return{      // p.baby.one: the child a year on (babyone.js) instead of the wrapped one
 art:'annab',J:{ny:20,hip:[480,1070],top:590,neck:[530,600],neckY:[620,560],hipN:[360,1400],hipF:[620,1400],knee:[620,1620],ank:[620,1740],toe:[800,1880],heel:[550,1860],legs:{N:{hip:[360,1400],knee:[352,1560],ank:[345,1700]},F:{hip:[620,1400],knee:[614,1540],ank:[610,1680]}},SN:[230,820],SF:[690,770]},
 arms:{armN:{E:[230,1000],W:[400,1040],parts:[]},armF:{E:[830,960],W:[975,770],hand:-12,ew:44,sew:[-30,70],parts:[['armF']]}},
 draw(S,p){const hd=S.head,f=p.face||{},J=S.J,sw=p.skirt||0,b=p.baby||{};
  for(const k of['F','N'])S.part('boot'+k,S.leg[k].boot2);S.part('skirt',(x,y)=>{const q=S.body(x,y),u=sm(y,1050,1650);return[q[0]+u*sw*30,q[1]-u*Math.abs(sw)*4];});
  const hr=p.hair||0;if(!(p.armF||{}).over)S.arms('F');S.part('body',S.body);if((p.armF||{}).over)S.arms('F');
  const op=f.open||0,jw=op*16;S.part('head',(x,y)=>{const w=sm(y,480,560)*sm(x,480,540);const h=sm(Math.hypot(x-560,y-420),200,330);const q=rot([x,y],[540,330],hr*h);return hd(q[0],q[1]+w*jw);});
  for(const [k,e]of[['N',{pc:[540,408],pr:[14,18],pk:[14,10],lw:7,flick:[-9,4,5,2],hi:1,rim:3.4}],['F',{pc:[646,406],pr:[12,17],pk:[10,10],lw:6.4,flick:[-2,2,10,-2],hi:1,rim:3.4}]])S.eye(S.D.eyes[k],hd,cl(f.lid||0),f.gaze||[0,0],e);
  mouth(S,(x,y)=>hd(x,y+jw*.2),[552,496],[634,504],{open:op,wide:f.wide,smile:f.smile},{h:38,lw:5.4,sag:12});
  const br=f.brow||0,wr=f.worry||0;S.line([[508,352],[530,342],[556,338],[572,340]].map(q=>rot(q,[540,342],-wr*10)).map(q=>[q[0],q[1]-br*10]),hd,9,'#7a3a1e');S.line([[634,336],[650,334],[668,340],[676,348]].map(q=>rot(q,[655,340],wr*10)).map(q=>[q[0],q[1]-br*10]),hd,8,'#7a3a1e');
  const bb=(x,y)=>S.body(x,y+(b.y||0)),braid=(o=0)=>S.part('braid',(x,y)=>{const w=sm(y,480,700),q=rot([x,y],[380,500],(p.braid||0)*w);const a=hd(x,y),c=S.body(q[0]+o*w,q[1]);return[mix(a[0],c[0],w*.8),mix(a[1],c[1],w*.8)];}),bline=o=>S.line([[350,608],[362,630],[392,665],[420,699],[432,722],[450,742],[468,762],[476,744],[477,714]],(x,y)=>{const w=sm(y,480,700),q=rot([x,y],[380,500],(p.braid||0)*w),a=hd(x,y),c=S.body(q[0]+o*w,q[1]);return[mix(a[0],c[0],w*.8),mix(a[1],c[1],w*.8)];},7);
  if(b.one){/* what the wrapped one was hiding */S.poly([[440,600],[330,606],[236,668],[226,742],[236,790],[330,850],[420,830],[500,790],[520,700],[480,640]],S.body,'#a8332c');S.poly([[290,834],[345,824],[420,826],[500,800],[520,830],[500,960],[330,960],[296,900]],S.body,'#5f7fa3');S.line([[330,836],[345,834],[380,836],[430,825],[466,808],[506,799]],S.body,9);braid(34);bline(34);ONE.body(S,bb,b);S.part('armN',bb);ONE.front(S,bb,b);ONE.head(S,bb,b);if(S.onTop)S.onTop(S,p);return;}
  S.part('baby',bb);const bh=(x,y)=>{const q=rot([x,y],[350,790],b.head||0);return bb(q[0]+(b.hx||0),q[1]+(b.hy||0));};S.part('babyhead',bh);if(b.blink>.5){for(const [x,y]of[[348,748],[420,724]]){S.poly([[x-22,y-20],[x+20,y-22],[x+22,y+18],[x-20,y+20]],bh,'#fbc39c');S.line([[x-16,y],[x,y+7],[x+15,y-2]],bh,5);}}
  braid();
  S.part('armN',bb);if(S.onTop)S.onTop(S,p);}};};
