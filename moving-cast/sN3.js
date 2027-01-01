// Episode 4, scene 3: Righto. Des's shed: Jayden runs in and through the copper door, Doctor Moala comes after him, and behind the door there is a rake
const E=require('./ep3'),{cam,cl,mix,sm,sin,cos,K:T,put}=E,S=require('./stage'),S3=require('./set3'),{lit}=require('./light');
const H=require('./places/shed').shed('eve'),{desOil,rub}=require('./people/desoil'),{desJumper}=require('./people/desjumper'),{mateCan}=require('./people/matecan'),{mateStand}=require('./people/matestand'),{wr}=require('./wr'),{jayRun,jayRunAt}=require('./people/jayrun'),{jayRest}=require('./people/jayrest'),{moalaPuff,puff}=require('./people/moalapuff'),{moalaStand}=require('./people/moalastand');
const dz=desOil(),dj=desJumper(),mc=mateCan(),ms=mateStand(),jr=jayRun(),jay=jayRest(),mp=moalaPuff(),mo=moalaStand();
const END=37.03,X=E.cast('J3',{des:dz,mate:mc,jay,moala:mp},{lipk:1.45,gz:{des:{jay:[.95,-.35],moala:[1,-.3],mate:[-1,.05],rest:[.8,.45]},mate:{jay:[.9,.1],moala:[.95,0],des:[.5,.7],rest:[.55,.55]},jay:{des:[-.8,.6],rest:[-.7,.2]},moala:{des:[-.75,.55],mate:[-1,.05],rest:[-.9,.1]}}}),V=X.V;
const px=y=>H.size(y)/1.75;
//          1 he runs in 2 you haven't seen me 3 puffing 4 he is in there 5 the knock 6 a rake 7 1796 8 that's Jenner 9 not laughing 10 go and get him 11 a jumper?
const CUT=[0,1.12,4.84,8.36,10.96,14.74,18.74,24.48,29.92,31.24,34.84],shot=t=>{let i=0;while(i+1<CUT.length&&t>=CUT[i+1]-1e-6)i++;return i;};
const sh=(c,x,y,rx,ry=rx*.16,a=.34)=>S3.shade(c,x,y,rx,ry,a,'60,16,16');
const EVE=[[[0,400,'rgba(255,176,90,.16)'],[1920,900,'rgba(50,20,60,.16)']]];
const DX=582,DY=1036,MX=318,MY=992;
// the door, 0 shut .. 1 wide open
const DR=T(1,[[3.92,.40,0,.9],[14.80,.62,1,.72]]);
function shed(c,t,CM,o,draw,sha){cam(c,...CM);const d=DR(t);H.back(c,t,{door:d<.004?0:d>.996&&d<1.004?1:d,behind:'rake',out:o.out&&(q=>lit(q,EVE,x=>{cam(x,...CM);o.out(x);}))});H.bench(c);if(sha)sha(c);lit(c,EVE,x=>{cam(x,...CM);draw(x);});cam(c,...CM);H.front(c,t,{});}
const RUB=t=>Math.max(1-sm(t,.5,.75),sm(t,4.25,4.6)*(1-sm(t,5.3,5.55)),sm(t,7.9,8.3)*(1-sm(t,10.9,11.2)));
function desAt(x,t,o={}){const r=rub(t,RUB(t)),k=RUB(t),{rag={x:0,y:0},...m}=o,p=X.p('des',t,{pose:'oil',...m});put(x,dz,{...p,arm:{...p.arm,N:{x:mix(rag.x,r.arm.N.x,k),y:mix(rag.y,r.arm.N.y,k)+62}},chest:(p.chest||0)+r.chest*k,head:(p.head||0)+r.head*k},{x:DX,y:DY,m:px(DY)});}
const desSh=c=>{sh(c,DX+108,DY-1,64,10);sh(c,DX-96,DY-2,104,11);};
const canAt=(x,t,o={},at={})=>put(x,mc,X.p('mate',t,{pose:'can',...o}),{x:MX,y:MY,m:px(MY),...at});
const mateSh=(c,X0=MX)=>{sh(c,X0-46,MY-3,44,8);sh(c,X0+44,MY-9,44,8);};
const penAt=(x,t,o={},at={})=>put(x,ms,X.p('mate',t,{pose:'point',...o}),{x:MX,y:MY,m:px(MY),...at});
const standSh=(c,X0,Y0)=>{sh(c,X0-78,Y0-14,46,8);sh(c,X0+36,Y0-2,40,8);};
// ------------------------------------------------ 1. at a run
function s1(c,t){const Y0=946,m=px(Y0),a=jayRunAt(t,{t0:.30,x0:2090,m,rate:3,dir:-1});shed(c,t,[960,574,1.08],{},x=>{
 canAt(x,t,{eyes:[[0,[.55,.6]],[.62,[1,.05]]],head:-2*sm(t,.7,.9)});desAt(x,t,{look:'down',eyes:[[0,[.9,.6]],[.72,[1,-.2]]],head:2-4*sm(t,.75,.95)});
 if(t>.3)put(x,jr,{k:a.k,face:{worry:.9,gaze:[.9,.05]},breath:0},{x:a.x,y:Y0,m,dir:-1});},q=>{desSh(q);mateSh(q);if(t>.3)sh(q,a.x-10,Y0+2,70,9,.26);});}
// ------------------------------------------------ 2. you haven't seen me
function s2(c,t){const land=1-sm(t,1.12,1.5),pull=sm(t,3.80,3.98);shed(c,t,[790,596,1.56],{out:x=>{const p=X.p('jay',t,{pose:'rest',eyes:[[0,[-.8,.1]],[1.5,'des'],[2.9,[-1,0]],[3.3,'des'],[3.75,[-.9,.3]]],face:{worry:.75,brow:.2,open:.16*(.5+.5*sin(t*9))*(1-X.on('jay',t))*(1-sm(t,3.2,3.6))},chest:4*land+1.4*sin(t*9)*(1-.6*sm(t,2.8,3.8))-2*pull,head:-3*land+2*Math.exp(-Math.pow((t-3.45)/.16,2))});
   put(x,jay,{...p,x:-34*land+10*pull,y:26*land*land+2.4*Math.max(0,sin(t*9)),foot:{N:[0,0,0],F:[0,0,0]}},{x:962,y:850,m:px(850),dir:-1});}},x=>{
 canAt(x,t,{eyes:[[0,[.95,.05]],[3.1,'des'],[3.9,[.95,.1]],[4.5,'des']],head:-1+2*sm(t,3.1,3.3)*(1-sm(t,3.9,4.1)),lv:{up:.25*sm(t,1.2,1.5)*(1-sm(t,3,3.4))}});
 desAt(x,t,{look:t>4.22?'down':'hat',eyes:[[0,[.95,-.35]],[4.2,[.8,.6]]],head:-3+6*sm(t,4.05,4.3),face:{smile:.25,brow:.35*sm(t,1.3,1.6)*(1-sm(t,2.9,3.2))},rag:{x:-34,y:14},hy:3*Math.exp(-Math.pow((t-3.3)/.18,2))});},q=>{desSh(q);mateSh(q);});}
// ------------------------------------------------ 3. have you seen Jayden? 4. he is in there
const PY=966,PX=1338;
const puffAt=(x,t,o={},X0=PX)=>{const k=(o.k??1),q=puff(t),w=k*(1-.75*X.on('moala',t)),p=X.p('moala',t,o);put(x,mp,{...p,pose:'puff',breath:(p.breath||0)*.2+q.breath*w,chest:(p.chest||0)*.5+q.chest*w,head:(p.head||0)+q.head*w,sway:q.sway*w,face:{...p.face,open:Math.max(p.face.open,q.face.open*w),wide:X.on('moala',t)>.3?p.face.wide:q.face.wide*w}},{x:X0,y:PY,m:px(PY)});};
const puffSh=q=>{sh(q,PX-86,PY-3,46,8);sh(q,PX+34,PY-1,46,8);};
function s3(c,t){shed(c,t,[846,606,1.34],{},x=>{
 canAt(x,t,{eyes:[[0,'moala'],[7.25,'des'],[8.1,'moala']],head:-2*sm(t,7.3,7.5)});
 desAt(x,t,{look:t<5.05?'down':'hat',eyes:[[0,[.85,.6]],[5.05,'moala'],[6.9,[.5,-.5]],[7.2,'moala']],head:3-6*sm(t,5.0,5.25)+2*Math.sin(Math.max(0,Math.min(1,(t-7.2)/.9))*Math.PI*2)*(t<8.2?1:0),face:{smile:.15,brow:.3*sm(t,6.9,7.1)},rag:{x:-20,y:10}});
 puffAt(x,t,{eyes:[[0,'des'],[7.0,'des']],face:{worry:.5},k:1-.4*sm(t,6.9,8)});},q=>{desSh(q);mateSh(q);puffSh(q);});}
const TILT=T(0,[[9.95,.35,1],[10.9,.3,.3]]);
function s4(c,t){const k=TILT(t);shed(c,t,[748,540,1.72],{},x=>{
 canAt(x,t,{eyes:[[0,'moala'],[9.9,[.9,.15]],[10.5,'moala']],head:-3*k,chest:1.5*k,hold:{x:22*k,y:-16*k,a:-7*k},lv:{bloom:.5*sm(t,8.6,9)}});
 desAt(x,t,{look:'down',eyes:[[0,[.85,.6]],[10.15,[-.95,-.1]]],head:3-5*sm(t,10.1,10.35),face:{brow:.5*sm(t,10.2,10.4)},rag:{x:0,y:0}});
 puffAt(x,t,{eyes:[[0,'mate'],[10.45,[-.95,-.35]]],face:{worry:.4,brow:.3*sm(t,10.3,10.5)},k:.55},1272);},q=>{desSh(q);mateSh(q);});}
// ------------------------------------------------ 5. it takes one second
const SX=1210,SY=942;
// three knocks, as in the sound
const KN=T(8,[[11.12,.10,-14],[11.26,.12,6],[11.42,.10,-14],[11.56,.12,6],[11.72,.10,-14],[11.90,.24,10]]);
const stand=(x,t,p,at={})=>put(x,mo,p,{x:SX,y:SY,m:px(SY),...at});
function s5(c,t){shed(c,t,[866,548,1.42],{},x=>{
 canAt(x,t,{eyes:[[0,[.95,.1]],[13.0,'des'],[13.9,[.95,.05]]],hold:{x:0,y:0,a:0}});
 desAt(x,t,{look:'hat',eyes:[[0,[1,-.45]],[12.9,[.9,.1]],[13.5,[1,-.45]]],head:-3,face:{smile:.1,worry:.3},rag:{x:-44,y:22}});
 stand(x,t,X.p('moala',t,{pose:'knock',eyes:[[0,[-1,.05]],[14.2,[-1,-.25]]],arm:{F:{f:KN(t),u:3*sm(t,12.2,12.6)}},chest:-1.5*sm(t,14.1,14.4),head:-1.5+2.5*sm(t,12.0,12.2)-2*sm(t,14.1,14.35),face:{worry:.35,smile:.3*X.on('moala',t)+.1,brow:.2}}));},q=>{desSh(q);mateSh(q);standSh(q,SX,SY);});}
// ------------------------------------------------ 6. a rake
const talkArm=(t,a=0)=>({F:{u:-58+5*X.on('moala',t)*sin(t*2.6)+a,f:12+7*X.on('moala',t)*sin(t*3.3+1)}});
function s6(c,t){const g=sm(t,14.78,15.25),lean=sm(t,15.5,15.9)*(1-sm(t,17.1,17.5));shed(c,t,[936,570,1.07],{},x=>{
 canAt(x,t,{eyes:[[0,[.95,.1]],[15.6,[.9,-.05]],[17.5,'des']],head:-1});
 desAt(x,t,{look:'hat',eyes:[[0,[1,-.1]],[16.25,'moala'],[17.0,[1,-.1]],[17.45,'moala'],[18.5,[.9,.5]]],head:-2+3*sm(t,15.3,15.6)*(1-sm(t,16.2,16.5)),face:{smile:.2,brow:.4*sm(t,17.3,17.5)},rag:{x:-70,y:34}});
 stand(x,t,X.p('moala',t,{pose:'knock',eyes:[[0,[-1,.3]],[15.3,[-1,-.1]],[15.75,[-.9,.6]],[16.0,[-1,-.1]],[17.3,'des']],arm:{F:{u:mix(0,-58,g)+4*X.on('moala',t)*sin(t*2.6),f:mix(6,12,g)+6*X.on('moala',t)*sin(t*3.3)}},chest:-3.2*lean,head:-2*lean+2*sm(t,17.3,17.6),face:{worry:.3,brow:.6*sm(t,15.2,15.4),smile:-.1}}));},q=>{desSh(q);mateSh(q);standSh(q,SX,SY);});}
// ------------------------------------------------ 7. she has a date
function s7(c,t){const up=sm(t,18.85,19.05);shed(c,t,[766,520,1.72],{},x=>{
 penAt(x,t,{lines:6,eyes:[[0,[.6,.9]],[18.95,'moala'],[20.2,[.6,.9]],[20.7,'moala'],[21.9,[.95,.75]],[22.5,'moala'],[24.2,[.95,.75]]],head:-2*up+4*sm(t,21.85,22.05)*(1-sm(t,22.4,22.6)),lv:{bloom:.45*sm(t,19.2,19.7)*(1-sm(t,21.5,22)),droop:.3*sm(t,21.8,22.2)}},{x:MX+26});
 desAt(x,t,{look:'hat',eyes:[[0,'moala'],[19.3,'mate'],[20.4,[.9,.3]],[21.45,'mate'],[23.9,[.9,.4]]],head:2*sm(t,21.4,21.7)*(1-sm(t,23.9,24.2)),face:{worry:.5*sm(t,19.4,19.8),smile:.1},rag:{x:-70,y:34}});
 stand(x,t,X.p('moala',t,{pose:'knock',eyes:[[0,'des'],[19.15,'mate']],arm:talkArm(t),head:2-3*sm(t,19.1,19.3)+2.5*sm(t,23.2,23.5),face:{brow:.7*sm(t,19.9,20.2),worry:-.2,smile:-.05}}));},q=>{desSh(q);mateSh(q,MX+26);standSh(q,SX,SY);});}
// ------------------------------------------------ 8. that's Jenner
function s8(c,t){shed(c,t,[850,566,1.30],{},x=>{
 penAt(x,t,{...wr(t,27.1,29.3,6),eyes:[[0,'moala'],[27.05,[.6,.95]],[29.4,'moala']],lv:{bloom:.6*sm(t,26.4,26.9)}},{x:MX+26});
 desAt(x,t,{look:'hat',eyes:[[0,'moala'],[26.5,[1,0]],[27.3,'moala'],[28.9,'mate'],[29.6,'moala']],head:-2+2.5*Math.sin(cl((t-28.9)/.7)*Math.PI),face:{smile:.15,brow:.3*sm(t,26.2,26.5)},rag:{x:-70,y:34}});
 stand(x,t,X.p('moala',t,{pose:'knock',eyes:[[0,'mate'],[25.6,[-.75,.35]],[26.2,'mate'],[28.0,'des'],[29.0,'mate']],arm:talkArm(t,16*sm(t,26.3,26.55)*(1-sm(t,27.3,27.7))),chest:-1.5*sm(t,26.2,26.6)*(1-sm(t,29,29.6)),face:{brow:.55,smile:.35*sm(t,26.2,26.6),worry:-.2}}));},q=>{desSh(q);mateSh(q,MX+26);standSh(q,SX,SY);});}
// ------------------------------------------------ 9. she is trying very hard
const {shake}=require('./people/moalastand');
function s9(c,t){shed(c,t,[1180,470,2.75],{},x=>{const q=shake(t),p=X.p('moala',t,{pose:'laugh',eyes:[[0,'mate'],[30.55,[-.3,-.8]]],still:.6,chest:q.chest,head:q.head,hy:q.hy,face:{lid:q.face.lid,brow:q.face.brow}});p.breath=q.breath;stand(x,t,p);});}
// ------------------------------------------------ 10. forty Year Sevens
const OFF=T(0,[[31.30,.34,1]]);
function s10(c,t){const k=OFF(t);shed(c,t,[850,572,1.34],{},x=>{
 penAt(x,t,{lines:7,eyes:[[0,'moala'],[33.2,[.95,.3]],[33.8,'moala']]},{x:MX+26});
 desAt(x,t,{look:'hat',eyes:[[0,'moala'],[32.3,[1,.05]],[33.0,'moala']],head:-2+3*Math.sin(cl((t-32.25)/.6)*Math.PI),face:{smile:.3},rag:{x:-70,y:34}});
 stand(x,t,X.p('moala',t,{pose:'laugh',to:'knock',lookTo:'front',u:k,eyes:[[0,'des'],[31.6,[-.95,.1]],[32.35,'des'],[33.7,[-.2,-.5]],[34.2,'des']],arm:{F:{u:-20*k+14*sm(t,31.5,31.75)*(1-sm(t,32.5,32.9))-30*k*sm(t,32.5,33),f:8*k+5*X.on('moala',t)*sin(t*3.1)}},head:-1,face:{smile:.3,brow:.25}}));},q=>{desSh(q);mateSh(q,MX+26);standSh(q,SX,SY);});}
// ------------------------------------------------ 11. will he want a jumper?
function s11(c,t){const JX=1210,JY=968;shed(c,t,[900,566,1.52],{},x=>{
 penAt(x,t,{lines:7,eyes:[[0,[.9,.1]],[35.1,[1,.05]],[35.75,[.95,.45]],[36.4,[1,0]]],lv:{bloom:.55*sm(t,36.0,36.5)}},{x:520,y:984,m:px(984)});
 put(x,dj,X.p('des',t,{pose:'jumper',eyes:[[0,[-.9,-.05]],[35.1,[-.95,.05]],[36.35,[-.85,.2]]],hold:{x:-10*sm(t,35.5,35.85),y:-14*sm(t,35.5,35.85),a:0},head:-1+2*sm(t,36.3,36.5),face:{smile:.15,worry:.35,brow:.3}}),{x:JX,y:JY,m:px(JY)});},q=>{const a=520;sh(q,a-46,981,44,8);sh(q,a+44,975,44,8);sh(q,JX-72,JY-8,58,9);sh(q,JX+44,JY-1,48,9);});}
const SH=[s1,s2,s3,s4,s5,s6,s7,s8,s9,s10,s11];
function frame(c,t){SH[shot(t)](c,t);}
module.exports={frame,END,wav:V.wav,CUT};if(require.main===module)S.run(module.exports);
