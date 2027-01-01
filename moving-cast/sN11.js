// Episode 4, scene 11: Wrong door. The hut in winter, a letter, three heads round the door; London 1802, the print with the cows, Des's own hand, and a pat on the arm
const E=require('./ep3'),{cam,cl,mix,sm,sin,cos,K:T,put}=E,S=require('./stage'),S3=require('./set3'),{lit}=require('./light'),{words}=require('./ep3s11');
const HU=require('./places/hut').hut(),HW=require('./places/hut4').winter(),LP=require('./places/london'),LW=LP.wide(),LC=LP.close();
const {desDoor}=require('./people/desdoor'),{des:desStand}=require('./people/desstand'),{desOwnHand}=require('./people/desownhand'),{desForehead,feel}=require('./people/desforehead'),{jayRest}=require('./people/jayrest'),{mateStand}=require('./people/matestand'),{mateCloak}=require('./people/matecloak'),{jennerLetter}=require('./people/jennerletter'),{woman1802,pat}=require('./people/woman1802'),{person,life}=require('./people/crowd1802');
const dd=desDoor(),ds=desStand(),dh=desOwnHand(),df=desForehead(),jay=jayRest(),mate=mateStand(),mc=mateCloak(),jl=jennerLetter(),wo=woman1802();
const END=36.69,X=E.cast('J11',{des:ds,jay:jay,jenner:jl,woman:wo,mate:mate},{lipk:1.45,gz:{des:{jay:[.9,.25],woman:[.9,.15],rest:[.8,.05]},jay:{des:[.95,-.25],jenner:[.9,.15],woman:[.9,-.05],rest:[.8,.1]},jenner:{rest:[.3,.9]},woman:{jay:[.95,.05],des:[.98,-.1],rest:[.9,0]},mate:{jenner:[.95,.1],des:[.95,-.2],woman:[.95,0],jay:[.9,0],rest:[.9,0]}}}),V=X.V;
//          1 home 2 three heads 3 he turns it over 4 the door shuts 5 London 6 his own hand 7 the same cow (then the print, close: time put in, see the end) 8 his forehead 9 had it done 10 the pat
const CUT=[0,5.25,9.98,14.74,16.92,20.18,22.76,26.28,28.72,31.72],shot=t=>{let i=0;while(i+1<CUT.length&&t>=CUT[i+1]-1e-6)i++;return i;};
const px=(A,y)=>A.size(y)/1.75;
const hsd=(c,x,y,rx,ry=rx*.16,a=.34)=>S3.shade(c,x,y,rx,ry,a,'92,40,22'),wsd=(c,x,y,rx,ry=rx*.16,a=.30)=>S3.shade(c,x,y,rx,ry,a,'44,30,40'),lsd=(c,x,y,rx,ry=rx*.15,a=.30)=>S3.shade(c,x,y,rx,ry,a,'50,34,52');
const ppl=(c,L,CM,f)=>{lit(c,L,x=>{cam(x,...CM);f(x);});cam(c,...CM);};
// ------------------------------------------------ 1. home. after you
const SUN=[[[1920,300,'rgba(255,236,170,.16)'],[300,700,'rgba(70,24,40,.13)']]];
function s1(c,t){const CM=[850,575,1.36];cam(c,...CM);HU.back(c,t,{door:1,behind:'shed'});S3.poly(c,[[1424,866],[1700,866],[1330,1080],[860,1080]],'rgba(255,226,150,.28)');hsd(c,352,931,58,9);hsd(c,1215,941,56,9);hsd(c,1462,962,52,8);
 const st=sm(t,4.86,5.3);ppl(c,SUN,CM,x=>{
  put(x,dd,X.p('des',t,{pose:'door',eyes:[[0,[.95,.1]],[.9,'jay'],[2.9,'jay']],head:-1+3*sm(t,1.15,1.4)*(1-sm(t,2.7,3.0)),chest:1.5*sm(t,1.15,1.5)*(1-sm(t,2.7,3.1)),face:{smile:.25,brow:.15}}),{x:377,y:930,m:px(HU,930),dir:1});
  put(x,mate,X.p('mate',t,{pose:'hang',eyes:[[0,[.9,.1]],[1.5,[.95,0]],[3.4,[.8,.1]]],lv:{droop:.2},head:2}),{x:1462,y:962,m:px(HU,962)*.98,dir:-1});
  put(x,jay,X.p('jay',t,{pose:'rest',foot:st>0?{F:[150*st,-70*Math.sin(Math.PI*Math.min(1,st*.9)),-8*st]}:{},x:3*sin(t*.9)*(1-st)+46*st,eyes:[[0,[.95,.1]],[1.5,'des'],[2.95,[.75,.75]],[3.9,'des'],[4.75,[.9,.15]]],head:3+2*sm(t,2.95,3.3)*(1-sm(t,3.9,4.2)),chest:2*st,hy:4*sm(t,4.5,4.9),face:{worry:.9,smile:-.3}}),{x:1215,y:940,m:px(HU,940),dir:-1});});HU.table(c);HU.front(c,t);}
// ------------------------------------------------ the hut, a winter later
const JX=412,JY=946,JM=px(HW,JY);
const winter=(c,t,CM,o,jo)=>{cam(c,...CM);HW.back(c,t,o);wsd(c,JX+30,JY-12,64,9);wsd(c,JX-70,JY+1,56,8);ppl(c,HW.light,CM,x=>{put(x,jl,X.p('jenner',t,{pose:'letter',...jo}),{x:JX,y:JY,m:JM,dir:-1});});HW.table(c);HW.front(c,t);};
// three heads round the edge of the door. everybody stands beside the opening and leans in from the feet
const PK={des:[1182,852,19,ds],jay:[1190,884,26,jay],mate:[1206,1012,31,mate]},IN={des:6.02,jay:6.22,mate:6.44},LEAN={};for(const k in IN)LEAN[k]=T(0,[[IN[k],.34,1,.8]]);
function heads(c,t,o={}){for(const k of['des','jay','mate']){const [x,y,a,P]=PK[k],u=o.u===undefined?LEAN[k](t):o.u,m=px(HW,852),X_=x+110*(1-cl(u)),q={des:{pose:'hang',look:'hat'},jay:{pose:'rest',foot:{}},mate:{pose:'hang'}}[k];c.save();c.translate(x,y);c.rotate(-(a*u+(o[k+'A']||0))*Math.PI/180);c.translate(-x,-y);put(c,P,X.p(k,t,{...q,...(o[k]||{})}),{x:X_,y,m,dir:-1});c.restore();}}
const DOOR=T(0,[[5.5,.55,1,.9]]);
// Des and Mate look at the letter; Jayden looks up at Des when it comes to the cuckoos
function s2(c,t){const q=sm(t,9.3,9.5);winter(c,t,[668,565,1.42],{door:DOOR(t),behind:'shed',out:x=>heads(x,t,{desA:2*Math.exp(-Math.pow((t-7.0)/.25,2)),
  des:{eyes:[[0,[.9,.35]],[7.6,[.95,.15]],[9.5,[.5,.9]]],face:{brow:.15+.2*q,worry:.2}},jay:{eyes:[[0,[.95,.1]],[7.0,[.3,-.9]],[7.5,[.95,.1]],[9.4,[.2,-.95]]],face:{worry:.9,smile:-.2}},mate:{eyes:[[0,[.95,-.2]],[7.1,[.3,-.9]],[7.9,[.95,-.15]]],head:-3*sm(t,8.7,9.0),lv:{droop:.1}}})},
 {eyes:[[0,[.3,.9]],[7.9,[.35,.7]],[8.68,[.95,.05]],[9.5,[.3,.9]]],head:2.5*sin(t*.6)-7*sm(t,8.6,8.9)*(1-sm(t,9.45,9.75)),chest:1.2*sm(t,6.6,7.1),letter:{x:0,y:3*sin(t*.9)-5*sm(t,6.7,7.1),r:.8*sin(t*.7)}});}
// ------------------------------------------------ 3. he turns it over, in case there's more
const TURN=T(0,[[11.74,.56,1]]);
function s3(c,t){const w=sm(t,12.34,12.5)*(1-sm(t,14.3,14.45)),up=sm(t,12.62,12.92)*(1-sm(t,14.05,14.4)),cr=sm(t,11.85,12.25),b=sm(t,13.3,13.5);winter(c,t,[680,530,1.96],{door:1,behind:'shed',out:x=>heads(x,t,{u:1,desA:1.6*cr,jayA:2.2*cr,mateA:2.6*cr,
  des:{eyes:[[0,[.9,.3]],[12.45,[.75,.0]],[13.35,[.25,.95]]],head:2*cr+3*b,face:{brow:.15+.35*cr*(1-b),worry:.3*b}},jay:{eyes:[[0,[.95,.1]],[13.55,[.4,.9]],[14.3,[.9,.15]]],head:3*sm(t,13.5,13.8)*(1-sm(t,14.25,14.5)),face:{worry:.8+.2*b,smile:-.25,brow:.2*cr*(1-b)}},mate:{eyes:[[0,[.95,-.15]],[13.45,[.25,-.95]]],head:-3*sm(t,13.4,13.7),lv:{droop:.1+.3*b}}})},
 {eyes:[[0,[.3,.9]],[10.3,[.5,.5]],[11.0,[.3,.9]],[12.56,[.8,.05]],[14.1,[.3,.9]]],turn:TURN(t),wide:w,head:2*sin(t*.6)*(1-up)-12*up+3*sm(t,11.5,11.7)*(1-sm(t,12.5,12.7)),chest:-1.5*up,face:{worry:.25*up},letter:{x:6*up,y:2*sin(t*.9)-10*sm(t,11.5,11.8)*(1-sm(t,12.5,12.8))+6*up,r:.8*sin(t*.7)}});}
// ------------------------------------------------ 4. Des shuts the door: only his arm is still to be seen, its fist goes along with the edge of the leaf
const SHUT=t=>.56*(1-sm(t,14.58,15.3)),EDGE=d=>{const a=d*134.7,q=a*Math.PI/180;return mix(831,792,sm(a,45,112))+253*cos(q)*(1+.13*sin(q));};
const UPL=t=>sm(t,15.34,15.52)*(1-sm(t,16.15,16.45));
function s4(c,t){const d=SHUT(t),u=UPL(t);winter(c,t,[930,556,1.06],{door:d<.006?0:d,behind:'shed',out:x=>{x.save();x.beginPath();x.rect(700,387,420,270);x.clip();put(x,dd,X.p('des',t,{pose:'door',still:1}),{x:EDGE(d)+206,y:852,m:px(HW,852),dir:-1});x.restore();}},{turn:1,eyes:[[0,[.3,.9]],[15.33,[.9,-.3]],[16.1,[.3,.9]]],head:-10*u,chest:-1.5*u,face:{brow:.3*u}});}
// ------------------------------------------------ London
const CR=[[0,96,930],[6,214,908],[3,372,922],[5,492,900],[2,606,934]];
function crowd(x,A,t,o={}){for(const [i,X_,y]of (o.L||CR))put(x,person(i),life(i,t,{look:o.look,side:1}),{x:X_,y,m:px(A,y)});}
// everybody has one place in London, from the first picture to the last: the woman at the window, Jayden an arm's length away (she pats it later), the dark door with the copper one in it, Mate, Des
const WX={woman:[778,960],jay:[778+.695*px(LW,958),958],mate:[1290,922],des:[1498,975]};
function london(c,t,CM,o){cam(c,...CM);LW.back(c,t,{copper:o.copper??.55});for(const [,X_,y]of CR)lsd(c,X_,y+2,40,6);for(const k in WX)lsd(c,WX[k][0],WX[k][1]+1,k==='mate'?56:54,8);ppl(c,LW.light,CM,x=>{crowd(x,LW,t,{look:o.look});const at=(k,d)=>({x:WX[k][0],y:WX[k][1],m:px(LW,WX[k][1]),dir:d});
  put(x,mc,X.p('mate',t,{pose:'cloak',...o.mate}),at('mate',1));{const p=X.p('jay',t,{pose:'rest',foot:{},...o.jay});if(o.stop&&t>o.stop-.15)p.face.lid=0;put(x,jay,p,at('jay',o.jd||-1));}{const p=X.p('woman',t,{pose:'rest',...o.woman});put(x,wo,o.pat===undefined?p:E.add(p,pat(t-o.pat)),at('woman',1));}
  // the hands feel their way; when it moos they stop where they are
  if(o.feel){const f=feel(Math.min(t,o.stop??99)),p=X.p('des',t,{pose:'feel',...o.feel});delete f.face;put(x,df,E.add(p,f),at('des',1));}else if(o.own)put(x,dh,X.p('des',t,o.own),at('des',1));else put(x,ds,X.p('des',t,{pose:'hang',look:'hat',...o.des}),at('des',-1));});LW.front(c,t);}
const UP=T(0,[[17.4,.4,1]]);
function s5(c,t){const g=sm(t,19.1,19.45);london(c,t,[960,540,1],{woman:{to:'point',u:UP(t),eyes:[[0,'jay'],[18.75,[.95,-.3]],[19.5,'jay']],arm:{F:{u:-3*sin((t-17.8)*5)*sm(t,17.8,18)*(1-sm(t,18.6,18.8))-9*g,f:3*g}},chest:2*sm(t,17.3,17.7),face:{brow:.3+.2*g,worry:.2}},
 jay:{eyes:[[0,[.9,-.35]],[17.5,'woman'],[18.85,[.95,-.6]],[19.5,'woman']],x:3*sin(t*.9),chest:-2.2*sm(t,19.15,19.5),head:-2*sm(t,19.15,19.5),face:{worry:.5+.4*sm(t,19.1,19.3),brow:.15}},
 mate:{eyes:[[0,[-.95,-.3]],[17.6,[-.9,.1]],[19.4,[-.95,-.35]]],lv:{droop:.15+.35*sm(t,19.1,19.6)},x:6*sin(t*.6)},des:{eyes:[[0,[.9,-.1]],[17.6,[.95,.1]],[19.55,[.3,1]]],head:5*sm(t,19.55,19.85),face:{worry:.3,brow:.1}}});}
// ------------------------------------------------ 6. three small round scars. he has turned to the light, to see them better
const OWN=T(0,[[20.22,.66,1]]);
function s6(c,t){const o=OWN(t),ask=sm(t,21.1,21.3);london(c,t,[1228,412,1.92],{jd:1,own:{pose:'hang',to:'own',u:o,eyes:[[0,[.9,.6]],[20.5,[1,.3]],[22.1,[.55,-.05]],[22.5,[1,.3]]],head:2-1.5*ask,chest:1.2*o,arm:{F:{h:7*sin((t-20.75)*2.6)*sm(t,20.75,21)*(1-sm(t,22.0,22.3)),u:1.5*sin(t*1.2)*o}},face:{worry:.55,brow:.15+.15*ask}},
 woman:{eyes:[[0,[.95,.0]],[20.7,[1,-.25]],[21.6,[1,-.05]]],chest:2.5*sm(t,20.7,21.2),head:-2*sm(t,20.7,21.1),face:{brow:.15}},jay:{eyes:[[0,[.9,.1]],[20.6,[.95,-.35]],[21.5,[.95,-.15]]],x:10*sm(t,20.6,21),chest:2*sm(t,20.6,21),head:-3*sm(t,20.6,20.9),face:{worry:.6}},mate:{eyes:[[0,[.9,0]],[20.55,[1,-.45]]],chest:2*sm(t,20.6,21),head:-3*sm(t,20.55,20.9),lv:{droop:.15}}});}
// ------------------------------------------------ 7. would it be the same cow? she hasn't thought about that
// then he looks at the print again, and his hand goes up to the brim of his hat
{const q=ds.g.poses.hatoff.front;ds.g.poses.brim={back:[],front:[q[0],{...q[1],part:'offF',stiff:[]}]};}
const BRIM=t=>cl((t-26.14)/.44);
function s7(c,t){const th=sm(t,25.95,26.1),lk=sm(t,26.2,26.42);london(c,t,[1130,520,1.42],{jd:1,woman:{eyes:[[0,'des'],[25.0,'des'],[25.98,[.35,-.9]]],head:3*Math.exp(-Math.pow((t-23.3)/.16,2))+2*Math.exp(-Math.pow((t-23.75)/.16,2))-3*th,face:{brow:.1+.35*th,lid:.06}},
 jay:{eyes:[[0,'woman'],[22.8,[-.95,-.05]],[24.5,[.95,-.35]],[26.05,[-.95,-.1]]],x:3*sin(t*.9),face:{worry:.55,brow:.15*sm(t,25.9,26.1)}},mate:{eyes:[[0,[-.9,0]],[24.6,[.95,-.4]]],x:6*sin(t*.6),lv:{droop:.15}},
 des:{to:'brim',u:BRIM(t),eyes:[[0,'woman'],[24.3,[.35,.95]],[24.75,'woman'],[26.14,[1,-.55]]],head:3*Math.exp(-Math.pow((t-24.3)/.28,2))-4*lk,chest:2*sm(t,24.7,25.1)+1*lk,x:8*sm(t,24.7,25.2)+6*lk,face:{worry:.5+.3*lk,brow:.12+.2*sm(t,25.3,25.6)+.35*lk}}});}
// ------------------------------------------------ the print in the window, close: that is what he sees
function print_(c,t){cam(c,840,194,4.0);LC.back(c,t,{copper:.2});}
// ------------------------------------------------ 8. his forehead, both sides
const MOO=27.34;
// everybody has something to look at. then there is a moo, and everybody looks at Des
function s8(c,t){const m=sm(t,MOO+.16,MOO+.4);london(c,t,[1130,505,1.45],{jd:1,look:MOO+.22,stop:MOO+.05,copper:.55+.06*sm(t,MOO-.1,MOO+.15)-.04*sm(t,MOO+.5,MOO+1),
 woman:{eyes:[[0,[.35,-.9]],[MOO+.2,[1,-.12]]],head:-3+3*m,face:{brow:.4-.1*m,open:.14*m}},jay:{eyes:[[0,[-.95,-.1]],[26.62,[.95,-.35]],[MOO+.16,[1,-.45]]],head:-2*m,x:3*sin(t*.9)-10*m,chest:-2*m,face:{worry:.55+.35*m,brow:.15+.3*m}},mate:{eyes:[[0,[.95,-.4]],[26.7,[-.95,-.3]],[MOO+.24,[1,-.5]]],head:-2*m,x:-8*m,lv:{droop:.1,kick:0}},
 feel:{eyes:[[0,[-.3,-.75]],[26.9,[.35,-.8]],[MOO+.45,[.95,.0]],[MOO+.98,[-.95,.15]]],face:{worry:.5,brow:.2+.3*sm(t,MOO+.1,MOO+.3)}}});}
// ------------------------------------------------ 9. have you had it done, love? behind them Des goes on feeling
const MW=t=>({eyes:[[0,'jay'],[29.0,'woman'],[30.55,'jay'],[32.0,'woman'],[33.4,[-.9,.5]],[35.0,'jay']],x:6*sin(t*.6),lv:{droop:.12}});   // Mate stays where she stood, between him and Des
function s9(c,t){const no=t>30.55&&t<31.3?4.5*sin((t-30.6)*17)*(1-sm(t,30.95,31.3)):0;london(c,t,[1112,455,1.98],{jd:-1,mate:MW(t),woman:{eyes:[[0,'jay'],[29.9,[.95,.35]],[30.3,'jay']],head:2*sm(t,28.9,29.3),chest:1.8*sm(t,28.7,29.2),face:{smile:.25*sm(t,29.0,29.5),worry:.35,brow:.2}},
 jay:{eyes:[[0,[-.95,-.35]],[28.95,'woman'],[30.5,[.55,.5]],[31.1,'woman']],head:no,x:3*sin(t*.9),face:{worry:.45,brow:.15*sm(t,29.0,29.2),smile:-.1}},feel:{eyes:[[0,[.3,-.9]],[29.6,[-.4,-.85]],[30.9,[.3,-.9]]],face:{worry:.5}}});}
// ------------------------------------------------ 10. good boy. she pats his arm, and he looks at where she patted it
const PT=T(0,[[32.80,.46,1],[34.62,.5,0]]);
function s10(c,t){const lk=sm(t,33.45,33.7)*(1-sm(t,34.75,35.0)),end=sm(t,35.9,36.15);london(c,t,[1014,435,2.70],{jd:-1,mate:MW(t),pat:33.27,woman:{to:'pat',u:PT(t),eyes:[[0,'jay'],[32.9,[.85,.6]],[33.5,'jay'],[35.6,[.8,-.25]],[36.1,'jay']],head:2.5*Math.exp(-Math.pow((t-31.98)/.16,2))+1.5,chest:2+1.2*PT(t),arm:{F:{x:0,y:22}},face:{smile:.55,brow:.15+.3*sm(t,35.55,35.75),worry:.15}},
 jay:{eyes:[[0,'woman'],[33.38,[.6,.95]],[34.78,[.95,-.05]],[36.0,[.6,.95]]],head:5*lk+2.5*end,chest:-.8*PT(t),x:2.5*Math.exp(-Math.pow((t-33.3)/.12,2)),face:{worry:.5-.2*lk,brow:.12+.12*lk,smile:-.05+.1*end}}});}
const SH=[s1,s2,s3,s4,s5,s6,s7,s8,s9,s10];
// time put in (ins in lips/talk.json): shot 7 goes on till 26.67, then the print till 27.50. shots 8 to 10 run on the old times, 26 frames later
const I7=26/24,P0=640/24,P1=660/24;
function frame(c,u){if(u<P0-1e-6){const t=u;(t>=CUT[7]-1e-6?s7:SH[shot(t)])(c,t);if(t>5.3&&t<8.7)words(c,t,5.4,8.4,'One year later');if(t>13.4&&t<16.92)words(c,t,13.5,16.92,'Jenner tried it on more children, and wrote a book.',{size:64});if(t>=16.92&&t<20)words(c,t,16.97,19.9,'London, 1802',{y:1040});return;}
 if(u<P1-1e-6)return print_(c,u);const t=u-I7;SH[Math.max(7,shot(t))](c,t);}
module.exports={frame,END:END+I7,wav:V.wav,CUT:[...CUT.slice(0,7),P0,P1,CUT[8]+I7,CUT[9]+I7]};if(require.main===module)S.run(module.exports);
