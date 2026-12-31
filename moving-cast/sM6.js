// Episode 3, scene 6: Dessert. Des's kitchen at night, dinner, Mary counts the houses, and the ice cream lands on the table
const E=require('./ep3'),{cam,cl,mix,sm,sin,cos,K:T,put,rot}=E,{lit}=require('./light'),S=require('./stage'),S3=require('./set3');
const Kt=require('./places/kitchen'),{pie}=require('./pie36'),{plate,potatoes}=require('./dinner6'),{dessert,spoon,spoonAt}=require('./dessert');
const C1=Kt.close('night'),C2=Kt.close('night');C2.A=new S3.Art3('deskitcnT');let C=C1;      // C2: thinner lines for the close pictures
const {sp}=require('./twin');
const {mary:maryStand}=require('./people/marystand'),{maryBust,count}=require('./people/marybust'),{moalaFinger}=require('./people/moalafinger'),{moalaSit}=require('./people/moalasit'),{jayTable}=require('./people/jaytable'),{desTable}=require('./people/destable'),{mateStand}=require('./people/matestand');
const ma=maryStand(),mb=maryBust(),mf=moalaFinger(),ms=moalaSit(),jt=jayTable(),dt=desTable(),mate=mateStand(),MT=require('./people/matestand');
// in the last shot Des has the dessert spoon in his fist instead of the fork
for(const o of[dt,jt])for(const k of['part','poly','line','eye','within']){const f=o[k].bind(o);o[k]=(n,...r)=>o.solo&&!(k==='part'&&o.solo.includes(n))?undefined:f(n,...r);}
const PD_=Object.getPrototypeOf(dt).armDraw;dt.armDraw=function(a,cur,p,...r){if(a.k==='F'&&p.asSpoon)spoon(this.c,{...p.asSpoon,lw:4.4,food:true},this.tint);return PD_.call(this,a,cur,p,...r);};
const TINT=S.tinter([.985,.955,.93]);for(const p of[ma,mb,mf,ms,jt,dt,mate])p.tint=TINT;
const END=49.79,X=E.cast('M6',{mary:ma,moala:ms,jay:jt,des:dt,mate},{seed:4,gz:{mary:{moala:[.8,.45],jay:[.5,.8],des:[-.95,.45],mate:[-1,.1],rest:[.4,.3]},moala:{mary:[-.8,-.5],jay:[-.8,.05],des:[-1,-.1],rest:[-.7,.1]},jay:{mary:[.75,-.75],moala:[-1,-.1],des:[.95,0],rest:[.5,.5]},des:{mary:[.75,-.7],moala:[.95,.1],jay:[.95,.1],mate:[-1,0],rest:[.5,.5]},mate:{mary:[.8,-.05],moala:[.95,.3],jay:[.85,.35],des:[.55,.45],rest:[.7,.2]}}}),V=X.V;
const cz=y=>C1.size(y)/1.7;
//         pie   finger cloth  table  Maine  dollars count  more   One    faces  dessert one potato  spoon
const CUT=[0,    1.66,  4.72,  9.95,  14.5,  19.45,  24.58, 29.86, 34.8,  36.6,  38.3,  39.52,  44.25,      47.47],shot=t=>{let i=0;while(i+1<CUT.length&&t>=CUT[i+1]-1e-6)i++;return i;};
const LAMP=[[[960,40,'rgba(255,220,130,.12)'],[960,1000,'rgba(60,20,40,.13)']]];
const warm=(c,CM,f)=>lit(c,LAMP,x=>{cam(x,...CM);f(x);});
// ---------------------------------------------------------------- their places, the same in the whole scene
const PM={x:1000,y:1180,m:cz(1180),dir:-1},PO={x:258,y:1252,m:cz(1240),dir:-1},PJ={x:690,y:1240,m:cz(1240),mu:1024},PD={x:1365,y:1290,m:cz(1240),dir:-1},PT={x:1700,y:1236,m:cz(1236),dir:-1};
// a piece of somebody once more, over what lies on the table: R=[x0,y0,x1,y1] or a list of points
const TM=S.createCanvas(1920,1080),TX=TM.getContext('2d'),only=(x,R,f)=>{const m=x.getTransform();TX.setTransform(1,0,0,1,0,0);TX.clearRect(0,0,1920,1080);TX.setTransform(m);f(TX);x.save();x.beginPath();if(typeof R[0]==='number')x.rect(R[0],R[1],R[2]-R[0],R[3]-R[1]);else{R.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.closePath();}x.clip();x.setTransform(1,0,0,1,0,0);x.drawImage(TM,0,0);x.restore();};
// two more poses for Mary: the big spoon in one hand and the other hanging; and her near hand at the cloth on Jayden's forehead (the arm of marytuck.json, in this drawing's size)
(()=>{const P=ma.g.poses,z=1.2,m=([x,y])=>[330+(x-430)*z,440+(y-350)*z],A=JSON.parse(require('fs').readFileSync(__dirname+'/art/marytuck.json')).parts.armN;ma.D={...ma.D,parts:{...ma.D.parts,clothN:{sil:A.sil.map(q=>q.map(m)),cols:A.cols.map(([c,Q])=>[c,Q.map(q=>q.map(m))])}}};
 P.spoon={back:P.hang.back,front:P.serve.front};P.cloth={back:P.hang.back,front:[{k:'N',part:'clothN',S:m([430,350]),E:m([495,530]),W:m([700,515])}]};
 // that arm was drawn on a bending body: its shoulder is closed here and joined to this one (points as they lie with the hand at his forehead; they go with the upper arm)
 const ad=ma.armDraw.bind(ma),S0=m([430,350]),CAP=[[396,385],[372,377],[344,371],[317,373],[295,382],[279,397],[270,418],[267,440],[270,462],[279,484],[292,504],[314,521],[345,534],[372,546],[397,556]];
 ma.armDraw=(a,cur,p,bd,e,sw)=>{ad(a,cur,p,bd,e,sw);if(a.part!=='clothN')return;const J=ma.now('N',p,bd,e),d=Math.atan2(J.E[1]-J.S[1],J.E[0]-J.S[0])*180/Math.PI-34.7,W=(x,y)=>bd(...rot([x,y],S0,d*(1-sm(x,335,396)*(1-sm(y,470,540)))));
  const cap=sp(CAP);ma.poly(cap.concat([[392,530],[330,500],[300,470],[298,430],[318,404],[352,410],[398,440],[416,437],[414,408],[402,392]]),W,'#fff0da');ma.line(sp([[312,404],[299,420],[293,442],[297,466]]),W,7,'#dccab1');ma.line(cap,W,7.4);};})();
// ---------------------------------------------------------------- the picture: what stands behind the table, the table, what lies on it, what comes over it
function pic(c,t,CM,o){C=CM[2]>1.45?C2:C1;cam(c,...CM);C.back(c,t,{door:o.door||0,drip:o.tap!==false,tap:o.tap});warm(c,CM,x=>o.people(x));cam(c,...CM);C.table(c);
 for(const f of o.on||[])f(c);if(o.over)warm(c,CM,x=>o.over(x));cam(c,...CM);C.front(c,t,{table:false});}
const LW=4.4,PIE={x:900,y:902,w:336},thePie=(t,a=1)=>c=>{pie(c,{...PIE,lw:LW,shadow:'rgba(120,60,10,.30)'},TINT);if(a)S3.steam(c,PIE.x,PIE.y-94,t,1.25,.8*a,{w:120,n:5,h:112});};
const PL={moala:c=>plate(c,{x:336,y:902,w:190,lw:LW,n:2},TINT),jay:c=>plate(c,{x:640,y:914,w:180,lw:LW,n:2},TINT),des:c=>plate(c,{x:1216,y:916,w:190,lw:LW,n:1},TINT),pot:c=>potatoes(c,{x:1532,y:896,w:206,lw:LW},TINT)};
const DRESS=t=>[PL.moala,PL.des,PL.jay,thePie(t,.8),PL.pot];
const P_={mary:(t,x={})=>X.p('mary',t,{pose:'hang',look:'front',...x}),moala:(t,x={})=>X.p('moala',t,{pose:'listen',face:{worry:.6,smile:-.25},...x}),jay:(t,x={})=>X.p('jay',t,{pose:'sit',look:'tired',face:{worry:.4,smile:-.3},...x}),des:(t,x={})=>X.p('des',t,{pose:'fork',look:'bare',face:{worry:.4,smile:0},...x}),mate:(t,x={})=>X.p('mate',t,{pose:'hang',lv:{droop:.15,t},...x})};
// ---------------------------------------------------------------- the fork goes into the pie, one finger stops it
const DN=T(0,[[.42,.42,1,.93]]),ST=t=>t<.86?0:Math.exp(-(t-.86)*7)*sin((t-.86)*34);      // down, and the little spring back when it is stopped
const FI=T(1,[[.58,.34,0,.96]]),LET=T(0,[[4.12,.5,1,.95]]);
const BK=T(0,[[4.28,.46,1,.95]]);      // she pulls back again
const FX=986;
const desFork=(t,x={})=>P_.des(t,{ik:{F:{x:mix(60,170,DN(t)),y:mix(-66,18,DN(t))-9*ST(t),a:mix(34,106,DN(t))}},...x});
const moFin=(t,x={})=>X.p('moala',t,{pose:'finger',arm:{F:{x:-60*FI(t)-70*LET(t),y:-170*FI(t)+10*ST(t)-120*LET(t)}},chest:2.2+1.5*sin(t*5.2)*(1-.55*sm(t,1.5,4.2))-7*BK(t),x:-46*BK(t),hy:-3*sin(t*5.2+.6),face:{worry:.9,smile:-.3},...x});
const PF={x:FX-212,y:1322,m:cz(1240),mu:1000};
const forkOver=(x,q)=>only(x,[[930,600],[1200,600],[1200,843],[1010,843],[972,850],[944,824]],y=>put(y,dt,q,PD)),handOver=(x,q)=>only(x,[905,560,1062,900],y=>put(y,mf,q,PF));
// she comes running: in from the left, the finger first
function insert(c,t){const d=desFork(t),m=moFin(t),PF1={...PF,x:PF.x-400*(1-sm(t,.36,.84)),y:PF.y-13*Math.abs(sin((t-.36)*9))*(1-sm(t,.75,.9))};pic(c,t,[1056,770,2.6],{door:1,people:x=>{put(x,mf,m,PF1);put(x,dt,d,PD);},on:[thePie(t,1)],over:x=>{forkOver(x,d);only(x,[PF1.x+120,540,PF1.x+275,900],y=>put(y,mf,m,PF1));}});}
function finger(c,t){const d=desFork(t,{eyes:[[0,[.7,.9]],[2.0,[.95,-.2]],[3.6,[.75,-.75]],[4.45,[.7,.85]]],face:{worry:.7,smile:-.2,brow:.3},head:-2*sm(t,2.0,2.3)}),m=moFin(t,{eyes:[[0,[.7,.8]],[1.85,[1,-.05]],[4.2,[.8,.7]]]});
 pic(c,t,[1040,630,1.62],{door:1,people:x=>{put(x,ma,P_.mary(t,{pose:'folded',eyes:[[0,[.7,.75]],[1.95,'moala'],[4.3,[.75,.6]]],face:{worry:-.2,brow:.35*sm(t,3.4,3.7)*(1-sm(t,4.6,4.9)),smile:-.15},head:2*sm(t,3.5,3.8)}),{...PM,x:1144});put(x,mf,m,PF);put(x,jt,P_.jay(t,{eyes:[[0,[.9,.6]],[2.0,[.8,-.4]],[3.9,[.95,.2]]]}),{...PJ,x:628});put(x,dt,d,PD);},on:[PL.jay,PL.des,thePie(t,1)],over:x=>{forkOver(x,d);handOver(x,m);}});}
// ---------------------------------------------------------------- she turns the blue cloth to its cold side
const UP=t=>sm(t,5.14,5.40)*(1-sm(t,5.80,6.06)),FLIP=t=>sm(t,5.34,5.84);
const ARM=T(.78,[[4.72,.40,0,.95],[6.5,.6,1,.95]]);
const PMC={...PM,x:952};
function cloth(c,t){const up=UP(t),fl=FLIP(t),gone=ARM(t),q=P_.mary(t,{pose:'cloth',to:gone>0?'hang':undefined,u:gone,arm:{N:{u:-33*(1-gone),f:3*(1-gone),x:34*(1-gone)+8*up-120*sin(Math.PI*cl(gone*1.5)),y:-52*up+8*sin(cl((t-6.1)/.22)*Math.PI)}},eyes:[[0,[.72,.72]],[6.45,'jay'],[8.4,'moala']],head:4-3*sm(t,8.3,8.7),face:{worry:.3,smile:.15}}),j=P_.jay(t,{cloth:false,eyes:[[0,[.35,-.2]],[6.6,'mary'],[9.0,[.3,.6]]],face:{lid:.55*sm(t,5.9,6.2)*(1-sm(t,6.7,7.0)),smile:.12*sm(t,6,6.4),worry:-.1},head:-1.5*sm(t,5.9,6.1)});
 pic(c,t,[574,604,1.68],{tap:false,people:x=>{put(x,ma,q,PMC);put(x,ms,P_.moala(t,{eyes:[[0,[-.75,-.1]],[6.7,'mary']],y:-34*(1-sm(t,4.72,5.12)),chest:1.5*sin(t*3.2)*(1-sm(t,5,8))+4*(1-sm(t,4.8,5.3)),face:{worry:.7,smile:-.3}}),PO);const a=put(x,jt,j,PJ);
  // the cloth: its middle where his forehead is, lifted, turned over, laid down again
  const h=jt.head(500,250),k=cos(fl*Math.PI),sg=(k<0?-1:1)*Math.max(.26,Math.abs(k));jt.set(x,a.T,a.s);jt.part('cloth',(u,v)=>{const b=rot([u,250+(v-250)*(fl>0&&fl<1?sg:fl>=1?-1:1)],[590,250],9*up);const l=(590-u)/170;return[b[0]+h[0]-500+8*up,b[1]+h[1]-250-66*up+up*14*l*l];});
  only(x,[690,380,852,628],y=>put(y,ma,q,PMC));},on:[PL.moala,PL.jay,thePie(t,.8)]});}
// ---------------------------------------------------------------- the whole table. she stands in the middle behind it (the tap is behind her back and not drawn)
const ALL=[978,546,1.06];
const PEOPLE=(x,t,o)=>{if(o.mary)put(x,ma,P_.mary(t,o.mary),o.maryAt||PM);if(o.bust)put(x,mb,X.p('mary',t,o.bust),BU);if(o.mate)put(x,mate,P_.mate(t,o.mate),PT);if(o.moala)put(x,ms,P_.moala(t,o.moala),PO);if(o.jay)put(x,jt,P_.jay(t,o.jay),PJ);if(o.des)put(x,dt,P_.des(t,o.des),PD);};
const BU={x:1000,y:862,m:cz(1180)*1.02,dir:-1,mid:490,sole:1384};
const PR={...PM,dir:1,x:985};      // turned to Des
const LAY=T(0,[[13.62,.75,1,.95]]);
// his forearm lies over the edge of the table: the arm alone once more, as far as the elbow, and the elbow round
function overEdge(x,t,d){if(global.HIDE&&global.HIDE.includes("destable"))return;const P=P_.des(t,d),a=E.at(dt,PD),J=dt.now('F',P,dt.body,0),e=a.T(J.E),w=a.T(J.W),L=Math.hypot(e[0]-w[0],e[1]-w[1]),n=[(e[1]-w[1])/L,-(e[0]-w[0])/L],sg=n[1]>0?1:-1,r=42*a.s,Y=839.5;if(e[1]+r<Y&&w[1]+60*a.s<Y)return;
 x.save();x.beginPath();x.rect(1000,Y,500,200);x.clip();const an=Math.atan2(n[1]*sg,n[0]*sg);x.beginPath();x.arc(e[0],e[1],r,an,an-Math.PI,true);x.closePath();x.fillStyle=TINT('#fbad79');x.fill();x.beginPath();x.arc(e[0],e[1],r,an,an-Math.PI*.8,true);x.strokeStyle=TINT('#1a1512');x.lineWidth=8*a.s;x.lineCap='round';x.stroke();x.restore();
 const u=[(w[0]-e[0])/L,(w[1]-e[1])/L],q=k=>[e[0]+n[0]*k,e[1]+n[1]*k];x.save();x.beginPath();x.rect(1000,Y,500,200);x.clip();only(x,[q(120),q(-120),[q(-120)[0]+u[0]*260,q(-120)[1]+u[1]*260+120],[q(120)[0]+u[0]*260,q(120)[1]+u[1]*260-120]],y=>{dt.solo=['armF','fork'];put(y,dt,P,PD);dt.solo=null;});x.restore();}
function table(c,t){const d={eyes:[[0,'moala'],[12.3,'mary'],[13.55,[.35,1]],[14.2,'mary']],ik:{F:{x:mix(6,-52,LAY(t))+4*sin(t*.9)*(1-LAY(t)),y:mix(10,122,LAY(t)),a:mix(8,88,LAY(t))}},head:4*LAY(t),face:{worry:.4+.6*sm(t,12.9,13.4),smile:-.15,brow:.3*sm(t,12.9,13.2)}};
 pic(c,t,ALL,{tap:false,people:x=>PEOPLE(x,t,{mary:{eyes:[[0,'moala'],[11.0,'moala'],[12.9,[.35,.2]]],face:{worry:.1,smile:.2+.2*sm(t,12.2,12.8)},head:-2*sm(t,12.1,12.4)},moala:{eyes:[[0,'mary']],chest:-1*sm(t,10.1,10.6),face:{worry:.5,smile:-.2,brow:.2*sm(t,12.6,12.9)}},jay:{eyes:[[0,[.9,.3]],[10.4,'moala'],[12.35,'mary']]},des:d,mate:{eyes:[[0,'moala'],[12.4,'mary']]}}),on:DRESS(t),over:x=>overEdge(x,t,d)});}
// the fork lies on his plate from here on
const laid=c=>{c.save();c.translate(1196,934);c.rotate(-1.47);c.scale(.50,.56);c.translate(-752,-480);dt.set(c,q=>q,1);dt.fork((u,v)=>[u,v]);c.restore();};
const DRESS2=t=>[PL.moala,PL.des,laid,PL.jay,thePie(t,.7),PL.pot];
const REST={pose:'rest'};
(()=>{const D=JSON.parse(require('fs').readFileSync(__dirname+'/art/desstand.json')).parts.hangF,m=([x,y])=>[.9768*x+.0178*y+22.62,-.0178*x+.9768*y-33.51];dt.D={...dt.D,parts:{...dt.D.parts,hangF:{sil:D.sil.map(q=>q.map(m)),cols:D.cols.map(([c,Q])=>[c,Q.map(q=>q.map(m))])}}};
 dt.g.poses.rest={plant:{N:1},back:[{k:'F',part:'hangF',S:m([552, 560]),E:m([582, 765]),W:m([606, 915])}],front:dt.g.poses.fork.front};})();      // his drawn hanging arm:      // his hand under the table
// Maine. she has got the big spoon in her hand by now
const SPN=(t,x={})=>({pose:'spoon',arm:{N:{u:1.5*sin(t*1.7),f:2.5*sin(t*2.3+1)}},...x});
function maine(c,t){pic(c,t,[640,590,1.55],{tap:false,people:x=>PEOPLE(x,t,{mary:SPN(t,{eyes:[[0,'moala'],[16.6,[.3,-.3]],[17.6,'jay'],[18.9,'moala']],head:-2.5*sm(t,16.5,16.8)*(1-sm(t,17.5,17.8)),face:{worry:.25,smile:.05,brow:.15}}),moala:{eyes:[[0,'mary'],[18.95,[-.8,.5]],[19.3,'mary']],chest:1.6*sm(t,17.3,18.4),head:NOD(t),face:{worry:.6+.35*sm(t,16.6,17.2),smile:-.2-.25*sm(t,18.4,18.9)}},jay:{eyes:[[0,'mary'],[17.5,[.4,.7]],[18.7,'mary']],face:{worry:.4+.4*sm(t,18.2,18.7),smile:-.3}}}),on:DRESS2(t)});}
const NOD=T(0,[[15.5,.25,2.5],[15.9,.35,0]]);
// Mate's pencil: matestand's write() hops to the next line in one frame; here it glides there, and she stays on one page
const pen=(t,from,v)=>{let x=0,y=0,a=0,k=0,L;for(let i=-4;i<=4;i++){const w=5-Math.abs(i),q=MT.write(t+i*.035,from,v),n=q.ik.N;x+=n.x*w;y+=n.y*w;a+=(n.a||0)*w;k+=w;if(!i)L=q;}return{...L,ik:{...L.ik,N:{...L.ik.N,x:x/k,y:y/k,a:a/k}},lines:cl(from+t*v,0,8)};};
function dollars(c,t){pic(c,t,[1318,585,1.6],{tap:false,people:x=>PEOPLE(x,t,{mary:SPN(t,{eyes:[[0,[.7,.35]],[21.6,[-.85,.45]],[22.4,'des'],[23.5,[.1,-.15]]],head:-1.5*sm(t,23.4,23.8),hy:-3*sm(t,23.4,23.8),chest:-1.5*sm(t,23.3,23.9),face:{worry:-.05,smile:.15+.35*sm(t,23.3,23.8),brow:.25*sm(t,22.4,22.7)}}),des:{...REST,eyes:[[0,'mary'],[22.5,[.6,-.4]],[23.7,[.25,1]]],head:2.5*sm(t,23.7,24.0),face:{worry:.8+.2*sm(t,20,20.4),smile:-.3}},mate:{pose:'point',...pen(t-19.4,1.1,.62),eyes:[[0,[.35,.9]],[21.4,'mary'],[22.3,[.35,.9]],[23.5,'mary']],lv:{droop:.2,t}}}),on:DRESS2(t)});}
// "There's always a fever somewhere." one house, two houses
// each number gets a small beat of the spoon (four at 27.3, six at 28.9). no fingers: two fingers and the word six don't go together
const SB=t=>[27.2,28.86].reduce((a,q)=>a+sm(t,q-.16,q)*(1-sm(t,q+.04,q+.34)),0),SD=t=>sm(t,29.34,29.82);
function counts(c,t){pic(c,t,[1012,572,1.6],{tap:false,people:x=>PEOPLE(x,t,{mary:SPN(t,{arm:{N:{u:1.5*sin(t*1.7)-5*SD(t),f:2.5*sin(t*2.3+1)+10*SD(t)-11*SB(t),y:86*SD(t)}},eyes:[[0,'jay'],[26.55,[-.9,.4]],[28.1,[-.35,-.1]],[29.05,'jay'],[29.38,[.15,.8]]],head:2*sm(t,28.3,28.6)+2.5*SD(t)+2.4*SB(t),chest:2.5*SD(t),face:{worry:.15+.45*SD(t),smile:.18-.45*SD(t),brow:.1}}),jay:{eyes:[[0,'mary']],face:{worry:.6,smile:-.35}},des:{...REST,eyes:[[0,'mary'],[27.1,[.3,.95]],[28.4,'mary']],face:{worry:.95,smile:-.3}}}),on:DRESS2(t)});}
// she keeps counting under her breath, the fingers run out, she starts again on the same ones. slower. she stops
const CI=T(1.2,[[30.0,.3,2],[30.42,.3,3],[30.84,.34,4],[31.55,.45,0],[32.35,.4,1],[33.15,.5,2],[34.0,.7,2.55]]);
const bustP=(t,x={})=>({pose:'count',arm:count(CI(t)),...x});
function more(c,t){const mum=.16*Math.abs(sin(t*8.3))*sm(t,30,30.2)*(1-sm(t,31.7,31.95))+.08*Math.abs(sin(t*6.1))*sm(t,32.3,32.5)*(1-sm(t,33.3,33.6));pic(c,t,[640,590,1.55],{tap:false,people:x=>PEOPLE(x,t,{bust:bustP(t,{eyes:[[0,[.1,.9]],[31.1,[.3,.6]],[31.5,[.1,.9]],[33.75,[.75,.75]]],head:1.5*sm(t,30.8,31.1)*(1-sm(t,31.4,31.7))-2.5*sm(t,33.7,34.0),face:{worry:.5,smile:-.35,open:mum,brow:.15*sm(t,30.9,31.1)}}),moala:{eyes:[[0,[-.8,-.15]],[32.2,'jay'],[34.6,'mary']],face:{worry:.8,smile:-.35},head:1.5*sm(t,32.2,32.5)},jay:{eyes:[[0,[.75,-.35]],[31.8,'mary']],look:'tired',head:-2.5*sm(t,31.75,32.0),face:{worry:.7,smile:-.3}}}),on:DRESS2(t)});}
const still=1;
function one(c,t){pic(c,t,[1000,592,2.4],{tap:false,people:x=>put(x,mb,X.p('mary',t,bustP(t,{still:.6,eyes:[[0,[.1,.85]],[35.35,[.0,.2]],[36.05,[-.1,-.35]]],head:-2.5*sm(t,35.3,35.8),chest:-.8*sm(t,35.3,35.9),face:{worry:.45,smile:-.35-.1*sm(t,35.9,36.3),brow:.12*sm(t,35.5,35.8)}})),BU),on:DRESS2(t)});}
// nobody breathes. she is still thinking about it, and then she isn't
const hold=(p,t)=>{const k=1-sm(t,38.6,39.0);p.breath*=1-k;p.face.lid*=1-k;return p;};
function faces(c,t){const b=sm(t,38.05,38.6);const P=x=>{put(x,mb,X.p('mary',t,bustP(t,{eyes:[[0,[-.1,-.35]],[37.9,[.4,.3]],[38.5,'moala'],[39.0,'des']],head:-2.5*(1-b)-1.5*b,chest:-.8*(1-b),arm:(q=>({N:{...q.N,y:q.N.y+92*b,x:q.N.x-34*b},F:{...q.F,y:q.F.y+108*b,x:q.F.x+34*b}}))(count(CI(t))),face:{worry:.45*(1-b)-.1*b,smile:-.45*(1-b)+.5*b,brow:.25*b}})),BU);put(x,mate,hold(P_.mate(t,{still:.7,eyes:[[0,'mary']],lv:{droop:.35,t,wind:.35}}),t),PT);put(x,ms,hold(P_.moala(t,{still:1,eyes:[[0,'mary'],[37.6,'des'],[38.4,'mary']],face:{worry:1,smile:-.45}}),t),PO);put(x,jt,hold(P_.jay(t,{still:1,look:'awake',eyes:[[0,'mary'],[37.35,'moala'],[38.4,'mary']],face:{worry:1,smile:-.4}}),t),PJ);put(x,dt,hold(P_.des(t,{...REST,still:1,eyes:[[0,'mary']],face:{worry:1.1,smile:-.45,brow:.3}}),t),PD);};pic(c,t,ALL,{tap:false,people:P,on:DRESS2(t)});}
// all at once she is the cook again: upright, bright, "Who's for ice cream?" (31 Dec: before, she said it bent over her fingers)
function asks(c,t){const u=sm(t,38.3,38.62);pic(c,t,[1012,572,1.6],{tap:false,people:x=>PEOPLE(x,t,{mary:{pose:'hang',eyes:[[0,'jay'],[38.75,'des'],[39.2,[.1,.1]]],y:26*(1-u),chest:3*(1-u),head:4*(1-u)-2.5*sm(t,38.45,38.7),face:{worry:-.1,smile:.55,brow:.35*u}},jay:{look:'awake',eyes:[[0,'mary'],[38.9,[.5,.95]]],face:{worry:1,smile:-.45}},des:{...REST,eyes:[[0,'mary']],face:{worry:1.1,smile:-.45,brow:.3}}}),on:DRESS2(t)});}
// ---------------------------------------------------------------- the dessert lands
const BOWL={x:985,y:992,w:352},DROP=t=>{const v=t-39.52;return v<.13?-52*(1-(v/.13)**2):0;},JIG=t=>t<39.65?0:Math.exp(-(t-39.65)*3.4)*sin((t-39.65)*21),HOP=t=>{const v=t-39.65;return v<0||v>.2?0:-9*4*(v/.2)*(1-v/.2);};
const HIP=T(0,[[40.35,.6,1,.95]]),bowl=(t,o={})=>c=>dessert(c,{...BOWL,...o,y:BOWL.y+DROP(t),lw:LW,wob:JIG(t),shadow:`rgba(120,60,10,${.30+DROP(t)*.003})`},TINT);
const hopped=(t,f)=>c=>{c.save();c.translate(0,HOP(t));f(c);c.restore();},DRESS3=t=>[PL.moala,PL.des,laid,PL.jay,PL.pot].map(f=>hopped(t,f));
const jump=t=>{const v=t-39.65;return v<0?0:-7*Math.exp(-v*9)*sin(Math.min(v*22,Math.PI));};
function lands(c,t){const h=HIP(t),j=jump(t);pic(c,t,ALL,{tap:false,people:x=>PEOPLE(x,t,{mary:{pose:'hang',to:'hips',u:h,y:10*DROP(t)/-52*-1+(t<39.65?4:0),eyes:[[0,[.4,1]],[40.2,'jay'],[41.2,'des'],[42.1,'moala'],[43.4,'jay']],face:{worry:-.1+.7*sm(t,41.7,42.3),smile:.55-.85*sm(t,41.5,42.3),brow:.2*sm(t,41.9,42.2)},head:1.5*sm(t,41.9,42.3)},moala:{hy:j,eyes:[[0,[-.8,.55]],[42.75,'mary'],[43.6,[-.8,.55]]],face:{worry:1.1,smile:-.5}},jay:{hy:j,look:'awake',eyes:[[0,[.75,.6]],[42.8,[.5,.95]]],face:{worry:1.1,smile:-.5,open:.16*sm(t,39.66,39.8)*(1-sm(t,41.6,42.2))},chest:-1.5*sm(t,39.65,39.9)},des:{...REST,hy:j,eyes:[[0,[.7,.65]],[41.0,[.75,.3]],[42.9,'mary']],face:{worry:1.2,smile:-.5,brow:.35,open:.14*sm(t,39.66,39.8)*(1-sm(t,41.2,41.8))},chest:-1.5*sm(t,39.65,39.9)},mate:{eyes:[[0,[.65,.45]],[42.8,'mary']],lv:{droop:.35,t,kick:-6*j/7},face:{small:.35+.4*sm(t,39.66,39.85)*(1-sm(t,42.4,43))}}}),on:[...DRESS3(t),bowl(t)]});}
// "Full." "You've had one potato."
function potato(c,t){pic(c,t,[1186,592,1.5],{tap:false,people:x=>PEOPLE(x,t,{maryAt:PR,mary:{pose:'hips',eyes:[[0,[.9,.45]],[45.35,[.85,.95]],[46.25,[.9,.45]]],head:-2*sm(t,45.2,45.6),face:{worry:.5,smile:-.35-.1*sm(t,45.1,45.4),brow:.3*sm(t,45.2,45.5)}},jay:{eyes:[[0,[.4,1]],[46.6,[.2,.9]]],face:{worry:.8,smile:-.4}},des:{...REST,eyes:[[0,'mary'],[44.95,[.35,.95]],[46.1,[.15,1]],[47.2,[.7,.7]]],head:3*sm(t,45.9,46.4),face:{worry:1,smile:-.25+.35*sm(t,44.4,44.6)*(1-sm(t,45.2,45.6))}},mate:{eyes:[[0,'des'],[45.6,[.4,1]]],lv:{droop:.55,t}}}),on:[...DRESS3(t),bowl(t)]});}
// ---------------------------------------------------------------- his hand creeps to the spoon, he lifts it out, and Jayden takes it off him without looking
const QJ={...PJ,x:748},QD={...PD,x:1228},QB={x:950,y:1010,w:330},S0=spoonAt(QB);
const CR=t=>sm(t,47.5,48.0),OUT=T(0,[[48.1,.5,1,.96]]),RCH=t=>sm(t,48.06,48.6),TAKE=T(0,[[48.86,.62,1,.97]]);
const Sp=t=>{const o=OUT(t),k=TAKE(t);return{x:mix(mix(S0[0],945,o),890,k),y:mix(mix(S0[1],580,o)-24*sin(cl(o)*Math.PI),676,k),a:mix(mix(S0[3],34,o),86,k),k:S0[2]};};
const onSpoon=(q,d)=>[q.x-sin(q.a*Math.PI/180)*d*q.k,q.y+cos(q.a*Math.PI/180)*d*q.k];      // d along the spoon: - towards the end of the handle, + towards its bowl
function takes(c,t){const q=Sp(t),cr=CR(t),has=t>=48.58,GO=48.86;
 // Des: his fist (its middle is [752,552] in the drawing) comes up behind the bowl, closes on the handle, and stays in the air when the spoon is gone
 const qh=t<GO?q:Sp(GO),hd=onSpoon(qh,-38),low=[1130,850],f=[mix(low[0],hd[0],cr)+96*sm(t,48.90,49.36),mix(low[1],hd[1],cr)+185*sm(t,48.90,49.36)],s=QD.m/833,h=[460+(QD.x-f[0])/s,1420-(QD.y-f[1])/s],a=mix(12,-qh.a,cr);
 const d=P_.des(t,{asSpoon:t>=47.88&&t<GO?q:null,fork:false,chest:5*cr,eyes:[[0,[.75,.75]],[48.25,[.85,.3]],[48.95,'jay'],[49.4,[.75,.15]]],head:-2*sm(t,48.9,49.1),face:{worry:.9,smile:-.2-.2*sm(t,48.9,49.2),brow:.35*sm(t,48.85,49.0)}});
 {const S_=[575,520],r=rot(S_,[450,810],d.chest),o=rot([40,-60],[0,0],a),W=[h[0]-o[0],h[1]-o[1]];d.ik={F:{x:W[0]-712-(r[0]-S_[0]),y:W[1]-612-(r[1]-S_[1]-d.breath*6),a}};}
 // Jayden: finger and thumb on the neck of the spoon. he doesn't look
 const u=RCH(t),gr=onSpoon(q,64),js=QJ.m/1024,j=P_.jay(t,{pose:'sit',to:'reach',u,chest:6*u*(1-.7*TAKE(t)),hold:(S_,W)=>{if(!has)return;const x=S_.c;x.save();if(t<GO){x.beginPath();x.moveTo(...onSpoon(q,22));x.lineTo(1300,onSpoon(q,22)[1]+200);x.lineTo(1300,1080);x.lineTo(500,1080);x.lineTo(500,300);x.lineTo(700,300);x.closePath();x.clip();}spoon(x,{...q,lw:LW,food:true},TINT);x.restore();},eyes:[[0,[.35,.85]]],face:{worry:-.2,smile:-.35,lid:.12}});
 {const S_=[318,640],r=rot(S_,[400,960],j.chest*.905),k=sm(t,48.12,48.6);const kx=Math.pow(k,1.7);j.arm.N={x:kx*((gr[0]-QJ.x)/js+450-806-(r[0]-S_[0])),y:k*(1580-(QJ.y-gr[1])/js-598-(r[1]-S_[1]-j.breath*5.4))-150*sin(k*Math.PI)*(1-k),u:0,f:0};}
 if(t>=GO){const e=T(0,[[48.86,.42,1,.92]])(t),lay=S.art('insidehands').layers.spoon,CM=[850,626,2.3],j2=P_.jay(t,{pose:'sit',eyes:[[0,[.35,.85]],[49.45,[.6,.25]]],chest:-1.5*e,head:-1.5*e,face:{worry:-.2,smile:-.35,lid:.12}}),fx=mix(872,806,e),fy=mix(662,690,e)+10*sin(e*Math.PI),A=(-50-14*(1-e)+1.2*sin(t*3))*Math.PI/180,k=.165;
  const W=(u,v)=>{const p=-(u-815)*k,q_=(v-540)*k;return[fx+p*cos(A)-q_*sin(A),fy+p*sin(A)+q_*cos(A)];};
  return pic(c,t,CM,{tap:false,people:x=>{put(x,ma,P_.mary(t,{pose:'hips',eyes:[[0,[-.5,.85]]],face:{worry:.7,smile:-.4,brow:.2}}),PR);put(x,dt,d,QD);put(x,jt,j2,QJ);},on:[PL.des,laid,c=>dessert(c,{...QB,lw:LW,spoon:false},TINT)],over:x=>{x.save();x.beginPath();x.rect(400,200,900,639.5);x.clip();for(const [col,Q]of lay){x.fillStyle=TINT(col);x.beginPath();for(const q_ of Q){q_.forEach((p,i)=>{const z=W(...p);i?x.lineTo(...z):x.moveTo(...z);});x.closePath();}x.fill('evenodd');if(parseInt(col.slice(1),16)<0x303030&&parseInt(col.slice(1,3),16)<60){x.strokeStyle=TINT('#1a1512');x.lineWidth=2.1;x.lineJoin='round';x.stroke();}}x.restore();}});}
 pic(c,t,[968,606,1.78],{tap:false,people:x=>{put(x,ma,P_.mary(t,{pose:'hips',eyes:[[0,[.9,.45]],[47.95,[.55,.8]],[48.75,[-.5,.85]]],face:{worry:.7,smile:-.4,brow:.2*sm(t,48.9,49.1)}}),PR);put(x,dt,d,QD);put(x,jt,j,QJ);},on:[c=>plate(c,{x:660,y:914,w:180,lw:LW,n:2},TINT),PL.des,laid,c=>dessert(c,{...QB,lw:LW,spoon:t<47.88},TINT)],over:x=>{if(t>=47.88&&t<GO)only(x,[[790,300],[1085,300],[1072,640],[1030,672],[985,700],[790,760]],y=>put(y,dt,d,QD));if(u>.45)only(x,[780,520,1030,mix(782,712,sm(t,48.86,49.02))],y=>{jt.solo=['armB','thumbB'];put(y,jt,j,QJ);jt.solo=null;});if(t>=GO&&t<49.21)only(x,[780,380,1120,700],y=>{dt.solo=['armF'];put(y,dt,d,QD);dt.solo=null;});}});}
const SH=[insert,finger,cloth,table,maine,dollars,counts,more,one,faces,asks,lands,potato,takes];
function frame(c,t){SH[shot(t)](c,t);}
module.exports={frame,END,wav:V.wav};if(require.main===module)S.run(module.exports);
