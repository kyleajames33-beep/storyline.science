// First small batch of Episode 4 (Kyle, 2 Jan: "small batches first"): the new hut, James asks Jayden if he is scared. 3 shots, 14.2 s (the pauses were two and a half times as long as in Episode 2: Kyle, 2 Jan, "the timing is off"). Recorded lines of 1 January (p1sound.py)
const E=require('./ep3'),{cam,cl,mix,sm,sin,cos,K:T,put}=E,S=require('./stage'),H=require('./places/v12hut'),{crowd}=require('./light12');
const P=n=>require('./people/'+n),js=P('jamesstool').jamesStool(),jr=P('jayrest').jayRest(),jp=P('jaypinch').jayPinch(),ms=P('matestand').mateStand(),dz=P('desjumper').desJumper?P('desjumper').desJumper():new (Object.values(P('desjumper')).find(v=>/^class/.test(String(v))))(),F=require('./form4');
const W=H.wide(),D=H.door(),TM=require('./p1time.json'),END=TM.END,CUT=TM.cuts,BITE=TM.bite,WT=TM.write;
const X=E.cast('P1',{james:js,jay:jr,mate:ms,des:dz},{lipk:1.45,seed:4,cuts:CUT,gz:{james:{jay:[.9,-.55],mate:[.95,-.35],rest:[.9,-.3]},jay:{james:[.85,.62],mate:[.9,-.1],rest:[.8,.4]},mate:{jay:[.9,.05],james:[-.3,.8],rest:[.9,.1]},des:{jay:[.9,.55],james:[.8,.9],rest:[.9,.5]}}});
const shot=t=>{let i=0;while(i+1<CUT.length&&t>=CUT[i+1]-1e-6)i++;return i;};
// the form hangs from his near hand in both drawings
// the form he holds: between the fingers (in front of it) and the thumb (behind it). q: where the paper sits, turned how far; th: where it lies over the thumb; m: this drawing is shown mirrored, so the writing is mirrored back
let SHEET=0,LAG=0;const hold=(P,cx,cy,k,th,m)=>{const f0=P.part;P.part=function(n,W){if(!SHEET||n!=='armN')return f0.call(this,n,W);const a=(4+3*sin(SHEET*1.7)+(m?-1:1)*LAG)*Math.PI/180,s=m?-1:1,I=(x,y)=>[x,y],Q=(u,v)=>{const x=(u-116)*k*s,y=(v+4*sin(u*.02+SHEET*2.1))*k;return W(cx+x*Math.cos(a)-y*Math.sin(a),cy+x*Math.sin(a)+y*Math.cos(a));};
 const sheet=()=>{const q=[Q(0,8),Q(118,-4),Q(240,6),Q(250,160),Q(240,318),Q(120,326),Q(6,316),Q(-6,160)];this.poly(q,I,'#f3ebdc');this.poly([Q(82,0),Q(160,0),Q(164,108),Q(84,110)],I,'#e6dac6');this.poly([Q(164,110),Q(246,106),Q(243,214),Q(168,216)],I,'#e9decb');for(const L of[[Q(82,2),Q(84,322)],[Q(162,2),Q(166,322)],[Q(-2,110),Q(248,106)],[Q(-4,216),Q(246,214)]])this.line(L,I,5*k,'#c9b99f');
  this.line([Q(22,34),Q(150,30)],I,11*k,'#6f6a66');for(const [v,x0,x1]of[[66,22,214],[84,22,190],[136,22,222],[154,22,176],[172,22,204]])this.line([Q(x0,v),Q(x1,v-3)],I,4.5*k,'#a49a8c');this.line([Q(28,268),Q(216,262)],I,5*k,'#57524e');this.line([Q(52,258),Q(66,240),Q(74,260),Q(90,244),Q(104,258),Q(122,246),Q(150,254)],I,5*k,'#2f4a86');this.line(q.concat([q[0]]),I,8*k,'#1a1512');};
 sheet();const r=f0.call(this,n,W),c=this.c;c.save();c.beginPath();th.forEach(([x,y],i)=>{const v=this.T(W(x,y));i?c.lineTo(...v):c.moveTo(...v);});c.closePath();c.clip();sheet();c.restore();this.line(th.slice(0,4),(x,y)=>W(x,y),7,'#1a1512');return r;};};
hold(jr,322,1172,1,[[361,1206],[366,1192],[384,1180],[424,1172],[430,1270],[372,1272],[364,1240]],true);hold(jp,706,986,.80,[[663,1006],[658,992],[646,984],[612,982],[600,1070],[661,1072],[664,1040]],false);
const sw=(t,i)=>3.0*sin(t*(.55+.05*i)+i*1.9);
// nobody stands like a post: the weight goes over, the knees give a little, the chest follows
const body=(t,i)=>({y:5+5*sin(t*1.1+i*2.3),chest:1.1*sin(t*.83+i*1.7)+.5*sin(t*2.1+i)});
// how big somebody is who stands at y: wide 2.62 px per metre and px below the line y 716; door: nearer, so it grows faster
const mW=y=>320+(y-838)*.377,mD=y=>275+(y-765)*.965;
const {pace}=require('./pace');
// Jayden comes over from the bed while he reads the form; Des comes in with the jumper; Jayden takes a step back right after "nah" and comes forward again into "a bit"
const PJ=pace(1386,[['F',.02,.40,1252],['N',.40,.82,1118],['F',.82,1.2,1118],['N',9.3,9.66,1176],['F',9.66,10.0,1176],['F',10.72,11.04,1118],['N',11.04,11.36,1118]]);
const PD=pace(-90,[['F',.0,.42,20],['N',.42,.9,130],['F',.9,1.36,236],['N',1.36,1.75,236]]);
const JA={x:716,y:948},JY={x:1118,y:968},MA={x:500,y:842},DE={x:258,y:940};
const jam=(t,o={},at=JA,m=mW(JA.y))=>[at.x,at.y,1.15*m,x=>put(x,js,X.p('james',t,{bit:t>BITE+.05,pose:'lap',look:'up',energy:1.7,leg:{N:3*sin(t*1.1),F:-2.5*sin(t*1.3+1)},...o}),{...at,m})];
const jay=(t,o={},at=JY,m=mW(JY.y))=>{const q=PJ(t,m,1175,-1,570,1),b=body(t,1);const g=q.go*sin((q.x-1386)/134*Math.PI),A=o.arm||{},aN=A.N||{},aF=A.F||{},ar={N:{...aN,u:(aN.u||0)-9*g,f:(aN.f||0)-5*q.go},F:{...aF,u:(aF.u||0)+13*g,f:(aF.f||0)-6*q.go}};return[q.x,at.y,1.59*m,x=>{SHEET=t+.01;LAG=(o.lag||0)+7*g;put(x,jr,X.p('jay',t,{pose:'rest',energy:1.9,...o,arm:ar,foot:q.foot,y:b.y+q.y,chest:b.chest+2.5*q.go+(o.chest||0),x:sw(t,1)+1.5*(o.x||0)}),{x:q.x,y:at.y,m,dir:-1});SHEET=LAG=0;}];};
// the finger-and-thumb drawing has its feet somewhere else: he keeps the legs he stands on in the other shots and only the upper body is this drawing (ChatGPT, 2 Jan: his stance jumped at both cuts). x, y, chest: in the units of `jay`
const JL=Object.create(jr);JL.draw=function(c,p,T_,s){const S=jr,X=p.x||0,Y=p.y||0;S.set(c,T_,s);S.p=p;S.still=S.low=(x,y)=>[x+X,y+Y];S.g.legs(S,p,S.low);return S;};
const L0=jp.g.legs;jp.g.legs=(S,p,lo)=>p.noLegs?0:L0(S,p,lo);const PK=1056/1180/1.05,PX=-30,PY=-20;
const pin=(t,o={},at=JY,m=mW(JY.y)*1.05)=>[at.x,at.y,1.59*m,x=>{const b=body(t,1),xx=sw(t,1)+1.5*(o.x||0);put(x,JL,{x:xx,y:b.y},{...at,m:mW(JY.y),dir:-1});SHEET=t+.01;put(x,jp,X_(t,{...o,y:b.y*PK,chest:-b.chest+(o.chest||0),x:-xx*PK}),{x:at.x+PX,y:at.y+PY,m});SHEET=0;}];
const X_=(t,o)=>X.p('jay',t,{pose:'pinch',noLegs:true,energy:1.9,...o});
const mate=(t,o={},at=MA,m=mW(MA.y),dir=1)=>[at.x,at.y,1.6*m,x=>put(x,ms,X.p('mate',t,{pose:'point',...WR(t),...o}),{...at,m,dir})];
const des=(t,o={},at=DE,m=mW(DE.y),dir=-1)=>{const q=PD(t,m,800,dir,500,-1),b=body(t,4);return[q.x,at.y,1.75*m,x=>put(x,dz,X.p('des',t,{pose:'jumper',foot:q.foot,energy:1.5,y:b.y+q.y,chest:b.chest-2*q.go,hold:{x:2*sin(t*.8)+6*hump(t,2.25,2.55,2.7,3.2),y:-3+5*sin(t*.55+1)-20*hump(t,2.25,2.55,2.62,3.0),a:1.5*sin(t*.7)-3*hump(t,2.25,2.55,2.7,3.2)},...o,x:sw(t,4)+1.6*(o.x||0)}),{x:q.x,y:at.y,m,dir})];};
// his legs: a few kicks, then they hang, then one foot by itself. never a clock
const LG=[[.2,1,5],[1.1,0,8],[2.4,1,5],[2.8,0,12],[4.3,1,5],[5.5,0,10],[5.9,1,5],[7.1,0,9],[8.3,1,7],[9.6,0,9],[11.3,1,5],[12.5,0,12],[12.9,1,5]];
const legs=t=>{const r=[0,0];for(const [a,k,v]of LG){const u=t-a;if(u>0&&u<3)r[k]+=v*sin(u*6.1+(k?0:.4))*Math.exp(-u*1.55)*sm(u,0,.12);}return{N:r[0]+1.2*sin(t*.7),F:-r[1]+1.1*sin(t*.9+1)};};
function place(c,t,A,CM,L){cam(c,...CM);A.back(c,t);crowd(c,A.light,L,x=>cam(x,...CM));cam(c,...CM);A.front(c,t,CM[3]||0);}
const {write}=P('matestand');
// 1. that's yours, isn't it? mine's a needle. is it big?
const PT=T(0,[[.42,.40,1],[2.2,.45,0]]),hump=(t,a,b,c,d)=>sm(t,a,b)*(1-sm(t,c,d));
const shift=(t,A)=>{let x=0;for(const [a,v]of A)x=mix(x,v,sm(t,a,a+.6));return x;};
function s1(c,t){const up=sm(t,4.62,5.1),lk=hump(t,1.55,1.95,3.35,3.75);place(c,t,W,[872,656,1.28,0],[
 des(t,{eyes:[[0,'jay'],[1.15,'james'],[2.75,'jay']],x:shift(t,[[.4,12],[2.9,-10]]),head:2*sm(t,1.1,1.4)-2*sm(t,2.7,3.0),face:{brow:.2+.2*sm(t,2.9,3.2),smile:.15,worry:.15}}),mate(t,{eyes:[[0,'jay'],[.6,[-.9,.1]],[1.3,'james'],[2.1,[-.3,.8]],[2.75,'jay']],chest:2.5*hump(t,.5,.9,1.2,1.6)+4*hump(t,3.9,4.4,8,9),head:-3*hump(t,.5,.8,1.2,1.5)+3*hump(t,2.0,2.3,2.7,3.0),lv:{up:.25*hump(t,2.85,3.05,3.9,4.4)}}),
 jam(t,{to:'point',u:PT(t)*.999,leg:legs(t),eyes:[[0,'jay'],[.45,[.95,.1]],[1.5,'jay']],chest:5*hump(t,.3,.75,2.1,2.6)+2.5*hump(t,.95,1.12,1.2,1.45)-2*hump(t,1.45,1.65,1.8,2.1)+4*sm(t,3.8,4.3),head:-1+2*sm(t,4.0,4.2),face:{smile:.15,brow:.3*sm(t,.3,.6)+.2*sm(t,3.9,4.2)}}),
 jay(t,{to:'open',u:.55*up,x:shift(t,[[1.5,-14],[3.6,12]]),eyes:[[0,[-.35,.85]],[.9,'james'],[1.55,[-.35,.85]],[2.55,'james'],[3.0,[-.35,.85]],[3.75,'james']],arm:{N:{u:-9*lk,f:-36*lk+5*sin(t*6)*lk,h:14*lk}},head:-1+5*hump(t,-1,-.9,.75,1.0)+5*hump(t,1.55,1.8,2.45,2.65)+4*hump(t,2.95,3.2,3.6,3.85),face:{worry:.3+.3*sm(t,2.6,2.9),smile:-.05,brow:.2*sm(t,2.6,2.8)}})]);}
// 2. he shows how big, straight after the question. it is smaller than that: and the gap closes
const GAP=T(1,[[5.0,.3,.7],[5.45,.2,1],[7.0,.28,-.95]]);
function s2(c,t){const ar=sm(t,4.72,5.3)*(1-sm(t,7.35,7.95));place(c,t,W,[852,592,2.05,0],[
 mate(t,{eyes:[[0,'jay'],[5.2,[.9,-.05]]],chest:4+8*hump(t,5.0,5.6,7.0,7.5),head:5*hump(t,5.05,5.6,7.0,7.5)-3*hump(t,5.75,5.95,6.3,6.6),lv:{up:.2*hump(t,5.75,5.95,7.0,7.4)}}),
 jam(t,{leg:legs(t),eyes:[[0,'jay'],[5.1,[.95,-.3]],[5.95,'mate'],[6.9,[.95,-.3]]],chest:4+5*hump(t,5.0,5.5,6.7,7.0)-4*hump(t,6.8,7.1,7.5,8.1),head:-1+4*hump(t,5.0,5.5,6.7,7.0),face:{smile:.05,brow:.3+.35*sm(t,5.1,5.4),open:.12*hump(t,5.2,5.45,5.9,6.2)}}),
 pin(t,{gap:GAP(t),arm:{F:{u:-30*(1-ar)+4*sin(t*2.1),f:-24*(1-ar)+5*sin(t*2.7+.6)}},x:shift(t,[[-9,12],[5.1,20],[7.0,2]]),eyes:[[0,[-.95,.05]],[5.55,[-.85,.45]],[6.0,[-.85,-.05]],[6.95,[-.95,.05]]],head:-1+3*sm(t,5.95,6.2),chest:-5*hump(t,4.9,5.4,6.6,7.0)+3*hump(t,6.8,7.1,7.5,8.0),face:{worry:.5,brow:.5*sm(t,5.95,6.2)}})]);}
const WR=t=>{const f=q=>write(cl(q-WT,0,1.0),2.2,2.2),o=f(t),k={x:0,y:0,a:0};for(let i=-3;i<=3;i++)for(const n in k)k[n]+=f(t+i*.035).ik.N[n]/7;o.ik={N:k};return o;}; // the pencil travels to the next line, it used to jump there
// 3. are you scared? Everybody looks at him, and nobody helps. nah: at once, and a step back. James waits and bites his biscuit. a bit. Mate writes it down. One shot: a cut would hurry it
function s3(c,t){const ea=(sm(t,BITE-.5,BITE)-.45*sm(t,BITE+.2,BITE+.7))*(1-sm(t,12.6,13.1)),bite=hump(t,BITE-.28,BITE-.04,BITE,BITE+.1),ch=t>BITE+.35?(.5+.5*sin((t-BITE-.35)*9.5-1.5))*(1-sm(t,11.5,11.8)):0,fl=hump(t,9.2,9.5,10.5,10.9),lo=.55*(1-sm(t,7.35,7.95)),dn=hump(t,10.6,10.95,12.2,12.8);place(c,t,W,[728,628,1.5,0],[
 des(t,{eyes:[[0,'jay'],[8.1,'james'],[8.85,'jay'],[BITE+.05,'james'],[BITE+.65,'jay'],[12.5,[.75,.95]],[13.3,'jay']],hold:{x:2*sin(t*.8)+6*hump(t,12.3,12.6,12.75,13.2),y:-3+5*sin(t*.55+1)-20*hump(t,12.3,12.6,12.68,13.05),a:1.5*sin(t*.7)-3*hump(t,12.3,12.6,12.75,13.2)},x:shift(t,[[-9,-10],[8.4,10],[11.7,-8]]),chest:b4(t)+2.5*hump(t,8.5,9.0,11.3,11.9),head:-2*hump(t,8.1,8.4,8.8,9.1)+3*hump(t,11.7,12.0,13.0,13.4),face:{brow:.25+.35*hump(t,8.9,9.2,11.3,11.7),smile:.1+.45*sm(t,11.7,12.2),worry:.25-.2*sm(t,11.7,12.2)}}),
 mate(t,{eyes:[[0,'jay'],[BITE+.08,'james'],[BITE+.75,'jay'],[WT-.15,[.55,.9]],[WT+1.05,'jay']],chest:5*hump(t,7.9,8.5,9.6,10.1)+3*hump(t,WT-.4,WT,WT+.95,WT+1.3),head:2*hump(t,BITE+.05,BITE+.3,BITE+.7,BITE+.95)+6*hump(t,WT-.3,WT,WT+.95,WT+1.2),lv:{up:.2*hump(t,8.9,9.1,9.6,10.1)-.1-.2*sm(t,11.6,12.2)}}),
 jam(t,{to:'eat',u:ea*.999,chew:ch,leg:legs(t),eyes:[[0,'jay'],[BITE-.3,[.4,.9]],[BITE+.25,'jay']],chest:3*sm(t,7.6,8.0)-3*sm(t,9.4,9.9)+2*sm(t,11.6,12.1),head:-1+3*Math.sin(cl((t-7.85)/.9)*Math.PI)+4*bite+3*Math.sin(cl((t-12.15)/.7)*Math.PI),face:{smile:.1+.4*sm(t,11.7,12.3),brow:.3+.3*sm(t,9.3,9.6)-.3*sm(t,11.6,12),open:.75*bite}}),
 jay(t,{lag:-9*fl*sin(t*9-.9),to:'open',u:lo,eyes:[[0,'james'],[8.5,[.9,-.1]],[8.9,[.5,-.5]],[9.75,'james'],[10.35,[.4,.9]],[11.2,'james'],[13.1,[.4,.7]]],arm:{N:{u:3*fl*sin(t*9)-5*dn,f:-8*fl-9*fl*sin(t*9)-16*dn},F:{f:6*sin(t*1.3)}},head:-1-4*hump(t,8.75,8.95,9.45,9.7)+5*hump(t,10.3,10.6,11.1,11.3)+3*sm(t,13.1,13.4),chest:-2*sm(t,8.7,9.1)+4*sm(t,10.4,11.0)-2*sm(t,12.2,12.8),x:shift(t,[[-9,2],[8.4,14],[9.2,-10],[10.5,-4],[12.3,8]]),face:{worry:.65+.25*sm(t,10.4,10.8)-.5*sm(t,12.2,12.8),brow:.2,smile:.3*hump(t,8.9,9.1,9.5,9.8)-.2+.4*sm(t,12.3,13.0)}})]);}
const b4=t=>body(t,4).chest;
const SH=[s1,s2,s3];
function frame(c,t){SH[shot(t)](c,t);}
module.exports={frame,END,wav:'/tmp/j5/sys/p1.wav',CUT};if(require.main===module)S.run(module.exports);
