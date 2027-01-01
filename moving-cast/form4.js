// The form, close (Episode 4, scenes 5, 7, 13, 14). page(c,{...}) fills the picture with the folded sheet on the brown floor of the hut
//   front:true     PARENT OR GUARDIAN SIGN HERE, her name on the line
//   allergies:true  the question of scene 4 and his answer under it (the whole front). THE COW AND THE TWO LINES ARE ON THE BACK: front:false. turn 1..0 the sheet on its way over
//   line, line2    0..1 how much of the pencil line(s) he has drawn underneath        cow 0..1  how much of James's cow stands on the first line
//   tipLine(u[,n]) where the pencil's point is then;  hand(c,x,y[,k]) Jayden's fist with the pencil, its point at x,y
//   COW strokes in units (width 1.6, feet at y .62): partial(COW,u) gives what is drawn at u and where the point is. jamesDraw wants the same: map them to sheet(u,v)
const S=require('./stage'),S3=require('./set3'),{cl,mix}=require('./cast');const INK='#1a1512',PENCIL='#3a3a40';
require('@napi-rs/canvas').GlobalFonts.registerFromPath(__dirname+'/art/kalam-latin-700-normal.ttf','CHALK');
const curve=(Q,n=10)=>{const o=[];for(let i=0;i<Q.length-1;i++){const p=Q[Math.max(0,i-1)],a=Q[i],b=Q[i+1],d=Q[Math.min(Q.length-1,i+2)];for(let j=0;j<n;j++){const t=j/n,t2=t*t,t3=t2*t,f=k=>.5*(2*a[k]+(b[k]-p[k])*t+(2*p[k]-5*a[k]+4*b[k]-d[k])*t2+(3*a[k]-p[k]-3*b[k]+d[k])*t3);o.push([f(0),f(1)]);}}o.push(Q[Q.length-1]);return o;};
const ring=(x,y,rx,ry,a0=-2,n=18)=>{const o=[];for(let i=0;i<=n;i++){const a=a0+i/n*6.5;o.push([x+rx*Math.cos(a),y+ry*Math.sin(a)]);}return o;};
// James's cow: a long body, a round head with horns, four legs and a fifth one that is the tail
const COW=[curve([[0,0],[.1,-.32],[.5,-.38],[1.0,-.34],[1.12,0],[.98,.2],[.5,.24],[.1,.18],[0,0]]),ring(-.17,-.24,.19,.18),[[-.3,-.4],[-.36,-.56]],[[-.06,-.4],[0,-.56]],[[-.245,-.28],[-.235,-.27]],[[-.125,-.28],[-.115,-.27]],curve([[-.26,-.14],[-.16,-.105],[-.07,-.15]],6),...[.16,.34,.72,.92].map(a=>curve([[a,.2],[a+.02,.42],[a-.01,.62]],6)),curve([[1.1,-.08],[1.26,.2],[1.24,.62]],8)];
const len=q=>q.slice(1).reduce((m,p,i)=>m+Math.hypot(p[0]-q[i][0],p[1]-q[i][1]),0);
function partial(SS,u){const gap=.12,L=SS.map(len),tot=L.reduce((a,b)=>a+b+gap,0);let left=cl(u)*tot,tip=SS[0][0],up=0;const out=[];for(let i=0;i<SS.length;i++){const q=SS[i];if(left<=0)break;if(left>=L[i]){out.push(q);tip=q[q.length-1];left-=L[i];const n=SS[i+1];if(n&&left<gap){const k=left/gap;tip=[mix(tip[0],n[0][0],k),mix(tip[1],n[0][1],k)];up=Math.sin(Math.PI*k);left=0;break;}left-=gap;continue;}
  const o=[q[0]];for(let k=1;k<q.length&&left>0;k++){const d=Math.hypot(q[k][0]-q[k-1][0],q[k][1]-q[k-1][1])||1e-6,f=Math.min(1,left/d);o.push([mix(q[k-1][0],q[k][0],f),mix(q[k-1][1],q[k][1],f)]);left-=d;}out.push(o);tip=o[o.length-1];left=0;break;}return{out,tip,up};}
const LN=[[[372,690],[620,697],[900,690],[1190,698],[1500,686]],[[380,926],[700,920],[1000,930],[1490,918]]].map(q=>curve(q,12));
const tipLine=(u,n=0)=>partial([LN[n]],u).tip;
const L=(c,Q,w,col)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.beginPath();Q.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.stroke();};
function page(c,o={}){c.setTransform(1,0,0,1,0,0);c.fillStyle=o.floor||'#8a5232';c.fillRect(0,0,1920,1080);c.strokeStyle='rgba(50,22,12,.5)';c.lineWidth=5;for(const y of[150,420,690,960]){c.beginPath();c.moveTo(0,y+14);c.lineTo(1920,y-10);c.stroke();}
 if(o.turn!==undefined&&o.turn<1){const k=Math.max(.02,o.turn);c.translate(960,540);c.transform(k,-.05*(1-k),0,1+.05*(1-k),0,0);c.translate(-960,-540);}
 const P=[[196,44],[620,26],[1130,36],[1718,8],[1744,540],[1760,1100],[150,1100],[176,560]];S3.poly(c,P.map(([x,y])=>[x+16,y+26]),'rgba(40,16,12,.35)');S3.poly(c,P,'#f3ebdc',INK,9);
 S3.poly(c,[[664,30],[1130,36],[1136,392],[668,400]],'#e9decb');S3.poly(c,[[1136,392],[1735,384],[1746,742],[1140,752]],'#e6dac6');S3.poly(c,[[168,764],[664,760],[662,1095],[152,1095]],'#e9decb');
 for(const x of[666,1134])L(c,[[x,32],[x+4,540],[x-3,1090]],4,'#c9b99f');for(const y of[396,757])L(c,[[184-(y-400)/18,y+2],[900,y-5],[1738+(y-400)/30,y-10]],4,'#c9b99f');
 c.save();c.textBaseline='alphabetic';c.translate(322,196);c.rotate(-.014);if(o.front!==false){c.fillStyle='#4a4a52';c.font='bold 62px "DejaVu Sans"';c.fillText('Parent or guardian sign here',0,0);}c.restore();
 if(o.front!==false){L(c,[[322,404],[1500,386]],5,'#6d675c');c.save();c.translate(392,380);c.rotate(-.05);c.transform(1,0,-.18,1,0,0);c.fillStyle='#23408e';c.font='150px CHALK';c.fillText('S. Moala',0,0);c.restore();L(c,curve([[420,412],[700,372],[1010,404],[1130,352]]),7,'#23408e');}
 if(o.allergies){c.save();c.textBaseline='alphabetic';c.translate(322,620);c.rotate(-.014);c.fillStyle='#4a4a52';c.font='bold 62px "DejaVu Sans"';c.fillText('Any allergies?',0,0);c.restore();L(c,[[430,912],[1400,890]],5,'#8b8378');TU.forEach(q=>L(c,q,16,PENCIL));}
 if(o.line>0)partial([LN[0]],o.line).out.forEach(q=>L(c,q,9,PENCIL));if(o.line2>0)partial([LN[1]],o.line2).out.forEach(q=>L(c,q,9,PENCIL));
 if(o.cow>0){const s=o.cowS||250,[x,y]=o.cowAt||[820,690-s*.62];partial(COW,o.cow).out.forEach(q=>L(c,q.map(([a,b])=>[x+a*s,y+b*s]),8,PENCIL));}}
const TU=(()=>{const L={T:[[[0,0],[1,0]],[[.5,0],[.5,1]]],U:[[[0,0],[.02,.7],[.25,1],[.6,1],[.85,.72],[.88,0]]],R:[[[0,1],[0,0],[.6,.02],[.8,.25],[.6,.48],[0,.52]],[[.3,.52],[.85,1]]],N:[[[0,1],[0,0],[.85,1],[.85,0]]],I:[[[.2,0],[.2,1]]],P:[[[0,1],[0,0],[.6,.02],[.82,.27],[.6,.54],[0,.56]]],S:[[[.8,.1],[.5,0],[.12,.1],[.08,.34],[.45,.5],[.8,.66],[.74,.92],[.4,1],[0,.9]]]},o=[];[['T',0],['U',1.28],['R',2.5],['N',3.66],['I',4.86],['P',5.5],['S',6.68]].forEach(([l,x],i)=>L[l].forEach(q=>o.push(q.map(([a,b])=>[470+(x+a)*120+6*b,706+b*166+(i%2?8:-6)-x*6]))));return o;})();
// Jayden's writing hand, big: the fist and the pencil of scene 4 (jaypot), and a forearm of its own behind it that leaves the picture at the bottom right
let JP=null;function hand(c,x,y,o={}){const {k=3.1,a=6,pen=a+2,arm=38}=o;if(!JP)JP=require('./people/jaypot').jayPot();JP.set(c,p=>p,k*.8);const W_=q=>{const r=q*Math.PI/180,C=Math.cos(r),Z=Math.sin(r);return(u,v)=>{const dx=(u-262)*k,dy=(v-718)*k;return[x+dx*C-dy*Z,y+dx*Z+dy*C];};},W=W_(a);
 const O=W(300,688),r=arm*Math.PI/180,d=[Math.cos(r),Math.sin(r)],n=[-d[1],d[0]],P=(l,w)=>[O[0]+d[0]*l*k+n[0]*w*k,O[1]+d[1]*l*k+n[1]*w*k],SK='#d08050',SH='#ab5f3c';
 const top=[P(-10,-30),P(30,-31),P(90,-35),P(200,-44),P(700,-60)],bot=[P(700,64),P(200,47),P(90,37),P(30,31),P(-10,28)];S3.poly(c,top.concat(bot),SK);S3.poly(c,[P(20,31),P(90,37),P(200,47),P(700,64),P(700,30),P(200,22),P(90,16),P(30,14)],SH);L(c,curve(top,8),3.1*k,INK);L(c,curve(bot,8),3.1*k,INK);
 c.save();c.beginPath();[[150,560],[326,560],[326,672],[318,690],[312,712],[300,730],[150,760]].map(q=>W(...q)).forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.clip();JP.p={};JP.part('armF',W);c.restore();JP.pencil(W_(pen));}
// James's fist with the same pencil, its point at x,y (he can't write: he draws)
let JD=null;function fist(c,x,y,o={}){const {k=3.1,a=86}=o;if(!JD)JD=require('./people/jamesdraw').jamesDraw();JD.set(c,p=>p,k*.56);const r=a*Math.PI/180,C=Math.cos(r),Z=Math.sin(r),W=(u,v)=>{const dx=(873-u)*k,dy=(v-947)*k;return[x+dx*C-dy*Z,y+dx*Z+dy*C];};JD.p={};JD.part('pencil',W);JD.part('armN',W);}
module.exports={page,hand,fist,tipLine,COW,partial,curve,LN,PENCIL,L};
