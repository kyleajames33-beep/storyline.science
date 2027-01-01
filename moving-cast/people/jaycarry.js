// Jayden runs to the right with James under his near arm (Episode 4, scene 6). parts: build_jaycarry.py (jay-carry.png, jay-carry2.png)
// p={run:cycle, jay:{...}, james:{...}}. run: 1 = two steps (left and right); 0 and .5 are the two drawings, between them the legs go round on joints. bounce, his far arm and James's legs and arm follow the run by themselves (p.bounce:0 switches that off)
// STEP = metres the ground goes by in one cycle, so that the foot on the ground doesn't slide: x = x0 + STEP*run. ground y 1235, middle x 580, mu 900. p.biscuit:false = gone
const {Group,dots,sp,rot,sm,cl,mix,ang,len,limb}=require('./r1group');const YL='#c77c4e',LN='#8a4a2c',JL='#ee9f68';
const STEP=1.5;
const yface={gaze:[.8,0],part:'yhead',neckPart:'yneck',neck:[752,338],nk:[[740,402],[754,344]],lidCol:YL,under:[[[748,320],[800,370],[790,384],[762,404],[744,372],[738,346]],'#ac603e'],
 eyes:{N:{k:'yN',pc:[837,243],pr:[10.5,18],pk:[17,7],lw:6,ring:3.8,rim:3.4,hi:0},F:{k:'yF',pc:[906,242],pr:[6.4,13.5],pk:[4.5,5],lw:5.4,ring:3,rim:3,hi:0}},
 mouth:{L:[858,341],R:[908,323],h:40,lw:5.4,bow:13,sag:9,lip:LN},brows:[['ybN',[842,210],1],['ybF',[912,210],-1]]};
const jface={gaze:[.8,0],part:'jhead',neckPart:'jneck',neck:[728,722],nk:[[722,752],[734,722]],lidCol:JL,before:dots([[771,686,2.8],[782,688,2.3],[794,691,2.2],[803,689,2],[775,696,2.3],[787,697,2.2],[850,683,1.3],[850,691,1.1]]),
 eyes:{N:{k:'jN',pc:[796,662],pr:[7.6,11.4],pk:[9,6],lw:4.4,ring:2.8,rim:2.6,hi:1},F:{k:'jF',pc:[839,659],pr:[5.8,10.6],pk:[5,5],lw:4,ring:2.6,rim:2.4,hi:1}},
 mouth:{L:[802,705],R:[840,705],h:22,lw:3.6,bow:10,sag:7},brows:[['jbN',[786,628],-1],['jbF',[838,624],1]]};
// ------------------------------------------------ the legs. S hip, E knee, W ankle as drawn; sole: which way heel to toe points in the drawing
const D={nF:{S:[640,770],E:[897,790],W:[884,905],sole:-12},nB:{S:[560,745],E:[345,885],W:[220,1035],sole:66},fF:{S:[645,770],E:[903,782],W:[884,895],sole:-12},fB:{S:[560,760],E:[332,908],W:[210,1050],sole:68}};
// in between: the foot is on the ground from .12 to .5, then the heel comes up behind and the knee goes forward
const MID=[[.125,[632,765],[828,950],[780,1122],-2],[.25,[612,760],[768,978],[622,1122],0],[.375,[590,752],[640,1010],[462,1108],22],[.625,[572,748],[492,1000],[292,990],112],[.75,[600,755],[748,984],[562,1000],96],[.875,[624,764],[870,882],[752,1012],36]];
const keys=s=>[[0,D[s+'F'].S,D[s+'F'].E,D[s+'F'].W,-12],MID[0],MID[1],MID[2],[.5,D[s+'B'].S,D[s+'B'].E,D[s+'B'].W,D[s+'B'].sole],MID[3],MID[4],MID[5]];
const K={n:keys('n'),f:keys('f')},cr=(a,b,c,d,t)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t);
function leg(s,u){u=((u%1)+1)%1;const L=K[s],i=Math.floor(u*8)%8,t=u*8-Math.floor(u*8),q=k=>L[(i+k+8)%8],pt=n=>[0,1].map(c=>cr(q(-1)[n][c],q(0)[n][c],q(1)[n][c],q(2)[n][c],t)),sole=cr(q(-1)[4],q(0)[4],q(1)[4],q(2)[4],t);
 const back=u>=.42&&u<.8,part=s+(back?'B':'F'),A=D[part],S=pt(1),W=pt(3);let E=pt(2);return{part,A,S,E,W,sole};}
const near0=a=>{while(a>180)a-=360;while(a<-180)a+=360;return a;};
class JayCarry extends Group{constructor(){super({art:'jaycarry',mid:580,sole:1235,mu:900,grip:{o:[0,0]},
 who:{jay:{u:1,hip:[560,720],up:[.5,-.866],top:330,lift:[0,-1],breath:4,heads:{front:yface},headWith:.2,arms:{F:{part:'yarmF',S:[800,455],E:[925,512],W:[1030,375],ew:36,sew:[0,50]},N:{part:'yarmN',S:[560,430],E:[475,530],W:[500,760],plant:true,on:(x,y,m,S)=>S.m.james.body(x,y),ew:44,sew:[40,80]}}},
  james:{u:.6,hip:[480,720],body(S,p){const X=p.x||0,Y=p.y||0,a=p.chest||0;return(x,y)=>{const q=rot([x,y],[500,760],a*.6);return[q[0]+X,q[1]+Y];};},heads:{front:jface},headWith:0,arms:{F:{part:'jarmF',S:[768,790],E:[764,850],W:[762,905],ew:20,sew:[-10,20]},N:{part:'jarmN',S:[640,735],E:[720,775],W:[862,760],ew:34,sew:[-20,30]}}}},
 order(S,{jay:y,james:a},p){const u=p.run||0,q=(p.james||{}).leg||{};
  const one=s=>{const g=leg(s,s==='n'?u+.5:u),ph=(((s==='n'?u+.5:u)%1)+1)%1,X=p.jay.x||0,Y=p.jay.y||0,gr=sm(ph,.06,.14)*(1-sm(ph,.5,.6)),S0=[g.S[0]+X,g.S[1]+Y],E=[g.E[0]+X,g.E[1]+Y*(1-.5*gr)],W=[g.W[0]+X*(1-gr),g.W[1]+Y*(1-gr)];
   // the shorts hang from the hip, which stays with the body; the foot turns at the ankle as one stiff piece
   const f=limb(g.A,{S:S0,E,W,h:0},S.still0,{ew:42,sew:[-20,150]}),h=near0(g.sole-g.A.sole-(ang(E,W)-ang(g.A.E,g.A.W))),d=g.part[1]==='F'?[.45,.89]:[-.64,.77],F=(x,y)=>{const l=f(x,y),v=g.part[1]==='F'?Math.max(sm((x-g.A.W[0])*.3+(y-g.A.W[1])*.95,-22,26),sm(x,g.A.W[0]+4,g.A.W[0]+34)*sm(y,g.A.W[1]-62,g.A.W[1]-34)):sm((x-g.A.W[0])*d[0]+(y-g.A.W[1])*d[1],-22,26);if(!v)return l;const r=rot(l,W,h);return[mix(l[0],r[0],v),mix(l[1],r[1],v)];},M=(t)=>[mix(S0[0],E[0],t),mix(S0[1],E[1],t)];
   for(const [col,lw]of[['#1a1512',112],['#5a4134',96]]){S.c.strokeStyle=S.tint(col);S.c.lineWidth=lw*S.s;S.c.lineCap='round';S.c.beginPath();for(const t of[.04,.3]){const v=S.T(M(t));t<.1?S.c.moveTo(...v):S.c.lineTo(...v);}S.c.stroke();}S.part(g.part,F);};
  S.still0=(x,y)=>[x+(p.jay.x||0),y+(p.jay.y||0)];
  one('f');y.arm('F');S.part('ytorso',y.body);y.neckOn();y.headOn();one('n');
  a.arm('F');const lg=(x,v)=>{const b=a.body(x,v),o=a.body(390,715),w=1-sm(x,250,400),r=rot(b,o,(q.N||0)*w);return r;};S.part('jlegs',lg);S.part('jbr',lg);a.neckOn();S.part('jbody',a.body);a.headOn();if(p.biscuit!==false)S.part('bisc',a.calc('N'));a.arm('N');y.arm('N');}});}
 draw(c,p,T,s){const u=p.run||0,k=p.bounce??1,w=4*Math.PI*u,n=Math.cos,g=(o,d)=>{const r={...d,...o};for(const z in d)if(typeof d[z]==='number'&&o&&typeof o[z]==='number')r[z]=d[z]+o[z];return r;},J=p.jay||{},I=p.james||{};
  // lowest when a foot is under him, highest when both are in the air
  const Y=k*13*(1-n(w)),lag=k*13*(1-n(w-.9)),pump=Math.sin(2*Math.PI*u+.6);
  const arm={F:g((J.arm||{}).F,{u:-7*k*pump,f:-9*k*pump}),N:(J.arm||{}).N||{}},ja=I.arm||{};
  const q={...p,jay:g({...J,arm},{y:Y,chest:k*1.2*n(w-.5),head:-k*1.4*n(w-1)}),james:g({...I,arm:{F:g(ja.F,{u:k*9*Math.sin(w-1.6)}),N:g(ja.N,{u:-k*1.4*n(w-1.4)})},leg:{N:((I.leg||{}).N||0)+k*4*Math.sin(w-1.8)}},{y:mix(Y,lag,.6),head:k*2.2*n(w-1.8)})};
  return super.draw(c,q,T,s);}}
const jayCarry=()=>new JayCarry();
module.exports={jayCarry,JayCarry,STEP};
