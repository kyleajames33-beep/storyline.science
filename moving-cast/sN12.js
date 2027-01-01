// Episode 4, scene 12: Two at a time. The hold of a ship on the Atlantic, 1803: boys in hammocks, four boys on a box, a form that gets folded up again, and two hands
const E=require('./ep3'),{cam,cl,mix,sm,sin,cos,K:T,put,rot}=E,S=require('./stage'),S3=require('./set3'),{lit}=require('./light'),{words}=require('./ep3s11');
const SP=require('./places/ship'),SW=SP.wide(),SC=SP.close(),roll=SP.roll,F4=require('./form4');
const {hammock,hammock2}=require('./people/hammock'),{isabel,tuck}=require('./people/isabel'),{boys4}=require('./people/boys4'),{jayBoy}=require('./people/jayboy'),{DocHands}=require('./people/dochands'),{jayRest}=require('./people/jayrest'),{jayFold,unfold}=require('./people/jayfold'),{mateStand}=require('./people/matestand'),{twoHands}=require('./people/twohands');
const h1=hammock(),h2=hammock2(),is=isabel(),jay=jayRest(),jf=jayFold(),mate=mateStand(),t2=twoHands();
const END=25.93,X=E.cast('J12',{jay:jay,mate:mate},{lipk:1.45,gz:{jay:{mate:[.95,-.05],rest:[.8,.15]},mate:{jay:[.95,.0],rest:[.9,.1]}}}),V=X.V;
//          1 the hold 2 they are the fridge 3 from one arm to the next 4 the form 5 he folds it up 6 you can hold my hand 7 two hands
const CUT=[0,5.5,8.48,14.52,16.06,17.6,20.53],shot=t=>{let i=0;while(i+1<CUT.length&&t>=CUT[i+1]-1e-6)i++;return i;};
{const tn=SC.A.turn;SC.A.turn=function(c,k,...a){if(k!=='rope')return tn.call(this,c,k,...a);for(const [col,x,y,w,h]of[['#391c19',1471,215,92,245],['#391c19',1569,215,99,245],['#793c2e',1471,466,160,10],['#1a1512',1563.6,215,4.9,246],['#1a1512',1464,460.5,208,5.6]]){c.fillStyle=col;c.fillRect(x,y,w,h);}};}   // the coil of rope on the wall of the close view stays away in this scene: it hung exactly behind Mate. what its shadow covered is painted as the wall
const px=(A,y)=>A.size(y)/1.75,sh=(c,x,y,rx,ry=rx*.15,a=.42)=>S3.shade(c,x,y,rx,ry,a,'24,8,10');
// everything in the picture leans with her: the camera, the lean, then the people, with the light of the lantern on them
const ppl=(c,A,CM,t,f)=>lit(c,A.light,x=>{cam(x,...CM);A.lean(x,t);f(x);});
const floor=(c,A,CM,t,f)=>{cam(c,...CM);c.save();A.lean(c,t);f(c);c.restore();};
// who stands on a leaning floor leans against it
const sea=(t,d=1,k=1)=>({chest:-.55*roll(t)*d*k,head:-.30*roll(t)*d*k,x:-3*roll(t)*d*k});
// ------------------------------------------------ the hammocks. one ring at the hook over the aisle, the other at the side of the ship
const BL={red:['#a34231','#85332a'],blue:['#5f7286','#4a5b6d'],green:['#4f6b57','#3d5545'],sand:['#93713f','#785a30'],plum:['#6d4a5e','#57394b']},HR={brown:['#45291f','#2f1c15','#623b2e'],fair:['#b98a4a','#8f6633','#d6a964'],red:['#9a4f26','#6f3518','#bd6a36'],black:['#2c2b2e','#1f1e21','#45444a']};
// hook, floor line at that depth, height of the rings (m), who, mirrored, blanket, hair
const L1=[[5,642,1.36,1,-1,'sand','brown'],[4,662,1.74,2,-1,'red','fair'],[3,700,1.33,1,-1,'green','red'],[2,732,1.78,1,-1,'plum','black'],[10,600,1.5,1,1,'blue','brown'],[9,616,1.78,1,1,'red','red'],[8,645,1.36,2,1,'green','brown'],[7,692,1.74,1,1,'sand','fair'],[6,748,1.34,1,1,'blue','brown']],MINE=[1,802,1.32,2,1,'blue','black'];
const rope=(c,a,b,w)=>{c.lineCap='round';for(const [col,z]of[['#1a1512',w+3.4],['#c39a5c',w]]){c.strokeStyle=col;c.lineWidth=z;c.beginPath();c.moveTo(...a);c.lineTo(...b);c.stroke();}};
function ham(x,t,q,o={}){const [i,y,hm,kind,dir,bl,hr]=q,m=px(SW,y),W=1412/960*m,hook=SW.hook(i,t),left=i<6,rx=hook[0],ry=y-hm*m,X0=left?rx-W/2:rx+W/2,w=Math.max(2,.016*m),P=kind===2?h2:h1,n=i*2.3;
 rope(x,[rx,hook[1]],[rx,ry],w);rope(x,[left?rx-W:rx+W,ry],[(left?rx-W:rx+W)+(left?-1:1)*.16*m,ry-.42*m],w);
 const u=.5+.5*sin(t*1.8+n);put(x,P,{swing:cl(roll(t-.3),-9,9)*dir*1.0,away:5.5*sin(t*.62-.6-i*.13)+1.2*sin(t*1.3+n),breath:u,head:.8*sin(t*.4+n),blanket:BL[bl],hair:HR[hr],face:{smile:.1,worry:.35,lid:S.blink?S.blink(t,E.blinks(i+3)):0,gaze:[.7,.2],...(o.face||{})}},{x:X0,y:ry,m,dir});}
function hold(c,t,CM,draw,o={}){cam(c,...CM);SW.back(c,t);cam(c,...CM);floor(c,SW,CM,t,x=>{for(const q of[MINE]){const m=px(SW,q[1]),hk=SW.hooks[q[0]][1][0],W=1412/960*m;sh(x,hk+(q[0]<6?-1:1)*W/2,q[1],W*.36,.05*m,.30);}if(o.sh)for(const [a,b,r]of o.sh)sh(x,a,b,r);});
 ppl(c,SW,CM,t,x=>{for(const q of L1)ham(x,t,q,o.hf&&o.hf[q[0]]?{face:o.hf[q[0]]}:{});ham(x,t,MINE,{face:{gaze:[.75,-.35],smile:.2,...(o.mine||{})}});draw(x);});cam(c,...CM);SW.front(c,t);}
// Isabel has no words and is in nobody's list: her own small life
const isaP=t=>({pose:'tuck',breath:.5+.5*sin(t*1.25),chest:.35*sin(t*.5),head:.6*sin(t*.55),face:{lid:S.blink(t,E.blinks(9)),gaze:[.55,.75],smile:.25,worry:.3,brow:.05},arm:{N:{},F:{}}});
// ------------------------------------------------ 1. the hold
const JX=1020,MX=1216;
function s1(c,t){hold(c,t,[960,540,1.0],x=>{put(x,is,E.add(isaP(t),tuck(t+.4)),{x:470,y:846,m:px(SW,846),dir:-1});
  const q=sea(t,-1);put(x,mate,X.p('mate',t,{pose:'hang',eyes:[[0,[.95,-.1]],[1.7,[.6,.5]],[3.38,[.98,.0]],[5.0,[.95,-.1]]],...q,lv:{droop:.2}}),{x:MX,y:930,m:px(SW,930)*.98,dir:-1});
  put(x,jay,X.p('jay',t,{pose:'rest',foot:{},eyes:[[0,[.95,.05]],[1.1,[-.5,.1]],[2.3,[.95,.1]],[4.6,[-.95,-.05]]],...q,head:q.head+2*sm(t,2.3,2.7),face:{worry:.9,smile:-.3,brow:.1}}),{x:JX,y:936,m:px(SW,936),dir:-1});},{sh:[[JX,938,62],[MX,932,58],[470,848,70]],mine:{gaze:[.7,-.3]}});}
// ------------------------------------------------ 2. they are the fridge
function s2(c,t){const q=sea(t,1),lk=sm(t,7.5,7.75);hold(c,t,[1110,535,1.72],x=>{put(x,mate,X.p('mate',t,{pose:'hang',eyes:[[0,'jay'],[7.46,[-.95,.05]],[8.1,'jay']],chest:-q.chest,head:-q.head-3*lk*(1-sm(t,8.05,8.3)),x:-q.x,lv:{droop:.2+.15*lk}}),{x:MX+14,y:930,m:px(SW,930)*.98,dir:-1});
  put(x,jay,X.p('jay',t,{pose:'rest',foot:{},eyes:[[0,'mate'],[7.72,[.98,.12]]],...q,chest:q.chest-1.5*sm(t,7.7,8.1),face:{worry:.7+.3*lk,smile:-.2,brow:.1+.2*sm(t,7.8,8.0)}}),{x:JX-30,y:936,m:px(SW,936),dir:1});},{sh:[[JX-30,938,62],[MX+14,932,58]],hf:{8:{gaze:[-.7,.1],lid:0,smile:0}}});}
// ------------------------------------------------ the box: the drawing of the four boys, the box longer, because somebody is going to sit down on it
const FY=905,BM=px(SC,FY),BXO=330+(768-12)*BM/857,EXT=430,F0={smile:.05,worry:.45};
const b4=boys4(),jb=jayBoy();{const p0=b4.part,f0=b4.face;b4.part=function(n,W){if(n==='box')return p0.call(this,n,(x,y)=>W(x>1300?x+EXT:x,y));if(this.noD&&/^d(legN|legF|shorts|neck|torso|head|arm|hand)/.test(n))return;return p0.call(this,n,W);};b4.face=function(H,...r){if(this.noD&&H.part==='dhead')return;return f0.call(this,H,...r);};}
const B4={x:BXO,y:FY,m:BM},at4=q=>[BXO+(q[0]-768)*BM/857,FY+(q[1]-990)*BM/857];
const JB={x:BXO+((1200-768)/857-(390-640)/978)*BM,y:FY+(1224-1160)/978*BM,m:BM};
// the doctor kneels in front of the box, below the picture: his arms come up from the lower left. the hands are the drawn ones; each sleeve runs from the wrist to an elbow that stays where it is, outside the picture
const SPL=require('./twinplus').sp,AR={lance:{H:'handB',S:'sleeveB',wr:[764,812],at:[1416,846],top:[0,653],bot:[0,958],cuff:640},open:{H:'handA',S:'sleeveA',wr:[772,332],at:[1040,300],top:[0,168],bot:[0,471],cuff:645}};
class Doc extends DocHands{
 // k which hand, P where its point lies (tip of the lancet, middle of the palm), a how the hand is turned, E_ his elbow (all on the page)
 arm(c,k,P,a,E_,s=DS){const S_=this,A=AR[k],L=3000;S_.set(c,q=>q,s);S_.p={};const H=(x,y)=>{const q=rot([x,y],A.at,a);return[P[0]+(q[0]-A.at[0])*s,P[1]+(q[1]-A.at[1])*s];},w=H(...A.wr),b=Math.atan2(w[1]-E_[1],w[0]-E_[0])*180/Math.PI,
   W=(x,y)=>{const q=rot([x,y],A.wr,b);return[w[0]+(q[0]-A.wr[0])*s,w[1]+(q[1]-A.wr[1])*s];},[tx,ty]=A.top,[bx,by]=A.bot,m=(ty+by)/2;
  S_.part(A.H,H);S_.part(A.S,W);S_.poly([[tx+7,ty+4],[tx,ty+2],[tx-L*.25,ty-44],[tx-L,ty-96],[bx-L,by+86],[bx-L*.25,by+38],[bx,by],[bx+7,by-3]],W,'#2b2b4b');S_.line([[tx+6,ty+2],[tx-L*.25,ty-44],[tx-L,ty-96]],W,11);S_.line([[bx+6,by],[bx-L*.25,by+38],[bx-L,by+86]],W,11);
  // the underside in shade, and the folds: two at the wrist, where the arm bends, three further down
  S_.poly([[690,by-38],[420,by-52],[60,by-62],[-L,by-30],[-L,by+78],[-L*.25,by+32],[0,by-6],[430,by-14]],W,'#21213b');
  for(const Q of[[[590,m-118],[560,m-60],[572,m-6]],[[520,m+112],[500,m+56],[524,m+10]],[[250,m-142],[200,m-70],[214,m+6]],[[120,m+150],[92,m+84],[128,m+30]],[[-190,m-166],[-236,m-84],[-214,m-2]]])S_.line(SPL(Q),W,9);}}
const doc=new Doc(),DS=BM/3260;
const box=(c,t,CM,draw,o={})=>{cam(c,...CM);SC.back(c,t);floor(c,SC,CM,t,x=>{const a=at4([12,990]),b=at4([1518+EXT,990]);S3.shade(x,(a[0]+b[0])/2,FY+3,(b[0]-a[0])/2+16,13,.5,'24,8,10');if(o.sh)for(const [p,q,r]of o.sh)sh(x,p,q,r);});ppl(c,SC,CM,t,draw);cam(c,...CM);SC.front(c,t);};
// two hands: they are at the second arm, then they go on to the third. the smallest one watches them come nearer, and looks up
const MV=t=>sm(t,11.5,12.75),B_=at4([672,470]),C_=at4([812,566]),pulse=(t,a,b)=>sm(t,a,a+.35)*(1-sm(t,b,b+.35));
const boy=(n,t,f={},p={})=>({breath:.5+.5*sin(t*1.5+n),chest:-.35*roll(t)+(p.chest||0),head:.7*sin(t*.5+n)-.2*roll(t)+(p.head||0),legs:{N:1.6*sin(t*.9+n),F:-1.4*sin(t*.9+n+.5)},face:{...F0,lid:S.blink(t,E.blinks(n+11)),...f}});
const gz=(t,L)=>{let a=L[0][1],b=a,t0=-9;for(const [q,g]of L){if(t<q)break;a=b;b=g;t0=q;}const u=sm(t,t0,t0+.14);return[mix(a[0],b[0],u)+.04*sin(t*.7),mix(a[1],b[1],u)+.03*sin(t*.5)];};
function s3(c,t){const u=MV(t),tip=[mix(B_[0],C_[0],u),mix(B_[1],C_[1],u)-18*Math.sin(Math.PI*u)],off=14*(1-pulse(t,9.1,10.2)-pulse(t,13.0,14.0)),pO=[tip[0]+mix(36,22,u),tip[1]+mix(66,42,u)+1.5*sin(t*1.2)],wn=pulse(t,12.95,13.7),up=sm(t,13.55,13.9);
 box(c,t,[1012,506,1.16],x=>{b4.noD=false;put(x,b4,{a:boy(1,t,{gaze:gz(t,[[0,[.75,.5]],[10.6,[.3,.6]],[12.6,[.9,.35]]])}),b:boy(2,t,{gaze:gz(t,[[0,[.45,.9]],[11.0,[.75,.5]],[13.6,[.9,.4]]]),worry:.45+.3*pulse(t,9.0,10.2)}),
   c:boy(3,t,{gaze:gz(t,[[0,[-.75,.5]],[11.9,[-.4,.8]],[12.7,[-.5,.9]],[14.1,[-.2,.9]]]),worry:.5+.5*wn,smile:-.25*wn,lid:Math.max(S.blink(t,E.blinks(14)),.35*wn)},{chest:-1.2*wn,head:1.5*wn}),
   d:boy(4,t,{gaze:gz(t,[[0,[.75,-.7]],[9.3,[-.8,.35]],[13.55,[.8,-.75]]]),worry:.45+.25*up,smile:0},{head:-2.5*up+2*sm(t,9.3,9.6)*(1-up)})},B4);
  doc.arm(x,'open',pO,-30+3*u,[mix(292,330,u),1180]);doc.arm(x,'lance',[tip[0]-off*.8,tip[1]+off*.5],-34+5*u,[mix(190,226,u),1120]);
  const q=sea(t,-1);put(x,mate,X.p('mate',t,{pose:'hang',eyes:[[0,[.95,.4]],[10.3,[.9,.05]],[11.2,[.95,.4]],[13.9,[.9,.35]]],...q,lv:{droop:.25}}),{x:1590,y:932,m:px(SC,932)*.98,dir:-1});
  put(x,jay,X.p('jay',t,{pose:'rest',foot:{},eyes:[[0,[.98,.35]],[10.5,[-.7,.0]],[11.3,[.98,.35]],[13.95,[.75,.9]]],...q,head:q.head+4*sm(t,13.95,14.3),face:{worry:.9,smile:-.3,brow:.1+.12*up}}),{x:1322,y:944,m:px(SC,944),dir:-1});},{sh:[[1322,946,70],[1590,934,62]]});}
// ------------------------------------------------ 4. parent or guardian. his own hand holds the sheet
let PG=null;function s4(c,t){if(!PG){PG=S.createCanvas(1920,1080);F4.page(PG.getContext('2d'),{floor:'#2a1512',allergies:true});}
 c.setTransform(1,0,0,1,0,0);c.fillStyle='#2a1512';c.fillRect(0,0,1920,1080);c.translate(960,560);c.rotate(roll(t)*.4*Math.PI/180);c.translate(-960,-560+3*sin(t*1.3));c.drawImage(PG,0,0);
 // the palm behind the sheet, the thumb on it
 const T_=([x,y])=>[x+1118,y+330],H_=n=>t2.part(n,(x,y)=>[x,y]);t2.set(c,T_,1);t2.p={};c.save();c.beginPath();[[1727,-60],[1749,540],[1768,1200],[2300,1200],[2300,-60]].forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();c.clip();H_('jhand');c.restore();H_('jthumb');
 c.setTransform(1,0,0,1,0,0);const g=c.createRadialGradient(820,260,200,900,420,1250);g.addColorStop(0,'rgba(255,186,96,.16)');g.addColorStop(.55,'rgba(120,50,24,.16)');g.addColorStop(1,'rgba(26,6,16,.62)');c.fillStyle=g;c.fillRect(0,0,1920,1080);}
// ------------------------------------------------ 5. he looks along the hammocks, and folds it up again
const FD5=[[16.42,.27],[16.68,.27],[16.94,.25],[17.16,.24]],UF5=t=>{let k=4;for(const [a,d]of FD5)k-=sm(t,a,a+d);return k;};
function s5(c,t){const q=sea(t,1,.5);hold(c,t,[880,528,2.12],x=>put(x,jf,X.p('jay',t,{pose:'fold',paper:unfold(UF5(t)),eyes:[[0,[-.55,.1]],[16.18,[-.98,-.08]],[16.5,[-.1,.8]],[17.34,[-.9,.55]]],chest:q.chest,head:q.head-2*sm(t,16.06,16.3)*(1-sm(t,16.45,16.65))+2*sm(t,16.45,16.65),face:{worry:1,smile:-.3,brow:.1}}),{x:1090,y:985,m:px(SW,985)}),{sh:[[1090,987,66]],hf:{4:{gaze:[-.8,.1],smile:0,lid:0}}});}
// ------------------------------------------------ 6. you can hold my hand if you want. his hand lies open on the box: the same drawing, the fingers let down, the palm seen. then the small hand comes
const PALM=[[553,752],[590,748],[616,764],[626,790],[626,816],[592,812],[562,806],[542,790],[543,770]];let OPEN=0;
{const p0=jb.part;jb.part=function(n,W){if(n==='barmF'&&OPEN>0){const G=this.gripFn(this.p,'hand');this.poly(PALM,G,'#ac603e');this.line([[554,752],[543,768],[541,788]],G,6);}if(n==='jfing'&&OPEN>0)return p0.call(this,n,(x,y)=>{const q=rot([x,y],[624,818],-10*OPEN);return W(q[0],q[1]+3*OPEN);});return p0.call(this,n,W);};}
const TK=T(0,[[19.38,.56,1,.95]]);
function s6(c,t){const g=TK(t);OPEN=1-sm(t,19.84,20.1);const sq=sm(t,19.95,20.2);box(c,t,[1196,560,2.0],x=>{b4.noD=true;put(x,b4,{a:{face:F0},b:boy(2,t),c:boy(3,t,{gaze:gz(t,[[0,[.9,-.25]],[18.9,[.95,.5]]])}),d:{}},B4);
  const j=X.p('jay',t,{eyes:[[0,[-.45,.75]],[19.0,[-.5,.95]],[20.1,[-.45,.7]]],face:{worry:.5,smile:.1+.12*sq,brow:.08}});
  put(x,jb,{box:false,hand:{x:0,y:-2*sq,turn:0},boy:{...boy(4,t,{gaze:gz(t,[[0,[.75,-.72]],[18.62,[.5,.9]],[20.12,[.75,-.72]]]),worry:.5-.2*sq,smile:.15*sq},{head:3*sm(t,18.62,18.9)*(1-sm(t,20.1,20.35))}),arm:{F:{x:-95*(1-g),y:-6*(1-g)-22*Math.sin(Math.PI*cl(g))}}},
   jay:{breath:j.breath,chest:j.chest*.6,head:j.head*.7+1.5*sm(t,19.0,19.3),hy:j.hy,face:j.face}},JB);});}
// ------------------------------------------------ 7. two hands. nothing else moves
let WD=null;function wood(){if(WD)return WD;WD=S.createCanvas(1920,1080);const c=WD.getContext('2d');c.fillStyle='#a85a2e';c.fillRect(0,0,1920,1080);c.lineCap='round';for(const [y,d]of[[196,-8],[806,-14]]){c.strokeStyle='#1a1512';c.lineWidth=8;c.beginPath();c.moveTo(-10,y);c.lineTo(1930,y+d);c.stroke();}
 c.strokeStyle='rgba(92,40,18,.55)';for(let i=0;i<26;i++){const y=20+i*42+14*S3.rnd(i,3),x=1920*S3.rnd(i,7)-200,l=260+620*S3.rnd(i,11);c.lineWidth=3+2*S3.rnd(i,5);c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+l/2,y-8+14*S3.rnd(i,9),x+l,y-3);c.stroke();}
 const g=c.createRadialGradient(900,380,120,930,460,1180);g.addColorStop(0,'rgba(255,190,96,.42)');g.addColorStop(.42,'rgba(214,110,48,.14)');g.addColorStop(1,'rgba(30,6,16,.70)');c.fillStyle=g;c.fillRect(0,0,1920,1080);return WD;}
function s7(c,t){c.setTransform(1,0,0,1,0,0);c.drawImage(wood(),0,0);for(const k of[1,.8,.6])S3.shade(c,985,706,470*k,54*k,.16,'40,10,8');lit(c,[[[760,200,'rgba(255,190,100,.12)'],[1900,980,'rgba(40,8,20,.30)']]],x=>{x.setTransform(1,0,0,1,0,0);put(x,t2,{squeeze:.6*sm(t,21.1,22.5),hold:.55*sm(t,22.2,23.5)},{x:960,y:424,m:7700*.90});});
 words(c,t,21.0,99,'The vaccine got to America.',{size:60,y:884});words(c,t,22.5,99,'The boys were put in a poorhouse in Mexico City.',{size:60,y:960});words(c,t,24.1,99,'None of them went home to Spain.',{size:60,y:1036});}
const SH=[s1,s2,s3,s4,s5,s6,s7];
function frame(c,t){SH[shot(t)](c,t);if(t<5.5){words(c,t,.3,5.3,'The Atlantic Ocean, 1803',{y:930});words(c,t,1.2,5.3,'22 boys, most of them orphans. The youngest were three.',{size:60,y:1014});}}
module.exports={frame,END,wav:V.wav,CUT};if(require.main===module)S.run(module.exports);
