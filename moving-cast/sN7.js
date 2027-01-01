// Episode 4, scene 7: The dare. James in the barrow, Jayden with the form; the needle; "I'll do mine if you do yours"; the cow on the line; two small cuts
const E=require('./ep3'),{cam,cl,mix,sm,sin,cos,K:T,put}=E,S=require('./stage'),S3=require('./set3'),{lit}=require('./light'),F=require('./form4');
const GC=require('./places/garden').close(),{jamesBarrow}=require('./people/jamesbarrow'),{jayForm}=require('./people/jayform'),{jayPinch}=require('./people/jaypinch'),{jayRest}=require('./people/jayrest'),{mateStand}=require('./people/matestand'),{des}=require('./people/desstand'),{desPail,down}=require('./people/despail'),{desWash,wash}=require('./people/deswash'),{sarah}=require('./people/sarah'),{jenner2}=require('./people/jenner2'),{blossomHedge,alive}=require('./people/blossom'),{cut3}=require('./people/cut3');
const jb=jamesBarrow(),jf=jayForm(),jp=jayPinch(),jay=jayRest(),ms=mateStand(),dz=des(),dp=desPail(),dw=desWash(),sa=sarah(),je=jenner2(),bh=blossomHedge(),c3=cut3();
const END=39.14,X=E.cast('J7',{james:jb,jay,mate:ms,des:dz,sarah:sa,jenner:je},{lipk:1.45,gz:{james:{jay:[.9,-.6],mate:[.95,-.45],rest:[.9,-.5]},jay:{james:[.85,.5],mate:[-.9,-.1],rest:[.8,.4]},mate:{jay:[.9,.1],james:[.9,.55],rest:[.9,.15]},des:{jay:[.95,.15],james:[.9,.4],rest:[.95,.15]},sarah:{jay:[.95,.1],james:[.9,.35],rest:[.95,.1]},jenner:{jay:[.95,.2],james:[.9,.45],rest:[.95,.2]}}}),V=X.V;
//          1 that's yours 2 is it big 3 the gap, the knife 4 whooping cough 5 so it's the same 6 nobody gives me 7 all of them 8 a bit 9 he spits 10 the bucket 11 the cow 12 Des washes it 13 you can hold my hand 14 two small cuts
const CUT=[0,4.28,7.96,10.10,14.06,16.86,20.74,24.10,27.44,28.90,30.32,32.40,34.20,35.96],shot=t=>{let i=0;while(i+1<CUT.length&&t>=CUT[i+1]-1e-6)i++;return i;};
const gm=y=>GC.size(y)/1.75,gsh=(c,x,y,rx,ry=rx*.16,a=.34)=>S3.shade(c,x,y,rx,ry,a,'30,70,24'),sw=(t,i)=>3.2*sin(t*(.55+.05*i)+i*1.9);
const BA={x:340,y:972},JA={x:900,y:1000},MA={x:1206,y:872},DE={x:1392,y:812},SA={x:1560,y:836},JE={x:1752,y:904};
const cow=(c,t)=>{const HX=636,HY=496,m=296;c.save();c.beginPath();c.rect(-100,-100,2200,466);c.clip();E.put(c,bh,{...alive(t,2),face:{gaze:[.75,.5]}},{x:HX,y:HY,m,dir:-1});c.restore();};
function garden(c,t,CM,draw,o={}){cam(c,...CM);GC.back(c,t,o.cow?{far:x=>cow(x,t)}:{});const q=o.who===undefined?'ba jay':o.who;
 if(q.includes('ba')){gsh(c,BA.x-30,BA.y+6,250,20,.24);gsh(c,BA.x+228,BA.y+22,58,8);}
 if(q.includes('jay')){const x=o.jx||JA.x;gsh(c,x+20,JA.y-1,50,8);gsh(c,x-44,JA.y-13,46,7);}
 if(q.includes('mate')){gsh(c,MA.x+34,MA.y-2,38,7);gsh(c,MA.x-34,MA.y-8,38,7);}if(q.includes('row')){gsh(c,DE.x+26,DE.y-2,38,7);gsh(c,DE.x-38,DE.y-9,38,7);gsh(c,SA.x,SA.y-3,56,9);gsh(c,JE.x+16,JE.y-1,48,8);gsh(c,JE.x-38,JE.y-10,46,7);}
 if(o.sha)o.sha(c);lit(c,GC.light,x=>{cam(x,...CM);draw(x);});cam(c,...CM);GC.front(c,t);}
const jam=(x,t,o={})=>put(x,jb,X.p('james',t,{pose:'knee',leg:{N:3*sin(t*1.1),F:-2.5*sin(t*1.3+1)},...o}),{...BA,m:gm(BA.y)});
const jy=(x,t,o={})=>put(x,jay,X.p('jay',t,{pose:'rest',foot:{},x:sw(t,1),...o}),{...JA,m:gm(JA.y),dir:-1});
const pin=(x,t,o={})=>put(x,jp,X.p('jay',t,{pose:'pinch',x:sw(t,1)*.6,...o,face:{worry:.4,...o.face,gaze:o.g||[-.85,.45]}}),{...JA,m:gm(JA.y)*1.05});
const mt=(x,t,o={},at={})=>put(x,ms,X.p('mate',t,{pose:'point',lines:8,...o}),{...MA,m:gm(MA.y),dir:-1,...at});
// ------------------------------------------------ 1. that's yours, isn't it?
const PT=T(0,[[.55,.42,1],[2.75,.5,0]]);
function s1(c,t){garden(c,t,[728,590,1.52],x=>{jam(x,t,{to:'point',u:PT(t)*.999,eyes:[[0,[.95,.0]],[.45,[.95,-.05]],[1.9,'jay'],[3.2,[.95,-.05]],[3.9,'jay']],head:-1+2*sm(t,1.8,2.0),face:{smile:.2,brow:.35*sm(t,.4,.7)}});
 const p=X.p('jay',t,{pose:'show',flap:1.2*sin(t*1.9),arm:{F:{u:-12+2*sin(t*.9),f:-4},N:{u:26,f:24}},x:sw(t,1)*.6,head:2+2*sm(t,.9,1.2)*(1-sm(t,2.5,2.8)),face:{worry:1.5,brow:.1}});p.face.gaze=t<1.2?[mix(-.85,-.6,sm(t,.9,1.1)),mix(.3,.75,sm(t,.9,1.1))]:[mix(-.6,-.85,sm(t,2.45,2.6)),mix(.75,.45,sm(t,2.45,2.6))];put(x,jf,p,{x:1006,y:1000,m:gm(1000)*1.08});},{jx:1000});}
// ------------------------------------------------ 2. is it big?
const GAP=T(1,[[5.45,.4,.35],[6.9,.35,.85],[7.35,.3,.1]]);
const MIN=t=>sm(t,5.9,6.3);
function s2(c,t){garden(c,t,[812,566,1.36],x=>{jam(x,t,{eyes:[[0,'jay'],[5.4,[.95,-.3]],[6.6,'mate'],[7.6,[.95,-.3]]],head:-1,face:{smile:.05,brow:.3*sm(t,4.3,4.6)}});mt(x,t,{eyes:[[0,[.9,.3]],[7.0,[.9,.15]]],chest:2*MIN(t),head:2*MIN(t),x:14*MIN(t)});
 const ar=sm(t,5.15,5.55);pin(x,t,{gap:GAP(t),arm:{F:{u:-30*(1-ar),f:-24*(1-ar)+2*sin(t*1.7)}},g:[mix(-.85,-.95,ar),mix(.45,.05,ar)*(1-sm(t,6.5,6.7))+.3*sm(t,6.5,6.7)],head:-1+2*sm(t,7.0,7.3),face:{worry:.5,brow:.3*sm(t,7.0,7.2)}});},{who:'ba jay mate'});}
// ------------------------------------------------ 3. he looks at the gap. he looks at the knife
function s3(c,t){garden(c,t,[604,516,1.94],x=>{jam(x,t,{eyes:[[0,[.95,-.35]],[8.42,[1,-.05]],[9.3,'jay']],head:-2+1.5*sm(t,8.42,8.6),face:{smile:-.1,brow:.3+.4*sm(t,8.5,8.7)*(1-sm(t,9.2,9.5)),lid:-.0}});pin(x,t,{gap:.1,arm:{F:{f:1.6*sin(t*1.7)}},g:[-.85,.45]});});}
// ------------------------------------------------ 4, 5, 6. whooping cough. so it's the same
function s4(c,t){garden(c,t,[690,560,1.50],x=>{jam(x,t,{eyes:[[0,'jay'],[12.9,[.7,.5]],[13.7,'jay']],head:-1+2.5*sm(t,12.85,13.1)*(1-sm(t,13.7,13.9)),face:{smile:0,brow:.15+.3*sm(t,12.1,12.4)}});
 jy(x,t,{pocket:1,arm:{N:{u:10,f:-48,h:14}},eyes:[[0,'james'],[10.5,[-.4,-.3]],[11.3,'james']],head:-1,face:{worry:.35,brow:.1+.5*sm(t,13.0,13.3),smile:-.05-.2*sm(t,13,13.4)}});});}
function s5(c,t){garden(c,t,[600,520,2.05],x=>{jam(x,t,{eyes:[[0,'jay'],[14.9,[.8,.2]],[15.25,'jay']],head:-1+2*Math.sin(cl((t-15.3)/.5)*Math.PI),face:{smile:.25*sm(t,15.0,15.3),brow:.3}});jy(x,t,{pocket:1,arm:{N:{u:10,f:-48,h:14}},eyes:[[0,'james'],[16.3,[.6,.8]]],head:-1+3*sm(t,16.25,16.5),face:{worry:.55,smile:-.2}});});}
function s6(c,t){const o=sm(t,17.0,17.4)*(1-sm(t,19.0,19.4));garden(c,t,[706,566,1.44],x=>{jam(x,t,{eyes:[[0,'jay']],head:-1-2*sm(t,19.4,19.7),face:{smile:-.05,brow:.2+.35*sm(t,19.4,19.7)}});
 jy(x,t,{to:'open',u:o*.999,eyes:[[0,[.6,.8]],[17.0,'james'],[18.7,[-.7,-.1]],[19.35,'james'],[20.35,[.5,.85]]],head:-1+3*sm(t,20.3,20.55),chest:-1.5*sm(t,20.2,20.6),face:{worry:.6+.3*sm(t,20.2,20.5),brow:.15,smile:-.25}});});}
// ------------------------------------------------ 7. Des, Mate, Sarah, Jenner and a cow, all looking at him
function s7(c,t){garden(c,t,[1058,556,1.10],x=>{
 put(x,dz,X.p('des',t,{pose:'hang',look:'hat',foot:{},x:sw(t,4),face:{brow:.3,smile:.15,worry:.2}}),{...DE,m:gm(DE.y),dir:-1});put(x,sa,X.p('sarah',t,{pose:'rest',sway:.4*sin(t),face:{brow:.3,smile:.1}}),{...SA,m:gm(SA.y),dir:-1});
 put(x,je,X.p('jenner',t,{pose:'hang',foot:{},x:sw(t,5),face:{brow:.35,smile:.1}}),{...JE,m:gm(JE.y),dir:-1});mt(x,t,{eyes:[[0,'jay']],lv:{up:.15}});
 jam(x,t,{eyes:[[0,'jay']],still:.5,face:{brow:.3,smile:.05}});
 jy(x,t,{eyes:[[0,'james'],[21.05,[-.95,-.05]],[21.75,[.3,-.5]],[22.65,'james'],[23.4,[-.95,-.05]],[23.9,'james']],head:-1-2*sm(t,21.8,22.0)*(1-sm(t,22.6,22.8)),x:sw(t,1)+5*sm(t,23,23.3),face:{worry:.7,brow:.2,smile:.25*sm(t,21.85,22.05)*(1-sm(t,22.6,22.9))-.2}});},{who:'ba jay mate row',cow:true});}
// ------------------------------------------------ 8. a bit
function s8(c,t){garden(c,t,[620,500,1.96],x=>{jam(x,t,{eyes:[[0,'jay'],[25.15,[.75,.1]],[25.5,'jay']],head:-1+2*Math.sin(cl((t-26.0)/.6)*Math.PI),face:{smile:.1+.35*sm(t,25.5,25.9),brow:.3}});jy(x,t,{eyes:[[0,[.5,.85]],[24.95,'james'],[27.0,[.5,.5]]],head:2-3*sm(t,24.9,25.15),face:{worry:.9-.35*sm(t,25.9,26.4),brow:.1+.3*sm(t,26.3,26.6),smile:-.2+.2*sm(t,26.6,27.1)}});});}
// ------------------------------------------------ 9. he spits in his hand and holds it out
const HD=T(0,[[27.92,.42,1]]);
function s9(c,t){const sp=Math.exp(-Math.pow((t-27.66)/.085,2));garden(c,t,[690,546,1.50],x=>{jam(x,t,{to:'hand',u:HD(t)*.999,eyes:[[0,[.6,.85]],[27.85,'jay']],head:5*sm(t,27.44,27.6)*(1-sm(t,27.74,27.95)),hx:7*sp,face:{open:.13*sp,wide:-.8*sp,smile:.3*sm(t,27.9,28.2),brow:.35*sm(t,27.9,28.1)}});
 jy(x,t,{eyes:[[0,'james'],[28.1,[.85,.75]],[28.7,'james']],head:-1+2*sm(t,28.1,28.3),chest:-2*sm(t,27.66,27.85)*(1-sm(t,28.3,28.6)),face:{worry:.6,brow:.55*sm(t,27.68,27.8)*(1-sm(t,28.4,28.7)),smile:-.25}});});}
// ------------------------------------------------ 10. and then there is a bucket
const DB={x:1300,y:950};
function s10(c,t){const u=cl((t-29.0)/.62);garden(c,t,[1142,566,1.24],x=>{mt(x,t,{eyes:[[0,[.95,.25]],[29.7,[.8,.55]]]},{x:1560,y:850,m:gm(850)});const d=down(u),p=X.p('des',t,{pose:'pail',...d,go:.6*sm(t,29.66,29.95),face:{smile:.25,brow:.35*sm(t,29.7,29.9)}});
 p.face={...p.face,...(d.face||{}),gaze:[mix(.8,.95,sm(t,29.72,29.85)),mix(.85,-.1,sm(t,29.72,29.85))]};put(x,dp,p,{...DB,m:gm(DB.y),dir:-1});},{who:'',sha:q=>{gsh(q,DB.x+20,DB.y-2,54,9);gsh(q,DB.x-34,DB.y-9,54,9);gsh(q,DB.x-(790-390)/803*gm(DB.y),DB.y,70,11,.28+.16*u);gsh(q,1594,848,36,6);gsh(q,1526,842,36,6);}});}
// ------------------------------------------------ 11. James can't write
function s11(c,t){const u=cl((t-30.40)/1.42),S0=250,at=[820,690-S0*.62];F.page(c,{front:false,line:1,cow:u,cowS:S0,cowAt:at});const q=F.partial(F.COW,u),o=sm(t,31.84,32.12);if(o>=1)return;F.fist(c,at[0]+q.tip[0]*S0+760*o*o,at[1]+q.tip[1]*S0-26*q.up+260*o);}
// ------------------------------------------------ 12. Des takes the knife off him, and washes it
function blade(S,W){const P=(u,v)=>W(520-u*1.55,1030+u*.5+v*1.5);S.poly([P(40,-9),P(118,-9),P(118,9),P(40,9)],W===0?W:(x,y)=>[x,y],'#7d5a3c');S.poly([P(118,-10),P(212,-6),P(236,4),P(205,12),P(118,10)],(x,y)=>[x,y],'#c6c9cc');const L=(Q,w,c)=>S.line(Q,(x,y)=>[x,y],w,c);L([P(128,0),P(206,3)],2.4,'#eef0f1');L([P(40,-9),P(118,-9),P(118,9),P(40,9),P(40,-9)],4.5);L([P(118,-10),P(212,-6),P(236,4),P(205,12),P(118,10)],4.5);}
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
const KNF=t=>1-sm(t,36.72,36.9)*(1-sm(t,37.0,37.18))-sm(t,37.42,37.6)*(1-sm(t,37.7,37.95));
function s14(c,t){const y=sm(t,37.90,38.02)*(1-.25*sm(t,38.5,39.1)),j=X.p('james',t,{eyes:[[0,[.9,.3]],[38.05,[-.95,-.35]]],head:1-2*sm(t,38.05,38.25),face:{smile:.1+.15*sm(t,38.2,38.5),brow:.2+.5*sm(t,38.0,38.2)}}),a=X.p('jay',t,{}),e=X.p('jenner',t,{eyes:[[0,[-.7,.75]],[38.05,[-.95,-.1]]],head:2-3*sm(t,38.05,38.2),face:{brow:.7*sm(t,38.0,38.15),worry:.15,smile:-.1}});
 const sh=y>0?sin(t*38)*.8*(1-sm(t,38.6,39.1)):0;three(c,t,[952,636,1.42],{james:j,jay:{...a,yell:y>0?mix(.5,1,y):.12+.10*sm(t,36.7,36.9),head:(a.head||0)+(y>0?-4*y+sh:2*sm(t,36.5,36.8)),chest:(a.chest||0)-1.6*y+sh*.3},jenner:{...e,knife:KNF(t)},hold:{x:0,y:4*Math.exp(-Math.pow((t-36.35)/.2,2))+sh*1.2,turn:0}});}
const SH=[s1,s2,s3,s4,s5,s6,s7,s8,s9,s10,s11,s12,s13,s14];
function frame(c,t){SH[shot(t)](c,t);}
module.exports={frame,END,wav:V.wav,CUT};if(require.main===module)S.run(module.exports);
