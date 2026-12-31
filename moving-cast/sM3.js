// Episode 3, scene 3: Two weeks later. Des's kitchen by day, the couch, Doctor Moala, and the box with the paper seal
const E=require('./ep3'),{cam,cl,mix,sm,sin,cos,K:T,put,rot}=E,{lit}=require('./light'),S=require('./stage'),S3=require('./set3'),{poly,line}=S3;
const Kt=require('./places/kitchen'),{pbox}=require('./pbox'),{pie}=require('./pie36'),HM=require('./m3hands');
const C=Kt.close('day'),CO1=Kt.couch(),CO2=Kt.couch();CO2.A=new S3.Art3('descouchT');let CO=CO1;      // CO2: thinner lines for the close pictures
const {desTable}=require('./people/destable'),{des:desStand}=require('./people/desstand'),{jayCouch}=require('./people/jaycouch'),{moala}=require('./people/moala'),{moalaCouch}=require('./people/moalacouch'),MT=require('./people/matestand'),{mary:maryStand}=require('./people/marystand');
const dt=desTable(),ds=desStand(),jc=jayCouch(),mo=moala(),mc=moalaCouch(),mate=MT.mateStand(),mary=maryStand();
const TINT=S.tinter([1,.99,.965]);for(const p of[dt,ds,jc,mo,mc,mate])p.tint=TINT;mary.tint=S.tinter([1,.985,.95]);HM.H.tint=S.tinter([1,.985,.95]);
const END=46.76,X=E.cast('M3',{des:dt,jay:jc,moala:mc,mate},{seed:2,gz:{des:{jay:[.85,.3],moala:[.8,.2],mate:[.95,.0],rest:[.6,.1]},jay:{moala:[-.75,-.55],des:[-1,-.4],mate:[.7,-.6],rest:[-.6,.1]},moala:{jay:[.7,.6],des:[-1,-.35],mate:[.95,-.25],rest:[.6,.5]},mate:{moala:[.55,.45],jay:[.25,1],des:[.95,.1],rest:[.5,.5]}}}),V=X.V;
const px=y=>CO.size(y)/1.7,cz=y=>C.size(y)/1.7;
//         A table  B both   C door  D mum   E sits  typhoid pie    where   Kev     die     front   back   glass
const CUT=[0,       4.34,    8.24,   10.3,   14.6,   18.42,  22.08, 25.3,   29.3,   33.15,  38.2,   40.2,  42.98],shot=t=>{let i=0;while(i+1<CUT.length&&t>=CUT[i+1]-1e-6)i++;return i;};
// daylight on people: a little of the window from above, a little warm shade from the floor
const DAY=[[[960,60,'rgba(255,250,226,.10)'],[960,1000,'rgba(120,58,34,.12)']]];
const day=(c,CM,f)=>lit(c,DAY,x=>{cam(x,...CM);f(x);});
const dark=(c,x,y,rx,ry,a=.26)=>{c.fillStyle=`rgba(110,48,26,${a})`;c.beginPath();c.ellipse(x,y,rx,ry,0,0,7);c.fill();};
// ---------------------------------------------------------------- Mary, far away, scrubbing the shed: her standing drawing, with a broom in both fists (small arms made here)
mary.g.poses.scrub={front:[],back:[]};
function scrub(c,t){const m=96,at=E.at(mary,{x:1074,y:500,m}),f=at.T,s=at.s,w=t*5.4,k=sin(w),k2=sin(w-.7),I='#1a1512',tn=mary.tint;
 // where the broom's head is on the wall: up and down, slowly along
 const HD=[930+26*sin(t*.5),250+74*k],lean=1.2*k2,L=(P,w_,col)=>{c.strokeStyle=tn(col);c.lineWidth=w_*s;c.lineCap=c.lineJoin='round';c.beginPath();P.map(f).forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.stroke();};
 const bd=(x,y)=>rot([x,y],[520,690],2+lean),a=[470+10*k,742+22*k],u=(q)=>[mix(a[0],HD[0],q),mix(a[1],HD[1],q)],hN=u(.17),hF=u(.50);
 // the clean wet patch she has made, and the foam
 c.fillStyle='rgba(255,255,255,.34)';c.beginPath();const pt=f([985,300]);c.ellipse(pt[0]+3,pt[1]+6,13,24,.1,0,7);c.fill();for(let i=0;i<4;i++){const y0=pt[1]+20+((t*9+i*17)%44);c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=1.3;c.beginPath();c.moveTo(pt[0]-6+i*6,y0);c.lineTo(pt[0]-6+i*6,y0+6);c.stroke();}
 const arm=(S_,W,sg)=>{const l1=196,l2=176,d=Math.min(l1+l2-2,Math.hypot(W[0]-S_[0],W[1]-S_[1])),g=Math.atan2(W[1]-S_[1],W[0]-S_[0]),b=Math.acos(cl((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1)),El=[S_[0]+cos(g+sg*b)*l1,S_[1]+sin(g+sg*b)*l1],cu=[mix(El[0],W[0],.16),mix(El[1],W[1],.16)];
  L([cu,W],74,I);L([S_,El],112,I);L([El,cu],100,I);L([cu,W],54,'#ffc59e');L([S_,El],88,'#fff0da');L([El,cu],78,'#dccab1');};
 const fist=W=>{L([W,[W[0]+4,W[1]+2]],78,I);L([W,[W[0]+4,W[1]+2]],56,'#ffc59e');};
 // bucket beside her
 const b=f([800,1500]);c.save();c.translate(b[0],b[1]-22);c.beginPath();c.moveTo(-10,-12);c.lineTo(10,-12);c.lineTo(8,9);c.lineTo(-8,9);c.closePath();c.fillStyle='#9fb0b6';c.fill();c.strokeStyle=I;c.lineWidth=1.5;c.stroke();c.fillStyle='#fff';for(const [x,y,r]of[[-6,-13,3.4],[0,-14.4,4],[6,-13,3.2]]){c.beginPath();c.arc(x,y,r,0,7);c.fill();}c.restore();
 // stick and broom head, far arm behind, near arm in front
 const st=()=>{L([a,HD],24,I);L([a,HD],10,'#b98a4a');};
 arm(bd(640,455),hF,1);
 mary.draw(c,{pose:'scrub',look:'front',chest:2+lean,head:-4+1.2*k2,face:{gaze:[.8,-.6],smile:.35,lid:E.blink(t,[1.3,3.4])}},f,s);
 st();const n=[-(HD[1]-a[1]),HD[0]-a[0]],l=Math.hypot(...n),N_=[n[0]/l,n[1]/l],D_=[(HD[0]-a[0])/l,(HD[1]-a[1])/l],q=(i,j)=>f([HD[0]+N_[0]*i+D_[0]*j,HD[1]+N_[1]*i+D_[1]*j]);c.beginPath();[q(-66,-6),q(66,-6),q(78,62),q(-78,62)].forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();c.fillStyle='#d9a84e';c.fill();c.strokeStyle=I;c.lineWidth=1.5;c.lineJoin='round';c.stroke();
 for(let i=0;i<5;i++){const e=f([HD[0]+58+14*sin(i*2.1),HD[1]-60+i*30+10*k]);c.fillStyle='rgba(255,255,255,.95)';c.beginPath();c.arc(e[0],e[1],2.1+(i%2)*1.1,0,7);c.fill();}
 fist(hF);arm(bd(352,455),hN,1);fist(hN);}
// ---------------------------------------------------------------- the kitchen, close: Des behind his pie
const TABX=x=>200+(x-200)*1.2;      // the table goes on to the right, past the door
function kitchen(c,t,CM,o,ppl){cam(c,...CM);C.back(c,t,{door:o.door||0,out:o.out,tap:false,drip:false});
 c.save();S3.inside(c,C.H,x=>scrub(x,t));c.restore();C.A.put(c,'tap');
 day(c,CM,ppl);cam(c,...CM);c.save();c.translate(-40,0);c.scale(1.2,1);C.table(c);c.restore();
 pie(c,{x:930,y:902,w:330,lw:4.6},TINT);S3.steam(c,930,822,t,1.7,.95,{w:90,n:4,h:62});if(o.over)day(c,CM,o.over);cam(c,...CM);C.front(c,t,{table:false});}
const DAT={x:716,y:1240};
// the fork: up as drawn, a little lower while he waits
const desT=(t,x={})=>X.p('des',t,{pose:'fork',look:'bare',face:{worry:.25,smile:.1},...x});
function A(c,t){const CM=[900,548,1.2];kitchen(c,t,CM,{},x=>put(x,dt,desT(t,{eyes:[[0,[.6,.75]],[1.0,[.9,.05]],[1.9,[.35,.7]],[2.4,[.9,-.05]]],chest:-1.4,head:-1.5+2*sm(t,.9,1.2)-2.5*sm(t,2.2,2.5),ik:{F:{x:6*sin(t*.9),y:10+5*sin(t*1.3),a:3*sin(t*.8)}},face:{worry:.3,smile:.25,brow:.2*sm(t,2.3,2.6)}}),{...DAT,m:cz(1240)}));}
// her legs step: each swings from its hip, the one coming forward bends its knee (moala.js draws both trouser legs as pieces of their own)
{const L0=mo.g.legs;mo.g.legs=(S_,p,W)=>{if(p.step===undefined)return L0(S_,p,W);const leg=(k,H,K)=>{const ph=p.step+(k==='N'?0:Math.PI),A=-19*cos(ph),B=38*Math.max(0,-sin(ph));return(x,y)=>{const w=sm(y,K[1]-60,K[1]+60);let q=[x,y];if(w)q=rot(q,K,B*w);return rot(q,H,A*sm(y,H[1]-60,H[1]+90));};},F=leg('F',[452,1100],[455,1400]),N=leg('N',[285,1100],[275,1420]),w=f=>(x,y)=>W(...f(x,y));for(const [k,f]of[['F',F],['N',N]]){S_.part('shoe'+k,w(f));S_.part('leg'+k,w(f));}
 // the seat of the trousers goes with both legs
 S_.part('hips',w((x,y)=>{const u=sm(x,310,440),a=N(x,y),b=F(x,y);return[mix(a[0],b[0],u),mix(a[1],b[1],u)];}));};}
// she comes in fast, already walking when the door opens. her feet are below the doorstep outside and behind the table inside
const awake=(p,k)=>{p.face.lid*=k;return p;};
function moalaIn(c,t){const v=t-9.5,X_=1700+370*v+230*Math.max(0,v)*v,st=v*8.6,bob=11*Math.abs(sin(st)),e=cl(v/.7),q=awake(X.p('moala',t,{pose:'bag',look:'front',step:st,eyes:[[0,[.9,.2]]],chest:6,head:-4+1.4*sin(st),face:{worry:1.1,smile:-.5,brow:-.1},arm:{N:{u:17*sin(st+1),f:-10-7*sin(st+1)},F:{u:-6*sin(st+1)}}}),0);put(c,mo,q,{x:X_,y:mix(880,960,cl((v+.1)/.8))-bob,m:mix(cz(858),cz(1010),e)});}
function door(c,t){const CM=[1226,560,1.385],d=sm(t,9.3,9.62),up=sm(t,8.5,8.8);
 kitchen(c,t,CM,{door:d,out:x=>{if(t<9.58)moalaIn(x,t);}},x=>{put(x,dt,awake(desT(t,{eyes:[[0,[.6,.7]],[8.52,[1,-.1]],[9.45,[1,-.2]],[10.0,[1,.1]]],chest:-1.4*(1-up)+1.0*sm(t,9.4,9.7),head:-3*up,hy:-5*up,ik:{F:{x:-10+10*up,y:22-14*up,a:-5+5*up}},face:{worry:.3+.8*up,smile:.1-.3*up,brow:.5*up,open:.22*sm(t,9.4,9.6)}}),1-sm(t,8.7,8.8)),{...DAT,m:cz(1240)});
  if(t>=9.58){x.save();x.beginPath();x.rect(0,-200,3000,mix(776,1100,sm(t,9.55,9.66))+200);x.clip();moalaIn(x,t);x.restore();}});}
// ---------------------------------------------------------------- the couch
const JY={x:1281,y:709,m:430,mu:970},MT_={x:1804,y:894,dir:-1},SITM={x:1262,y:940,m:452};
const jayP=(t,x={})=>X.p('jay',t,{pose:'lie',look:'tired',knee:.5*sin(t*.42),face:{worry:.4,smile:-.35},...x});
const mateP=(t,x={})=>X.p('mate',t,{pose:'hang',lv:{droop:.1,t},...x});
// a table's end with the pie, near to us on the left (Des's table, drawn here in the colours of the wide kitchen)
function tableEnd(c,t){const I='#1a1512',L=5.2;poly(c,[[392,752],[466,752],[466,1120],[392,1120]],'#a36742',I,L);poly(c,[[395,822],[409,822],[409,1120],[395,1120]],'#7a4a2e');line(c,[[409,822],[409,1110]],I,3.4);
 poly(c,[[-20,750],[466,750],[466,824],[-20,824]],'#7b4b2f');c.fillStyle='#5f3823';c.fillRect(-20,752,486,13);line(c,[[-20,824],[404,824]],I,L);line(c,[[404,752],[404,824]],I,L);poly(c,[[406,752],[464,752],[464,1120],[411,1120],[411,824],[406,824]],'#a36742');line(c,[[466,752],[466,1110]],I,L);c.fillStyle='rgba(60,26,14,.34)';c.fillRect(407,753,57,13);
 poly(c,[[-20,618],[404,618],[526,712],[-20,712]],'#ecab6f',I,L);poly(c,[[-20,712],[526,712],[526,752],[-20,752]],'#b47348',I,L);c.fillStyle='#c98a5b';c.fillRect(-20,715,543,8);
 pie(c,{x:312,y:662,w:222,lw:4},TINT);S3.steam(c,312,604,t,1.2,.9,{w:80,n:4,h:62});}
function couch(c,t,CM,o){CO=CM[2]>1.5?CO2:CO1;cam(c,...CM);CO.back(c,t,{hat:false});if(o.hat!==false){c.save();c.translate(116,8);c.fillStyle='rgba(140,96,50,.28)';c.beginPath();c.ellipse(287,191,75,87,0,0,7);c.fill();CO.A.put(c,'hat');c.restore();}dark(c,960,916,790,22,.22);if(o.sit)dark(c,SITM.x+20,938,120,14);
 day(c,CM,x=>{if(o.mate)put(x,mate,o.mate,{...MT_,m:px(894)});});cam(c,...CM);if(o.mate)mask(c);
 day(c,CM,x=>{if(o.jay)put(x,jc,o.jay,JY);if(o.mid)o.mid(x);});cam(c,...CM);if(o.front)o.front(c);CO.front(c,t,{armL:false,armR:false});}
// she stands behind the couch: its back and its right arm come in front of her
function mask(c){c.save();c.beginPath();c.moveTo(1400,420);c.lineTo(1520,418);c.bezierCurveTo(1552,420,1562,470,1568,545);c.bezierCurveTo(1640,532,1720,560,1722,630);c.bezierCurveTo(1722,680,1700,690,1688,700);c.lineTo(1688,1000);c.lineTo(1400,1000);c.closePath();c.clip();CO.A.still(c,'room');c.restore();}
// Mate's pencil: matestand's write() hops to the next line in one frame; here it glides there, and she stays on one page
const pen=(t,from,v)=>{let x=0,y=0,a=0,k=0,L;for(let i=-4;i<=4;i++){const w=5-Math.abs(i),q=MT.write(t+i*.035,from,v),n=q.ik.N;x+=n.x*w;y+=n.y*w;a+=(n.a||0)*w;k+=w;if(!i)L=q;}return{...L,ik:{...L.ik,N:{...L.ik.N,x:x/k,y:y/k,a:a/k}},lines:cl(from+t*v,0,8)};};
function B(c,t){const CM=[960,540,1];couch(c,t,CM,{mate:mateP(t,{pose:'point',...pen(t-4.3,1.4,.7),eyes:[[0,[.35,.9]],[6.9,'jay'],[7.9,[.35,.9]]]}),jay:jayP(t,{eyes:[[0,[-.4,.5]],[5.5,'des'],[8.0,[-.5,.4]]],head:2.5*sm(t,6.6,6.9)}),front:c=>{day(c,CM,x=>put(x,dt,desT(t,{eyes:[[0,'jay'],[7.2,[.55,.8]],[7.7,'jay']],chest:-1,head:-2+2*sm(t,5.2,5.5),ik:{F:{x:4*sin(t*.9),y:8+16*sm(t,6.9,7.4),a:4*sm(t,6.9,7.4)}},face:{worry:.7,smile:-.1}}),{x:122,y:992,m:px(992)}));cam(c,...CM);tableEnd(c,t);}});}
const SET=T(0,[[10.32,.55,1,.9]]);
function mum(c,t){const CM=[1290,452,1.56],u=SET(t);couch(c,t,CM,{hat:false,mate:mateP(t,{eyes:[[0,'moala'],[10.6,'jay'],[12.8,'moala']]}),jay:jayP(t,{chest:2.5*sm(t,10.3,10.6)-2*sm(t,12.3,12.8),eyes:[[0,'moala'],[13.9,[-.7,.2]]],face:{worry:.5,smile:-.1}}),
 mid:x=>{dark(x,1070,968,110,14);put(x,mo,awake(X.p('moala',t,{pose:'bag',eyes:[[0,'jay'],[12.45,[.35,1]],[13.5,'jay']],chest:2+3*sm(t,12.4,12.8),head:3+3*sm(t,12.4,12.7)-2*sm(t,13.5,13.8),y:16*(1-u),arm:{N:{u:-9*(1-u)*cos((t-10.3)*7)},F:{u:7*(1-u)*cos((t-10.3)*7)}},face:{worry:.9,smile:-.3}}),sm(t,11,11.1)),{x:1050,y:962,m:px(962)});}});}
// everybody. Des at the left with a slice of pie on a plate, she sits on the edge of the couch, the bag stands beside her
function bag(c,x,y,m){const s=m/1075,d=(u,v)=>[x+(u-655)*s,y+(v-1450)*s];mo.set(c,d,s);mo.part('bag',(u,v)=>[u,v]);}
const DS={x:690,y:984};
const mcP=(t,x={})=>X.p('moala',t,{pose:'glass',face:{worry:.5,smile:-.35},...x});
function all(c,t,CM,o={}){const sit=o.sit||SITM;couch(c,t,CM,{hat:false,sit:true,mate:o.noMate?null:mateP(t,o.mate),jay:jayP(t,o.jay),mid:x=>{if(o.onSeat)o.onSeat(x);put(x,mc,mcP(t,o.moala),sit);if(o.noDes)return;dark(x,DS.x,982,100,13);put(x,ds,X.p('des',t,{pose:'plate',look:'bare',face:{worry:.6,smile:-.1},...o.des}),{...DS,m:px(984)});}});}
function sits(c,t){const up=sm(t,22.2,22.75);all(c,t,[1207,462,1.36],{moala:{chest:2*sm(t,16.2,16.8),eyes:[[0,'jay'],[15.3,[.35,1]],[16.1,'jay'],[19.5,[.2,1]],[20.4,'jay'],[23.25,'des'],[24.6,'jay']],head:-2.5*sm(t,23.3,23.6)*(1-sm(t,24.55,24.8)),arm:{F:{y:26,x:-14}}},des:{eyes:[[0,'moala'],[19.4,[.2,.8]],[20.9,'moala'],[22.0,'jay'],[24.9,[.3,.8]]],arm:{F:{u:19-21*up,f:-16+15*up}},head:2.5*(1-up)-1.5*up,face:{worry:.6+.35*sm(t,18.4,18.8),smile:-.15+.4*up}},mate:{eyes:[[0,'moala'],[21.0,'jay'],[23.0,'des']],lv:{droop:.1+.5*sm(t,19.8,21.4),t}},jay:{eyes:[[0,'moala'],[18.6,[-.5,.3]],[19.9,'moala'],[23.05,'des'],[24.6,'moala']],face:{worry:.4+.5*sm(t,20,20.5),smile:-.35-.2*sm(t,20,20.5)},head:2*sm(t,23.1,23.4)}});}
// the word itself: only mother and son
function typhoid(c,t){all(c,t,[1330,452,2.3],{noDes:true,noMate:true,moala:{eyes:[[0,'jay'],[19.35,[.25,1]],[20.35,'jay']],head:2.5*sm(t,19.3,19.6)-3*sm(t,20.3,20.6),chest:1.5*sm(t,20.6,21.2),face:{worry:.5+.4*sm(t,20.4,20.8),smile:-.35},arm:{F:{y:26,x:-14}}},jay:{eyes:[[0,'moala'],[21.35,[-.45,.45]]],chest:2.2*sm(t,20.75,21.1),face:{worry:.4+.55*sm(t,20.75,21.05),smile:-.35-.15*sm(t,20.75,21.05),brow:.3*sm(t,20.75,20.95)}}});}
// closer: the two of them, and Mate
function where(c,t){all(c,t,[1415,470,1.9],{noDes:true,moala:{eyes:[[0,'jay'],[28.4,[.3,1]]],head:2,arm:{F:{y:26,x:-14}}},jay:{chest:3*sm(t,25.4,25.8),eyes:[[0,'moala'],[28.7,[-.5,.3]]]},mate:{eyes:[[0,'jay'],[27.55,'moala']],lv:{droop:.5,t}}});}
function kev(c,t){all(c,t,[1207,462,1.36],{moala:{eyes:[[0,'jay'],[29.8,'des'],[33.0,'jay']],head:-3.5*sm(t,29.85,30.2)*(1-sm(t,32.95,33.3)),face:{worry:.3,brow:.25*sm(t,30.6,30.9)},arm:{F:{y:26,x:-14}}},des:{eyes:[[0,'jay'],[29.75,[.9,.05]],[30.6,'moala'],[32.0,[.5,.8]]],arm:{F:{u:19*sm(t,32.0,32.8),f:-16*sm(t,32.0,32.8)}},head:4*sm(t,32.05,32.5),hy:5*sm(t,32.05,32.5),face:{worry:.4+.6*sm(t,31.9,32.3),smile:.1-.45*sm(t,31.9,32.3)}},mate:{eyes:[[0,'jay'],[29.8,'des'],[31.8,'moala']],lv:{droop:.45,t}},jay:{eyes:[[0,[-.5,.2]],[29.8,'des'],[31.8,'moala']]}});}
// "Will they die?" Mate, the doctor, and the boy between them who hears it
function die(c,t){all(c,t,[1387,455,1.8],{noDes:true,moala:{eyes:[[0,'jay'],[33.75,'mate'],[35.3,[.4,.95]],[36.7,'jay']],head:-1.5*sm(t,33.8,34.1)*(1-sm(t,35.2,35.5)),face:{worry:.6-.3*sm(t,37,37.5),smile:-.35+.6*sm(t,37.0,37.6)},arm:{F:{y:26,x:-14}}},mate:{eyes:[[0,'jay'],[33.4,'moala'],[36.0,'jay'],[37.4,'moala']],head:3*sm(t,33.4,33.8),lv:{droop:.45+.2*sm(t,33.5,34.2)-.35*sm(t,37.4,38.2),t}},jay:{eyes:[[0,'mate'],[34.7,'moala'],[36.7,[-.5,.4]],[37.4,'moala']],face:{worry:.5+.4*sm(t,34.5,34.9)-.5*sm(t,37.4,38),smile:-.4+.3*sm(t,37.6,38.1)}}});}
// ---------------------------------------------------------------- the most important picture for the ending: the box, its label, the paper seal, one tear
const TR=T(0,[[41.92,.2,1,.9]]),TH=T(0,[[41.36,.36,1,.95],[41.92,.24,2,.9],[42.4,.4,2.4]]);
function couchTop(c,t,z=1,ox=0,oy=0){c.setTransform(z,0,0,z,ox,oy);c.fillStyle='#d8bc92';c.fillRect(0,0,1920,1080);const g=c.createRadialGradient(700,200,100,700,200,1500);g.addColorStop(0,'rgba(255,246,214,.60)');g.addColorStop(.55,'rgba(255,240,200,.12)');g.addColorStop(1,'rgba(110,60,30,.26)');c.fillStyle=g;c.fillRect(0,0,1920,1080);
 // the seat of the couch, seen from above: the seam between the cushions and the edge
 c.strokeStyle='#1a1512';c.lineCap='round';c.lineWidth=7;c.beginPath();c.moveTo(1560,-10);c.bezierCurveTo(1548,240,1566,520,1552,840);c.stroke();c.fillStyle='rgba(110,70,40,.26)';c.beginPath();c.moveTo(1560,-10);c.bezierCurveTo(1548,240,1566,520,1552,840);c.lineTo(1600,840);c.bezierCurveTo(1590,560,1594,260,1600,-10);c.closePath();c.fill();
 c.fillStyle='#b9996f';c.fillRect(0,846,1920,240);c.fillStyle='rgba(90,52,30,.22)';c.fillRect(0,846,1920,34);c.fillStyle='#1a1512';c.fillRect(0,840,1920,8);
 // leaf shadows from the window
 for(let i=0;i<9;i++){const x=180+(S3.rnd(i,91)*1250)+22*sin(t*1.0+i*1.4),y=90+(S3.rnd(i,37)*560)+10*sin(t*1.4+i*2);c.fillStyle='rgba(120,84,48,.10)';c.beginPath();c.ellipse(x,y,34,96,.5+.10*sin(t*1.2+i),0,7);c.fill();}
 blanket(c);}
// a corner of his blanket
function blanket(c){const P=()=>{c.beginPath();c.moveTo(-20,560);c.bezierCurveTo(90,590,190,640,250,720);c.bezierCurveTo(300,800,310,960,360,1100);c.lineTo(-20,1100);c.closePath();};P();c.fillStyle='#ab3c2b';c.fill();c.save();P();c.clip();c.fillStyle='rgba(74,24,28,.55)';for(const x of[-10,150,310]){c.save();c.translate(x,540);c.rotate(-.16);c.fillRect(0,0,62,700);c.restore();}for(const y of[640,800,960]){c.save();c.translate(-30,y);c.rotate(.24);c.fillRect(0,0,520,58);c.restore();}c.strokeStyle='#dc8f3e';c.lineWidth=7;for(const x of[112,272]){c.beginPath();c.moveTo(x-60,520);c.lineTo(x+70,1100);c.stroke();}for(const y of[600,760,920]){c.beginPath();c.moveTo(-20,y);c.lineTo(420,y+108);c.stroke();}c.restore();P();c.strokeStyle='#1a1512';c.lineWidth=8;c.lineJoin='round';c.stroke();}
const PAPER=S.tinter([1,.995,.98]),under=(c,x,y,a,w)=>{c.save();c.translate(x,y);c.rotate(a*Math.PI/180);c.scale(w/940,w/940);c.fillStyle='rgba(110,64,34,.26)';c.beginPath();c.roundRect(-455,-212,960,560,30);c.fill();c.restore();};
// the front: the name and TWO A DAY, nothing over the words
function boxFront(c,t){couchTop(c,t);const q={x:960,y:432+3*sin(t*1.2),k:.90,a:.8*sin(t*.55),L:{y:74},R:{y:74}};under(c,960,432,q.a,940);HM.behind(c,q);pbox(c,{x:q.x,y:q.y+4,w:940,a:q.a,flip:0},PAPER);HM.front(c,q);c.setTransform(1,0,0,1,0,0);}
// a cut, and closer: she has turned it over. the seal in the middle of the picture, whole; her thumb goes onto it; it tears, once
function boxBack(c,t){couchTop(c,t,1.33,-300,-60);c.setTransform(1,0,0,1,0,0);const tr=cl(TR(t)),h=TH(t),in_=cl(h),out=Math.max(0,h-1),q={x:740,y:470+3*sin(t*1.2),k:1.2,a:.7*sin(t*.55+1)-.7*tr*(1-sm(t,42.15,42.6)),R:{rock:1.4*out,thumb:[66*in_-58*out,-4*in_-34*out]}};under(c,740,470,q.a,1253);HM.behind(c,q);pbox(c,{x:q.x,y:q.y+5,w:1253,a:q.a,flip:1,axis:'x',tear:tr},PAPER);HM.front(c,q);}
// ---------------------------------------------------------------- he drinks, she keeps his hand
const LIFT=T(0,[[43.0,.55,6.5,.95],[45.25,.9,.6,.97]]),GL=T(0,[[43.05,.6,1,.95],[45.0,.8,.15,.97]]);
// the box, opened, lies beside the pillow
const left=x=>pbox(x,{x:1536,y:668,w:92,a:-9,flip:0},TINT);
function glass(c,t){const l=LIFT(t),g=GL(t),sw=sm(t,44.55,44.75)*(1-sm(t,44.8,45.0));all(c,t,[1440,490,2.0],{noDes:true,onSeat:left,sit:{x:1300,y:930,m:452},jay:{chest:l,head:-3*sm(t,43.2,43.6)*(1-sm(t,45,45.3)),eyes:[[0,[-.7,.6]],[44.9,'moala']],face:{lid:.35*sm(t,43.5,43.7)*(1-sm(t,44.9,45.1)),worry:.3,smile:-.3+.5*sm(t,45.6,46.1),open:.18*sm(t,43.35,43.55)*(1-sm(t,44.45,44.6))},hy:-4*sw,arm:{N:{x:70,y:6}}},moala:{arm:{F:{x:10*g,y:-118*g,h:27*sm(t,43.45,43.9)*(1-sm(t,44.75,45.15))},N:{x:-70,y:-74}},chest:3*g,eyes:[[0,[.8,.35]],[45.1,'jay']],face:{worry:.35,smile:-.1+.45*sm(t,45.3,45.9)}},mate:{eyes:[[0,'jay']],lv:{droop:.3-.4*sm(t,45.5,46.2),t}}});}
const SH=[A,B,door,mum,sits,typhoid,sits,where,kev,die,boxFront,boxBack,glass];
function frame(c,t){SH[shot(t)](c,t);if(t<3.6)words(c,t,.35,3.4,'Two weeks later');}
const {words}=require('./ep3s11');
module.exports={frame,END,wav:V.wav};if(require.main===module)S.run(module.exports);
