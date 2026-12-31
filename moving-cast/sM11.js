// Episode 3, scene 11: The door. Des's shed at first light, the copper door open on the dark kitchen of 1907. Mary goes back. The box goes into her pocket. Upstairs somebody has died. A man in a good coat does not sit down
const E=require('./ep3'),{cam,cl,mix,sm,sin,cos,K:T,lit,put}={...E,lit:require('./light').lit},S=require('./stage'),X11=require('./ep3s11');
const {Art3}=require('./set3'),W=require('./places/shed').shed('dawn'),HK=require('./places/old').hall();const S3=require('./set3');
const {maryLeave,put:pocketWay}=require('./people/maryhat'),{maryForkHat}=require('./people/maryforkhat'),{maryTuck}=require('./people/marytuck'),{moala}=require('./people/moala'),{moalaHop,hopAt}=require('./people/moalahop'),{mateStand}=require('./people/matestand'),{maid}=require('./people/maid'),{soper}=require('./people/soper');
const mb=X11.maryBag(),mt=X11.maryTake(),ml=maryLeave(),mf=maryForkHat(),tk=maryTuck(),mo=moala(),hop=moalaHop(),mate=mateStand(),des=X11.desBag(),jay=X11.jayBox(),md=maid(),so=soper();
// first light: cool, a little pink from the window on the left. the kitchen of 1907: early too, grey blue from its window
const TS=S.tinter([.935,.945,1.0]),TH=S.tinter([.93,.93,.985]);for(const p of[mb,mt,ml,mf,tk,mo,hop,mate,des,jay])p.tint=TS;
const WA=['shed3T','shed3U'].map(n=>{const a=new Art3(n);a.tint=W.A.tint;return a;});
{HK.A=new Art3('hall1907T');HK.A.tint=S.tinter([.88,.885,.955]);}
const in07=(f)=>{for(const p of[mb,mf,mo,md,so])p.tint=TH;f();for(const p of[mb,mf,mo])p.tint=TS;};
const END=59.86,X=E.cast('M11',{mary:mb,jay,moala:mo,des,mate,maid:md,soper:so},{gz:{
 mary:{jay:[.8,.28],des:[.85,-.1],moala:[.85,.0],mate:[.9,-.05],maid:[.85,-.25],soper:[.85,-.05],rest:[.75,.1]},
 jay:{mary:[.72,-.15],moala:[-.9,-.15],des:[-.7,-.2],rest:[.7,.0]},
 moala:{mary:[.75,.05],jay:[.6,.55],des:[-.8,-.15],mate:[-.8,0],maid:[.8,-.1],soper:[.85,-.05],rest:[.7,.1]},
 des:{mary:[.75,.15],moala:[.6,.25],jay:[.6,.4],mate:[-.7,.1],rest:[.7,.15]},
 mate:{mary:[.75,.0],jay:[.6,.35],des:[.55,-.25],moala:[.65,.1],rest:[.7,.1]},
 maid:{mary:[.75,.35],rest:[.4,.75]},soper:{mary:[.98,.04],rest:[.6,.2]}}}),V=X.V;
const m=y=>W.size(y)/1.7,mh=y=>HK.size(y)/1.7;
//         A shed  B way  C what for  D mum  E please  F through  G box  H tuck  I maid  J bag down  K soper  L fork  M shut
const CUT=[0,7.02,11.3,15.55,20.92,25.6,30.38,33.72,35.71,41.85,46.4,51.35,52.32,53.95],shot=t=>{let i=0;while(i+1<CUT.length&&t>=CUT[i+1]-1e-6)i++;return i;};
// ---------------------------------------------------------------- light on people
const LS=[[[0,300,'rgba(255,205,180,.10)'],[1920,760,'rgba(34,34,92,.17)']]],LH=[[[0,300,'rgba(214,232,255,.12)'],[1920,820,'rgba(44,26,52,.18)']]];
const shade=(c,x,y,rx,ry=rx*.13,a=.26)=>{c.fillStyle=`rgba(52,16,30,${a})`;c.beginPath();c.ellipse(x,y,rx,ry,0,0,7);c.fill();};
// the shed: P draws the people; o.out draws somebody behind the copper ring
function shed(c,t,CM,P,o={}){W.A=WA[CM[2]>2?1:0];cam(c,...CM);W.back(c,t,{door:1,behind:'snow',hammer:false,saw:false,spanner:false,rope:false,...o});for(const s of o.sh||[]){cam(c,...CM);shade(c,...s);}lit(c,LS,x=>{cam(x,...CM);P(x);});cam(c,...CM);W.front(c,t);}
const pl=(x,y,dir=1,o={})=>({x,y,m:m(y),dir,...o});
// where everybody is while Mary is still in the shed
const AT={mary:pl(688,934),jay:pl(1206,938,-1,{k:.95}),moala:pl(1378,924,-1),des:pl(1552,935,-1),mate:pl(1752,926,-1)};
const feet=L=>L.map(n=>{const q=AT[n];return[q.x+6,q.y-3,n==='mate'?52:n==='jay'?62:n==='des'?82:78];});
const mateP=(t,x={})=>X.p('mate',t,{pose:'hug',lv:{droop:.3},...x});
function A(c,t){shed(c,t,[1194,560,1.32],x=>{
  put(x,mb,X.p('mary',t,{pose:'bag',swing:1.1*sin(t*.9),eyes:[[0,[.5,.35]],[1.35,[.85,.05]],[2.95,'des'],[5.75,[.6,.5]],[6.6,[.85,.15]]],face:{worry:.35+.9*sm(t,5.2,5.9),smile:-.25-.35*sm(t,5.3,6),brow:.1},head:1.5*sm(t,1.3,1.6)+3.4*sm(t,5.6,6.3),hy:3*sm(t,5.6,6.3)}),AT.mary);
  put(x,mate,mateP(t),AT.mate);
  put(x,des,X.p('des',t,{pose:'hang',look:'hat',eyes:[[0,'mary'],[5.95,'mary']],face:{worry:.75,smile:-.1}}),AT.des);
  put(x,mo,X.p('moala',t,{pose:'hang',eyes:[[0,'mary'],[2.98,'des'],[5.7,'mary']],face:{worry:.7,smile:-.25}}),AT.moala);
  put(x,jay,X.p('jay',t,{pose:'wrap',eyes:[[0,'mary'],[3.05,'des'],[5.5,'mary']],face:{worry:.5}}),AT.jay);},{sh:feet(['mary','jay','moala','des','mate'])});}
// ---------------------------------------------------------------- Jayden stands in her way
const JB=pl(1052,944,-1,{k:.95}),MB=pl(684,944);
const boxOut=T(0,[[7.3,.6,1,.95],[13.2,.7,.55,.95],[15.9,.6,.15,.96]]);
const jayP=(t,x={})=>{const b=boxOut(t);return X.p('jay',t,{pose:'box',arm:{N:{x:-46*(1-b),y:64*(1-b)}},...x});};
function way(c,t){const h=sm(t,7.1,7.5);shed(c,t,[866,512,1.86],x=>{
  put(x,mb,X.p('mary',t,{pose:'bag',eyes:[[0,[.7,.5]],[7.22,[.7,.65]],[7.95,'jay']],face:{worry:1.15-.5*sm(t,9.3,10),brow:.1,smile:-.55},head:3.4-2*sm(t,7.9,8.4),hy:3}),MB);
  put(x,jay,jayP(t,{face:{worry:.9,smile:-.3,brow:.1},eyes:[[0,'mary']],chest:1.2*h}),JB);},{sh:[[690,941,80],[1058,941,64]]});}
const OPEN=T(0,[[14.05,.28,1],[14.75,.4,0]]);      // he opens his mouth. nothing comes
function what(c,t){shed(c,t,[858,442,2.42],x=>{
  put(x,mb,X.p('mary',t,{pose:'bag',eyes:[[0,'jay']],face:{worry:1.0,brow:.22,smile:-.5},head:-1.4*sm(t,12.3,12.8)+1.2*sm(t,14.2,14.9)}),MB);
  put(x,jay,jayP(t,{face:{worry:1.0,smile:-.35,open:.34*OPEN(t),brow:.35*OPEN(t)-.1*sm(t,14.9,15.4)},eyes:[[0,'mary'],[14.55,[.55,.6]],[15.2,[.1,.3]],[15.42,'moala']],head:-1.6*OPEN(t)+2.6*sm(t,14.7,15.2)}),JB);});}
// "Mum. Make her."
const ME=pl(1254,930,-1);
function mum(c,t){const u=sm(t,18.05,18.6)-sm(t,19.7,20.3);shed(c,t,[1036,520,1.62],x=>{
  put(x,des,X.p('des',t,{pose:'hang',look:'hat',eyes:[[0,'jay'],[18.15,'moala']],face:{worry:.9,smile:-.2}}),pl(1452,922,-1));
  put(x,mo,X.p('moala',t,{pose:'hang',eyes:[[0,'jay'],[19.62,'mary']],face:{worry:.95,smile:-.35},head:2.6*sm(t,15.9,16.3)-2.6*sm(t,19.6,20)}),ME);
  put(x,mb,X.p('mary',t,{pose:'bag',eyes:[[0,'jay'],[18.1,'moala'],[20.3,'moala']],face:{worry:.7,smile:-.5}}),MB);
  put(x,jay,jayP(t,{face:{worry:1.05,smile:-.35},eyes:[[0,'moala'],[16.5,'mary'],[17.0,'moala'],[19.9,'mary']],head:-3*sm(t,15.6,15.9)+2*sm(t,18.9,19.5)}),JB);},{sh:[[690,941,80],[1058,941,64],[1256,927,78],[1456,919,80]]});}
// she does
const PL=T(0,[[21.18,.7,1,.95]]);
function please(c,t){const u=PL(t);shed(c,t,[902,500,1.92],x=>{
  const go=.55+.45*sm(t,20.98,21.36),bob=9*Math.abs(sin(go*Math.PI*2));put(x,jay,X.p('jay',t,{pose:'wrap',tin:true,face:{worry:.95,smile:-.3},eyes:[[0,'moala'],[21.7,'mary']]}),pl(mix(1052,1236,.62+.38*sm(t,20.98,21.24)),mix(938,924,go),-1,{k:.95}));
  put(x,mo,X.p('moala',t,{pose:'hang',to:'plead',u,eyes:[[0,'mary']],face:{worry:1.15,smile:-.35,brow:.15},chest:1.6*u+4.5*(1-sm(t,21.08,21.42)),head:1.5*u,y:-bob,arm:{F:{f:2.5*sin(t*1.7)*u}}}),pl(mix(1254,1068,go),mix(930,946,go),-1));
  put(x,mb,X.p('mary',t,{pose:'bag',eyes:[[0,'moala'],[23.75,[.55,.6]],[24.45,'moala']],face:{worry:.8-1.0*sm(t,24.2,24.6),brow:-.12*sm(t,24.2,24.6),smile:-.45+.15*sm(t,24.2,24.6)},head:2.2*sm(t,23.6,24.1)-3.6*sm(t,24.3,24.65),chest:-1*sm(t,24.3,24.8)}),MB);},{sh:[[690,943,80],[1074,943,80]]});}
// ---------------------------------------------------------------- halfway through the door. she stops
const TC=[1300,520,1.72],GO=T(0,[[25.3,1.35,1,.98]]);
function through(c,t){const go=GO(t),q={x:996,y:893,m:m(893),dir:-1},st=(1-go)*42/(m(893)/883),lk=sm(t,26.75,27.1);
  const wx=-34*(1-go),P=X.p('mary',t,{pose:'walk',x:wx,step:{bootL:[-wx,0,0],bootR:[-wx,0,0]},eyes:[[0,[-.2,.3]],[26.5,[.2,.25]],[26.95,'M']],swing:3*(1-go)*sin(t*5)+1*sin(t*.9),head:-4*(1-lk),hx:0,face:{worry:.9,smile:-.45},chest:-1.6*(1-go)});P.face.gaze=[mix(-.55,-.42,lk),mix(.35,.02,lk)];void st;
  const bag=sm(t,29.3,29.85);
  shed(c,t,TC,x=>{
   put(x,mate,mateP(t,{eyes:[[0,'mary'],[29.35,'moala']]}),pl(1800,922,-1));
   put(x,des,X.p('des',t,{pose:'dbag',look:'hat',eyes:[[0,'mary'],[29.3,'moala'],[30.05,'mary']],hold:{x:0,y:-96*bag,a:4*sin(bag*Math.PI)},face:{worry:.8,smile:-.1,brow:.5*sm(t,29.35,29.55)*(1-sm(t,30,30.3))},hy:0}),pl(1630,936,-1));
   put(x,mo,X.p('moala',t,{pose:'hang',eyes:[[0,'mary'],[29.62,'des']],face:{worry:.85,smile:-.25,lid:.2*(sm(t,28.95,29.05)-sm(t,29.15,29.25))},head:3*sm(t,28.9,29.1)-3*sm(t,29.2,29.45)}),pl(1454,930,-1));
   put(x,jay,X.p('jay',t,{...(t<29.92?{pose:'wrap',tin:true}:{pose:'wrap',to:'box',tin:true,u:sm(t,29.92,30.34)}),eyes:[[0,'mary'],[29.35,'moala'],[29.95,'mary']],face:{worry:.9,smile:-.3}}),pl(1288,940,-1,{k:.95}));},
  {sh:[[1294,937,62],[1460,927,78],[1636,933,82],[1806,919,52]],out:x=>lit(x,LS,y=>{cam(y,...TC);put(y,ml,P,q);})});
  // what is still on our side of the copper ring: the arm with the bag, the foot she leaves behind
  lit(c,LS,x=>{x.save();cam(x,...TC);x.beginPath();x.rect(q.x+36,150,400,900);x.clip();put(x,ml,P,q);x.restore();});}
// ---------------------------------------------------------------- "And you?" the box goes from his hand into hers and into her pocket
const TAKE=31.78,mtAt=pl(806,944,1,{mu:870}),jtAt=pl(1190,944,-1,{k:.95});
const RE=T(0,[[31.2,.55,1,.95]]),DN=T(0,[[32.2,1.05,1,.97]]),OUTH=T(0,[[33.28,.4,1,.95]]);
// where her arm has to be so that the box is in the very same place in her hand as in his: worked out once
let HO=null;const jayBoxP=t=>X.p('jay',t,{pose:'box',box:t<TAKE,arm:{N:{x:10+30*sm(t,30.5,31.0)-104*sm(t,TAKE+.08,TAKE+.42),y:-6+124*sm(t,TAKE+.3,TAKE+.95),u:0}},eyes:[[0,'mary'],[31.45,[.7,.7]],[32.0,'mary'],[32.5,[.75,.65]],[33.3,'mary']],face:{worry:1,smile:-.25,brow:.12},head:-1.4*sm(t,30.6,30.9)});
const maryBoxP=(t,F,o={})=>X.p('mary',t,{pose:'pocket',box:'hand',arm:{F},eyes:[[0,[.85,-.1]],[31.25,[.8,.35]],[31.9,[.75,.55]],[32.5,[.45,1]]],face:{worry:.8,smile:-.2},head:-5+5*sm(t,31.2,31.7),...o});
function handover(){if(HO)return HO;const q=S.createCanvas(8,8).getContext('2d'),F={u:-34,f:-50,x:0,y:0,h:0};put(q,jay,jayBoxP(TAKE-.001),jtAt);const b={...jay.boxAt};for(let i=0;i<14;i++){const a=put(q,mt,maryBoxP(TAKE,F),mtAt),z=mt.boxAt;F.h+=b.a-z.a;F.x+=(b.x-z.x)/a.s*.8;F.y+=(b.y-z.y)/a.s*.8;}return HO=F;}
function box(c,t){const w0=handover(),r=RE(t),d=cl(DN(t)),has=t>=TAKE,wp=pocketWay(d),k=1-sm(d,0,.42),rest={u:18,f:14},Z=n=>has?(wp[n]||0)*(1-k)+w0[n]*k:mix(rest[n]||0,w0[n],r),F={};for(const n of['u','f','x','y','h'])F[n]=Z(n);
  shed(c,t,[1000,494,2.72],x=>{put(x,jay,jayBoxP(t),jtAt);put(x,mt,maryBoxP(t,F,{box:has?'hand':'none',inside:d>.62}),mtAt);if(has&&t<TAKE+.42){const a=E.at(jay,jtAt);jay.thumb(x,jayBoxP(t),a.T,a.s);}});}
function tuck(c,t){shed(c,t,[1100,480,2.02],x=>{put(x,des,X.p('des',t,{pose:'dbag',look:'hat',eyes:[[0,[.75,.25]]],hold:{x:0,y:-58},face:{worry:.95,smile:-.05}}),pl(1500,926,-1));put(x,mo,X.p('moala',t,{pose:'hang',eyes:[[0,[.75,.25]]],face:{worry:1,smile:-.1}}),pl(1322,918,-1));const a=T(0,[[33.9,.35,1],[34.35,.35,0],[34.75,.4,1.1],[35.2,.35,.2]])(t);
  put(x,tk,X.p('mary',t,{pose:'tuck',tug:{x:7*a,y:-7*a},eyes:[[0,[.5,.85]],[34.0,[.75,.35]]],face:{worry:.4,smile:.25},jay:{head:-2*sm(t,34.1,34.4),face:{gaze:[-.55,-.35],worry:.9,smile:-.15,lid:X.p('jay',t).face.lid}}}),pl(900,948,1,{mu:738}));});}
// ---------------------------------------------------------------- 1907. the kitchen on the other side
const MK=(y=962)=>({x:632,y,m:408}),CHR=[902,1046,432];
function hall(c,t,CM,P,o={}){cam(c,...CM);HK.back(c,t,{door:true,steam:.6,...o});if(o.fork!==false)forkStove(c);if(o.patch){c.fillStyle=HK.A.tint('#f3ddbe');c.fillRect(1206,132,45,352);}if(o.behind){lit(c,LH,x=>{cam(x,...CM);o.behind(x);});if(o.rail)HK.rail(c);}cam(c,...CM);
  shade(c,CHR[0]+12,CHR[1]-4,88,12,.2);for(const s of o.sh||[])shade(c,...s);const mid=o.mid;if(mid)lit(c,LH,x=>{cam(x,...CM);mid(x);});cam(c,...CM);X11.chair(c,...CHR,HK.A.tint);
  lit(c,LH,x=>{cam(x,...CM);P(x);});cam(c,...CM);X11.table(c,HK.A.tint);HK.front(c,t,{table:false});}
// the carving fork lies on the stove, its handle over the edge
function forkStove(c){const t=HK.A.tint;c.save();c.translate(420,624);c.rotate(-4*Math.PI/180);const g=(P,f)=>{c.beginPath();P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();c.fillStyle=t(f);c.fill();c.strokeStyle='#1a1512';c.lineWidth=2.4;c.lineJoin='round';c.stroke();};
  g([[24,-3],[62,-4],[72,-9],[122,-6],[122,-4],[76,-3],[76,1],[122,2],[122,4],[72,6],[62,2],[24,2]],'#c4c4c6');g([[-30,-7],[-24,-9],[26,-5],[26,4],[-24,8],[-30,6]],'#6b3f1f');c.restore();}
const STEP=T(0,[[35.55,1.0,1,.97],[36.95,1.05,2,.97]]),TR=[[1742,704,338],[1722,794,350],[1704,890,362]];
// one tread after the other: a foot goes ahead, she lets herself down onto it, the other one follows
function maidOn(x,t){const i=t<36.98?0:1,f=cl((t-[35.80,36.98][i])/.90),a=TR[i],b=TR[i+1],L=sm(f,0,.46),B=sm(f,.14,.62),R=sm(f,.56,1),dip=7*sin(cl((f-.46)/.44)*Math.PI),side=(i?-1:1)*5*sin(f*Math.PI);
  const X0=mix(a[0],b[0],B)+side,Y0=mix(a[1],b[1],B)+dip,M0=mix(a[2],b[2],B),k=M0/832,ft=(u,h)=>[(mix(a[0],b[0],u)-X0)/k,(mix(a[1],b[1],u)-Y0)/k-h*sin(u*Math.PI),0],n=ft(L,20),r=ft(R,16),one=i?'bootF':'bootN',two=i?'bootN':'bootF';
  const p=X.p('maid',t,{pose:'carry',cloth:{},t,tears:.9*sm(t,37.4,38.6),step:{[one]:n,[two]:r},eyes:[[0,[.5,.9]],[38.0,'mary'],[41.6,[.55,.75]]],face:{worry:.7,smile:-.5},head:2*(1-sm(t,37.9,38.3))+1.6*sin(cl((f-.5)/.4)*Math.PI),arm:{N:{y:7*sin(cl((f-.52)/.42)*Math.PI)}},chest:(i?1:-1)*1.6*sin(f*Math.PI)});
  put(x,md,p,{x:X0,y:Y0,m:M0,mu:832});}
// she is through; one foot is still in Gumbowie. legs behind and in front of the copper ring
const MOA={x:1090,y:893,m:352};
const legs=(f,x,p,o)=>{const g=mo.g,l=g.legs;g.legs=f;put(x,mo,p,o);g.legs=l;},farLeg=(x,p,o)=>legs((q,pp,F)=>{q.part('shoeF',F);q.part('legF',F);},x,p,o),nearLeg=(x,p,o)=>legs((q,pp,F)=>{q.part('shoeN',F);q.part('legN',F);q.part('hips',F);},x,p,o);
function maidShot(c,t){in07(()=>{const pm=X.p('moala',t,{pose:'bag',eyes:[[0,'mary'],[36.4,'maid'],[41.8,'mary']],face:{worry:.9,smile:-.35},head:1.5*sm(t,41.2,41.6)});
  const MO1={...MOA,x:1100,y:908,m:356};hall(c,t,[1120,556,1.2],x=>{put(x,mb,X.p('mary',t,{pose:'hang',eyes:[[0,'maid'],[41.0,[.85,.02]],[41.75,[.85,.15]]],face:{worry:1.0+.5*sm(t,38.2,39),smile:-.4-.3*sm(t,40.7,41.4),brow:.25*sm(t,36.2,36.5)-.2*sm(t,41,41.6)},head:-2*sm(t,36.2,36.6)+2.5*sm(t,41,41.7),swing:0}),MK());},
  {rail:true,behind:x=>maidOn(x,t),mid:x=>put(x,mo,pm,MO1),sh:[[1104,905,72,10]]});});}
// Doctor Moala puts her bag down
const LOWB=T(0,[[42.55,.75,1,.96],[43.75,.7,0,.96]]);
function bagDown(c,t){in07(()=>{const b=LOWB(t),gone=t>43.42,pm=X.p('moala',t,{pose:gone?'hang':'bag',eyes:[[0,'mary'],[42.4,[.3,1]],[43.7,'mary'],[45.05,[-.9,.05]]],face:{worry:1.1,smile:-.45},chest:5*b,head:5*b-1.5*sm(t,45,45.3),y:44*b,arm:{F:{y:44*b,x:-30*b}}}),q={x:1064,y:893,m:352,dir:-1};
  hall(c,t,[852,424,2.3],x=>{put(x,mb,X.p('mary',t,{pose:'hang',eyes:[[0,[.9,.05]],[43.1,[.6,.75]],[45.0,[.95,-.05]]],face:{worry:1.55,smile:-.75,brow:-.05,lid:.18*sm(t,43.0,43.6)*(1-sm(t,44.95,45.05))},head:4.5*sm(t,43.0,43.9)-5*sm(t,44.98,45.25),hy:5*sm(t,43.0,43.9)*(1-sm(t,44.98,45.25)),chest:1.6*sm(t,42.6,44)-1.6*sm(t,45,45.4)}),MK());},
   {mid:x=>put(x,mo,pm,q)});});}
// ---------------------------------------------------------------- he does not sit down. the same picture as Doctor Moala sitting down in scene 10
const SO={x:1288,y:1012,m:416,mu:828};
function soperShot(c,t){in07(()=>{const pm=X.p('moala',t,{pose:'hang',eyes:[[0,'soper'],[49.3,'mary'],[50.6,'soper']],face:{worry:1.1,smile:-.45,brow:.15*sm(t,48.5,49)}}),MO={x:1092,y:908,m:356};const f=sm(t,49.2,50.4),rd=T(0,[[46.9,.01,0],[48.2,.12,1],[48.6,.2,0]])(t);
  hall(c,t,[960,569,1.44],x=>{put(x,mb,X.p('mary',t,{pose:'hang',eyes:[[0,'soper']],face:{worry:1.3-3.2*f,brow:.1-.6*f,smile:-.6-.2*f},head:1.5-2.5*f,chest:-1.2*f}),MK());
   put(x,so,X.p('soper',t,{pose:'read',eyes:[[0,'mary'],[48.12,[.45,.95]],[48.75,'mary'],[49.55,[.45,.95]],[49.95,'mary']],face:{brow:.1,worry:.1},head:1.2*rd}),SO);},
  {patch:true,mid:x=>put(x,mo,pm,MO),sh:[[1096,905,70,10],[1296,1008,104,14]]});});
  X11.words(c,t,46.75,50.3,'George Soper, investigator',{side:'r'});}
// she reaches behind her. forearm and hand go behind her skirt, only the sleeve stays in front: what the hand does there nobody sees. it comes out again with the fork
{const RG=require('./rgtwin'),P=mf.g.poses,RN=P.reach.front[0],DN_=P.down.front[0],SL={reach:[[318,522],[335,509],[353,508],[374,513],[393,533],[401,553],[397,573],[391,581],[405,592],[470,604],[720,604],[720,240],[240,240],[270,470]],down:[[430,662],[448,657],[456,649],[482,649],[512,656],[531,668],[536,681],[562,680],[720,640],[720,240],[380,240],[400,600]]};
 P.reachB={under:RN,back:P.reach.back,front:[{...RN,with:true,sleeve:SL.reach}]};P.downB={under:DN_,back:P.down.back,front:[{...DN_,with:true,sleeve:SL.down}]};
 const lg=mf.g.legs,jn=mf.joints.bind(mf);mf.joints=(q,k)=>k==='N'&&P[q].under||jn(q,k);mf.g.legs=(S0,q,W)=>{const u=P[q.pose].under;if(u){const fn=RG.limb(u,mf.now('N',q,mf.body,0),mf.body,u);mf.part(u.part,fn);}lg(S0,q,W);};
 const ad=mf.armDraw.bind(mf);mf.armDraw=(a,cur,q,bd,e,sw)=>{if(!a.sleeve)return ad(a,cur,q,bd,e,sw);const fn=RG.limb(a,mf.now(a.k,q,bd,e),bd,a);mf.within(a.sleeve,fn,()=>mf.part(a.part,fn));};}
const R1=T(0,[[51.46,.52,1,.97]]),CLOSE=51.8,OUT=T(0,[[52.3,.5,1,.97]]),R3=T(0,[[52.78,.72,1,.95]]);
function fork(c,t){in07(()=>{const a=R1(t),o=OUT(t),v=R3(t),k=1-sm(v,0,.62),w=.6*sin((t-51.95)*9)*sm(t,51.95,52.05)*(1-sm(t,52.2,52.3));
  const p=t<CLOSE?{pose:'reachB',arm:{N:{u:mix(-6,-40,a),f:mix(2,-19,a),x:-37*a,y:93*a}}}:t<52.78?{pose:'downB',arm:{N:{u:mix(mix(33,6,a),29,o)+w,f:mix(mix(7,-13,a),3,o)-2*w,h:30*o}}}:{pose:'down',to:'fork',u:cl(v),arm:{N:{u:29*k,f:3*k,h:30*k}}};
  hall(c,t,[628,497,1.86],x=>{put(x,mf,X.p('mary',t,{...p,eyes:[[0,'soper']],face:{worry:-.2,brow:-.15,smile:-.4},chest:-1.2*a+1.2*o-1.5*v}),{x:465,y:962,m:408,mu:862,mid:600});},
  {patch:true,fork:t<CLOSE,mid:x=>put(x,mo,X.p('moala',t,{pose:'hang',eyes:[[0,'mary'],[51.8,[.75,.7]],[53.0,'mary']],face:{worry:1.2,smile:-.5,brow:.5*sm(t,52.4,52.7)}}),{x:1040,y:893,m:352,dir:-1})});});}
// the fork comes up. he goes back, Doctor Moala goes back through the door
const UPF=T(0,[[52.34,.62,1,.95]]),LUNGE=T(0,[[52.98,.26,1,.86]]),WIND=t=>sm(t,52.80,52.95)*(1-sm(t,52.98,53.08));
const SHIELD=T(0,[[53.0,.26,1,.9]]),LEANB=T(0,[[53.0,.24,11,.72],[53.5,.4,6,.95]]);
function threat(c,t){in07(()=>{const v=UPF(t),k=1-sm(v,0,.62),g=LUNGE(t),bk=T(0,[[53.02,.42,1,.95]])(t),CM=[905,520,1.52],r=sm(t,53.12,53.62),bob=10*Math.abs(sin(r*Math.PI*2));
  const pm=X.p('moala',t,{pose:'hang',eyes:[[0,'soper'],[52.6,'mary']],y:-bob,chest:-3*sm(t,52.95,53.15),face:{worry:1.3,smile:-.5,brow:.8*sm(t,52.7,52.85),open:.22*sm(t,52.98,53.1)}}),MO={x:mix(1092,1052,r),y:mix(908,868,r),m:mix(356,338,r)},inn=r>.35;
  hall(c,t,CM,x=>{put(x,mf,X.p('mary',t,{pose:'down',to:'fork',u:cl(v),arm:{N:{u:29*k-26*g,f:3*k+30*g,h:30*k+10*g}},eyes:[[0,'soper']],face:{worry:-.3,brow:-.2-.15*g,smile:-.45},chest:2-3*v-5*WIND(t)+13*g,x:-46*WIND(t)+178*g,y:-16*sin(cl((t-52.98)/.24)*Math.PI)}),{x:632,y:962,m:408,mu:862,mid:600});
   const sh=SHIELD(t),ln=LEANB(t),ks=SO.m/828,s1=sm(t,53.14,53.34),s2=sm(t,53.32,53.52),s3=sm(t,53.52,53.70),s4=sm(t,53.68,53.86),bx=105*(s1+s2)/2+95*(s3+s4)/2,fB=105*s1+95*s3,fA=105*s2+95*s4,up=(a,b)=>-34*sin(cl((t-a)/(b-a))*Math.PI);
   x.save();x.translate(SO.x+bx*ks,SO.y);x.rotate(ln*Math.PI/180);x.translate(-SO.x-bx*ks,-SO.y);
   put(x,so,X.p('soper',t,{pose:'read',eyes:[[0,'mary']],chest:2*sh,head:-ln*.45,x:bx,y:-7*Math.abs(sin((t-53.14)*Math.PI*5.2))*sm(t,53.14,53.2)*(1-sm(t,53.82,53.9)),step:{A:[fA-bx,up(53.32,53.52)+up(53.68,53.86),0],B:[fB-bx,up(53.14,53.34)+up(53.52,53.70),0]},arm:{N:{x:10*sh,y:-190*sh},F:{x:10*sh,y:-190*sh,h:-22*sh}},face:{brow:.1+1.3*sm(t,52.72,52.9),worry:.1+1.3*sm(t,52.72,52.95),smile:-.5*sh,open:.62*sm(t,52.98,53.08)}}),SO);x.restore();},
  {patch:true,fork:false,out:x=>{if(inn)lit(x,LH,y=>{cam(y,...CM);put(y,mo,pm,MO);});},mid:x=>{if(!inn)put(x,mo,pm,MO);},sh:[[1296,1008,104,14]]});});}
// ---------------------------------------------------------------- the copper door swings shut
const SHUT=T(.62,[[53.93,.34,0,.98]]),FT=t=>.5+.5*sin(t);void FT;
function shut(c,t){const d=cl(SHUT(t)),h=hopAt(t-54.02,{n:4,dur:.44}),slam=t>54.2?Math.exp(-(t-54.2)*9)*sin((t-54.2)*46)*3:0,hx=1246+30*sm(t,54.0,55.6);
  const CM=[1207,560+slam,1.35];W.A=WA[0];cam(c,...CM);W.back(c,t,{door:d,behind:'snow',hammer:false,saw:false,spanner:false,rope:false,flurry:d});for(const s of[[1486,933,62],[1656,931,82],[1812,923,52]])shade(c,...s);
  lit(c,LS,x=>{cam(x,...CM);const J=t<54.16?0:Math.exp(-(t-54.16)*3.2),jp=-9*(t<54.16?0:Math.exp(-(t-54.16)*9)*sin(Math.min((t-54.16)*20,Math.PI)));
   put(x,mate,mateP(t,{pose:'hug',y:jp*2.4,face:{small:.6*J},eyes:[[0,[.75,.05]],[56.75,[.35,.6]],[57.0,[.7,.05]]],lv:{droop:.3+.25*sm(t,55,57)}}),pl(1806,926,-1));
   put(x,des,X.p('des',t,{pose:'hang',look:'hat',eyes:[[0,[.8,.1]],[54.3,[.6,.7]],[55.4,[.8,.1]],[57.35,[-.75,.1]],[58.95,[.75,.1]]],y:jp*2.1,face:{worry:.95,smile:-.3-.2*J,brow:.9*J,open:.18*J},head:1.5*sm(t,58.95,59.3)-3*J}),pl(1650,934,-1));
   put(x,jay,X.p('jay',t,{pose:'wrap',eyes:[[0,[.8,.1]],[54.35,[.85,.55]],[55.5,[.8,-.05]],[57.4,[-.85,-.1]],[59.0,[.75,.0]]],y:jp*2.6,head:-3*J,face:{worry:1.05,smile:-.45,brow:.9*J,open:.2*J}}),pl(1480,936,-1,{k:.95}));
   put(x,hop,X.p('moala',t,{pose:'hop',eyes:[[0,[.5,1]],[55.7,[.8,.0]]],face:{worry:1.2,smile:-.45,lid:.55*(sm(t,53.9,54.0)-sm(t,55.3,55.8))},hop:h.hop*.55,land:h.land,tilt:h.tilt*.7,chest:h.chest||0,head:(h.head||0),foot:h.foot||{x:0,y:0}}),{x:hx,y:930,m:m(930),dir:-1});if(hop.floor)hop.floor();});
  cam(c,...CM);if(t>54.1)W.flurry(c,t,1-sm(t,54.3,56.2));W.front(c,t);}
const SH=[A,way,what,mum,please,through,box,tuck,maidShot,bagDown,soperShot,fork,threat,shut];
function frame(c,t){SH[shot(t)](c,t);}
module.exports={frame,END,wav:V.wav};if(require.main===module)S.run(module.exports);
