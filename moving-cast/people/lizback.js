// Lizzie from behind, three-quarter back view, traced from masters/ep2/people/lizzie-back.png and lizzie-back-jug.png (build_lizback.py). Drawn facing away to the right, like everyone; dir -1 = away to the left
// p.hold:'jug' = both arms round it (p.ob moves the jug and arms). 'grip' = the same two drawn arms without the jug, her right hand closed: for a pump handle (S.gripAt = the inside of that hand; p.gripped(S) draws what she holds, between her arms). otherwise armR / armL hang on joints. p.legs: where each ankle is (one boot, drawn flat, does for both feet). p.skirt, p.braid swing
module.exports=K=>{const {cl,mix,sm,rot}=K,AK=[738,1440];return{art:'lizback',J:{hip:[625,1010],top:600,neck:[626,560],neckY:[600,540],hipN:[512,1130],hipF:[738,1130],knee:[738,1290],ank:AK,toe:[860,1560],heel:[700,1580],ny:6,legs:{N:{hip:[512,1130],knee:[512,1290],ank:[512,1446]},F:{hip:[738,1130],knee:[738,1290],ank:AK}},SN:[500,668],SF:[768,660]},
 arms:{armN:{E:[442,830],W:[430,978],hand:95,ew:36,sew:[-30,80],parts:[['armL']]},armF:{E:[836,836],W:[874,980],hand:72,ew:36,sew:[-30,80],parts:[['armR']]},roundR:{E:[900,770],W:[1035,725],hand:-15,ew:36,sew:[-30,80],parts:[['roundR']]}},
 draw(S,p){const hd=S.head,O=p.ob||[0,0],sw=p.skirt||0,L=p.legs,up=k=>Math.max(0,S.J.legs[k].ank[1]-L[k].y+(p.y||0));
  const jp=(x,y)=>{const b=S.body(x,y);return[b[0]+O[0],b[1]+O[1]];},hold=p.hold==='jug'||p.hold==='grip';S.jugAt=jp;S.gripAt=jp(900,792);
  if(hold){if(p.hold==='jug')S.part('jug',jp);S.part('jugL',S.body);if(p.gripped)p.gripped(S);}else if(!(p.armN||{}).over&&!(p.armN||{}).skip)S.arms('N');
  // the hem rides up over a knee that is lifted
  const uN=Math.min(70,up('N')*.24),uF=Math.min(70,up('F')*.24),skirt=(x,y)=>{const b=S.body(x,y),u=sm(y,900,1330),w=sm(x,470,780);return[b[0]+u*sw*28,b[1]-u*u*(mix(uN,uF,w)+Math.abs(sw)*5)];};
  for(const k of(p.legOrder||['F','N'])){const f=L[k],h=S.body(...S.J.legs[k].hip),a=Math.atan2(f.x-h[0],Math.max(60,f.y-h[1]))*-180/Math.PI*.8;S.part('sock',(x,y)=>rot([x,y],AK,cl(a,-24,24)+(f.a||0)*.35,[f.x,f.y]));S.part('boot',(x,y)=>rot([x,y],AK,f.a||0,[f.x,f.y]));}
  S.part('neck',S.neck);S.part('bodice',S.body);S.part('skirt',skirt);
  if(hold)S.part('jugR',(x,y)=>{const w=sm(x,800,880)*sm(y,700,800),b=S.body(x,y);return[b[0]+O[0]*w,b[1]+O[1]*w];});else if(!(p.armF||{}).skip)S.arms('F');
  S.part('head',hd);const br=(o,k)=>(x,y)=>{const w=sm(y,o[1],o[1]+190),q=rot([x,y],o,(p.braid||0)*w*k),h=hd(x,y),c=S.body(...q),m=.9*w;return[mix(h[0],c[0],m),mix(h[1],c[1],m)];};S.part('plaitL',br([528,506],1));S.part('plaitR',br([682,508],.8));
  if(!hold&&(p.armN||{}).over)S.arms('N');if(S.onTop)S.onTop(S,p);}};};
