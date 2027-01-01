// Episode 4, scene 15: Home. The yard in the evening. Somebody has put a bandaid on Craig as well. Mate holds out a branch. Then her notebook, and two cards
const E=require('./ep3'),{cam,cl,mix,sm,sin,cos,K:T,put}=E,S=require('./stage'),S3=require('./set3'),{lit}=require('./light'),{card}=require('./gkit'),F4=require('./form4');
const Y=require('./places/yard4').yard(),{jayBandaid}=require('./people/jaybandaid'),{craigBandaid,doze}=require('./people/craigbandaid'),{mateStand}=require('./people/matestand'),{wr}=require('./wr'),{mateBranch}=require('./people/matebranch'),{moalaTea,moalaHold}=require('./people/moalatea'),{moalaDesk}=require('./people/moaladesk');
const jb=jayBandaid(),cb=craigBandaid(),ms=mateStand(),mb=mateBranch(),mt=moalaTea(),mh=moalaHold(),md=moalaDesk();
require('@napi-rs/canvas').GlobalFonts.registerFromPath(__dirname+'/art/patrick-hand-latin-400-normal.ttf','MATEHAND');
// I0, I1, I2: time put in after the cut of 1 January (ins in lips/talk.json): after 12.45 she gives the branch back and fetches her mug; after 24.52 Mate comes back to the step. the shots and everything in them run on the old times, frame() turns them into the new ones
const I0=12/24,A0=6.98,   // she shuts the notebook: all of it belongs to the picture before the cut
 I1=17/24,I2=12/24,A1=12.45,A2=24.52,K1=5/24,K2=4/24;   // K: how much of it still belongs to the picture before the cut
const END=47.0,X=E.cast('J15',{jay:jb,mate:ms,moala:mt},{lipk:1.45,gz:{jay:{mate:[1,-.35],moala:[1,-.2],rest:[.9,.5]},mate:{jay:[-.8,.55],moala:[.95,.0],rest:[.6,.6]},moala:{mate:[1,-.1],jay:[1,.15],rest:[.5,.8]}}}),V=X.V;
//          1 the yard 2 eleven seconds 3 may I have one 4 not one 5 and if you could not 6 the rest of us 7 she goes back to him 8 the notebook 9 one of Craig's eyes 10 card 1 11 card 2
const CUT=[0,1.62,6.98,12.45,16.60,21.85,24.52,26.60,29.70,31.22,40.0],shot=t=>{let i=0;while(i+1<CUT.length&&t>=CUT[i+1]-1e-6)i++;return i;};
const m=y=>Y.size(y)/1.75,sh=(c,x,y,rx,ry=rx*.16,a=.34)=>S3.shade(c,x,y,rx,ry,a,'74,14,26'),sw=(t,i)=>2.8*sin(t*(.55+.05*i)+i*1.9);
// who sits and stands where: Craig, Jayden and, on the lower step, Mate. Doctor Moala behind the table, Mate at its left end
const CR={x:215,y:822,m:m(972)},JB={x:590,y:972,m:m(972)},M1={x:876,y:962,m:m(962)},MO={x:1427,y:866,m:m(866)},M2={x:MO.x-.88*MO.m,y:884,m:MO.m};
const craig=(x,t,f={})=>put(x,cb,{...doze(t),face:{lid:1},...f},CR),jay=(x,t,o={})=>put(x,jb,X.p('jay',t,o),JB);
const stepSh=c=>{sh(c,CR.x+5,CR.y+3,198,11,.30);sh(c,JB.x+4,838,92,9,.30);sh(c,JB.x-62,JB.y-3,36,6.5);sh(c,JB.x+72,JB.y-5,38,6.5);};
const mateSh=(c,q,k=1)=>{sh(c,q.x-34*k,q.y-2,38*k,6);sh(c,q.x+44*k,q.y-7,38*k,6);};
// all of somebody's arms and what they hold, once more, over the table
const over=(M,c,p,T_,s)=>{M.set(c,T_,s);const {e,sw:w}=M.poseAt(p),A=M.arms(M.cur);for(const a of[...(A.back||[]),...(A.mid||[]),...(A.front||[])])M.armDraw(a,M.cur,p,M.body,e,w);};
// Doctor Moala at the table: who = drawing, mate = draws Mate (between her hands, or beside the table), on = things on the table
function yard(c,t,CM,o){cam(c,...CM);Y.back(c,t,{chair:false});stepSh(c);sh(c,MO.x+10,MO.y-4,120,10,.30);if(o.msh)mateSh(c,o.msh,o.msk||1);const p=o.mp,M=o.who,a=E.at(M,MO);
 lit(c,Y.light,x=>{cam(x,...CM);craig(x,t,o.craig);if(o.jay)jay(x,t,o.jay);if(o.mateB)o.mateB(x);M.draw(x,p,a.T,a.s);});cam(c,...CM);Y.table(c);
 lit(c,Y.light,x=>{cam(x,...CM);if(o.on)o.on(x);if(M===mt)over(mt,x,p,a.T,a.s);else M.over(x,p,a.T,a.s);if(o.mate)o.mate(x);if(o.again)M.over(x,p,a.T,a.s,o.again);});cam(c,...CM);S3.motes(c,t,{n:9,x0:200,x1:1800,y0:420,y1:1000,a:.5,col:'255,226,170'});}
// her mug, always the same one, with its handle and the tea in it. in her hands it goes with p.hold; STAND=[x,y] (units off its drawn place) = it stands on the table and her hands come or go. cupOn: the same mug at cx, cy of the yard, for the drawings without one
const HANDLE=F4.curve([[408,612],[364,612],[352,650],[374,684],[412,688]],8),TEA=Array.from({length:24},(_,i)=>[459+42*cos(i/12*Math.PI),602.5+5.5*sin(i/12*Math.PI)]);let STAND=null;
const mpart=mt.part.bind(mt);mt.part=(n,W)=>{if(n!=='cup')return mpart(n,W);const V=STAND?(x,y)=>[x+STAND[0],y+STAND[1]]:W;mt.line(HANDLE,V,27);mt.line(HANDLE,V,13,'#efe8dd');mpart('cup',V);mt.poly(TEA,V,'#8a4f28');};
const MUG={s:MO.m/mt.mu,at:(cx,cy)=>[(cx-MO.x)/MUG.s-(458-mt.g.mid),(cy-MO.y)/MUG.s+(mt.g.sole-726)]};
const cupOn=(x,cx,cy)=>{const a=E.at(mt,MO);STAND=MUG.at(cx,cy);mt.set(x,a.T,a.s);mt.part('cup',(u,v)=>[u,v]);STAND=null;};
// where it stands beside her elbow while she holds the branch, and where she puts it down later
const MUG1=[1494,634],MUG2=[1410,623];
// Mate's notebook. one book everywhere: brown, its spine the way she looks, and the pencil sticks out of it once she has shut it. she holds it in her RIGHT hand: the near one while she looks to the right, the far one (HOLD 'F') when she comes back and looks to the left
// bookAt(M,V,k,d,pen,lw): k = corners of the cover (top away from the spine, top at the spine, bottom at the spine, bottom away), d = where its back cover peeps out, pen = {x,y,a} the point of the pencil in the book. units of people/matestand.js round the middle of the book, V takes them to M's page
const BRN='#6b4530',CRM='#f7f1e2',v2=(a,b,u)=>[mix(a[0],b[0],u),mix(a[1],b[1],u)],add2=(a,b)=>[a[0]+b[0],a[1]+b[1]],ring=q=>q.concat([q[0]]);
const SHUTK=[[-87,-101],[87,-101],[87,101],[-87,101]].map(q=>S.rot(q,[0,0],-7)),SHUTD=[-12,5],SHUTP={x:8,y:66,a:45};
function bookAt(M,V,k,d,pen,lw=10){M.part('pen',(x,y)=>V(S.rot([x,y],[828,888],pen.a,[pen.x,pen.y])));const lo=k.map(q=>add2(q,d)),w=(x,y)=>V([x,y]);M.poly(lo,w,BRN);M.line(ring(lo),w,lw);const md=k.map((q,i)=>add2(q,[d[0]*.55,d[1]*.55]));M.poly(md,w,CRM);M.poly(k,w,BRN);M.line(ring(k),w,lw);const u=.13;M.line([v2(k[1],k[0],u),v2(k[2],k[3],u)].map((q,i)=>v2(q,i?v2(k[1],k[0],u):v2(k[2],k[3],u),.03)),w,lw*.55,'#4a2e20');}
let HOLD='N';mb.D.parts.pen=ms.D.parts.pen;const npart=mb.part.bind(mb),BZ=mb.mu/1142;
mb.part=(n,W)=>{if((n==='armN'&&HOLD==='N')||(n==='hangF'&&HOLD==='F')){const H=mb.hand[HOLD],[x0,y0]=HOLD==='N'?[346,1010]:[590,1022];bookAt(mb,([x,y])=>H(x0+x*BZ,y0+y*BZ),SHUTK,SHUTD,SHUTP,11);}return npart(n,W);};
// how she shuts it (pose point of matestand): p.shut 0..1 the right half comes over, p.laid = the pencil lies in it, p.pen:false = it is out of her hand, p.to:'hang',u = the near hand takes the book down to her side, the far hand lets go
const {between}=require('./twin'),TS=[935,796],BS=[846,975],RT=[150,-12],RB=[139,-10],LT=[-122,-14],LB=[-146,-14],HV=[-25,-125],LAY=[729,809,40],MID=[823,878];
const edge=(th,r,l)=>{const C=cos(th),Z=sin(th);return[(r[0]+l[0])/2+(r[0]-l[0])/2*C+HV[0]*Z,(r[1]+l[1])/2+(r[1]-l[1])/2*C+HV[1]*Z];};
const edgeMid=th=>v2(add2(TS,edge(th,RT,LT)),add2(BS,edge(th,RB,LB)),.5);
ms.g.poses.point.mid[2].hide=(n,p)=>n==='pen'&&p.pen===false;
const mnow=ms.now.bind(ms),mdraw=ms.armDraw.bind(ms),K0=[add2(TS,LT),TS,BS,add2(BS,LB)].map(q=>[q[0]-MID[0],q[1]-MID[1]]),P0={x:860-MID[0],y:945-MID[1],a:LAY[2]};
ms.now=(k,p,bd,e)=>{if(p.shut===undefined||!p.to)return mnow(k,p,bd,e);const A=mnow(k,{...p,to:undefined},bd,0),B=mnow(k,{...p,pose:'hang',to:undefined,ik:undefined},bd,0);return{...between(A,B,e),h:(A.h||0)*(1-sm(e,0,.5))};};
function bookNow(p,bd,e){const S_=ms,pt={...p,to:undefined},O=S_.objAt(pt,bd,0),W=(x,y)=>O([x,y]),u=p.shut;
 if(u>=1||p.to){const g=p.to?e:0,c0=W(...MID),w0=mnow('N',pt,bd,0).W,w=ms.now('N',p,bd,g).W,c=add2(w,v2([c0[0]-w0[0],c0[1]-w0[1]],[26,102],g));bookAt(ms,([x,y])=>[c[0]+x,c[1]+y],K0.map((q,i)=>v2(q,SHUTK[i],g)),v2([2,14],SHUTD,g),{x:mix(P0.x,SHUTP.x,g),y:mix(P0.y,SHUTP.y,g),a:mix(P0.a,SHUTP.a,g)});return;}
 const th=Math.PI*u;if(u<=0)S_.note(W,p.lines??8);else{S_.within([[560,600],[1043,600],[823,1003],[560,1003]],W,()=>S_.note(W,Math.min(5,p.lines??8)));}
 if(p.laid)S_.part('pen',(x,y)=>W(...S.rot([x,y],[640,868],LAY[2],[LAY[0],LAY[1]])));
 if(u>0){const P=(q,z)=>add2(v2(TS,BS,q),[mix(edge(th,RT,LT)[0],edge(th,RB,LB)[0],q)*z,mix(edge(th,RT,LT)[1],edge(th,RB,LB)[1],q)*z]),f=[P(0,1),P(0,0),P(1,0),P(1,1)],r=edge(th,RT,LT),inner=r[0]*(BS[1]-TS[1])-r[1]*(BS[0]-TS[0])>0;S_.poly(f,W,BRN);if(inner){const g=[P(.0,.9),P(0,.02),P(.90,.02),P(.62,.9)];S_.poly(g,W,CRM);S_.line([P(.08,.1),P(.05,.36),P(.05,.62)],W,8,'#8b8984');S_.line(ring(g),W,7);}else S_.line([P(.03,.13),P(.97,.13)],W,5.5,'#4a2e20');S_.line(ring(f),W,10);}}
ms.armDraw=(a,cur,p,bd,e,sw)=>{if(p.shut!==undefined){if(a.obj){bookNow(p,bd,e);return;}if(a.k==='N'&&cur==='hang'&&p.to)bookNow(p,bd,e);}return mdraw(a,cur,p,bd,e,sw);};
// ------------------------------------------------ 1. the yard
const SIP=T(0,[[.10,.5,1,.9],[.95,.5,0]]);
const tea=(t,o={})=>({pose:'tea',...o});
function s1(c,t){const s=SIP(t);yard(c,t,[960,540,1],{who:mt,mp:X.p('moala',t,tea(t,{hold:{x:-12*s,y:-70*s,a:3*s},head:6*s+1*sm(t,2.1,2.4),eyes:[[0,[.5,.9]],[2.1,'jay']],face:{lid:.45*s,smile:.25}})),msh:M1,
 jay:{eyes:[[0,[.55,1]],[1.55,'mate']],head:3-12*sm(t,1.5,1.85),face:{smile:.15+.25*sm(t,1.6,2),brow:.25*sm(t,1.7,1.95)},chest:-1*sm(t,1.6,2)},
 mateB:x=>put(x,ms,X.p('mate',t,{pose:'point',lines:6,eyes:[[0,[.6,.95]],[2.1,'jay']],head:-2*sm(t,2.1,2.4),lv:{t}}),M1)});}
// ------------------------------------------------ 2. eleven seconds
const PUT=t=>sm(t,6.14,6.42),RCH=t=>sm(t,6.46,6.68),FOLD=t=>{const u=cl((t-6.66)/.32);return u*u*(3-2*u);},TAKE2=t=>cl((t-7.04)/.38);
function closing(t){const a=PUT(t),r=RCH(t),f=FOLD(t),o={lines:6,shut:f,laid:t>=6.44,pen:t<6.44},q=edgeMid(Math.PI*f),off=v2([125,-50],[72,-52],sm(f,.5,1)),w=[q[0]-off[0],q[1]-off[1]],z=[mix(LAY[0],w[0],r)-640,mix(LAY[1],w[1],r)-868];
 o.ik={N:{x:r>0?z[0]:89*a,y:(r>0?z[1]:-59*a)-16*Math.sin(Math.PI*r)*(r<1?1:0),a:LAY[2]*a*(1-r)}};const u=TAKE2(t);if(u>0){o.to='hang';o.u=u;}return o;}
function s2(c,t){yard(c,t,[646,612,1.76],{who:mt,mp:X.p('moala',t,tea(t,{eyes:[[0,'jay'],[6.2,[.5,.9]]],face:{smile:.3}})),msh:M1,
 jay:{eyes:[[0,[.55,1]],[1.74,'mate'],[5.05,[.9,.6]],[5.6,'mate'],[6.35,[.5,1]]],head:3-12*sm(t,1.74,2.06)+6*sm(t,5.0,5.25)*(1-sm(t,5.55,5.85))+11*sm(t,6.3,6.6),chest:-1.2*sm(t,1.74,2.1)+1.6*sm(t,5.0,5.4),hy:3*sm(t,5.0,5.2),face:{smile:.15+.25*sm(t,1.75,2.1)-.75*sm(t,4.95,5.25),brow:.3*sm(t,1.8,2.1)*(1-sm(t,5,5.2))+.2,worry:.5*sm(t,4.95,5.25)}},
 mateB:x=>put(x,ms,X.p('mate',t,{pose:'point',...closing(t),eyes:[[0,[.6,.95]],[2.05,'jay'],[3.95,[.6,.95]],[5.45,'jay'],[6.06,[.6,.95]],[7.06,'moala']],head:1-3*sm(t,2.05,2.35)+4*sm(t,3.95,4.2)*(1-sm(t,5.4,5.7))+1.5*Math.sin(Math.PI*cl((t-5.95)/.45)),lv:{t,up:.25*sm(t,3.3,3.55)*(1-sm(t,4.1,4.4))+.25*sm(t,5.4,5.7)}}),M1)});}
// ------------------------------------------------ 3. she holds out a branch. Doctor Moala takes it in both hands, turns it over. it's bark
// Doctor Moala turns the branch over: hand and forearm go round along their own line, as a wrist does
let TWIST=0;const part0=mb.part.bind(mb),SEAM=760,AX=x=>646-cl((x-700)/100)*8,half=(a,b)=>[[a,300],[b,300],[b,900],[a,900]];
// (forearm and hand are drawn apart at the wrist, so that it never gets thin)
mb.part=(n,W)=>{if(n!=='armF'||!(TWIST>0))return part0(n,W);const q=cos(Math.PI*TWIST),g=Math.max(.45,Math.abs(q)),F=z=>(x,y)=>{const a=AX(x);return W(x,a+(y-a)*z*mix(1,g,sm(x,690,770)));},U=F(1),V=F(q<0?-1:1);mb.within(half(300,SEAM),U,()=>part0(n,U));mb.within(half(SEAM-1.5,1200),U,()=>part0(n,V));};
const ARM=T(0,[[7.02,.62,1,.92]]),TK=T(0,[[7.45,.5,1]]),GIVE=t=>sm(t,12.20,12.62),LOOK=T(0,[[9.32,.45,1,.9],[10.55,.7,0]]),TIP=T(0,[[9.55,.4,1],[10.0,.45,-.7],[10.5,.5,0]]);
function s3(c,t){TWIST=sm(t,9.50,10.02);const u=ARM(t),k=TK(t),l=LOOK(t),a=TIP(t),gv=GIVE(t),hold={x:22*(1-k)-6*l+10*gv,y:28*(1-k)-24*l+22*gv-10*Math.sin(Math.PI*cl((t-12.06)/.34)),a:4*a},z=mb.mu/mh.mu;
 yard(c,t,[1284,574,2.20],{who:mh,msh:M2,msk:.84,jay:{eyes:[[0,'moala']],head:-8},on:x=>cupOn(x,...MUG1),
  mp:X.p('moala',t,{pose:'hold',hold,eyes:[[0,'mate'],[7.6,[.75,.7]],[8.45,'mate'],[9.3,[.7,.85]],[10.35,'mate'],[11.5,[.75,.7]],[12.0,'mate'],[12.48,[-.55,.9]]],head:-2+5*l-2*sm(t,10.3,10.6)+2*sm(t,12.5,12.74),chest:1.2*l,face:{smile:.25+.2*sm(t,10.4,10.8),brow:.3*sm(t,7.2,7.5)*(1-sm(t,8.2,8.5))+.35*sm(t,9.35,9.6)*(1-sm(t,10.1,10.4)),worry:.35*sm(t,10.3,10.7)}}),
  mate:x=>put(x,mb,X.p('mate',t,{pose:'hang',to:'out',u:u*.999,eyes:[[0,'moala'],[7.15,[.85,.75]],[8.05,'moala'],[9.45,[.85,.8]],[10.5,'moala']],head:-1+2*sm(t,7.1,7.4)*(1-sm(t,7.9,8.2))+2*l,chest:1.4*u,lv:{t,up:.2*sm(t,8.1,8.5)*(1-sm(t,11.2,11.8)),droop:.35*sm(t,11.3,12.0)},arm:{F:{x:hold.x*z*sm(k,.2,1)*(1-gv)-78*sm(t,12.16,12.62),y:80*sm(u,.35,1)-64*sm(t,12.14,12.56)+hold.y*z*sm(k,.3,1)*(1-gv)-20*Math.sin(Math.PI*cl((t-7.2)/.7)),h:4*a}}}),M2),again:['N']});}
// ------------------------------------------------ 4. what happens to somebody who has not had any
// her near hand goes to the mug beside her elbow, brings it in front of her, the other hand takes the handle. then she looks up. Mate asks
const REACH=t=>sm(t,11.90,12.30),BRING=T(0,[[12.34,.46,1,.95]]),TAKE=t=>sm(t,12.52,12.80),mouthOff=q=>{q.face.open=0;q.face.wide=0;return q;};
const mateH=(x,t,o)=>(TWIST=0,put(x,mb,X.p('mate',t,{pose:'hang',foot:{},x:sw(t,2),...o,lv:{t,...(o.lv||{})}}),M2));
function s4(c,t){const r=REACH(t),b=BRING(t),k=TAKE(t),[x1,y1]=MUG.at(...MUG1),hold={x:mix(x1,-4,b)-4*sm(t,14.9,15.4),y:mix(y1,-20,b)-34*Math.sin(Math.PI*cl(b))+10*sm(t,14.9,15.5),a:3*Math.sin(Math.PI*cl(b))},far=[-64,46];
 const p=X.p('moala',t,tea(t,{hold,arm:{N:{x:(40-x1)*(1-r)-10*Math.sin(Math.PI*r),y:(36-y1)*(1-r)-46*Math.sin(Math.PI*r)},F:{x:(far[0]-hold.x)*(1-k),y:(far[1]-hold.y)*(1-k)-16*Math.sin(Math.PI*k)}},eyes:[[0,[-.55,.9]],[12.44,[.4,.95]],[12.84,'mate'],[15.9,[.75,.35]],[16.2,'mate']],chest:-1.4*r*(1-b),head:3*(1-sm(t,12.78,13.1))-2*sm(t,12.78,13.1)+1.5*sm(t,15.6,16),face:{smile:.3-.35*sm(t,14.6,15.2),worry:.35*sm(t,14.7,15.3),brow:.25*sm(t,12.85,13.15)*(1-sm(t,14.6,15))}}));if(t<12.6)mouthOff(p);
 yard(c,t,[1306,566,1.60],{who:mt,msh:M2,msk:.84,jay:{eyes:[[0,'moala']],head:-8},mp:p,
 mate:x=>mateH(x,t,{to:'out',u:.24*(1-sm(t,11.90,12.26)),eyes:[[0,'moala'],[14.95,[.7,.75]],[15.55,'moala']],head:-1+3*sm(t,14.9,15.15)*(1-sm(t,15.5,15.75)),lv:{droop:.35+.35*sm(t,14.7,15.5)}})});}
// ------------------------------------------------ 5. and if you could not? she puts her tea down
const DN=T(0,[[20.94,.48,1,.95]]),OFF=t=>sm(t,21.50,21.84);
function s5(c,t){const d=DN(t),b=sm(t,20.3,20.85),f=OFF(t),q=MUG.at(...MUG2),hold={x:mix(-8,q[0],d),y:mix(-10,q[1],d)-6*Math.sin(Math.PI*cl((t-16.9)/1.2)),a:0};STAND=f>0?q:null;
 yard(c,t,[1282,560,2.46],{who:mt,msh:M2,msk:.84,jay:{eyes:[[0,'moala']],head:-8},
 mp:X.p('moala',t,tea(t,{still:.5*b,hold,arm:{N:{x:52*f,y:34*f},F:{x:-46*f,y:38*f}},eyes:[[0,'mate'],[17.9,[.8,.3]],[18.25,'mate'],[20.95,[.55,1]],[21.45,'mate']],head:-1+2.2*Math.sin(Math.PI*cl((t-17.1)/.8))+4*sm(t,20.9,21.15)*(1-sm(t,21.4,21.7)),chest:1.3*d,face:{smile:.2*sm(t,16.9,17.3)*(1-sm(t,19.8,20.3))-.12*b,worry:.15+.45*b,brow:.2*sm(t,16.9,17.2)*(1-sm(t,18.6,19))}})),
 mate:x=>mateH(x,t,{still:.5*b,eyes:[[0,'moala'],[18.75,[.5,.9]],[19.2,'moala'],[21.0,[.85,.6]],[21.5,'moala']],head:2.5*sm(t,18.7,18.95)*(1-sm(t,19.15,19.4)),lv:{droop:.6+.25*sm(t,18.7,19.3)}})});STAND=null;}
// ------------------------------------------------ 6. then the rest of us make sure we've had ours
function s6(c,t){yard(c,t,[1012,612,1.33],{who:md,msh:M2,msk:.84,on:x=>cupOn(x,...MUG2),craig:{},
 jay:{eyes:[[0,'moala'],[23.5,[.55,1]],[24.2,'moala']],head:-8+9*sm(t,23.45,23.75)*(1-sm(t,24.15,24.4)),face:{smile:.1,worry:.2}},
 mp:X.p('moala',t,{pose:'desk',eyes:[[0,'mate'],[22.75,[1,.35]],[23.75,'mate']],head:-1+2.2*sm(t,22.7,23.0)*(1-sm(t,23.7,24.0)),chest:1,face:{smile:.2,worry:.25,brow:.12}}),
 mate:x=>mateH(x,t,{x:sw(t,2)-26*sm(t,24.18,24.72),y:5*sm(t,24.3,24.7),eyes:[[0,'moala'],[23.15,[-.9,.35]]],head:-2.5*sm(t,23.2,23.6)-1.5*sm(t,24.2,24.6),lv:{droop:.7-.3*sm(t,23.3,24.2)}})});}
// ------------------------------------------------ 7. she goes back to the step and stands next to him: up from the ground, one foot, the other foot, then she looks at the bandaid on his arm
// at = how far she still has to go (pixels to the right, pixels down). a foot on the ground stays on its spot, the hips go over it
const GO=[156,56];
function arrive(t){const q=M1.m/mb.mu,g=(a,b,h,heel)=>{const u=cl((t-a)/(b-a)),e=u*u*(3-2*u),w=heel*sm(t,a-.24,a)*(1-sm(u,.1,.9));return[mix(GO[0],0,e),mix(GO[1],0,sm(u,0,.62))-h*Math.sin(Math.PI*u)-w,14*w/30-9*Math.sin(Math.PI*u)];},F=g(23.98,24.44,24,0),N=g(24.42,24.90,26,30),h=1-sm(t,23.86,24.98),up=sm(t,24.28,24.80),dip=4*Math.sin(Math.PI*cl((t-24.36)/.3))+5*Math.sin(Math.PI*cl((t-24.84)/.34));
 return{x:-GO[0]*h/q,y:(GO[1]*(1-up)+dip)/q,foot:{F:[-F[0]/q,F[1]/q,F[2]],N:[-N[0]/q,N[1]/q,N[2]]},chest:2.6*sm(h,0,.35),sw:Math.sin(Math.PI*cl((t-23.9)/1.05))};}
function s7(c,t){yard(c,t,[742,598,1.98],{who:md,msh:null,on:x=>cupOn(x,...MUG2),mp:X.p('moala',t,{pose:'desk',eyes:[[0,'jay']],face:{smile:.15}}),
 jay:{eyes:[[0,'moala'],[24.16,'mate'],[25.35,[.5,1]],[26.1,'mate']],head:-9+10*sm(t,25.3,25.65)*(1-sm(t,26.05,26.4)),face:{smile:.2,brow:.15*(1-sm(t,25.2,25.5))}},
 mateB:x=>{const w=arrive(t);TWIST=0;HOLD='F';put(x,mb,X.p('mate',t,{pose:'hang',x:w.x+sw(t,2)*sm(t,24.9,25.4),y:w.y,foot:w.foot,chest:w.chest-1.2*sm(t,25.0,25.4),arm:{N:{u:-7*w.sw,f:-5*w.sw},F:{u:8*w.sw,f:-6*w.sw}},eyes:[[0,[.95,.45]],[25.05,[.72,.9]],[26.15,[.9,.5]]],head:-1+3.5*sm(t,25.1,25.45),lv:{t,droop:.45-.3*sm(t,25.0,25.7)}}),{...M1,dir:-1});HOLD='N';}});}
// ------------------------------------------------ 8. the notebook. she adds a question mark. the box is still empty
const PENCIL='#3a3a40',Q=[F4.curve([[0,.20],[.16,.02],[.50,-.02],[.74,.16],[.66,.42],[.40,.56],[.36,.76]],9),F4.curve([[.35,.965],[.385,.985],[.36,1.0],[.345,.975]],3)];
const QX=1172,QY=472,QS=104,qm=Q.map(q=>q.map(([a,b])=>[QX+a*QS*.92,QY-QS+b*QS]));
const PCOM=T(0,[[26.90,.62,1,.95],[28.55,.5,0]]);
function s8(c,t){c.setTransform(1,0,0,1,0,0);c.fillStyle='#c98050';c.fillRect(0,0,1920,1080);c.strokeStyle='#3a1a14';c.lineWidth=7;c.beginPath();c.moveTo(0,930);c.lineTo(1920,880);c.stroke();S3.poly(c,[[0,934],[1920,884],[1920,1080],[0,1080]],'#6b4440');
 c.save();c.translate(960,560);c.rotate(-.022);c.lineJoin=c.lineCap='round';const P=(f,w,fn,st='#1a1512')=>{c.beginPath();fn();if(f){c.fillStyle=f;c.fill();}if(w){c.strokeStyle=st;c.lineWidth=w;c.stroke();}};
 P('rgba(60,14,20,.34)',0,()=>c.roundRect(-806,-470,1660,1200,20));P('#6b4530',9,()=>c.roundRect(-840,-500,1680,1200,20));P('#f7f1e0',7,()=>c.roundRect(-742,-462,1548,1160,10));for(let i=0;i<12;i++)P(null,3,()=>{c.moveTo(-650,-330+i*84);c.lineTo(770,-330+i*84);},'#cfdcc6');P(null,3,()=>{c.moveTo(-650,-462);c.lineTo(-650,690);},'#e5a79c');
 for(let i=0;i<12;i++){const y=-420+i*94;P('#3a2f2a',0,()=>c.arc(-706,y,11,0,7));P(null,13,()=>{c.moveTo(-706,y);c.quadraticCurveTo(-770,y-34,-846,y+4);});P(null,6,()=>{c.moveTo(-706,y);c.quadraticCurveTo(-770,y-34,-846,y+4);},'#b9bfc4');}
 const w=(s,x,y,z,col='#33475e',b=.03)=>{c.font=z+'px MATEHAND';c.textBaseline='alphabetic';c.fillStyle=c.strokeStyle=col;c.lineWidth=z*b;c.fillText(s,x,y);c.strokeText(s,x,y);};
 w('WHAT IF YOU ARE NOT PEOPLE?',-600,-254,114);w('THEN YOU\u2019RE FINE',-600,-86,114);w('RECOMMENDATION:',-600,118,92);
 P('#fffdf4',8,()=>{c.moveTo(-600,160);c.lineTo(700,152);c.lineTo(706,440);c.lineTo(-596,446);c.closePath();},'#33475e');c.restore();
 // and now the question mark, in pencil
 const u=cl((t-27.62)/.62),r=F4.partial(qm,u);if(u>0)r.out.forEach(q=>{if(q.length>1)F4.L(c,q,15,PENCIL);});
 const k=PCOM(t),tip=u>0?[r.tip[0],r.tip[1]-22*r.up]:qm[0][0],tx=mix(tip[0]+420,tip[0],k)+(u>0&&u<1?0:3*sin(t*2.3)),ty=mix(tip[1]+900,tip[1],k)+(u>0&&u<1?0:3*sin(t*1.7)),z=1.22;
 lit(c,Y.light,x=>{x.setTransform(1,0,0,1,0,0);ms.set(x,([a,b])=>[tx-(a-828)*z,ty+(b-888)*z],z);const W=(a,b)=>[a,b];ms.part('pen',W);const d=[-.885,.465],n=[-d[1],d[0]],P0=[612,884],tube=(w0,w1,col)=>ms.poly([[P0[0]+n[0]*w0,P0[1]+n[1]*w0],[P0[0]+d[0]*1700+n[0]*(w0-6),P0[1]+d[1]*1700+n[1]*(w0-6)],[P0[0]+d[0]*1700+n[0]*(w1+6),P0[1]+d[1]*1700+n[1]*(w1+6)],[P0[0]+n[0]*w1,P0[1]+n[1]*w1]],W,col);
  tube(-27,25,'#1a1512');tube(-19,17,'#f0954f');tube(6,17,'#bd6130');ms.within([[596,660],[900,660],[900,1100],[596,1100]],W,()=>ms.part('pointN',W));});c.setTransform(1,0,0,1,0,0);}
// ------------------------------------------------ 9. one of Craig's eyes is open
const EYE=T(1,[[30.02,.30,0,.95],[30.96,.13,1]]);
function s9(c,t){yard(c,t,[330,738,3.05],{who:md,mp:X.p('moala',t,{pose:'desk'}),msh:M1,craig:{...doze(t),face:{lid:EYE(t),gaze:[mix(.1,.8,sm(t,30.34,30.46)),mix(.05,-.12,sm(t,30.34,30.46))],brow:.7*sm(t,30.0,30.25)*(1-sm(t,30.9,31.05))}},jay:{eyes:[[0,'mate']],head:-8},mateB:x=>put(x,ms,X.p('mate',t,{pose:'point',lines:6,eyes:[[0,[.6,.95]]],lv:{t}}),M1)});}
// ------------------------------------------------ 10, 11. two cards
const C1=31.22,C2=40.0,L1=[['Vaccination wiped out smallpox.',232,1,0],['It was declared gone in 1980.',334,1,0],['A farmer called Benjamin Jesty tried cowpox',520,0,.25],['22 years before Jenner, on his wife and two',622,0,.25],['of his sons, with a stocking needle.',724,0,.25]],L2=[['Jenner wrote, \u201cI selected a healthy boy,',232,0,0],['about eight years old.\u201d',334,0,0],['He never said whether he asked him.',470,0,.2],['All the asking is ours,',656,1,.4],['and so is James saying no.',758,1,.4]];
const cards=(c,t)=>{const a=t<C2?C1:C2,b=t<C2?C2:END+.2;card(c,t,b,(t<C2?L1:L2).map(([s,y,bold,d])=>[a-.12+d,y+46,78,s,bold,b+.28]));};
const SH=[s1,s2,s3,s4,s5,s6,s7,s8,s9,cards,cards];
const I=I1+I2,N1=A1+K1,N2=A2+I1+K2;
function frame1(c,u){const e=1e-6;if(u<N1-e)return u<A1-e?SH[shot(u)](c,u):s3(c,u);if(u<N2-e){const t=u-I1;return t>=A2-e?s6(c,t):t<CUT[4]-e?s4(c,t):SH[shot(t)](c,t);}const t=u-I;return t<CUT[7]-e?s7(c,t):SH[shot(t)](c,t);}
function frame(c,u){if(u<A0-1e-6)return frame1(c,u);if(u<A0+I0-1e-6)return s2(c,u);return frame1(c,u-I0);}
module.exports={frame,END:END+I+I0,wav:V.wav,CUT:CUT.map(q=>(q===A1?N1:q===A2?N2:q>A2?q+I:q>A1?q+I1:q)+(q>=A0?I0:0))};if(require.main===module)S.run(module.exports);
