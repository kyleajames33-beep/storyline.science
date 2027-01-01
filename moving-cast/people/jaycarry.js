// Jayden runs to the right with James under his near arm (Episode 4, scene 6). parts: build_jaycarry.py (jay-carry.png); legs: people/jayrun.js
// p={k, lift, jay:{...}, james:{...}}. p.k = steps done so far, as in jayrun.js: whole numbers as drawn, between them the legs run on joints. his bounce, his far arm, James's head, legs and hanging arm follow by themselves (p.lift 0..1, default 1)
// const a=jayCarryAt(t,{t0,x0,m,dir,rate:2.7}); put(c,P,{k:a.k,jay:{face},james:{face}},{x:a.x,y,m,dir}): no foot slides (one step = jayCarry.stepM = 1.23 m). ground y 1349, middle x 575, mu 968. p.biscuit:false = gone
const {Group,dots,sp,rot,sm,cl,mix,cos,sin}=require('./r1group');const YL='#c77c4e',LN='#8a4a2c',JL='#ee9f68';
const {jayRun}=require('./jayrun');
const yface={gaze:[.8,0],part:'yhead',neckPart:'yneck',neck:[752,338],nk:[[740,402],[754,344]],lidCol:YL,under:[[[748,320],[800,370],[790,384],[762,404],[744,372],[738,346]],'#ac603e'],
 eyes:{N:{k:'yN',pc:[837,243],pr:[10.5,18],pk:[17,7],lw:6,ring:3.8,rim:3.4,hi:0},F:{k:'yF',pc:[906,242],pr:[6.4,13.5],pk:[4.5,5],lw:5.4,ring:3,rim:3,hi:0}},
 mouth:{L:[858,341],R:[908,323],h:40,lw:5.4,bow:13,sag:9,lip:LN},brows:[['ybN',[842,210],1],['ybF',[912,210],-1]]};
const jface={gaze:[.8,0],part:'jhead',neckPart:'jneck',neck:[728,722],nk:[[722,752],[734,722]],lidCol:JL,before:dots([[771,686,2.8],[782,688,2.3],[794,691,2.2],[803,689,2],[775,696,2.3],[787,697,2.2],[850,683,1.3],[850,691,1.1]]),
 eyes:{N:{k:'jN',pc:[796,662],pr:[7.6,11.4],pk:[9,6],lw:4.4,ring:2.8,rim:2.6,hi:1},F:{k:'jF',pc:[839,659],pr:[5.8,10.6],pk:[5,5],lw:4,ring:2.6,rim:2.4,hi:1}},
 mouth:{L:[802,705],R:[840,705],h:22,lw:3.6,bow:10,sag:7},brows:[['jbN',[786,628],-1],['jbF',[838,624],1]]};
// the whole body goes up and down with the hips (the same as in jayrun.js)
const hipY=(k,a)=>17*(1-cos(2*Math.PI*k))*a;
class JayCarry extends Group{constructor(){super({art:'jaycarry',mid:575,sole:1349,mu:968,grip:{o:[0,0]},
 who:{jay:{u:1,hip:[560,720],up:[.5,-.866],top:330,lift:[0,-1],breath:4,heads:{front:yface},headWith:.2,arms:{F:{part:'yarmF',S:[800,455],E:[925,512],W:[1030,375],ew:36,sew:[0,50]},N:{part:'yarmN',S:[560,430],E:[475,530],W:[500,760],plant:true,on:(x,y,m,S)=>S.m.james.body(x,y),ew:44,sew:[40,80]}}},
  james:{u:.6,headK:1.1,hip:[480,720],body(S,p){const X=p.x||0,Y=p.y||0,a=p.chest||0;return(x,y)=>{const q=rot([x,y],[500,760],a*.6);return[q[0]+X,q[1]+Y];};},heads:{front:jface},headWith:0,arms:{F:{part:'jarmF',S:[768,790],E:[764,850],W:[762,905],ew:20,sew:[-10,20]},N:{part:'jarmN',S:[640,735],E:[720,775],W:[862,760],ew:34,sew:[-20,30]}}}},
 order(S,{jay:y,james:a},p){const q=(p.james||{}).leg||{};
  // his legs: people/jayrun.js, on the same page, 45 lower (his back is longer in this drawing)
  const r=S.run;r.set(S.c,q=>S.T([q[0],q[1]+45]),S.s);r.tint=S.tint;r.still=(x,y)=>[x,y];r.g.legs(r,{k:p.k||0,lift:p.lift??1,x:p._x||0,y0:p._y||0});
  y.arm('F');S.part('ytorso',y.body);y.neckOn();y.headOn();
  a.arm('F');const lg=(x,v)=>{const b=a.body(x,v),o=a.body(390,715),w=1-sm(x,250,400),r=rot(b,o,(q.N||0)*w);return r;};S.part('jlegs',lg);S.part('jbr',lg);a.neckOn();S.part('jbody',a.body);a.headOn();if(p.biscuit!==false)S.part('bisc',a.calc('N'));a.arm('N');y.arm('N');}});this.run=jayRun();}
 draw(c,p,T,s){const k=p.k||0,l=p.lift??1,w=2*Math.PI*k,n=Math.cos,g=(o,d)=>{const r={...d,...o};for(const z in d)if(typeof d[z]==='number'&&o&&typeof o[z]==='number')r[z]=d[z]+o[z];return r;},J=p.jay||{},I=p.james||{};
  // James hangs a little behind every bounce: he comes down after Jayden and up after him
  const Y=hipY(k,l),lag=hipY(k-.12,l),pump=sin(Math.PI*k+.5);
  const ja=I.arm||{},arm={F:g((J.arm||{}).F,{u:-6*l*pump,f:-8*l*pump}),N:(J.arm||{}).N||{}};
  const q={...p,_x:J.x||0,_y:J.y||0,jay:g({...J,arm},{y:Y,chest:1.3*l*sin(w),head:-1.1*l*sin(w)}),james:g({...I,arm:{F:g(ja.F,{u:l*9*sin(w-1.6)}),N:g(ja.N,{u:-l*1.4*n(w-1.4)})},leg:{N:((I.leg||{}).N||0)+l*4*sin(w-1.8)}},{x:J.x||0,y:mix(Y,lag,.55)+(J.y||0),head:l*2.2*n(w-1.8)})};
  return super.draw(c,q,T,s);}}
const jayCarry=()=>new JayCarry();jayCarry.stepM=jayRun.stepM;
// where they are t seconds into the run: {x,k}, no foot slides. as jayRunAt
const jayCarryAt=(t,{t0=0,x0=0,m=300,dir=1,rate=2.7,k0=0})=>{const k=Math.max(0,t-t0)*rate;return{x:x0+dir*m*jayCarry.stepM*k,k:k+k0};};
module.exports={jayCarry,jayCarryAt,JayCarry};
