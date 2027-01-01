// Episode 4, scene 7: The dare. James in the barrow, Jayden with the form; the needle; "I'll do mine if you do yours"; the cow on the line; two small cuts
const E=require('./ep3'),{cam,cl,mix,sm,sin,cos,K:T,put}=E,S=require('./stage'),S3=require('./set3'),{lit}=require('./light'),F=require('./form4');
const GC=require('./places/garden').close(),{jamesBarrow}=require('./people/jamesbarrow'),{jayForm}=require('./people/jayform'),{jayPinch}=require('./people/jaypinch'),{jayRest}=require('./people/jayrest'),{mateStand}=require('./people/matestand'),{des}=require('./people/desstand'),{desPail,down}=require('./people/despail'),{desWash,wash}=require('./people/deswash'),{sarah}=require('./people/sarah'),{jenner2}=require('./people/jenner2'),{blossomHedge,alive}=require('./people/blossom'),{cut3}=require('./people/cut3');
const jb=jamesBarrow(),jf=jayForm(),jp=jayPinch(),jay=jayRest(),ms=mateStand(),dz=des(),dp=desPail(),dw=desWash(),sa=sarah(),je=jenner2(),bh=blossomHedge(),c3=cut3();
const END=39.14,X=E.cast('J7',{james:jb,jay,mate:ms,des:dz,sarah:sa,jenner:je},{lipk:1.45,gz:{james:{jay:[.9,-.6],mate:[.95,-.45],rest:[.9,-.5]},jay:{james:[.85,.8],mate:[.9,-.15],rest:[.8,.4]},mate:{jay:[.9,.1],james:[.9,.55],rest:[.9,.15]},des:{jay:[.95,.15],james:[.9,.4],rest:[.95,.15]},sarah:{jay:[.95,.1],james:[.9,.35],rest:[.95,.1]},jenner:{jay:[.95,.2],james:[.9,.45],rest:[.95,.2]}}}),V=X.V;
//          1 that's yours 2 is it big 3 the gap, the knife 4 whooping cough 5 so it's the same 6 nobody gives me 7 all of them 8 a bit 9 he spits 10 the bucket 11 the cow 12 Des washes it 13 you can hold my hand 14 two small cuts
const CUT=[0,4.28,7.96,10.10,14.06,16.86,20.74,24.10,27.44,28.90,30.32,32.40,34.20,35.96],shot=t=>{let i=0;while(i+1<CUT.length&&t>=CUT[i+1]-1e-6)i++;return i;};
const gm=y=>GC.size(y)/1.75,gsh=(c,x,y,rx,ry=rx*.16,a=.34)=>S3.shade(c,x,y,rx,ry,a,'30,70,24'),sw=(t,i)=>3.2*sin(t*(.55+.05*i)+i*1.9);
// the form hangs from his near hand, as in scene 5, till he puts it in his pocket
let SHEET=0;const hangSheet=(P,cx,cy)=>{const f0=P.part;P.part=function(n,W){if(SHEET&&n==='armN'){const k=this.__k||1,a=(4+3*sin(SHEET*1.7))*Math.PI/180,Q=(u,v)=>{const x=(u-116)*k,y=(v+4*sin(u*.02+SHEET*2.1))*k;return W(cx+x*Math.cos(a)-y*Math.sin(a),cy+x*Math.sin(a)+y*Math.cos(a));},I=(x,y)=>[x,y],q=[Q(0,8),Q(118,-4),Q(240,6),Q(250,160),Q(240,318),Q(120,326),Q(6,316),Q(-6,160)];this.poly(q,I,'#f3ebdc');this.poly([Q(82,0),Q(160,0),Q(164,108),Q(84,110)],I,'#e6dac6');this.poly([Q(164,110),Q(246,106),Q(243,214),Q(168,216)],I,'#e9decb');for(const L of[[Q(82,2),Q(84,322)],[Q(162,2),Q(166,322)],[Q(-2,110),Q(248,106)],[Q(-4,216),Q(246,214)]])this.line(L,I,5*k,'#c9b99f');this.line(q.concat([q[0]]),I,8*k,'#1a1512');}return f0.call(this,n,W);};};
hangSheet(jay,322,1172);jp.__k=.80;hangSheet(jp,706,986);
const BA={x:340,y:972},JA={x:930,y:1000},MA={x:570,y:850},DE={x:1392,y:812},SA={x:1560,y:836},JE={x:1752,y:904};
const cow=(c,t)=>{const HX=1072,HY=496,m=296;c.save();c.beginPath();c.rect(-100,-100,2200,466);c.clip();E.put(c,bh,{...alive(t,2),face:{gaze:[.75,.5]}},{x:HX,y:HY,m,dir:-1});c.restore();};
function garden(c,t,CM,draw,o={}){cam(c,...CM);GC.back(c,t,o.cow?{far:x=>cow(x,t)}:{});const q=o.who===undefined?'ba jay':o.who;
 if(q.includes('ba')){gsh(c,BA.x-30,BA.y+6,250,20,.24);gsh(c,BA.x+228,BA.y+22,58,8);}
 if(q.includes('jay')){const x=o.jx||JA.x;gsh(c,x+20,JA.y-1,50,8);gsh(c,x-44,JA.y-13,46,7);}
 if(q.includes('mate')){gsh(c,MA.x-34,MA.y-2,38,7);gsh(c,MA.x+34,MA.y-8,38,7);}if(q.includes('row')){gsh(c,DE.x+26,DE.y-2,38,7);gsh(c,DE.x-38,DE.y-9,38,7);gsh(c,SA.x,SA.y-3,56,9);gsh(c,JE.x+16,JE.y-1,48,8);gsh(c,JE.x-38,JE.y-10,46,7);}
 if(o.sha)o.sha(c);lit(c,GC.light,x=>{cam(x,...CM);draw(x);});cam(c,...CM);GC.front(c,t);}
const jam=(x,t,o={})=>put(x,jb,X.p('james',t,{pose:'knee',leg:{N:3*sin(t*1.1),F:-2.5*sin(t*1.3+1)},...o}),{...BA,m:gm(BA.y)});
const jy=(x,t,o={})=>put(x,jay,X.p('jay',t,{pose:'rest',foot:{},x:sw(t,1),...o}),{...JA,m:gm(JA.y),dir:-1});
const pin=(x,t,o={})=>put(x,jp,X.p('jay',t,{pose:'pinch',x:sw(t,1)*.6,...o,face:{worry:.4,...o.face,gaze:o.g||[-.85,.45]}}),{...JA,m:gm(JA.y)*1.05});
const mt=(x,t,o={},at={})=>put(x,ms,X.p('mate',t,{pose:'point',lines:8,...o}),{...MA,m:gm(MA.y),dir:1,...at});
// ------------------------------------------------ 1. that's yours, isn't it?
const PT=T(0,[[.72,.42,1],[2.75,.5,0]]);
function s1(c,t){const up=sm(t,1.35,1.75)*(1-sm(t,3.75,4.15)),pk=1-sm(t,.12,.62);   // his hand comes out of the pocket, with the form
 garden(c,t,[722,514,1.33],x=>{put(x,dz,X.p('des',t,{pose:'hang',look:'hat',foot:{},x:sw(t,4),eyes:[[0,'jay'],[2.0,'james']],face:{brow:.2,smile:.15,worry:.2}}),{x:196,y:846,m:gm(846)});mt(x,t,{eyes:[[0,'jay'],[2.9,[.9,.4]]],lines:8});
 jam(x,t,{to:'point',u:PT(t)*.999,eyes:[[0,[.95,-.3]],[.38,[.95,.1]],[1.9,'jay'],[3.2,[.95,.1]],[3.9,'jay']],head:-1+2*sm(t,1.8,2.0),face:{smile:.2,brow:.35*sm(t,.4,.7)}});
 SHEET=pk<.72?t+.01:0;jay.__k=mix(1,.42,sm(pk,0,.6));jy(x,t,{pocket:pk>.72?1:0,eyes:[[0,[.3,.9]],[.55,'james'],[.95,[.3,.95]],[2.7,'james'],[3.7,[.3,.95]]],arm:{N:{u:10*pk-10*up,f:-48*pk-34*up,h:14*pk+16*up}},head:-1+4*sm(t,.95,1.2)*(1-sm(t,2.6,2.85)),chest:1.5*up,face:{worry:.9,brow:.1+.2*sm(t,1.0,1.3),smile:-.25}});SHEET=0;jay.__k=1;},{who:'ba jay',sha:q=>{gsh(q,196-30,844,44,7);gsh(q,196+34,839,44,7);gsh(q,MA.x-34,MA.y-2,38,7);gsh(q,MA.x+34,MA.y-8,38,7);}});}
// ------------------------------------------------ 2. is it big?
const GAP=T(1,[[5.45,.4,.35],[6.9,.35,.85],[7.35,.3,.1]]);
const MIN=t=>sm(t,5.9,6.3);
function s2(c,t){garden(c,t,[900,566,1.42],x=>{mt(x,t,{eyes:[[0,[.9,.3]],[7.0,[.9,.05]]],chest:2*MIN(t),head:2*MIN(t),x:14*MIN(t)});jam(x,t,{eyes:[[0,'jay'],[5.4,[.95,-.3]],[6.6,'mate'],[7.6,[.95,-.3]]],head:-1,face:{smile:.05,brow:.3*sm(t,4.3,4.6)}});
 const ar=sm(t,5.15,5.55);SHEET=t+.01;pin(x,t,{gap:GAP(t),arm:{F:{u:-30*(1-ar),f:-24*(1-ar)+2*sin(t*1.7)}},g:[mix(-.85,-.95,ar),mix(.45,.05,ar)*(1-sm(t,6.5,6.7))+.3*sm(t,6.5,6.7)],head:-1+2*sm(t,7.0,7.3),face:{worry:.5,brow:.3*sm(t,7.0,7.2)}});SHEET=0;},{who:'ba jay mate'});}
// ------------------------------------------------ 3. he looks at the gap. he looks at the knife
function s3(c,t){garden(c,t,[650,520,1.86],x=>{mt(x,t,{eyes:[[0,[.9,.05]],[9.0,[-.5,.9]]]});jam(x,t,{eyes:[[0,[.95,-.35]],[8.42,[1,-.05]],[9.3,'jay']],head:-2+1.5*sm(t,8.42,8.6),face:{smile:-.1,brow:.3+.4*sm(t,8.5,8.7)*(1-sm(t,9.2,9.5)),lid:-.0}});SHEET=t+.01;pin(x,t,{gap:.1,arm:{F:{f:1.6*sin(t*1.7)}},g:[-.85,.7]});SHEET=0;},{who:'ba jay mate'});}
// ------------------------------------------------ 4, 5, 6. whooping cough. so it's the same
function s4(c,t){const pk=sm(t,10.2,10.62);garden(c,t,[730,560,1.50],x=>{mt(x,t,{eyes:[[0,'jay'],[12.4,[-.5,.9]],[14.0,'jay']]});jam(x,t,{eyes:[[0,'jay'],[12.9,[.7,.5]],[13.7,'jay']],head:-1+2.5*sm(t,12.85,13.1)*(1-sm(t,13.7,13.9)),face:{smile:0,brow:.15+.3*sm(t,12.1,12.4)}});
 SHEET=pk<.72?t+.01:0;jay.__k=mix(1,.42,sm(pk,0,.6));jy(x,t,{pocket:pk>.72?1:0,arm:{N:{u:10*pk,f:-48*pk,h:14*pk}},eyes:[[0,'james'],[10.5,[-.4,-.3]],[11.3,'james']],head:-1,face:{worry:.35,brow:.1+.5*sm(t,13.0,13.3),smile:-.05-.2*sm(t,13,13.4)}});SHEET=0;jay.__k=1;},{who:'ba jay mate'});}
function s5(c,t){garden(c,t,[292,646,3.28],x=>{jam(x,t,{eyes:[[0,'jay'],[14.75,[.8,.35]],[15.15,'jay']],head:-1+1.5*sm(t,14.7,14.9)*(1-sm(t,15.1,15.3))+2*Math.sin(cl((t-15.35)/.5)*Math.PI),face:{smile:.3*sm(t,15.0,15.3)-.1*sm(t,16.4,16.7),brow:.2+.35*sm(t,15.1,15.3),worry:.1}});},{who:'ba'});}   // only James: he has worked it out
function s6(c,t){const o=sm(t,17.0,17.4)*(1-sm(t,19.0,19.4));garden(c,t,[740,560,1.44],x=>{mt(x,t,{eyes:[[0,'jay'],[18.9,[.9,.6]],[19.8,'jay']],lv:{droop:.3*sm(t,18.6,19.2)}});jam(x,t,{eyes:[[0,'jay']],head:-1-2*sm(t,19.4,19.7),face:{smile:-.05,brow:.2+.35*sm(t,19.4,19.7)}});
 jy(x,t,{to:'open',u:o*.999,eyes:[[0,[.6,.8]],[17.0,'james'],[18.7,[-.7,-.1]],[19.35,'james'],[20.35,[.5,.85]]],head:-1+3*sm(t,20.3,20.55),chest:-1.5*sm(t,20.2,20.6),face:{worry:.6+.3*sm(t,20.2,20.5),brow:.15,smile:-.25}});},{who:'ba jay mate'});}
// ------------------------------------------------ 7. Des, Mate, Sarah, Jenner and a cow, all looking at him
function s7(c,t){garden(c,t,[1058,556,1.10],x=>{
 put(x,dz,X.p('des',t,{pose:'hang',look:'hat',foot:{},x:sw(t,4),face:{brow:.3,smile:.15,worry:.2}}),{...DE,m:gm(DE.y),dir:-1});put(x,sa,X.p('sarah',t,{pose:'rest',sway:.4*sin(t),face:{brow:.3,smile:.1}}),{...SA,m:gm(SA.y),dir:-1});
 put(x,je,X.p('jenner',t,{pose:'hang',foot:{},x:sw(t,5),face:{brow:.35,smile:.1}}),{...JE,m:gm(JE.y),dir:-1});mt(x,t,{eyes:[[0,'jay']],lv:{up:.15}},{x:704});
 jam(x,t,{eyes:[[0,'jay']],still:.5,face:{brow:.3,smile:.05}});
 jy(x,t,{eyes:[[0,'james'],[21.05,[-.95,-.05]],[21.75,[.3,-.5]],[22.65,'james'],[23.4,[-.95,-.05]],[23.9,'james']],head:-1-2*sm(t,21.8,22.0)*(1-sm(t,22.6,22.8)),x:sw(t,1)+5*sm(t,23,23.3),face:{worry:.7,brow:.2,smile:.25*sm(t,21.85,22.05)*(1-sm(t,22.6,22.9))-.2}});},{who:'ba jay row',cow:true,sha:q=>{gsh(q,704-34,MA.y-2,38,7);gsh(q,704+34,MA.y-8,38,7);}});}
// ------------------------------------------------ 8. a bit
function s8(c,t){garden(c,t,[640,500,1.98],x=>{mt(x,t,{eyes:[[0,'jay'],[25.6,[-.5,.9]],[26.9,'jay']]},{x:704});jam(x,t,{eyes:[[0,'jay'],[25.15,[.75,.1]],[25.5,'jay']],head:-1+2*Math.sin(cl((t-26.0)/.6)*Math.PI),face:{smile:.1+.35*sm(t,25.5,25.9),brow:.3}});jy(x,t,{eyes:[[0,[.5,.85]],[24.95,'james'],[27.0,[.5,.5]]],head:2-3*sm(t,24.9,25.15),face:{worry:.9-.35*sm(t,25.9,26.4),brow:.1+.3*sm(t,26.3,26.6),smile:-.2+.2*sm(t,26.6,27.1)}});},{who:'ba jay'});}
// ------------------------------------------------ 9. he spits in his hand and holds it out
const HD=T(0,[[27.92,.42,1]]);
function s9(c,t){const sp=Math.exp(-Math.pow((t-27.66)/.085,2));garden(c,t,[730,546,1.50],x=>{mt(x,t,{eyes:[[0,'jay'],[27.62,[-.5,.9]]],lv:{up:.5*Math.exp(-Math.pow((t-27.8)/.16,2))}},{x:704});jam(x,t,{to:'hand',u:HD(t)*.999,eyes:[[0,[.6,.85]],[27.85,'jay']],head:5*sm(t,27.44,27.6)*(1-sm(t,27.74,27.95)),hx:7*sp,face:{open:.13*sp,wide:-.8*sp,smile:.3*sm(t,27.9,28.2),brow:.35*sm(t,27.9,28.1)}});
 jy(x,t,{eyes:[[0,'james'],[28.1,[.85,.75]],[28.7,'james']],head:-1+2*sm(t,28.1,28.3),chest:-2*sm(t,27.66,27.85)*(1-sm(t,28.3,28.6)),face:{worry:.6,brow:.55*sm(t,27.68,27.8)*(1-sm(t,28.4,28.7)),smile:-.25}});},{who:'ba jay',sha:q=>{gsh(q,704-34,MA.y-2,38,7);gsh(q,704+34,MA.y-8,38,7);}});}
// ------------------------------------------------ 10. and then there is a bucket
const DB={x:1300,y:950};
function s10(c,t){const u=cl((t-29.0)/.62);garden(c,t,[1112,566,1.24],x=>{mt(x,t,{eyes:[[0,[.95,.25]],[29.7,[.8,.55]]]},{x:704});jam(x,t,{eyes:[[0,[.95,-.1]]],face:{smile:.3}});jy(x,t,{eyes:[[0,[-.1,.95]],[29.3,[.85,.5]]],arm:{N:{u:-6,f:-30,h:20}},head:2-3*sm(t,29.3,29.5),face:{worry:.4,brow:.3*sm(t,29.35,29.6),smile:-.3}},);const d=down(u),p=X.p('des',t,{pose:'pail',...d,go:.6*sm(t,29.66,29.95),face:{smile:.25,brow:.35*sm(t,29.7,29.9)}});
 p.face={...p.face,...(d.face||{}),gaze:[mix(.8,.95,sm(t,29.72,29.85)),mix(.85,-.1,sm(t,29.72,29.85))]};put(x,dp,p,{...DB,m:gm(DB.y),dir:-1});},{who:'ba',sha:q=>{gsh(q,704-34,MA.y-2,38,7);gsh(q,704+34,MA.y-8,38,7);gsh(q,JA.x-20,JA.y-1,50,8);gsh(q,JA.x+44,JA.y-13,46,7);gsh(q,DB.x+20,DB.y-2,54,9);gsh(q,DB.x-34,DB.y-9,54,9);gsh(q,DB.x-(790-390)/803*gm(DB.y),DB.y,70,11,.28+.16*u);}});}
// ------------------------------------------------ 11. James can't write
function s11(c,t){const u=cl((t-30.40)/1.42),S0=250,at=[820,690-S0*.62];F.page(c,{front:false,line:1,cow:u,cowS:S0,cowAt:at});const q=F.partial(F.COW,u),o=sm(t,31.84,32.12);if(o>=1)return;F.fist(c,at[0]+q.tip[0]*S0+760*o*o,at[1]+q.tip[1]*S0-26*q.up+260*o);}
// ------------------------------------------------ 12. Des takes the knife off him, and washes it
function blade(S,W){const q=-.30,P=(u,v)=>{const a=u*Math.cos(q)-v*Math.sin(q),b=u*Math.sin(q)+v*Math.cos(q);return W(552+b*1.0,1040-a*1.0);},I=(x,y)=>[x,y],L=(Q,w,c)=>S.line(Q,I,w,c);S.poly([P(0,-13),P(92,-13),P(92,13),P(0,13)],I,'#7d5a3c');L([P(0,-13),P(92,-13),P(92,13),P(0,13)],5);S.poly([P(92,-15),P(176,-15),P(214,-2),P(222,14),P(92,14)],I,'#dfe4e8');S.poly([P(92,4),P(218,6),P(222,14),P(92,14)],I,'#a9b2ba');L([P(104,-6),P(176,-6)],3,'#ffffff');L([P(92,-15),P(176,-15),P(214,-2),P(222,14),P(92,14),P(92,-15)],5);}
dw.g.poses.wash.front[1]={...dw.g.poses.wash.front[1],after:(S,W)=>blade(S,W)};
function s12(c,t){garden(c,t,[960,372,1.68],x=>{const w=wash(t,'backs',.8),YY=1000,m=gm(YY),YD=698;
 put(x,je,X.p('jenner',t,{pose:'hang',foot:{},x:sw(t,2),eyes:[[0,[.85,.75]],[33.3,[.95,-.1]],[33.9,[.85,.75]]],head:-1+2*sm(t,33.9,34.1),face:{brow:.6,smile:-.1,worry:.25}}),{x:730,y:1000,m});
 const p=X.p('des',t,{pose:'wash',...w,foam:0,face:{smile:.2,brow:.1}});p.face.gaze=[mix(0,-.7,sm(t,33.35,33.5)*(1-sm(t,33.95,34.1))),mix(.85,0,sm(t,33.35,33.5)*(1-sm(t,33.95,34.1)))];put(x,dw,p,{x:1190,y:YD,m:m*.74});
 // the water runs off his hands
 for(let i=0;i<5;i++){const u=((t*1.9+i*.37)%1),X0=1150+((i*37)%70),Y0=626+u*u*120;x.fillStyle=`rgba(190,226,246,${.9*(1-u*.4)})`;x.strokeStyle='#4f7f9f';x.lineWidth=1.6;x.beginPath();x.ellipse(X0,Y0,3.4,6.4,0,0,7);x.fill();x.stroke();}},{who:''});}
// ------------------------------------------------ 13, 14. three on their stools
const C3={x:960,y:1006},CMu=()=>gm(1006)*1.0;
function three(c,t,CM,p,o={}){garden(c,t,CM,x=>{put(x,c3,p,{...C3,m:CMu()});},{who:'',sha:q=>{for(const [d,w]of[[-330,120],[-60,80],[230,130]])gsh(q,C3.x+d,C3.y-4,w,13,.30);}});}
function s13(c,t){const j=X.p('james',t,{eyes:[[0,[-.9,-.25]]],head:-1,face:{smile:.3,brow:.3}}),a=X.p('jay',t,{face:{worry:.9}}),e=X.p('jenner',t,{eyes:[[0,[-.7,.4]]],face:{worry:.2}});three(c,t,[764,529,3.15],{james:j,jay:{...a,yell:.1+.06*sin(t*5),head:1.5*sin(t*1.3)},jenner:{...e,knife:1}});}
const KNF=t=>1-1.42*(sm(t,36.72,36.9)*(1-sm(t,37.02,37.2))+sm(t,37.46,37.64)*(1-sm(t,38.16,38.42)));
function s14(c,t){const y=sm(t,37.90,38.02)*(1-.72*sm(t,38.42,38.86)),j=X.p('james',t,{eyes:[[0,[.9,.3]],[38.05,[-.95,-.35]]],head:1-2*sm(t,38.05,38.25),face:{smile:.1+.15*sm(t,38.2,38.5),brow:.2+.5*sm(t,38.0,38.2)}}),a=X.p('jay',t,{}),e=X.p('jenner',t,{eyes:[[0,[-.7,.75]],[38.05,[-.95,-.1]]],head:2-3*sm(t,38.05,38.2),face:{brow:.7*sm(t,38.0,38.15),worry:.15,smile:-.1}});
 const sh=y>0?sin(t*38)*.8*(1-sm(t,38.6,39.1)):0;three(c,t,[975,664,1.72],{james:j,jay:{...a,yell:y>0?mix(.5,1,y):.12+.10*sm(t,36.7,36.9),head:(a.head||0)+(y>0?-4*y+sh:2*sm(t,36.5,36.8)),chest:(a.chest||0)-1.6*y+sh*.3},jenner:{...e,knife:KNF(t)},hold:{x:0,y:4*Math.exp(-Math.pow((t-36.35)/.2,2))+sh*1.2,turn:0}});}
const SH=[s1,s2,s3,s4,s5,s6,s7,s8,s9,s10,s11,s12,s13,s14];
function frame(c,t){SH[shot(t)](c,t);}
module.exports={frame,END,wav:V.wav,CUT};if(require.main===module)S.run(module.exports);
