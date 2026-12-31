// Episode 3, scene 5: Four bowls. The bowls club, two weeks later. Doctor Moala finds out what they all ate, with Mate's notebook and the scoreboard
const E=require('./ep3'),{cam,cl,mix,sm,sin,cos,K:T,lit,put}={...E,lit:require('./light').lit},S=require('./stage'),S3=require('./set3');
const CL=require('./places/club'),H=CL.table(),B=CL.board(),{bev}=require('./people/bev'),{moalaLean}=require('./people/moalalean'),{moala}=require('./people/moala'),{moalaTurn}=require('./people/moalaturn'),{mateStand,write}=require('./people/matestand'),{des}=require('./people/desstand'),{jayStand}=require('./people/jaystand'),{jayBoard}=require('./people/jayboard');
const bv=bev(),ml=moalaLean(),mo=moala(),mt=moalaTurn(),mate=mateStand(),ds=des(),jay=jayStand(),jb=jayBoard(),book=mateStand();
const END=55.19,X=E.cast('M5',{moala:ml,bev:bv,mate,jay,des:ds},{gz:{moala:{bev:[-.9,-.1],mate:[.9,-.45],des:[-.9,-.4],jay:[.95,-.4],page:[.35,.95],rest:[.3,.8]},bev:{moala:[.8,-.1],mate:[.95,-.15],des:[.3,-.6],jay:[.95,-.1],rest:[.75,.05]},mate:{moala:[.8,.15],jay:[-.7,.1],bev:[.95,.2],des:[.9,0],page:[.55,1],rest:[.7,.3]},jay:{moala:[.8,0],mate:[.85,0],bev:[.8,.1],des:[.8,0],rest:[.75,.1]},des:{moala:[.8,-.1],bev:[-.6,.6],mate:[.9,0],jay:[.95,0],rest:[.75,.1]}}}),V=X.V;
const M=588,FY=1140;
const CUT=[0,7.65,10.05,12.35,16.63,29.1,31.72,37.6,42.6,49.45],shot=t=>{let i=0;while(i+1<CUT.length&&t>=CUT[i+1]-1e-6)i++;return i;};
for(const q of mate.D.parts.note.cols)if(q[0]!=='#1a1512'&&parseInt(q[0].slice(1,3),16)<140&&parseInt(q[0].slice(1,3),16)>parseInt(q[0].slice(5,7),16)+18)q[0]='#a8542a';
const LIGHT=[[[300,0,'rgba(255,250,230,.06)'],[1500,1080,'rgba(60,50,110,.09)']]];
// ---------------------------------------------------------------- the scoreboard. what stands on it: [text, middle x, base line y, size, written from, how long, rubbed out from, how long]
// small: as it hangs on the wall behind the table (black part x 1112..1829, y 156..530)
const L_=1290,R_=1650,C_=1470;
const SM=[['HOME',L_,222,62,-1,0,-1.5,.1],['21',L_,420,170,-1,0,-1.5,.1],['VISITORS',R_,222,62,-1,0,16.7,.42],['17',R_,420,170,-1,0,17.02,.42],
 ['ATE IT',L_,322,52,-1,0],["DIDN'T",R_,322,52,17.72,.66],
 ['ROAST',C_,232,66,19.0,.72,22.42,.34],['10 sick',L_,440,92,20.0,.62,22.86,.34],['1 sick',R_,430,80,20.95,.4,23.24,.24],['KEV',R_,498,50,21.35,.28,23.30,.22],
 ['ICE CREAM',C_,232,66,23.72,.95],['11 sick',L_,440,92,26.05,.62]];
const START=SM.slice(0,4).map(q=>q.slice(0,4)),LATE=[['ATE IT',L_,322,52],["DIDN'T",R_,322,52],['ICE CREAM',C_,232,66],['12 sick',L_,440,92],['0 sick',R_,430,80],['BEV: scone',R_-88,500,34],['DES: tooth',R_+92,500,34]];
const BIG=[['ICE CREAM',960,186,120],['ATE IT',528,330,104],["DIDN'T",1392,330,104],['1',420,640,300],['1',548,640,300,-1,0,29.2,.24],['2',560,640,300,29.52,.30],['sick',528,810,120],['0',1392,640,300,30.22,.30],['sick',1392,810,120,30.62,.36],['BEV: scone',1392,925,80,30.98,.52]];
const chalk=(c,Q,t,line)=>{c.strokeStyle='rgba(247,246,240,.94)';c.lineWidth=line[4];c.lineCap='round';c.beginPath();c.moveTo(line[0],line[1]);c.lineTo(line[2],line[3]);c.stroke();
 for(const q of Q){const [s,x,y,z,a=-1,d=1,ra,rd]=q,u=a<0?1:cl((t-a)/d),r=ra===undefined||t<ra?0:cl((t-ra)/rd);if(u<=0)continue;c.font=z+'px Chalk';const w=c.measureText(s).width,x0=x-w/2;
  if(r<1){c.save();c.beginPath();c.rect(x0-8+(w+16)*r,y-z*1.15,(w+16)*(u-r),z*1.7);c.clip();c.textAlign='center';c.textBaseline='alphabetic';c.fillStyle=c.strokeStyle='rgba(247,246,240,.94)';c.fillText(s,x,y);c.lineWidth=z*.03;c.lineJoin='round';c.strokeText(s,x,y);c.restore();}
  if(r>0){const g=.13*(1-.6*sm(t,ra+2,ra+7));c.save();c.strokeStyle=`rgba(247,246,240,${g})`;c.lineWidth=z*.42;c.lineCap='round';for(const k of[-.55,-.2]){c.beginPath();c.moveTo(x0+z*.1,y+z*k);c.quadraticCurveTo(x0+w*r*.5,y+z*(k+.10),x0+Math.max(z*.12,w*r-z*.1),y+z*k);c.stroke();}c.restore();}}};
// where the chalk is, and Jayden's hand with it. acts: the entries that are written or rubbed while we watch
const acts=(Q,a,b)=>{const A=[];const cv=S.createCanvas?0:0;for(const q of Q){const [s,x,y,z,t0,d,ra,rd]=q;const w=z*.46*s.length;if(t0>=a&&t0<b)A.push({t0,t1:t0+d,x0:x-w/2,x1:x+w/2,y:y-z*.34,h:z*.30,n:s.length*1.3});if(ra>=a&&ra<b)A.push({t0:ra,t1:ra+rd,x0:x-w/2,x1:x+w/2,y:y-z*.34,h:z*.26,n:2.2,rub:1});}return A.sort((p,q)=>p.t0-q.t0);};
const tipAt=(A,t,rest)=>{let p=null;for(let i=0;i<A.length;i++){const q=A[i];if(t<q.t0){const a=p?[p.x1,p.y]:rest,b=[q.x0,q.y],ta=p?p.t1:q.t0-.6,u=sm(t,Math.max(ta,q.t0-.75),q.t0);return[mix(a[0],b[0],u),mix(a[1],b[1],u)-Math.sin(Math.PI*u)*q.h*.5,0];}if(t<q.t1){const u=(t-q.t0)/(q.t1-q.t0);return[mix(q.x0,q.x1,u),q.y+q.h*sin(u*q.n*Math.PI*2),q.rub?2:1];}p=q;}const k=p?sm(t,p.t1+.12,p.t1+.75):1,e=p?[p.x1,p.y]:rest;return[mix(e[0],rest[0],k),mix(e[1],rest[1],k),0];};
// he follows his hand along the board: the body a little later and smoother than the chalk
// low writing: he bends at the hips and reaches down with the arm. he never sinks into the floor
const bend=th=>{const r=th*Math.PI/180;return[128*cos(r)+410*sin(r)-128,410-410*cos(r)+128*sin(r)];};
function atBoard(A,rest,m,y0,o={}){const s=m/1000,ax=(843-420)*s,ay=(182-1620)*s;const RS=rest;return t=>{const rest=typeof RS==='function'?RS(t):RS;let X_=0,Y_=0,W_=0;for(let i=-7;i<=7;i++){const w=1+cos(i/8*Math.PI),q=tipAt(A,t+i*.055+.03,rest);X_+=q[0]*w;Y_+=q[1]*w;W_+=w;}X_/=W_;Y_/=W_;const tp=tipAt(A,t,rest),want=y0+ay,d_=(Y_-want)/s,lean=30*sm(d_,60,560),L=bend(lean),bx=X_-ax-L[0]*s+(o.off||0)*s,down=Math.max(0,d_-L[1]-430)*s,up=Math.min(0,Y_-want+45*s),by=y0+down+up;const vx=(tipAt(A,t+.25,rest)[0]-tipAt(A,t-.25,rest)[0])*2,go=Math.min(1,Math.abs(vx)/260);return{y0,lean,at:{x:bx,y:by,m},v:vx/m,go,arm:{x:(tp[0]-(bx+ax))/s,y:(tp[1]-(by+ay))/s},rub:tp[2]===2,on:tp[2]>0};};}
// seen from behind he steps along: one foot, then the other, comes off the floor
// both feet stand still on the floor until it is their turn: P.38 s a step, one foot after the other. F = the function atBoard gave
const STEP=.40,plantAt=(F,n,f)=>F(Math.max(0,(n+f/2+.80)*STEP)).at.x,foot=(F,t,f)=>{const n=Math.floor(t/STEP-f/2),u=cl((t/STEP-f/2-n)/.55),a=plantAt(F,n-1,f),b=plantAt(F,n,f),d=Math.abs(b-a);return{x:mix(a,b,sm(u,0,1)),up:Math.sin(Math.PI*u)*Math.min(1,d/34)};};
jb.g.legs=(S_,p,lo)=>{const q=p.feet,leg=(n,f)=>{const dx=q?cl((q[f].x-q.x)/q.s,-190,190):0,up=q?q[f].up*46+(q.dy||0)+(p.y||0):0;S_.part(n,(x,y)=>{const w=sm(y,960,1560);return S_.still(x+dx*w,y-up*w);});};leg('legL',0);leg('legR',1);S_.part('shorts',lo);};
const jayBack=(c,t,q,x={})=>{const ch=(q.lean||0)+cl(q.v*1.4,-3,3)*q.go+(x.chest||0),L=bend(ch);return put(c,jb,X.p('jay',t,{pose:'write',go:q.go,t,feet:q.F?[0,1].reduce((o,f)=>{o[f]=foot(q.F,t,f);return o;},{x:q.at.x,s:q.at.m/1000,dy:(q.at.y-q.y0)/(q.at.m/1000)}):null,y:-9*q.go*Math.abs(sin(t*Math.PI*4.4)),arm:{N:{x:cl(q.arm.x-L[0],-125,64),y:cl(q.arm.y-L[1],-60,440)}},hold:q.rub?(S_,W)=>{S_.poly([[-16,-34],[46,-56],[66,-8],[4,18]],W,'#1a1512');S_.poly([[-9,-29],[42,-47],[58,-11],[8,9]],W,'#c9bfae');}:null,...x,chest:ch,head:-.55*(q.lean||0)+(x.head||0)}),q.at);};
// ---------------------------------------------------------------- things on the table
const INK='#1a1512';
function cup(c,x,y,k,hop=0,a=0){c.save();c.translate(x,y);c.scale(k,k);c.fillStyle='rgba(90,80,130,.20)';c.beginPath();c.ellipse(6,4,44,11,0,0,7);c.fill();c.lineWidth=5;c.strokeStyle=INK;c.lineJoin='round';c.fillStyle='#e6ecf4';c.beginPath();c.ellipse(0,0,42,11,0,0,7);c.fill();c.stroke();c.translate(0,-hop);c.rotate(a);c.fillStyle='#fdfbf4';c.beginPath();c.moveTo(-25,-40);c.quadraticCurveTo(-24,-4,-10,-2);c.lineTo(10,-2);c.quadraticCurveTo(24,-4,25,-40);c.closePath();c.fill();c.stroke();c.beginPath();c.ellipse(0,-40,25,6.5,0,0,7);c.fillStyle='#8a5a2c';c.fill();c.stroke();c.beginPath();c.arc(29,-25,10,-1.9,1.7);c.stroke();c.restore();}
function list(c,x,y,k){c.save();c.translate(x,y);c.scale(k,k*.46);c.rotate(-.12);c.fillStyle='rgba(90,80,130,.18)';c.fillRect(-60,-78,130,170);c.fillStyle='#fffdf4';c.strokeStyle=INK;c.lineWidth=6;c.beginPath();c.rect(-66,-84,130,168);c.fill();c.stroke();c.strokeStyle='#7d8a96';c.lineWidth=5;for(let i=0;i<11;i++){c.beginPath();c.moveTo(-48,-66+i*13.4);c.lineTo(-48+60+((i*37)%34),-66+i*13.4);c.stroke();}c.restore();}
const HIT=8.12,hop=(t,p)=>{const u=t-HIT-p;return u<0||u>.34?0:Math.sin(Math.PI*u/.34);};
function things(c,t){list(c,772,842,.86);const h=p=>16*hop(t,p);cup(c,262,850,.92,h(.02),.10*hop(t,.02));cup(c,1560,842,.92,h(.05),-.12*hop(t,.05));cup(c,520,826,.86,h(.0),.08*hop(t,0));}
// the open notebook flat on the table, and the fat one shut
const noteFlat=(c,x,y,k,n=8)=>{book.set(c,([u,v])=>[x+(u-895)*k,y+(v-870)*k*.72],k);book.note((u,v)=>[u,v],n);};
const bookAt=(c,x,y,k,q={})=>{book.set(c,([u,v])=>[x+(u-1036)*k,y+(v-1655)*k*(1-(q.sq||0))],k);book.big((u,v)=>[u,v]);};
function dust(c,t,x,y){const u=t-HIT;if(u<0||u>.9)return;for(let i=0;i<16;i++){const s=i%2?1:-1,d=(130+((i*47)%90))*(1-Math.exp(-u*4)),r=(9+((i*13)%8))*(1+u*.8);c.globalAlpha=.5*(1-u/.9);c.fillStyle='#e9e2d2';c.beginPath();c.arc(x+s*(60+d),y-6-((i*29)%26)*u*1.6,r,0,7);c.fill();}c.globalAlpha=1;}
// ---------------------------------------------------------------- everybody
const P={bev:[196,1217],des:[424,1000],moala:[660,1262],mate:[1352,1140],jay:[1726,1080]},PM={des:494};
const BY=(k,o={})=>({x:P[k][0],y:P[k][1],m:PM[k]||M,...o});
const bevP=(t,x={})=>X.p('bev',t,{pose:'sit',noStool:true,...x}),desP=(t,x={})=>X.p('des',t,{pose:'hang',look:'hat',...x}),moP=(t,x={})=>X.p('moala',t,{pose:'read',face:{worry:.25},...x}),maP=(t,x={})=>X.p('mate',t,{pose:'hang',...x}),jyP=(t,x={})=>X.p('jay',t,{pose:'wrap',...x});
// her hands lie on the cloth: drawn once more over the table, only the hands
function over(c,p){c.save();c.beginPath();c.rect(400,784,760,140);c.clip();const a=E.at(ml,BY('moala'));ml.set(c,a.T,a.s);const {e,sw}=ml.poseAt(p),Q=ml.g.poses.read;ml.armDraw(Q.back[0],'read',p,ml.body,e,sw);ml.armDraw(Q.front[0],'read',p,ml.body,e,sw);c.restore();}
function scene(c,t,CM,o){cam(c,...CM);const Q=o.board||(t<16.6?START:SM);H.back(c,t,{line:false,draw:x=>chalk(x,Q,t,Q===LATE||t>16.6?[1471,268,1471,524,5]:[1471,163,1471,524,6]),chairs:true});if(o.wall)lit(c,LIGHT,x=>{cam(x,...CM);o.wall(x);});cam(c,...CM);if(o.wall&&H.A.has('chairs'))H.A.put(c,'chairs');
 lit(c,LIGHT,x=>{cam(x,...CM);o.people(x);});cam(c,...CM);H.table(c);if(o.things!==false)things(c,t);if(o.on)o.on(c);if(o.over)lit(c,LIGHT,x=>{cam(x,...CM);o.over(x);});cam(c,...CM);H.front(c,t,{table:false});}
const ALL=(t,o={})=>x=>{if(o.jay!==false)put(x,jay,jyP(t,o.jay),BY('jay',{dir:-1,k:.95}));if(o.des!==false)put(x,ds,desP(t,o.des),BY('des'));if(o.bev!==false)put(x,bv,bevP(t,o.bev),BY('bev'));if(o.mate!==false)put(x,mate,maP(t,o.mate),BY('mate',{dir:-1}));};
const LEAN=(t,o)=>{const p=moP(t,o);return{body:x=>put(x,ml,p,BY('moala')),hands:x=>over(x,p)};};
function A(c,t){const m={eyes:[[0,'page'],[1.95,'bev'],[5.2,'page'],[6.4,'bev']],head:2*sm(t,0,.1)},L=LEAN(t,m);scene(c,t,[960,556,1.0],{people:x=>{ALL(t,{bev:{face:{lid:t>4&&t<7.7?.05:.0}}})(x);L.body(x);},over:L.hands});}
const SLAM=T(-300,[[7.78,.30,0,.999]]);
function slam(c,t){const m={eyes:[[0,'bev'],[7.86,[.7,.7]],[8.9,'mate']],head:-3*(sm(t,8.12,8.2)-sm(t,8.5,8.9)),hy:-8*hop(t,0)};const y=t<HIT?-300*(1-Math.pow(cl((t-7.72)/.40),2)):0,u=sm(t,8.7,9.25);
 const h=t<8.7?{ik:{N:{x:-10,y:mix(-190,-20,Math.pow(cl((t-7.72)/.40),2))},F:{x:-10,y:mix(-190,-20,Math.pow(cl((t-7.72)/.40),2))}}}:{};
 const L=LEAN(t,m),mp={pose:'drop',to:'hang',u,...h,eyes:[[0,[.7,.8]],[8.6,'moala']],lv:{bloom:.4*sm(t,8.8,9.2)}};
 scene(c,t,[800,524,1.2],{people:x=>{ALL(t,{mate:mp,bev:{eyes:[[0,'moala'],[7.95,'mate']],face:{brow:.6*sm(t,8.12,8.2),lid:-.2*sm(t,8.12,8.2)}}})(x);L.body(x);},on:x=>{dust(x,t,1108,866);bookAt(x,1108,872+y*.52,.40,{sq:t>HIT?Math.max(0,.09*cos((t-HIT)*24)*Math.max(0,1-(t-HIT)*3)):0});},over:L.hands});}
// ---------------------------------------------------------------- the page: every person, every plate
const ROWS=[['BEV','yes','14','no. scone.'],['KEVIN','left it','too quick','4 bowls'],['DES','yes','7','no. tooth.'],['JAYDEN','yes','22','2 bowls'],['DAWN','yes','9','1 bowl'],['RON','yes','31','1 bowl']];
function page(c,t){c.setTransform(1,0,0,1,0,0);c.fillStyle='#fbf7f4';c.fillRect(0,0,1920,1080);const g=c.createLinearGradient(0,0,1920,1080);g.addColorStop(0,'rgba(255,255,255,.4)');g.addColorStop(1,'rgba(120,110,170,.16)');c.fillStyle=g;c.fillRect(0,0,1920,1080);
 cam(c,960+8*sin(t*.5),548,1);c.save();c.translate(960,560);c.rotate(-.022);c.fillStyle='rgba(90,80,130,.22)';c.beginPath();c.roundRect(-800,-420,1640,1010,20);c.fill();
 c.lineJoin='round';c.strokeStyle=INK;c.lineWidth=9;c.fillStyle='#9a4c22';c.beginPath();c.roundRect(-822,-452,1644,1100,18);c.fill();c.stroke();c.fillStyle='#fffdf1';c.beginPath();c.roundRect(-782,-420,1564,1100,8);c.fill();c.lineWidth=6;c.stroke();
 c.strokeStyle='#b9d3e4';c.lineWidth=3;for(let i=0;i<8;i++){c.beginPath();c.moveTo(-776,-196+i*112);c.lineTo(776,-196+i*112);c.stroke();}c.strokeStyle='#e58a7c';c.lineWidth=4;c.beginPath();c.moveTo(-420,-414);c.lineTo(-420,680);c.stroke();
 c.fillStyle='#2f4a66';c.textBaseline='alphabetic';const w=(s,x,y,z,col)=>{c.font=z+'px Chalk';c.fillStyle=c.strokeStyle=col||'#33475e';c.lineWidth=z*.035;c.fillText(s,x,y);c.strokeText(s,x,y);};
 w('PEOPLE',-740,-240,66,'#8a5a2c');w('ROAST',-370,-240,66,'#8a5a2c');w('PEAS',20,-240,66,'#8a5a2c');w('ICE CREAM',360,-240,66,'#8a5a2c');ROWS.forEach((r,i)=>{const y=-104+i*112;w(r[0],-740,y,78);w(r[1],-370,y,74);w(r[2],20,y,74);w(r[3],360,y,74);});c.restore();}
// the fat book open on the table
function openBook(c,x,y,w){const k=w/400;c.save();c.translate(x,y);c.scale(k,k);c.lineJoin='round';c.strokeStyle=INK;c.lineWidth=5.4/k*.95;const P=(f,q)=>{c.beginPath();q.forEach((p,i)=>i?(p.length===4?c.quadraticCurveTo(...p):c.lineTo(...p)):c.moveTo(...p));c.closePath();c.fillStyle=f;c.fill();c.stroke();};
 const D=58;c.fillStyle='rgba(90,80,130,.20)';c.beginPath();c.ellipse(6,20,236,38,0,0,7);c.fill();P('#9a4c22',[[-214,26],[-176,-62-D*.5],[176,-62-D*.5],[214,26]]);
 // two fat halves: she has written down everything
 for(const s of[-1,1]){P('#f3dfae',[[s*200,14],[s*200,-2-D],[s*100,-14-D,0,10-D*.55],[0,22],[s*100,4,s*200,14]]);c.save();c.strokeStyle='#cfae6e';c.lineWidth=3;for(let i=1;i<6;i++){const v=i/6;c.beginPath();c.moveTo(s*197,mix(-2-D,14,v));c.quadraticCurveTo(s*100,mix(-14-D,4,v)+2,s*6,mix(10-D*.55,22,v));c.stroke();}c.restore();}
 P('#fffdf1',[[-200,-2-D],[-160,-76-D],[-80,-88-D,0,-64-D*.7],[0,10-D*.55],[-100,-14-D,-200,-2-D]]);P('#fffdf1',[[200,-2-D],[160,-76-D],[80,-88-D,0,-64-D*.7],[0,10-D*.55],[100,-14-D,200,-2-D]]);
 c.strokeStyle='#7d8a96';c.lineWidth=3.6;for(let i=0;i<6;i++){const v=i/6,a=-66-D+v*62;for(const s of[-1,1]){const e=s*(154+v*32),b=s*16;c.beginPath();c.moveTo(b,a+10+D*.32-v*4);c.quadraticCurveTo((b+e)/2,a-6,b+(e-b)*(.72+.2*sin(i*3+s)),a+1);c.stroke();}}c.restore();}
function peas(c,t){const m={eyes:[[0,'page'],[12.9,'mate'],[16.0,'page']],head:3*(1-sm(t,12.75,12.95)),face:{worry:.1,brow:.45*sm(t,12.8,13.1)*(1-sm(t,16,16.3)),smile:.1*sm(t,15,15.4)}},L=LEAN(t,m);
 scene(c,t,[1020,520,1.52],{people:x=>{ALL(t,{des:false,jay:false,bev:false,mate:{eyes:[[0,'moala'],[15.9,[.3,-.2]]],lv:{bloom:.5*sm(t,12.4,13)}}})(x);L.body(x);},on:x=>openBook(x,1108,852,268),over:L.hands});}
// ---------------------------------------------------------------- Jayden at the board, Mate reads out
const A1=acts(SM,16,29.1),RS1=t=>[mix(mix(1806,1486,sm(t,24,25)),1300,sm(t,26.5,27.2)),mix(330,352,sm(t,24,25))+148*sm(t,26.5,27.2)+46*sm(t,28.75,29.3)],R1=atBoard(A1,RS1,368,752),RUN=T(0,[[24.45,1.25,1,.96]]);
function boardTalk(c,t){const q=R1(t),u=RUN(t),blank=sm(t,27.05,27.3);cam(c,1341,452,1.66);
 scene(c,t,[1341,452,1.66],{things:false,wall:x=>jayBack(x,t,{...q,F:R1},{face:{},eyes:[[0,[.5,-.4]],[27.3,[-.2,1]]],head:-6*sm(t,28.35,28.6)*(1-sm(t,28.95,29.35))+7*sm(t,28.95,29.35),hy:4*sm(t,28.35,28.6)+9*sm(t,28.95,29.35),chest:-1.5*sm(t,28.35,28.7)+4*sm(t,28.95,29.4)}),
  people:x=>put(x,mate,X.p('mate',t,{pose:'point',...require('./people/matestand').run(u),lines:8,eyes:[[0,'page'],[19.3,'jay'],[20.1,'page'],[20.6,[.8,-.2]],[23.4,'page'],[26.0,[.8,-.2]],[27.05,[.95,.25]]],head:-3*blank,lv:{droop:.45*sm(t,27.5,28.2)}}),{x:900,y:1140,m:M,dir:1})});if(q.on&&!q.rub){cam(c,1341,452,1.66);const p=tipAt(A1,t,RS1(t));B.dust(c,t,p[0],p[1]+6,.7);}}
const A2=acts(BIG,29,31.8),RS2=t=>t<30?[700,600]:t<31.4?[1452,520]:[1110,600],R2=atBoard(A2,RS2,720,1500);
function boardBig(c,t){c.setTransform(1,0,0,1,0,0);B.back(c,t,{lines:false,chalk1:false});chalk(c,BIG,t,[960,236,960,958,8]);const q=R2(t);lit(c,LIGHT,x=>{x.setTransform(1,0,0,1,0,0);jayBack(x,t,{...q,F:R2},{eyes:[[0,[.6,-.2]]]});});c.setTransform(1,0,0,1,0,0);if(q.on&&!q.rub){const p=tipAt(A2,t,RS2(t));B.dust(c,t,p[0],p[1]+10,1);}B.front(c,t);}
// ---------------------------------------------------------------- it comes from people
function knew(c,t){const m={eyes:[[0,'jay'],[32.6,'bev'],[33.9,'mate'],[35.9,'bev'],[36.7,'mate']],face:{worry:.35}},L=LEAN(t,m);scene(c,t,[802,524,1.2],{board:LATE,people:x=>{ALL(t,{bev:{eyes:[[0,[.95,-.2]],[33.6,'moala']],face:{smile:.15,lid:.05}},mate:{pose:'point',lines:3,...require('./people/matestand').run(.35),eyes:[[0,'jay'],[33.95,'moala']]}})(x);L.body(x);},on:x=>{},over:L.hands});}
const blend=(a,b,u)=>({ik:{N:{x:mix(a.x,b.x,u),y:mix(a.y,b.y,u),a:mix(a.a||0,b.a||0,u)}}});
function notPeople(c,t){const wr=sm(t,41.55,41.7),m={eyes:[[0,'mate'],[42.2,'page']],face:{worry:.15,brow:.3*sm(t,39.6,39.9),smile:.12*sm(t,40.4,40.8)}},L=LEAN(t,m);
 scene(c,t,[1010,520,1.52],{board:LATE,people:x=>{put(x,mate,X.p('mate',t,{pose:'point',...blend(require('./people/matestand').run(.35).ik.N,write(Math.max(0,t-41.5),3,1.4).ik.N,sm(t,41.28,41.62)),lines:t>41.5?3+(t-41.5)*1.4:3,eyes:[[0,'moala'],[41.35,'page']],lv:{droop:.5*sm(t,38.0,38.6)*(1-sm(t,41,41.5)),bloom:.6*sm(t,41,41.5)}}),BY('mate',{dir:-1}));L.body(x);},on:x=>{},over:L.hands});}
// ---------------------------------------------------------------- who made it
function who(c,t){const m={eyes:[[0,[.2,.1]],[43.95,[-.95,-.35]],[45.6,[.2,.95]],[47.4,[.5,.4]]],face:{worry:.4},chest:-5*sm(t,49.0,49.45),head:3*sm(t,49.05,49.45)},L=LEAN(t,m),h=sm(t,44.0,44.4);
 scene(c,t,[646,470,1.48],{board:LATE,people:x=>{put(x,ds,desP(t,{pose:'hang',eyes:[[0,'moala'],[46.3,[.5,-.3]],[47.2,'moala']],face:{smile:.35-.5*sm(t,48.7,49),worry:.3}}),{...BY('des'),x:392});L.body(x);},over:L.hands});}
const TURN=T(-7,[[49.5,1.0,0,.96]]);
function turns(c,t){const u=sm(t,49.55,49.95);scene(c,t,[556,346,2.1],{board:LATE,people:x=>{put(x,ds,desP(t,{pose:'hang',eyes:[[0,'moala'],[54.7,[.4,.3]]],face:{smile:.1-.45*sm(t,54.5,54.8),worry:.7}}),{...BY('des'),x:372});put(x,mt,X.p('moala',t,{pose:'stand',look:'back',head:TURN(t),eyes:[[0,[1,0]],[49.72,[-1,0]],[52.4,[-1,.05]]],face:{worry:.5,brow:.1+.6*sm(t,53.6,53.9)}}),{x:742,y:1130,m:M,dir:-1,mu:1060});}});}
const SH=[A,slam,page,peas,boardTalk,boardBig,knew,notPeople,who,turns];
// two breaths more than the listen-through has: Jayden hears 'And you.', and the result stands on the board for a second. inside the shots the time simply runs on
const I1=15/24,I2=24/24;
function frame(c,u){let t=u,q;if(u<29.1+I1)q=Math.min(t,29.09);else if(u<31.72+I1+I2){t=u-I1;q=Math.max(29.1,Math.min(t,31.71));}else{t=u-I1-I2;q=t;}SH[shot(q)](c,t);}
module.exports={frame,END:END+I1+I2,wav:V.wav};if(require.main===module)S.run(module.exports);
