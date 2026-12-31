// Episode 3, scene 7: The lodger. Night. Four people behind the water tank, Mary in the lit window. The part inside the body (9.27 to 24.79) is inside.js
const Y=require('./m7yard'),{cam,cl,mix,sm,sin,cos,T,lit,put,four,cast,N,WI,nz}=Y,S=require('./stage'),IN=require('./inside');
const mary=require('./m7crew').mary(),{moala:moalaP_}=require('./people/moala'),{des:desP_}=require('./people/desstand'),{lend}=require('./m7crew');
const END=52.76,GZ={des:{moala:[-.95,.05],jay:[-1,.05],win:[.95,-.15],rest:[.95,-.12]},moala:{des:[.9,.05],jay:[.85,.12],win:[.95,-.25],rest:[.95,-.2]},jay:{moala:[.85,-.05],des:[.9,-.05],mate:[-.95,0],win:[.9,-.15],rest:[.9,-.12]},mate:{moala:[.9,-.1],des:[.9,-.05],jay:[.75,.05],win:[.9,-.2],rest:[.9,-.15]}};
const X=cast('M7',{moala:Y.mo,des:Y.des,jay:Y.jay,mate:Y.mate,mary},{gz:GZ}),V=X.V,mv=(...L)=>T(0,L),pl=(t,a,b,o=.3)=>sm(t,a,a+o)*(1-sm(t,b,b+o));
const CUT=[0,5.02,9.27,24.79,31.72,39.34,41.2,48.32],shot=t=>{let i=0;while(i+1<CUT.length&&t>=CUT[i+1]-1e-6)i++;return i;};
const D=(t,x={})=>X.p('des',t,{pose:'crouch',...x}),M=(t,x={})=>X.p('moala',t,{pose:(t>5&&t<9.3)||(t>24.7&&t<31.74)?'open':'rest',...x,arm:{F:{u:3,f:36},...(x.arm||{})}}),J=(t,x={})=>X.p('jay',t,{pose:'crouch',sway:.3*sin(t*.8),...x}),A=(t,x={})=>X.p('mate',t,{pose:'crouch',t,...x});
// ---------------------------------------------------------------- they watch the window
const JA=mv([2.2,.4,-3],[4.7,.4,0]);
function sA(c,t){four(c,t,{des:D(t,{eyes:[[0,'win'],[2.9,'jay'],[4.5,'win']],head:1.5*sin(t*.9)}),mo:M(t,{eyes:[[0,'win'],[2.55,[-.9,.1]]],head:-2*sm(t,2.6,3),face:{worry:.5}}),jay:J(t,{eyes:[[0,'win'],[2.2,'moala'],[3.55,'win'],[4.4,'moala']],head:JA(t),face:{worry:.2}}),mate:A(t,{eyes:[[0,'win'],[2.7,'jay'],[4.2,'win']],lv:{bloom:.25*sm(t,.6,1.4)}})},{wide:true,inside:Y.small(t)});}
// she explains it to him. she has turned round on the cut
const AF=mv([5.3,.6,-10],[6.7,.5,14],[7.35,.5,-8],[9.0,.4,10]);
const turned={dir:1,x:838};
function sB(c,t){four(c,t,{des:D(t,{eyes:[[0,'win'],[5.6,[-.9,.1]]],head:-2*sm(t,5.6,6.0),face:{worry:.5}}),
  mo:M(t,{eyes:[[0,'jay'],[6.35,[.6,-.1]],[6.95,'jay'],[8.2,[.75,.5]],[8.75,'jay']],arm:{F:{u:3-.35*AF(t)*-1,f:18+AF(t)}},head:1.5*sm(t,7.2,7.5)-1,face:{worry:.45,brow:.15}}),
  jay:J(t,{eyes:[[0,'moala'],[6.6,'win'],[7.5,'moala']],head:mv([6.5,.4,-3],[7.45,.4,1.5])(t),face:{worry:.35*sm(t,6.2,6.8),brow:.2*sm(t,6.1,6.4)}}),
  mate:A(t,{eyes:[[0,'moala'],[6.8,'win'],[7.8,'moala']],lv:{droop:.25*sm(t,6.3,7.2)}})},{cam:[1020,722,1.5],at:{mo:turned}});}
// ---------------------------------------------------------------- so there was poo in it
const JB=mv([24.95,.3,-2],[26.9,.4,1],[28.7,.7,5],[29.45,.3,-2],[31.2,.4,3]);
function sC(c,t){four(c,t,{des:D(t,{eyes:[[0,[-.95,.1]],[27.5,[-.9,.05]],[28.8,[-1,.12]]],face:{worry:.6}}),
  mo:M(t,{eyes:[[0,'jay'],[26.6,[.2,.35]],[27.15,'jay'],[30.9,[.5,.4]],[31.3,'jay']],arm:{F:{u:3-6*pl(t,27.1,28.9),f:36-34*pl(t,27.1,28.9)}},head:mv([27.05,.3,3],[28.9,.5,0])(t),face:{worry:.7,smile:-.15,brow:.25*pl(t,27.0,28.9)}}),
  jay:J(t,{eyes:[[0,'moala'],[27.0,'moala'],[28.95,[.1,.55]],[29.5,'moala'],[31.1,[.3,-.6]]],head:JB(t),face:{worry:.1+.7*sm(t,28.6,29.3),brow:.3*sm(t,28.4,28.7),smile:-.25*sm(t,28.6,29.3)}}),
  mate:A(t,{eyes:[[0,'jay'],[27.4,'moala'],[29.6,'jay']],lv:{droop:.25+.35*sm(t,28.8,29.8)},face:{lidN:.12,lidF:.12}})},{cam:[943,757,1.93],at:{mo:turned}});}
// ---------------------------------------------------------------- cooking kills it. they think about that
const REL=t=>sm(t,35.95,36.5);
function sD(c,t){const r=REL(t),oh=sm(t,37.0,37.3);four(c,t,{
  des:D(t,{eyes:[[0,'win'],[32.0,'moala'],[34.75,'moala'],[36.15,'win'],[36.95,[.35,-.55]],[37.45,'moala'],[39.0,'win']],head:mv([32.0,.35,-3],[34.6,.4,0],[36.0,.5,3],[36.95,.4,-4],[37.5,.4,-1])(t),breath:-1.1*r*(1-oh),face:{worry:.7-.4*r+.4*oh,brow:.45*oh,smile:.1*r*(1-oh)-.1}}),
  mo:M(t,{eyes:[[0,'des'],[34.6,'des'],[36.1,'win'],[37.75,'des'],[38.75,[.4,.6]],[39.05,'win']],head:mv([34.85,.3,2.5],[35.9,.4,0],[38.6,.4,4])(t),breath:-1.0*r*(1-sm(t,38.2,38.6)),face:{worry:.5+.4*sm(t,38.4,38.8),smile:.15*r*(1-sm(t,37.9,38.3))-.1}}),
  jay:J(t,{eyes:[[0,'des'],[34.95,'moala'],[36.2,[.3,-.5]],[37.7,'des'],[38.9,[.1,.6]]],head:mv([36.1,.5,-4],[37.6,.3,0],[38.8,.5,5])(t),breath:-1.2*r*(1-sm(t,38.6,39)),face:{worry:.5-.3*r+.5*sm(t,38.6,39),smile:-.2+.35*r*(1-sm(t,38.2,38.6))-.2*sm(t,38.6,39)}}),
  mate:A(t,{eyes:[[0,'des'],[35.0,'moala'],[36.4,[.2,-.7]],[37.8,'des']],lv:{droop:.45-.4*r+.65*sm(t,38.3,39.0),bloom:.35*r*(1-sm(t,38.0,38.5))}})},{cam:[1020,722,1.5]});}
// ---------------------------------------------------------------- at the window: tomorrow's pastry. she sees them, and waves
mary.tint=S.tinter([.985,.945,.88]);const WL=[[[960,120,'rgba(255,226,140,.16)'],[960,1000,'rgba(110,40,30,.12)']]];
function pastry(c,t,r){const ink='#1a1512',y=908;c.save();c.translate(36,0);c.lineJoin=c.lineCap='round';const P=(d,f,w=4.4)=>{c.beginPath();d();c.fillStyle=f;c.fill();c.strokeStyle=ink;c.lineWidth=w;c.stroke();};
 P(()=>{c.moveTo(958,960);c.bezierCurveTo(960,916,1060,898,1180,896);c.bezierCurveTo(1310,898,1420,914,1424,962);c.closePath();},'#fbe6b4');c.fillStyle='#e9c886';c.beginPath();c.moveTo(962,960);c.bezierCurveTo(1040,936,1320,934,1420,960);c.closePath();c.fill();
 for(const s of[-1,1])P(()=>c.roundRect(1180+s*150-46,y-13+r,92,26,13),'#a9622c');P(()=>c.roundRect(1062,y-34+r,236,68,16),'#d79a55');c.fillStyle='#efc07f';c.beginPath();c.roundRect(1076,y-25+r,208,12,6);c.fill();c.fillStyle='#b97a3b';c.beginPath();c.roundRect(1076,y+14+r,208,12,6);c.fill();c.restore();}
const WU=mv([39.80,.52,1,.95]);
function sE(c,t){cam(c,960,540,1);WI.back(c,t);const u=cl(WU(t)),roll=(1-sm(t,39.55,39.7))*7*sin((t-39.34)*8.5),w=sm(t,40.16,40.32)*13*sin((t-40.16)*13.5);
 lit(c,WL,x=>{x.setTransform(1,0,0,1,0,0);const p=X.p('mary',t,{pose:'hang',to:'wave',u,look:'front',eyes:[[0,[.25,.9]],[39.62,[-.55,.12]]],arm:{F:{f:w*u,u:.25*w*u},N:{y:roll}},chest:2.2-2.6*sm(t,39.6,39.9)+.12*roll,head:5*(1-sm(t,39.58,39.85))-3.5*u+.10*w,y:.5*roll*(1-u),face:{brow:.45*sm(t,39.6,39.75),smile:.25+.75*sm(t,39.65,39.95),lid:.22*(1-sm(t,39.58,39.7)),worry:-.1}});const a=put(x,mary,p,{x:1190,y:1338,m:588,mu:855});pastry(x,t,roll);mary.set(x,a.T,a.s);mary.part('armN',mary.held.N);if(u<.3){x.save();x.beginPath();x.rect(1330,800,200,300);x.clip();mary.part('armF',mary.held.F);x.restore();}});
 WI.front(c,t);}
// the same, far away in the lit window while they wave
const wv=(t,a,b,ph,v=11.5)=>({u:sm(t,a,a+.56)*(1-sm(t,b,b+.6)),w:sm(t,a+.42,a+.6)*(1-sm(t,b-.1,b+.1))*sin((t-a)*v+ph)});
const smallMary=t=>x=>{const k=.0535,q=wv(t,38,44.0,0,13);put(x,mary,X.p('mary',t,{pose:'hang',to:'wave',u:q.u,look:'front',eyes:[[0,[-.5,.1]],[44.4,[.2,.9]]],arm:{F:{f:14*q.w,u:3*q.w}},face:{smile:.9}}),{x:222,y:476,m:855*k,mu:855});};
// ---------------------------------------------------------------- they all wave back, one after the other
function sF(c,t){const d=wv(t,41.26,43.15,0),m=wv(t,41.60,43.35,1),j=wv(t,41.88,43.95,2,12.5),a=wv(t,42.16,45.5,0,10),gr=(a_,b_)=>pl(t,a_,b_,.3);
 const talk=V.on('moala',t);four(c,t,{
  des:D(t,{pose:'crouch',to:'wave',u:d.u,arm:{F:{f:11*d.w,u:2.5*d.w}},eyes:[[0,'win'],[42.0,'moala'],[42.55,'win'],[43.2,'moala'],[46.4,'win'],[47.3,'moala'],[48.0,'win']],head:-2*gr(41.2,43.0)+mv([43.2,.4,-3],[46.5,.4,1])(t),face:{smile:1.2*gr(41.25,43.2)-.1,brow:.35*gr(41.25,43.1),worry:.35*sm(t,43.2,43.6)}}),
  mo:M(t,{eyes:[[0,'win'],[42.35,'des'],[45.55,'win'],[46.9,'des'],[47.75,'win']],arm:{F:{u:3-57*m.u+2*m.w,f:36-28*m.u+13*m.w-22*talk*(1-m.u)*(.55+.45*sin(t*2.7))}},head:mv([43.4,.3,2.5],[44.0,.4,0],[45.7,.4,-2],[47.0,.4,1.5])(t),face:{smile:.55*gr(41.55,43.3)-.05,worry:.35,brow:.15*gr(41.5,43)}}),
  jay:J(t,{to:'wave',u:j.u,arm:{N:{f:7*j.w,u:3*j.w}},eyes:[[0,'win'],[43.6,'moala'],[44.75,'mate'],[45.6,'moala']],head:mv([41.9,.3,-2],[44.75,.3,-2],[45.6,.3,1])(t),face:{smile:.55*gr(41.85,43.6),worry:.25}}),
  mate:(Y.mate.leaf=-10*a.u+15*a.w,A(t,{eyes:[[0,'win'],[45.05,'jay'],[45.75,'moala']],lv:{bloom:.7*gr(42.1,45.3),droop:.2*sm(t,45.4,46)},head:-4*gr(42.1,45.2)+1.2*a.w}))},{cam:[868,660,1.285],inside:smallMary(t),at:{des:{x:626},mo:{x:996},jay:{x:1226},mate:{x:1456}}});Y.mate.leaf=0;}
// ---------------------------------------------------------------- let me
const mS=moalaP_(),dS=desP_();mS.tint=dS.tint=Y.TINT;
const UPM=mv([48.2,.5,1]),UPD=mv([48.86,.52,1,.93]),PALM=t=>pl(t,48.98,50.45,.45);
function sG(c,t){const um=.35+.65*cl(UPM(t)),ud=UPD(t),pu=PALM(t),q=x=>{const mz={x:968-12*sm(t,48.3,48.9)+9*sm(t,49.0,49.4),y:1006+300*(1-um),dir:-1,m:nz(1006)};
  put(x,mS,X.p('moala',t,{pose:'hang',eyes:[[0,[.95,.05]],[49.02,[.85,-.05]],[51.6,[.95,.1]],[52.1,[.85,-.02]]],chest:13*(1-sm(cl(UPM(t)),.30,1.0))+2.2*sm(t,48.55,48.8)*(1-sm(t,49.0,49.3))-1.6*sm(t,49.05,49.35)-2*pl(t,48.62,48.72,.14),head:-1.5-6*(1-sm(cl(UPM(t)),.35,1.0))+3.5*sm(t,51.9,52.2)*(1-sm(t,52.3,52.6)),face:{worry:.5+.25*sm(t,49.1,49.5),brow:.35*sm(t,49.0,49.2)*(1-sm(t,49.9,50.4)),smile:-.1+.15*sm(t,51.8,52.3)}}),mz);
  put(x,dS,X.p('des',t,{pose:'hang',to:'up',u:pu,look:'hat',eyes:[[0,[.9,-.1]],[50.35,[.35,.8]],[50.95,[.9,-.05]]],chest:27*(1-sm(cl(ud),.30,1))-1*cl(ud)-2*pl(t,49.28,49.36,.14),head:-14*(1-sm(cl(ud),.35,1))+3*sm(t,50.3,50.6)*(1-sm(t,50.9,51.2)),arm:{F:{f:3*sin(t*5)*pu}},face:{worry:.85,smile:-.1}}),{x:677,y:1032+226*(1-ud),m:nz(1032),dir:1,mu:833});};
 four(c,t,{jay:J(t,{eyes:[[0,[.7,-.75]],[49.1,[.95,-.6]]],head:-5}),mate:A(t,{eyes:[[0,[.7,-.7]],[49.2,[.95,-.6]]],head:-3})},{cam:[752,553,1.6],inside:Y.small(t,false),extra:q,at:{jay:{x:1218},mate:{x:1462}}});}
const SH=[sA,sB,(c,t)=>IN.frame(c,t),sC,sD,sE,sF,sG];
function frame(c,t){SH[shot(t)](c,t);}
module.exports={frame,END,wav:V.wav};if(require.main===module)S.run(module.exports);
