// Episode 2, scene 10. Who was first. April, the opposite wall of Snow's room. Approved sound: preL10.wav
const S=require('./stage'),{cam,cl,mix,sm,rot,sin,cos,trk,dirs,gest}=S;const V=S.talk('L10'),END=38.3;V.END=END;
const RM=require('./room'),R=RM.make('day'),{size}=RM,L=require('./rcast')(V,R),{p:P}=L,{arm,aim,approach}=require('./lonacts'),BK=require('./books'),F1=require('./floor1');const {GlobalFonts}=require('@napi-rs/canvas');GlobalFonts.registerFromPath(__dirname+'/art/im-fell-french-canon-sc.ttf','FELLC');
const snow=L.get('snow'),white=L.get('white'),jay=L.get('jayden'),des=L.get('desl'),mate=L.get('mate');
//        1 the door  2 Whitehead, Snow  3 room  4 Mate, Whitehead  5 page one  6 Jayden, Whitehead  7 the other book  8 the page  9 Whitehead, Snow  10 room
const C=[0,4.86,13.28,17.12,22.42,27.02,31.32,33.48,36.06,36.06],shot=t=>{let i=0;while(i+1<C.length&&t>=C[i+1])i++;return i;};
const look=K=>{const a=K.map(q=>[q[0],.16,q[1]]),b=K.map(q=>[q[0],.16,q[2]]),x=trk(K[0][1],a.slice(1)),y=trk(K[0][2],b.slice(1));return t=>[x(t),y(t)];};
const AT=(n,x,y,dir)=>({x,y,dir,s:L.CAST[n].s*size(y)});
const DR={x:622,y:868,s:.70},at={white:AT('white',1166,958,-1),snow:AT('snow',1392,962,-1)};
const PE=(c,n,p,a)=>{L.person(c,n,p,a);};
// ---------------------------------------------------------------- they step out of the door, one after the other
const go=(n,x1,y1,D,t1,step,dt,first,f,m)=>approach(L.get(n),{x0:622,y0:866,s0:L.CAST[n].s*size(866),x1,y1,s1:L.CAST[n].s*size(y1),D,t1,step,dt,first,f,n:m});
const W={desl:go('desl',884,1000,1000,1.46,270,.38,'F',14,-10),jayden:go('jayden',708,988,860,2.06,260,.37,'N',6,-6),mate:go('mate',522,984,760,3.02,240,.36,'F',0,0)};
const inside={desl:t=>t>-1,jayden:t=>t>.28,mate:t=>t>1.2};
function trio(n,t,p){const g=W[n];if(t>g.t1+.5){const a=L.CAST[n];return{x:n==='desl'?884:n==='jayden'?708:522,y:n==='desl'?1000:n==='jayden'?988:984,s:a.s*size(n==='desl'?1000:n==='jayden'?988:984),dir:1};}return g(p,t,n==='mate'?{N:false,F:false}:{});}
const dF=arm(des,'F',[[0,'hang'],[1.90,'palm',.44,[-2,0,0]],[3.3,'hang',.55]]);
function desP(t){const p=P('desl',t);p.head+=trk(0,[[1.75,.4,-4],[3.0,.4,1],[3.6,.4,-2],[7.6,.5,4],[13.4,.5,2],[15.7,.5,-6],[17.3,.4,1],[24.4,.5,3],[28.9,.4,2],[31.5,.6,7],[34.4,.6,9]])(t);p.face.gaze=look([[0,.95,.3],[1.4,.95,-.1],[13.4,1,-.1],[15.9,.7,-.8],[17.1,-.95,-.05],[18.5,.95,-.05],[19.9,-.95,-.05],[22.6,.95,.1],[27.2,-.9,0],[28.9,.95,.0],[33,.95,.35],[36.2,.95,0]])(t);p.face.smile=trk(.7,[[3.5,.3,.2],[4.4,.4,.35],[8.4,.5,-.1],[12.4,.4,.2],[31.6,.5,-.2],[34.6,.5,-.4]])(t);p.face.brow=trk(.4,[[3.5,.25,1.3],[4.6,.5,.4],[8.2,.4,.8],[13.6,.4,.3],[15.8,.4,.9],[17.3,.4,.4],[29,.4,.7],[34.5,.5,.3]])(t);p.face.worry=trk(0,[[8.2,.4,.7],[31.6,.5,.7],[34.6,.5,1.1]])(t);
  const g=trk(0,[[1.75,.4,1,.8],[3.3,.5,0]])(t);p.armF=dF(t,sin(t*1.6));void g;p.sh+=trk(0,[[15.75,.4,16,.9],[16.7,.6,0]])(t);p.armN={u:p.armN.u-8*trk(0,[[15.75,.4,1],[16.7,.6,0]])(t),f:p.armN.f-26*trk(0,[[15.75,.4,1],[16.7,.6,0]])(t),h:-20*trk(0,[[15.75,.4,1],[16.7,.6,0]])(t)-6};return p;}
const jF=arm(jay,'F',[[0,'hang'],[27.03,'palm',.44,[-2,-2,-4]],[28.85,'hang',.62]]);
function jayP(t){const p=P('jayden',t);const g=trk(0,[[27.05,.4,1,.8],[28.9,.6,0]])(t);p.armF=jF(t,sin(t*1.6+.5));void g;p.head+=trk(0,[[1.9,.5,-3],[8.5,.5,3],[12.4,.4,-2],[15.7,.5,5],[17.3,.4,-1],[24.6,.4,-3],[27.0,.35,-5],[28.7,.4,2],[31.4,.5,4],[34.5,.6,8]])(t);p.chest+=trk(0,[[27,.4,4],[28.9,.6,0]])(t);p.face.gaze=look([[0,.9,.2],[1.7,.95,-.2],[13.4,.98,-.2],[15.7,.5,.8],[17.05,-.95,-.05],[18.6,.95,-.2],[19.8,-.95,-.05],[22.6,.95,-.05],[25.6,.5,.6],[26.4,.95,-.2],[33.0,.95,.2],[34.5,.95,-.1]])(t);p.face.brow=trk(.2,[[8.0,.3,.9],[11.6,.3,.6],[15.7,.4,.4],[17.4,.3,.7],[24.5,.3,.9],[27.0,.3,.7],[31.5,.4,.9],[34.6,.4,.4]])(t);p.face.worry=trk(.1,[[8.2,.4,.7],[12.4,.4,.3],[27,.4,.7],[31.4,.4,1]])(t);p.face.smile=trk(.3,[[3.6,.4,.1],[8.4,.4,-.2],[11.7,.3,.3],[13.9,.4,-.1],[31.5,.5,-.4]])(t);return p;}
function mateP(t){const p=P('mate',t),g=trk(0,[[17.15,.42,1,.85],[18.9,.5,.3],[19.75,.42,1,.85],[22.4,.6,0]])(t);p.armF={u:mix(6,-30,g),f:mix(16,-40,g),h:mix(16,-30,g)};p.head+=trk(0,[[13.6,.5,4],[17.0,.35,-4],[18.6,.5,1],[19.7,.35,-5],[22.3,.5,1],[31.5,.6,4],[34.5,.8,9]])(t);p.chest+=trk(0,[[17.1,.4,3],[19.7,.4,4],[22.4,.6,0]])(t);p.lv.droop=trk(0,[[8.3,.7,.4],[17,.4,-.1],[31.6,.7,.5],[34.5,.8,1]])(t);p.face.gaze=look([[0,.9,.1],[1.9,.95,-.15],[13.4,.98,-.15],[15.6,.4,-.6],[16.9,.95,-.1],[22.6,.95,0],[27.1,.8,-.1],[28.9,.95,-.05],[33,.95,.2],[34.6,.9,-.05]])(t);return p;}
// ---------------------------------------------------------------- the two books
const NB={cover:'#6b4a2f',side:'#4a3120'},RG={cover:'#3a3f4a',side:'#262a33'};const tint=R.PT,TY=733;
// both his hands lie flat on the book in front of him, as he is drawn at a table (people/white.js flatN, flat). from 31.32 we are close on his face: he shuts the one book and pulls the other one over below the picture, we hear it; then we see the page
const DK=31.32,NX=1140,SLAP=[5.43,11.60];
const nL=trk(0,[[5.02,.26,1],[5.30,.13,0],[11.16,.30,.9],[11.46,.14,0],[22.62,.16,.8],[22.98,.22,0],[23.24,.16,.8],[23.60,.24,0],[31.18,.12,.35],[31.45,.2,0],[31.98,.14,1],[32.16,.12,0],[32.24,.18,.8],[32.62,.2,0]]),nX=trk(0,[[22.76,.24,-20],[23.0,.24,0],[23.38,.24,-20],[23.62,.24,0],[32.24,.2,16],[32.46,.24,-10],[32.8,.2,0]]),fL=trk(0,[[17.9,.4,.1],[18.7,.4,0]]);
const pat=t=>Math.max(0,sin((t-8.0)*7.5))*sm(t,8.0,8.1)*(1-sm(t,9.2,9.4));
function whiteBody(t){const p=P('white',t),n=shot(t);const lean=trk(0,[[4.9,.35,5],[5.7,.5,1],[13.4,.4,0],[22.42,.45,8],[26.4,.6,3],[28.9,.4,2],[31.17,.14,-1],[31.50,.5,5],[32.0,.4,8],[34.2,.7,2]])(t);p.chest+=lean;
  p.head+=trk(-2,[[3.25,.35,3],[4.4,.4,-1],[5.0,.35,9],[5.8,.45,-2],[7.3,.5,4],[8.3,.4,-3],[11.3,.4,-4],[12.5,.5,1],[13.6,.5,3],[15.7,.5,6],[18.55,.3,-3],[19.6,.4,1],[22.45,.45,17],[24.25,.4,8],[25.6,.4,11],[26.4,.4,4],[27.05,.35,-1],[28.9,.35,-3],[30.6,.4,2],[31.16,.12,-5],[31.36,.34,12,.9],[32.0,.4,14],[33.1,.4,17],[34.1,.8,19],[35.9,.9,14]])(t);
  p.face.gaze=look([[0,.95,-.05],[4.95,.7,.8],[5.75,-.95,-.05],[8.2,-.95,-.05],[10.2,-.95,-.05],[11.3,-.9,0],[12.6,-.95,0],[13.4,-.95,-.05],[15.6,.4,.8],[16.9,.95,-.05],[22.45,.6,.95],[24.3,.6,.9],[25.4,.8,.9],[26.4,.95,-.05],[28.9,.95,-.05],[30.7,-.9,.0],[31.18,-.2,.1],[31.38,.35,1],[32.04,-.6,.9],[32.42,.0,.95],[32.86,.1,.95],[34.2,.5,.95],[35.7,.8,.35]])(t);
  p.face.brow=trk(.3,[[3.3,.3,.6],[5.8,.4,.3],[8.4,.3,.6],[11.4,.3,1],[12.8,.5,.4],[15.6,.4,.1],[18.5,.2,1.3],[19.8,.4,.6],[22.5,.4,.1],[24.3,.3,.7],[26.5,.4,.4],[29.0,.3,.6],[31.16,.12,1.55],[31.60,.5,.35],[33.9,.4,.6],[34.9,.6,.2]])(t);p.face.worry=trk(.4,[[8.3,.4,.8],[11.5,.4,.3],[15.6,.4,.6],[19.7,.4,.2],[29,.4,.1],[31.18,.18,.8],[31.5,.4,1.7],[34,.4,1.4]])(t);p.face.smile=trk(-.15,[[5.9,.4,0],[8.4,.4,-.35],[11.3,.35,.25],[13.7,.5,-.25],[18.7,.4,.05],[24.4,.4,.15],[29,.3,.2],[31.2,.2,-.4],[31.62,.4,-1.1],[34.0,.4,-.9]])(t);p.face.lid=Math.max(p.face.lid,trk(0,[[34.6,.8,.35],[35.95,.5,.55]])(t));p.sh+=trk(0,[[8.3,.4,-8],[11.4,.4,4],[13,.6,0],[31.16,.14,13],[31.52,.55,-26,.95],[32.5,.6,-14],[34.4,1,-18]])(t);
  // the word stops in his mouth, and his mouth stays as it was
  if(t>31.12&&t<32.1)p.face.open=Math.max(t<31.40?p.face.open:0,.30*sm(t,31.16,31.30)*(1-sm(t,31.60,31.98)));if(t>31.1&&t<32.0)p.face.lid=Math.min(p.face.lid,.03);
  const to=(x,y)=>S.inv('white',at.white,x,y),op=t>=C[4]?8:0,on=(k,v,x,y,l)=>{const q=aim(white,p,k,v,to(x,y-34*l+op),-14*l);return{v,u:q[0],f:q[1],h:q[2]};},b=.8*sin(t*1.6);
  p.armN=on('N','flatN',1204+nX(t),694+b,nL(t)+.35*pat(t));p.armF=on('F','flat',1062,699-op*.6+b*.5+(t>=DK&&t<33.48?14:0),fL(t));return p;}
// pages going back, right to left: the first at the sound at 22.89, the next at 23.49
const FL=[[22.80,23.14],[23.42,23.76]];
const flip=t=>{for(const [a,b]of FL)if(t>a&&t<b)return{k:sm(t,a,b)};return null;};
function drawWhite(c,t){const p=whiteBody(t);PE(c,'white',p,at.white);return p;}
function hands(c,t){const B=white,a=at.white;B.set(c,S.spot('white',a),a.s);c.save();c.beginPath();c.rect(980,668,420,100);c.clip();B.arms('F');B.arms('N');c.restore();}
function books(c,t){const late=t>=DK,nb=t<C[4]||late,bump=SLAP.reduce((m,q)=>t>q&&t<q+.5?m-2.2*Math.abs(sin((t-q)*26))*Math.exp(-(t-q)*12):m,0);
  // the book that isn't in front of him waits at the end of the table
  RM.shade(c,1316,TY+1,40);BK.closed(c,late?{x:1312,y:720,w:100,h:70,d:28,lie:1,roll:2,label:1,tint,...NB}:{x:1312,y:722,w:96,h:66,d:17,lie:1,cover:RG.cover,side:RG.side,tint});
  RM.shade(c,NX+4,TY+1,nb&&!late?54:86);
  if(late)BK.open(c,{x:NX,y:TY-3,w:84,d:18,tl:7,tr:9,open:1,cover:RG.cover,tint});
  else if(nb)BK.closed(c,{x:NX,y:716+bump,w:104,h:74,d:30,lie:1,roll:-2,label:1,tint,...NB});
  else{const f=flip(t),q=[[12,20],[7,25],[2.5,28]][t<FL[0][1]?0:t<FL[1][1]?1:2];BK.open(c,{x:NX,y:TY-2,w:84,d:19,tl:q[1]*.55+2,tr:q[0]*.55+2,open:1,turn:f?f.k:null,cover:NB.cover,tint});}}
// ---------------------------------------------------------------- Snow
const sF=arm(snow,'F',[[0,,0,[-2,-8,-8]],[13.52,'palm',.46,[-3,-8,-8]],[14.8,'palm',.5,[2,4,4]],[15.85,,.6,[-2,-8,-8]]]);
function snowP(t){const p=P('snow',t),n=shot(t);p.head+=trk(0,[[1.2,.5,-2],[5.4,.3,5],[6.0,.5,2],[9.9,.4,-3],[10.9,.4,1],[13.5,.4,-4],[15.6,.6,3],[17.3,.4,-1],[24.6,.5,4],[29,.5,1],[31.26,.3,-4],[31.9,.6,1],[34.6,.7,8]])(t);p.chest+=trk(0,[[9.9,.4,3],[11.3,.5,0],[13.5,.4,3],[15.8,.6,-1]])(t);p.face.gaze=look([[0,.95,.0],[3.3,.95,0],[5.4,.75,.7],[6.0,.95,-.02],[8.0,.7,.6],[9.8,.95,-.02],[13.3,.95,-.02],[15.7,.3,.9],[17.0,.98,-.05],[18.6,.95,0],[19.7,.98,-.05],[22.6,.85,.6],[26.4,.95,0],[27.1,.98,-.05],[28.9,.95,0],[31.24,.98,-.10],[33.3,.85,.6],[34.4,.95,.05]])(t);p.face.brow=trk(.1,[[9.9,.3,.8],[11.0,.4,.3],[12.4,.5,-.1],[13.5,.3,.7],[15.7,.4,.1],[17.2,.3,.9],[19.9,.4,1.1],[24.8,.4,.8],[31.24,.2,1.2],[31.9,.5,.6],[34.7,.5,.3]])(t);p.face.worry=trk(.1,[[8.2,.4,.6],[12.5,.5,.2],[13.6,.4,.6],[31.7,.5,.9],[34.6,.5,1]])(t);p.face.smile=trk(-.1,[[11.9,.5,-.2],[20.6,.5,.1],[31.5,.4,-.2]])(t);
  const g=trk(0,[[13.55,.45,1,.85],[15.9,.6,0]])(t);p.armF=sF(t,sin(t*1.6));void g;p.armN={u:2,f:-10};return p;}
// ---------------------------------------------------------------- the page itself: ruled, brown ink, one line his finger stops at
function page(c,t){c.setTransform(1,0,0,1,0,0);const bg='#e9ddbd';c.fillStyle='#4a3223';c.fillRect(0,0,1920,1080);RM.poly(c,[[150,-40],[1800,-60],[1840,1120],[110,1130]],bg,RM.INK,8);RM.poly(c,[[150,-40],[250,-42],[214,1130],[110,1130]],'#d8c89f');c.strokeStyle='#b98f7a';c.lineWidth=3;for(const x of[762,968,1366]){c.beginPath();c.moveTo(x,120);c.lineTo(x-14,1100);c.stroke();}c.strokeStyle='#c9b98f';c.lineWidth=2.4;for(let i=0;i<8;i++){c.beginPath();c.moveTo(250,318+i*112);c.lineTo(1790,310+i*112);c.stroke();}
  c.fillStyle='#4a3426';c.textBaseline='alphabetic';c.textAlign='center';c.font='72px FELLC';c.fillText('Register of Deaths',1015,92);c.textAlign='left';c.font='50px FELLC';c.fillText('Name',320,196);c.fillText('Age',800,196);c.fillText('Cause',1040,196);c.fillText('Taken ill',1430,196);c.fillRect(250,222,1530,5);c.font='56px HW';const K=[['Thos. Harker','31','Cholera','Thursday'],['Ann Price','8','Cholera','Thursday'],['Frances Lewis','5 months','Diarrhoea','Monday'],['Wm. Cole','42','Cholera','Thursday'],['Mary Tidd','60','Cholera','Friday'],['Jas. Hobbs','19','Cholera','Friday']];K.forEach(([a,b,e,d],i)=>{const y=302+i*112;c.fillText(a,296,y);c.save();c.font=(b.length>3?41:56)+'px HW';c.fillText(b,b.length>3?778:816,y);c.restore();c.fillText(e,1000,y);c.fillText(d,1420,y);});
  // the point of his pencil comes down the names, stops under one, and goes across to the day (his own drawn pencil hand, as in the notebook)
  const u=t-C[7],k=trk(0,[[.02,.50,1,.97]])(u),y=mix(330,556,k),sl=sm(t,34.45,35.25),x=mix(560,628,sm(u,0,.5))+800*sl+3*sin(t*1.7);BOOK.right(c,[x,y-4*sl],{k:1.36,a:1.2*sin(t*1.3)});}
// ---------------------------------------------------------------- the room
const Z=[[870,632,1.22],[1210,640,1.78],[960,626,1.20],[880,636,1.52],[1200,640,2.05],[930,640,1.66],[1184,478,2.95],[0,0,1],[1230,640,1.86],[960,626,1.20]];
function frame(c,t){const n=shot(t);if(n===7){page(c,t);c.setTransform(1,0,0,1,0,0);return;}cam(c,...Z[n]);R.back(c,t,{});
  // the copper door swings open against the wall, and stays there
  const o=trk(.72,[[0,.6,1,.95]])(t),AP={desl:desP(t),jayden:jayP(t),mate:mateP(t)},A={};for(const k in AP)A[k]=trio(k,t,AP[k]);const out=k=>W[k].u(t)>(k==='desl'?.10:.16);
  F1.pod(c,DR,{open:o,in:c=>{for(const k of['mate','jayden','desl'])if(!out(k)&&inside[k](t))PE(c,k,AP[k],A[k]);}});
  PE(c,'snow',snowP(t),at.snow);const wp=drawWhite(c,t);R.table(c);RM.flask(c,1396,727,.62);books(c,t);hands(c,t);void wp;
  for(const k of['mate','jayden','desl'])if(out(k))PE(c,k,AP[k],A[k]);
  R.air(c,t);c.setTransform(1,0,0,1,0,0);}
// ---------------------------------------------------------------- "And?": the winter's count, in his own notebook (Whitehead 1855: 80 of the 137 who drank fell ill, 20 of the 299 who didn't)
const INS={at:10.95,d:6.8},BOOK=require('./lbook')();
// his result: 497 asked (his 1855 report). 137 drank it, 80 fell ill; 299 didn't, 20 fell ill; the other 61 he couldn't place
const PY=226,PEN=[[.62,-440,-156],[1.02,-64,-156],[1.08,-64,-156],[1.32,64,-156],[1.36,64,-156],[1.74,440,-156],[2.02,-338,PY-34],[2.38,-172,PY+30],[2.60,186,PY-34],[2.90,322,PY+30]];
function tally(c,t){frame(c,INS.at-.001);c.setTransform(1,0,0,1,0,0);c.fillStyle='rgba(20,16,24,.34)';c.fillRect(0,0,1920,1080);const u1=sm(t,.62,1.02),u2=sm(t,1.36,1.74),go=sm(t,3.02,3.5),w1=sm(t,2.02,2.38),w2=sm(t,2.60,2.90);
  let p=[PEN[0][1],PEN[0][2]],up=10;for(let i=0;i<PEN.length-1;i++){const [a,x,y]=PEN[i],[b,X,Y]=PEN[i+1];if(t>=a){const u=sm(t,a,b);const on=[0,4,6,8].includes(i);p=[mix(x,X,u),mix(y,Y,u)+(i>5&&on?14*sin(u*Math.PI*5):0)];up=on?0:10+22*sin(Math.PI*u);}}if(t>2.90)up=10;
  BOOK.draw(c,{x:960,y:mix(690,556,sm(t,0,.26))+3*sin(t*1.7),k:1.36,a:mix(1.5,-1,sm(t,0,.26))+.3*sin(t*1.7)},{drank:[],didnt:[],extra:c=>{const G=(x0,n,ill)=>{for(let i=0;i<n;i++){const x=x0+(i%21)*21.6+((i*37)%5-2)*.6,y=-118+Math.floor(i/21)*18.6+((i*53)%5-2)*.5;c.lineCap='round';c.beginPath();if(i<ill){c.strokeStyle='#b23a2a';c.lineWidth=3.8;c.moveTo(x-6,y-6);c.lineTo(x+6,y+6);c.moveTo(x+6,y-6);c.lineTo(x-6,y+6);}else{c.strokeStyle='#a79c84';c.lineWidth=2.6;c.moveTo(x-5,y+1);c.lineTo(x-2,y+5);c.lineTo(x+6,y-5);}c.stroke();}};
    G(-468,137,80);G(36,299,20);c.fillStyle='#33302f';c.font='700 56px KA';c.textAlign='center';c.textBaseline='middle';c.fillText('80 of 137 fell ill',-252,-190);c.fillText('20 of 299 fell ill',252,-190);
    const big=(s,x,w,u,col)=>{if(u<=0)return;c.save();c.beginPath();c.rect(x-w/2,PY-70,w*u,140);c.clip();c.font='700 122px KA';c.fillStyle=col;c.fillText(s,x,PY);c.restore();};big('58%',-252,260,w1,'#b23a2a');big('7%',252,220,w2,'#33302f');
    c.font='700 34px KA';c.fillStyle='#5c5449';c.fillText('61 more weren\u2019t sure.',-205,PY+72);
    c.strokeStyle='#33302f';c.lineWidth=4.6;const ul=(a,b,u)=>{if(u<=0)return;c.beginPath();c.moveTo(a,-156);c.lineTo(mix(a,b,u),-156+2*sin(u*3));c.stroke();};ul(-440,-64,u1);ul(64,440,u2);}},{p,up:up+60*sm(t,.55,.2)+620*go});c.setTransform(1,0,0,1,0,0);}
const film=(c,t)=>t<INS.at?frame(c,t):t<INS.at+INS.d?tally(c,t-INS.at):frame(c,t-INS.d);
module.exports={END:END+INS.d,frame:film,C:[...C.filter(q=>q<INS.at),INS.at,INS.at+INS.d,...C.filter(q=>q>INS.at).map(q=>q+INS.d)]};if(require.main===module)S.run(module.exports);
