// Episode 3, scene 2: Saturday. The bowls club turns 75. Mary runs the kitchen, washes nothing, and everybody eats her ice cream
const E=require('./ep3'),{cam,cl,mix,sm,sin,cos,K:T,lit,put}={...E,lit:require('./light').lit},S=require('./stage'),S3=require('./set3');
const CL=require('./places/club'),KW=CL.kitchen(),KB=CL.bench(),HW=CL.hall(),HT=CL.table(),HD=CL.door(),SH=require('./places/shed').shed('eve');
const {mary}=require('./people/marystand'),{maryPoint}=require('./people/marypoint'),{maryHat}=require('./people/maryhat'),{bev,bevScone,shove}=require('./people/bev'),{mateStand,write,press}=require('./people/matestand'),{des}=require('./people/desstand'),{desWash,wash}=require('./people/deswash'),{kev}=require('./people/kev'),{jayLick,lickAt}=require('./people/jaylick'),{desTable}=require('./people/destable');
const ma=mary(),mp=maryPoint(),mh=maryHat(),bv=bev(),bs=bevScone(),mate=mateStand(),ds=des(),dw=desWash(),kv=kev(),jl=jayLick(),dt=desTable&&desTable(),bk=des();
const END=63.69,X=E.cast('M2',{mary:ma,bev:bv,mate,des:ds,kev:kv,jay:jl},{seed:4,gz:{mary:{bev:[.85,.1],mate:[.9,0],des:[.9,-.1],rest:[.6,.5]},bev:{mary:[-.8,-.35],kev:[-.9,.1],rest:[-.7,-.2]},mate:{mary:[.8,.35],kev:[.6,.9],rest:[.55,1]},des:{mary:[.8,.2],jay:[-.8,.4],rest:[.6,.4]},kev:{bev:[.85,0],mate:[.6,-.6],rest:[.4,.7]},jay:{des:[.85,-.3],rest:[.2,.9]}}}),V=X.V;
for(const q of mate.D.parts.note.cols)if(q[0]!=='#1a1512'&&parseInt(q[0].slice(1,3),16)<140&&parseInt(q[0].slice(1,3),16)>parseInt(q[0].slice(5,7),16)+18)q[0]='#a8542a';
//         A wide  A2 two  A3 wide B over the bench C the bucket C2 the smell D washing E the apron F hall G hers? H four bowls I licking J the door K shed L her hand
const CUT=[0,2.30,6.36,7.21,13.42,19.42,21.37,27.42,29.00,29.98,31.96,36.60,42.14,47.40,53.18,61.02],shot=t=>{let i=0;while(i+1<CUT.length&&t>=CUT[i+1]-1e-6)i++;return i;};
const DAY=[[[600,0,'rgba(255,252,236,.10)'],[1500,1080,'rgba(70,60,120,.09)']]],INK='#1a1512',PO=(c,f,w,fn)=>{c.beginPath();fn();if(f){c.fillStyle=f;c.fill();}c.strokeStyle=INK;c.lineWidth=w;c.lineJoin=c.lineCap='round';c.stroke();};
const dark=(c,x,y,rx,ry,a=.22)=>{c.fillStyle=`rgba(80,60,60,${a})`;c.beginPath();c.ellipse(x,y,rx,ry,0,0,7);c.fill();};
const kz=y=>KW.size(y)/1.72,MB=553,FB=1230;
// a shot in the wide kitchen / over the bench: people behind it, things on it
function wide(c,t,CM,f,o={}){cam(c,...CM);KW.back(c,t,o);lit(c,DAY,x=>{cam(x,...CM);f(x);});cam(c,...CM);if(o.bench!==false)KW.bench(c);if(o.on)o.on(c);KW.front(c,t,{bench:false});}
function over(c,t,CM,f,o={}){cam(c,...CM);KB.back(c,t,{drip:true,...o});lit(c,DAY,x=>{cam(x,...CM);f(x);});cam(c,...CM);KB.bench(c);if(o.on)lit(c,DAY,x=>{cam(x,...CM);o.on(x);});cam(c,...CM);KB.front(c,t,{bench:false});}
// ---------------------------------------------------------------- things on the bench
function pot(c,x,y,k,t){c.save();c.translate(x,y);c.scale(k,k);const lw=4/k;PO(c,'#9a9da4',lw,()=>{c.moveTo(-96,-128);c.lineTo(-92,-8);c.quadraticCurveTo(-90,8,-66,8);c.lineTo(66,8);c.quadraticCurveTo(90,8,92,-8);c.lineTo(96,-128);c.closePath();});c.fillStyle='#c0c3c9';c.fillRect(-80,-112,18,104);for(const s of[-1,1])PO(c,null,lw*2.2,()=>{c.moveTo(s*96,-98);c.quadraticCurveTo(s*124,-94,s*96,-74);});PO(c,'#6d7078',lw,()=>c.ellipse(0,-128,96,20,0,0,7));PO(c,'#e9c58a',lw*.6,()=>c.ellipse(0,-125,84,14,0,0,7));c.restore();}
function plates(c,x,y,k,n){c.save();c.translate(x,y);c.scale(k,k);for(let i=0;i<n;i++)PO(c,i%2?'#f4f1ea':'#ffffff',4/k,()=>c.ellipse(0,-i*11,78,17,0,0,7));PO(c,null,2/k,()=>c.ellipse(0,-(n-1)*11-1,52,10,0,0,7));c.restore();}
const bucketAt=(c,x,y,s)=>{bk.set(c,([a,b])=>[x+(a-483)*s,y+(b-1290)*s],s);bk.part('bucket',(a,b)=>[a,b]);};
// ---------------------------------------------------------------- A: Mary has the kitchen running like a ship
const WAG=t=>3*sin(t*5.2)*sm(t,.4,.7)*(1-sm(t,1.9,2.2));
const bevSit=(x,t,o,p={})=>{put(x,bv,X.p('bev',t,{pose:'sit',face:{smile:-.4},...p}),o);};
function A(c,t){const late=t>6.3;wide(c,t,[960,540,1],x=>{
   bevSit(x,t,{x:1330,y:1010,m:kz(1010),dir:-1},{eyes:[[0,'mary'],[6.5,[-.9,0]]]});
   put(x,ma,X.p('mary',t,{pose:'serve',eyes:[[0,[.95,-.2]],[1.5,[.6,.9]],[6.3,[.95,-.1]]],arm:{N:{u:WAG(t)*.4,f:WAG(t)},F:{f:2*sin(t*4.1)*(1-sm(t,1.6,2))}},face:{smile:-.1,brow:.1,worry:late?-.5:0}}),{x:late?760:700,y:1016,m:kz(1016),dir:late?-1:1});},
  {drip:true,on:x=>{pot(x,880,848,.82,t);S3.steam(x,880,730,t,1.2,.8,{w:22,n:5});plates(x,1120,848,.72,9);plates(x,1240,850,.72,6);},
   out:t<6?null:x=>put(x,mate,X.p('mate',t,{pose:'point',...write(t),lines:4,eyes:[[0,'page']]}),{x:150,y:812,m:kz(812)*.98}),
   hatch:x=>{}});}
function A2(c,t){over(c,t,[1010,560,1.18],x=>{put(x,ma,X.p('mary',t,{pose:'serve',eyes:[[0,[.5,.95]],[3.4,'bev'],[4.4,[.5,.95]],[5.9,'bev']],arm:{N:{u:1.5*sin(t*3.1),f:3*sin(t*3.1+.6)}},face:{smile:.05*sm(t,5.8,6.1),brow:.4*sm(t,5.9,6.1)}}),{x:640,y:FB,m:MB});
   bevSit(x,t,{x:1450,y:1196,m:MB*1.02,dir:-1},{noStool:false,eyes:[[0,'mary'],[5.55,[-.2,1]],[6.05,'mary']],head:3*sm(t,5.55,5.75)*(1-sm(t,6,6.15)),face:{smile:-.5}});},
  {on:x=>{pot(x,900,966,1.25,t);S3.steam(x,900,790,t,1.3,.8,{w:26,n:5});plates(x,1130,972,1.05,7);}});}
// ---------------------------------------------------------------- B: you, the plant
const PT=T(0,[[7.3,.2,-4],[7.55,.25,2],[8.0,.3,0],[9.4,.2,-3],[9.7,.3,0],[12.35,.18,-6],[12.6,.25,3],[13.0,.3,0]]);
const mateB=(x,t,X0,p={})=>put(x,mate,X.p('mate',t,{pose:'point',lines:0,...write(t),eyes:[[0,'page'],[7.75,'mary'],[8.6,'page'],[10.1,'mary'],[11.3,'page'],[12.7,'mary'],[14.6,'page'],[17.0,[.8,.9]],[18.2,'page']],lv:{bloom:.35*sm(t,10.3,10.8)*(1-sm(t,12.3,12.7))},...p}),{x:X0,y:FB,m:MB*1.0});
function B(c,t){over(c,t,[905,545,1.24],x=>{mateB(x,t,470);
   put(x,mp,X.p('mary',t,{pose:'point',eyes:[[0,'mate'],[8.35,[.8,.4]],[8.9,'mate'],[12.1,[.85,.5]],[12.5,'mate']],arm:{F:{f:PT(t),u:.4*PT(t)}},face:{worry:-.3,smile:-.35,brow:.3*sm(t,8.6,8.9)*(1-sm(t,10.2,10.6))}}),{x:1290,y:FB,m:MB,dir:-1});},{on:x=>{plates(x,1560,972,1.05,7);}});}
// ---------------------------------------------------------------- C: Mate makes room, and Des lands the bucket on the bench
const DX=T(-330,[[13.55,1.35,700,.72]]),MX=T(470,[[13.5,.7,292,.8]]),LH=122,LAND=38.3/LH,LIFT=T(0,[[14.40,.38,1,.9],[14.84,.17,LAND,.55]]),TAKE=T(0,[[15.70,.60,1,.9]]);
// she takes a peach out of the bucket (hand in it to 16.72), looks at it, and gives it to her other hand to smell it
{const P=ma.g.poses,pf=P.peel.back;P.take={sw:.12,back:pf,front:P.hang.front};P.pass={sw:.5,back:P.hang.back,front:P.smell.front,headFirst:true};}
// her hand goes in among the peaches: over the back rim, behind the ones in front
const inPail=(x,f)=>{x.save();x.beginPath();x.rect(640,560,260,212);x.clip();f();x.restore();};
function C(c,t){const dx=DX(t),go=1-sm(t,14.6,14.95),bob=Math.abs(sin((t-13.55)*Math.PI*2.6))*10*go*sm(t,13.5,13.7),mgo=sm(t,13.5,13.6)*(1-sm(t,14.0,14.25)),let_=t>15.0,k=MB/833;
  // the bucket hangs from his hands, swings up and comes down on the bench
  const up=LIFT(t),hy=-LH*up,bx=759.5,by=979;
  const dz=x=>put(x,ds,X.p('des',t,{pose:'bucket',...(let_?{to:'hang',u:sm(t,15.03,15.55)}:{}),look:'hat',y:-bob/k,hold:{x:0,y:hy,a:3*sin((t-13.5)*8)*go*(t<14.8?1:0)},eyes:[[0,[.75,.1]],[14.4,[.6,.8]],[15.3,'mary'],[17.8,[.6,.75]],[18.3,'mary']],chest:3*up*(1-sm(t,14.62,14.84))+2.6*sin((t-13.55)*Math.PI*2.6)*go*sm(t,13.5,13.7),head:-2.2*sin((t-13.55)*Math.PI*2.6-.5)*go*sm(t,13.5,13.7),face:{smile:.35,worry:.3,brow:.4*sm(t,18.0,18.2)*(1-sm(t,19,19.3))}}),{x:dx,y:FB,m:MB});
  const tk=TAKE(t),up2=sm(t,16.72,17.25),P=t<16.72?{pose:'hang'}:t<18.72?{pose:'hang',to:'take',u:up2}:{pose:'take',to:'smell',u:sm(t,18.6,19.36)};
  // the peach goes from one hand to the other: both hands come together for it
  const HO=sm(t,18.6,18.94)*(1-sm(t,19.02,19.34)),HF=+(process.env.HF||110),HY=+(process.env.HY||50);
  const mary_=x=>put(x,ma,X.p('mary',t,{...P,eyes:[[0,[.9,0]],[14.7,[.75,.75]],[16.75,[.55,.9]],[17.9,'des'],[18.75,[.6,.8]]],arm:{F:{u:-15*tk*(1-up2),f:-30*tk*(1-up2),x:-HF*HO,y:HY*HO},N:{x:HF*HO,y:-HY*HO}},chest:4.5*tk*(1-up2),head:4*tk*(1-.5*up2)-3*sm(t,17.8,18)*(1-sm(t,18.7,19)),face:{brow:.7*sm(t,14.95,15.1)*(1-sm(t,16.2,16.8)),smile:-.1+.3*sm(t,17.0,17.6)}}),{x:1180,y:FB,m:MB,dir:-1});
  over(c,t,[960,540,1],x=>{mateB(x,t,MX(t),{y:-14*Math.abs(sin((t-13.5)*Math.PI*2.4))*mgo,head:-2*mgo});
    mary_(x);
    dz(x);},
   {on:x=>{plates(x,1560,972,1.05,7);
     if(let_){const sq=.045*Math.exp(-(t-15)*7)*sin((t-15)*34);x.save();x.translate(bx,by);x.scale(1+sq,1-sq);x.translate(-bx,-by);bucketAt(x,bx,by,k);x.restore();if(t>15.7&&t<17.4)inPail(x,()=>mary_(x));}
     else if(t>14.86){x.save();x.beginPath();x.rect(bx-200,895,400,150);x.clip();bucketAt(x,bx,by+k*(hy+LH*LAND),k);x.restore();}}});}
function C2(c,t){over(c,t,[1080,520,1.62],x=>{put(x,ds,X.p('des',t,{pose:'hang',look:'hat',eyes:[[0,'mary']],face:{smile:.5,worry:.35}}),{x:700,y:FB,m:MB});
   put(x,ma,X.p('mary',t,{pose:'smell',eyes:[[0,[.4,.6]]],head:-2.5*sm(t,19.6,20.4)+1.5*sin(t*1.6),chest:-1.5*sm(t,19.6,20.5),face:{smile:.1+.75*sm(t,20.2,20.7)}}),{x:1290,y:FB,m:MB,dir:-1});},{on:x=>bucketAt(x,900,972,MB/833)});}
// ---------------------------------------------------------------- D: from the sink. he washes, she watches the whole thing
function clubWall(c,t,all=true){c.setTransform(1,0,0,1,0,0);c.fillStyle='#fdeedb';c.fillRect(0,0,1920,1080);c.fillStyle='#c9e2b2';c.fillRect(0,640,1920,440);c.strokeStyle=INK;c.lineWidth=3;c.beginPath();c.moveTo(0,640);c.lineTo(1920,640);c.stroke();
 // sun from the window we stand at
 c.fillStyle='rgba(255,255,238,.55)';for(const x of[180,520,1250,1590]){c.beginPath();c.moveTo(x,-10);c.lineTo(x+270,-10);c.lineTo(x+150,560);c.lineTo(x-120,560);c.closePath();c.fill();}
 S3.shade(c,960,420,1200,240,.05,'120,90,60');
 if(!all)return;
 // a shelf with the club's cups
 PO(c,'#c98644',5,()=>c.rect(700,452,520,24));PO(c,'#a8692f',4,()=>{c.moveTo(752,476);c.lineTo(784,476);c.lineTo(752,532);c.closePath();});PO(c,'#a8692f',4,()=>{c.moveTo(1168,476);c.lineTo(1136,476);c.lineTo(1168,532);c.closePath();});
 plates(c,800,440,.72,8);for(let i=0;i<4;i++){const x=905+i*72;PO(c,i%2?'#ffffff':'#e9f0f5',4,()=>{c.moveTo(x-25,396);c.lineTo(x-20,446);c.quadraticCurveTo(x,454,x+20,446);c.lineTo(x+25,396);c.closePath();});PO(c,null,6,()=>{c.moveTo(x+24,406);c.quadraticCurveTo(x+44,410,x+22,432);});}
 // bunting: the club is 75
 const F=[];for(let i=0;i<=14;i++){const u=i/14;F.push([-30+u*1980,58+110*sin(u*Math.PI*2)**2]);}c.strokeStyle=INK;c.lineWidth=4;c.beginPath();F.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.stroke();const FC=['#e23b3b','#fbd21e','#2f8fe0','#4fae49'];for(let i=0;i<14;i++){const [x0,y0]=F[i],[x1,y1]=F[i+1],w=7*sin(t*1.2+i*.9);PO(c,FC[i%4],4,()=>{c.moveTo(x0+12,y0+3);c.lineTo(x1-12,y1+3);c.lineTo((x0+x1)/2+w,(y0+y1)/2+88);c.closePath();});}}
const KIN=[['backs',21.3],['thumbs',22.95],['between',24.35]];
const washAt=t=>{const i=KIN.reduce((m,q,j)=>t>=q[1]?j:m,0),a=wash(t,KIN[i][0]),b=i?wash(t,KIN[i-1][0]):a,w=i?sm(t,KIN[i][1],KIN[i][1]+.4):1,m=k=>({x:mix(b.ik[k].x,a.ik[k].x,w),y:mix(b.ik[k].y,a.ik[k].y,w),a:mix(b.ik[k].a,a.ik[k].a,w)});return{t,ik:{N:m('N'),F:m('F')}};};
function D(c,t){clubWall(c,t);const f=.35+.65*sm(t,21.5,22.3);lit(c,DAY,x=>{x.setTransform(1,0,0,1,0,0);
   put(x,ma,X.p('mary',t,{pose:'peel',look:'front',eyes:[[0,[.62,1]],[22.7,[.75,.75]],[23.1,[.62,1]],[23.8,[.9,.05]],[25.1,[.62,1]],[26.2,[.9,.05]]],arm:{N:{f:0},F:{f:0}},head:4*sm(t,21.8,22.3)*(1-sm(t,23.6,23.85))+2*sm(t,25,25.4),face:{brow:.35*sm(t,23.7,23.9)*(1-sm(t,25,25.4))+.25,worry:.35,smile:-.05}}),{x:1392,y:1960,m:1008,dir:-1});
   put(x,dw,X.p('des',t,{...washAt(t),pose:'wash',foam:f,eyes:[[0,[.1,.75]],[23.95,[.85,.1]],[24.6,[.1,.75]],[25.2,[.85,.1]],[26.4,[.1,.75]],[27.0,[.85,.1]]],face:{worry:.15,smile:.25},head:2.2*(sm(t,23.95,24.15)-sm(t,24.55,24.8)+sm(t,25.2,25.4)-sm(t,26.4,26.6))}),{x:540,y:1098,m:814,mu:1000,mid:570,sole:1345});});
 c.setTransform(1,0,0,1,0,0);c.fillStyle='#f3efec';c.fillRect(0,1012,1920,70);c.fillStyle='#ffffff';c.fillRect(0,1012,1920,14);c.fillStyle=INK;c.fillRect(0,1006,1920,7);}
// ---------------------------------------------------------------- E: she wipes her hands down her apron. the tap is right beside her
const WP=T(0,[[27.80,.42,1,.9],[28.22,.34,0,.9],[28.56,.40,1,.9]]);
function apron(c,t){const u=sm(t,27.42,27.78),dn=WP(t),o={x:930,y:958,m:kz(958)*1.02};cam(c,830,598,1.72);KW.back(c,t,{drip:true});dark(c,935,956,92,11);
  lit(c,DAY,x=>{cam(x,830,598,1.72);const P=u<1?{pose:'hang',to:'wipe',u}:{pose:'wipe',to:'wipe2',u:dn};put(x,ma,X.p('mary',t,{...P,eyes:[[0,[.35,1]],[28.95,[.8,.2]]],head:3*(1-sm(t,28.9,29.2)),chest:1.4*dn*(1-sm(t,29,29.3)),y:5*dn,face:{smile:.2}}),o);});cam(c,830,598,1.72);KW.front(c,t,{bench:false});}
// ---------------------------------------------------------------- E2: and the same bare fingers put the last peach on somebody's ice cream
const {dessert,slice}=require('./dessert'),HTK=S.art('handtake').layers.all,HDN=T(0,[[29.00,.30,1,.9]]),AWAY=T(0,[[29.50,.42,1,.9]]);
const wedge=(c,x,y,k,a)=>slice(c,x,y,0,a,k,v=>v,INK,7);
function place(c,t){clubWall(c,t,false);
 const X0=800,Y0=1200,DW=700,TOPY=478,h=HDN(t),aw=AWAY(t),got=t<29.42,sq=.03*Math.exp(-(t-29.34)*9)*sin(Math.max(0,t-29.34)*40)*(t>29.34?1:0);
 dessert(c,{x:X0,y:Y0,w:DW,lw:7,spoon:false,wob:sq,shadow:'rgba(90,80,130,.22)'});
 const wx=got?mix(X0+340,X0+8,h):X0+8,wy=got?mix(TOPY-430,TOPY,h):TOPY,a=-24-6*(1-h)-7*aw,k=.70,hx=mix(wx,X0+560,aw),hy=mix(wy,TOPY-420,aw),r=a*Math.PI/180,op=sm(t,29.40,29.50);
 const W=(u,v)=>{const th=v<500&&u<560?-34*op*sm(u,620,380):26*op*sm(u,620,380),p=(u-250)*k,q=(v+th-520)*k;return[hx+p*Math.cos(r)-q*Math.sin(r),hy+p*Math.sin(r)+q*Math.cos(r)];};
 const paint=()=>{for(const [col,Q]of HTK){c.fillStyle=col;c.beginPath();for(const q of Q){q.forEach((p,i)=>{const z=W(p[0],p[1]);i?c.lineTo(...z):c.moveTo(...z);});c.closePath();}c.fill('evenodd');}};
 const cuff=()=>{const P=(L,f,w)=>{c.beginPath();L.forEach((p,i)=>{const z=W(...p);i?c.lineTo(...z):c.moveTo(...z);});if(f){c.closePath();c.fillStyle=f;c.fill();}else{c.strokeStyle=INK;c.lineWidth=w;c.lineJoin='round';c.stroke();}};P([[1532,292],[3200,250],[3200,830],[1500,784]],'#fbeedb');P([[1524,640],[3200,640],[3200,830],[1500,784]],'#e6d5b8');P([[1500,286],[1540,278],[3200,250]],null,7);P([[1486,776],[1530,792],[3200,830]],null,7);};
 if(!got)wedge(c,wx,wy,1.85,-8);paint();cuff();if(got){wedge(c,wx,wy,1.85,-8);c.save();c.beginPath();[[150,330],[520,300],[560,330],[600,470],[470,478],[440,474],[330,492],[180,470]].forEach((p,i)=>{const z=W(...p);i?c.lineTo(...z):c.moveTo(...z);});c.closePath();c.clip();paint();c.restore();}}
// ---------------------------------------------------------------- at the long table
const TM=588;
function table(c,t,CM,f,o={}){cam(c,...CM);HT.back(c,t,o);lit(c,DAY,x=>{cam(x,...CM);f(x);});cam(c,...CM);HT.table(c);if(o.on)lit(c,DAY,x=>{cam(x,...CM);o.on(x);});cam(c,...CM);HT.front(c,t,{table:false});}
const bowlAt=(c,x,y,s_,d=1)=>{bs.set(c,([a,b])=>[x+(a-854)*s_*d,y+(b-712)*s_],s_);bs.bowl((a,b)=>[a,b]);};
// empty glass bowls, one in the other
function empties(c,x,y,k,n){c.save();c.translate(x,y);c.scale(k,k);for(let i=0;i<n;i++){const Y=-i*17;PO(c,'rgba(214,236,246,.92)',4/k,()=>{c.moveTo(-60,Y-58);c.quadraticCurveTo(-54,Y-6,-22,Y);c.lineTo(22,Y);c.quadraticCurveTo(54,Y-6,60,Y-58);c.closePath();});PO(c,'#eef8fc',4/k,()=>c.ellipse(0,Y-58,60,11,0,0,7));if(i===n-1){c.fillStyle='#f7dfb0';c.beginPath();c.ellipse(4,Y-55,34,5,0,0,7);c.fill();}}c.restore();}
// F: the whole club has ice cream. everybody at another pace, and then everybody stops at once, the spoon in the mouth
const {eater,eating,still,eat}=require('./people/eaters'),EAT=[['club-a',360,1.0],['club-c',770,.98],['club-b',1165,.93],['club-d',1568,1.0]].map(([n,x,k],i)=>({e:eater(n),x,k,i,up:30.62+[.10,.0,.26,.17][i]}));
for(const q of EAT){q.o=0;for(let o=0;o<9;o+=.04)if((eating(q.up+o,q.i+1).eat||0)<.001&&(eating(q.up+o-.12,q.i+1).eat||0)<.001&&(eating(q.up-.9+o,q.i+1).eat||0)>.3){q.o=o;break;}}
function quiet(c,t){table(c,t,[960,610,1.17],x=>{for(const q of EAT){let p;if(t<q.up)p=eating(t+q.o,q.i+1);else{const u=(t-q.up)/.48,st=still(t,q.i),a=eating(q.up+q.o,q.i+1),w=sm(u,0,1);p=u<1?{...eat(u),breath:mix(a.breath,st.breath,w),head:mix(a.head,st.head,w),chest:mix(a.chest||0,st.chest,w),nod:mix(a.nod||0,st.nod,w)}:{...st,face:{...st.face,lid:mix(.5,1,sm(t,q.up+.48,q.up+.7)),smile:mix(.9,1.06,sm(t,q.up+.48,q.up+.8))}};}
    const s=.325*q.k;q.e.draw(x,p,([a,b])=>[q.x+(a-512)*s,842+(b-1468)*s],s);}},{on:x=>{for(const [a,b]of[[250,846],[610,852],[985,846],[1390,852],[1690,848]])plates(x,a,b,.62,1);}});}
const SV=T(0,[[33.95,.5,1,.92]]),GO=T(0,[[34.05,.95,1,.8]]);
function hers(c,t){const u=SV(t),g=GO(t),CM=[960,600,1.32];table(c,t,CM,x=>{
   put(x,kv,X.p('kev',t,{pose:'spoon',noChair:true,eyes:[[0,[.75,.6]],[32.0,'bev'],[32.7,[.75,.6]],[33.6,'bev'],[34.1,[.7,.7]],[35.3,[.3,.95]]],arm:{F:{f:3*sin((t-32)*9)*sm(t,32.1,32.3)*(1-sm(t,33.2,33.5)),u:-3*sm(t,34.6,35.2)}},head:2*sm(t,32.05,32.3)*(1-sm(t,33.3,33.6)),face:{brow:.5*sm(t,32,32.3)*(1-sm(t,33.6,34)),smile:.2+.6*sm(t,34.1,34.6)}}),{x:620,y:1118,m:TM});
   put(x,bs,X.p('bev',t,{pose:'push',noChair:true,...shove(u),bowl:false,eyes:[[0,[.7,.5]],[32.6,[.9,.05]],[33.9,[.75,.6]],[35.2,[.9,.05]]],face:{smile:-.45,brow:.3*sm(t,35.3,35.5)*(1-sm(t,36.2,36.5))}}),{x:1290,y:1146,m:TM,dir:-1});},
  {on:x=>{const s_=TM/880;bowlAt(x,mix(1290-(854-380)*s_,852,g),mix(800,822,g),s_,-1);empties(x,600,846,1.0,3);}});}
// Kevin lays his spoon into the top bowl before he holds up two fingers
const REL=40.0,inBowl=(x,f,t0=0)=>{x.save();x.beginPath();x.moveTo(t0>=REL?906:860,560);x.lineTo(1060,560);x.lineTo(1060,741);x.lineTo(1019,741);x.quadraticCurveTo(1010,752.5,960,752.5);x.quadraticCurveTo(910,752.5,901,741);x.lineTo(t0>=REL?906:860,741);x.closePath();x.clip();f();x.restore();};
const spoonIn=(x,t)=>{const v=sm(t,REL,REL+.14),q=(a,b)=>[mix(a[0],b[0],v),mix(a[1],b[1],v)],l=[q([990,752],[984,762]),q([940,744],[930,738]),q([884,732],[876,716])];x.lineCap=x.lineJoin='round';for(const [w,col]of[[12.5,'#1a1512'],[6,'#c9ced6']]){x.strokeStyle=col;x.lineWidth=w;x.beginPath();x.moveTo(...l[0]);x.quadraticCurveTo(...l[1],...l[2]);x.stroke();}};
function four(c,t){const CM=[930,560,1.22];const dn=sm(t,39.55,39.93),
  K=()=>X.p('kev',t,{pose:'spoon',to:'two',u:sm(t,40.12,40.6),spoon:t<REL,noChair:true,eyes:[[0,[.7,.8]],[37.2,'mate'],[38.75,[.85,-.15]],[39.5,[.8,.75]],[40.15,'mate'],[41.6,[-.7,.9]]],arm:{F:{f:13*dn*(1-sm(t,40.12,40.5))+2.5*sin((t-40.6)*12)*sm(t,40.6,40.7)*(1-sm(t,41.1,41.3)),u:5.5*dn*(1-sm(t,40.12,40.5))}},head:2*dn*(1-sm(t,40.12,40.4))-2*sm(t,40.45,40.6)+3*sm(t,41.55,41.75),face:{brow:.6*sm(t,37.3,37.6)*(1-sm(t,38.7,39))+.4*sm(t,41.5,41.7),smile:.25-.3*sm(t,41.5,41.8),worry:.3*sm(t,41.5,41.8)}});table(c,t,CM,x=>{
   put(x,mate,X.p('mate',t,{pose:'point',lines:3,...write(t),eyes:[[0,'page'],[36.9,[.75,.75]],[37.8,'page'],[39.0,[.75,.75]],[40.75,'page'],[41.45,[.75,.75]]],head:1.5*sm(t,39,39.2)*(1-sm(t,40.4,40.7))+2.5*sm(t,41.35,41.5)}),{x:1215,y:1150,m:TM*1.04,dir:-1});
   if(t>=REL)spoonIn(x,t);put(x,kv,K(),{x:640,y:1118,m:TM});},
  {on:x=>{empties(x,960,850,1.0,4);if(t>39.5&&t<REL)inBowl(x,()=>put(x,kv,K(),{x:640,y:1118,m:TM}));if(t>=REL)inBowl(x,()=>spoonIn(x,t),t);}});}
function lick(c,t){const CM=[930,590,1.34];table(c,t,CM,x=>{
   put(x,dt,X.p('des',t,{pose:'fork',fork:false,look:'hat',noChair:true,chair:false,nap:false,ik:{F:{x:40,y:150,a:80}},eyes:[[0,'jay'],[44.9,[.7,-.4]],[45.6,'jay'],[46.5,[.4,.9]]],head:1.5*sm(t,46.3,46.6),face:{worry:.55,smile:-.05+.15*sm(t,45,45.3)}}),{x:1285,y:1216,m:TM,dir:-1});
   const a=sm(t,42.95,43.2)*(1-sm(t,45.0,45.3));const k=1-a,L_=lickAt(t),shutE=sm(a,.18,.42)*(1-sm(a,.58,.86));put(x,jl,X.p('jay',t,{pose:'bowl',chair:false,look:a>.5?'awake':'happy',tongue:L_.tongue*sm(k,.55,.95),head:L_.head*k,hy:L_.hy*k,bowl:{x:mix(14,0,k),y:mix(26,L_.bowl.y,k),a:mix(-6,L_.bowl.a,k)},eyes:[[0,[.5,.9]],[43.1,'des'],[45.1,[.5,.9]]],face:{brow:.4*a,smile:.3,lid:shutE}}),{x:610,y:1162,m:TM});},{on:x=>empties(x,860,850,.9,1)});}
// ---------------------------------------------------------------- J: she stands in the kitchen door and is proud
// the wooden club chair, whole (in the drawing Des sits on it, so the hidden half is filled in here)
const CH=(X,Y)=>[(X-720)/.85+100,Y/.85+400],chP=(col,P)=>{const I=(a,b)=>[a,b],q=P.map(p=>CH(...p));dt.poly(q,I,col);dt.line(q.concat([q[0]]),I,8,INK);};
const chair=(c,x,y,s_)=>{dt.set(c,([a,b])=>[x+(a-460)*s_,y+(b-1398)*s_],s_);const I=(a,b)=>[a,b];
 chP('#8f4a1f',[[1174,505],[1212,505],[1232,768],[1190,768]]);dt.part('chair',I);dt.poly([[897,378],[930,372],[922,430],[917,476],[896,440]].map(p=>CH(...p)),I,'#8f4a1f');
 for(const X of[948,990])chP('#c07238',[[X,92],[X+17,92],[X+40,466],[X+24,466]]);chP('#c07238',[[1022,38],[1050,40],[1062,60],[1098,480],[1066,480],[1036,94],[1022,92]]);dt.poly([[1010,43],[1046,45],[1046,88],[1010,90]].map(p=>CH(...p)),I,'#c07238');
 chP('#c98046',[[824,476],[842,458],[905,446],[1000,456],[1120,466],[1226,484],[1236,496],[1180,512],[1032,514]]);chP('#c07238',[[822,480],[1030,514],[1180,512],[1238,496],[1232,524],[1110,540],[1020,550],[822,524]]);};
const DO=T(0,[[48.0,.5,1,.9],[50.6,.6,0,.95]]);
function door(c,t){const CM=[850,560,1.15];cam(c,...CM);HD.back(c,t,{});dark(c,962,968,110,12);dark(c,300,1006,130,14);dark(c,500,1000,130,11);lit(c,DAY,x=>{cam(x,...CM);const m=HD.size(968)/1.72,md=HD.size(1004)/1.72;
   put(x,ma,X.p('mary',t,{pose:'folded',eyes:[[0,[.9,.25]],[47.9,[.9,.35]],[48.7,'des'],[51.2,[.9,.1]],[52.4,'des']],head:-1.5*sm(t,49.9,50.3),chest:-1.2*sm(t,49.9,50.4),face:{smile:.55-.35*sm(t,48.6,48.9)+.25*sm(t,51.4,52),brow:.4*sm(t,49.8,50)*(1-sm(t,50.8,51.2))}}),{x:955,y:966,m,dir:-1});
   chair(x,492,1000,md/833);const u=DO(t);
   put(x,ds,X.p('des',t,{pose:'hang',to:'palm',u,look:'hat',eyes:[[0,'mary'],[48.05,[.55,.95]],[48.5,'mary']],chest:2*u,face:{smile:.25*(1-sm(t,50.2,50.6)),worry:.4,brow:.3*u}}),{x:292,y:1006,m:md});});cam(c,...CM);HD.front(c,t);}
// ---------------------------------------------------------------- K: the copper door. behind it there is a rake
const OPEN=T(.80,[[53.28,.66,1,.93]]);
// her arm on the door: she pulls it all the way open, then lets go
const mw=require('./m7crew').mary();mw.g.poses.pull={...mw.g.poses.wave,back:mw.g.poses.wave.back.map(a=>a.part.length===0?{...a,S:[662,440],E:[792,588],W:[918,498]}:a)};
// where a point of the open leaf is when the leaf stands at d (places/shed.js), and her hand flat on it, pushing it back to the wall
const leafAt=(d,x,y)=>{const a_=d*130.9,r=a_*Math.PI/180,hx=mix(814.8,771.7,sm(a_,45,112)),v=(771.7-x)/189.5,q=1+.13*Math.max(0,v)*(sin(r)-sin(130.9*Math.PI/180)*(a_-90)/40.9);return[hx+v*288.7*Math.cos(r)*q,545+(y-545)*q];};
const PL=t=>{const k=SH.size(962)/1.72/1000*(1/1),q0=leafAt(OPEN(t),716,566),h=[q0[0]-46,q0[1]+24],S_=[566+(662-500)*k,962-(1500-440)*k],dx=h[0]-S_[0],dy=h[1]-S_[1],l1=197*k,l2=155*k,d=Math.min(Math.hypot(dx,dy),(l1+l2)*.995),g=Math.atan2(dy,dx),b=Math.acos(cl((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1)),t1=g+b,E_=[S_[0]+Math.cos(t1)*l1,S_[1]+Math.sin(t1)*l1],t2=Math.atan2(h[1]-E_[1],h[0]-E_[0]),D=180/Math.PI,u=t1*D-48.7;return{u,f:t2*D+35.5-u};};
function shed(c,t){const CM=[905,590,1.22];cam(c,...CM);SH.back(c,t,{door:OPEN(t),behind:'rake',light:0});const sz=y=>SH.size(y)/1.72;dark(c,560,964,110,12);dark(c,1330,960,60,8);lit(c,[[[120,380,'rgba(255,170,84,.20)'],[1700,900,'rgba(50,24,70,.20)']]],x=>{cam(x,...CM);
   put(x,t<54.5?mw:mh,X.p('mary',t,{...(t<54.02?{pose:'pull',arm:{F:PL(t)}}:t<54.5?{pose:'pull',to:'hang',u:sm(t,54.02,54.48),arm:{F:(q=>{const w=1-sm(t,54.02,54.40);return{u:q.u*w,f:q.f*w};})(PL(t))}}:{pose:'hang'}),look:'hat',eyes:[[0,[.9,.05]],[55.0,[.85,.1]],[56.6,'mate'],[57.4,[.85,.1]],[59.25,'mate']],head:-2*sm(t,54.6,54.9)*(1-sm(t,55.4,55.8)),face:{brow:.7*sm(t,54.45,54.65)*(1-sm(t,55.6,56.2)),worry:.3+.5*sm(t,57,57.5),smile:-.35}}),{x:566,y:962,m:sz(962)});
   put(x,mate,X.p('mate',t,{pose:'hang',eyes:[[0,'mary'],[54.6,[.9,.1]],[56.0,'mary'],[60.4,[.95,.1]]],lv:{droop:.25*sm(t,55.5,56)},head:1.5*sm(t,59,59.4)}),{x:1330,y:958,m:sz(958)*1.0,dir:-1});});cam(c,...CM);SH.front(c,t,{bench:true});}
// ---------------------------------------------------------------- L: her hand finds the right spot
// she shuts the door, presses once: there it is, the kitchen of 1907. presses again: gone
const PR=T(1,[[61.04,.32,.30,.95],[61.44,.14,0,.95],[61.70,.18,.34,.9],[62.16,.13,0,.95],[62.46,.34,1,.9]]),SHUT=T(.32,[[61.02,.36,0,.95]]),OLD=require('./places/old').hall();
function spot(c,t){const CM=[1150,500,2.05],d=Math.max(0,SHUT(t));cam(c,...CM);const on=sm(t,61.56,61.62)*(1-sm(t,62.27,62.33));SH.back(c,t,{door:d,behind:'rake',rake:false,light:on});
 if(on>0){c.save();c.beginPath();c.arc(959,378,49,0,7);c.clip();c.globalAlpha=on;c.translate(959,378);c.scale(.155,.155);c.translate(-600,-520);OLD.back(c,t,{steam:0});c.restore();c.save();c.beginPath();c.arc(959,378,49,0,7);c.clip();c.fillStyle=`rgba(255,226,150,${.26*on})`;c.fillRect(900,320,120,120);c.strokeStyle=`rgba(255,255,255,${.42*on})`;c.lineWidth=9;for(const u of[-14,8]){c.beginPath();c.moveTo(930+u,420);c.lineTo(985+u,330);c.stroke();}c.restore();c.strokeStyle=INK;c.lineWidth=3.4;c.globalAlpha=on;c.beginPath();c.arc(959,378,49,0,7);c.stroke();c.globalAlpha=1;}
 lit(c,[[[900,480,'rgba(255,170,84,.14)'],[1700,900,'rgba(50,24,70,.22)']]],x=>{cam(x,...CM);const m=SH.size(958)/1.72,u=PR(t);
   put(x,mate,X.p('mate',t,{pose:'door',ik:{F:press(u)},eyes:[[0,[.8,.5]],[61.62,[.95,-.35]],[62.12,[.8,.3]],[62.52,[-.95,.1]]],lv:{bloom:.6*on,droop:.40*sm(t,62.30,62.7)},head:-2.5*on-2*sm(t,62.5,62.8)}),{x:1290,y:958,m,dir:-1});});}
const SHOTS=[A,A2,A,B,C,C2,D,apron,place,quiet,hers,four,lick,door,shed,spot];
function frame(c,t){const f=SHOTS[shot(t)];if(f)f(c,t);else{c.setTransform(1,0,0,1,0,0);c.fillStyle='#333';c.fillRect(0,0,1920,1080);}}
module.exports={frame,END,wav:V.wav};if(require.main===module)S.run(module.exports);
