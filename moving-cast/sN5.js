// Episode 4, scene 5: Blossom. Jenner brings Sarah; one line on the form; Des milks; the lane; "in seven weeks"
const E=require('./ep3'),{cam,cl,mix,sm,sin,cos,K:T,put}=E,S=require('./stage'),S3=require('./set3'),{lit}=require('./light'),F=require('./form4'),{wr}=require('./wr');
const H=require('./places/hut').hut(),PF=require('./places/field'),FW=PF.wide('morning'),FC=PF.close(),LA=PF.lane();
const {jamesStool}=require('./people/jamesstool'),{jayRest}=require('./people/jayrest'),{jayForm}=require('./people/jayform'),{jenner2}=require('./people/jenner2'),{sarah}=require('./people/sarah'),{desJumper}=require('./people/desjumper'),{mateStand}=require('./people/matestand'),{desMilk,milking,fit}=require('./people/milk2'),{blossom}=require('./people/blossom'),{mother,walkTo}=require('./people/mother'),{marketMan,stride}=require('./people/marketman'),{marketBack,walkBack}=require('./people/marketback');
const js=jamesStool(),jay=jayRest(),jf=jayForm(),je=jenner2(),sa=sarah(),dj=desJumper(),ms=mateStand(),dm=desMilk(),bl=blossom(),mu=mother(),mm=marketMan(),bm=marketBack('man'),bw=marketBack('woman');
const jp5=require('./people/jaypot').jayPot(),POT5={x:1172,y:928},pot5=c=>{const m=px(906),k=m/1130,a=E.at(jp5,{...POT5,m});jp5.potAlone(c,a.T,a.s);};
const END=62.01,X=E.cast('J5',{jenner:je,jay,james:js,des:dj,mate:ms,sarah:sa},{lipk:1.45,gz:{
 jenner:{jay:[.95,.15],james:[.95,.5],sarah:[-.9,.2],rest:[.9,.1]},jay:{jenner:[.95,-.2],sarah:[.95,-.05],mate:[.5,.2],james:[-.9,.4],des:[.9,0],rest:[.9,0]},james:{jay:[.9,-.55],jenner:[.95,-.15],mate:[.9,-.2],des:[.95,-.25],sarah:[.95,-.1],rest:[.8,-.1]},
 des:{james:[.95,.35],jay:[.95,.1],mate:[.9,0],rest:[.9,.1]},mate:{james:[-.6,.5],des:[.9,0],jay:[-.4,.1],sarah:[.9,.1],rest:[.9,.1]},sarah:{jenner:[.9,-.1],jay:[.95,.1],des:[.9,.55],mate:[.9,.05],rest:[.8,.1]}}}),V=X.V;
//          1 in the door 2 he hasn't signed 3 the form 4 that tree 5 she's visiting 6 show them 7 cowpox 8 Blossom 9 sore for a week 10 the lane, and who goes by 11 at the gate 12 my aunt 13 every farm 14 how do you know 15 in seven weeks 16 the milk stops
const CUT=[0,3.50,7.46,10.16,13.44,16.40,19.60,22.42,27.60,31.58,33.34,34.84,39.42,44.62,50.94,56.42,60.44],shot=t=>{let i=0;while(i+1<CUT.length&&t>=CUT[i+1]-1e-6)i++;return i;};
// the form hangs from his far hand (the one that holds it in scene 4) until he holds it up, and again after he has drawn his line
let SHEET=false;{const f0=jay.part;jay.part=function(n,W){if(SHEET&&n==='armF'){const a=(4+3*sin(SHEET*1.7))*Math.PI/180,P=(u,v)=>{const x=u-116,y=v+4*sin(u*.02+SHEET*2.1);return W(800+x*Math.cos(a)-y*Math.sin(a),1170+x*Math.sin(a)+y*Math.cos(a));},I=(x,y)=>[x,y],q=[P(0,8),P(118,-4),P(240,6),P(250,160),P(240,318),P(120,326),P(6,316),P(-6,160)];this.poly(q,I,'#f3ebdc');this.poly([P(82,0),P(160,0),P(164,108),P(84,110)],I,'#e6dac6');this.poly([P(164,110),P(246,106),P(243,214),P(168,216)],I,'#e9decb');for(const L of[[P(82,2),P(84,322)],[P(162,2),P(166,322)],[P(-2,110),P(248,106)],[P(-4,216),P(246,214)]])this.line(L,I,5,'#c9b99f');this.line(q.concat([q[0]]),I,8,'#1a1512');}return f0.call(this,n,W);};}
// the marks the smallpox left: they have to be seen
const scars=(Q,r=7)=>(S_,W)=>{for(const [x,y,k=1]of Q){const e=(f,g)=>Array.from({length:12},(_,i)=>{const u=i/12*2*Math.PI;return[x+f*r*k*cos(u),y+g+f*r*k*.86*sin(u)];});S_.poly(e(1,0),W,'#b9714d');S_.poly(e(.66,1.8),W,'#e7a380');}};
mm.g.heads.front.after=scars([[474,212],[496,226,.8],[472,240,.9],[508,214,.7],[568,214,.9],[561,232,.7],[506,132,.9],[532,124],[552,138,.7],[486,118,.7],[522,292,.9],[498,284,.7],[546,290,.7]]);
mu.g.heads.front.after=scars([[476,244],[498,254,.8],[474,270,.8],[510,242,.7],[572,246,.9],[566,262,.7],[516,162,.9],[542,158,.8],[522,308,.9],[500,302,.7],[548,306,.6]],7.4);
// ------------------------------------------------ the hut
const px=y=>H.size(y)/1.75,SUN=[[[1920,300,'rgba(255,236,170,.16)'],[300,700,'rgba(70,24,40,.13)']]],hsh=(c,x,y,rx,ry=rx*.16,a=.34)=>S3.shade(c,x,y,rx,ry,a,'92,40,22');
const JS={x:482,y:950},JY={x:800,y:962},JE={x:1392,y:962},SA={x:1636,y:946},DE={x:1196,y:936};
function room(c,t,CM,o,draw){cam(c,...CM);H.back(c,t,o);S3.poly(c,[[1424,866],[1700,866],[1330,1080],[860,1080]],'rgba(255,226,150,.28)');
 hsh(c,420,950,26,5);hsh(c,562,950,26,5);hsh(c,500,938,24,4,.26);hsh(c,JX(t)-22,JY.y-1,42,7);hsh(c,JX(t)+34,JY.y-12,38,6);hsh(c,JE.x+16,JE.y-1,42,7);hsh(c,JE.x-36,JE.y-10,40,6);hsh(c,SA.x,SA.y-3,66,10);if(o.des){hsh(c,DE.x-54,DE.y-6,44,7);hsh(c,DE.x+34,DE.y-1,38,7);}
 hsh(c,POT5.x+58,POT5.y-38,84,9,.42);lit(c,SUN,x=>{cam(x,...CM);pot5(x);draw(x);});cam(c,...CM);H.table(c);H.front(c,t);}
const sw=(t,i)=>3.2*sin(t*(.55+.05*i)+i*1.9);
const jamesH=(x,t,o={})=>put(x,js,X.p('james',t,{pose:'lap',look:'up',leg:{N:4*sin(t*2.15),F:-3.4*sin(t*2.15+.5)},...o}),{...JS,m:px(JS.y)});
const JX=t=>t<10?JY.x:694;
const jayH=(x,t,o={})=>put(x,jay,X.p('jay',t,{pose:'rest',foot:{},x:sw(t,1),...o}),{...JY,x:JX(t),m:px(JY.y)});
const jenH=(x,t,o={})=>put(x,je,X.p('jenner',t,{pose:'hang',foot:{},x:sw(t,2),...o}),{...JE,m:px(JE.y),dir:-1});
const sarH=(x,t,o={})=>put(x,sa,X.p('sarah',t,{pose:'rest',sway:.4*sin(t*.8),...o}),{...SA,m:px(SA.y),dir:-1});
const chewJ=(t,a,b)=>{const k=sm(t,a,a+.2)*(1-sm(t,b-.2,b)),w=t*8.2;return{head:k*.9*sin(w),hy:k*1.5*Math.abs(sin(w)),face:{open:k*.05*(1+sin(w))}};};
function s1(c,t){const TK=T(0,[[1.0,.5,1],[2.9,.6,0]]);room(c,t,[1020,570,1.16],{door:0},x=>{sarH(x,t,{eyes:[[0,'jay'],[1.6,[.9,-.1]],[2.6,'jay']],face:{smile:.3}});
 jamesH(x,t,{eyes:[[0,'jenner'],[2.6,'jay']],face:{smile:.4,brow:.3}});SHEET=t+.01;jayH(x,t,{eyes:[[0,'jenner'],[.55,'sarah'],[1.1,'jenner']],chest:-2*sm(t,.25,.55)+2.5*sm(t,3.05,3.45),head:-1,face:{worry:.6,brow:.35*sm(t,.2,.45),smile:-.2}});SHEET=false;
 jenH(x,t,{to:'talk',u:TK(t)*.999,eyes:[[0,[.95,.3]],[.5,'jay'],[2.3,'james'],[2.9,'jay']],head:-2+2.5*Math.sin(cl((t-.95)/.6)*Math.PI),chest:1.5*sm(t,.9,1.3),face:{smile:.6,brow:.45*sm(t,.55,.8)}});});}
function s2(c,t){const fl=1-Math.pow(1-cl((t-3.46)/.38),2.2);room(c,t,[1090,500,1.66],{door:0},x=>{sarH(x,t,{eyes:[[0,'jay'],[4.6,[.9,.3]],[6.3,'jenner'],[7,'jay']],face:{smile:.15,brow:.3*sm(t,4.5,4.8)}});
 put(x,jf,X.p('jay',t,{pose:'show',flap:3*(1-fl)+1.2*sin(t*5)*X.on('jay',t),eyes:[[0,[-.95,-.35]],[6.35,[-.95,-.3]]],arm:{F:{u:-30*(1-fl)+3*X.on('jay',t)*sin(t*3.7),f:0}},chest:1.5*(1-fl),y:8*(1-fl),x:-24*(1-fl),head:-1,face:{worry:1,brow:-.1,smile:-.2}}),{x:JY.x+30,y:JY.y,m:px(JY.y)*1.04,dir:-1});
 jenH(x,t,{eyes:[[0,'jay'],[4.1,[.85,.05]],[5.9,'jay'],[6.9,[.85,.05]]],chest:2.5*sm(t,4.3,4.9),head:-2+4*sm(t,4.2,4.6)*(1-sm(t,5.8,6.1)),face:{smile:.5-.35*sm(t,4.9,5.3),brow:.6*sm(t,5.9,6.2),worry:.2*sm(t,5,5.4)}});});}
// one line, and his mum has signed it. he looks for the other one. there isn't one. he draws one
function s3(c,t){const TN=sm(t,8.34,8.52)-sm(t,8.52,8.72),back=t>8.52,u=cl((t-9.02)/.72)**.9;F.page(c,back?{front:false,line:u>0?u:0,turn:1-TN}:{allergies:true,turn:1-TN});c.setTransform(1,0,0,1,0,0);
 // his pencil runs along under her name, goes down and finds nothing more; he turns the sheet over and draws the line himself
 let P;if(t<8.36){const q=sm(t,7.5,7.9),d=sm(t,7.95,8.3);P=[mix(mix(880,1200,q),1500,d),mix(mix(470,452,q),980,d)];}else if(t<8.66)P=[1560+900*sm(t,8.34,8.5),1000+140*sm(t,8.34,8.5)];else{const a=F.tipLine(0);if(t<9.02){const q=sm(t,8.68,9.0);P=[mix(1900,a[0],q),mix(900,a[1],q)];}else{P=F.tipLine(u);const o=sm(t,9.80,10.12);P=[P[0]+340*o,P[1]+150*o-30*sin(Math.PI*o)];}}F.hand(c,P[0]+2*sin(t*3),P[1]);}
// Des is out already, with the jumper, and behind him comes Mate
const DR=T(.62,[[10.12,.34,1,.9]]);
function desH(x,t,o={}){const l=Math.exp(-Math.max(0,t-10.16)*7)*Math.cos(Math.max(0,t-10.16)*16);put(x,dj,X.p('des',t,{pose:'jumper',y:16*l,hold:{x:0,y:-10*l,a:0},x:sw(t,3),...o}),{...DE,m:px(DE.y)});}
const mateIn=(t,CM,o={})=>q=>{const k=sm(t,10.3,10.8);lit(q,SUN,x=>{cam(x,...CM);put(x,ms,X.p('mate',t,{pose:'point',lines:3,...o}),{x:mix(880,948,k),y:852,m:px(862)*.97});});};
function s4(c,t){const CM=[966,560,1.10];room(c,t,CM,{door:DR(t),behind:'shed',des:true,out:mateIn(t,CM,{eyes:[[0,[.9,.1]],[11.0,[-.5,.3]],[12.9,[.5,.6]]],lv:{up:.3*sm(t,10.6,10.9)}})},x=>{sarH(x,t,{eyes:[[0,[.9,0]]],head:-2*sm(t,10.5,10.8),face:{brow:.7,smile:.1}});
 jenH(x,t,{eyes:[[0,[.95,-.1]]],chest:-2.5*sm(t,10.45,10.8),head:-2,face:{brow:.8,smile:-.05}});desH(x,t,{eyes:[[0,'jay'],[11.5,'james']],face:{smile:.35,brow:.2}});
 SHEET=t+.01;jayH(x,t,{eyes:[[0,'des'],[12.2,[.9,.1]]],face:{worry:.5,smile:.1*sm(t,10.5,10.8),brow:.3}});SHEET=false;
 const q=chewJ(t,10.16,10.95);jamesH(x,t,{...q,eyes:[[0,'jenner'],[10.7,'mate']],head:q.head-2*sm(t,10.7,10.9),face:{...q.face,brow:.8*sm(t,10.75,10.95),smile:.05}});});}
function s5(c,t){const CM=[806,508,1.56];room(c,t,CM,{door:1,behind:'shed',des:true,out:mateIn(t,CM,{eyes:[[0,[.9,.1]],[14.1,[-.7,.5]],[15.4,[-.7,.45]]],head:-3*Math.sin(cl((t-14.5)/.5)*Math.PI),lv:{bloom:.7*sm(t,14.2,14.7)}})},x=>{jenH(x,t,{eyes:[[0,[.95,-.1]],[14.5,[.9,.1]]],face:{brow:.8,smile:.1}});
 desH(x,t,{eyes:[[0,'james'],[14.5,'mate'],[15.1,'james']],head:1+2*Math.sin(cl((t-13.6)/.5)*Math.PI),face:{smile:.45,brow:.3}});SHEET=t+.01;jayH(x,t,{eyes:[[0,'des'],[14.3,[.9,.0]],[15.6,'james']],face:{worry:.3,smile:.15}});SHEET=false;
 const q=chewJ(t,15.55,16.4);jamesH(x,t,{...q,eyes:[[0,'des'],[14.3,'mate'],[15.55,[.7,.5]]],head:q.head-1+3*Math.sin(cl((t-15.2)/.5)*Math.PI),face:{...q.face,brow:.45*(1-sm(t,15.3,15.6)),smile:.35*sm(t,15.2,15.5)}});});}
const SH_=T(0,[[18.5,.62,1,.85]]);
function s6(c,t){room(c,t,[1360,486,1.72],{door:1,behind:'shed',des:true,out:mateIn(t,[1360,486,1.72],{eyes:[[0,[.9,0]],[19.0,[.95,-.05]]],lv:{t}})},x=>{sarH(x,t,{to:'hand',u:SH_(t)*.999,eyes:[[0,[.9,.05]],[16.75,'jenner'],[18.5,[.5,.8]],[19.1,'jay']],head:-1+3*sm(t,18.5,18.8)*(1-sm(t,19.05,19.3)),face:{smile:.2}});
 desH(x,t,{eyes:[[0,'james']],dir:1});jenH(x,t,{eyes:[[0,[.9,.1]],[16.55,'sarah'],[17.7,'jay'],[18.9,'sarah']],head:-1+2*sm(t,17.6,17.8)*(1-sm(t,18.8,19)),face:{smile:.3,brow:.3}});});}
function s7(c,t){room(c,t,[1566,420,3.0],{door:1,behind:'shed'},x=>{jenH(x,t,{eyes:[[0,'sarah']],face:{smile:.2}});sarH(x,t,{pose:'hand',eyes:[[0,[.45,.85]],[20.3,'jay'],[21.4,[.45,.85]],[22.0,'jay']],arm:{N:{u:1.5*sin(t*1.1),f:2.5*sin(t*1.5)}},head:-1,face:{smile:.15+.25*sm(t,20.9,21.3)}});});}
// ------------------------------------------------ the field: Blossom, and Des who has known her for four minutes
const fw=y=>FW.size(y)/1.75,BO={x:1250,y:850,dir:-1},SF={x:716,y:914},gsh=(c,x,y,rx,ry=rx*.16,a=.32)=>S3.shade(c,x,y,rx,ry,a,'40,90,20');
function field(c,t,CM,draw,o={}){const m=fw(BO.y);cam(c,...CM);FW.back(c,t,{stool:false});gsh(c,BO.x+40,BO.y-4,420,26,.30);gsh(c,BO.x+168,BO.y+50,150,15,.28);if(o.sha)o.sha(c);lit(c,FW.light,x=>{cam(x,...CM);const q=milking(t,o.k===undefined?1:o.k),B={...BO,m};
  E.put(x,bl,{breath:.5+.5*sin(t*.9),milk:q.cow,tail:0,...o.cow},B);if(!o.noDes)put(x,dm,{...X.p('des',t,o.des||{}),...q,face:{...q.face,...X.p('des',t,o.des||{}).face},pose:'milk',...o.dp},fit(B));draw(x);});cam(c,...CM);FW.front(c,t);}
const cowP=(t,o={})=>({look:'side',chew:1,t,face:{gaze:[.85,.1]},head:1.2*sin(t*.7),...o});
const sarF=(x,t,o={},at={})=>put(x,sa,X.p('sarah',t,{pose:'rest',sway:.5*sin(t*.9),...o}),{...SF,m:fw(SF.y),...at});
function s8(c,t){field(c,t,[1000,590,1.20],x=>{sarF(x,t,{eyes:[[0,[.9,0]],[23.5,[.95,.35]],[26.2,[.95,.45]]],head:-1+2*sm(t,23.5,23.8),face:{smile:.3,brow:.25*sm(t,26.2,26.5)}});},{sha:q=>gsh(q,SF.x,SF.y-3,62,10),cow:cowP(t,{look:'side',lookTo:'look',lu:sm(t,26.0,26.5)*(1-sm(t,27.3,27.6))}),des:{face:{smile:.5}}});}
function s9(c,t){const sh=T(0,[[29.35,.5,1],[31.0,.5,0]]);field(c,t,[1100,552,1.64],x=>{sarF(x,t,{to:'shrug',u:sh(t)*.999,eyes:[[0,[.95,.45]],[29.2,[.8,-.1]],[30.3,[.95,.45]]],head:-1,face:{smile:.15,brow:.35*sm(t,29.3,29.6)}},{x:880});},{sha:q=>gsh(q,880,SF.y-3,62,10),cow:cowP(t),des:{face:{smile:.35}}});}
// ------------------------------------------------ the lane: people going home from market
const lm=y=>LA.size(y)/1.75,lsh=(c,x,y,rx,ry=rx*.16,a=.30)=>S3.shade(c,x,y,rx,ry,a,'150,92,40');
const MO={x:1130,y:770},MM={y:736},STEP=.56;
function lane(c,t,CM,draw,o={}){cam(c,...CM);LA.back(c,t,{});
 // two of them are on their way up the road already
 const far=Math.max(0,t-31.58),w=far/.52,u=cl(far/13),fy=mix(664,560,u),fx=mix(560,270,u),fm=lm(fy)*mix(1,.82,u);
 if(o.gone!==undefined){const t0=o.gone,mt=Math.max(0,t-t0),d=185*lm(MM.y)/mm.mu,i=Math.min(12,Math.floor(mt/.5)),q=stride(cl(mt/.5-i),185),manx=1085+i*d;if(t0)lsh(c,manx+(q.x||0)*.25,MM.y-2,48,7);   // they have gone on: he walks out of the picture, she is ahead of him
  lit(c,LA.light,x=>{cam(x,...CM);if(t0)put(x,mm,{pose:'hang',breath:.5+.5*sin(t*1.3),hang:4*sin(t*5.4),...q,head:-1,face:{smile:.3,gaze:[.9,.1],lid:0}},{x:manx,y:MM.y,m:lm(MM.y),dir:1});draw(x);});cam(c,...CM);LA.front(c,t);return;}
 const n=4,s=walkTo(cl((t-31.0)/STEP,0,n),n),mx=MO.x+s.X*lm(MO.y)/mu.mu,mt=Math.max(0,t-31.3),d=150*lm(MM.y)/mm.mu,i=Math.min(5,Math.floor(mt/.6)),q=i<5?stride(cl(mt/.6-i),150):{x:0,y:0,foot:{}},manx=742+i*d;
 lsh(c,mx,MO.y-2,54,8);lsh(c,manx+(q.x||0)*.25,MM.y-2,48,7);
 lit(c,LA.light,x=>{cam(x,...CM);
  put(x,mm,{pose:'hang',breath:.5+.5*sin(t*1.3),hang:4*sin(t*5.2)*(i<5?1:Math.exp(-(mt-3)*2)),...q,head:-1,face:{smile:.3,gaze:i<5?[.9,.1]:[.9,.25],lid:sm(sin(t*1.1+1),.985,1)}},{x:manx,y:MM.y,m:lm(MM.y),dir:1});
  put(x,mu,{pose:'far',shift:cl((t-33.6)/1.9),breath:.5+.5*sin(t*1.5),...s.p,face:{smile:.5,gaze:t>34.05?[-.8,.15]:[1,.1],lid:sm(sin(t*1.25),.985,1)}},{x:mx,y:MO.y,m:lm(MO.y),dir:1});
  draw(x);});cam(c,...CM);LA.front(c,t);}
const G={jay:{x:204,y:936},mate:{x:388,y:914},sarah:{x:578,y:930}};
const gJay=(x,t,o={})=>put(x,jay,X.p('jay',t,{pose:'rest',foot:{},x:sw(t,1),...o}),{...G.jay,m:lm(G.jay.y)*.96});
const gMate=(x,t,o={})=>put(x,ms,X.p('mate',t,{pose:'point',lines:5,...o}),{...G.mate,m:lm(G.mate.y)*.94});
const gSar=(x,t,o={})=>put(x,sa,X.p('sarah',t,{pose:'rest',...o}),{...G.sarah,m:lm(G.sarah.y)*.96,dir:-1});
const ROAD=[1,-.02];
function s10(c,t){lane(c,t,[826,566,1.20],x=>{gMate(x,t,{eyes:[[0,ROAD],[34,[.95,.05]]],lv:{droop:.3}});gJay(x,t,{eyes:[[0,ROAD],[33.3,[.95,-.05]],[35.1,ROAD]],face:{worry:.55,brow:.3,smile:-.2},head:-1});
 gSar(x,t,{eyes:[[0,[-.6,.0]],[33.6,[.9,.1]],[36.1,[-.4,.1]]],head:2*sm(t,33.6,33.9),face:{smile:.1}});});}
const s10b=(c,t)=>lane(c,t,[1030,462,4.5],()=>{});   // their faces: that is what it does to the ones who live
function s11(c,t){lane(c,t,[460,492,2.2],x=>{gMate(x,t,{eyes:[[0,ROAD],[36.7,'sarah'],[38.2,[-.6,.1]]],head:-1,lv:{droop:.55},face:{}});gJay(x,t,{eyes:[[0,'sarah'],[36.9,'mate'],[38.9,ROAD]],head:-1+2*sm(t,38.85,39.1),face:{worry:.5+.4*sm(t,38,38.4),brow:.2,smile:-.3}});
 gSar(x,t,{eyes:[[0,[-.6,.0]],[34.9,'jay'],[36.1,[.9,.05]],[38.7,[.6,.7]]],head:2*Math.exp(-Math.pow((t-35.15)/.16,2))+3*sm(t,38.7,39.0),face:{smile:.1-.25*sm(t,36.0,36.5),worry:.2+.2*sm(t,36,36.5)}});},{gone:0});}
function s12(c,t){lane(c,t,[634,552,1.52],x=>{gMate(x,t,{...wr(t,41.0,43.6,5),eyes:[[0,'sarah'],[41.0,[.6,.95]],[43.7,'sarah']]});gJay(x,t,{eyes:[[0,'sarah'],[43.2,[.95,-.1]],[43.9,'sarah']],head:-1+2*Math.sin(cl((t-41.2)/.7)*Math.PI),face:{worry:.45,brow:.15+.35*sm(t,42.9,43.2),smile:-.1}});
 gSar(x,t,{eyes:[[0,'jay'],[41.2,[.9,-.1]],[42.6,'jay']],arm:{N:{u:4*X.on('sarah',t)*sin(t*1.9),f:-16*sm(t,40.2,40.6)*(1-sm(t,42.0,42.5))}},face:{smile:.3,brow:.3*sm(t,42.9,43.2)}});},{gone:39.1});}
// ------------------------------------------------ the field again: Jenner, James on the milking stool, Jayden
const fc=y=>FC.size(y)/1.75,DAYF=[[[960,0,'rgba(255,250,206,.12)'],[960,1080,'rgba(60,120,30,.12)']]],CJ={x:336,y:1004},CS={x:920,y:1000},CY={x:1380,y:1000};
function fclose(c,t,CM,draw){cam(c,...CM);FC.back(c,t,{morning:true});gsh(c,CJ.x-16,CJ.y-1,56,9);gsh(c,CJ.x+50,CJ.y-13,54,8);gsh(c,CY.x+22,CY.y-1,52,8);gsh(c,CY.x-42,CY.y-14,48,7);gsh(c,CS.x-80,CS.y,36,6);gsh(c,CS.x+104,CS.y,36,6);gsh(c,CS.x+20,CS.y-16,90,9,.24);lit(c,DAYF,x=>{cam(x,...CM);draw(x);});cam(c,...CM);FC.front(c,t);}
const cJen=(x,t,o={})=>put(x,je,X.p('jenner',t,{pose:'hang',foot:{},x:sw(t,2),...o}),{...CJ,m:fc(CJ.y)});
const cJay=(x,t,o={})=>put(x,jay,X.p('jay',t,{pose:'rest',foot:{},x:sw(t,1),...o}),{...CY,m:fc(CY.y),dir:-1});
const cJam=(x,t,o={})=>put(x,js,X.p('james',t,{pose:'lap',look:'up',leg:{N:4*sin(t*1.9),F:-3.4*sin(t*1.9+.5)},...o}),{...CS,m:fc(CS.y)});
const TJ=T(0,[[46.9,.5,1],[49.0,.6,0],[54.75,.45,1],[56.4,.5,0]]);
function s13(c,t){fclose(c,t,[892,560,1.14],x=>{const q=chewJ(t,47.2,48.4);cJam(x,t,{...q,eyes:[[0,[-.6,-.75]],[46.8,[.7,.5]],[49.2,[-.6,-.75]]],face:{...q.face,smile:.3}});cJay(x,t,{eyes:[[0,'jenner'],[49.9,[.9,.3]],[50.6,'jenner']],head:-1,face:{worry:.5,brow:.1,smile:-.2}});
 cJen(x,t,{to:'talk',u:TJ(t)*.999,eyes:[[0,'jay'],[46.3,[.7,-.35]],[47.4,'jay'],[49.3,[.8,.5]],[50.2,'jay']],head:-1+2*sm(t,49.2,49.5)*(1-sm(t,50.1,50.4)),face:{smile:.5-.3*sm(t,49.3,49.7),brow:.4}});});}
function s14(c,t){fclose(c,t,[866,452,1.48],x=>{cJam(x,t,{eyes:[[0,[.9,-.5]],[52.9,[-.6,-.8]],[55.4,[.85,-.55]]],face:{smile:.2,brow:.3*sm(t,54.9,55.2)}});cJay(x,t,{to:'open',u:T(0,[[51.1,.4,1],[52.6,.5,0]])(t)*.999,eyes:[[0,'jenner'],[55.0,[.95,.6]],[55.9,'jenner']],head:-1+3*sm(t,55,55.25)*(1-sm(t,55.85,56.1)),face:{worry:.55+.3*sm(t,54,54.4),brow:.25,smile:-.25}});
 cJen(x,t,{to:'talk',u:TJ(t)*.999,eyes:[[0,'jay'],[54.6,[.9,.55]],[55.5,'jay']],head:-1+3*Math.sin(cl((t-53.1)/.55)*Math.PI),face:{smile:.3,brow:.5}});});}
// he is still smiling. he looks at Blossom
const WJ={x:300,y:936},WS={x:520,y:960},WY={x:716,y:930};
function s15(c,t){field(c,t,[642,610,1.56],x=>{const m=fw(WJ.y);put(x,je,X.p('jenner',t,{pose:'hang',foot:{},x:sw(t,2),eyes:[[0,[.95,.1]],[57.0,[1,-.05]],[58.9,[.9,.35]],[60.0,[1,-.05]]],head:-2,chest:1.2*sm(t,57.2,57.7),face:{smile:.45-.12*sm(t,59.5,60),brow:.35}}),{...WJ,m});
  put(x,jay,X.p('jay',t,{pose:'rest',foot:{},x:sw(t,1),eyes:[[0,[.95,-.1]],[57.5,[.95,-.15]],[59.7,[.9,.3]]],head:-1,chest:-2.5*sm(t,59.4,59.8),face:{worry:.6+.4*sm(t,59.4,59.7),brow:.2+.4*sm(t,59.4,59.7),smile:-.35}}),{...WY,m:fw(WY.y),dir:-1});
  put(x,js,X.p('james',t,{pose:'lap',look:'up',leg:{N:4*sin(t*1.9)*(1-sm(t,59.4,59.8)),F:-3.4*sin(t*1.9+.5)*(1-sm(t,59.4,59.8))},eyes:[[0,[.95,-.1]],[57.5,[-.7,-.7]]],face:{smile:.2-.4*sm(t,59.5,59.9)}}),{...WS,m:fw(WS.y)});},
 {sha:q=>{gsh(q,WJ.x,WJ.y-4,54,8);gsh(q,WY.x,WY.y-4,48,8);gsh(q,WS.x,WS.y-6,70,8);},cow:cowP(t,{lookTo:'look',lu:sm(t,57.0,57.5)}),noDes:true});}
function s16(c,t){const k=1-sm(t,60.5,60.8),up=sm(t,60.95,61.4);field(c,t,[1320,640,2.5],()=>{},{k,dp:{look:'milk',lookTo:'stop',lu:up},cow:cowP(t,{look:'look',chew:k}),des:{still:up,face:{gaze:[.9,-.1],worry:.9*up,smile:.35*(1-up)-.3*up,brow:.5*up}}});}
const SH=[s1,s2,s3,s4,s5,s6,s7,s8,s9,s10,s10b,s11,s12,s13,s14,s15,s16];
function frame(c,t){SH[shot(t)](c,t);}
module.exports={frame,END,wav:V.wav,CUT};if(require.main===module)S.run(module.exports);
