// Episode 3, scene 14: Home. The yard at dusk, then the kitchen. The last tub of peach ice cream gets boiled, and Des tastes it
const E=require('./ep3'),{cam,cl,mix,sm,sin,cos,K:T,lit,put}={...E,lit:require('./light').lit},S=require('./stage'),S3=require('./set3'),{Art3}=S3,{Place}=require('./place'),OUT=require('./places/outside'),LAT=require('./places/later');
const Kt=require('./places/kitchen'),{jayPhone,typeAt}=require('./people/jayphone'),{desFit,twist}=require('./people/desfit'),{des}=require('./people/desstand'),{pan}=require('./people/desstand'),{mateStand}=require('./people/matestand'),{jayStand}=require('./people/jaystand'),{CraigSit}=require('./people/craigsit');
const jp=jayPhone(),df=desFit(),ds=des(),mate=mateStand(),jay=jayStand(),craig=new CraigSit(),FAR=new Place('bstepw'),NEAR=new Place('bstepc'),W=Kt.wide('night'),C=Kt.close('night'),TK=OUT.tank(),FZ=LAT.freezer();W.A=new Art3('deskitnT');C.A.Y.layers.table.forEach(q=>{if(q[0]==='#ffc15a')q[0]='#fdc850';});
const END=55.75,X=E.cast('M14',{jay:jp,des:df,mate,kev:jp},{seed:2,gz:{jay:{des:[-.9,.1],mate:[-.9,0],phone:[.5,1],rest:[.5,1]},des:{mate:[.9,-.4],jay:[.95,-.1],tap:[.6,.7],rest:[.6,.7]},mate:{des:[.8,.5],jay:[.6,.2],page:[.55,1],rest:[.55,1]}}}),V=X.V;
const CUT=[0,8.62,21.96,23.62,24.9,27.02,31.59,34.59,38.84,40.02,42.95],shot=t=>{let i=0;while(i+1<CUT.length&&t>=CUT[i+1]-1e-6)i++;return i;};
// ---------------------------------------------------------------- the yard, no longer day, not yet night
const hx=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),mx=(a,b,k)=>'#'+hx(a).map((v,i)=>Math.round(mix(v,hx(b)[i],k)).toString(16).padStart(2,'0')).join(''),memo=new Map();
const dusk=c=>{if(c[0]!=='#')return c;let r=memo.get(c);if(r)return r;const [a,b,d]=hx(c),m=Math.max(a,b,d);r=m<34?c:d>a+6&&m<150?mx(mx(c,'#8a5a86',.62),'#d98a76',.16):mx(mx(c,'#ff9a5c',.13),'#ffffff',.05);memo.set(c,r);return r;};
FAR.tint=NEAR.tint=TK.A.tint=dusk;
const SKY=[[0,'#5f5a9c'],[.16,'#9a6a9c'],[.30,'#e08a86'],[.42,'#ffb16c'],[.55,'#ffd08a'],[1,'#ffd08a']];
function sky(c,t){const g=c.createLinearGradient(0,0,0,1080);for(const [a,b]of SKY)g.addColorStop(a,b);c.fillStyle=g;c.fillRect(-200,-200,2320,1500);for(const [x,y,w,col]of[[300,196,330,'rgba(255,214,170,.55)'],[760,262,420,'rgba(255,226,180,.50)'],[90,300,280,'rgba(250,178,150,.45)']]){const X_=((x+t*7)%1500)-120;c.fillStyle=col;c.beginPath();c.ellipse(X_,y,w*.5,11,0,0,7);c.ellipse(X_+w*.18,y-9,w*.26,10,0,0,7);c.ellipse(X_-w*.16,y+8,w*.3,8,0,0,7);c.fill();}}
const yard=(c,t)=>{sky(c,t);FAR.layer(c,'land',t);FAR.leaves(c,t,{x:150,y:50});};
const SUN=[[[0,300,'rgba(255,176,92,.17)'],[1500,700,'rgba(90,50,120,.10)']]];
require('@napi-rs/canvas').GlobalFonts.registerFromPath(__dirname+'/art/patrick-hand-latin-400-normal.ttf','Chalk');
const TI=S.tinter([1,.965,.945]);for(const p of[jp,df,ds,mate,jay])p.tint=TI;craig.tint=TI;df.gold=true;
const pf=df.part.bind(df);df.part=(n,F)=>{if(n!=='tap')pf(n,F);};
const dark=(c,x,y,rx,ry,a=.30)=>{c.fillStyle=`rgba(80,26,44,${a})`;c.beginPath();c.ellipse(x,y,rx,ry,0,0,7);c.fill();};
const craigAt=a=>q=>[a.x+(q[0]-760)*a.s,a.y+(q[1]-1160)*a.s];
const sleep=(t,o={})=>({breath:.5+.9*sin(t*1.5),chest:.9*sin(t*1.5),head:2+.4*sin(t*.45),hy:4,paw:0,cheek:0,chew:0,face:{lid:1,gaze:[-.2,.2],brow:0,open:0,wide:0,...o}});
const doCraig=(x,t,a,o)=>{craig.t=t;craig.draw(x,sleep(t,o),craigAt(a),a.s);};
const tapAt=(x,y,m)=>({x:x-(862-480)*m/833,y:y+(1272-497)*m/833,m,mu:833,mid:480,sole:1272});
const handle=t=>t<7.4?twist(t*.8,1):t<9.3?{turn:288}:t<11.2?twist(t-9.3,1.1):{turn:100,ik:{N:{x:9,y:0,a:7}}};
// ---------------------------------------------------------------- A: the yard. Jayden on the step, Craig asleep, Des at the tank
// over there, still at it: the bowls club, its lights on, and Kevin, who does not agree
function club(c,t){const x0=742,y0=646,I='#1a1512',P=(f,w,fn)=>{c.beginPath();fn();if(f){c.fillStyle=f;c.fill();}if(w){c.strokeStyle=I;c.lineWidth=w;c.lineJoin=c.lineCap='round';c.stroke();}};
 c.save();c.translate(x0,y0);S3.glow(c,0,-34,120,.30,'255,214,120');
 P('#cf9f86',3,()=>c.rect(-68,-40,136,40));P('#4d7257',3,()=>{c.moveTo(-80,-38);c.lineTo(-58,-64);c.lineTo(58,-64);c.lineTo(80,-38);c.closePath();});
 for(const x of[-56,-24,34])P('#ffd772',2.4,()=>c.rect(x,-30,20,14));P('#8a4a35',2.4,()=>c.rect(8,-30,15,30));P('#f6ecd6',2.4,()=>c.rect(-27,-58,54,15));c.fillStyle=I;c.font='700 11.5px S12';c.textAlign='center';c.textBaseline='alphabetic';c.fillText('BOWLS',0,-46.6);c.textAlign='left';
 // the light over the green
 P(null,4,()=>{c.moveTo(94,6);c.lineTo(94,-74);});P('#fff3c4',2.4,()=>c.rect(84,-82,20,9));S3.glow(c,94,-76,46,.5,'255,240,180');
 P('#7f9a4c',2.6,()=>{c.moveTo(-92,14);c.lineTo(-80,1);c.lineTo(110,1);c.lineTo(122,14);c.closePath();});for(const [x,y]of[[-50,9],[-42,11],[-46,6]]){c.fillStyle=I;c.beginPath();c.arc(x,y,2.4,0,7);c.fill();}
 const up=sm(t,6.55,6.78)*(1-sm(t,8.35,8.7)),man=(x,y,h,a,b)=>{c.save();c.translate(x,y);const k=h/30;c.scale(k,k);P('#f3e6d6',2,()=>{c.moveTo(-4.5,0);c.lineTo(-5,-20);c.lineTo(5,-20);c.lineTo(4.5,0);c.closePath();});c.strokeStyle=I;c.lineWidth=5;c.lineCap='round';for(const [s,q]of[[-1,a],[1,b]]){c.beginPath();c.moveTo(s*4,-18);c.lineTo(s*(4+9*cos(q)),-18-10*sin(q));c.stroke();c.strokeStyle='#f3e6d6';c.lineWidth=2.6;c.stroke();c.strokeStyle=I;c.lineWidth=5;}
  P('#e6a37e',1.8,()=>c.arc(0,-24.5,4.3,0,7));P('#fbf4e6',1.8,()=>{c.ellipse(0,-27.6,7.4,1.9,0,0,7);});P('#fbf4e6',1.6,()=>{c.arc(0,-28,3.8,Math.PI,0);});c.restore();};
 const hop=up*3*Math.abs(sin((t-6.6)*7.4));
 man(-22,12,30,-1.1,-1.0);man(62,11,30,-1.15,-1.0);man(14,13-hop,31,mix(-1.1,1.15+.25*sin(t*15),up),mix(-1.0,1.15-.25*sin(t*15),up));c.restore();}
function A(c,t){const CM=[930,560,1.06];cam(c,...CM);yard(c,t);club(c,t);dark(c,330,786,90,9);dark(c,1010,702,110,8);dark(c,1262,706,84,7);const up=sm(t,6.55,6.72)*(1-sm(t,8.2,8.5));
 lit(c,SUN,x=>{cam(x,...CM);put(x,df,X.p('des',t,{pose:'fit',look:'hat',...handle(t),eyes:[[0,'tap'],[3.3,'jay'],[5.4,'jay'],[6.45,'tap'],[6.95,[.95,-.5]]],head:-5*sm(t,3.3,3.5)*(1-sm(t,6.45,6.6)),face:{worry:.4,smile:-.05}}),tapAt(415,588,204));
  put(x,jp,X.p('jay',t,{pose:'phone',look:up>.5?'awake':'tired',blanket:false,...(t<2.6?typeAt(t):{}),eyes:[[0,'phone'],[3.0,[-.9,.15]],[5.0,'phone'],[5.7,[-.9,.15]],[6.55,[.95,-.35]],[8.3,'phone']],head:-3*up,face:{worry:.5}}),{x:1010,y:716,m:236,mu:1230,mid:560,sole:1150});
  doCraig(x,t,{x:1262,y:712,s:.186},{brow:.4*up});});cam(c,...CM);FAR.leaves(c,t,{x:150,y:50});}
// ---------------------------------------------------------------- B: at the tank. she has the page open
function B(c,t){const CM=[830,650,1.3];cam(c,...CM);const A_=TK.A;sky(c,t);A_.still(c,'land');A_.leaves(c,'leaf',t,{x:806,y:400,r:190,k:.7});S3.glow(c,203,437,150,.16,'255,205,90');
 lit(c,SUN,x=>{cam(x,...CM);put(x,jp,X.p('jay',t,{pose:'phone',look:'tired',blanket:false,eyes:[[0,'phone']]}),{x:330,y:612,m:104,mu:1230,mid:560,sole:1150});doCraig(x,t,{x:438,y:612,s:.083});});
 cam(c,...CM);dark(c,560,990,86,10);dark(c,930,946,150,13);A_.put(c,'tank');
 const hot=sm(t,10.5,11.6);
 lit(c,SUN,x=>{cam(x,...CM);const ask=t>10.8;
  put(x,mate,X.p('mate',t,{pose:'point',lines:0,...require('./people/matestand').run(.75-.25*sm(t,18.8,19.4)),eyes:[[0,'page'],[10.7,'des'],[13.6,'page'],[14.2,'des'],[19.0,'des'],[21.4,'page']],lv:{droop:.35*sm(t,13,14)},head:1.5*sm(t,14,14.4)}),{x:606,y:986,m:360,dir:1});
  put(x,df,X.p('des',t,{pose:'fit',look:'hat',...handle(t),eyes:[[0,'tap'],[11.9,[.75,.95]],[12.7,[.3,.6]],[13.3,'tap'],[16.0,[-.9,-.1]],[17.3,[-.9,-.1]],[18.9,[.2,-.9]],[20.0,[-.9,-.1]]],head:-6*sm(t,16,16.25)-3*sm(t,18.8,19.1)*(1-sm(t,19.9,20.1)),face:{worry:.35+.4*sm(t,11.7,12)*(1-sm(t,13,13.4)),brow:.7*sm(t,11.75,11.95)*(1-sm(t,12.8,13.2)),smile:.1}}),tapAt(1104,590,374));});
 cam(c,...CM);if(t>10.35)S3.water(c,t,1050,694,1004,15,sm(t,10.35,10.55)*(1-sm(t,19.1,19.4)));if(hot>0)S3.steam(c,1050,880,t,1.6,.8*hot*(1-sm(t,19.4,20.4)),{w:7,n:4});S3.motes(c,t,{n:12,x0:200,x1:1500,y0:380,y1:960,a:.3,col:'255,220,170'});}
// ---------------------------------------------------------------- the page: an empty box
function pageBox(c,t){c.setTransform(1,0,0,1,0,0);c.fillStyle='#b2563f';c.fillRect(0,0,1920,1080);const g=c.createLinearGradient(0,0,1920,1080);g.addColorStop(0,'rgba(255,190,110,.30)');g.addColorStop(1,'rgba(70,30,90,.30)');c.fillStyle=g;c.fillRect(0,0,1920,1080);
 c.save();c.translate(940+3*sin(t*1.1),560+3*sin(t*.9));c.rotate(-.035+.004*sin(t*.8));c.lineJoin='round';c.strokeStyle='#1a1512';c.lineWidth=9;c.fillStyle='#a8542a';c.beginPath();c.roundRect(-800,-440,1600,1100,16);c.fill();c.stroke();c.fillStyle='#f7f1e2';c.beginPath();c.roundRect(-760,-404,1520,1080,8);c.fill();c.lineWidth=6;c.stroke();
 const w=(s,x,y,z,col)=>{c.font=z+'px Chalk';c.textBaseline='alphabetic';c.fillStyle=c.strokeStyle=col;c.lineWidth=z*.035;c.fillText(s,x,y);c.strokeText(s,x,y);};w('RECOMMENDATION:',-640,-200,132,'#33475e');
 c.fillStyle='#fffdf6';c.strokeStyle='#33475e';c.lineWidth=9;c.beginPath();c.moveTo(-640,-120);c.lineTo(622,-128);c.lineTo(628,330);c.lineTo(-636,336);c.closePath();c.fill();c.stroke();c.restore();
 // her pencil comes, waits, and goes away again
 const u=T(0,[[22.02,.5,1,.95],[23.0,.55,0,.95]])(t),k=1.28,tx=mix(1080,660,u)+4*sin(t*2.3),ty=mix(1560,730,u)+5*sin(t*1.7);lit(c,SUN,x=>{x.setTransform(1,0,0,1,0,0);mate.set(x,([a,b])=>[tx+(a-828)*k,ty+(b-888)*k],k);const F=(a,b)=>[a,b];mate.part('pen',F);
  // the forearm goes on out of the picture
  const d=[-.885,.465],n=[-d[1],d[0]],P0=[612,884],tube=(w0,w1,col)=>mate.poly([[P0[0]+n[0]*w0,P0[1]+n[1]*w0],[P0[0]+d[0]*1500+n[0]*(w0-6),P0[1]+d[1]*1500+n[1]*(w0-6)],[P0[0]+d[0]*1500+n[0]*(w1+6),P0[1]+d[1]*1500+n[1]*(w1+6)],[P0[0]+n[0]*w1,P0[1]+n[1]*w1]],F,col);
  tube(-27,25,'#1a1512');tube(-19,17,'#f0954f');tube(6,17,'#bd6130');
  mate.within([[596,660],[900,660],[900,1100],[596,1100]],F,()=>mate.part('pointN',F));});}
const e0=craig.eye.bind(craig);craig.eye=(E_,hd,lid,g,o)=>e0(E_,hd,E_===craig.D.eyes.N&&craig.one!==undefined?craig.one:lid,g,o);
function wink(c,t){const a={x:1389,y:836,s:.443},CM=[1300,585,1.7];cam(c,...CM);sky(c,t);NEAR.layer(c,'land',t);craig.one=T(1,[[23.95,.16,.30,1],[24.62,.14,1,1]])(t);dark(c,1395,828,205,15,.36);lit(c,SUN,x=>{cam(x,...CM);doCraig(x,t,a);});craig.one=undefined;}
// ---------------------------------------------------------------- the freezer: one last tub
const INK='#1a1512',PO=(c,f,w,fn)=>{c.beginPath();fn();if(f){c.fillStyle=f;c.fill();}c.strokeStyle=INK;c.lineWidth=w;c.lineJoin='round';c.stroke();};
function tubTop(c,x,y,r){c.save();c.translate(x,y);c.fillStyle='rgba(60,110,160,.28)';c.beginPath();c.ellipse(14,26,r*1.04,r*1.02,0,0,7);c.fill();PO(c,'#cfe0ec',9,()=>c.ellipse(0,14,r*1.02,r*1.02,0,0,7));PO(c,'#f6fbfd',9,()=>c.arc(0,0,r,0,7));c.strokeStyle='#a9c4d6';c.lineWidth=6;c.beginPath();c.arc(0,0,r*.86,0,7);c.stroke();c.rotate(-.08);PO(c,'#fff6df',6,()=>c.roundRect(-r*.64,-r*.27,r*1.28,r*.54,8));c.font=`${r*.42}px Chalk`;c.textAlign='center';c.textBaseline='middle';c.fillStyle=c.strokeStyle='#5b3a26';c.lineWidth=r*.014;c.fillText('PEACH',0,r*.03);c.strokeText('PEACH',0,r*.03);c.restore();}
function frz(c,t){c.setTransform(1,0,0,1,0,0);FZ.back(c,t);tubTop(c,1080,590,196);FZ.front(c,t);const u=sm(t,24.95,25.45);if(u<1){c.fillStyle='#171219';c.beginPath();const y=mix(1090,-20,u);c.moveTo(0,0);c.lineTo(1920,0);c.lineTo(1920,y);c.lineTo(0,y);c.closePath();c.globalAlpha=1;c.fill();c.fillStyle='#e8eef2';c.fillRect(0,y-26,1920,26);c.fillStyle=INK;c.fillRect(0,y,1920,8);c.fillRect(0,y-34,1920,8);}c.fillStyle=`rgba(20,24,60,${.20*(1-sm(t,25.1,25.6))})`;c.fillRect(0,0,1920,1080);}
// ---------------------------------------------------------------- the kitchen
const cz=y=>C.size(y)/1.7,LP=[[[960,40,'rgba(255,220,130,.12)'],[960,1000,'rgba(60,20,40,.13)']]],TN=S.tinter([.985,.955,.93]);
function knob(c,x,y,k){c.save();c.translate(x,y);c.scale(k,k);c.translate(-862,-497);const t0=df.tint;df.tint=TN;df.set(c,q=>q,1);df.cross((u,v)=>[u,v],20);df.tint=t0;c.restore();}
function closeUp(c,t,CM,f,o={}){for(const p of[ds,mate,jay])p.tint=TN;cam(c,...CM);C.back(c,t,{drip:false,...o});knob(c,971,425,.86);lit(c,LP,x=>{cam(x,...CM);f(x);});cam(c,...CM);C.table(c);if(o.on)o.on(c);C.front(c,t,{table:false});}
const RJ=-15; // his far arm when it hangs, a little in front of him
function lastTub(c,t){const dn=1-sm(t,30.95,31.2);closeUp(c,t,[960,590,1.3],x=>{put(x,mate,X.p('mate',t,{pose:'hang',eyes:[[0,[.7,.35]],[27.3,[.95,0]],[29.6,[.7,.35]]],lv:{droop:.3}}),{x:430,y:1200,m:cz(1200)*.98,dir:1});
  put(x,ds,X.p('des',t,{pose:'tub',look:'down',lookTo:'hat',lu:sm(t,30.9,31.15),eyes:[[0,[.1,.6]]],head:1.5*sin(t*.7),face:{worry:.5,smile:-.05,lid:.05+.95*sm(t,30.88,30.98)*(1-sm(t,31.06,31.2))}}),{x:860,y:1235,m:cz(1235)});
  put(x,jay,X.p('jay',t,{pose:'stop',...(t>29.5?{to:'rest',u:sm(t,29.5,30.1)}:{}),look:'awake',eyes:[[0,[.7,-.1]],[29.7,[.7,.45]]],arm:{F:{u:3*sin(t*2.2)*sm(t,27.1,27.4)*(1-sm(t,29.2,29.6))+RJ*sm(t,29.5,30.1),f:-6*sm(t,29.5,30.1)}},face:{worry:.5,brow:.2}}),{x:1430,y:1190,m:cz(1190),dir:-1,k:.95});});void dn;}
function pot(c,x,y,k,t,o={}){c.save();c.translate(x,y);c.scale(k,k);PO(c,'#8a5a3a',7,()=>{c.moveTo(96,-62);c.lineTo(228,-84);c.quadraticCurveTo(244,-78,236,-62);c.lineTo(98,-40);c.closePath();});PO(c,'#8f9299',7,()=>{c.moveTo(-104,-78);c.lineTo(-96,-8);c.quadraticCurveTo(-94,8,-74,8);c.lineTo(74,8);c.quadraticCurveTo(94,8,96,-8);c.lineTo(104,-78);c.closePath();});c.fillStyle='#b9bcc4';c.beginPath();c.moveTo(-86,-66);c.lineTo(-78,-6);c.lineTo(-54,-2);c.lineTo(-58,-66);c.closePath();c.fill();PO(c,'#6d7078',7,()=>c.ellipse(0,-78,104,24,0,0,7));PO(c,'#ffe2b4',4,()=>c.ellipse(0,-74,90,18,0,0,7));
 for(let i=0;i<9;i++){const u=(t*1.5+i*.37)%1,a=(i*2.4)%6.28,r=(9+(i%3)*4)*Math.sin(Math.PI*u);if(r<1)continue;c.fillStyle=i%3?'#fff3d8':'#ffb870';c.strokeStyle='#c98a4a';c.lineWidth=2.6;c.beginPath();c.ellipse(66*cos(a)*((i*.618)%1),-76+11*sin(a),r*1.3,r,0,0,7);c.fill();c.stroke();}c.restore();}
function boil(c,t){for(const p of[ds,mate,jay])p.tint=TN;const CM=[506,545,1.9],m=W.size(880)/1.7;cam(c,...CM);W.back(c,t,{door:0,hat:false,kettle:false,chairL:false,chairR:true});knob(c,864,440,.52);pot(c,180,552,.62,t);
 lit(c,[[[960,140,'rgba(255,220,130,.10)'],[960,900,'rgba(60,20,40,.13)']]],x=>{cam(x,...CM);put(x,mate,X.p('mate',t,{pose:'hang',eyes:[[0,[.8,.8]]],lv:{droop:.25},head:3}),{x:812,y:868,m,dir:-1});put(x,jay,X.p('jay',t,{pose:'rest',look:'awake',eyes:[[0,[.8,.8]]],head:4,arm:{F:{u:RJ,f:-6}},face:{worry:.4}}),{x:626,y:872,m,dir:-1,k:.95});put(x,ds,X.p('des',t,{pose:'hang',look:'hat',eyes:[[0,[.7,.95]]],head:5,face:{worry:.5}}),{x:410,y:890,m:W.size(890)/1.7,dir:-1});});
 cam(c,...CM);S3.steam(c,180,500,t,1.6,.9,{w:7,n:4});W.front(c,t,{});}
// ---------------------------------------------------------------- he tastes it. he waits for his tooth
// from his mouth (0) down into the pan (2): the bowl of the spoon tips over the rim, and he bends a little after it
// in the mouth (m 1): the bowl of the spoon goes behind his lips
const sip=(u,m)=>{const q=pan(u);return{x:q.x-60*m,y:q.y-46*m,a:q.a+4*m};};
const dip=u=>({x:30*u-10*Math.sin(Math.min(1,u)*Math.PI),y:126*u,a:u<1?6*u:mix(6,-13,sm(u,1,1.9))}),SP=T(.05,[[36.35,.35,-.02,.96],[37.0,.5,.55,.96],[38.45,.4,.9,.95],[39.7,.3,0,.95],[40.32,.45,.6,.96]]);
function taste(c,t){const blow=t<36.15,f1=t<36.72?1:0,u=SP(t),mouth_=sm(t,36.36,36.5)*(1-sm(t,36.62,36.7))+(t<40.02?0:1-sm(t,40.12,40.2)),mw=sm(t,36.38,36.56)*(1-sm(t,36.74,36.95))+sm(t,40.02,40.1)*(1-sm(t,40.24,40.44)),wait=sm(t,37.0,37.2)*(1-sm(t,38.3,38.7)),chew=(sm(t,36.8,36.9)*(1-sm(t,37.5,37.7))+sm(t,40.28,40.36)*(1-sm(t,40.45,40.55)));
 const food=t<36.70||(t>39.5&&t<40.2)?1:0,pf_=.5+.5*sin(t*5.2);
 const des=x=>put(x,ds,X.p('des',t,{pose:'spoon',look:blow?'blow':'hat',food:food?undefined:0,steam:food?.7:0,ik:{F:sip(u,mw)},eyes:[[0,[.6,.8]],[36.3,[.5,.5]],[37.05,[.2,-.9]],[38.15,[.55,0]],[38.75,[.6,1]],[39.7,[.6,.6]],[40.35,[.75,-.25]],[41.9,[.6,.4]]],head:blow?1.5*pf_:-3*wait+1.5*sin(t*9)*chew*.5,face:{lid:sm(t,36.0,36.1)*(1-sm(t,36.2,36.33)),puff:pf_,open:.75*mouth_+.12*chew*(.5+.5*sin(t*17)),brow:.8*wait*(1-sm(t,38.1,38.4))-.05,worry:.25+.75*wait*(1-sm(t,38.05,38.35)),smile:.1+.35*sm(t,38.2,38.6)*(1-sm(t,39,39.2))+.25*sm(t,41.6,42)}}),{x:836,y:1235,m:cz(1235)});
 closeUp(c,t,[1000,590,1.34],x=>{put(x,mate,X.p('mate',t,{pose:'hang',eyes:[[0,[.85,.1]]],lv:{droop:.2*(1-sm(t,41.4,41.9)),bloom:.7*sm(t,41.2,41.9)}}),{x:452,y:1200,m:cz(1200)*.98});
  put(x,jay,X.p('jay',t,{pose:'rest',look:'awake',eyes:[[0,[.75,-.1]]],arm:{F:{u:RJ+1.2*sin(t*1.3),f:-6}},face:{worry:.45-.4*sm(t,41.2,41.8),smile:.35*sm(t,41.4,41.9)}}),{x:1524,y:1190,m:cz(1190),dir:-1,k:.95});
  des(x);},{on:x=>{pot(x,1062,890,.92,t);S3.steam(x,1062,812,t,1.7,.55,{w:6,n:4});}});}
// ---------------------------------------------------------------- he goes back for more: into the pan
const DIP=T(0,[[38.84,.6,1,.6],[39.46,.62,0,.6]]);
function panClose(c,t){const CM=[1000,590,1.34];c.setTransform(1,0,0,1,0,0);c.fillStyle='#fdc650';c.fillRect(0,0,1920,1080);const g=c.createRadialGradient(900,300,100,900,300,1250);g.addColorStop(0,'rgba(255,240,178,.5)');g.addColorStop(.6,'rgba(255,214,110,.1)');g.addColorStop(1,'rgba(150,60,20,.30)');c.fillStyle=g;c.fillRect(0,0,1920,1080);void CM;
 c.strokeStyle='rgba(150,78,20,.34)';c.lineWidth=3;for(const [y,a]of[[90,6],[250,-5],[420,4],[900,-6],[1030,4]]){c.beginPath();c.moveTo(-10,y);c.bezierCurveTo(500,y+a*3,1300,y-a*3,1930,y+a);c.stroke();}
 const P=(f,w,fn)=>PO(c,f,w,fn),X0=930,Y0=430,RX=520,RY=205;c.fillStyle='rgba(126,58,10,.32)';c.beginPath();c.ellipse(X0+24,Y0+440,RX*1.0,RY*.86,0,0,7);c.fill();
 P('#8a5a3a',11,()=>{c.moveTo(X0+RX-30,Y0+20);c.lineTo(1960,Y0-92);c.lineTo(1960,Y0+12);c.lineTo(X0+RX-20,Y0+112);c.closePath();});
 P('#8f9299',11,()=>{c.moveTo(X0-RX,Y0);c.lineTo(X0-RX+46,Y0+330);c.bezierCurveTo(X0-RX+80,Y0+520,X0+RX-80,Y0+520,X0+RX-46,Y0+330);c.lineTo(X0+RX,Y0);c.closePath();});c.fillStyle='#b9bcc4';c.beginPath();c.moveTo(X0-RX+54,Y0+110);c.lineTo(X0-RX+92,Y0+350);c.quadraticCurveTo(X0-RX+130,Y0+420,X0-RX+190,Y0+440);c.lineTo(X0-RX+150,Y0+170);c.closePath();c.fill();
 P('#6d7078',11,()=>c.ellipse(X0,Y0,RX,RY,0,0,7));P('#ffe2b4',7,()=>c.ellipse(X0,Y0+26,RX-52,RY-34,0,0,7));c.save();c.beginPath();c.ellipse(X0,Y0+26,RX-56,RY-38,0,0,7);c.clip();c.fillStyle='#ffd190';c.beginPath();c.ellipse(X0-40,Y0-86,RX-20,90,0,0,7);c.fill();
 for(let i=0;i<15;i++){const u=(t*1.1+i*.371)%1,a=(i*2.4)%6.28,q=.25+.7*((i*.618)%1),r=(26+(i%4)*9)*Math.sin(Math.PI*u);if(r<2)continue;c.fillStyle=i%3?'#fff3d8':'#ffb870';c.strokeStyle='#c98a4a';c.lineWidth=5;c.beginPath();c.ellipse(X0+(RX-90)*q*cos(a),Y0+30+(RY-60)*q*sin(a),r*1.3,r,0,0,7);c.fill();c.stroke();}c.restore();
 // the spoon: down into it from the top, and up again full
 const u=DIP(t),full=t>39.45,sx=1000+60*sin(sm(t,39.2,39.55)*Math.PI)*-1,sy=mix(-560,Y0+36,u),line=Y0+34;c.save();if(u>.6){c.beginPath();c.rect(0,-900,1920,900+line+6);c.clip();}c.translate(sx,sy);c.rotate(.16);
 P('#aab0ba',10,()=>{c.moveTo(-17,-70);c.lineTo(-26,-1100);c.lineTo(26,-1100);c.lineTo(17,-70);c.closePath();});P('#aab0ba',10,()=>c.ellipse(0,0,92,104,0,0,7));c.fillStyle='#d3d8df';c.beginPath();c.ellipse(-18,-10,50,66,.2,0,7);c.fill();
 if(full){for(const [x,y,r,f]of[[-34,-6,46,'#ffe2b4'],[36,2,44,'#ffe2b4'],[0,-34,48,'#fff3d8'],[10,30,42,'#ffb870']])P(f,6,()=>c.ellipse(x,y,r,r*.86,0,0,7));}c.restore();
 if(u>.6){c.strokeStyle='#c98a4a';c.lineWidth=6;for(const k of[1,1.35]){c.beginPath();c.ellipse(sx+4,line+6,118*k,30*k,0,0,7);c.globalAlpha=k>1?.4:.8;c.stroke();}c.globalAlpha=1;}
 S3.steam(c,760,300,t,1.6,.5,{w:26,n:3});S3.steam(c,1190,320,t+3,1.6,.45,{w:24,n:3});c.setTransform(1,0,0,1,0,0);}
const {card}=require('./gkit');
function credits(c,t){card(c,t,END,[[43.15,330,52,'The tablets were our idea.',0],[43.6,410,52,'Mary Mallon died in 1938.',0],[44.3,490,52,'The first effective typhoid antibiotic came in 1948.',0],[45.2,570,52,'Carriers like Mary were harder to treat.',0],[46.4,670,44,'And don\u2019t eat the ice cream. Bin it.',0],[47.6,830,66,'Des & Mate',1]]);}
const SH=[A,B,pageBox,wink,frz,lastTub,boil,taste,panClose,taste,credits];
function frame(c,t){SH[shot(t)](c,t);}
module.exports={frame,END,wav:V.wav};if(require.main===module)S.run(module.exports);
