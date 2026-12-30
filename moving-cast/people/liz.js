// Lizzie Lewis, ten. Traced from masters/ep2/people/lizzie.png (+ -jug, -kettle). p.hold: 'jug' or 'kettle' (both hands on it); p.jug={full:0..1}; p.ks: size of the kettle (1.32 = Des's own at .33). p.skirt swings, p.braid swings
module.exports=K=>{const {cl,mix,sm,rot,mouth,sin}=K;return{art:'liz',J:{hip:[690,1010],top:640,neck:[686,580],neckY:[640,560],hipN:[574,1180],hipF:[750,1180],knee:[750,1370],ank:[748,1560],toe:[900,1650],heel:[706,1640],ny:44,legs:{N:{hip:[574,1180],knee:[572,1390],ank:[570,1590]},F:{hip:[750,1180],knee:[750,1360],ank:[748,1546]}},SN:[512,690],SF:[826,690]},
 arms:{armN:{E:[466,890],W:[462,1066],hand:88,ew:40,sew:[-30,90],parts:[['armN']]},armF:{E:[866,880],W:[896,1044],hand:82,ew:36,sew:[-30,80],parts:[['armF']]},jug:{E:[470,930],W:[620,1000],ew:40,sew:[-30,90],parts:[['jugN']]},ket:{E:[590,900],W:[800,940],ew:40,sew:[-30,90],parts:[['kN']]},reachF:{E:[918,838],W:[1062,716],hand:-35,ew:32,sew:[-30,80],parts:[['reachF']]},none:{E:[866,880],W:[896,1044],parts:[]}},
 draw(S,p){require('../soft')(S);const hd=S.head,f=p.face||{},J=S.J,sw=p.skirt||0,hold=p.hold;
  const push=require('./cloth')(S,1000,1420),skirt=(x,y)=>{const q=S.body(x,y),u=sm(y,950,1420),w=sm(x,480,860),h=push(x,y,'N',420,760)*(1-w)+push(x,y,'F',560,900)*w;return[q[0]+u*sw*30+h*.8,q[1]-u*Math.abs(sw)*6-Math.abs(h)*.08];};
  for(const k of(p.legOrder||['F','N'])){S.part('leg'+k,S.leg[k].fn);S.part('boot'+k,S.leg[k].boot2);}
  const br_=(o,a,b)=>(x,y)=>{const w=sm(y,o[1],o[1]+190),q=rot([x,y],o,(p.braid||0)*w),h=hd(x,y),c=S.body(...q);const m=.92*w;return[mix(h[0],c[0],m),mix(h[1],c[1],m)];};
  const O=p.ob||[0,0],kt=p.tilt||0,ks=p.ks||1;
  if(hold==='jug')S.part('jugE',(x,y)=>{const q=S.body(x,y);return[q[0]+O[0],q[1]+O[1]];});else if(hold==='kettle')S.part('kF',(x,y)=>{const u=sm(x,826,1000),q=S.body(x,y);return[q[0]+u*O[0]+u*(ks-1)*120,q[1]+u*O[1]-u*(ks-1)*294];});else if(!(p.armF||{}).over)S.arms('F');
  S.part('skirt',skirt);S.part('neck',S.neck);S.part('bodice',S.body);
  if(!hold&&(p.armF||{}).over)S.arms('F');
  S.part('braidF',br_([790,560]));
  if(hold==='jug'){const jp=(x,y)=>{const q=rot([x,y],[770,1060],kt),b=S.body(...q);return[b[0]+O[0],b[1]+O[1]];};S.jugAt=jp;S.part('jug',jp);if(S.onJug)S.onJug(S,p,jp);S.arms('N');}
  else if(hold==='kettle'){const kp=(x,y)=>{const q=rot([890+(x-890)*ks,962+(y-962)*ks],[890,962],kt),b=S.body(...q);return[b[0]+O[0],b[1]+O[1]];};S.ketAt=kp;S.part('ket',kp);const g=kp(1010,668);S.part('kH',(x,y)=>{const q=rot([x,y],[1010,668],kt);return[g[0]+q[0]-1010,g[1]+q[1]-668];});S.arms('N');}
  else if(!(p.armN||{}).late)S.arms('N');
  // head
  const op=f.open||0,jw=op*16;S.part('ear',hd);S.part('face',(x,y)=>{const w=sm(y,500,560)*sm(x,600,660);return hd(x,y+w*jw);});
  for(const [k,e]of[['N',{pc:[674,428],pr:[12.5,14.5],pk:[17,13],lw:7,flick:[-4,2,2,2],rim:3.6,white:'#fffdf8',hi:1}],['F',{pc:[802,428],pr:[11,14],pk:[12,13],lw:6.4,flick:[-1,2,4,2],rim:3.6,white:'#fffdf8',hi:1}]]){const l=cl((f.lid??0)+.10);S.eye(S.D.eyes[k],hd,l,f.gaze||[0,0],e);const y0=428+(l-.5)*(k==='N'?50:46)*(l<.95?1:.9);S.line(k==='N'?[[642,y0+6*(1-l)],[631,y0-2]]:[[826,y0+6*(1-l)],[835,y0-1]],hd,5);}
  mouth(S,(x,y)=>hd(x,y+jw*.2),[694,520],[768,520],{open:op,wide:f.wide,smile:f.smile??-.15},{h:34,lw:5.4,sag:11,tick:0});
  const hr=p.hair||0,hw=(x,y)=>{const w=sm(Math.hypot(x-690,y-400),170,300);const q=rot([x,y],[680,330],hr*w);return hd(q[0],q[1]);};S.part('hair',hw);S.part('braidN',br_([552,540]));
  const br=f.brow||0,wr=f.worry??.4;S.part('browN',(x,y)=>{const q=rot([x,y],[684,374],-wr*20+4);return hd(q[0],q[1]-br*13-wr*6);});S.part('browF',(x,y)=>{const q=rot([x,y],[806,372],wr*20-4);return hd(q[0],q[1]-br*13-wr*6);});
  if(!hold&&(p.armN||{}).late)S.arms('N');if(S.onTop)S.onTop(S,p);}};};
