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
function roses(c,t,CM,draw,sha,o={}){cam(c,...CM);RW.back(c,t,{});knob(c);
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
 const ad=jt.armDraw.bind(jt);jt.armDraw=function(a,...q){if(a.part==='dnN'){const b=jt.body;const V_=[[634,448],[662,460],[682,490],[688,545],[684,614]];jt.poly([...V_,[650,606],[630,520]],b,'#8e5933');jt.line(V_,b,9);jt.poly([[456,446],[470,428],[530,404],[534,440],[486,474]],b,'#f7e1c4');jt.poly([[444,456],[463,456],[462,476],[444,476]],b,'#f7e1c4');jt.line([[462,430],[484,424],[510,414],[534,406]],b,9);}ad(a,...q);};
 // the knot he made: a bow in his fingers, its two ends hang
 const last=jt.g.last;jt.g.last=(S,p,...q)=>{if(!p.bow)return last(S,p,...q);const A=S.held.F(283,61),I=(x,y)=>[x,y],w=p.bow,L=[[[0,0],[-26,-14],[-34,4],[-18,10],[0,0]],[[0,0],[24,-16],[34,0],[18,9],[0,0]],[[0,0],[-8,22],[-3,46+4*w]],[[0,0],[9,20],[15,38]]].map(P=>F13.sp(P.map(([x,y])=>[A[0]+x+w*y*.05,A[1]+6+y])));for(const P of L)S.line(P,I,10.5);for(const P of L)S.line(P,I,4.6,'#c98a52');};}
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
function s4(c,t){const g=Math.sin(Math.PI*cl((t-11.85)/1.3)),up=sm(t,13.15,13.4)*(1-sm(t,14.35,14.6));roses(c,t,[1278,520,1.5],x=>{girl(x,t,{eyes:[[0,'jay'],[12.0,'james30'],[13.4,[-.2,-1]],[14.5,'james30']]});
 put(x,ja,X.p('james30',t,{pose:'hang',foot:{},x:sw(t,2)+7*sm(t,11.7,12.2),chest:1.5*sm(t,11.75,12.2)-2*up,eyes:[[0,'jay'],[11.95,[-.95,.2]],[12.75,'jay'],[13.15,[.6,-.95]],[14.4,'jay']],head:-1+2*g-7*up,arm:{F:{u:-5*g,f:-18*g}},face:{smile:.5,brow:.2+.2*up}}),{...AR,m:wm(AR.y)});
 jr(x,t,J1,{eyes:[[0,[.9,-.45]],[10.9,[.95,-.6]],[11.95,'james30'],[13.5,[.5,-.95]],[14.3,'james30']],head:-1-2*sm(t,10.3,10.6)*(1-sm(t,11.8,12.1))-3*sm(t,13.5,13.75)*(1-sm(t,14.3,14.5)),face:{worry:.2,brow:.3,smile:.15}});},q=>{gsh(q,AR.x-26,AR.y-3,40,7);gsh(q,AR.x+34,AR.y-9,38,6);jsh(q,J1);},{noOld:true,noCrew:true});}
// ------------------------------------------------ 5. twenty times
const J2={x:1698,y:880},DN=T(0,[[19.5,.62,55],[19.5,.01,55]]);
const arm=(x,t,o={})=>put(x,ja,X.p('james30',t,{pose:'arm',foot:{},x:sw(t,2),...o}),{...AR,m:wm(AR.y)});
const ash=q=>{gsh(q,AR.x-26,AR.y-3,40,7);gsh(q,AR.x+34,AR.y-9,38,6);jsh(q,J2);};
function s5(c,t){const u=T(55,[[14.80,.62,0,.95]])(t);roses(c,t,[1446,500,2.05],x=>{girl(x,t,{eyes:[[0,'james30']]});arm(x,t,{arm:{N:{u:u+1.2*sin(t*1.1),f:0}},eyes:[[0,[.5,.95]],[16.9,'jay'],[17.9,[.5,.95]],[18.6,'jay']],head:7-7*sm(t,16.85,17.1)+5*sm(t,17.85,18.05)*(1-sm(t,18.5,18.7)),face:{smile:.35,brow:.3*sm(t,16.9,17.2)}});
 jr(x,t,J2,{eyes:[[0,[.8,.55]],[17.2,'james30'],[17.9,[.8,.55]],[19.2,[.95,.35]]],head:3-3*sm(t,17.1,17.3)+2*sm(t,17.85,18.1),chest:2*sm(t,14.8,15.3),face:{worry:.65,brow:.25,smile:-.15}});},ash,{noOld:true,noCrew:true});}
// ------------------------------------------------ 6. did he ask you?
const LOW=T(4,[[19.56,.66,55]]);
function s6(c,t){roses(c,t,[922,570,1.11],x=>{girl(x,t,{eyes:[[0,'james30']]});arm(x,t,{arm:{N:{u:LOW(t),f:0}},eyes:[[0,'jay'],[22.6,[.6,.5]],[23.3,'jay'],[24.2,[.7,.6]]],head:1+2*sm(t,22.55,22.8)*(1-sm(t,23.2,23.5)),face:{smile:.35,brow:.25}});
 jr(x,t,J2,{eyes:[[0,[.95,.4]],[20.4,'james30'],[22.6,[.95,.4]],[23.3,'james30']],head:1-2*sm(t,20.3,20.6),face:{worry:.5,brow:.15,smile:-.1}});},ash,{desE:[[0,[.9,.4]],[20.6,'jay'],[22.2,'james30']],mateE:[[0,[.9,.5]],[22.2,'james30']]});}
// ------------------------------------------------ 7. went home
function s7(c,t){const q=sm(t,27.0,27.3);roses(c,t,[1506,440,2.35],x=>{girl(x,t,{eyes:[[0,'james30']]});arm(x,t,{arm:{N:{u:55,f:0}},still:.6*q,eyes:[[0,'jay'],[25.9,[.55,.55]],[27.7,'jay']],head:2*sm(t,25.85,26.1)-2*sm(t,27.65,27.95),face:{smile:.15,brow:.2,worry:.15}});
 jr(x,t,J2,{still:.6*q,eyes:[[0,'james30'],[27.35,[.95,.45]]],head:-1,face:{worry:.6,brow:.35*sm(t,26.9,27.2),smile:-.15}});},ash,{noOld:true,noCrew:true});}
// ------------------------------------------------ 8. do you still get the smallpox?
const TU=T(0,[[30.9,.72,1]]);
function s8(c,t){roses(c,t,[1326,520,1.62],x=>{girl(x,t,{eyes:[[0,'james30'],[30.9,'jay']]});const wk=1-sm(t,30.2,30.9);one(x,t,{arm:{F:{u:wk*3*sin(t*2.1),f:wk*-4*sin(t*2.9+.4)},N:{u:1.5*sin(t*.9),f:2*sin(t*.7)}},look:'tie',lookTo:'look',lu:TU(t),eyes:[[0,[-.6,-.7]],[30.8,'jay']],face:{smile:.2,brow:.15}});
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
function frame(c,t){SH[shot(t)](c,t);if(t<2.2)words(c,t,.2,2.1,'Berkeley, years later');}
module.exports={frame,END,wav:V.wav,CUT};if(require.main===module)S.run(module.exports);
