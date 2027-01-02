// Second small batch of Episode 4 (2 Jan): the deal. James takes the cowpox if Jayden has his needle, spits in his hand, holds it out; Jayden does the same; they shake. 5 shots, 13.7 s. one clock: p2time.json (p2sound.py reads it too)
const E=require('./ep3'),{cam,cl,mix,sm,sin,cos,put}=E,S=require('./stage'),H=require('./places/v12hut'),{crowd}=require('./light12'),{pace}=require('./pace');
const P=n=>require('./people/'+n),js=P('jamesstool').jamesStool(),jd=P('jamesdeal').jamesDeal(),jr=P('jayrest').jayRest(),jb=P('jaybackv').jayBackV(),jp=P('jayspit').jaySpit(),sp=P('shakepair').shakePair(),sc=P('shakeclose').shakeClose(),ms=P('matestand').mateStand(),dz=P('desjumper').desJumper();
const W=H.wide(),D=H.door(),TM=require('./p2time.json'),END=TM.END,CUT=TM.cuts,{spit1:S1,out:OUT,spit2:S2,clasp:CL,pumps:PU,write:WT}=TM,LT=TM.lines,[tCow,tFer,tCln,tNo]=Object.values(LT);
const X=E.cast('P2',{james:js,jay:jr,mate:ms,des:dz},{lipk:1.45,seed:6,cuts:[...CUT,tNo+.3,S1],gz:{james:{jay:[.9,-.55],mate:[.95,-.35],rest:[.9,-.3]},jay:{james:[.85,.62],mate:[.9,-.1],rest:[.8,.4]},mate:{jay:[.9,.05],james:[-.3,.8],rest:[.9,.1]},des:{jay:[.9,.55],james:[.8,.9],rest:[.9,.5]}}});
const shot=t=>{let i=0;while(i+1<CUT.length&&t>=CUT[i+1]-1e-6)i++;return i;},hump=(t,a,b,c,d)=>sm(t,a,b)*(1-sm(t,c,d)),shift=(t,A)=>{let x=0;for(const [a,v]of A)x=mix(x,v,sm(t,a,a+.6));return x;};
const sw=(t,i)=>3.0*sin(t*(.55+.05*i)+i*1.9),body=(t,i)=>({y:5+5*sin(t*1.1+i*2.3),chest:1.1*sin(t*.83+i*1.7)+.5*sin(t*2.1+i)}),mW=y=>320+(y-838)*.377,mD=y=>275+(y-765)*.965;
// ---- the form in his hand, as in batch 1 (sP1.js), for any arm: between the fingers (in front of it) and the thumb (behind it)
let SHEET=0,LAG=0;const hold=(P,part,cx,cy,k,th,m)=>{const f0=P.part;P.part=function(n,W){if(!SHEET||n!==part)return f0.call(this,n,W);const a=(4+3*sin(SHEET*1.7)+(m?-1:1)*LAG)*Math.PI/180,s=m?-1:1,I=(x,y)=>[x,y],Q=(u,v)=>{const x=(u-116)*k*s,y=(v+4*sin(u*.02+SHEET*2.1))*k;return W(cx+x*Math.cos(a)-y*Math.sin(a),cy+x*Math.sin(a)+y*Math.cos(a));};
 const sheet=()=>{const q=[Q(0,8),Q(118,-4),Q(240,6),Q(250,160),Q(240,318),Q(120,326),Q(6,316),Q(-6,160)];this.poly(q,I,'#f3ebdc');this.poly([Q(82,0),Q(160,0),Q(164,108),Q(84,110)],I,'#e6dac6');this.poly([Q(164,110),Q(246,106),Q(243,214),Q(168,216)],I,'#e9decb');for(const L of[[Q(82,2),Q(84,322)],[Q(162,2),Q(166,322)],[Q(-2,110),Q(248,106)],[Q(-4,216),Q(246,214)]])this.line(L,I,5*k,'#c9b99f');
  this.line([Q(22,34),Q(150,30)],I,11*k,'#6f6a66');for(const [v,x0,x1]of[[66,22,214],[84,22,190],[136,22,222],[154,22,176],[172,22,204]])this.line([Q(x0,v),Q(x1,v-3)],I,4.5*k,'#a49a8c');this.line([Q(28,268),Q(216,262)],I,5*k,'#57524e');this.line([Q(52,258),Q(66,240),Q(74,260),Q(90,244),Q(104,258),Q(122,246),Q(150,254)],I,5*k,'#2f4a86');this.line(q.concat([q[0]]),I,8*k,'#1a1512');};
 sheet();const r=f0.call(this,n,W),c=this.c;c.save();c.beginPath();th.forEach(([x,y],i)=>{const v=this.T(W(x,y));i?c.lineTo(...v):c.moveTo(...v);});c.closePath();c.clip();sheet();c.restore();this.line(th.slice(0,4),(x,y)=>W(x,y),7*k,'#1a1512');return r;};};
hold(jr,'armN',322,1172,1,[[361,1206],[366,1192],[384,1180],[424,1172],[430,1270],[372,1272],[364,1240]],true);
hold(jp,'armL',706,988,.84,[[650,996],[664,990],[680,987],[695,986],[694,1034],[650,1034]],false);
hold(sp,'barmL',1054,728,.634,[[1008,736],[1020,732],[1030,729],[1040,728],[1038,762],[1008,762]],false);
// ---- the stool with nobody on it, and what is left of the biscuit
const ST=Object.create(js);ST.draw=function(c,p,T,s){js.set(c,T,s);const I=(x,y)=>[x,y],el=(cx,cy,rx,ry,a=0,b=6.2832,n=40)=>[...Array(n+1)].map((_,i)=>{const q=a+(b-a)*i/n;return[cx+rx*Math.cos(q),cy+ry*Math.sin(q)];});js.part('stool',I);
 const top=el(446,1006,262,42),band=el(446,1006,262,42,0,Math.PI).concat(el(446,1064,258,44,0,Math.PI).reverse());js.poly(band,I,'#ab5f20');js.poly(el(446,1006,262,42,1.9,Math.PI).concat(el(446,1064,258,44,1.9,Math.PI).reverse()),I,'#cb7a2c');js.line(band.concat([band[0]]),I,8,'#1a1512');js.poly(top,I,'#cb7a2c');js.line(top,I,6,'#1a1512');js.line(el(446,1006,262,42,Math.PI,6.2832),I,8,'#1a1512');
 const b=[[300,992],[318,980],[346,977],[372,983],[380,992],[366,996],[372,1004],[354,1006],[350,1014],[322,1012],[304,1003]],b2=b.map(([x,y])=>[x,y+9]);js.poly(b2,I,'#c27926');js.line(b2.concat([b2[0]]),I,6,'#1a1512');js.poly(b,I,'#e5a23b');js.line(b.concat([b[0]]),I,5,'#1a1512');return js;};
function place(c,t,A,CM,L){cam(c,...CM);A.back(c,t);crowd(c,A.light,L,x=>cam(x,...CM));cam(c,...CM);A.front(c,t,CM[3]||0);}
const LG=[[.1,1,5],[1.0,0,8],[2.0,1,6],[2.9,0,14],[3.0,1,12]],legs=t=>{const r=[0,0];for(const [a,k,v]of LG){const u=t-a;if(u>0&&u<3)r[k]+=v*sin(u*6.1+(k?0:.4))*Math.exp(-u*1.55)*sm(u,0,.12);}return{N:r[0]+1.2*sin(t*.7),F:-r[1]+1.1*sin(t*.9+1)};};
const {write}=P('matestand'),WR=t=>{const f=q=>write(cl(q-WT,0,1.0),3.3,2.2),o=f(t),k={x:0,y:0,a:0};for(let i=-3;i<=3;i++)for(const n in k)k[n]+=f(t+i*.035).ik.N[n]/7;o.ik={N:k};return o;};
const JA={x:716,y:948},JS={x:838,y:988},JY={x:1118,y:968},MA={x:500,y:842},DE={x:258,y:940};
const stool=()=>[JA.x,JA.y,.5*mW(JA.y),x=>put(x,ST,{},{...JA,m:mW(JA.y),dir:1,mu:1280})];
const mate=(t,o,at,m,dir=1)=>[at.x,at.y,1.6*m,x=>put(x,ms,X.p('mate',t,{pose:'point',...WR(t),...o}),{...at,m,dir})];
const des=(t,o,at,m,dir=-1)=>{const b=body(t,4);return[at.x,at.y,1.75*m,x=>put(x,dz,X.p('des',t,{pose:'jumper',energy:1.5,y:b.y,chest:b.chest,hold:{x:2*sin(t*.8),y:-3+5*sin(t*.55+1),a:1.5*sin(t*.7)},...o,x:sw(t,4)+1.6*(o.x||0)}),{...at,m,dir})];};
// James on his feet. small for eight: 1.2 m
const jstand=(t,o)=>{const m=mW(JS.y);return[JS.x,JS.y,1.2*m,x=>put(x,jd,X.p('james',t,{energy:1.3,...o}),{...JS,m,dir:1,mu:1345})];};
// Jayden takes a step back from the spit, and comes back for it
const PJ=pace(JY.x,[['N',S1+.12,S1+.46,JY.x+46],['F',S1+.46,S1+.78,JY.x+46],['F',6.72,7.02,JY.x],['N',7.02,7.32,JY.x]]);
const jay=(t,o)=>{const m=mW(JY.y),q=PJ(t,m,1175,-1,570,1),b=body(t,1),A=o.arm||{},aN=A.N||{},aF=A.F||{},g=q.go;return[q.x,JY.y,1.59*m,x=>{SHEET=t+.01;LAG=(o.lag||0)+5*g;put(x,jr,X.p('jay',t,{pose:'rest',energy:1.9,...o,arm:{N:{...aN,f:(aN.f||0)-5*g},F:{...aF,f:(aF.f||0)-6*g}},foot:q.foot,y:b.y+q.y,chest:b.chest+(o.chest||0),x:sw(t,1)+1.5*(o.x||0)}),{x:q.x,y:JY.y,m,dir:-1});SHEET=LAG=0;}];};
// A. from behind Jayden: James makes his offer
const AJ={x:780,y:915},AY={x:1384,y:1088},AM={x:1012,y:846},AD={x:522,y:858};
function sA(c,t){const nd=hump(t,1.9,2.25,2.6,3.0);place(c,t,D,[960,566,1.06,0],[
 des(t,{eyes:[[0,'jay'],[tCow+.2,[.6,.7]],[tCow+2.2,'jay']],x:shift(t,[[1.2,10]]),face:{brow:.2+.3*sm(t,2.2,2.5),smile:.25}},AD,mD(AD.y)),
 mate(t,{eyes:[[0,'jay'],[tCow+.25,[-.7,.55]],[tCow+2.25,'jay']],chest:-3*hump(t,.6,1.1,2.4,2.9),head:-3*hump(t,.6,.9,2.3,2.7)+2*sm(t,2.7,3),lv:{up:.25*hump(t,2.7,2.9,3.3,3.6)}},AM,mD(AM.y)),
 [AJ.x,AJ.y,1.15*mD(AJ.y),x=>put(x,js,X.p('james',t,{pose:'lap',look:'up',bit:true,energy:1.9,leg:legs(t),eyes:[[0,[.5,.9]],[.16,'jay'],[tCow+1.5,[.95,.2]],[tCow+1.95,'jay']],chest:-2+4*sm(t,.1,.5)+2.5*hump(t,1.7,2.1,2.6,3)+5*sm(t,3.1,3.5),head:3*(1-sm(t,.1,.4))-2*hump(t,.5,.8,1.4,1.8)+3*hump(t,2.35,2.6,2.8,3.05),face:{brow:.15+.25*sm(t,1.6,2),smile:.05}}),{...AJ,m:mD(AJ.y),dir:1})],
 [AY.x,AY.y,1.59*mD(AY.y),x=>{const b=body(t,1);put(x,jb,X.p('jay',t,{pose:'rest',eyes:[[0,[0,0]]],energy:1,y:4+.7*b.y,x:.8*sw(t,1)+6*hump(t,2.5,2.9,9,10),chest:b.chest-2*nd,head:-2*hump(t,.4,.8,2.2,2.5)-4*hump(t,2.65,2.95,9,10),arm:{F:{u:3*hump(t,2.55,2.8,3.0,3.5),f:5*hump(t,2.55,2.8,3.0,3.5)},N:{f:-4*sm(t,2.6,3)}},sheet:{t:t+.01,lag:5*hump(t,2.6,2.85,3,3.6)*sin(t*9)},face:{worry:.5+.3*sm(t,2.6,2.9),brow:.35*sm(t,2.6,2.8),smile:-.1}}),{...AY,m:mD(AY.y),dir:1});}]]);}
// B. he is off his stool: spits in his hand and holds it out. Jayden, a step further back: feral
function sB(c,t){const pop=t>S1+.2,u=sm(t,OUT,OUT+.34),rec=hump(t,S1-.02,S1+.1,S1+.16,S1+.4);place(c,t,W,[1052,676,1.5,0],[
 mate(t,{eyes:[[0,'james'],[OUT+.25,[.75,.35]],[tFer+.5,'jay'],[6.8,[.75,.35]]],chest:-4*hump(t,S1,S1+.2,4.5,4.9)+6*hump(t,4.7,5.3,7.6,8),head:3*hump(t,4.7,5.3,7.6,8),lv:{up:.7*hump(t,S1,S1+.14,4.4,5)}},MA,mW(MA.y)),
 stool(),
 jstand(t,{pose:'spit',to:'hand',u:u*.9999,look:pop?'front':'spit',drops:cl((t-S1)/.34),eyes:[[0,[.35,1]],[OUT-.06,'jay']],chest:-3*hump(t,3.5,3.78,S1-.02,S1+.06)+5*rec+2.5*sm(t,OUT+.05,OUT+.3)-3*hump(t,OUT,OUT+.12,OUT+.2,OUT+.4)+1.5*hump(t,6.9,7.1,7.25,7.45),head:-4*hump(t,3.5,3.78,S1-.02,S1+.05)+8*rec-3*sm(t,OUT+.1,OUT+.4),arm:{N:{u:-5*hump(t,OUT+.2,OUT+.36,OUT+.4,OUT+.62)+1.1*sin(t*1.7)*u-4*hump(t,6.85,7.0,7.08,7.28)}},x:5*sm(t,OUT,OUT+.4),face:{brow:.25+.25*sm(t,OUT,OUT+.3),smile:-.05}}),
 jay(t,{to:'open',u:.34*hump(t,S1+.1,S1+.4,6.6,7.1),eyes:[[0,'james'],[OUT+.16,[.62,.9]],[5.95,[.92,-.1]],[6.75,[.62,.9]]],lag:-7*hump(t,S1+.1,S1+.3,4.6,5.2)*sin(t*10),arm:{N:{u:7*hump(t,S1+.08,S1+.3,4.7,5.3),f:-9*hump(t,S1+.08,S1+.3,4.7,5.3)}},chest:-5*hump(t,S1+.02,S1+.2,5.8,6.4)+3*sm(t,6.7,7.3),head:-5*hump(t,S1+.02,S1+.16,4.5,4.8)+4*hump(t,4.55,4.85,5.8,6)-4*hump(t,5.9,6.1,6.6,6.8)+4*sm(t,6.8,7.1),x:shift(t,[[S1,-10],[6.6,8]]),face:{worry:.5+.45*sm(t,S1,S1+.15)-.2*sm(t,6.9,7.3),brow:.45*hump(t,S1,S1+.1,4.7,5.1)+.15,smile:-.15}})]);}
// C. his turn
function sC(c,t){const rec=hump(t,S2-.03,S2+.09,S2+.15,S2+.42),b=body(t,1),m=mW(JY.y);place(c,t,W,[1012,566,2.34,0],[stool(),
 jstand(t,{pose:'hand',eyes:[[0,'jay']],chest:2.5,head:-3+4*hump(t,S2+.4,S2+.55,S2+.62,S2+.8),arm:{N:{u:1.1*sin(t*1.7)}},x:5,face:{brow:.5+.3*sm(t,S2,S2+.2),smile:-.05+.4*sm(t,S2+.1,S2+.4)}}),
 [JY.x,JY.y,1.59*m,x=>{SHEET=t+.01;put(x,jp,X.p('jay',t,{pose:'spit',drops:cl((t-S2)/.34),eyes:[[0,[-.5,1]],[7.7,[-1,.35]],[8.08,[-.5,1]],[S2+.36,[-1,.35]]],y:b.y,x:sw(t,1)*.6,chest:b.chest+2.5*hump(t,7.9,8.18,S2-.03,S2+.05)-4*rec,head:3*hump(t,7.85,8.18,S2-.03,S2+.05)-6*rec,arm:{F:{u:1.2*rec,f:0}},face:{worry:.3,brow:-.1+.3*sm(t,S2+.3,S2+.45)}}),{x:JY.x+6,y:JY.y+4,m,dir:1});SHEET=0;}]]);}
// where the joined hands are: down at every moment of the list (the squelch), up in between. gets smaller
const G0=[CL-.28,CL+.06,...PU,PU[PU.length-1]+.9],grip=t=>{let i=0;while(i+2<G0.length&&t>=G0[i+1])i++;const u=cl((t-G0[i])/(G0[i+1]-G0[i])),e=u<.55?.5*Math.pow(u/.55,1.15):.5+.5*Math.pow((u-.55)/.45,.85);return Math.cos(2*Math.PI*e);};
const amp=t=>.45+.55*hump(t,CL,CL+.5,10.8,11.8)-.15*sm(t,13,14);
function sD(c,t){const CM=[1046,470,3.1,0],g=grip(t)*amp(t),k=t-CL,hit=Math.exp(-k*9)*cos(k*34);cam(c,...CM);W.back(c,t);c.setTransform(1,0,0,1,0,0);c.fillStyle='rgba(38,22,26,.34)';c.fillRect(0,0,1920,1080);crowd(c,{...W.light,hi:'rgb(255,226,194)',lo:'rgb(226,196,182)'},[[960,1500,3000,x=>put(x,sc,{y:70*g,x:16*hit+5*sin(t*1.3),wet:cl(k/.22),fall:sm(t,10.55,11.25),a:1.2*g,b:-1.2*g},{x:985,y:560+10*hit,m:5300,dir:1}),{noshadow:true}]],x=>{});c.setTransform(1,0,0,1,0,0);}
// E. a good long shake
function sE(c,t){const g=grip(t)*amp(t),m=mW(JS.y-6);place(c,t,W,[806,616,1.34,0],[
 des(t,{eyes:[[0,[.85,.6]],[tNo-.3,[.75,-.1]],[tNo+.95,[.85,.6]]],x:shift(t,[[11.6,6]]),chest:b4(t),head:2*hump(t,tNo+.05,tNo+.2,tNo+.3,tNo+.45)-2*hump(t,tNo+.28,tNo+.42,tNo+.5,tNo+.7)-3*hump(t,13.4,13.8,20,21),face:{brow:.3,smile:.12+.6*sm(t,12.95,13.5)}},DE,mW(DE.y)),
 mate(t,{eyes:[[0,[.7,.45]],[tNo+.22,[-.95,-.05]],[WT-.15,[.55,.9]],[WT+1.02,[.7,.3]]],chest:9*(1-sm(t,tNo+.1,tNo+.6))+3*hump(t,WT-.4,WT,WT+.95,WT+1.3),head:5*(1-sm(t,tNo+.1,tNo+.5))+6*hump(t,WT-.3,WT,WT+.95,WT+1.2),lv:{up:.25*hump(t,tNo+.3,tNo+.45,12.8,13.2)}},MA,mW(MA.y)),
 stool(),
 [980,JS.y-6,1.59*m,x=>{SHEET=t+.01;const L=(n,o)=>X.p(n,t,o);put(x,sp,{james:L('james',{eyes:[[0,'jay']],chest:.8*g,head:-1+4*hump(t,13.75,13.95,14.05,14.3),face:{brow:.3,smile:-.05+.45*sm(t,13.3,13.9)}}),jay:L('jay',{eyes:[[0,[-.7,.95]],[12.9,[-.95,.5]],[14.1,[-.7,.95]]],chest:-.9*g,head:-1.5*g*.6-3*hump(t,13.0,13.3,14,14.4),face:{worry:.25-.2*sm(t,12.9,13.4),brow:.1,smile:.1+.75*sm(t,12.9,13.6)}}),grip:{y:22*g-3,turn:1.6*g}},{x:980,y:JS.y-6,m,dir:1});SHEET=0;}]]);}
const b4=t=>body(t,4).chest,SH=[sA,sB,sC,sD,sE];
function frame(c,t){SH[shot(t)](c,t);}
module.exports={frame,END,wav:'/tmp/j5/sys/p2.wav',CUT};if(require.main===module)S.run(module.exports);
