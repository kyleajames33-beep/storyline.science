// Episode 3, scene 10: Two a day. Des's kitchen at night. Mary, the fork, Doctor Moala on a chair, the box
const E=require('./ep3'),{cam,cl,mix,sm,sin,cos,K:T,lit,put}={...E,lit:require('./light').lit},S=require('./stage');
const Kt=require('./places/kitchen'),{pbox}=require('./pbox');
const {Art3}=require('./set3'),W=Kt.wide('night'),C=Kt.close('night'),{maryFork}=require('./people/maryfork'),{moala}=require('./people/moala'),{moalaSit}=require('./people/moalasit'),{des:desStand}=require('./people/desstand'),{jayStand}=require('./people/jaystand'),MB=require('./people/marybust'),{mateStand}=require('./people/matestand'),mate=mateStand();
const mf=maryFork(),mo=moala(),ms=moalaSit(),des=desStand(),jay=jayStand(),mb=MB.maryBust();
const BH=require('./boxhands'),mary=require('./people/marystand').mary(),{count}=MB;
const TINT=S.tinter([.985,.955,.93]);for(const p of[mf,mo,ms,des,jay,mb,mary,mate])p.tint=TINT;
const END=76.64,X=E.cast('M10',{mary:mf,moala:ms,des,jay,mate},{gz:{mary:{moala:[.75,.55],jay:[.95,.1],rest:[.8,.2]},moala:{mary:[-.7,-.3],jay:[-.35,-.5],rest:[-.7,-.25]},jay:{mary:[.75,.05],moala:[-.2,.3],rest:[.7,.1]},mate:{mary:[.75,.0],moala:[.6,.35],jay:[.6,.1],des:[-.6,-.4],rest:[.7,.1]},des:{mary:[.8,0],moala:[.6,.3],jay:[.7,.1],rest:[.7,.1]}}}),V=X.V;
W.A=new Art3('deskitnT');C.A.Y.layers.table.forEach(q=>{if(q[0]==='#ffc15a')q[0]='#fdc850';});
// the green of the label on the small box too: the same box as in the close pictures
const pt=ms.part.bind(ms);ms.part=(n,F)=>{pt(n,F);if(n==='box'){ms.poly([[-150,693],[15,697],[15,706],[-150,702]],F,'#2f7d5b');ms.line([[-96,712],[-30,713.5]],F,5,'#23483a');ms.line([[-96,721],[-52,722]],F,3,'#a9b3ae');ms.line([[-128,711],[-128,723]],F,4.4,'#2f7d5b');ms.line([[-135,717],[-121,717.4]],F,4.4,'#2f7d5b');}};
const px=y=>W.size(y)/1.7,dark=(c,x,y,rx,ry,a=.34)=>{c.fillStyle=`rgba(74,22,14,${a})`;c.beginPath();c.ellipse(x,y,rx,ry,0,0,7);c.fill();};
//         A door B1 fork B2 two C boots D had two E slides E2 box E3 two  F tap  G wash  H seal  H2 two I fingers J edge  K no
const CUT=[0,4.77,6.55,18.22,22.34,27.83,29.55,32.0,38.79,41.28,43.39,47.09,50.18,51.49,66.25,68.79],shot=t=>{let i=0;while(i+1<CUT.length&&t>=CUT[i+1]-1e-6)i++;return i;};
// ---------------------------------------------------------------- how everybody is
const FORK=T(0,[[1.2,.3,1],[4.0,.5,0],[9.3,.3,1.4],[11.2,.6,.4],[16.7,.3,1.2],[18.2,.01,.2],[22.6,1.2,-1]]);
function maryP(t,x={}){return X.p('mary',t,{pose:'up',face:{smile:-.8,worry:t<24?-2.4:.2,brow:t<24?-.7:0},arm:{N:{u:2.2*FORK(t),f:-3*FORK(t)}},...x});}
const NOD=T(0,[[12.1,.25,3],[12.5,.3,0],[14.3,.25,3.5],[14.8,.4,0],[19.5,.3,2],[20.2,.4,0]]);
function moalaP(t,x={}){return X.p('moala',t,{pose:'listen',to:'open',u:sm(t,12.62,13.17),face:{worry:.55,smile:-.1},head:NOD(t),...x});}
// ---------------------------------------------------------------- the light of the lamp on people in the wide room
const LAMP=[[[960,140,'rgba(255,220,130,.10)'],[960,900,'rgba(60,20,40,.13)']]];
const wideP=(c,CM,f)=>lit(c,LAMP,x=>{cam(x,...CM);f(x);});
const mateP=(t,x={})=>X.p('mate',t,{pose:'hang',lv:{droop:.25},...x});
function A(c,t){const CM=[1040,486,1.80];cam(c,...CM);
  W.back(c,t,{door:1,hat:false,chairR:true,drip:true,out:x=>{const m=px(742);
    put(x,des,X.p('des',t,{pose:'hang',look:'hat',face:{worry:.8}}),{x:1424,y:738,m,dir:-1});put(x,mate,mateP(t),{x:1266,y:740,m,dir:-1});put(x,mo,X.p('moala',t,{pose:'hang',face:{worry:.5,gaze:[.6,.1]}}),{x:1334,y:742,m,dir:-1});put(x,jay,X.p('jay',t,{pose:'wrap'}),{x:1404,y:748,m,dir:-1});}});
  wideP(c,CM,x=>put(x,mf,maryP(t),{x:724,y:872,m:px(872)}));cam(c,...CM);W.front(c,t);}
// a carving fork lying on the table. x,y its middle, L how long, a which way it points, sq how flat it is seen
function forkOn(c,x,y,L,a,sq=.42){c.save();c.translate(x,y);c.scale(1,sq);c.rotate(a*Math.PI/180);const k=L/300;c.scale(k,k);c.lineJoin=c.lineCap='round';const P=(d,f,w=9/Math.sqrt(sq)*.8)=>{c.beginPath();d();c.fillStyle=TINT(f);c.fill();c.strokeStyle=TINT('#1a1512');c.lineWidth=w;c.stroke();};
 c.fillStyle='rgba(120,60,10,.30)';c.beginPath();c.ellipse(0,20,150,15,0,0,7);c.fill();
 P(()=>{c.moveTo(-20,-7);c.lineTo(34,-7);c.quadraticCurveTo(46,-26,64,-26);c.lineTo(150,-17);c.lineTo(150,-13);c.lineTo(66,-11);c.quadraticCurveTo(56,0,66,11);c.lineTo(150,13);c.lineTo(150,17);c.lineTo(64,26);c.quadraticCurveTo(46,26,34,7);c.lineTo(-20,7);c.closePath();},'#c4c4c6');
 P(()=>{c.moveTo(-20,-13);c.lineTo(-120,-17);c.quadraticCurveTo(-150,-17,-150,0);c.quadraticCurveTo(-150,17,-120,17);c.lineTo(-20,13);c.closePath();},'#6b3f1f');c.fillStyle=TINT('#c4c4c6');for(const u of[-50,-112]){c.beginPath();c.arc(u,0,5,0,7);c.fill();}c.restore();}
const edgeLine=c=>{c.strokeStyle='#1a1512';c.lineWidth=2.6;c.lineCap='round';c.beginPath();c.moveTo(490,708.4);c.lineTo(1377,708.4);c.stroke();};
const JX={x:1118,y:800,dir:-1,k:.95},SIT={x:1410,y:980};
// the two of them and the table between them. o: mary(x) draws her, moala her pose, box how far the box is from its place, fork true: it lies there
function two(c,t,o={}){const CM=o.cam||[1046,566,1.84];cam(c,...CM);W.back(c,t,{door:0,hat:false,chairR:false,drip:true});dark(c,1400,978,120,16);
  let G;wideP(c,CM,x=>{if(o.des){put(x,mate,mateP(t,o.mate),{x:1842,y:916,m:px(916),dir:-1});put(x,des,o.des,{x:1690,y:918,m:px(918),dir:-1});}put(x,jay,X.p('jay',t,{pose:'wrap',...(o.jay||{})}),{...JX,m:px(800)});if(o.mary)o.mary(x);else put(x,mf,maryP(t),{x:712,y:872,m:px(872)});const q={...SIT,m:px(980)};G=[o.moala||moalaP(t),E.at(ms,q)];ms.draw(x,G[0],G[1].T,G[1].s);});
  cam(c,...CM);W.table(c);edgeLine(c);if(o.fork)forkOn(c,880,680,142,-160);lit(c,LAMP,x=>{cam(x,...CM);if(o.box&&G[0].pose!=='slide')ms.boxAt(x,G[1].T,G[1].s,o.box[0],o.box[1]);if(G[0].pose!=='listen')ms.over(x,G[0],G[1].T,G[1].s);});cam(c,...CM);W.front(c,t,{table:false});}
// ---------------------------------------------------------------- close: behind the table, the window, the door
const CL_=[[[960,40,'rgba(255,220,130,.12)'],[960,1000,'rgba(60,20,40,.13)']]],cz=y=>C.size(y)/1.7;
function closeUp(c,t,CM,f,o={}){cam(c,...CM);C.back(c,t,{drip:true,...o});lit(c,CL_,x=>{cam(x,...CM);f(x);});cam(c,...CM);C.table(c);if(o.on)o.on(c);C.front(c,t,{table:false});}
function B1(c,t){const u=sm(t,5.05,5.95);closeUp(c,t,[660,622,1.62],x=>put(x,mf,maryP(t,{eyes:[[0,[.85,.02]],[5.1,[.8,.45]],[5.6,[.7,1]]],head:6*u,hy:6*u,face:{lid:.12*u,worry:-2.4,brow:-.7,smile:-.8}}),{x:600,y:1240,m:cz(1240)}),{door:1});}
const DSC=T(0,[[18.45,.35,1,.9],[19.62,.4,0]]);
function boots(c,t){const d=DSC(t),dn=d>.5;two(c,t,{cam:[1362,560,1.74],des:X.p('des',t,{pose:'hang',look:'hat',eyes:[[0,'mary'],[18.42,[.35,1]],[19.7,'moala'],[21.3,'jay']],head:9*d,hy:8*d,face:{worry:.9,smile:-.2,lid:.25*d}}),mary:x=>put(x,mf,maryP(t),{x:712,y:872,m:px(872)}),
  moala:X.p('moala',t,{pose:'listen',face:{worry:.9,smile:-.25},head:NOD(t),eyes:[[0,'mary'],[21.05,'jay'],[21.95,'mary']]})});}
const LOW=T(0,[[22.55,1.25,1,.9]]);
function had(c,t){const u=LOW(t);closeUp(c,t,[985,600,1.34],x=>{put(x,jay,X.p('jay',t,{pose:'wrap',face:{worry:.4*sm(t,26.2,26.6),smile:.25*sm(t,27.0,27.5)},head:-2*sm(t,26.3,26.7)}),{x:1385,y:1175,m:cz(1175),dir:-1,k:.95});put(x,mf,maryP(t,{pose:'up',to:'down',u,eyes:[[0,'jay']],face:{worry:-2.4+3.0*sm(t,22.6,23.7),brow:-.7+.8*sm(t,22.6,23.7),smile:-.8+.4*sm(t,22.6,23.9)}}),{x:600,y:1240,m:cz(1240)});});}
// ---------------------------------------------------------------- the box comes across
const SL=T(230,[[28.12,1.15,0,.96]]),mStand=(t,x={})=>q=>put(q,mary,X.p('mary',t,{pose:'hang',look:'front',...x}),{x:712,y:872,m:px(872)});
function slide(c,t){two(c,t,{fork:true,mary:mStand(t,{eyes:[[0,'moala'],[28.3,[.6,.9]]],face:{worry:-.3,smile:-.5}}),moala:X.p('moala',t,{pose:'slide',eyes:[[0,[-.6,.35]],[29.2,'mary']],face:{worry:.4},overX:190,arm:{F:{x:SL(t)-40,y:-66}}})});}
function top(c,t){c.setTransform(1,0,0,1,0,0);c.fillStyle='#fdc650';c.fillRect(0,0,1920,1080);const s=14*sin(t*.92);const g=c.createRadialGradient(930+s,430,120,930+s,430,1150);g.addColorStop(0,'rgba(255,240,178,.55)');g.addColorStop(.6,'rgba(255,214,110,.12)');g.addColorStop(1,'rgba(150,60,20,.30)');c.fillStyle=g;c.fillRect(0,0,1920,1080);
  c.strokeStyle='rgba(150,78,20,.34)';c.lineWidth=3;for(const [y,a]of[[118,6],[312,-5],[508,4],[716,-6]]){c.beginPath();c.moveTo(-10,y);c.bezierCurveTo(500,y+a*3,1300,y-a*3,1930,y+a);c.stroke();}
  c.fillStyle='#a8501c';c.fillRect(0,960,1920,130);c.fillStyle='#6b260f';c.fillRect(0,1040,1920,60);c.fillStyle='#1a1512';c.fillRect(0,952,1920,9);c.fillRect(0,1034,1920,8);}
const shade=(c,x,y,w,h,a,o=.30)=>{c.save();c.translate(x,y);c.rotate(a*Math.PI/180);c.fillStyle=`rgba(126,58,10,${o})`;c.beginPath();c.roundRect(-w/2,-h/2,w,h,26);c.fill();c.restore();};
function theBox(c,t){top(c,t);const s=5*sin(t*.92);shade(c,962-s,508,920,540,-3);pbox(c,{x:950,y:480,w:900,a:-3,flip:0},TINT);S.moth?0:0;}
const FOLD=T(0,[[35.75,.55,1,.95]]);
function clear(c,t){const u=FOLD(t);two(c,t,{fork:true,box:[-40,-66],mary:mStand(t,{pose:'hang',to:'folded',u,eyes:[[0,[.6,.9]],[33.4,'moala'],[34.9,[.6,.9]],[35.7,'moala']],face:{worry:.1,brow:-.15,smile:-.55}}),moala:X.p('moala',t,{pose:'open',head:NOD(t),face:{worry:.6,smile:.05},eyes:[[0,'mary']]})});}
// ---------------------------------------------------------------- the tap has no handle, and the washing (drawings still to come)
const S3=require('./set3');const SK=Kt.sink();function todo(c,t){const CM=[990,470,1.24];cam(c,...CM);SK.back(c,t,{drip:true,every:1.3});SK.front(c,t);}
// from the front: we stand where the window is. he shows her, she does the same a moment later
const {desWash,wash}=require('./people/deswash'),{maryWash,rub}=require('./people/marywash'),{twist,desFit}=require('./people/desfit'),dw=desWash(),mw=maryWash(),df=desFit(),CO=Kt.couch();dw.tint=mw.tint=df.tint=TINT;CO.A.tint=S.tinter([.93,.80,.66]);
const KIN=[['backs',43.2],['thumbs',44.62],['between',45.86]];
const washAt=t=>{const i=KIN.reduce((m,q,j)=>t>=q[1]?j:m,0),a=wash(t,KIN[i][0]),b=i?wash(t,KIN[i-1][0]):a,w=i?sm(t,KIN[i][1],KIN[i][1]+.4):1,m=k=>({x:mix(b.ik[k].x,a.ik[k].x,w),y:mix(b.ik[k].y,a.ik[k].y,w),a:mix(b.ik[k].a,a.ik[k].a,w)});return{t,ik:{N:m('N'),F:m('F')}};};
function tapBack(c,x,y,k){c.save();c.translate(x,y);c.scale(k,k);c.lineJoin=c.lineCap='round';const g=(d,f,w=7)=>{c.beginPath();d();c.fillStyle=TINT(f);c.fill();c.strokeStyle=TINT('#1a1512');c.lineWidth=w;c.stroke();};
 g(()=>{c.roundRect(-34,-210,68,420,8);},'#e8a731');c.fillStyle=TINT('#fbcf6e');c.fillRect(-22,-196,11,390);c.fillStyle=TINT('#c98420');c.fillRect(14,-204,14,400);g(()=>{c.ellipse(0,-212,36,11,0,0,7);},'#efab33');g(()=>{c.rect(-9,-262,18,48);},'#c98420',6);c.restore();}
function wallBack(c,t){c.setTransform(1,0,0,1,0,0);c.fillStyle='#eebc7c';c.fillRect(0,0,1920,1080);const g=c.createRadialGradient(960,60,60,960,60,1200);g.addColorStop(0,'rgba(255,232,160,.55)');g.addColorStop(1,'rgba(150,70,30,.20)');c.fillStyle=g;c.fillRect(0,0,1920,1080);c.strokeStyle='#8a5526';c.lineWidth=3;for(let i=0;i<20;i++){const x=34+i*101;c.beginPath();c.moveTo(x,-5);c.lineTo(x,1085);c.stroke();}
 // the lamp over the table, some way behind them
 c.save();c.translate(962,-150);c.rotate(.55*sin(t*.92)*Math.PI/180);c.scale(.92,.92);c.translate(-964,120);C.A.put(c,'lamp');c.restore();S3.motes(c,t,{n:10,x0:200,x1:1700,y0:60,y1:900,a:.22,col:'255,226,150'});}
function washing(c,t){wallBack(c,t);const f=.25+.75*sm(t,43.4,44.0),L=[[[960,-80,'rgba(255,220,130,.10)'],[960,1080,'rgba(60,20,40,.12)']]];
  lit(c,L,x=>{x.setTransform(1,0,0,1,0,0);put(x,mw,X.p('mary',t,{pose:'wash',eyes:[[0,[-.75,.55]],[44.1,[-.1,.7]],[44.75,[-.8,.5]],[45.2,[0,.75]],[45.95,[-.8,.5]],[46.4,[0,.75]]],arm:rub(t*.92),t,foam:f,face:{worry:.25,smile:-.05},head:-2*sm(t,43.4,43.7)+2.5*sm(t,46.3,46.7)}),{x:1392,y:1126,m:760,mu:1000,mid:510,sole:1440});
   put(x,dw,X.p('des',t,{...washAt(t),pose:'wash',foam:f,eyes:[[0,[.1,.75]],[44.35,[.85,.3]],[44.8,[.1,.75]],[46.35,[.85,.2]]],face:{worry:.15,smile:.1},head:2.2*(sm(t,44.3,44.5)-sm(t,44.75,45)+sm(t,46.3,46.5))}),{x:540,y:1098,m:814,mu:1000,mid:570,sole:1345});});
  // the back of the sink
  c.setTransform(1,0,0,1,0,0);c.fillStyle=TINT('#f8dcb0');c.fillRect(0,1016,1920,70);c.fillStyle=TINT('#fdf0d4');c.fillRect(0,1016,1920,16);c.fillStyle='#1a1512';c.fillRect(0,1010,1920,7);}
// ---------------------------------------------------------------- the tap has no handle. he is gone, and back with his arms full of them
df.gold=true;const pf=df.part.bind(df);df.part=(n,F)=>{if(n!=='tap')pf(n,F);};
// she reaches for the tap: the far arm is the held-out hand of the laundry drawing (marylaundry), in this dress's sleeve
(()=>{const A=E.at&&JSON.parse(require('fs').readFileSync(__dirname+'/art/marylaundry.json')).parts.armF,m=([x,y])=>[x+142,y+10],C2={'#707a8b':'#fff0da','#aeadae':'#fff0da','#858587':'#dccab1','#feae90':'#ffc59e'};mary.D={...mary.D,parts:{...mary.D.parts,palmF:{sil:A.sil.map(q=>q.map(m)),cols:A.cols.map(([c,Q])=>[C2[c]||c,Q.map(q=>q.map(m))])}}};
 mary.g.poses.palm={back:[{k:'F',part:'palmF',S:[662,440],E:[712,630],W:[882,620],ew:30}],front:[{k:'N',part:'armN',S:[330,440],E:[296,660],W:[300,845]}]};})();
const REACH=T(0,[[38.86,.5,1,.94]]),STEM=[971,431],KN={s:cz(1000)/833};
function heapOn(c,x,y,k,n=99){c.save();c.translate(x,y);c.scale(k,k);des.set(c,q=>q,1);c.restore();}
function brings(c,t){const u=sm(t,40.35,40.8),st=t<41.3?Math.abs(sin((t-40.35)*8))*(1-sm(t,41.0,41.3)):0;closeUp(c,t,[1190,478,1.31],x=>{const r=REACH(t),dn=sm(t,40.75,41.2);put(x,jay,X.p('jay',t,{pose:'wrap',eyes:[[0,[.75,.2]],[40.5,[-.9,0]]]}),{x:1392,y:1004,m:cz(1004),dir:-1,k:.95});put(x,mary,X.p('mary',t,{pose:'hang',to:'palm',u:r,look:'front',arm:{F:{u:-14*r+3*r*sin((t-39.3)*7)*sm(t,39.35,39.5)*(1-sm(t,39.8,40)),f:-10*r}},eyes:[[0,[.6,.75]],[40.0,[.95,-.05]]],head:3*r*(1-sm(t,40,40.2)),face:{worry:.25+.3*sm(t,39.4,39.7),brow:.35*sm(t,39.4,39.6),smile:-.35}}),{x:716,y:1010,m:cz(1010)});},{door:.02+.98*sm(t,40.28,40.62),out:x=>{put(x,des,X.p('des',t,{pose:'handles',look:'hat',eyes:[[0,[.7,.35]]],y:-10*st,head:1.6*st,face:{smile:.5,worry:.4,brow:.4}}),{x:mix(1980,1745,sm(t,40.3,41.05)),y:792,m:cz(840),dir:-1});}});}
const CROSS=T(0,[[42.02,.30,1,.0]]),TW=t=>t<42.0?twist(t-41.3,2.6):t<42.62?{turn:0,ik:{N:{x:-60*sm(t,42.0,42.2),y:-34*sm(t,42.0,42.25)*(1-sm(t,42.4,42.62)),a:-10*sm(t,42.0,42.2)*(1-sm(t,42.4,42.6))}}}:twist(t-42.62,1.7);
function fits(c,t){const drop=t>42.0&&t<42.62,at={x:STEM[0]-(862-480)*KN.s,y:STEM[1]+(1272-497)*KN.s,m:cz(1000),mu:833,mid:480,sole:1272};
  closeUp(c,t,[975,520,1.62],x=>{const q=TW(t);if(drop)q.ik.N.x=-60*sm(t,42.0,42.2)*(1-sm(t,42.38,42.62));
   put(x,df,X.p('des',t,{pose:'fit',look:'hat',eyes:[[0,[.6,.7]],[42.15,[.5,1]],[42.5,[.6,.6]]],...q,noHandle:drop,face:{worry:.3,smile:.2}}),at);
   put(x,mary,X.p('mary',t,{pose:'folded',look:'front',eyes:[[0,[.75,.35]],[42.1,[.6,.75]],[42.6,[.75,.35]]],face:{worry:.1,smile:-.5}}),{x:1300,y:1010,m:cz(1010),dir:-1});},{drip:false,on:x=>{const k=sm(t,43.02,43.2);if(k>0)S3.water(x,t,1066,503,556,15,k);}});
  // the first one is no good: it comes off and goes into the sink
  if(drop){const v=t-42.0,fy=Math.min(110,900*v*v*.5+6*v),k=KN.s;c.save();cam(c,975,520,1.62);if(fy<110){df.set(c,p=>[STEM[0]+26*v*4+(p[0]-862)*k,STEM[1]+fy+(p[1]-497)*k],k);df.cross((a,b)=>[a,b],v*220);}c.restore();}}
// ---------------------------------------------------------------- she turns it over
const FL=T(0,[[47.42,.95,1,.97]]);
function seal(c,t){top(c,t);const f=cl(FL(t)),mid=sin(f*Math.PI),br=3*sin(t*1.2),q={x:960,y:440+br-14*mid,k:.86,open:24*mid,rock:3*mid,a:.8*sin(t*.55)};shade(c,966,640,900,430,0,.20);BH.behind(c,q);pbox(c,{x:q.x,y:q.y+4,w:900,a:q.a,flip:f,axis:'x'},TINT);BH.front(c,q);}
const bust=(x,t,p,o)=>put(x,mb,X.p('mary',t,p),{mid:490,sole:1384,...o});
function years(c,t){two(c,t,{fork:true,mary:x=>bust(x,t,{pose:'box',eyes:[[0,[.95,-.45]]],face:{smile:-.4,worry:.4}},{x:712,y:662,m:px(872)*1.02}),moala:X.p('moala',t,{pose:'listen',face:{worry:.8,smile:-.2},eyes:[[0,'mary']],head:2*sm(t,50.3,50.6)})});}
// ---------------------------------------------------------------- she counts on the same fingers
const CI=T(0,[[53.05,.38,1],[53.95,.45,2],[57.55,.6,3]]),TO=T(0,[[61.25,1.1,1,.95]]);
function fingers(c,t){const n=CI(t),u=TO(t),up=T(0,[[55.45,.25,1],[57.15,.3,0],[63.0,.0001,0]])(t),tight=t>64.6;
  closeUp(c,t,[930,600,1.5],x=>{put(x,jay,X.p('jay',t,{pose:'wrap',face:{worry:.7},eyes:[[0,[.75,.25]]]}),{x:1420,y:1150,m:cz(1150),dir:-1,k:.95});
   bust(x,t,{pose:'count',arm:(q=>({N:{...q.N,y:q.N.y+34*u,x:q.N.x-20*u},F:{...q.F,y:q.F.y+44*u}}))(count(n)),eyes:[[0,[.1,.9]],[55.45,[.55,.1]],[57.2,[.1,.9]],[58.75,[.35,.25]],[61.2,[0,.95]],[64.7,[-.15,.35]]],head:-3*up+1.5,face:{worry:.5,smile:-.45,brow:.15}},{x:660,y:872,m:cz(1240)*1.02});});}
const EDG=T(5.5,[[66.75,.9,0,.95]]);
function edge(c,t){top(c,t);const a=EDG(t),q={x:960,y:606+2*sin(t*1.2),k:.80,open:0,rock:.4*sin(t*.9),a};shade(c,968,632,842,490,a,.32);BH.behind(c,q);pbox(c,{x:q.x,y:q.y,w:836,a,flip:0},TINT);BH.front(c,q);}
const HIP=T(0,[[72.5,.6,1,.94]]);
function no(c,t){two(c,t,{cam:[1243,566,1.42],fork:true,box:[-40,-66],mary:mStand(t,{pose:'hang',to:'hips',u:HIP(t),eyes:[[0,'moala'],[75.3,[.2,.1]]],chest:-1.2*sm(t,68.8,69.2),face:{worry:-.2,brow:-.1,smile:-.35}}),des:X.p('des',t,{pose:'hang',look:'hat',face:{worry:.9,smile:-.3}}),moala:X.p('moala',t,{pose:'listen',face:{worry:1,smile:-.35}})});}
const SH=[A,B1,two,boots,had,slide,theBox,clear,brings,fits,washing,seal,years,fingers,edge,no];
function frame(c,t){SH[shot(t)](c,t);}
module.exports={frame,END,wav:V.wav};if(require.main===module)S.run(module.exports);
