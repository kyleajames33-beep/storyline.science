// Episode 4, scene 3: Righto. Des's shed: Jayden runs in and through the copper door, Doctor Moala comes after him, and behind the door there is a rake
const E=require('./ep3'),{cam,cl,mix,sm,sin,cos,K:T,put}=E,S=require('./stage'),S3=require('./set3'),{lit}=require('./light');
const H=require('./places/shed').shed('eve'),{desOil,rub}=require('./people/desoil'),{desJumper}=require('./people/desjumper'),{mateCan}=require('./people/matecan'),{mateStand}=require('./people/matestand'),{wr}=require('./wr'),{jayRun,jayRunAt}=require('./people/jayrun'),{jayRest}=require('./people/jayrest'),{moalaPuff,puff}=require('./people/moalapuff'),{moalaStand}=require('./people/moalastand');
const dz=desOil(),dj=desJumper(),mc=mateCan(),ms=mateStand(),jr=jayRun(),jay=jayRest(),mp=moalaPuff(),mo=moalaStand(),mw=require('./people/moala').moala(),mt_=require('./people/moalaturn').moalaTurn();
const END=37.03,X=E.cast('J3',{des:dz,mate:mc,jay,moala:mp},{lipk:1.45,gz:{des:{jay:[.95,-.35],moala:[1,-.3],mate:[-1,.05],rest:[.8,.45]},mate:{jay:[.9,.1],moala:[.95,0],des:[.5,.7],rest:[.55,.55]},jay:{des:[-.8,.6],rest:[-.7,.2]},moala:{des:[-.75,.55],mate:[-1,.05],rest:[-.9,.1]}}}),V=X.V;
const px=y=>H.size(y)/1.75;
//          1 he runs in 2 you haven't seen me 3 puffing 4 he is in there 5 the knock 6 a rake 6b where's he gone 6c could be anywhere 7 1796 7b a tourist 8 1796? that's Jenner 8b the vaccine 9 not laughing 10 go and get him 11 a jumper?
const CUT=[0,1.12,4.84,8.36,10.96,14.74,15.96,17.36,18.74,21.56,24.48,28.02,29.92,31.24,34.84],shot=t=>{let i=0;while(i+1<CUT.length&&t>=CUT[i+1]-1e-6)i++;return i;};
const sh=(c,x,y,rx,ry=rx*.16,a=.34)=>S3.shade(c,x,y,rx,ry,a,'60,16,16');
const EVE=[[[0,400,'rgba(255,176,90,.16)'],[1920,900,'rgba(50,20,60,.16)']]];
const DX=582,DY=1036,MX=318,MY=992;
// the door, 0 shut .. 1 wide open
const DR=T(1,[[3.92,.40,0,.9],[14.80,.62,1,.72]]);
function shed(c,t,CM,o,draw,sha){cam(c,...CM);const d=DR(t);H.back(c,t,{door:d<.004?0:d>.996&&d<1.004?1:d,behind:'rake',out:o.out&&(q=>lit(q,EVE,x=>{cam(x,...CM);o.out(x);}))});H.bench(c);lit(c,EVE,x=>{cam(x,...CM);onBench(x,t);});cam(c,...CM);if(sha)sha(c);lit(c,EVE,x=>{cam(x,...CM);draw(x);});cam(c,...CM);H.front(c,t,{});}
// on the bench from the start: the jumper Des is going to think of, and, once Mate has put it down, the oil can
function onBench(x,t){const I=(a,b)=>[a,b];if(t<34.84){const k=px(MY)*1.72/1235;S3.shade(x,118,664,62,7,.3,'60,16,16');dj.set(x,([a,b])=>[118+(a-342)*k,666+(b-778)*k],k);dj.part('jumper',I);}
 if(t>=18.74){const k=px(MY)*1.6/1180;S3.shade(x,452,664,44,6,.3,'60,16,16');mc.set(x,([a,b])=>[446+(a-690)*k,666+(b-753)*k],k);mc.part('can',I);}}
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
   const go=1-E.K(0,[[1.12,.34,1,0]])(t),br=Math.exp(-Math.pow((t-1.50)/.13,2));   // he comes round the edge of the door, brakes with his weight back, tips forward and stands
   put(x,jay,{...p,x:-34*land+10*pull+26*br,y:30*land*land+10*br+2.4*Math.max(0,sin(t*9)),chest:p.chest-9*go+5*br,head:p.head+6*go-4*br,foot:{N:[-60*Math.sin(Math.PI*cl((t-1.12)/.2)),-46*Math.sin(Math.PI*cl((t-1.12)/.2)),0],F:[-50*Math.sin(Math.PI*cl((t-1.27)/.2)),-40*Math.sin(Math.PI*cl((t-1.27)/.2)),0]}},{x:962+150*go,y:850,m:px(850),dir:-1});}},x=>{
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
const KN=T(10,[[11.10,.10,-14],[11.22,.16,10],[11.46,.10,-14],[11.58,.16,10],[11.82,.10,-14],[11.94,.28,10]]);
const stand=(x,t,p,at={})=>put(x,mo,p,{x:SX,y:SY,m:px(SY),...at});
function s5(c,t){shed(c,t,[866,548,1.42],{},x=>{
 canAt(x,t,{eyes:[[0,[.95,.1]],[13.0,'des'],[13.9,[.95,.05]]],hold:{x:0,y:0,a:0}});
 desAt(x,t,{look:'hat',eyes:[[0,[1,-.45]],[12.9,[.9,.1]],[13.5,[1,-.45]]],head:-3,face:{smile:.1,worry:.3},rag:{x:-44,y:22}});
 stand(x,t,X.p('moala',t,{pose:'knock',eyes:[[0,[-1,.05]],[14.2,[-1,-.25]]],arm:{F:{f:KN(t),u:3*sm(t,12.2,12.6)}},chest:-1.5*sm(t,14.1,14.4),head:-1.5+2.5*sm(t,12.0,12.2)-2*sm(t,14.1,14.35),face:{worry:.35,smile:.3*X.on('moala',t)+.1,brow:.2}}));},q=>{desSh(q);mateSh(q);standSh(q,SX,SY);});}
// ------------------------------------------------ 6. a rake. her hand comes down with the door, she bends and looks
const talkArm=(t,a=0)=>({F:{u:-58+5*X.on('moala',t)*sin(t*2.6)+a,f:12+7*X.on('moala',t)*sin(t*3.3+1)}});
function s6(c,t){const g=sm(t,14.76,15.12),lean=sm(t,15.25,15.65);shed(c,t,[936,570,1.07],{},x=>{
 canAt(x,t,{eyes:[[0,[.95,.1]],[15.6,[.9,-.05]]],head:-1});
 desAt(x,t,{look:'hat',eyes:[[0,[1,-.1]]],head:-2+3*sm(t,15.3,15.6),face:{smile:.2,brow:.3*sm(t,15.3,15.5)},rag:{x:-70,y:34}});
 stand(x,t,X.p('moala',t,{pose:'knock',eyes:[[0,[-1,.1]],[15.2,[-1,.5]],[15.6,[-1,-.3]]],arm:{F:{u:mix(0,-58,g),f:mix(10,14,g)}},chest:-4*lean,x:-16*lean,head:-2*lean,face:{worry:.3,brow:.6*sm(t,15.0,15.3),smile:-.1}}));},q=>{desSh(q);mateSh(q);standSh(q,SX,SY);});}
// 6b. she stands in front of it, looks in, and turns round to them
const TX=1010,TY=958;
function s6b(c,t){const r=sm(t,15.98,16.3);shed(c,t,[926,500,1.70],{},x=>{
 desAt(x,t,{look:'hat',eyes:[[0,[1,-.25]],[16.9,[.85,.2]],[17.15,[1,-.2]]],head:-3,face:{smile:.1,brow:.2},rag:{x:-70,y:34}});
 put(x,mt_,X.p('moala',t,{pose:'stand',eyes:[[0,[1,0]],[16.08,[-1,.35]],[17.2,[-1,.1]]],head:mix(-7,1,r)+1.5*Math.exp(-Math.pow((t-16.6)/.18,2)),chest:mix(-1.5,1,r),arm:{N:{u:6*sm(t,16.4,16.6)*(1-sm(t,17.0,17.25)),f:10*sm(t,16.4,16.6)*(1-sm(t,17.0,17.25))},F:{u:-6*sm(t,16.4,16.6)*(1-sm(t,17.0,17.25)),f:-9*sm(t,16.4,16.6)*(1-sm(t,17.0,17.25))}},sway:mix(-1,0,sm(t,15.98,16.5)),face:{worry:.5,brow:.3*r}}),{x:TX,y:TY,m:px(TY),dir:-1});},q=>{desSh(q);sh(q,TX+6,TY-2,64,10);});}
// 6c. could be anywhere. Des looks everywhere but at the door. behind him Mate puts the can down
function s6c(c,t){const dn=sm(t,17.95,18.45);shed(c,t,[520,612,2.0],{},x=>{
 canAt(x,t,{eyes:[[0,'des'],[17.9,[.8,.8]],[18.5,'des']],head:-1+3*sm(t,17.85,18.1)*(1-sm(t,18.4,18.6)),chest:2*dn,hold:{x:30*dn,y:36*dn,a:0}});
 desAt(x,t,{look:'hat',eyes:[[0,[1,-.35]],[17.55,[.6,-.8]],[18.0,[-.2,-.85]],[18.42,[1,-.3]]],head:-3-3*sm(t,17.5,17.7)*(1-sm(t,18.35,18.55))+2*Math.sin(cl((t-17.5)/.7)*Math.PI*2),chest:-1.5*sm(t,17.45,17.65),face:{smile:.3,brow:.45*sm(t,17.45,17.6),worry:.2},rag:{x:-84,y:42}});},q=>{desSh(q);mateSh(q);});}
// ------------------------------------------------ 7. she has a date: her pencil goes down the page, and there it is
function s7(c,t){const up=sm(t,18.98,19.2);shed(c,t,[470,490,2.08],{},x=>{
 penAt(x,t,{lines:6,eyes:[[0,[.6,.9]],[19.05,[.98,-.05]],[20.05,[.6,.9]],[20.65,[.98,-.05]]],head:3-5*up+3*sm(t,20.0,20.2)*(1-sm(t,20.55,20.75)),lv:{bloom:.55*sm(t,20.7,21.1)}},{x:MX+26});
 desAt(x,t,{look:'hat',eyes:[[0,[1,-.3]],[19.25,'mate'],[20.7,[1,-.3]],[21.15,'mate']],head:-2+4*sm(t,19.2,19.4),face:{worry:.2+.5*sm(t,19.4,19.8),smile:.1-.2*sm(t,19.4,19.8),brow:.3*sm(t,20.6,20.8)},rag:{x:-84,y:42}});},q=>{desSh(q);mateSh(q,MX+26);});}
// 7b. everybody looks at her
const WX_=1178,WY_=986;
const warm=(x,t,p,at={})=>put(x,mw,p,{x:WX_,y:WY_,m:px(WY_),dir:-1,...at});
const warmSh=(c,X0=WX_)=>{sh(c,X0+58,WY_-5,42,8);sh(c,X0-50,WY_-16,44,7);};
function s7b(c,t){const k=sm(t,21.6,22.0);shed(c,t,[800,568,1.24],{},x=>{
 penAt(x,t,{lines:6,eyes:[[0,[.95,.0]],[21.95,[.9,.7]],[22.45,[.95,-.05]],[24.15,[.9,.7]]],head:-1+3*sm(t,21.9,22.1)*(1-sm(t,22.4,22.6)),lv:{bloom:.5*(1-sm(t,21.7,22.2)),droop:.35*sm(t,21.8,22.3)*(1-sm(t,22.6,23))+.35*sm(t,24.0,24.3),up:.2*sm(t,22.5,22.8)*(1-sm(t,23.8,24.1))}},{x:MX+26});
 desAt(x,t,{look:'hat',eyes:[[0,'mate'],[23.0,[1,-.3]],[23.7,'mate']],head:2,face:{worry:.6,smile:0},rag:{x:-84,y:42}});
 warm(x,t,X.p('moala',t,{pose:'hang',eyes:[[0,[.95,.1]],[22.9,[.95,.25]]],chest:1+2.5*k,head:-1+2.5*k-2*sm(t,23.9,24.2),face:{brow:.85*k,worry:.1,smile:-.05}}));},q=>{desSh(q);mateSh(q,MX+26);warmSh(q);});}
// ------------------------------------------------ 8. 1796? she goes through it in her head. that's Jenner
function s8(c,t){const op=T(0,[[26.72,.34,1]])(t);shed(c,t,[980,520,1.78],{},x=>{
 desAt(x,t,{look:'hat',eyes:[[0,[1,-.3]],[25.7,[.7,-.5]],[26.4,[1,-.3]]],head:-3,face:{smile:.1,brow:.25*sm(t,26.9,27.2)},rag:{x:-84,y:42}});
 warm(x,t,X.p('moala',t,{pose:'hang',to:'open',u:op*.999,eyes:[[0,[.95,.15]],[25.75,[.3,-.85]],[26.66,[.95,.1]]],arm:{F:{u:-4*X.on('moala',t)*sin(t*2.7)*op,f:4*X.on('moala',t)*sin(t*3.6)*op}},chest:2-2.5*sm(t,25.7,26.1)+3*sm(t,26.66,26.95),head:1-4*sm(t,25.7,25.95)*(1-sm(t,26.6,26.8))+2*Math.exp(-Math.pow((t-27.1)/.16,2)),face:{brow:.5+.35*sm(t,26.66,26.85),worry:-.1,smile:-.05+.4*sm(t,26.8,27.1)}}));},q=>{desSh(q);warmSh(q);});}
// 8b. the smallpox vaccine. now Des knows that it is something
function s8b(c,t){shed(c,t,[800,580,1.30],{},x=>{
 penAt(x,t,{...wr(t,28.3,29.8,6),eyes:[[0,[.95,-.05]],[28.28,[.6,.95]],[29.82,[.95,-.05]]],lv:{bloom:.6*sm(t,28.9,29.3)}},{x:MX+26});
 desAt(x,t,{look:'hat',eyes:[[0,[1,-.3]],[28.95,'mate'],[29.5,[1,-.3]]],head:-2+3*Math.sin(cl((t-28.9)/.65)*Math.PI),face:{smile:.1,brow:.7*sm(t,28.7,28.95),worry:.3},rag:{x:-84,y:42},chest:-2*sm(t,28.7,29.0)});
 warm(x,t,X.p('moala',t,{pose:'plead',eyes:[[0,[.95,.2]],[28.9,[.95,.0]],[29.5,[.95,.25]]],arm:{F:{u:-4*sin(t*2.7)*X.on('moala',t),f:5*sin(t*3.4)*X.on('moala',t)}},chest:3,head:1+2*Math.exp(-Math.pow((t-28.55)/.16,2))+2*Math.exp(-Math.pow((t-29.2)/.16,2)),face:{brow:.85,smile:.45,worry:-.2}}));},q=>{desSh(q);mateSh(q,MX+26);warmSh(q);});}
// ------------------------------------------------ 9. she is trying very hard
const {shake}=require('./people/moalastand');
function s9(c,t){shed(c,t,[1180,470,2.75],{},x=>{const q=shake(t),p=X.p('moala',t,{pose:'laugh',eyes:[[0,'mate'],[30.55,[-.3,-.8]]],still:.6,chest:q.chest,head:q.head,hy:q.hy,face:{lid:q.face.lid,brow:q.face.brow}});p.breath=q.breath;stand(x,t,p);});}
// ------------------------------------------------ 10. forty Year Sevens: she points at the door, and she's on her way
function s10(c,t){const k=sm(t,33.0,33.4);shed(c,t,[860,566,1.40],{},x=>{
 penAt(x,t,{lines:7,eyes:[[0,[.95,-.05]],[33.2,[.95,.3]],[33.8,[.95,-.05]]]},{x:MX+26});
 desAt(x,t,{look:'hat',eyes:[[0,[1,-.3]],[31.9,[1,-.05]],[32.6,[1,-.3]],[34.3,[-1,.1]]],head:-2+3*Math.sin(cl((t-32.3)/.6)*Math.PI),face:{smile:.25,brow:.3*sm(t,31.8,32)},rag:{x:-84,y:42}});
 warm(x,t,X.p('moala',t,{pose:'open',to:'hang',u:k*.999,eyes:[[0,[.95,.25]],[31.55,[.9,-.1]],[32.3,[.95,.3]],[33.3,[-.6,-.1]],[34.15,[.95,.3]]],arm:{F:{u:-9*sm(t,31.4,31.65)*(1-sm(t,32.6,32.9))+3*sin(t*5)*sm(t,31.6,31.8)*(1-sm(t,32.4,32.6)),f:-10*sm(t,31.4,31.65)*(1-sm(t,32.6,32.9))}},chest:2-3*k,head:1-3*sm(t,33.2,33.5)*(1-sm(t,34.05,34.3)),face:{smile:.3-.2*k,brow:.25+.3*sm(t,33.9,34.2),worry:.3*k}}));},q=>{desSh(q);mateSh(q,MX+26);warmSh(q);});}
// ------------------------------------------------ 11. will he want a jumper? she has to stop and turn round for that
function s11(c,t){const JX=1196,JY=974,LX=1560,LY=966,w=sm(t,34.84,35.25);shed(c,t,[1010,574,1.28],{},x=>{
 penAt(x,t,{lines:7,eyes:[[0,[.9,.1]],[35.1,[1,.05]],[35.75,[.95,.45]],[36.4,[1,0]]],lv:{bloom:.55*sm(t,36.0,36.5)}},{x:520,y:984,m:px(984)});
 put(x,mt_,X.p('moala',t,{pose:'stand',eyes:[[0,[1,.1]],[35.55,[-1,.15]],[36.35,[-1,.45]]],head:mix(-7,1.5,sm(t,35.5,35.85)),chest:1.5*sm(t,35.5,35.9),arm:{N:{u:3*(1-w),f:5*(1-w)},F:{u:-3*(1-w),f:-5*(1-w)}},sway:-1+1*sm(t,35.5,36.1),face:{worry:.1,brow:.7*sm(t,35.8,36.0),smile:.1}}),{x:LX,y:LY,m:px(LY),dir:-1});
 put(x,dj,X.p('des',t,{pose:'jumper',eyes:[[0,[-.9,-.05]],[35.1,[-.95,.05]],[36.35,[-.85,.2]]],hold:{x:-10*sm(t,35.5,35.85),y:-14*sm(t,35.5,35.85),a:0},head:-1+2*sm(t,36.3,36.5),face:{smile:.15,worry:.35,brow:.3}}),{x:JX,y:JY,m:px(JY)});},q=>{const a=520;sh(q,a-46,981,44,8);sh(q,a+44,975,44,8);sh(q,JX-72,JY-8,58,9);sh(q,JX+44,JY-1,48,9);sh(q,LX+6,LY-2,64,10);});}
const SH=[s1,s2,s3,s4,s5,s6,s6b,s6c,s7,s7b,s8,s8b,s9,s10,s11];
function frame(c,t){SH[shot(t)](c,t);}
module.exports={frame,END,wav:V.wav,CUT};if(require.main===module)S.run(module.exports);
