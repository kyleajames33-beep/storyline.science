// First small batch of Episode 4 (Kyle, 2 Jan: "small batches first"): the new hut, James asks Jayden if he is scared. 4 shots, 19.6 s. Recorded lines of 1 January (p1sound.py)
const E=require('./ep3'),{cam,cl,mix,sm,sin,cos,K:T,put}=E,S=require('./stage'),H=require('./places/v12hut'),{crowd}=require('./light12');
const P=n=>require('./people/'+n),js=P('jamesstool').jamesStool(),jr=P('jayrest').jayRest(),jp=P('jaypinch').jayPinch(),ms=P('matestand').mateStand(),dz=P('desjumper').desJumper?P('desjumper').desJumper():new (Object.values(P('desjumper')).find(v=>/^class/.test(String(v))))(),F=require('./form4');
const W=H.wide(),D=H.door(),END=19.6;
const X=E.cast('P1',{james:js,jay:jr,mate:ms,des:dz},{lipk:1.45,seed:4,gz:{james:{jay:[.9,-.55],mate:[.95,-.35],rest:[.9,-.3]},jay:{james:[.85,.62],mate:[.9,-.1],rest:[.8,.4]},mate:{jay:[.9,.05],james:[-.3,.8],rest:[.9,.1]},des:{jay:[.92,.15],james:[.9,.35],rest:[.9,.2]}}});
const CUT=[0,5.72,9.55,15.75],shot=t=>{let i=0;while(i+1<CUT.length&&t>=CUT[i+1]-1e-6)i++;return i;};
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
const JA={x:716,y:948},JY={x:1118,y:968},MA={x:500,y:842},DE={x:258,y:940};
const jam=(t,o={},at=JA,m=mW(JA.y))=>[at.x,at.y,1.15*m,x=>put(x,js,X.p('james',t,{pose:'lap',look:'up',energy:1.7,leg:{N:3*sin(t*1.1),F:-2.5*sin(t*1.3+1)},...o}),{...at,m})];
const jay=(t,o={},at=JY,m=mW(JY.y))=>[at.x,at.y,1.59*m,x=>{SHEET=t+.01;put(x,jr,X.p('jay',t,{pose:'rest',foot:{},energy:1.9,...body(t,1),...o,chest:body(t,1).chest+(o.chest||0),x:sw(t,1)+1.5*(o.x||0)}),{...at,m,dir:-1});SHEET=0;}];
const pin=(t,o={},at=JY,m=mW(JY.y)*1.05)=>[at.x,at.y,1.59*m,x=>{SHEET=t+.01;put(x,jp,X.p('jay',t,{pose:'pinch',energy:1.9,...body(t,1),...o,chest:body(t,1).chest+(o.chest||0),x:sw(t,1)+1.4*(o.x||0)}),{...at,m});SHEET=0;}];
const mate=(t,o={},at=MA,m=mW(MA.y),dir=1)=>[at.x,at.y,1.6*m,x=>put(x,ms,X.p('mate',t,{pose:'hug',...o}),{...at,m,dir})];
const des=(t,o={},at=DE,m=mW(DE.y),dir=-1)=>[at.x,at.y,1.75*m,x=>put(x,dz,X.p('des',t,{pose:'jumper',foot:{},energy:1.5,...body(t,4),hold:{x:2*sin(t*.8)+6*hump(t,2.25,2.55,2.7,3.2),y:-3+5*sin(t*.55+1)-20*hump(t,2.25,2.55,2.62,3.0),a:1.5*sin(t*.7)-3*hump(t,2.25,2.55,2.7,3.2)},...o,x:sw(t,4)+1.6*(o.x||0)}),{...at,m,dir})];
// his legs: a few kicks, then they hang, then one foot by itself. never a clock
const LG=[[.2,1,5],[1.35,0,8],[2.7,1,5],[3.0,0,12],[4.9,1,5],[6.4,0,10],[6.7,1,5],[7.1,0,9],[9.9,1,8],[11.9,0,12],[12.3,1,5],[13.5,0,6],[15.1,1,5],[15.5,0,13],[15.9,1,5],[18.6,0,11],[18.9,1,5]];
const legs=t=>{const r=[0,0];for(const [a,k,v]of LG){const u=t-a;if(u>0&&u<3)r[k]+=v*sin(u*6.1+(k?0:.4))*Math.exp(-u*1.55)*sm(u,0,.12);}return{N:r[0]+1.2*sin(t*.7),F:-r[1]+1.1*sin(t*.9+1)};};
function place(c,t,A,CM,L){cam(c,...CM);A.back(c,t);crowd(c,A.light,L,x=>cam(x,...CM));cam(c,...CM);A.front(c,t,CM[3]||0);}
const {write}=P('matestand');
// 1. that's yours, isn't it? mine's a needle. is it big?
const PT=T(0,[[.75,.42,1],[2.55,.5,0]]),hump=(t,a,b,c,d)=>sm(t,a,b)*(1-sm(t,c,d));
const shift=(t,A)=>{let x=0;for(const [a,v]of A)x=mix(x,v,sm(t,a,a+.7));return x;};
function s1(c,t){const up=sm(t,5.35,5.9),lk=hump(t,1.7,2.15,3.9,4.35);place(c,t,W,[872,656,1.28,0],[
 des(t,{eyes:[[0,'jay'],[1.4,'james'],[3.25,'jay']],x:shift(t,[[.4,12],[3.4,-10]]),head:2*sm(t,1.4,1.7)-2*sm(t,3.2,3.5),face:{brow:.2+.2*sm(t,3.3,3.6),smile:.15,worry:.15}}),mate(t,{eyes:[[0,'jay'],[1.6,[-.3,.8]],[3.3,'jay']],head:3*hump(t,1.5,1.8,3.2,3.5),lv:{up:.25*hump(t,3.2,3.4,4.4,5)}}),
 jam(t,{to:'point',u:PT(t)*.999,leg:legs(t),eyes:[[0,'jay'],[.6,[.95,.1]],[1.7,'jay']],chest:2.2*hump(t,.6,1.0,2.5,2.9)+1.8*hump(t,1.25,1.42,1.5,1.75)-1.5*hump(t,1.75,1.95,2.1,2.4)+1.6*sm(t,4.5,4.9),head:-1+2*sm(t,4.7,4.9),face:{smile:.15,brow:.3*sm(t,.5,.8)+.2*sm(t,4.6,4.9)}}),
 jay(t,{to:'open',u:.55*up,x:shift(t,[[1.6,-14],[4.2,12]]),eyes:[[0,'james'],[1.75,[-.35,.85]],[2.95,'james'],[3.5,[-.35,.85]],[4.3,'james']],arm:{N:{u:-9*lk,f:-36*lk+5*sin(t*6)*lk,h:14*lk}},head:-1+5*hump(t,1.75,2.0,2.85,3.05)+4*hump(t,3.45,3.7,4.2,4.5),face:{worry:.3+.3*sm(t,3.0,3.3),smile:-.05,brow:.2*sm(t,3,3.2)}})]);}
// 2. he shows how big. it is smaller than that
const GAP=T(1,[[5.95,.4,.35],[6.9,.3,.95],[7.6,.35,.8],[8.55,.3,-.45]]);
function s2(c,t){const ar=sm(t,5.45,6.15)*(1-sm(t,8.95,9.7));place(c,t,W,[880,604,1.86,0],[
 mate(t,{eyes:[[0,'jay'],[6.2,[.9,-.05]],[7.45,[.92,-.02]],[9.1,'jay']],chest:5*sm(t,6.3,7.0),head:4*sm(t,6.3,7.0)-3*sm(t,7.7,7.95),lv:{up:.2*hump(t,7.7,7.9,8.9,9.3)}}),
 jam(t,{leg:legs(t),eyes:[[0,'jay'],[6.15,[.95,-.3]],[7.95,'mate'],[9.05,[.95,-.3]]],chest:1.6+2.2*sm(t,6.3,6.8),head:-1+1.5*sm(t,6.2,6.5),face:{smile:.05,brow:.3+.35*sm(t,6.2,6.5),open:.12*hump(t,6.4,6.7,7.6,7.9)}}),
 pin(t,{gap:GAP(t),arm:{F:{u:-30*(1-ar)+4*sin(t*2.1),f:-24*(1-ar)+5*sin(t*2.7+.6)}},x:shift(t,[[6.0,-10],[8.3,8]]),eyes:[[0,[-.85,.45]],[6.0,[-.95,.05]],[7.2,[-.85,.45]],[7.95,[-.85,-.05]],[9.0,[-.95,.05]]],head:-1+3*sm(t,7.9,8.2),face:{worry:.5,brow:.5*sm(t,7.9,8.2)}})]);}
// 3. are you scared? nah. Closer, from the same side: nobody has been drawn from another side yet (ChatGPT, 2 Jan: "the room turns around a collection of flat drawings"). James waits and bites his biscuit
function s3(c,t){const ea=sm(t,13.5,13.98)-.45*sm(t,14.2,14.7),bite=hump(t,13.72,13.95,13.99,14.1),ch=t>14.35?.5+.5*sin((t-14.35)*9.5-1.5):0,fl=hump(t,13.1,13.45,15.0,15.5),lo=.55*(1-sm(t,9.45,9.95));LAG=-9*fl*sin(t*9-.9);place(c,t,W,[966,602,2.4,0],[
 jam(t,{to:'eat',u:ea*.999,chew:ch,leg:legs(t),eyes:[[0,'jay'],[13.7,[.4,.9]],[14.3,'jay']],chest:3*sm(t,10.5,10.9)-3*sm(t,13.2,13.8),head:-1+3*Math.sin(cl((t-10.75)/.9)*Math.PI)+4*bite,face:{smile:.1,brow:.3+.3*sm(t,13.1,13.4),open:.75*bite}}),
 jay(t,{to:'open',u:lo,eyes:[[0,'james'],[11.5,[.9,-.1]],[12.5,[.5,-.5]],[13.5,'james'],[14.4,[.9,.1]],[15.1,'james']],arm:{N:{u:3*fl*sin(t*9),f:-8*fl-9*fl*sin(t*9)},F:{f:6*sin(t*1.3)}},head:-1-4*hump(t,12.45,12.7,13.4,13.7)+4*hump(t,14.2,14.5,15.0,15.3),chest:-2*sm(t,12.3,12.8)+2*sm(t,14.3,14.9),x:shift(t,[[11.6,14],[12.7,-10],[14.2,16],[15.1,6]]),face:{worry:.65,brow:.2,smile:.3*hump(t,12.6,12.9,13.5,13.9)-.2}})]);LAG=0;}
// 4. a bit. she writes it down
function s4(c,t){const dn=sm(t,18.0,18.5);place(c,t,W,[872,636,1.72,0],[
 mate(t,{pose:'hug',eyes:[[0,'jay'],[17.7,[-.3,.8]],[18.7,'jay']],chest:-3*sm(t,17.5,18),head:4*hump(t,17.6,17.9,18.6,18.9),lv:{up:-.1-.2*sm(t,17.4,18)}}),
 jam(t,{pose:'eat',to:'lap',u:.42+.579*dn,chew:(1-sm(t,16.9,17.2))*(.5+.5*sin((t-14.5)*9.5-1.5)),leg:legs(t),eyes:[[0,'jay']],chest:2*sm(t,17.6,18.2),head:-1+3*Math.sin(cl((t-17.85)/.7)*Math.PI),face:{smile:.1+.4*sm(t,17.5,18),brow:.3}}),
 jay(t,{eyes:[[0,'james'],[15.95,[.4,.9]],[17.0,'james'],[18.5,[.4,.7]]],arm:{N:{u:-5*sm(t,16,16.6)+5*sm(t,17.6,18.2),f:-16*sm(t,16,16.6)+16*sm(t,17.6,18.2)}},head:-1+5*sm(t,15.95,16.25)-5*sm(t,16.9,17.15)+3*sm(t,18.5,18.8),chest:2.5*sm(t,15.9,16.6)*(1-sm(t,17.7,18.3)),x:shift(t,[[15.8,-16],[17.8,8]]),face:{worry:.9-.5*sm(t,17.8,18.4),brow:.1+.2*sm(t,17.8,18.2),smile:-.2+.4*sm(t,17.9,18.6)}})]);}
const SH=[s1,s2,s3,s4];
function frame(c,t){SH[shot(t)](c,t);}
module.exports={frame,END,wav:'/tmp/j5/sys/p1.wav',CUT};if(require.main===module)S.run(module.exports);
