// Episode 4, scene 13: Roses. Berkeley, years later: James is thirty, his little girl on the step, the old man asleep in his chair
const E=require('./ep3'),{cam,cl,mix,sm,sin,cos,K:T,put}=E,S=require('./stage'),S3=require('./set3'),{lit}=require('./light'),{words}=require('./ep3s11'),F=require('./form4');
const PR=require('./places/roses'),RW=PR.wide(),RC=PR.close(),{james30}=require('./people/james30'),{james30Tie}=require('./people/james30tie'),{james30Sit}=require('./people/james30sit'),{littleGirl}=require('./people/littlegirl'),{jennerOld,sleep}=require('./people/jennerold'),{jayRest}=require('./people/jayrest'),{jayWall}=require('./people/jaywall'),{mateStand}=require('./people/matestand'),{des}=require('./people/desstand');
const F13=require('./people/standing');
const ja=james30(),jt=james30Tie(),ji=james30Sit(),lg=littleGirl(),jo=jennerOld(),jay=jayRest(),jw=jayWall(),ms=mateStand(),dz=des();
const END=47.88,X=E.cast('J13',{james30:ja,jay,girl:lg,des:dz,mate:ms},{lipk:1.45,gz:{james30:{jay:[.95,.1],rest:[.9,.2]},jay:{james30:[.95,-.15],rest:[.9,0]},girl:{james30:[-.7,-.6],jay:[.7,-.5],rest:[-.7,-.6]},des:{james30:[.95,0],jay:[.95,.05],rest:[.95,.2]},mate:{james30:[.95,-.05],jay:[.95,.05],rest:[.95,.2]}}}),V=X.V;
//          1 years later 2 you haven't grown 3 he's asleep 4 your house 5 twenty times 6 did he ask you 7 went home 8 do you still get it 9 anywhere 10 the little girl 11 on the wall 12 we shook on it 13 another line
const CUT=[0,2.22,6.86,10.14,14.74,19.52,24.72,28.22,31.80,36.34,38.20,41.24,45.20],shot=t=>{let i=0;while(i+1<CUT.length&&t>=CUT[i+1]-1e-6)i++;return i;};
const wm=y=>RW.size(y)/1.75,gsh=(c,x,y,rx,ry=rx*.16,a=.32)=>S3.shade(c,x,y,rx,ry,a,'40,90,24'),sw=(t,i)=>3.0*sin(t*(.5+.05*i)+i*1.9),LT=RW.light||[[[0,0,'rgba(255,248,200,.12)'],[1500,1080,'rgba(90,110,40,.10)']]];
const TI={x:1292,y:806},AR={x:1296,y:848},GI={x:1490,y:768},OL={x:590,y:905},DE={x:128,y:842},MA={x:286,y:806};
// the handle of the door sat right behind his neck: it is on the other side of the door now
function knob(c){S3.poly(c,[[1310,426],[1352,426],[1352,476],[1310,476]],'#b36e31');S3.line(c,[[1347.7,425],[1347.7,477]],'#1a1512',2.3);const d=(x,y,r,f)=>{c.fillStyle=f;c.beginPath();c.arc(x,y,r,0,7);c.fill();};S3.poly(c,[[1519,430],[1533,430],[1532,437],[1520,437]],'#60350f');d(1526,416,17.6,'#1a1512');d(1526,416,13.2,'#5e5a57');d(1523,411,5,'#979390');}
function roses(c,t,CM,draw,sha,o={}){cam(c,...CM);RW.back(c,t,{});knob(c);if(t>=10.14&&o.bow)bowAt(c,t);
 if(!o.noOld){gsh(c,OL.x-50,OL.y+4,186,17,.30);}if(!o.noCrew){gsh(c,DE.x-26,DE.y-8,40,7);gsh(c,DE.x+36,DE.y-2,38,7);gsh(c,MA.x-34,MA.y-8,38,7);gsh(c,MA.x+34,MA.y-2,38,7);}if(sha)sha(c);
 lit(c,LT,x=>{cam(x,...CM);if(!o.noCrew){put(x,dz,X.p('des',t,{pose:'hang',look:'hat',foot:{},x:sw(t,4),eyes:o.desE,face:{smile:.2,worry:.3}}),{...DE,m:wm(DE.y)});put(x,ms,X.p('mate',t,{pose:'point',lines:4,eyes:o.mateE}),{...MA,m:wm(MA.y)});}
  draw(x);if(!o.noOld)put(x,jo,{pose:'sleep',...sleep(t)},{...OL,m:wm(OL.y)});});cam(c,...CM);RW.front(c,t,{});}
const girl=(x,t,o={})=>put(x,lg,X.p('girl',t,{hair:1.5*sin(t*.9),foot:{N:.5+.5*sin(t*4.2)*(sin(t*.7)>.2?1:0),F:0},...o,face:{smile:.6,...o.face}}),{...GI,m:wm(GI.y)*1.02});
const tie=(x,t,o={})=>put(x,jt,X.p('james30',t,{pose:'tie',x:sw(t,2),...o}),{...TI,m:wm(TI.y)});
const jr=(x,t,A,o={})=>put(x,jay,X.p('jay',t,{pose:'rest',foot:{},x:sw(t,1),...o}),{...A,m:wm(A.y),dir:-1});
const jsh=(q,A)=>{gsh(q,A.x+18,A.y-1,40,7);gsh(q,A.x-32,A.y-10,38,6);},tsh=q=>{gsh(q,TI.x-26,TI.y-3,34,6);gsh(q,TI.x+30,TI.y-3,34,6);};
// one hand down, the other still at the rose: his near arm hanging, from people/james30.js, mirrored and laid on this page (pose 'one'). tie > one: p.to,p.u
{const k=822/874,S0=[650,533],f=([x,y])=>[S0[0]-(x-325)*k,S0[1]+(y-440)*k],go=a=>Array.isArray(a)?(a.length===2&&typeof a[0]==='number'&&typeof a[1]==='number'?f(a):a.map(go)):a&&typeof a==='object'?Object.fromEntries(Object.entries(a).map(([x,y])=>[x,go(y)])):a;
 jt.D={...jt.D,parts:{...jt.D.parts,dnN:go(require('./core').art('james30').parts.armN)}};const F_=jt.g.poses.tie.back[0];jt.g.poses.one={sw:.52,back:[F_],front:[{k:'N',part:'dnN',S:S0,E:f([300,650]),W:f([295,845])}]};
 // the shoulder of the raised arm, which the other sleeve hid
 const ad=jt.armDraw.bind(jt);jt.armDraw=function(a,...q){const p_=q[1]||{};if(a.part==='dnN'||a.part==='armN'&&p_.to==='one'&&p_.u>.16){const b=jt.body;jt.poly([[440,454],[470,428],[530,404],[534,440],[490,481],[468,471],[444,478]],b,'#f7e1c4');jt.line([[462,430],[484,424],[510,414],[534,406]],b,9);}if(a.part==='dnN'){const b=jt.body;const V_=[[634,448],[662,460],[682,490],[688,545],[684,614]];jt.poly([...V_,[650,606],[630,520]],b,'#8e5933');jt.line(V_,b,9);}ad(a,...q);};
 // the knot he made: a bow in his fingers, its two ends hang
 const last=jt.g.last;jt.g.last=(S,p,...q)=>{if(!p.bow)return last(S,p,...q);const A0=S.held.F(283,61),hb=p.have??1,A=[mix(283,A0[0],hb),mix(61,A0[1],hb)],I=(x,y)=>[x,y],w=p.bow,L=[[[0,0],[-26,-14],[-34,4],[-18,10],[0,0]],[[0,0],[24,-16],[34,0],[18,9],[0,0]],[[0,0],[-8,22],[-3,46+4*w]],[[0,0],[9,20],[15,38]]].map(P=>F13.sp(P.map(([x,y])=>[A[0]+x+w*y*.05,A[1]+6+y])));for(const P of L)S.line(P,I,10.5);for(const P of L)S.line(P,I,4.6,'#c98a52');};}
// one sleeve for the whole scene: on the arm with the scars it is pushed up to the shoulder from the first picture on, as in james30's 'arm' and on the wall. the drawn forearm and the drawn top of the sleeve stay, between them the bare arm
// q: keep = [forearm, top of the sleeve], L,R = the two edges of the bare arm from the hand to the shoulder, sh = shadow, roll = the pushed up cloth, fold = lines in it, scars = [from, elbow, to]
const {scarRow}=require('./people/james30'),SKIN='#f7a672',SHAD='#e48c58',CREAM='#f7e1c4',CRD='#cbb695',INK_='#1a1512',spl=F13.sp;
function bare(S,n,W,q,part){const L=spl(q.L),R_=spl(q.R),z=q.z;S.poly(L.concat(R_.slice().reverse()),W,SKIN);S.poly(spl(q.sh.concat([q.sh[0]])),W,SHAD);S.within(q.keep[0],W,()=>part(n,W));S.line(q.seam,W,7*z,SKIN);S.line(L,W,9*z);S.line(R_,W,9*z);S.within(q.keep[1],W,()=>part(n,W));
 const P=spl(q.roll.concat([q.roll[0]]));S.poly(P,W,CREAM);S.poly(spl(q.dark.concat([q.dark[0]])),W,CRD);S.line(P,W,9*z);for(const f of q.fold)S.line(spl(f),W,4*z);
 const [A,B,C]=q.scars,O=[],d=21.5*z,seg=(a,b,o)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]);let k=o;for(;k<l;k+=d)O.push([mix(a[0],b[0],k/l),mix(a[1],b[1],k/l)]);return k-l;};const o=seg(A,B,0);seg(B,C,o);scarRow(S,O,W,1,6.2*z);}
const QF={z:.94,seam:[[311,280],[256,316]],keep:[[[-40,-40],[420,-40],[420,120],[317,276],[247,322],[60,360]],[[415,452],[452,388],[560,380],[560,560],[470,560]]],
 L:[[231,284],[250,326],[268,368],[296,408],[338,452],[392,508]],R:[[297,257],[322,290],[342,326],[368,356],[406,388],[446,420]],sh:[[238,296],[256,330],[276,370],[304,408],[346,452],[388,494],[376,496],[330,452],[290,410],[264,368],[246,326]],
 roll:[[384,430],[398,396],[428,368],[456,372],[468,394],[446,430],[420,470],[404,508],[380,512],[366,492],[370,460]],dark:[[372,486],[380,504],[398,502],[408,478],[394,490]],fold:[[[392,450],[412,420],[438,396]]],scars:[[350,418],[300,356],[214,172]]};
const QN={z:1,seam:[[258,690],[324,691],[328,693]],keep:[[[150,690],[268,690],[338,694],[460,694],[460,1100],[150,1100]],[[200,330],[460,330],[460,430],[330,440],[240,434]]],
 L:[[250,716],[252,680],[256,640],[258,596],[262,550],[268,500],[276,452]],R:[[331,716],[333,680],[342,640],[354,596],[366,550],[376,496],[384,450]],sh:[[255,660],[260,600],[265,550],[271,500],[280,462],[292,464],[282,510],[275,556],[268,606]],
 roll:[[288,420],[272,442],[276,472],[312,488],[354,485],[392,471],[402,446],[394,422],[340,432]],dark:[[278,464],[304,480],[354,478],[394,462],[354,468],[306,470]],fold:[[[288,456],[326,464],[370,457]]],scars:[[330,508],[302,664],[284,820]]};
for(const [P,n,q]of[[jt,'armF',QF],[ja,'armN',QN]]){const part=P.part.bind(P);P.part=function(m,W){return m===n?bare(P,n,W,q,part):part(m,W);};}
// he can look up at the rose: the head of the other drawing, laid on the neck of this one
{const k=874/822,f=([x,y])=>[470+(x-598)*k,320+(y-405)*k],go=a=>Array.isArray(a)?(a.length===2&&typeof a[0]==='number'&&typeof a[1]==='number'?f(a):a.map(go)):a&&typeof a==='object'?Object.fromEntries(Object.entries(a).map(([x,y])=>[x,go(y)])):a,A=require('./core').art('james30tie'),H=jt.g.heads.tie,e=q=>({...q,pc:f(q.pc),pr:q.pr.map(v=>v*k),pk:q.pk.map(v=>v*k),lw:q.lw*k});
 ja.D={...ja.D,parts:{...ja.D.parts,...Object.fromEntries(['headT','neckT','browNT','browFT'].map(n=>[n,go(A.parts[n])]))},eyes:{...ja.D.eyes,NT:go(A.eyes.NT),FT:go(A.eyes.FT)}};
 ja.g.heads.tie={...H,under:[[[430,270],[500,290],[548,330],[534,410],[508,440],[470,392],[428,330]],'#e48c58'],neck:f(H.neck),neckTo:H.neckTo*k,eyes:{N:e(H.eyes.N),F:e(H.eyes.F)},mouth:{...H.mouth,L:f(H.mouth.L),R:f(H.mouth.R),h:H.mouth.h*k},brows:H.brows.map(([n,o,d])=>[n,f(o),d])};ja.g.turn={...ja.g.turn,'front>tie':[-16,0,18]};}
// the bow he tied stays at the rose when he isn't there
const BOW=[1292+(283-527)*wm(806)/822,806-(1508-61)*wm(806)/822];
function bowAt(c,t){const s=wm(806)/822,w=1+.5*sin(t*1.3),L=[[[0,0],[-26,-14],[-34,4],[-18,10],[0,0]],[[0,0],[24,-16],[34,0],[18,9],[0,0]],[[0,0],[-8,22],[-3,46+4*w]],[[0,0],[9,20],[15,38]]].map(P=>spl(P.map(([x,y])=>[BOW[0]+(x+w*y*.05)*s,BOW[1]+(6+y)*s])));for(const [lw,col]of[[10.5,INK_],[4.6,'#c98a52']])for(const P of L)S3.line(c,P,col,lw*s);}
// pulls the string, lets go, pulls again
const TIE=t=>{const u=(t*.55)%1;return sm(u,.1,.35)*(1-sm(u,.7,.9));},work=(t,k=1)=>({tie:TIE(t)*k,arm:{N:{u:mix(1.5*sin(t*.9),2.5*sin(t*1.7),k),f:3*sin(t*2.3)*k},F:{u:mix(1.5*sin(t*.9+1),2*sin(t*1.7+.6),k),f:-3*sin(t*2.3+.4)*k}}});
const J1={x:1792,y:884};
// the last knot of the morning: pulled tight at 1.3. then his near hand comes down, the other one stays at the rose
const KNOT=t=>t<.95?.5-.5*cos(t*6.6):sm(t,1.0,1.28),DOWN=t=>cl((t-2.90)/.66);
const one=(x,t,o={})=>put(x,jt,X.p('james30',t,{pose:'one',x:sw(t,2),bow:1+.5*sin(t*1.3),...o}),{...TI,m:wm(TI.y)});
// ------------------------------------------------ 1, 2. James?
const LK=T(0,[[1.50,.68,1]]);
function s1(c,t){roses(c,t,[960,540,1.0],x=>{girl(x,t,{eyes:[[0,'james30'],[1.9,[.7,-.4]]]});tie(x,t,{...work(t,1-sm(t,1.1,1.4)),tie:KNOT(t),look:'tie',lookTo:'look',lu:LK(t),eyes:[[0,[-.6,-.7]],[1.45,'jay']],face:{smile:.3}});jr(x,t,J1,{eyes:[[0,[.95,-.2]],[1.2,[.9,.3]],[1.8,'james30']],face:{worry:.3}});},q=>{tsh(q);jsh(q,J1);});}
function s2(c,t){roses(c,t,[1334,500,1.66],x=>{girl(x,t,{eyes:[[0,'james30'],[4.5,'jay'],[5.9,'james30']]});const dn=DOWN(t),tg=Math.sin(Math.PI*cl((t-5.0)/.5));tie(x,t,{to:'one',u:dn*.9999,tie:1,bow:t>2.95?1+.5*sin(t*1.3):0,arm:{N:{u:2*Math.sin(Math.PI*cl((t-3.5)/.5)),f:2.5*Math.sin(Math.PI*cl((t-3.55)/.6))},F:{u:-2.5*tg,f:-4*tg}},x:sw(t,2)*.6+9*sm(t,2.9,3.6),chest:1.6*sm(t,2.95,3.6),look:'look',eyes:[[0,'jay'],[5.95,[-.5,.5]],[6.6,'jay']],head:-1+2*Math.sin(cl((t-5.9)/.6)*Math.PI),face:{smile:.75,brow:.3}});
 jr(x,t,J1,{eyes:[[0,'james30'],[3.95,[.9,.35]],[4.25,'james30'],[6.3,[.95,.25]]],head:-1+2*sm(t,3.9,4.1)*(1-sm(t,4.2,4.4)),chest:-2*sm(t,4.1,4.4),face:{worry:.45,brow:.7*sm(t,3.9,4.2),smile:.25*sm(t,5.5,5.9)}});},q=>{tsh(q);jsh(q,J1);},{noOld:true,noCrew:true});}
// ------------------------------------------------ 3. he has only just got the hang of it
function s3(c,t){roses(c,t,[584,596,1.65],()=>{},null,{desE:[[0,[.9,.45]],[9.4,[.9,.35]]],mateE:[[0,[.9,.6]]]});}
// ------------------------------------------------ 4. is this your house?
function s4(c,t){const g=Math.sin(Math.PI*cl((t-11.85)/1.3)),up=sm(t,13.15,13.4)*(1-sm(t,14.05,14.3)),ar_=sm(t,14.42,14.8);roses(c,t,[1278,520,1.5],x=>{girl(x,t,{eyes:[[0,'jay'],[12.0,'james30'],[13.4,[-.2,-1]],[14.5,'james30']]});
 put(x,ja,X.p('james30',t,{pose:'hang',foot:{},x:sw(t,2)+7*sm(t,11.7,12.2),chest:1.5*sm(t,11.75,12.2)-2*up,eyes:[[0,'jay'],[11.95,[-.95,.2]],[12.75,'jay'],[13.15,[.6,-.95]],[14.0,'jay'],[14.36,[.15,1]]],head:-1+2*g-7*up+7*sm(t,14.38,14.7),arm:{N:{u:-15*ar_,f:-26*ar_},F:{u:-5*g,f:-18*g}},face:{smile:.5,brow:.2+.2*up}}),{...AR,m:wm(AR.y)});
 jr(x,t,J1,{eyes:[[0,[.9,-.45]],[10.9,[.95,-.6]],[11.95,'james30'],[13.5,[.5,-.95]],[14.3,'james30']],head:-1-2*sm(t,10.3,10.6)*(1-sm(t,11.8,12.1))-3*sm(t,13.5,13.75)*(1-sm(t,14.3,14.5)),face:{worry:.2,brow:.3,smile:.15}});},q=>{gsh(q,AR.x-26,AR.y-3,40,7);gsh(q,AR.x+34,AR.y-9,38,6);jsh(q,J1);},{bow:true,noOld:true,noCrew:true});}
// ------------------------------------------------ 5. twenty times
const J2={x:1698,y:880},DN=T(0,[[19.5,.62,55],[19.5,.01,55]]);
const arm=(x,t,o={})=>put(x,ja,X.p('james30',t,{pose:'arm',foot:{},x:sw(t,2),...o}),{...AR,m:wm(AR.y)});
const ash=q=>{gsh(q,AR.x-26,AR.y-3,40,7);gsh(q,AR.x+34,AR.y-9,38,6);jsh(q,J2);};
function s5(c,t){const u=T(55,[[14.64,.66,0,.95]])(t);roses(c,t,[1446,500,2.05],x=>{girl(x,t,{eyes:[[0,'james30']]});arm(x,t,{arm:{N:{u:u+1.2*sin(t*1.1),f:0}},eyes:[[0,[.5,.95]],[16.9,'jay'],[17.9,[.5,.95]],[18.6,'jay']],head:7-7*sm(t,16.85,17.1)+5*sm(t,17.85,18.05)*(1-sm(t,18.5,18.7)),face:{smile:.35,brow:.3*sm(t,16.9,17.2)}});
 jr(x,t,J2,{eyes:[[0,[.8,.55]],[17.2,'james30'],[17.9,[.8,.55]],[19.2,[.95,.35]]],head:3-3*sm(t,17.1,17.3)+2*sm(t,17.85,18.1),chest:2*sm(t,14.8,15.3),face:{worry:.65,brow:.25,smile:-.15}});},ash,{bow:true,noOld:true,noCrew:true});}
// ------------------------------------------------ 6. did he ask you?
const LOW=T(4,[[19.56,.66,55]]);
function s6(c,t){roses(c,t,[922,570,1.11],x=>{girl(x,t,{eyes:[[0,'james30']]});arm(x,t,{arm:{N:{u:LOW(t),f:0}},eyes:[[0,'jay'],[22.6,[.6,.5]],[23.3,'jay'],[24.2,[.7,.6]]],head:1+2*sm(t,22.55,22.8)*(1-sm(t,23.2,23.5)),face:{smile:.35,brow:.25}});
 jr(x,t,J2,{eyes:[[0,[.95,.4]],[20.4,'james30'],[22.6,[.95,.4]],[23.3,'james30']],head:1-2*sm(t,20.3,20.6),face:{worry:.5,brow:.15,smile:-.1}});},ash,{bow:true,desE:[[0,[.9,.4]],[20.6,'jay'],[22.2,'james30']],mateE:[[0,[.9,.5]],[22.2,'james30']]});}
// ------------------------------------------------ 7. went home
const FALL=t=>{const l=sm(t,27.34,27.58),v=cl((t-27.58)/.34),e=v*v*(3-2*v),z=t-27.92,w=z>0?6*Math.exp(-5*z)*sin(9*z):0,ph=73.3-11*l+34.5*e+w,ps=45.4-13*l+59.1*e+1.3*w;return e>=.5?{pose:'hang',N:{u:ph-96.8,f:ps-91.5-(ph-96.8)}}:{pose:'arm',N:{u:ph-18.3,f:ps+9.6-(ph-18.3)}};};
function s7(c,t){const q=sm(t,27.0,27.3)*(1-sm(t,27.5,27.7)),A=FALL(t),lu=cl((t-28.02)/.50),bl=sm(lu,.24,.44)*(1-sm(lu,.56,.78)),go=sm(t,28.28,28.95);MUTE=t>28.05;
 roses(c,t,[1506,440,2.35],x=>{girl(x,t,{eyes:[[0,'james30']]});
  const p=X.p('james30',t,{pose:A.pose,foot:{},arm:{N:{u:A.N.u+12*go,f:A.N.f-14*go},F:{u:-3*go,f:-5*go}},still:.6*q,x:sw(t,2)-26*go,y:3*go,chest:-3.2*go,look:'front',lookTo:'tie',lu,hy:11*Math.sin(Math.PI*lu),
   eyes:[[0,'jay'],[25.9,[.55,.55]],[27.4,[.45,.75]],[27.92,[-.95,-.35]],[28.24,[-.6,-.7]]],head:2*sm(t,25.85,26.1)+2*sm(t,27.4,27.7)*(1-sm(t,27.95,28.2)),face:{smile:.15,brow:.2+.1*go,worry:.15*(1-go)}});if(t>28.0)p.face.lid=bl;put(x,ja,p,{...AR,m:wm(AR.y)});
 jr(x,t,J2,{still:.6*q,eyes:[[0,'james30'],[27.35,[.95,.45]],[28.35,'james30']],head:-1,face:{worry:.6,brow:.35*sm(t,26.9,27.2),smile:-.15}});},ash,{bow:true,noOld:true,noCrew:true});MUTE=false;}
// ------------------------------------------------ 8. do you still get the smallpox?
const TU=T(0,[[30.9,.72,1]]);
function s8(c,t){roses(c,t,[1326,520,1.62],x=>{girl(x,t,{eyes:[[0,'james30'],[30.9,'jay']]});const at=1-sm(t,28.06,28.60),wk=sm(t,28.6,29.1)*(1-sm(t,30.2,30.9));one(x,t,{have:sm(t,28.56,28.70),x:sw(t,2)+12*at,y:5*at,chest:2.4*at,arm:{F:{u:-62*at+wk*3*sin(t*2.1),f:24*Math.sin(Math.PI*at)+wk*-4*sin(t*2.9+.4)},N:{u:1.5*sin(t*.9),f:2*sin(t*.7)}},look:'tie',lookTo:'look',lu:TU(t),eyes:[[0,[-.6,-.7]],[30.8,'jay']],face:{smile:.2,brow:.15}});
 jr(x,t,J1,{eyes:[[0,'james30'],[30.95,[.3,-.7]],[31.7,'james30']],head:-1-2*sm(t,30.95,31.2)*(1-sm(t,31.6,31.8)),face:{worry:.45,brow:.3*sm(t,30.9,31.1)}});},q=>{tsh(q);jsh(q,J1);},{noOld:true,noCrew:true});}
// ------------------------------------------------ 9. anywhere
function s9(c,t){roses(c,t,[1500,410,2.28],x=>{girl(x,t,{eyes:[[0,'jay']]});one(x,t,{arm:{N:{f:2*sm(t,35.3,36.2)},F:{u:-5*sm(t,35.3,36.2)}},still:.5*sm(t,35.4,35.8),look:'look',eyes:[[0,'jay'],[36.05,[.7,.9]]],head:1.5*sm(t,33.5,33.8),face:{smile:.3-.35*sm(t,33.2,33.6),brow:.3+.4*sm(t,35.45,35.8),worry:.25*sm(t,35.5,36)}});
 jr(x,t,J1,{eyes:[[0,'james30']],head:-1+2.5*Math.sin(cl((t-32.0)/.5)*Math.PI),face:{worry:.25,brow:.2,smile:.05}});},q=>{tsh(q);jsh(q,J1);},{noOld:true,noCrew:true});}
// ------------------------------------------------ 10. there isn't a mark on her
function s10(c,t){roses(c,t,[1484,604,3.3],x=>{girl(x,t,{eyes:[[0,'james30']],head:-1+2*sin(t*1.1),foot:{N:0,F:0},face:{smile:.6+.25*sm(t,36.9,37.3),brow:.2*sm(t,36.9,37.3)}});},null,{noOld:true,noCrew:true});}
// ------------------------------------------------ 11, 12. side by side on the wall
const cm=y=>RC.size(y)/1.75,SI={x:470,y:856},JW={x:940,y:830};
function wall(c,t,CM,a,b){cam(c,...CM);RC.back(c,t,{});gsh(c,SI.x+40,SI.y-2,92,13);gsh(c,JW.x-30,JW.y-3,104,13);S3.shade(c,SI.x-70,602,130,9,.25,'90,60,30');S3.shade(c,JW.x+30,602,120,9,.25,'90,60,30');lit(c,RC.light||LT,x=>{cam(x,...CM);put(x,ji,X.p('james30',t,{pose:'sit',...a}),{...SI,m:cm(SI.y)});put(x,jw,X.p('jay',t,b),{...JW,m:cm(JW.y)*1.10});});cam(c,...CM);RC.front(c,t,{});}
const GW=[-.85,-.15];
function s11(c,t){wall(c,t,[740,515,1.30],{look:'up',eyes:[[0,[1,.05]],[39.5,[.95,.05]]],head:1-1*sm(t,39.4,39.7),chest:1.5-1.5*sm(t,38.2,39.2),face:{smile:.0+.2*sm(t,39.3,39.8),worry:.3*(1-sm(t,39.3,39.9)),brow:.3}},
 {look:'down',lookTo:'up',lu:sm(t,38.6,39.1)*(1-sm(t,40.95,41.25)),eyes:[[0,[-.2,.8]],[38.5,GW],[40.9,[-.1,.9]]],face:{worry:.4,smile:0}});}
function s12(c,t){wall(c,t,[706,368,1.95],{look:'up',eyes:[[0,[.95,.1]],[43.2,[.9,.3]],[43.7,[.95,.1]]],head:-1+2*Math.sin(cl((t-44.3)/.6)*Math.PI),face:{smile:.25,brow:.25}},
 {look:'down',lookTo:'up',lu:sm(t,42.0,42.45)*(1-sm(t,43.3,43.7))+sm(t,44.5,44.9),eyes:[[0,[-.1,.9]],[41.95,GW],[43.25,[-.1,.9]],[44.45,GW]],face:{worry:.5,smile:-.05}});}
// ------------------------------------------------ 13. under the five-legged cow, he draws another line
function s13(c,t){const u=cl((t-45.72)/.9)**.92;F.page(c,{front:false,line:1,cow:1,line2:u,floor:'#7d8f3e'});const a=F.tipLine(0,1);let P;if(t<45.72){const q=sm(t,45.2,45.68);P=[mix(a[0]+420,a[0],q),mix(a[1]-30,a[1],q)];}else{P=F.tipLine(u,1);const o=sm(t,46.66,47.05);P=[P[0]+620*o*o,P[1]+200*o];if(o>=1)return;}F.hand(c,P[0],P[1]);}
const SH=[s1,s2,s3,s4,s5,s6,s7,s8,s9,s10,s11,s12,s13];
// time put in (ins in lips/talk.json): shot 7 goes on till 28.80, so that one sees him turn. everything after it runs on the old times, 14 frames later
const I7=14/24,T8=28.22;let MUTE=false;{const l=V.lip,o=V.on;V.lip=(w,t)=>MUTE?[0,0]:l(w,t);V.on=(w,t)=>MUTE?0:o(w,t);}
function frame(c,u){const t=u<T8+I7-1e-6?u:u-I7;if(t!==u)SH[shot(t)](c,t);else if(u>=T8-1e-6)s7(c,u);else SH[shot(u)](c,u);if(u<2.2)words(c,u,.2,2.1,'Berkeley, years later');}
module.exports={frame,END:END+I7,wav:V.wav,CUT:CUT.map(q=>q>=T8-1e-6?q+I7:q)};if(require.main===module)S.run(module.exports);
