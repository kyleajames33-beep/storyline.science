// Episode 4, scene 10: Counting. The door between them; fourteen nights on the step; then the field, and a cow who has been at it a while
const E=require('./ep3'),{cam,cl,mix,sm,sin,cos,K:T,put}=E,S=require('./stage'),S3=require('./set3'),{lit}=require('./light'),G=require('./things4'),R=Math.PI/180;
const PG=require('./places/garden'),DD=PG.duskDoor(),NS=PG.nightStep(),GD=PG.wide('dusk'),GW=PG.wide(),HT=require('./places/hut4'),HE=HT.eve(),HM=HT.morning(),TU=require('./places/tunnel').tunnel(),FC=require('./places/field').close(),BN=new S3.Art3('n8bench'),BD=new S3.Art3('n8bed'),SO=new S3.Art3('n8stool');
const {jennerDoor}=require('./people/jennerdoor'),{jennerStep}=require('./people/jennerstep'),{jennerFall,laugh}=require('./people/jennerfall'),{jayRest}=require('./people/jayrest'),{jaySlide}=require('./people/jayslide'),{jayStepChin}=require('./people/jaystepchin'),{jayBent}=require('./people/jaybent'),{jayLaugh,jayLaughAt}=require('./people/jaylaugh'),{jayRun,jayRunAt}=require('./people/jayrun'),{jamesBed}=require('./people/jamesbed'),{kneel,jamesLie}=require('./people/kneel'),{jamesSitPoint}=require('./people/jamessitpoint'),{mateStand}=require('./people/matestand'),{mateStepSit,late}=require('./people/matestepsit'),{blossom,alive,lick}=require('./people/blossom');
const jd=jennerDoor(),jst=jennerStep(),jf=jennerFall(),jay=jayRest(),jsl=jaySlide(),jch=jayStepChin(),jbt=jayBent(),jl=jayLaugh(),jr=jayRun(),jb=jamesBed(),kn=kneel(),li=jamesLie(),sp=jamesSitPoint(),ms=mateStand(),mss=mateStepSit(),bl=blossom();
const END=54.31,X=E.cast('J10',{jenner:jd,jay,mate:ms,james:jb},{lipk:1.45,gz:{jenner:{jay:[.80,.95],rest:[.5,.5]},jay:{jenner:[.9,-.25],rest:[.6,.2]},mate:{jay:[.9,0],jenner:[.9,-.1],rest:[.9,0]},james:{rest:[-.85,-.1]}}}),V=X.V;
//          1 at the door 2 off the latch 3 you'll have to wait out here 4 the door between them 5 something massive 6 like a whistle 7 fourteen nights 8 he should have a fever 9 for cuckoos 10 the chick 11 does it mean to 12 morning 13 he runs 14 two small feet 15 am I sick yet 16 the arm 17 in there 18 no 19 he misses 20 your turn
const CUT=[0,4.22,8.72,13.14,14.68,17.46,19.48,21.70,24.92,29.20,30.50,33.62,38.01,40.15,42.18,44.26,47.36,48.66,49.62,50.74,52.03],shot=t=>{let i=0;while(i+1<CUT.length&&t>=CUT[i+1]-1e-6)i++;return i;};
const pm=(A,y)=>A.size(y)/1.75,pl=(t,a,b,o=.3)=>sm(t,a,a+o)*(1-sm(t,b,b+o));
const L_=(CM,L)=>L.map(([a,b])=>[a,b].map(([x,y,k])=>[960+(x-CM[0])*CM[2],540+(y-CM[1])*CM[2],k]));
const ppl=(c,A,CM,f,L)=>{lit(c,L||L_(CM,A.light),x=>{cam(x,...CM);f(x);});cam(c,...CM);};
// ------------------------------------------------ dusk at the hut door. his hand is on the latch, the door stands a little open
const dsh=(c,x,y,rx,ry=rx*.15,a=.34)=>S3.shade(c,x,y,rx,ry,a,'26,14,40');
const JE={x:1482,y:966},JA={x:1742,y:1050},MA={x:520,y:1044};
// 1 = the hand on the latch, 0 = it hangs
const ramp=(t,a,d)=>{const u=cl((t-a)/d),e=.16;return u<e?u*u/(2*e*(1-e)):u>1-e?1-(1-u)*(1-u)/(2*e*(1-e)):(u-e/2)/(1-e);},HAND=t=>1-ramp(t,4.42,.95)+ramp(t,11.5,.66),D0=.14,DR=T(D0,[[12.56,.42,0,.95]]);
const leafAt=(d,x,y)=>{const a=d*78*R,u=(x-676)/553,q=1/(1+.30*u*sin(a));return[676+u*553*cos(a)*q,560+(y-560)*q];};
// he comes to the door, one foot, the other foot, and stops. what is planted stays planted
const jayStep=(t,D,a,m)=>{const s=m/1175,rt=D*(1-sm(t,a-.15,a+.62)),f=(t0,d)=>{const u=cl((t-t0)/d);return[D*(1-sm(u,.1,1)),Math.sin(Math.PI*u)];},F=f(a-.08,.36),N=f(a+.28,.38);return{r:rt,foot:{F:[-(F[0]-rt)/s,-44*F[1],-9*F[1]],N:[-(N[0]-rt)/s,-44*N[1],-9*N[1]]},y:6*Math.sin(Math.PI*sm(t,a,a+.6))};};
function dusk(c,t,CM,je,ja,ma,jr_=0){const d=Math.max(0,DR(t)),h=HAND(t),pull=12*sm(t,12.52,12.98);cam(c,...CM);DD.back(c,t,{door:d,inside:1});
 dsh(c,JE.x+18,JE.y-1,60,8);dsh(c,JE.x-52,JE.y-10,56,8);dsh(c,JA.x+38+jr_,JA.y+1,46,8);dsh(c,JA.x-38+jr_,JA.y-12,44,8);if(ma){dsh(c,MA.x-36,MA.y,40,7);dsh(c,MA.x+34,MA.y-7,38,7);}
 ppl(c,DD,CM,x=>{if(ma)put(x,ms,X.p('mate',t,{pose:'hang',...ma}),{...MA,m:pm(DD,MA.y)*.98});
  put(x,jd,X.p('jenner',t,{pose:'door',to:'hang',u:mix(1,.40,h),foot:{},x:1.6*pull+2*sin(t*.6),...je}),{...JE,m:pm(DD,JE.y)});
  put(x,jay,X.p('jay',t,{pose:'rest',foot:{},...ja}),{...JA,x:JA.x+jr_,m:pm(DD,JA.y),dir:-1});});
 // the ring lies over his fingers as long as he holds it
 if(h>.55){c.save();const [rx,ry]=leafAt(d,1160,518);c.lineCap='butt';for(const [w,q]of[[25,'#1a1512'],[15,'#454355']]){c.strokeStyle=q;c.lineWidth=w;c.beginPath();c.ellipse(rx,ry+5,36,38,0,-.1,Math.PI+.1);c.stroke();}c.restore();}
 DD.front(c,t);}
function s1(c,t){const w=jayStep(t,86,.14,pm(DD,JA.y));dusk(c,t,[1160,530,1.25],{eyes:[[0,'jay'],[3.9,[.5,.5]]],head:-2+1.5*sm(t,3.5,3.9),chest:1.5*sm(t,.2,.6),face:{worry:.25+.4*sm(t,3.5,3.9),brow:.35*sm(t,.1,.4)*(1-sm(t,2.9,3.2))+.5*sm(t,3.5,3.7)}},
 {x:3*sin(t*.8)*sm(t,1,1.5),foot:w.foot,y:w.y,eyes:[[0,[.9,.0]],[.3,'jenner'],[1.9,[.95,.25]],[2.5,'jenner']],head:-1+2.5*Math.sin(Math.PI*cl((t-3.4)/.5)),face:{worry:.4,smile:-.1,brow:.3*sm(t,.3,.5)*(1-sm(t,3.2,3.5))}},{eyes:[[0,[.95,-.1]],[3.6,[.95,.05]]],lv:{up:.2*sm(t,3.6,3.9)}},w.r);}
function s2(c,t){dusk(c,t,[1400,430,1.95],{eyes:[[0,'jay'],[4.34,[-.95,.55]],[5.12,'jay'],[7.6,[.75,.6]],[8.3,'jay']],head:4.5+1*pl(t,4.4,5.0)-.5*sm(t,5.2,5.5)+2*Math.sin(Math.PI*cl((t-7.0)/.5)),chest:1.5*sm(t,5.25,5.7),arm:{F:{u:-6*pl(t,5.5,8.2,.4),f:-10*pl(t,5.5,8.2,.4)+3*sin(t*3.1)*X.on('jenner',t)}},face:{worry:.75-.35*sm(t,5.3,5.8),brow:.45*pl(t,5.4,8.0),smile:.12*sm(t,7.4,7.9)}},
 {x:-20*sm(t,7.7,8.2),foot:{},eyes:[[0,[.95,.35]],[5.2,'jenner'],[7.75,[.55,.9]],[8.35,'jenner']],head:-1+4*pl(t,7.75,8.3,.25),chest:-3*sm(t,7.7,8.2),face:{worry:.5+.25*sm(t,7.6,8),smile:-.2,brow:.15+.25*pl(t,7.0,7.7)}});}
const NO=T(0,[[8.92,.36,1],[10.28,.45,0]]);
function s3(c,t){const w=jayStep(t,-44,8.92,pm(DD,JA.y));w.r+=44;dusk(c,t,[1225,545,1.38],{eyes:[[0,'jay'],[11.5,[-.95,.3]],[12.98,'jay']],head:1.5*sm(t,10.3,10.6)*(1-sm(t,12.9,13.1))+2,face:{worry:.6,brow:.25*pl(t,9.2,10.3),smile:-.15}},
 {arm:{F:{u:-5*NO(t),f:-26*NO(t)+4*sin(t*13)*pl(t,9.1,9.7,.15)}},x:8*sm(t,12.7,13.1),foot:w.foot,y:w.y,eyes:[[0,'jenner'],[11.8,[.98,.25]],[12.7,[.98,.1]]],chest:-3*(1-sm(t,10.3,10.8))+2.5*sm(t,12.5,12.9),head:-1+1.5*sin(t*13)*pl(t,9.0,9.6,.15),face:{worry:.45+.5*sm(t,11.3,12.4),smile:.15*pl(t,9,10.4)-.35*sm(t,11.3,12.0),brow:.2*pl(t,9,10)+.25*sm(t,12.4,12.7)}},null,w.r);}
// ------------------------------------------------ 4. the door between them: the hut on one side of it, the garden on the other
function s4(c,t){const CR=[860,702,1.43],CG=[1000,640,1.5],M=560,box=(x0,x1,f)=>{c.save();c.setTransform(1,0,0,1,0,0);c.beginPath();c.rect(x0,0,x1-x0,1080);c.clip();f();c.restore();};
 box(0,900,()=>{cam(c,...CR);HE.back(c,t,{door:0});dsh(c,489,1000,250,12,.4);lit(c,[[[30,500,'rgba(255,172,60,.16)'],[900,600,'rgba(44,8,40,.24)']]],x=>{cam(x,...CR);put(x,jb,X.p('james',t,{shiver:0,t,eyes:[[0,[-.95,-.05]],[13.98,[-.9,.2]]],head:-2*sm(t,13.2,13.5),face:{worry:.35,brow:.3*sm(t,13.2,13.4)}}),{x:489,y:1004,m:HE.size(1004)/1.75,dir:-1});});cam(c,...CR);HE.table(c);HE.front(c,t);});
 box(900,1920,()=>{cam(c,...CG);GD.back(c,t,{});});c.setTransform(1,0,0,1,0,0);
 S3.poly(c,[[940,954],[1500,954],[1524,990],[1524,1100],[940,1100]],'#6d6a78','#1a1512',6);S3.poly(c,[[940,954],[1500,954],[1524,990],[940,990]],'#9a94a2','#1a1512',5);
 S3.poly(c,[[868,-20],[950,-20],[950,1100],[868,1100]],'#5b383c','#1a1512',8);S3.poly(c,[[920,-20],[946,-20],[946,1100],[920,1100]],'#7d4c49');
 dsh(c,1100,978,150,12);lit(c,[[[1900,400,'rgba(255,140,70,.18)'],[950,900,'rgba(50,20,90,.30)']]],x=>{x.setTransform(1,0,0,1,0,0);const sl=1-sm(t,13.16,13.62);put(x,jsl,X.p('jay',t,{slide:Math.max(0,sl),wake:.35,eyes:[[0,[.5,.9]],[13.95,[-.3,.9]]],head:2-4*pl(t,13.3,13.7,.2)+2*sm(t,13.9,14.3),chest:-1.5*sl,face:{worry:.9,smile:-.4}}),{x:1096,y:982,m:M});put(x,ms,X.p('mate',t,{pose:'hang',eyes:[[0,[.95,.45]]],lv:{droop:.5*sm(t,13.5,14)}}),{x:1676,y:1046,m:M*.94,dir:-1});});}
// ------------------------------------------------ 5, 6. the same tunnel. it doesn't look anything like last time
const gs=(c,x,y,rx,a=.34)=>S3.shade(c,x,y,rx,rx*.16,a,'30,0,20');
const B8={x0:110,y:936,s:1.05},seatY=B8.y-(189-107)*B8.s,OLD={x:1560,y:seatY,h:166};
const bench=(c,dy=0)=>{const s=B8.s;S3.shade(c,B8.x0+818*s,B8.y-4,850*s,13,.34,'20,0,16');c.save();c.translate(B8.x0,B8.y-189*s+dy);c.scale(s,s);BN.put(c,'bench');c.restore();};
const oldOne=(c,o,t)=>{G.old(c,{...o,ab:false});const k=o.h/672,P=(x,y)=>[o.x+(x-272)*k,o.y+(y-596)*k],a=3.2*sin(t*1.25),d=a*.9;c.lineCap='round';for(const [w,q]of[[17,'#0c0a0a'],[7,'#f3e3bd']]){c.strokeStyle=q;c.lineWidth=w*k;c.beginPath();c.moveTo(...P(139,390));c.quadraticCurveTo(...P(178,452),...P(246+d,474));c.moveTo(...P(393,392));c.quadraticCurveTo(...P(350,452),...P(280+d,474));c.stroke();}G.ab(c,...P(262+d*1.6,492),132*k,a);};
function s5(c,t){const d=t-14.68,cm=[962,590,1.06],u=mix(.34,.90,Math.pow(cl(d/2.78),.9)),q=TU.spot(u,800);cam(c,...cm);TU.back(c,t,{dark:mix(.75,1,sm(d,0,1.4)),wave:1.3});const h=TU.size(q.y)*3.0,w=1.7*d;gs(c,q.x,q.y,h*.3);G.smallpox(c,{x:q.x,y:q.y,h,t,walk:w,seed:1,shade:q.shade*.6,gaze:[.3,.3]});const u1=w%1,j=w<1?0:3.4*sm(u1,0,.16)*Math.exp(-5*u1);bench(c,-j*.4);oldOne(c,{...OLD,y:OLD.y-j*.9,t,seed:2,gaze:[-.62,-.35],lid:1-sm(t,16.35,16.5)*(1-.0)},t);cam(c,...cm);TU.front(c,t,{dark:1});}
function s6(c,t){const cm=[1400,790,2.1],d=t-17.46;cam(c,...cm);TU.back(c,t,{dark:1,wave:1.3});const q={x:1160,y:962+14*d,h:770};gs(c,q.x,q.y,300);G.smallpox(c,{...q,t,walk:4.3+1.2*d,seed:1,gaze:[.7,.4]});bench(c);gs(c,1560,990,50);G.old(c,{x:1560,y:992,h:190,t,seed:2,pose:'stand',blow:sm(t,18.2,18.35)*(1-sm(t,19.2,19.35)),gaze:t<18.0?[-.66,.72]:[-.6,-.75]});cam(c,...cm);TU.front(c,t,{dark:1});}
// ------------------------------------------------ 7 to 11. the step at night. three in a row, and nobody looks at anybody
const nsh=(c,x,y,rx,ry=rx*.15,a=.40)=>S3.shade(c,x,y,rx,ry,a,'4,6,26');
const Q={jay:{x:432,y:1066},jen:{x:1016,y:1068},mate:{x:1420,y:1066}};
function night(c,t,CM,o,ja,je,ma){cam(c,...CM);NS.back(c,t,o);
 nsh(c,Q.jay.x+14,Q.jay.y,66,9);nsh(c,Q.jay.x-60,Q.jay.y-16,50,8);nsh(c,Q.jen.x-96,Q.jen.y,58,9);nsh(c,Q.jen.x+96,Q.jen.y,58,9);nsh(c,Q.mate.x-30,Q.mate.y,54,8);nsh(c,Q.mate.x+50,Q.mate.y-6,50,8);nsh(c,Q.jay.x+118,962,110,10);nsh(c,Q.jen.x,962,190,11);nsh(c,Q.mate.x+86,962,80,9);
 const m=pm(NS,1066),LN=L_(CM,[[[1750,160,'rgba(70,90,160,.34)'],[300,900,'rgba(12,16,62,.42)']]]);ppl(c,NS,CM,x=>{plank(x);put(x,jch,X.p('jay',t,{nod:.5,eyes:[[0,[-.7,.35]]],face:{worry:.5,smile:-.35},...ja}),{...Q.jay,m});put(x,mss,X.p('mate',t,{pose:'sit',eyes:[[0,[-.8,.1]]],face:{lid:.3},...ma}),{...Q.mate,m,dir:-1});put(x,jst,X.p('jenner',t,{pose:'sit',look:'down',eyes:[[0,[0,.5]]],face:{lid:.1},...je}),{...Q.jen,m:m*.93});},LN);NS.front(c,t);}
// they sit on a plank on two trestles. without it they hang in the air above the step
const plank=c=>{const P=(q,f,w=5)=>S3.poly(c,q,f,'#1a1512',w);for(const x of[640,1262]){P([[x-6,884],[x+34,884],[x+44,966],[x+4,972]],'#7c4629');P([[x-30,884],[x+6,884],[x-8,966],[x-46,960]],'#98592f');}P([[428,832],[1452,832],[1468,864],[412,864]],'#c98348');P([[412,864],[1468,864],[1468,890],[412,890]],'#98592f');c.strokeStyle='rgba(60,26,12,.55)';c.lineWidth=3;c.lineCap='round';for(const [a,b,y]of[[470,760,846],[700,1010,853],[1120,1420,845],[560,820,878],[1180,1400,876]]){c.beginPath();c.moveTo(a,y);c.lineTo(b,y+1);c.stroke();}};
const moon=t=>.30+.026*(t-21.7);
// her pencil, between the fingers of the hand that lies on the notebook. lay 0 = ready to write, 1 = it leans back, she isn't going to
{const q=mss.g.poses.sit.mid[0],f0=q.fn;q.fn=(S,p)=>{f0(S,p);const k=p.pencil;if(!k)return;const a=mix(-54,-27,k.lay)*R,O=[mix(470,474,k.lay)+(k.x||0),mix(872,878,k.lay)+(k.y||0)],u=[cos(a),sin(a)],n=[-u[1],u[0]],P=(d,o)=>[O[0]+u[0]*d+n[0]*o,O[1]+u[1]*d+n[1]*o],I=(x,y)=>[x,y],Z=(L,c)=>S.poly(L.map(v=>P(...v)),I,c),b=-62,e=172;
 Z([[b-3,0],[b+30,-17],[e,-17],[e+11,-10],[e+11,10],[e,17],[b+30,17]],'#1a1512');Z([[b+30,-11],[e-26,-11],[e-26,11],[b+30,11]],'#eda23f');Z([[b+30,3],[e-26,3],[e-26,11],[b+30,11]],'#cf8430');Z([[b+5,0],[b+28,-10],[b+28,10]],'#e0ab78');Z([[b,0],[b+12,-4.6],[b+12,4.6]],'#2b211c');Z([[e-24,-11],[e-10,-11],[e-10,11],[e-24,11]],'#d8d3cc');Z([[e-8,-11],[e+3,-10],[e+7,-5],[e+7,5],[e+3,10],[e-8,11]],'#dd7c6c');};}
function s7(c,t){const d=t-19.48,n=Math.floor(d/.74);night(c,t,[960,540,1],{moon:((d/.74)+.25)%1,marks:cl((d-.06)/2.02)*14},{head:2*sin(d*2.2),hy:3*sin(d*2.2+.4)},{head:1.5*sin(d*1.9+1)},{head:1.2*sin(d*2.1+2)});void n;}
// 8. nobody says anything. nobody wants to go first. their eyes go sideways, and back
function s8(c,t){night(c,t,[960,650,1.36],{moon:moon(t),marks:14},{wake:.9*pl(t,22.3,23.5,.16)+.75*pl(t,23.98,24.62,.14),eyes:[[0,[-.7,.35]],[22.3,[.95,-.6]],[23.5,[-.6,.7]],[24.02,[.9,-.1]],[24.62,[-.75,.2]]],head:-5*pl(t,22.25,23.5,.25)+3*pl(t,23.55,24.0,.15)+1.2*pl(t,24.02,24.62,.2),hx:7*pl(t,22.25,23.5,.25),hy:-7*pl(t,22.25,23.5,.25)+6*pl(t,23.5,24.7,.3),chest:2*pl(t,22.25,23.5,.3)-1.6*pl(t,23.5,24.7,.3),face:{worry:.5+.45*pl(t,22.3,24.0,.2),brow:.4*pl(t,22.3,23.5,.2)}},
 {eyes:[[0,[0,.5]],[23.95,[.1,.6]]],head:1.5*Math.sin(Math.PI*cl((t-21.85)/.7)),chest:1.5*sm(t,23.7,24.3),p:0,face:{lid:.15,worry:.35}},{eyes:[[0,[-.7,.2]],[24.3,[.85,.0]],[24.78,[-.8,-.15]]],face:{lid:.3-.25*pl(t,24.28,24.78,.12)}});}
// 9. for cuckoos. ...cool
const LU=T(0,[[24.94,.5,1],[28.0,.5,0]]);
function s9(c,t){night(c,t,[772,612,1.95],{moon:moon(t),marks:14},{wake:.55*sm(t,27.45,27.6)*(1-sm(t,29.0,29.2)),eyes:[[0,[-.7,.35]],[25.9,[-.8,-.1]],[27.5,[.85,-.15]],[28.12,[-.7,-.1]]],head:2*pl(t,27.5,28.1,.2)-1.5*sm(t,28.15,28.4),face:{brow:.25*sm(t,27.5,27.7)}},
 {look:'down',lookTo:'up',lu:LU(t),eyes:[[0,[0,.5]],[25.1,[-.75,-.35]],[26.6,[-.5,-.5]],[27.9,[0,.5]]],head:1.5*Math.sin(Math.PI*cl((t-26.55)/.5)),p:0,shrug:.5*pl(t,26.6,27.5,.3),hand:{N:5*pl(t,26.5,27.6,.3),F:-5*pl(t,26.5,27.6,.3)},face:{worry:.3,smile:.1*pl(t,25.4,27.6),brow:.25*pl(t,25.2,27.5)}},{eyes:[[0,[-.8,.1]]]});}
// 10. the day the chick hatches
const LV=T(0,[[29.28,.5,1],[32.9,.5,0]]);
function s10(c,t){night(c,t,[985,602,1.2],{moon:moon(t),marks:14},{wake:.5*sm(t,31.4,31.7),eyes:[[0,[-.7,-.1]],[31.45,[-.35,.5]]],head:-1.5+3*sm(t,31.5,31.9),face:{brow:.3*sm(t,31.5,31.8),worry:.2*sm(t,31.5,31.8)}},
 {look:'down',lookTo:'up',lu:LV(t),eyes:[[0,[-.6,-.35]],[30.8,[-.75,-.05]],[32.85,[0,.5]]],head:1.2*sin(t*1.3),hand:{N:9*pl(t,30.7,32.4,.35),F:-9*pl(t,30.7,32.4,.35)},face:{worry:.4,brow:.2*pl(t,29.4,31)}},
 {eyes:[[0,[-.8,-.15]],[31.9,[-.3,.5]],[32.9,[-.7,.0]]],head:3*sm(t,31.9,32.3)*(1-sm(t,32.9,33.3)),face:{lid:.3-.22*sm(t,31.7,31.9)},lv:{droop:.35*sm(t,31.9,32.5)},pencil:{lay:1}});}
// 10b. she has drawn it, and it does what he says
require('@napi-rs/canvas').GlobalFonts.registerFromPath(__dirname+'/art/patrick-hand-latin-400-normal.ttf','MATEHAND');
const INK='#33475e',EG=[{x:-214,a:-9,t0:31.28,t1:31.74,d:-1},{x:196,a:8,t0:32.02,t1:32.44,d:1},{x:300,a:14,t0:32.60,t1:32.98,d:1}];
function page(c,t){const f=Math.floor(t*8),J=(i,k=2.2)=>k*(S3.rnd(i,f%3+41)-.5)*2;                     // the lines are drawn again eight times a second
 c.setTransform(1,0,0,1,0,0);c.fillStyle='#7d5a46';c.fillRect(0,0,1920,1080);c.save();c.translate(960,560);c.rotate(-.022);c.lineJoin=c.lineCap='round';
 const P=(fl,w,fn,st='#1a1512')=>{c.beginPath();fn();if(fl){c.fillStyle=fl;c.fill();}if(w){c.strokeStyle=st;c.lineWidth=w;c.stroke();}},L=(q,w=9,fl=null,close=false,n=0)=>P(fl,w,()=>{q.forEach(([x,y],i)=>{const X_=x+J(i*3+n),Y_=y+J(i*3+n+1);i?c.lineTo(X_,Y_):c.moveTo(X_,Y_);});if(close)c.closePath();},INK);
 P('rgba(20,10,20,.34)',0,()=>c.roundRect(-806,-470,1660,1200,20));P('#4f8a4a',9,()=>c.roundRect(-840,-500,1680,1200,20));P('#f7f1e0',7,()=>c.roundRect(-742,-462,1548,1160,10));
 for(let i=0;i<12;i++)P(null,3,()=>{c.moveTo(-650,-330+i*84);c.lineTo(770,-330+i*84);},'#cfdcc6');P(null,3,()=>{c.moveTo(-650,-462);c.lineTo(-650,690);},'#e5a79c');
 for(let i=0;i<12;i++){const y=-420+i*94;P('#3a2f2a',0,()=>c.arc(-706,y,11,0,7));P(null,13,()=>{c.moveTo(-706,y);c.quadraticCurveTo(-770,y-34,-846,y+4);});P(null,6,()=>{c.moveTo(-706,y);c.quadraticCurveTo(-770,y-34,-846,y+4);},'#b9bfc4');}
 c.beginPath();c.rect(-742,-462,1548,1160);c.clip();
 c.font='114px MATEHAND';c.fillStyle=c.strokeStyle=INK;c.lineWidth=3.4;c.fillText('CUCKOO, DAY ONE',-600,-254);c.strokeText('CUCKOO, DAY ONE',-600,-254);
 const ell=(x,y,rx,ry,a=0,n=26)=>Array.from({length:n},(_,i)=>{const u=i/n*2*Math.PI,X_=rx*cos(u),Y_=ry*sin(u)*(sin(u)<0?1.14:1);return[x+X_*cos(a)-Y_*sin(a),y+X_*sin(a)+Y_*cos(a)];});
 const egg=(x,y,a,i)=>{L(ell(x,y,62,78,a),9,'#c9e0e8',true,i*60);for(const [u,v]of[[-22,-24],[18,-38],[26,10],[-14,20]])P(INK,0,()=>c.arc(x+u*cos(a)-v*sin(a),y+u*sin(a)+v*cos(a),5.5,0,7));};
 const RIM=196,RX=430;
 // the back of the nest
 L(ell(40,RIM,RX,74).filter(q=>q[1]<RIM+4).sort((a,b)=>a[0]-b[0]),9,null,false,300);
 // where the chick is, and what it does: it gets its back under an egg, and heaves it over the edge
 const hat=sm(t,30.56,30.72),sq=.10*pl(t,30.56,30.86,.1);let cx=-20,lean=0,up=0;for(const e of EG){const g=sm(t,e.t0-.16,e.t0+.02)*(1-sm(t,e.t1-.02,e.t1+.16)),h=sm(t,e.t0,e.t1-.06)*(1-sm(t,e.t1,e.t1+.14));cx=mix(cx,e.x-e.d*104,g);lean+=e.d*(.10*g+.34*h);up+=26*h;}
 const over=sm(t,33.06,33.3);
 EG.forEach((e,i)=>{const u=cl((t-e.t0)/(e.t1-e.t0)),w=Math.max(0,t-e.t1),ex=e.d>0?40+RX+34:40-RX-34;let x,y,a;if(w<=0){const k=sm(u,0,1);x=mix(e.x,ex,k);y=RIM-44-96*Math.sin(Math.PI*.5*k)+(u<=0?0:2*sin(t*60));a=(e.a*R)+e.d*.9*k;}else{x=ex+e.d*210*w;y=RIM-140+(900*w*w-120*w)*1.6;a=e.a*R+e.d*(.9+6*w);}if(y<900)egg(x,y,a,i);});
 // the egg it came out of: two halves at the bottom of the nest, then the chick
 {const X0=cx,Y0=RIM-56-up;c.save();c.translate(X0,Y0);c.rotate(lean);c.scale(mix(.55,1,hat)*(1+sq),mix(.55,1,hat)*(1-sq));
  if(hat<.02){c.restore();const wob=5*sin(t*40)*sm(t,30.5,30.54);egg(-20+wob,RIM-44,wob*.01,9);c.save();}else{
  L([[-74,-16],[-112,-58],[-84,-64]],9,null,false,400);L([[70,-16],[112,-54],[84,-64]],9,null,false,410);          // two bare stumps
  L(ell(0,0,98,92,0,30),10,'#f0b9a4',true,420);L(ell(6,-118,70,62,0,26),10,'#f0b9a4',true,440);
  const op=Math.max(.25*(up>4?1:0),over),b=30*op;L([[60,-136-b*.5],[126,-122-b*.7],[62,-112-b*.1]],9,'#eda23f',true,470);L([[62,-112+b*.1],[120,-106+b],[52,-92+b*.5]],9,'#eda23f',true,480);
  P('#8d6a80',0,()=>c.arc(22,-130,19,0,7));L([[2,-126],[22,-116],[42,-126]],8,null,false,490);L([[-4,-152+6*(1-op)],[44,-160+10*(1-op)]],8,null,false,495);   // the big shut eye
  for(const [x,y,z]of[[-10,-176,-26],[10,-181,-20],[-28,-168,-28]])L([[x,y],[x+z*.3,y+z]],6,null,false,500+x);}c.restore();}
 // the front of the nest: twigs, all over each other
 {const F=ell(40,RIM,RX,74).filter(q=>q[1]>=RIM-4).sort((a,b)=>a[0]-b[0]),B=ell(40,RIM+10,RX*.94,250).filter(q=>q[1]>=RIM).sort((a,b)=>b[0]-a[0]);L(F.concat(B),10,'#e2c48f',true,520);
  for(let i=0;i<30;i++){const u=-1+2*S3.rnd(i,5),v=.12+.74*S3.rnd(i,6),x=40+RX*.92*u*Math.sqrt(1-v*v*.8),y=RIM+70*Math.sqrt(Math.max(0,1-u*u))+170*v*Math.sqrt(Math.max(0,1-u*u)),l=70+60*S3.rnd(i,7),a=(S3.rnd(i,8)-.5)*.9;L([[x-l*cos(a),y-l*sin(a)*.6],[x,y+6],[x+l*cos(a),y+l*sin(a)*.6]],6,null,false,600+i*7);}}
 c.restore();S3.poly(c,[[0,0],[1920,0],[1920,1080],[0,1080]],'rgba(22,26,92,.25)');c.setTransform(1,0,0,1,0,0);}
// 11. does it mean to? it's one day old. her pencil is ready. she doesn't write that down
function s11(c,t){const up=pl(t,36.95,37.45,.18),lay=sm(t,37.42,37.72);night(c,t,[1258,630,2.05],{moon:moon(t),marks:14},{},
 {eyes:[[0,[0,.5]],[35.3,[.05,.4]]],head:-1.5*sm(t,35.0,35.4)+2.5*sm(t,36.6,37.1),chest:1.5*sm(t,36.8,37.4),face:{lid:.1+.2*sm(t,36.7,37.1),worry:.45}},
 {eyes:[[0,[-.55,.2]],[33.74,[.9,-.05]],[35.3,[.9,.05]],[36.92,[-.5,.95]],[37.62,[-.85,-.1]]],head:-3*sm(t,33.72,34.0)*(1-sm(t,36.9,37.2))+4*pl(t,36.95,37.6,.25)-1*sm(t,37.65,37.9),chest:1.5*sm(t,33.7,34.1)*(1-sm(t,37.4,37.8)),
  lv:{t,kick:5*X.on('mate',t)*sin(t*9),droop:.3+.4*sm(t,35.6,36.4),up:.2*pl(t,33.8,35.2)},face:{lid:.05+.28*sm(t,37.5,37.8),worry:.5*sm(t,35.5,36)},arm:{N:{y:-13*up,x:3*up}},pencil:{lay,y:-13*up,x:3*up}});}
// ------------------------------------------------ 12. morning
// the bed he lay in, empty: canvas and pillow as they go on where he was, the blanket pushed down to the foot
const emptyBed=(c,o)=>{const q=E.at(jb,o),J=jb,I=(x,y)=>[x,y],K='#1a1512',CV='#f2e3cc';J.set(c,q.T,q.s);const P=(L,f)=>J.poly(L,I,f),N=(L,w=9)=>J.line(L,I,w,K);
 const po=[[836,700],[872,706],[1000,432],[984,404],[956,410]];P(po,'#a5682f');N(po.concat([po[0]]));
 const cv=[[176,712],[604,762],[1236,736],[820,682]];P(cv,CV);N([cv[2],cv[3],cv[0]]);P([[246,704],[600,752],[640,800],[600,812],[246,778]],'#e3cfb0');N([[236,778],[600,812]]);
 const pl_=[[1120,338],[1050,346],[980,372],[940,410],[928,470],[916,560],[892,640],[900,690],[960,716],[1060,736],[1130,738]];P(pl_,'#f2ede2');N(pl_.slice(0,-1));
 J.part('bed',I);P([[1068,352],[1126,345],[1126,730],[1068,730]],'#f2ede2');N([[1050,346],[1120,338],[1200,337]]);N([[1000,560],[1030,600],[1040,650]],6);N([[985,470],[1030,455]],6);N([[1040,735],[1130,737]],8);
 // the blanket: what hung over the foot still hangs, the rest lies in a heap
 J.part('blanket',(x,y)=>{const u=Math.max(0,x-560);return[x-u*.52,y+12*sm(u,0,90)*(1-sm(u,200,420))-sm(x,760,1060)*10];});};
const hsd=c=>{for(const [x,y]of[[808,1000],[886,1006],[1040,996],[1112,990]])S3.shade(c,x,y,40,5,.3,'92,40,22');S3.shade(c,960,996,190,9,.22,'92,40,22');};
function s12(c,t){const CM=[930,566,1.07],w=cl(T(0,[[38.30,.5,1,.9]])(t)),ln=sm(t,38.75,39.1);cam(c,...CM);
 HM.back(c,t,{wood:w,door:0,garden:x=>{S3.shade(x,1560,892,60,8,.3,'40,70,30');lit(x,L_(CM,HM.light),y=>{cam(y,...CM);put(y,jay,X.p('jay',t,{pose:'rest',foot:{},x:16*ln,y:5*ln,eyes:[[0,[.9,.45]],[39.12,[.98,-.1]],[39.9,[.9,.35]]],chest:3.5*ln,head:3*ln-3*sm(t,39.1,39.35)+2*sm(t,39.85,40.0),face:{worry:.9,smile:-.3,brow:.35*sm(t,38.7,38.95)+.25*sm(t,39.3,39.5),open:.1*sm(t,38.95,39.1)}}),{x:1556,y:892,m:HM.size(892)/1.75,dir:-1});});cam(x,...CM);}});
 hsd(c);lit(c,L_(CM,HM.light),x=>{cam(x,...CM);emptyBed(x,{x:1002,y:1004,m:HM.size(1004)/1.75});});cam(c,...CM);HM.table(c);HM.front(c,t);}
// ------------------------------------------------ 13. the garden. the tree. nobody in it
function s13(c,t){const CM=[1206,600,1.42],Y=806,m=pm(GW,Y);cam(c,...CM);GW.back(c,t,{});const a=jayRunAt(t,{t0:40.15,x0:440,m,rate:2.55,dir:1});S3.shade(c,a.x,Y+3,62,8,.26,'30,70,24');
 ppl(c,GW,CM,x=>put(x,jr,X.p('jay',t,{pose:undefined,k:a.k,nod:0,still:1,chest:0,eyes:[[0,[.9,0]],[40.7,[.6,-.9]],[41.25,[.95,-.05]]],head:-6*pl(t,40.65,41.2,.2),face:{worry:1}}),{x:a.x,y:Y,m,dir:1}));cam(c,...CM);GW.tree(c,t);GW.front(c,t);}   // he runs behind the tree
// ------------------------------------------------ 14 to 20. the field in the morning
const fsh=(c,x,y,rx,ry=rx*.14,a=.32)=>S3.shade(c,x,y,rx,ry,a,'34,90,20'),fm=y=>FC.size(y)/1.75,ML=[[[1700,100,'rgba(255,246,190,.14)'],[300,1000,'rgba(20,80,60,.07)']]];
function field(c,t,CM,sha,draw){cam(c,...CM);FC.back(c,t,{morning:true});if(sha)sha(c);lit(c,L_(CM,ML),x=>{cam(x,...CM);draw(x);});cam(c,...CM);FC.front(c,t);}
// the tongue once more, over his face
bl.g.after=(S_,W)=>{bl.tW=W;};const rot=require('./core').rot,tongue=(x,a,b)=>{const W=bl.tW;bl.set(x,a.T,a.s);bl.part('tongue',(X_,Y_)=>{const u=sm(Y_+(X_-1210)*.3,890,1010),q=rot([X_,Y_],[1222,905],b*.35*u),z=rot(q,rot([1290,985],[1222,905],b*.35),b*sm(X_,1270,1400));return W(...z);});};
// 14. two small feet on the far side of her, flat on the grass. nothing moves but her tail
function s14(c,t){const Y0=812,x0=924;field(c,t,[1372,806,2.1],x=>{fsh(x,x0+60,Y0-3,300,9,.30);fsh(x,1180,960,560,22);},x=>{put(x,li,{breath:0,face:{lid:1}},{x:x0,y:Y0,m:fm(Y0)});put(x,bl,{look:'lick',...alive(t,1)},{x:1100,y:960,m:fm(960),dir:-1});});}
// 15. she has been at it a while
const LK={cow:{x:262,y:900},ja:{x:1206,y:968},jay:{x:1648,y:962}};
const licking=t=>{const on=1-sm(t,45.80,46.02)+sm(t,47.5,47.7),t1=Math.min(t,46.0),l=lick(t1-.2,.86),z={head:9.5,hx:-22,hy:-14,tongue:23};return{head:mix(z.head,l.head,on),hx:mix(z.hx,l.hx,on),hy:mix(z.hy,l.hy,on),tongue:mix(z.tongue,l.tongue,on),on};};
function s15(c,t){const l=licking(t),pt=.5+.5*sin(t*12.6);field(c,t,[1010,570,1.06],x=>{fsh(x,LK.cow.x+60,LK.cow.y-4,640,26);fsh(x,LK.ja.x+20,LK.ja.y-4,340,15);fsh(x,LK.jay.x-76,LK.jay.y-14,54,8);fsh(x,LK.jay.x+62,LK.jay.y,56,8);},x=>{
 const a=put(x,bl,{look:'lick',...alive(t,1),...l,tongue:false,face:{...alive(t,1).face,gaze:[.2,.9]}},{...LK.cow,m:fm(900)}),push=l.on*(l.head);
 put(x,li,X.p('james',t,{nod:.4,breath:.5+.5*sin(t*1.6),hx:-.9*push+1,hy:.5*push,head:-.5*push+1.5*sm(t,46.0,46.3),face:{lid:1,smile:.15,worry:.2,brow:.35*sm(t,46.1,46.4)}}),{...LK.ja,m:fm(LK.ja.y)});tongue(x,a,l.tongue);
 put(x,jbt,X.p('jay',t,{pose:'bent',still:.6,breath:pt*(1-.5*sm(t,46.2,47)),chest:2.4*pt*(1-.5*sm(t,46.2,47)),hy:3*pt,eyes:[[0,[-.75,.75]],[45.2,[-.95,.35]],[45.85,[-.75,.75]]],head:-1+2*sm(t,46.9,47.2),face:{worry:.75-.4*sm(t,46.9,47.2),brow:.2+.2*pl(t,45.2,45.8),open:.22+.12*pt-.22*sm(t,46.4,46.9),smile:-.1+.25*sm(t,46.9,47.2)}}),{...LK.jay,m:fm(LK.jay.y)});});}
// 16, 18. he turns the arm to the light. he looks for a long time
function arm(c,t,CM){const tn=mix(-5,6,sm(t,47.5,48.3))-3*sm(t,49.65,49.95),no=sm(t,49.66,49.84),out=sm(t,50.25,50.7);field(c,t,CM,x=>{if(CM[2]<2.5)fsh(x,812,838,80,10);fsh(x,LK.ja.x+20,LK.ja.y-4,350,16);fsh(x,1290,930,190,16);},x=>{if(CM[2]<2.5)stool(x,812,842,0,.158);   // her milking stool: somebody is going to miss it
 put(x,kn,{james:{breath:.5+.5*sin(t*1.5),face:{lid:S.blink(t,[47.75,50.05]),gaze:t<49.62?[.7,-.55]:[.75,-.7],worry:.35,brow:.3*no}},
  jenner:{breath:.5+.5*sin(t*1.1)-.4*out,chest:1.5*sm(t,47.4,48.0)-2.5*no-1.5*out,head:3*sm(t,47.5,48.2)-5*no,hy:2*Math.abs(V.lip('jenner',t)[0]),face:{open:Math.pow(Math.max(0,V.lip('jenner',t)[0]),1.3),wide:V.lip('jenner',t)[1],gaze:no>.5?[-.75,.45]:[mix(-.1,.3,sm(t,47.6,48.5)),.9],lid:S.blink(t,[49.68]),worry:1.1+.3*no-.5*out,brow:.05+.35*no,smile:-.25+.65*out}},grip:{turn:tn,y:-5*sm(t,47.5,48.3)+4*no,x:2*sm(t,47.5,48.3)}},{...LK.ja,m:fm(LK.ja.y)});});}
const s16=(c,t)=>arm(c,t,[1214,800,1.9]),s18=(c,t)=>arm(c,t,[1206,770,2.9]);
// 17. in there: it has to sit down, all over burrs. the old one goes up and down with his bench
function s17(c,t){const cm=[1120,720,1.42],s=48.80,dn=t>=s+.17,w=t-s-.17,sq=w>0?.07*Math.exp(-7*w)*cos(21*w):0,jump=w>0?15*Math.exp(-6*w)*Math.abs(sin(13*w)):0;cam(c,...cm);TU.back(c,t,{dark:.72});
 const o={x:850,y:960,h:760,t,seed:1,sit:true,cover:1};gs(c,850,955,300);c.save();c.translate(o.x,o.y-46*(dn?0:1-Math.pow(cl((t-s)/.17),2)));c.scale(1+.6*sq,1-sq);c.translate(-o.x,-o.y);G.smallpox(c,{...o,cover:0,gaze:[-.3,.7],lid:.2});
 // the same shapes as last time, and one of them on the knob
 const k=o.h/1172,cx=o.x,cy=o.y+(640-1186)*k;for(let i=0;i<58;i++){const r_=Math.sqrt((i+.6)/58)*.97,a=i*2.39996,X_=470*r_*cos(a),Y_=500*r_*sin(a);if(Math.abs(X_)<150&&Y_>-370&&Y_<190)continue;G.ab(c,cx+X_*k,cy+Y_*k,128*k,i*47+2*sin(t*1.3+i));}
 const K=G.knob('smallpox',{...o});G.ab(c,K.x,K.y+K.r*.3,K.r*3.2,180+K.a);c.restore();
 bench(c,-jump*.6);oldOne(c,{...OLD,y:OLD.y-jump*1.5,t,seed:2,gaze:[-.62,-.15]},t);cam(c,...cm);TU.front(c,t,{dark:.72});}
// 19. he goes to sit on the milking stool. he misses
const stool=(c,x,y,a=0,s=.185)=>{const w=SO.Y.w*s,h=SO.Y.h*s;c.save();c.translate(x-w/2*(a<0?1:-1),y);c.rotate(a*R);c.translate(-w/2+w/2*(a<0?1:-1),-h);c.scale(s,s);SO.put(c,'stool');c.restore();};
const TIP=T(0,[[51.05,.20,-9],[51.27,.22,3],[51.48,.2,0]]),LAND=51.06,OFF0=50.95,DROP=118,jst2=require('./people/jenner2').jenner2(),JF={x:640,y:905};
// while he falls and for a moment after: eyes wide open, mouth a small round hole. only then he sees what happened and laughs
let WOW=false;{const o=jf.g.heads.front.after,sk='#f3b280',ell=(x,y,rx,ry,a)=>Array.from({length:22},(_,i)=>{const u=i/22*2*Math.PI,X=rx*cos(u),Y=ry*sin(u),C=Math.cos(a),Z=Math.sin(a);return[x+X*C-Y*Z,y+X*Z+Y*C];});
 jf.g.heads.front.after=(S_,W,f)=>{if(!WOW)return o(S_,W,f);const a=-.55,eye=(x,y,rx,ry,px,py,r,w)=>{const e=ell(x,y,rx,ry,a);S_.poly(e,W,'#fbf7ee');S_.within(e,W,()=>S_.poly(ell(x+px,y+py,r,r,0),W,'#1a1512'));S_.line(e.concat([e[0]]),W,w);};
  S_.poly([[472,166],[474,140],[492,126],[524,128],[528,148],[510,156],[486,168]],W,sk);S_.poly([[530,104],[546,112],[558,113],[566,120],[556,127],[538,127],[528,118]],W,sk);eye(500,143,21,25,7,-5,7.5,6);eye(546,113,11,16,3,-4,5.5,5.5);
  const m=ell(566,190,13,19,a+.1);S_.poly(m,W,'#3c130d');S_.line(m.concat([m[0]]),W,6.5);};}
function fall(x,t,at){const u=cl((t-OFF0)/(LAND-OFF0)),up=-DROP*(1-u*u),w=t-LAND,b=w>0?-9*Math.exp(-8*w)*Math.abs(sin(15*w)):0,L=sm(t,LAND+.26,LAND+.5);const g=laugh(t-LAND-.28,L);WOW=w<.25;put(x,jf,{pose:'fall',...g,...(w<.25?{arm:{F:{u:52*(1-sm(w,-.02,.2)),f:52*(1-sm(w,-.02,.2))}}}:{}),chest:(g.chest||0)*L+(w>0?3*Math.exp(-6*w)*cos(18*w):-3),y:0,head:(g.head||0)+(w<0?-4:3*Math.exp(-6*w)),laugh:w<0?.12:Math.max(.12*(1-L),(g.laugh||0)*L)},{...at,y:at.y+up+b,m:fm(at.y)});WOW=false;return up;}
// he has got up, the stool is behind him, he looks at the boy and not at the stool: his knees give, his hand feels behind him, there is nothing there
function s19(c,t){const on=t>=OFF0,up=on?-DROP*(1-Math.pow(cl((t-OFF0)/(LAND-OFF0)),2)):-DROP,b=sm(t,50.36,50.88),q=b*b,ov=Math.pow(cl((t-50.76)/.19),2);field(c,t,[752,562,1.28],x=>{fsh(x,1180,956,230,15);fsh(x,402,896,96,11);if(on)fsh(x,JF.x-40,JF.y-4,mix(120,230,1+up/DROP),mix(11,18,1+up/DROP),.34);else{fsh(x,606,JF.y-3,50,9);fsh(x,670,JF.y-10,48,8);}},x=>{stool(x,402,900,TIP(t));put(x,sp,X.p('james',t,{nod:.6,eyes:[[0,[-.75,-.55]],[50.75,[-.8,-.1]],[51.1,[-.8,.1]]],arm:{F:{u:58,f:22}},leg:{N:2*sin(t*1.7),F:-2*sin(t*1.5+1)},face:{smile:.5+.5*sm(t,51.1,51.3),brow:.3+.4*sm(t,51.05,51.15)}}),{x:1180,y:962,m:fm(962)});if(on)fall(x,t,{x:JF.x-30,y:JF.y});else{
  const g=laugh(t-49.9,.8);put(x,jst2,X.p('jenner',t,{pose:'hang',foot:{},still:.5,eyes:[[0,[.95,.45]],[50.1,[-.6,.2]],[50.3,[.95,.45]]],x:-64*b-20*ov,y:150*q+70*ov,chest:7*b+(g.chest||0)*.5,head:-3*b+(g.head||0)*.4,sway:-.8*b-13*ov,arm:{N:{u:16*b+20*ov,f:-22*b},F:{u:-26*b-40*ov,f:-20*b}},face:{smile:.9-1.1*ov,brow:.5+.4*ov,open:(.10+.08*Math.abs(sin(t*15)))*(1-ov),lid:.15*(1-ov),worry:-.2+.6*ov}}),{x:634,y:JF.y+2,m:fm(JF.y)});}});}
// 20. your turn. Jayden's laughing. then he isn't
const ON=t=>1-sm(t,53.02,53.38);
function s20(c,t){const on=ON(t),q=jayLaughAt(t,on),JS={x:1180,y:962},JL={x:1600,y:972};field(c,t,[1060,640,1.2],x=>{fsh(x,402,896,96,11);fsh(x,JF.x-40,JF.y-4,230,18);fsh(x,JS.x,JS.y-6,230,15);fsh(x,JL.x-62,JL.y-1,58,8);fsh(x,JL.x+50,JL.y+1,56,8);},x=>{stool(x,402,900,0);fall(x,t,{x:JF.x-30,y:JF.y});
 put(x,sp,X.p('james',t,{nod:.6,eyes:[[0,[.95,-.35]]],arm:{F:{u:-7+2*sin(t*5)*X.on('james',t),f:-2}},leg:{N:3*sin(t*1.7),F:-3*sin(t*1.5+1)},face:{smile:1,brow:.3}}),{...JS,m:fm(JS.y)});
 put(x,jl,X.p('jay',t,{pose:'belly',...q,still:.7,foot:{},eyes:[[0,[-.9,.5]],[53.5,[-.9,.5]],[53.85,[-.35,.9]]],head:(q.head||0)*on-11*(1-on)-2*sm(t,53.8,54.05),face:{laugh:on,open:on>.02?q.open:0,worry:.95*(1-on),smile:.3*on-.45*(1-on),brow:.3*(1-on)}}),{...JL,m:fm(JL.y)*1.04});});}
const SH=[s1,s2,s3,s4,s5,s6,s7,s8,s9,s10,page,s11,s12,s13,s14,s15,s16,s17,s18,s19,s20];
// time put in (ins in lips/talk.json): the stool stands there by itself for a moment before he comes down next to it. shots 19 and 20 run on the old times
const I1=20/24;
function frame(c,u){const late=u>=50.74+I1-1e-6,t=u<50.74-1e-6?u:u-I1;if(u>=50.74-1e-6&&t<52.03-1e-6)s19(c,t);else SH[shot(t)](c,t);}
module.exports={frame,END:END+I1,wav:V.wav,CUT:CUT.map(q=>q>51?q+I1:q)};if(require.main===module)S.run(module.exports);
