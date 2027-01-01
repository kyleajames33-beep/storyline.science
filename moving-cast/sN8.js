// Episode 4, scene 8: The other team. Day nine in the hut, evening. Then in through the cut: the quick ones try their shapes on the knob till one fits
const E=require('./ep3'),{cam,cl,mix,sm,sin,cos,K:T,put}=E,S=require('./stage'),S3=require('./set3'),{lit}=require('./light'),{words}=require('./ep3s11'),G=require('./things4');
const H=require('./places/hut4').eve(),TU=require('./places/tunnel').tunnel(),BN=new S3.Art3('n8bench');
const {jamesBed}=require('./people/jamesbed'),{jayPot}=require('./people/jaypot'),jb=jamesBed(),jp=jayPot(),R=Math.PI/180;
const END=35.59,X=E.cast('J8',{james:jb,jay:jp},{lipk:1.45,gz:{james:{jay:[-.9,-.35],rest:[-.5,.35]},jay:{james:[.85,.35],rest:[.7,.5]}}}),V=X.V;
//          1 the hut, day nine 2 what's it doing 3 how would he say it 4 the little brothers 5 wrong wrong wrong click 6 two, four, hundreds 7 they land 8 everybody goes home 9 one stays 10 nearly dark
const CUT=[0,3.70,6.90,10.58,15.40,18.62,23.30,27.46,29.72,31.79],shot=t=>{let i=0;while(i+1<CUT.length&&t>=CUT[i+1]-1e-6)i++;return i;};
// ------------------------------------------------ the hut. the candle is behind Jayden, its light falls on James's face
const px=y=>H.size(y)/1.75,sh=(c,x,y,rx,ry=rx*.15,a=.40)=>S3.shade(c,x,y,rx,ry,a,'30,6,14');
const JB={x:1002,y:1004},JP={x:604,y:986};
const pt=(CM,x,y)=>[960+(x-CM[0])*CM[2],540+(y-CM[1])*CM[2]];
function room(c,t,CM,ja,jy,o={}){const k=o.candle??1;cam(c,...CM);H.back(c,t,{door:0,candle:k});
 // pot, his two shoes, the four feet of the bed
 sh(c,596,962,104,13);sh(c,636,988,44,7);sh(c,732,962,44,6);sh(c,808,1000,40,5,.34);sh(c,886,1006,40,5,.34);sh(c,1040,996,36,5,.34);sh(c,1112,990,36,5,.34);sh(c,960,996,190,9,.24);
 const A=pt(CM,300,640),B=pt(CM,1250,700),L=[[[...A,`rgba(255,172,60,${.15*k})`],[...B,`rgba(44,8,40,${mix(.50,.26,k)})`]]];if(k<1)L.push([[...A,`rgba(22,8,50,${.36*(1-k)})`],[...B,`rgba(16,8,48,${.34*(1-k)})`]]);
 lit(c,L,x=>{cam(x,...CM);
  put(x,jb,X.p('james',t,{shiver:.8,t,...ja}),{...JB,m:px(JB.y)});put(x,jp,X.p('jay',t,{pose:'open',look:'up',...jy}),{...JP,m:px(JP.y),dir:-1});});
 cam(c,...CM);H.table(c);
 if(k<1){c.setTransform(1,0,0,1,0,0);const g=c.createRadialGradient(...A,60*CM[2],...A,620*CM[2]),q=(1-k);g.addColorStop(0,`rgba(12,4,34,${.10*q})`);g.addColorStop(1,`rgba(12,4,34,${.50*q})`);c.fillStyle=g;c.fillRect(0,0,1920,1080);cam(c,...CM);}
 H.front(c,t,{candle:k});}
// his hands: 0 = on his knees, 1 = out in front of him, as he explains
const hands=(n,f,j=0)=>({N:{u:mix(0,-2,n)+2*j,f:mix(-31,6,n)+6*j},F:{u:mix(-4,10,f)-2*j,f:mix(-58,4,f)-7*j}});
// ------------------------------------------------ 1. I've got a headache
function s1(c,t){const u=sm(t,.2,.7);room(c,t,[790,610,1.30],{eyes:[[0,[-.4,.7]],[1.55,'jay']],head:3*(1-sm(t,1.5,1.9))+1.5*sm(t,3.1,3.5),face:{worry:.5,lid:.28*(1-sm(t,1.5,1.7))+.12}},
 {eyes:[[0,'james'],[2.9,[.85,.1]]],head:1+2*sm(t,1.9,2.4),chest:-1.5*u,arm:hands(0,0),face:{worry:.9,smile:.05,brow:.1}});}
// ------------------------------------------------ 2. that's the cow. what's it doing?
const N2=T(0,[[3.72,.36,.9],[5.15,.5,0],[7.40,.34,.75],[7.86,.34,0],[8.30,.38,1]]),F2=T(0,[[3.76,.40,.8],[5.2,.5,0],[8.36,.42,1]]);
function s2(c,t){const on=X.on('jay',t);room(c,t,[806,654,1.95],{eyes:[[0,'jay'],[4.75,[-.2,.9]],[5.35,'jay']],head:3*sm(t,4.7,5.0)*(1-sm(t,5.3,5.6))-1.5*sm(t,5.3,5.6),chest:-1*sm(t,4.7,5.1),face:{worry:.5,brow:.35*sm(t,5.3,5.5),lid:.1}},
 {eyes:[[0,'james'],[6.45,[.5,-.4]]],head:1.5*on*sin(t*4)+1,chest:-2*sm(t,3.7,4.1)*(1-sm(t,5.1,5.6)),arm:hands(N2(t),F2(t),on*.5*sin(t*6.1)),face:{worry:.5,smile:.45-.3*sm(t,5.6,6.2),brow:.25*on+.15*sm(t,6.1,6.4)}});}
// ------------------------------------------------ 3. he thinks how his mum would say it. then how he would
function s3(c,t){const think=1-sm(t,7.9,8.1),on=X.on('jay',t),beat=Math.max(0,sin((t-8.2)*6.6))*on;room(c,t,[834,690,2.62],{eyes:[[0,'jay'],[9.6,[-.75,-.1]],[9.95,'jay']],head:-1.5+2*sm(t,8.9,9.3),face:{worry:.35,brow:.45*sm(t,8.9,9.2),smile:.0+.35*sm(t,9.5,10.1),lid:.06}},
 {eyes:[[0,[.25,-1]],[7.36,[-.35,-.9]],[7.90,'james']],head:-2.5*think+4*sm(t,8.0,8.35)+1.2*beat,chest:-4.5*sm(t,7.95,8.4),x:-10*sm(t,7.95,8.4),
  arm:{N:{u:mix(0,-4,N2(t))-3*beat,f:mix(-31,10,N2(t))+7*beat},F:{u:mix(-4,14,F2(t))+5*beat,f:mix(-58,8,F2(t))-9*beat}},face:{worry:.5*think+.42,smile:-.1*think+.55*(1-think),brow:.3*think*sm(t,6.9,7.3)+.35*(1-think)+.15*beat,open:.16*sm(t,7.44,7.54)*(1-sm(t,7.72,7.84)),wide:.2}});}
// ------------------------------------------------ inside. small things on a floor: y says how far away
const gs=(c,x,y,rx,a=.30)=>S3.shade(c,x,y,rx,rx*.17,a,'96,0,26');
const kn=(t,t0,w=21,d=5)=>t<t0?0:Math.exp(-d*(t-t0))*sin(w*(t-t0));
const far=y=>cl(1-(y-300)/250)*.62;
const pox=(c,o)=>{const h=o.h||TU.size(o.y),q={shade:far(o.y),...o,h};gs(c,o.x,o.y-h*.02,h*(o.sit?.34:.25),.30*(1-q.shade));G.pox(c,q);return q;};
// a quick one. hop: how high off the ground. shape: what it holds, how far off its hands it has gone (sx,sy on the page), how it is turned
const CH=.8;function cell(c,o){const h=o.h||TU.size(o.y)*CH,q={shade:far(o.y),...o,h,y:o.y-(o.hop||0)};gs(c,o.x,o.y-h*.01,h*.24*(1-.25*cl((o.hop||0)/h)),.28*(1-q.shade));G.cell(c,q);return q;}
// where a shape floats over the hands of a standing one
const over=o=>{const h=o.h||TU.size(o.y)*CH,k=h/1012,d=o.dir||1;return[o.x+d*30*k,o.y-(o.hop||0)-1140*k,420*k];};
const tun=(c,t,CM,L,o={})=>{cam(c,...CM);TU.back(c,t,{dark:0,...o});L.sort((a,b)=>a[0]-b[0]).forEach(q=>q[1](c));cam(c,...CM);TU.front(c,t,{dark:0});};
// ------------------------------------------------ 4. down the long warm red tunnel: small, round, slow, half asleep. they bump into each other
const K4=1.42,BUMPS=[11.95,13.15,14.25],POX=[[.70,.052,770,0,.1,1],[.68,.055,1120,0,.45,2],[.56,.055,1660,0,1,3],[.53,.060,250,.1,.3,4],[.42,.055,1330,.2,.0,5],[.38,.056,560,.1,.8,6],[.27,.055,1180,.3,.2,7],[.20,.055,700,.3,.6,8],[.10,.055,1000,.3,.1,9]];
function s4(c,t){const L=[],d=t-10.58;POX.forEach(([u0,v,x1,ph,sl,s],i)=>{const q=TU.spot(u0+v*d*(i<2?.92:1),x1);let x=q.x,turn=0,hit=0;
  if(i<2){const z=i?1:-1;// they lean into each other, and off again
   const gap=BUMPS.reduce((m,b)=>{const a=Math.abs(t-b);return m+(t<b?sm(t,b-.62,b):1-sm(t,b,b+.5))*(a<.7?1:0);},0);const w=TU.size(q.y)*K4;x=950+z*w*(.66-.345*cl(gap));for(const b of BUMPS)hit+=kn(t,b,19,4.2);turn=z*-15*hit;}
  const wk=2.1*d+s*.7;L.push([q.y,c=>pox(c,{x,y:q.y,h:TU.size(q.y)*K4,t,seed:s,walk:wk,sleep:sl*(i<2?1-sm(t,BUMPS[0]+.02,BUMPS[0]+.1):1),turn,shade:far(q.y),lid:i<2?.9*Math.max(0,1-Math.abs(t-BUMPS[i]-.06)/.09):0,gaze:i===0?[.7*sm(t,12.1,12.3),.15]:i===1?[-.7*sm(t,12.1,12.3)*(1-sm(t,13.9,14.1))+.8*sm(t,14.6,14.75),.1]:[.1,.2],})]);});
 // somebody small and quick comes round the corner
 [['star',1900,985,14.28,1],['square',1960,800,14.34,2],['moon',2170,1010,14.34,3],['ab',2230,880,14.5,4],['zig',2330,790,14.5,5]].forEach(([k,x0,y,t0,s])=>{const g=Math.max(0,t-t0),x=x0-620*g;if(t>t0)L.push([y,c=>cell(c,{x,y,h:TU.size(y)*CH*K4,t,seed:s,run:g*3.6+s*.4,carry:k})]);});
 tun(c,t,[960,585,1.24],L);}
// ------------------------------------------------ 5. wrong. wrong. wrong. click
const HIT=[15.94,16.56,17.18,17.88],P5={x:880,y:938,seed:1},jig=(t,s)=>10*Math.abs(sin(t*5.2+s*1.7));
const turn5=t=>-15*kn(t,HIT[0],24,6)+13*kn(t,HIT[1],24,6)-15*kn(t,HIT[2],24,6)+30*sm(t,HIT[3]+.02,HIT[3]+.14);
// how he goes at the knob: 0 he stands, 1 the shape is on it
const go5=(t,i)=>sm(t,HIT[i]-.24,HIT[i])*(1-sm(t,HIT[i]+.05,HIT[i]+.34));
function s5(c,t){const cm=[898,742,2.02],ck=t>=HIT[3],ws=sm(t,HIT[3]+.02,HIT[3]+.2),o={...P5,t,turn:turn5(t),wide:t>=HIT[3]+.06,mouth:t>=HIT[3]+.06?.45:undefined,lid:Math.max(ck?1-sm(t,HIT[3]+.06,HIT[3]+.14):0,...HIT.slice(0,3).map(h=>1-cl(Math.abs(t-h-.08)/.09))),sleep:.25*(1-sm(t,15.8,16)),gaze:ck?[.12,-.9]:t<16?[.3,.2]:t<16.5?[-.7,-.3]:t<17.1?[.35,-.8]:[.8,-.35],h:TU.size(P5.y),walk:undefined};
 const K=G.knob('pox',o),L=[],shp=[],near=[];
 const act=(i,kind,home,jump,seed,dir,land,off)=>{const g=go5(t,i),gone=off?sm(t,HIT[i]+.16,HIT[i]+.52):0;if(gone){home={x:home.x+off[0]*gone,y:home.y+off[1]*gone};}const still=ck?1-sm(t,HIT[3],HIT[3]+.25)*.999:1,st3=i===3?sm(t,HIT[3]-.24,HIT[3])*(1-.28*sm(t,HIT[3]+.06,HIT[3]+.4)):g,e={x:home.x+jump.dx*st3,y:home.y+(jump.dy||0)*g,hop:30*Math.sin(Math.PI*gone)+jump.h*Math.sin(Math.PI*.5*g)+(1-g)*jig(t,seed)*still*(t>HIT[i]+.3&&i<3?.35:1),t,seed,dir,pose:'stand',gaze:ck||g>.3?[dir>0?-.62:-.62,-.5]:[-.45,-.15],mouth:i<3&&t>HIT[i]+.04?.10:.85,arms:-6*g};
   const [x,y,s]=over(e),q=sm(t,HIT[i]-.14,HIT[i])*(i<3?1-sm(t,HIT[i]+.03,HIT[i]+.2):1),bo=i<3?kn(t,HIT[i]+.02,17,5):0,tx=K.x+land[0]*K.r,ty=K.y+land[1]*K.r;
   L.push([e.y-(i===1?60:0),c=>cell(c,e)]);shp.push([q>.02&&q<1.1,c=>G.key(c,kind,mix(x,tx,q)+(1-q)*bo*9*dir,mix(y,ty,q)-22*Math.sin(Math.PI*q)*(q<1?.4:0)-Math.abs(bo)*12,i===3?mix(s,K.r*3.4,q):s,i===3?180*sm(t,HIT[3]-.3,HIT[3]-.05)+K.a*q:5*sin(t*2.7+seed)+26*bo)]);};
 act(0,'square',{x:700,y:944},{dx:62,h:20},2,-1,[-1.5,-.7]);
 act(1,'star',{x:786,y:836},{dx:86,dy:14,h:58},3,1,[.1,-1.9],[-30,-14]);
 act(2,'moon',{x:1052,y:966},{dx:-70,dy:-16,h:18},5,1,[1.75,-.15],[150,12]);
 act(3,'ab',{x:1186,y:910},{dx:-186,h:34},4,1,[0,.4]);
 [[560,800,'triangle',6],[1318,820,'zig',7],[1120,770,'cross',8],[640,742,'triangle',9],[1330,980,'cross',10]].forEach(([x,y,k,s])=>{const st=ck?1-sm(t,HIT[3],HIT[3]+.25):1,e={x,y,hop:jig(t,s)*.8*st,t,seed:s,pose:'stand',carry:k,dir:x<880?-1:1,gaze:[-.62,y>880?-.5:.0],mouth:ck?.35:.8};L.push([y,c=>cell(c,e)]);});
 L.push([P5.y,c=>pox(c,o)]);tun(c,t,cm,L);cam(c,...cm);shp.forEach(q=>q[1](c));
 if(ck){const u=cl((t-HIT[3])/.34);if(u<1){c.strokeStyle='#fff3b0';c.lineCap='round';c.lineWidth=5*(1-u)+1;for(let i=0;i<9;i++){const a=(-170+i*20)*R,r0=46+44*u,r1=r0+20*(1-u*.6);c.globalAlpha=1-u*u;c.beginPath();c.moveTo(K.x+r0*cos(a),K.y+r0*sin(a));c.lineTo(K.x+r1*cos(a),K.y+r1*sin(a));c.stroke();}c.globalAlpha=1;}}}
// ------------------------------------------------ 6. then there are two of it. four. hundreds. every new one steps out from behind another
const ROW=[[1012,[930,1110,750,1290,1470,1650]],[900,[840,1020,1200,660,1380,1560,490]],[812,[760,920,1080,1240,600,1400,450,1560]],[742,[700,838,976,1114,1252,562,1390,424,1528]],[684,[640,760,880,1000,1120,1240,520,1360,1480,400]],[636,[700,806,912,1018,1124,1230,594,1336,488,1440]],[597,[650,744,838,932,1026,1120,1214,1308,556,1402]],[566,[706,790,874,958,1042,1126,1210,1294,622]],[541,[690,766,842,918,994,1070,1146,1222,1298]],[520,[720,788,856,924,992,1060,1128,1196,1260]]];
const COP=(()=>{const A=[];let n=0;const add=(r,i,t0,from,w=.34)=>{const a={x:ROW[r][1][i],y:ROW[r][0],t0,w,s:++n,from:from&&A.find(q=>q.s===from)};A.push(a);return a.s;};
 const a=add(0,0,0,null),b=add(0,1,19.02,a),c1=add(0,2,19.72,a),d=add(0,3,19.76,b);const e=[add(1,0,20.36,a),add(1,1,20.40,a),add(1,2,20.44,b),add(1,3,20.48,c1),add(1,4,20.50,d),add(0,4,20.42,d)];
 const nx=[[2,20.98],[3,21.22],[4,21.42],[5,21.60],[6,21.76],[7,21.90],[8,22.04],[9,22.16]];add(1,5,20.95,e[4]);add(1,6,20.98,e[3]);add(0,5,20.94,e[5]);
 for(const [r,t0]of nx)ROW[r][1].forEach((x,i)=>{const pr=A.filter(q=>q.y===ROW[r-1][0]).sort((p,q)=>Math.abs(p.x-x)-Math.abs(q.x-x))[0];add(r,i,t0+.03*(i%4),pr.s,.30);});return A;})();
const at6=(a,t)=>{if(!a.from||t>=a.t0+a.w)return{x:a.x,y:a.y,hop:0,on:!a.from||t>=a.t0};const u=sm(t,a.t0,a.t0+a.w),f=a.from;return{x:mix(f.x,a.x,u),y:mix(f.y-(a.y===f.y?3:0),a.y,u),hop:(a.y===f.y?26:12)*Math.sin(Math.PI*u),on:t>=a.t0};};
// the shapes they throw up. they gather in the air over them
const AIR=Array.from({length:210},(_,i)=>{const a=COP[(i*17)%COP.length],u=S3.rnd(i,5),v=S3.rnd(i,8);return{a,t0:Math.max(21.05,a.t0+.45)+1.15*S3.rnd(i,3)*(i<30?.4:1),x:mix(560,1700,u),y:mix(250,560,v*v*.4+v*.6),s:mix(30,52,S3.rnd(i,13)),r:360*S3.rnd(i,21)};});
function s6(c,t){const L=[],cm=[985,668,1.24];for(const a of COP){const q=at6(a,t);if(!q.on)continue;const look=a.s<7&&t<20.3?[a.s===1?(t<19?-.5:t<19.6?.6:.2):-.6,.0]:[-.35,-.1];L.push([q.y-(a.from&&t<a.t0+a.w&&a.y===a.from.y?2:0),c=>{const h=TU.size(q.y)*CH,o={x:q.x,y:q.y,hop:q.hop+.035*h*Math.abs(sin(t*4.6+a.s*1.3)),t,seed:a.s*1.37,pose:'stand',carry:'ab',gaze:look,mouth:.85,h};cell(c,o);}]);}
 // he waits. it takes a while
 const o={x:330,y:1040,t,seed:1,turn:30,wide:t<19.9,mouth:t<19.9?.4*(1-sm(t,19.5,19.8)):t>22.1?.15:undefined,lid:Math.max(1-cl(Math.abs(t-19.9)/.08),.0),sleep:sm(t,20.9,22.3),gaze:[.8,t<19.9?-.2:.1],h:TU.size(1040)*1.12};
 L.push([1040,c=>{pox(c,o);const k=G.knob('pox',o);G.ab(c,k.x,k.y+k.r*.4,k.r*3.4,180+k.a);}]);
 tun(c,t,cm,L);cam(c,...cm);for(const q of AIR){const u=cl((t-q.t0)/.62);if(u<=0)continue;const e=1-Math.pow(1-u,2.4),p=at6(q.a,t),h=TU.size(p.y)*CH,x=mix(p.x,q.x,e),y=mix(p.y-h*1.12,q.y,e)+5*sin(t*1.7+q.r);G.ab(c,x,y,mix(h*.40,q.s,e),q.r+e*200+9*sin(t*1.3+q.r));}}
// ------------------------------------------------ 7. they land like burrs. he has to sit down. it's finished
// where the shapes sit on him, in parts of his radius: round the rim, and below the face. the same places standing and sitting
const SPOT=(()=>{const A=[];for(let i=0;i<27;i++){const a=(-72+i*324/26)*R-Math.PI/2+Math.PI;void a;}for(let i=0;i<16;i++){const a=(-56+i*(292/15))*R;if(sin(a)>.62&&Math.abs(cos(a))>.2)continue;A.push([.985*cos(a),.985*sin(a),a/R+90]);}
 for(const [x,y]of[[-.34,.62],[.04,.56],[.40,.60],[-.14,.86],[.22,.84],[-.74,.02],[.75,.06],[-.40,-.70],[.34,-.72],[-.70,-.42]])A.push([x,y,S3.rnd(A.length,7)*360]);return A;})();
function coat(c,o,t,t0,t1,seed,from){const k=o.h/1131,cx=o.x+(o.sit?0:0)*k,cy=o.y+((o.sit?690:650)-(o.sit?1140:1145))*k,rx=345*k,ry=(o.sit?372:340)*k,fl=[];SPOT.forEach(([a,b,r],i)=>{const u0=mix(t0,t1,(i*.618034+seed*.31)%1),u=cl((t-u0+.42)/.42);if(u<=0)return;const e=u*(.45+.55*u),sx=cx+a*rx,sy=cy+b*ry,w=t-u0,q=w>0?Math.exp(-9*w)*sin(30*w):0,S_=150*k;
   fl.push([mix(from[0]+260*(S3.rnd(i+seed*9,4)-.5),sx,e),mix(from[1]+300*(S3.rnd(i+seed*9,6)-.5),sy,e),S_*(1+.25*(1-e)),r+(1-e)*420+14*q+2*sin(t*1.2+i)]);});fl.forEach(q=>G.ab(c,...q));}
const P7=[{x:905,y:992,h:322,seed:1,a:23.34,b:24.62,sit:24.86,from:[1560,300]},{x:566,y:842,h:236,seed:4,a:23.75,b:25.0,sit:25.24,from:[1500,260]},{x:1262,y:868,h:246,seed:2,a:23.6,b:24.9,sit:25.06,from:[1620,330]}];
function germ7(q,t){const s=q.sit,w=t-23.3,sink=sm(t,s-.42,s-.02),down=t>=s,wake=q.seed===1?23.62:q.a+.3,sq=t>=s+.12?Math.exp(-8*(t-s-.12))*cos(23*(t-s-.12)):0;
 return{x:q.x,y:q.y-(down?.044*q.h*(1-Math.pow(cl((t-s)/.12),2)):0),gy:q.y,sq:down?.10*sq:.05*sink,t,seed:q.seed,h:q.h,sit:down||undefined,turn:down?(q.seed===1?30:0)+5*sq:(q.seed===1?30:0)+(8*kn(t,wake,20,3)),walk:undefined,wide:!down&&t>wake,mouth:!down&&t>wake?.55-.3*sink:undefined,sleep:t<wake?.9:0,lid:down?Math.max(0,1-sm(t,s+.02,s+.22)):cl(1-Math.abs(t-wake)/.07),gaze:down?(t>26.3?[.02,.25]:[.02,.25]):t>wake?[.35*sin((t-wake)*5),.55]:[0,.2],armL:down?0:20*Math.abs(sin((t-wake)*7))*(t>wake?1-sink:0),armR:down?0:20*Math.abs(sin((t-wake)*7+1))*(t>wake?1-sink:0)};}
function s7(c,t){const cm=[930,742,1.78],L=[];P7.forEach((q,i)=>{const o=germ7(q,t),jx=!o.sit&&o.wide?3*sin(t*31)*(1-sm(t,q.sit-.3,q.sit)):0;o.x+=jx;L.push([q.y,c=>{gs(c,o.x,q.y-q.h*.02,q.h*mix(.25,.34,sm(t,q.sit-.05,q.sit+.1)),.30);c.save();c.translate(o.x,q.y);c.scale(1+.6*o.sq,1-o.sq);c.translate(-o.x,-q.y);G.pox(c,o);{const k=G.knob('pox',o),u=i?cl((t-q.a+.3)/.3):1,e=u*u;if(u>0)G.ab(c,mix(q.from[0],k.x,e),mix(q.from[1],k.y+k.r*.4,e),k.r*3.4,180+k.a+(1-e)*300);}coat(c,o,t,q.a,q.b,q.seed,q.from);c.restore();}]);});
 // the others, behind. they've won, and they know it
 const J=sm(t,25.95,26.3);[[420,760,11],[700,730,12],[820,772,13],[1010,742,14],[1110,792,15],[1420,780,16],[1400,712,17],[560,706,18],[930,706,19]].forEach(([x,y,s])=>{const ph=(t-25.9)*2.3+s*.37,hp=TU.size(y)*CH*(.06+.34*J)*Math.abs(sin(ph*Math.PI*.5+s));L.push([y,c=>cell(c,{x,y,t,seed:s,pose:'stand',hop:hp,mouth:.9,gaze:[x<905?.35:-.6,.1],arms:6*J*sin(ph*3)})]);});
 tun(c,t,cm,L);
 // the thick of them, going past in front
 cam(c,...cm);for(let i=0;i<64;i++){const t0=23.05+1.6*S3.rnd(i,31),u=(t-t0)/.66;if(u<=0||u>=1)continue;const z=S3.rnd(i,33);G.ab(c,mix(1620,250,u)+70*sin(i),mix(210+330*z,560+620*z,u),mix(70,54,u)*(.8+.5*S3.rnd(i,35)),i*50+u*260);}}
// ------------------------------------------------ 8. everybody goes home. one stays, on a very long bench
const B8={x0:110,y:936,s:1.05},seatY=B8.y-(189-107)*B8.s,OLD={x:1560,y:seatY,h:166};
// the shape hangs on its string on his chest, where one can see it
const oldOne=(c,o,t)=>{G.old(c,{...o,ab:false});const k=o.h/672,P=(x,y)=>[o.x+(x-272)*k,o.y+(y-596)*k],a=3.2*sin(t*1.25),d=a*.9;c.lineCap='round';for(const [w,q]of[[17,'#0c0a0a'],[7,'#f3e3bd']]){c.strokeStyle=q;c.lineWidth=w*k;c.beginPath();c.moveTo(...P(139,390));c.quadraticCurveTo(...P(178,452),...P(246+d,474));c.moveTo(...P(393,392));c.quadraticCurveTo(...P(350,452),...P(280+d,474));c.stroke();}G.ab(c,...P(262+d*1.6,492),132*k,a);};
const bench=c=>{const s=B8.s;S3.shade(c,B8.x0+818*s,B8.y-4,850*s,13,.28,'96,0,26');c.save();c.translate(B8.x0,B8.y-189*s);c.scale(s,s);BN.put(c,'bench');c.restore();};
const HOME=Array.from({length:30},(_,i)=>{const r=S3.rnd(i,51),y=[1010,966,1046,880,1030][i%5]+10*r;return{x0:300+i*118+70*S3.rnd(i,53),y:y,s:i+1,v:850+70*S3.rnd(i,55)};});
function s8(c,t){const d=t-27.46,cm=[962,590,1.06],L=[],LAST={x0:2240,y:992,s:44,v:1010};[...HOME.filter(q=>q.x0<1440),LAST].forEach(q=>{const h=TU.size(q.y)*CH,x=q.x0-q.v*d;if(x<-200||x>2150)return;const r=(q.x0-x)/(h*1.02);L.push([q.y<900?900:q.y,c=>cell(c,{x,y:q.y,t,seed:q.s,run:r+q.s*.4,h})]);});
 L.push([B8.y,c=>{bench(c);}]);L.push([B8.y+.5,c=>oldOne(c,{...OLD,t,seed:2,gaze:[t<29.3?-.62:-.5,t<29.3?.05:.1]},t)]);tun(c,t,cm,L);}
function s9(c,t){const cm=[1400,760,2.35],L=[[1,c=>bench(c)],[2,c=>oldOne(c,{...OLD,t,seed:2,gaze:[t<30.35?-.62:t<31.15?-.15:-.62,t<30.35?0:t<31.15?.75:0],lid:.55*sm(t,30.3,30.42)*(1-sm(t,31.1,31.2))},t)]];tun(c,t,cm,L);}
// ------------------------------------------------ 10. will it work on the big ones? he doesn't know
function s10(c,t){const q=sm(t,34.15,34.6);room(c,t,[812,676,2.28],{shiver:.45,eyes:[[0,[-.4,.6]],[32.45,'jay']],head:3*(1-sm(t,32.4,32.75))-1*sm(t,32.5,32.9),face:{worry:.5,brow:.25*sm(t,33.9,34.2),lid:.35*(1-sm(t,32.4,32.55))+.1}},
 {eyes:[[0,'james'],[34.28,[.35,.85]],[35.05,[.1,.55]]],head:1+4*q,chest:-1.5*sm(t,32.9,33.3)+2.5*q,arm:hands(0,0),face:{worry:.8+.2*q,smile:-.05-.3*q,brow:.2*sm(t,33.2,33.5)*(1-q),open:.12*sm(t,34.0,34.1)*(1-sm(t,34.3,34.45))}},{candle:.34});}
const SH=[s1,s2,s3,s4,s5,s6,s7,s8,s9,s10];
function frame(c,t){SH[shot(t)](c,t);if(t<3.7)words(c,t,.3,3.55,'Day nine');if(t>23.3&&t<27.46)words(c,t,23.75,26.5,'ANTIBODIES',{size:60});if(t>29.7&&t<31.79)words(c,t,29.85,31.74,'MEMORY CELL',{size:60});}
module.exports={frame,END,wav:V.wav,CUT};if(require.main===module)S.run(module.exports);
