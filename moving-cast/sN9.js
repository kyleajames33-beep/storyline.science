// Episode 4, scene 9: May I. The garden in July, day forty-eight. Jayden in the doorway; Jenner, hat in hand, looks up at the boy and asks
const E=require('./ep3'),{cam,cl,mix,sm,sin,cos,K:T,put}=E,S=require('./stage'),S3=require('./set3'),{lit}=require('./light'),{words}=require('./ep3s11');
const GP=require('./places/garden'),GW=GP.wide(),GT=GP.tree(),GH=GP.hutDoor(),HU=require('./places/hut').hut();
const {jennerAsk}=require('./people/jennerask'),{jenner2}=require('./people/jenner2'),{james:mkJames}=require('./people/james'),{walker,paces}=require('./people/r2kit'),{jamesTree}=require('./people/jamestree'),{shake}=require('./people/shake'),{cut3}=require('./people/cut3'),{jayRest}=require('./people/jayrest'),{jayBlock}=require('./people/jayblock'),{des:desStand}=require('./people/desstand'),{desDoor}=require('./people/desdoor'),{mateStand,write}=require('./people/matestand');
const j2=jenner2(),jst=mkJames(),ja=jennerAsk(),jt=jamesTree(),hs=shake(),c3=cut3(),jay=jayRest(),jb=jayBlock(),ds=desStand(),dd=desDoor(),mate=mateStand();
// 28 frames put in at 39.72 (ins in lips/talk.json): he climbs down and puts his hand out. no line comes after it; only the last picture runs on its old times
const INS=28/24,END=44.57+INS,X=E.cast('J9',{jenner:j2,james:jt,jay:jay,des:ds,mate:mate},{lipk:1.45,gz:{jenner:{jay:[.85,-.15],james:[.6,-.55],rest:[.2,.9]},james:{jenner:[-.65,.85],jay:[-.95,.45],rest:[-.6,.8]},jay:{des:[.95,-.05],jenner:[.95,-.05],james:[.95,-.5],rest:[.7,0]},des:{jay:[.9,.2],rest:[.6,.1]},mate:{jenner:[.9,-.1],james:[.9,-.6],rest:[.8,0],page:[.45,.85]}}}),V=X.V;
//          1 wide 2 did Mum say 3 a rake 4 the doorway 5 he thinks he's safe 6 he only shook on the cow 7 may I 8 will it hurt 9 you don't have to 10 nobody else 11 down from the tree 12 shake 13 the knife
const CUT=[0,2.98,8.42,10.06,16.05,18.98,21.15,25.3,31.95,34.52,39.86,41.42,42.52+INS],shot=t=>{let i=0;while(i+1<CUT.length&&t>=CUT[i+1]-1e-6)i++;return i;};
const pm=(A,y)=>A.size(y)/1.75,gs=(c,x,y,rx,ry=rx*.17,a=.30)=>S3.shade(c,x,y,rx,ry,a,'30,74,20'),hsd=(c,x,y,rx,ry=rx*.16,a=.34)=>S3.shade(c,x,y,rx,ry,a,'92,40,22');
// people on their own sheet, so the light of the place falls on them
const ppl=(c,A,CM,f)=>{lit(c,A.light,x=>{cam(x,...CM);f(x);});cam(c,...CM);};
// ------------------------------------------------ Jenner on his feet, both arms free (jenner2). what he carries lies in his near hand, under the fingers: the small knife, or his hat
// his hat is under his near arm from the moment he comes in until he takes it into both hands under the tree: it lies on the coat, the arm over it
let HAND=null,TUCK=true,FAR=null;{const p0=j2.part;let first=false;j2.part=function(n,W){if(FAR){if(n==='tail')first=true;if(n==='armF'&&first){first=false;if(FAR.knife)FAR.knife(this,W);const r=p0.call(this,n,W);tuckedF(this);return r;}return p0.call(this,n,W);}if(n==='armN'){if(TUCK)tucked(this);if(HAND)HAND(this,W);}return p0.call(this,n,W);};}
// facing right his left side is the far one: the hat sticks out between the coat and the far arm, the knife is in the far hand
const tuckedF=S_=>{const w=S_.body(690,612),v=S_.body(790,612),a=Math.atan2(v[1]-w[1],v[0]-w[0])+8*Math.PI/180,k=.86;HAT3(S_.c,([x,y])=>{const p=(x-627)*k,q=(y-603)*k;return S_.T([w[0]+p*cos(a)-q*sin(a),w[1]+p*sin(a)+q*cos(a)]);},S_.s*k);};
const tucked=S_=>{const w=S_.body(365,620),v=S_.body(465,620),a=Math.atan2(v[1]-w[1],v[0]-w[0])-12*Math.PI/180,k=.95;HAT3(S_.c,([x,y])=>{const p=(x-627)*k,q=(y-603)*k;return S_.T([w[0]+p*cos(a)-q*sin(a),w[1]+p*sin(a)+q*cos(a)]);},S_.s*k);};
const KNFAR=k=>KN(k,[[702,898],[706,978]]),KN=(k,H=[[318,905],[326,985]])=>(S_,W)=>{const o=W(...H[0]),q=W(...H[1]),a=Math.atan2(q[1]-o[1],q[0]-o[0]),f=(x,y)=>[o[0]+cos(a)*x-sin(a)*y,o[1]+sin(a)*x+cos(a)*y],P=(L,col)=>{const g=L.map(([x,y])=>f(x+k,y));S_.poly(g,(x,y)=>[x,y],col);S_.line(g.concat([g[0]]),(x,y)=>[x,y],7,'#1a1512');};P([[62,-11],[150,-13],[190,-3],[150,9],[62,11]],'#dfe5ea');P([[-34,-11],[66,-13],[66,13],[-34,11]],'#4a2d20');};
const WK=walker(j2,0,paces('N',0,3200,190,-.35,.68),.5),JX0=1740,JY=748,JM=pm(GW,JY),jx=t=>JX0-WK.root(t)*JM/865;
// slowly, the knife held before him, the other arm swings
const creep=(x,t,o={})=>{const p=X.p('jenner',t,{pose:'hang',eyes:[[0,[.5,.7]],[3.4,[.8,.1]],[5.2,[.5,.7]],[7.0,[.8,.1]]],head:2,nod:0,arm:{N:{u:7,f:-15}},...o});WK.dress2(p,t,{F:true});HAND=KN(0);put(x,j2,p,{x:JX0,y:JY,m:JM,dir:-1});HAND=null;};
// ------------------------------------------------ 1. day forty-eight
const swing=(t,k=1)=>({N:k*5*sin(t*2.3),F:k*-4.4*sin(t*2.3+.6)});
const inTree=(x,t,at,o={})=>put(x,jt,X.p('james',t,{pose:'sit',branch:false,...o}),at);
const DX=905,JAX=700,MX=512;
function crew(x,t,o={}){put(x,mate,X.p('mate',t,{pose:'point',lines:0,...require('./people/matestand').run(.35+.06*sin(t*.7)),eyes:[[0,[.95,-.2]]],...o.mate}),{x:MX,y:958,m:pm(GW,958)*.98,dir:1});
 put(x,jay,X.p('jay',t,{pose:'rest',foot:{},x:3*sin(t*.9),...o.jay}),{x:JAX,y:944,m:pm(GW,944),dir:1});
 put(x,ds,X.p('des',t,{pose:'hathold',look:'bare',...o.des}),{x:DX+(o.ddx||0),y:950,m:pm(GW,950),dir:o.ddir||1});}
function gardenW(c,t,CM,draw,js){cam(c,...CM);GW.back(c,t,{tree:false});gs(c,jx(t)-4,JY+1,40,6);ppl(c,GW,CM,x=>creep(x,t));GW.tree(c,t);ppl(c,GW,CM,x=>inTree(x,t,{x:1300,y:290,m:pm(GW,940)},js));gs(c,MX,958,46,7);gs(c,JAX,944,50,8);gs(c,DX,950,52,8);ppl(c,GW,CM,draw);GW.front(c,t);}
function s1(c,t){gardenW(c,t,[960,540,1],x=>crew(x,t,{jay:{eyes:[[0,[.95,-.1]],[2.05,'des']],face:{worry:.5,smile:-.1}},des:{eyes:[[0,[.9,-.1]],[2.3,[-.5,.2]]],hold:{a:1.2*sin(t*1.3),x:0,y:0}}}),{leg:swing(t),eyes:[[0,[.9,.75]],[1.5,[.3,1]],[2.3,[-.8,.7]]],head:2*sm(t,1.4,1.8),face:{smile:.8}});}
// ------------------------------------------------ 2. did Mum say. he turns his hat round
const HAT=t=>{const u=cl((t-5.0)/1.15),n=Math.floor(u*3),f=u*3-n;return u<=0||u>=1?0:[1,-1,1][n]*Math.sin(Math.PI*f);};
function s2(c,t){const h=HAT(t);gardenW(c,t,[644,656,1.6],x=>crew(x,t,{ddir:-1,ddx:20,
  jay:{eyes:[[0,'des'],[3.45,[.95,-.75]],[4.3,'des'],[6.6,'des'],[7.9,[-.2,.3]]],head:-5*sm(t,3.45,3.75)*(1-sm(t,4.3,4.6)),face:{worry:.9,smile:-.2,brow:.15}},
  des:{eyes:[[0,'jay'],[4.95,[.35,1]],[6.05,'jay'],[7.6,[.4,-.5]],[8.0,'jay']],head:1+4*sm(t,4.95,5.3)*(1-sm(t,5.95,6.2)),hold:{x:4*h,y:-5*Math.abs(h),a:9*h},arm:{},face:{worry:.5*sm(t,5,5.4),smile:.1+.25*sm(t,7,7.4),brow:.2*sm(t,6.1,6.4)}},
  mate:{eyes:[[0,[.95,-.2]],[2.9,[.9,.1]],[6.3,[.98,-.05]]]}}),{leg:swing(t)});}
// ------------------------------------------------ 3. a rake
const SUN=[[[1920,300,'rgba(255,236,170,.16)'],[300,700,'rgba(70,24,40,.13)']]],hut=(c,t,CM,o,sha,draw)=>{cam(c,...CM);HU.back(c,t,o);S3.poly(c,[[1424,866],[1700,866],[1330,1080],[860,1080]],'rgba(255,226,150,.28)');sha(c);lit(c,SUN,x=>{cam(x,...CM);draw(x);});cam(c,...CM);HU.table(c);HU.front(c,t);};
const pxH=y=>HU.size(y)/1.75;
function s3(c,t){hut(c,t,[850,575,1.36],{door:1,behind:'rake'},x=>{hsd(x,352,931,58,9);hsd(x,1215,941,56,9);hsd(x,1462,962,52,8);},x=>{
 put(x,dd,X.p('des',t,{pose:'door',eyes:[[0,[.95,.2]],[9.35,[.95,-.15]]],head:3-2*sm(t,9.3,9.6),chest:2*sm(t,8.5,8.9),face:{brow:.3,smile:-.2}}),{x:377,y:930,m:pxH(930),dir:1});
 put(x,mate,X.p('mate',t,{pose:'hang',eyes:[[0,[.9,.15]]],lv:{droop:.25},head:3*sm(t,8.6,9)}),{x:1462,y:962,m:pxH(962)*.98,dir:-1});
 put(x,jay,X.p('jay',t,{pose:'rest',foot:{},eyes:[[0,[.95,.15]],[9.2,[.98,-.3]],[9.75,[-.6,.1]]],x:14*sm(t,8.5,8.9),head:3-4*sm(t,9.2,9.5),face:{worry:.9,smile:-.4,brow:.1}}),{x:1215,y:940,m:pxH(940),dir:-1});});}
// ------------------------------------------------ 4, 5. the doorway
const BX=964,BY=966,BM=pm(GH,966)*1.06,JH=1330,JHY=1048,JHM=pm(GH,1048);
// Jayden comes out of the dark, one foot, the other foot, and there he stands. both feet stay where they land
const FW={N:[392,1092],F:[832,1092]},B0={x:BX+6,y:928,m:BM*.90,dir:1},B1={x:BX,y:BY,m:BM,dir:1},a0=E.at(jb,B0),a1=E.at(jb,B1),FTM={N:[10.16,10.56],F:[10.50,10.92]};
const GO=T(0,[[10.12,.74,1,.95]]),foot=(k,t)=>{const [a,b]=FTM[k],u=cl((t-a)/(b-a)),e=u*u*(3-2*u),p=a0.T(FW[k]),q=a1.T(FW[k]);return[mix(p[0],q[0],e),mix(p[1],q[1],e)-26*Math.pow(Math.sin(Math.PI*u),.9)];};
function jayOut(x,t,o){const u=GO(t),at={x:mix(B0.x,B1.x,u),y:mix(B0.y,B1.y,u),m:mix(B0.m,B1.m,u),dir:1};if(t>11.2){put(x,jb,X.p('jay',t,{pose:'wide',foot:{},...o}),B1);return;}const A=E.at(jb,at),f={};for(const k of['N','F']){const q=A.inv(foot(k,t));f[k]=[q[0]-FW[k][0],q[1]-FW[k][1],0];}
 const land=Math.exp(-Math.pow((t-10.60)/.07,2))+Math.exp(-Math.pow((t-10.97)/.08,2)),w=-16*sm(t,10.14,10.3)*(1-sm(t,10.5,10.62))+14*sm(t,10.5,10.64)*(1-sm(t,10.9,11.1));put(x,jb,X.p('jay',t,{pose:'wide',foot:f,...o,x:-w,y:9*land}),at);}
const WH=walker(j2,0,[['N',10.38,170],['F',10.98,300],['N',11.5,300]],.5),HATO=[[462,585],[480,570],[515,553],[535,538],[560,518],[590,506],[630,500],[670,503],[705,516],[732,536],[760,550],[779,572],[790,595],[784,613],[768,643],[738,671],[702,687],[650,695],[560,690],[524,681],[500,664],[486,640],[480,612],[474,594]],HATP=[[722,560],[752,566],[772,594],[768,622],[742,656],[700,676],[652,680],[652,652],[684,640],[700,600]],HAT3=(c,T_,s)=>{ja.set(c,T_,s);ja.p={};ja.cloth=null;const W=(x,y)=>[x,y];ja.within(HATO,W,()=>{ja.part('hat',W);ja.poly(HATP,W,'#2e2926');ja.poly([[640,664],[700,664],[752,640],[772,612],[790,620],[740,680],[640,700]],W,'#221d1a');
 ja.line([[700,566],[724,556],[748,561],[766,576],[779,599]],W,16,'#1a1512');ja.line([[696,566],[724,556],[748,561],[766,576],[778,598]],W,9,'#e0a84d');});ja.line([[728,538],[758,551],[777,573],[787,595],[781,613],[765,641],[736,667],[700,683],[650,690],[590,690],[556,688],[524,680],[500,664],[486,640],[480,612],[476,592]],W,7,'#1a1512');};
const hatAt=(c,x,y,m,a=0)=>{const k=m/865,r=a*Math.PI/180;HAT3(c,([u,v])=>{const X_=(u-627)*k,Y_=(v-703)*k;return[x+X_*cos(r)-Y_*sin(r),y+X_*sin(r)+Y_*cos(r)];},k);};
const OPN=T(0,[[13.98,.42,1]]);
function s4(c,t){const X0=JH+36+300*JHM/865,CM=[990,557,1.04],L=[...GH.light,[[BX-10,0,`rgba(12,6,5,${(.72*(1-GO(t))).toFixed(3)})`],[BX+10,0,`rgba(12,6,5,${(.72*(1-GO(t))).toFixed(3)})`]]],sh=sm(t,10.5,10.95),up=sm(t,11.72,12.05),ln=sm(t,12.52,12.84)*(1-sm(t,14.25,14.7)),op=OPN(t),q=sm(t,14.0,14.4);cam(c,...CM);
 GH.back(c,t,{});
 if(sh>0)for(const k of['N','F']){const q=a1.T(FW[k]);hsd(c,q[0]+(k==='F'?16:-10),BY+(k==='N'?3:0),50*sh,8*sh,.36);}hsd(c,X0-WH.root(t)*JHM/865-6,JHY-4,74,10,.26);
 // he leans in on "just leave it there". when the hand opens he straightens up again and lets his chin down
 lit(c,L,x=>{cam(x,...CM);jayOut(x,t,{eyes:[[0,[.85,-.1]],[12.56,[.6,.75]],[13.1,[.95,-.05]],[14.3,[.75,.5]],[14.9,[.9,-.1]]],fold:{y:-9*sm(t,11.0,11.2)*(1-sm(t,11.3,11.6))+5*sm(t,15.0,15.4),turn:1.5*ln},chest:-1.5*sm(t,10.9,11.2)+7.5*ln-1.5*q,head:-2*sm(t,11.1,11.4)+4*ln+2*sm(t,15.0,15.4),hx:15*ln,x:5*sin((t-11.2)*1.1)*sm(t,11.2,12)*(1-ln)+30*ln,face:{worry:.25*sm(t,14.9,15.3),smile:-.35}});});cam(c,...CM);
 ppl(c,GH,CM,x=>{const p=X.p('jenner',t,{pose:'hang',to:'talk',u:op,eyes:[[0,[.5,.8]],[11.5,[.75,.75]],[11.72,'jay'],[12.75,[.4,.85]],[13.3,'jay'],[14.75,[.5,.6]],[15.1,'jay']],head:5*(1-up)-4*up+3*sm(t,12.75,13)*(1-sm(t,13.3,13.5))+2*q,chest:-1.5*ln+3.2*q,x:-7*ln+18*q+4*sin(t*.7),face:{brow:.35*up+.1*q,worry:.3*up+.45*q},arm:{N:{u:8+2*q,f:-15+4*ln+7*q},F:{u:(-7+3*sin((t-14)*3.1))*op,f:(-6+4*sin((t-14)*3.1+.7))*op}}});WH.dress2(p,t,{F:t<11.8});HAND=KN(0);put(x,j2,p,{x:X0,y:JHY,m:JHM,dir:-1});HAND=null;});GH.front(c,t);}
// ------------------------------------------------ 5, 6. he turns round: there the boy sits. the hut, Jenner and the tree in one picture
const YJ={x:425,y:742},YE={x:655,y:800},DARK=[[306,718],[306,334],[314,312],[336,300],[440,302],[464,310],[473,332],[474,718]];
function yard(c,t,CM,sha,draw){cam(c,...CM);GW.back(c,t,{});S3.poly(c,DARK,'#150a06',S3.INK,5);hsd(c,YJ.x-85,743,34,5);hsd(c,YJ.x+78,741,34,5);sha(c);ppl(c,GW,CM,draw);GW.front(c,t);}
const SHOW=T(0,[[16.34,.44,1],[18.02,.36,0]]);
function s5(c,t){const h=SHOW(t),tn=1-sm(t,15.95,16.3),no=sm(t,17.98,18.3),he=sm(t,16.5,16.8),th=sm(t,17.64,17.86)*(1-sm(t,18.02,18.24));yard(c,t,[866,360,1.62],x=>{},x=>{
  inTree(x,t,{x:1300,y:290,m:pm(GW,940)},{leg:swing(t),eyes:[[0,[.5,.7]],[17.2,[.2,1]]],head:3*sin(t*.9),face:{smile:.85}});
  put(x,jb,X.p('jay',t,{pose:'wide',foot:{},eyes:[[0,[.9,-.25]],[16.72,[.95,-.6]],[18.2,[.6,.6]]],x:4*sin(t*1.1),chest:-1+4.5*no,head:-2*he+6*no,fold:{y:-3+9*no,turn:1.5*no},face:{worry:.3+.6*he,smile:-.3}}),{...YJ,m:pm(GW,YJ.y)*1.06,dir:1});
  // his whole body goes with it: he comes round, the hand goes up to the boy; on "and he isn't" it drops, and he steps back
  const st=sm(t,18.0,18.36);FAR={knife:KNFAR(0)};put(x,j2,X.p('jenner',t,{pose:'hang',eyes:[[0,[.8,-.3]],[17.9,[.55,.5]],[18.3,[-.95,.1]]],head:-6*he*(1-no)+5*no,chest:-5*tn-2.5*he*(1-no)+5*th+4*no,x:-26*tn+14*he+26*th-62*st,foot:{N:[-96*st,-30*Math.sin(Math.PI*st),0],F:[0,0,0]},sway:-.6*tn+.5*Math.sin(Math.PI*st),arm:{N:{u:-30*h-8*th,f:-46*h+6*th,h:-10*h},F:{u:2*no,f:2*no}},face:{worry:.35+.5*no,brow:.25*he*(1-no)}}),{...YE,m:pm(GW,YE.y),dir:1});FAR=null;});}
// he only shook on the cow. his arms have come apart. Jenner listens over his shoulder, and then he goes to the tree
const PLEA=T(.35,[[18.92,.34,1],[20.66,.45,0]]),WG=walker(j2,0,[['F',20.94,280],['N',21.44,600],['F',21.94,900]],.46);
function s6a(c,t){const g=PLEA(t),on=X.on('jay',t),k1=sm(t,19.46,19.80),k2=sm(t,19.86,20.06),k3=sm(t,20.16,20.46),lk=sm(t,20.34,20.56);yard(c,t,[652,556,2.5],x=>{gs(x,YE.x+WG.root(t)*pm(GW,YE.y)/865+4,YE.y+1,52,7);},x=>{
  const jp=X.p('jay',t,{pose:'rest',to:'open',u:g,foot:{},eyes:[[0,[.95,-.2]],[19.9,[.8,.35]],[20.25,[.95,-.25]]],chest:3*g,head:2*g-3*sm(t,20.6,20.9),x:14*g+3*sin(t*.9),arm:{F:{u:-5*on*Math.abs(sin((t-19.2)*4)),f:-6*on*sin((t-19.2)*4)}},face:{worry:1,brow:.2*on,smile:-.2}});if(t<19.7)jp.face.lid=0;put(x,jay,jp,{...YJ,x:YJ.x-6,m:pm(GW,YJ.y)*1.02,dir:1});
  const p=X.p('jenner',t,{pose:'hang',eyes:[[0,[-.95,.1]],[19.7,[.2,.85]],[20.36,[.75,-.6]]],head:3+2*pulse9(t,19.7,20.3)-9*lk,chest:2*(1-lk),arm:{N:{u:2,f:-4},F:{u:3*k1*(1-k3),f:3*k1*(1-k3),x:-34*k1*(1-k3),y:(-86*k1+36*k2)*(1-k3)}},face:{worry:.75,brow:.2*lk}});WG.dress2(p,t,{N:true});{const r=sm(t,20.84,21.12);p.arm.N={...p.arm.N,u:mix(p.arm.N.u||0,-26,r),f:mix(p.arm.N.f||0,-62,r)};}   // his free hand is already on its way to the hat
  // the knife goes into the pocket of his coat with the hand
  FAR={knife:k2>.3?null:KNFAR(0)};put(x,j2,p,{x:YE.x,y:YE.y,m:pm(GW,YE.y),dir:1});FAR=null;});}
const pulse9=(t,a,b,w=.25)=>sm(t,a,a+w)*(1-sm(t,b,b+w));
// ------------------------------------------------ somebody clips the hedge next door, and listens
const CLIP=[.55,1.35,2.15,5.2,5.95,21.5,22.3,29.84,30.64,31.44,32.25,33.0],STOP=33.3;
function clipper(c,t,x,y,k,edge=y+30){const a=CLIP.reduce((m,q)=>m+Math.exp(-Math.pow((t-q)/.09,2)),0),op=t>STOP?1:1-cl(a),up=16*sm(t,33.75,34.25),X=x+4*sin(Math.min(t,STOP)*1.1);c.save();c.beginPath();c.rect(x-300,0,700,edge);c.clip();c.lineCap=c.lineJoin='round';c.strokeStyle=S3.INK;c.lineWidth=3.2;
 // the top of a straw hat, and the shears
 c.save();c.translate(X+62*k,y-2*k-up);c.rotate(.10*sm(t,33.75,34.25)-.03);c.scale(k,k);c.fillStyle='#e9c46c';c.beginPath();c.moveTo(-32,8);c.bezierCurveTo(-32,-20,-24,-31,0,-31);c.bezierCurveTo(24,-31,32,-20,32,8);c.closePath();c.fill();c.stroke();c.fillStyle='#9a4f32';c.beginPath();c.moveTo(-32,-1);c.quadraticCurveTo(0,7,32,-1);c.lineTo(32,9);c.quadraticCurveTo(0,17,-32,9);c.closePath();c.fill();c.stroke();c.fillStyle='#dcb257';c.beginPath();c.ellipse(0,15,62,10,0,0,7);c.fill();c.stroke();c.fillStyle='#e9c46c';c.beginPath();c.ellipse(0,10,33,6,0,0,Math.PI);c.fill();c.restore();
 for(const s of[-1,1]){c.save();c.translate(X-34*k,y+10*k);c.rotate(-.12+s*(.05+.25*op));const L=84*k;S3.poly(c,[[-5*k,20*k],[-7*k,-L*.5],[0,-L],[7*k,-L*.5],[5*k,20*k]],s<0?'#aeb6bd':'#cfd5da',S3.INK,3);c.restore();}c.restore();}
// ------------------------------------------------ 6 to 9. under the tree
const TY=1040,TM=pm(GT,TY),JTX=830,JAT={x:1000,y:327,m:TM};
const WT=walker(ja,0,[['N',21.45,190],['F',21.95,390],['N',22.38,228]],.46);
const PL={des:[120,876],jay:[446,902],mate:[266,944]};
function tree(c,t,CM,o){cam(c,...CM);GT.back(c,t,{far:x=>clipper(x,t,1580,558,1)});gs(c,JTX+6+(shot(t)===6?-(390-WT.root(t))*TM/865:0),TY,66,9);for(const k in PL)if(!o.alone&&(k!=='des'||!o.noDes))gs(c,PL[k][0],PL[k][1],44,7);
 ppl(c,GT,CM,x=>{const q=(k)=>({x:PL[k][0],y:PL[k][1],m:pm(GT,PL[k][1]),dir:1});
  if(!o.alone){if(!o.noDes)put(x,ds,X.p('des',t,{pose:'hathold',look:'bare',eyes:[[0,[.9,-.35]]],hold:{a:1.2*sin(t*1.1),x:0,y:0},...o.des}),q('des'));put(x,jay,X.p('jay',t,{pose:'rest',foot:{},x:3*sin(t*.8),eyes:[[0,[.95,-.4]]],face:{worry:.9,smile:-.3},...o.jay}),q('jay'));
  put(x,mate,X.p('mate',t,{pose:'point',lines:0,eyes:[[0,[.9,-.5]]],...o.mate}),q('mate'));}
  inTree(x,t,o.slide?{...JAT,y:JAT.y+o.slide}:JAT,o.james);const p=X.p('jenner',t,{pose:'ask',...o.jenner});if(shot(t)===6){WT.dress2(p,t);put(x,ja,p,{x:JTX-390*TM/865,y:TY,m:TM,dir:1});}else put(x,ja,p,{x:JTX,y:TY,m:TM,dir:1});});GT.front(c,t);}
const MS=require('./people/matestand');
function s6(c,t){const st=sm(t,23.55,24.5),q=sm(t,23.9,24.2);tree(c,t,[884,572,1.1],{jenner:{eyes:[[0,[.35,.1]],[21.6,[.6,-.5]],[24.5,[.45,-.2]],[24.95,[.6,-.5]]],head:5*(1-sm(t,21.9,22.5)),face:{worry:.55,brow:.15*q,smile:-.1},arm:{N:{y:-6*sm(t,23.4,23.8)+4*sin(t*.9)}}},james:{leg:swing(t,1-st),eyes:[[0,[-.95,.45]],[22.0,'jenner']],head:-2*st,face:{smile:.6-.6*st,brow:.35*sm(t,23.95,24.2)}},
 jay:{eyes:[[0,[.95,.0]],[22.3,[.95,-.35]],[23.95,[.95,-.05]],[24.7,[.95,-.4]]],chest:-1.5*q,face:{worry:.8-.3*q,brow:.45*q,smile:-.3+.15*q}},des:{eyes:[[0,[.9,0]],[22.9,[.9,-.35]],[24.0,[.8,.05]]],hold:{a:1.2*sin(t*1.1),x:0,y:0},face:{brow:.3*q}},
 mate:{...(t>24.38?MS.write(t-24.38,0,2.2):MS.run(.1-.1*sm(t,23.9,24.38))),lines:t>24.38?MS.write(t-24.38,0,2.2).lines:0,eyes:[[0,[.9,-.4]],[24.25,'page']],head:3*sm(t,24.25,24.45)}});}
// he'd love to say no: he takes a breath for it, and looks at his hat
const NO=t=>sm(t,29.78,30.1)*(1-sm(t,30.38,30.68));
function s7(c,t){const n=NO(t),sw=sm(t,27.1,27.5);tree(c,t,[1000,352,1.9],{alone:1,jenner:{eyes:[[0,'james'],[26.7,[.3,.6]],[26.92,'james'],[29.72,[.3,.95]],[30.42,'james']],head:14*n+2.5*Math.exp(-Math.pow((t-27.15)/.13,2)),hy:3*Math.exp(-Math.pow((t-29.3)/.2,2)),face:{worry:.55+.45*n,smile:-.25,brow:.1+.15*sm(t,30.6,30.8),open:.2*sm(t,29.58,29.68)*(1-sm(t,29.78,29.92)),lid:.22*n}},
 james:{pose:'lean',eyes:[[0,'jenner'],[27.35,[-.05,.95]],[28.15,'jenner'],[31.3,[-.2,.9]],[31.7,'jenner']],head:3*sw*(1-sm(t,28.1,28.4))-1.5*sm(t,30.9,31.3),hy:2.5*sw,chest:-.8*sw,leg:{N:1.5*sin(t*1.3),F:-1.2*sin(t*1.3+.4)},face:{worry:1.1,smile:-.15*sw,lid:.25*sm(t,27.35,27.5)*(1-sm(t,28.05,28.2))}}});}
// you don't have to. and the shears next door have stopped
function s8(c,t){const k=sm(t,32.0,32.35);tree(c,t,[950,519,1.25],{noDes:1,jenner:{eyes:[[0,'james'],[32.45,[-.5,.35]],[33.0,[.45,.3]],[33.7,'james']],head:5*sm(t,32.45,32.8)*(1-sm(t,33.6,33.9)),face:{worry:.7,smile:-.2}},james:{pose:'sit',eyes:[[0,'jenner'],[32.35,'jay'],[33.6,[.8,.5]],[34.15,'jenner']],head:-2+2*sm(t,33.6,33.9)*(1-sm(t,34.1,34.3)),leg:{N:1.5*sin(t*1.3),F:-1.2*sin(t*1.3+.4)},face:{smile:0,worry:.5,brow:.1}},
 jay:{eyes:[[0,'james'],[33.55,[.9,-.1]],[34.0,'james']],chest:3*k,x:16*k,head:-4*k,arm:{F:{u:-7*k,f:-9*k}},face:{worry:1,smile:-.2,brow:.15}},des:{eyes:[[0,[.9,-.35]],[32.3,[.8,.05]],[33.55,[.95,-.15]]],hold:{a:1.2*sin(t*1.1),x:0,y:0},face:{brow:.3*sm(t,33.5,33.7)}},mate:{...MS.run(.45),lines:3,eyes:[[0,[.9,-.4]],[33.5,[.98,-.1]]]}});}
// if I don't get sick, nobody else goes in the stable
const LN9=t=>cl((t-36.28)/.75);
function s9(c,t){const u=LN9(t),nod=Math.exp(-Math.pow((t-38.95)/.16,2));const go=sm(t,39.56,39.8),sl=34*Math.pow(cl((t-39.72)/.14),2);tree(c,t,[1142,398,1.7],{alone:1,slide:sl,jenner:{eyes:[[0,'james'],[37.7,[.35,.5]],[38.25,'james']],head:4*sm(t,37.7,37.95)*(1-sm(t,38.2,38.45))+3*nod,face:{worry:.6,smile:-.1+.2*sm(t,38.6,39),brow:.15*sm(t,36.6,37)},arm:{N:{y:3*sin(t*.9)}}},
 james:{pose:'sit',to:'lean',u,eyes:[[0,'jenner'],[35.05,[.75,.15]],[36.2,'jenner'],[39.12,[-.1,.95]]],head:3*sm(t,35.05,35.35)*(1-sm(t,36.1,36.4))+2*sm(t,39.2,39.5)+2*go,chest:-1.5*go,leg:{N:1.5*sin(t*1.3)*(1-go)-4*go,F:-1.2*sin(t*1.3+.4)*(1-go)+4*go},face:{lid:Math.exp(-Math.pow((t-36.655)/.07,2)),smile:.5*sm(t,39.15,39.45),worry:mix(.75,1.1,sm(t,36.5,36.8)),brow:.1+.15*sm(t,39.15,39.45)}}});}
// ------------------------------------------------ 11. down from the tree: he lands, he takes a step, he puts his hand out first
// leaves that came down with him
const fall=(c,t)=>{const L=[[1128,420,39.72,0],[1290,400,39.9,2]];for(const [x0,y0,a,ph]of L){const u=t-a;if(u<0)continue;const Y1=1016+ph*9,y=Math.min(Y1,y0+165*u),on=y<Y1,X_=x0+(on?24*sin(u*2.6+ph):24*sin((Y1-y0)/165*2.6+ph)),r=on?.7*cos(u*2.6+ph):.15;c.save();c.translate(X_,y);c.rotate(r);c.beginPath();c.scale(1.35,1.5);c.moveTo(-15,0);c.quadraticCurveTo(-2,-11,15,0);c.quadraticCurveTo(-2,10,-15,0);c.fillStyle='#a5cf22';c.fill();c.strokeStyle=S3.INK;c.lineWidth=1.9;c.lineJoin='round';c.stroke();c.beginPath();c.moveTo(-15,0);c.lineTo(9,0);c.lineWidth=1.1;c.stroke();c.restore();}};
// his hat, held by the brim in the near hand
const hatIn=(S_,o,k,dx,dy)=>HAT3(S_.c,([u,v])=>S_.T([o[0]+(u-dx)*k,o[1]+(v-dy)*k]),S_.s*k);
const LEGJ=665,STEP=300,G1=t=>sm(t,40.36,40.60),G2=t=>sm(t,40.56,40.82),OUT=T(0,[[40.72,.34,1,.95]]),MEET=T(0,[[41.06,.42,1]]);
function s11a(c,t){const CM=[1030,690,1.42],dy=-118*(1-Math.pow(cl((t-39.80)/.20),2)),hit=t<40?0:Math.exp(-Math.pow((t-40.05)/.085,2)),air=t<40?1:1-sm(t,40,40.14),a=Math.asin(STEP/2/LEGJ)*180/Math.PI,g1=G1(t),g2=G2(t),bx=STEP/2*(g1+g2),sN=Math.asin(cl((STEP/2*g1-STEP/2*g2)/LEGJ))*180/Math.PI,out=OUT(t),X0=1152,meet=MEET(t);
 cam(c,...CM);GT.back(c,t,{});gs(c,JTX-62,TY+1,62,9);gs(c,X0-bx*TM/1280,TY+1,46*(1-.35*air),8*(1-.35*air));gs(c,PL.jay[0]+50,PL.jay[1],44,7);fall(c,t);
 ppl(c,GT,CM,x=>{put(x,jay,X.p('jay',t,{pose:'rest',foot:{},x:3*sin(t*.8),eyes:[[0,[.95,-.35]],[39.98,[.95,.35]]],head:-3+5*sm(t,39.95,40.2),chest:2*sm(t,40.7,41.1),face:{worry:1,brow:.25*pulse9(t,39.9,40.4),smile:-.25}}),{x:PL.jay[0]+50,y:PL.jay[1],m:pm(GT,PL.jay[1]),dir:1});
  // he has taken the hat into one hand. the other one is free
  TUCK=false;HAND=(S_,W)=>hatIn(S_,W(322,930),1,640,548);put(x,j2,X.p('jenner',t,{pose:'hang',to:'talk',u:.37*meet,eyes:[[0,[.85,-.1]],[39.95,[.8,.6]],[40.86,[.75,.95]],[41.2,[.8,.6]]],head:-3+9*sm(t,39.92,40.2)+3*sm(t,40.84,41.05),chest:2.5*sm(t,40.0,40.3)+3.5*meet,x:16*meet,y:14*meet,foot:{},arm:{N:{u:-3,f:-6}},face:{worry:.55,brow:.3*pulse9(t,40.84,41.3)}}),{x:JTX-70,y:TY,m:TM,dir:1});HAND=null;TUCK=true;
  x.save();x.translate(X0,TY);x.scale(1+.055*hit,1-.085*hit);x.translate(-X0,-TY);
  put(x,jst,X.p('james',t,{pose:'hang',eyes:[[0,[.4,1]],[40.18,[.9,-.6]],[40.66,[.9,.1]],[40.95,[.9,-.6]]],x:bx,y:LEGJ*(1-Math.cos(sN*Math.PI/180)),leg:{N:air*9+sN*(1-0)+8*hit,F:-air*7-(g1-g2)*a-7*hit},head:5*hit-5*sm(t,40.16,40.4),hy:9*hit,chest:3.5*hit+2*(g1-g2)+2*out,arm:{N:{u:34*air+4*hit-(70+3*sin(t*3))*out,f:-10*air-14*out},F:{u:-36*air,f:-12*air}},face:{smile:.1+.15*out,worry:-.2,brow:.15*sm(t,40.16,40.4)}}),{x:X0,y:TY+dy,m:TM,dir:-1});x.restore();});GT.front(c,t);}
// ------------------------------------------------ 12. they shake on it
const PUMP=t=>Math.sin((t-41.72)*2*Math.PI/.62)*sm(t,41.72,41.86)*(1-sm(t,42.8,43.05));
{const p0=hs.part;hs.part=function(n,W){if(n==='darmN')hatIn(this,W(1044,612),.844,640,556);return p0.call(this,n,W);};}
function s10(c,t){const CM=[930,747,1.76],q=PUMP(t),sm1=sm(t,42.45,42.85),up=sm(t,42.05,42.3);cam(c,...CM);GT.back(c,t,{});gs(c,772,TY+1,104,11);gs(c,1040,TY-1,46,7);gs(c,548,906,42,7);fall(c,t);ppl(c,GT,CM,x=>{put(x,jay,X.p('jay',t,{pose:'rest',foot:{},x:3*sin(t*.8),eyes:[[0,[.9,.45]],[42.0,[.95,-.05]],[42.8,[.9,.4]]],head:3-3*up,hy:5*sm(t,42.3,42.4)*(1-sm(t,42.44,42.6)),face:{worry:1,smile:-.35}}),{x:548,y:905,m:pm(GT,905),dir:1});
 put(x,hs,{james:X.p('james',t,{eyes:[[0,[.9,.45]],[41.8,[.9,-.35]]],head:-2*sm(t,41.8,42.1)+1.2*q,x:1.5*q,face:{smile:.1+.45*sm1,worry:-.9}}),jenner:X.p('jenner',t,{eyes:[[0,[-.55,.85]],[42.05,[-.95,.15]]],head:-3*up+1*q,chest:.8*q,face:{smile:-.15+.3*sm1,worry:.5}}),grip:{x:0,y:14*q,turn:2.8*q}},{x:900,y:TY,m:TM,dir:-1});});GT.front(c,t);}
// ------------------------------------------------ 13. more small cuts. nobody makes a sound
// -.42 puts the drawn tip exactly on the line of the arm. two small cuts, each about .15 s on the skin
const KNF=t=>1-1.42*Math.max(sm(t,42.84,43.06)*(1-sm(t,43.21,43.39)),sm(t,43.5,43.68)*(1-sm(t,43.83,44.06)));
function s11(c,t){const sq=(.9*sm(t,42.98,43.2)-.35*sm(t,43.26,43.54)+.4*sm(t,43.56,43.86))*(1-sm(t,44.0,44.45));const jm=X.p('james',t,{eyes:[[0,[.85,.55]],[43.8,[-1,.1]]],head:1.5-4.5*sm(t,43.78,44.16),face:{smile:.12*sm(t,44.0,44.25),worry:.25*sq}});jm.face.lid=.9*Math.exp(-Math.pow((t-43.86)/.045,2));hut(c,t,[602,692,2.58],{door:0},x=>{for(const u of[170,695,1340])hsd(x,600+(u-768)*pxH(955)/755,955,52,8,.34);},x=>{put(x,c3,{jay:X.p('jay',t,{yell:0,head:2.5*sq,chest:1.2*sq}),james:jm,jenner:X.p('jenner',t,{knife:KNF(t),eyes:[[0,[-.1,.95]]],face:{worry:.5,smile:-.05}}),hold:{x:1.5*sq,y:-5*sq,turn:2*sq},grip:{x:0,y:1.5*sin(t*1.1)}},{x:600,y:955,m:pxH(955)});});}
const SH=[s1,s2,s3,s4,s5,s6a,s6,s7,s8,s9,s11a,s10,(c,t)=>s11(c,t-INS)];
function frame(c,t){SH[shot(t)](c,t);if(t<5)words(c,t,.3,3.6,'Day forty-eight');}
module.exports={frame,END,wav:V.wav,CUT};if(require.main===module)S.run(module.exports);
