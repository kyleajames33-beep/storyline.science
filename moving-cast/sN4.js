// Episode 4, scene 4: Any allergies? The garden hut, 14 May 1796. James on his stool, the copper door, Jayden and his form
const E=require('./ep3'),{cam,cl,mix,sm,sin,cos,K:T,put}=E,S=require('./stage'),S3=require('./set3'),{lit}=require('./light');
const H=require('./places/hut').hut(),{jamesStool}=require('./people/jamesstool'),{jayPot}=require('./people/jaypot'),{jayRest}=require('./people/jayrest'),{jenner:mkJ}=require('./people/jenner');
const js=jamesStool(),jp=jayPot(),jay=jayRest(),je=mkJ();
const END=38.17,X=E.cast('J4',{james:js,jay:jay,jenner:je},{lipk:1.45,gz:{james:{jay:[.9,-.55],jenner:[.95,-.1],rest:[.7,-.1]},jay:{james:[.75,.55],rest:[.7,.3]},jenner:{rest:[.8,.05]}}}),V=X.V;
const px=y=>H.size(y)/1.75;
// Kyle, 1 Jan: "Bit jumpy, also arm problem". So: one drawing of Jayden from behind the door to the flowerpot, no cut to nearly the same picture, and the pot stands there from the start
//            1 hut  2 door, both   3 knife 4 garden 5 asked 6 paper 7 form 8 knees 9 what he writes 10 questions, will it hurt
const CUT=[0,3.04,11.38,13.72,16.34,19.70,21.78,23.5,27.62,29.34],shot=t=>{let i=0;while(i+1<CUT.length&&t>=CUT[i+1]-1e-6)i++;return i;};
// sun from the garden on the right, and the dark corner on the left
const SUN=[[[1920,300,'rgba(255,236,170,.16)'],[300,700,'rgba(70,24,40,.13)']]];
const ppl=(c,CM,f)=>lit(c,SUN,x=>{cam(x,...CM);f(x);});
const sh=(c,x,y,rx,ry=rx*.16,a=.30)=>S3.shade(c,x,y,rx,ry,a,'92,40,22');
// the sun lies on the floor boards inside the door
const sunny=c=>S3.poly(c,[[1424,866],[1700,866],[1330,1080],[860,1080]],'rgba(255,226,150,.28)');
// ------------------------------------------------ James: he eats, he chews, he swings his feet
const AT={x:500,y:950},JM=px(950);
const BITE=T(0,[[.35,.42,1],[1.25,.5,0]]);
const chewOn=t=>Math.max(sm(t,1.1,1.3)*(1-sm(t,3.9,4.05)),sm(t,8.85,9.0)*(1-sm(t,10.0,10.2)),sm(t,24.95,25.1)*(1-sm(t,26.6,26.85)),sm(t,32.5,32.7)*(1-sm(t,34.1,34.25)));
const talk=(n,t)=>X.on(n,t);
function jamesP(t,x={}){const ch=chewOn(t)*(1-talk('james',t)),w=t*8.2,sw=.9*sin(t*1.9),hang=1-(x.still||0);
 return X.p('james',t,{pose:'lap',look:'up',leg:{N:hang*(4.2*sin(t*2.15)),F:hang*(-3.4*sin(t*2.15+.5))},head:ch*.9*sin(w),hy:ch*1.6*Math.abs(sin(w)),face:{smile:.35-.35*ch+ch*.25*sin(w),wide:0,open:ch*.05*(1+sin(w))},chest:sw*.3,...x});}
const jm=(c,t,x)=>{put(c,js,jamesP(t,x),{...AT,m:JM});};
const jmS=c=>{sh(c,500,952,118,17);};
// ------------------------------------------------ Jayden: behind the door, over the edge, standing, sitting
const ST={x:776,y:932,dir:-1};
// weight: he sways from the hips, his feet stay where they are
const stand=(c,t,x={},at=ST)=>{put(c,jay,X.p('jay',t,{pose:'rest',x:3*sin(t*.9),foot:{},...x}),{...at,m:px(at.y)});};
const POT={x:786,y:952};
// the flowerpot stands upside down against the wall, right of the copper door, out of his way. he pulls it over while we look at the form
const PW={x:1172,y:928},potC=c=>{const m=px(906),k=m/1130;S3.shade(c,PW.x+106*k,PW.y-72*k-1,92*m/364,9,.42,'92,40,22');const a=E.at(jp,{...PW,m});jp.potAlone(c,a.T,a.s);};
function potP(t,x={}){return X.p('jay',t,{pose:'write',look:'down',...x});}
// ------------------------------------------------ the knife on the table
function knife(c,x,y,L,a=0,sq=1){c.save();c.translate(x,y);c.scale(1,sq);c.rotate(a*Math.PI/180);const k=L/1500;c.scale(k,k);c.lineJoin=c.lineCap='round';const w=13/Math.max(.55,sq);
 const P=(pts,f,s=w)=>{c.beginPath();pts();c.fillStyle=f;c.fill();if(s){c.strokeStyle='#1a1512';c.lineWidth=s;c.stroke();}};
 P(()=>{c.moveTo(-750,4);c.quadraticCurveTo(-420,-34,-40,-26);c.lineTo(-40,26);c.quadraticCurveTo(-420,36,-750,4);c.closePath();},'#c9cdd2');P(()=>{c.moveTo(-700,4);c.lineTo(-44,-2);c.lineTo(-44,9);c.closePath();},'#f2f4f5',0);
 P(()=>{c.roundRect(-46,-32,796,64,30);},'#40291f');P(()=>{c.roundRect(-10,8,730,16,8);},'#2f1e17',0);P(()=>{c.arc(-12,0,12,0,7);},'#e0a84d',5);c.restore();}
const onTable=c=>{S3.shade(c,128,676,62,5,.3,'80,36,16');knife(c,126,672,112,-4,.5);};
function room(c,t,CM,o,draw,after){cam(c,...CM);H.back(c,t,o);sunny(c);jmS(c);if(o.floor)o.floor(c);if(o.pot!==false)ppl(c,CM,potC);ppl(c,CM,draw);cam(c,...CM);H.table(c);onTable(c);if(after)after(c);H.front(c,t);}
// ------------------------------------------------ 1. the hut. he is outside and calls
const CALL=T(0,[[.75,.4,1]]);
function wide(c,t){const CM=[mix(1010,1006,t/3),560,1.12];room(c,t,CM,{door:0,garden:x=>{S3.shade(x,1562,779,52,8,.3,'40,70,30');const u=CALL(t);put(x,je,X.p('jenner',t,{pose:'hang',to:'call',u,chest:-2*u,head:-2*u+2*sin(t*6)*X.on('jenner',t),face:{open:0,brow:.2,worry:.2},eyes:[[0,'rest']]}),{x:1562,y:778,m:214,dir:-1});}},
  x=>jm(x,t,{to:'eat',u:BITE(t),eyes:[[0,[.5,.3]],[1.4,[.95,-.1]]],face:{lid:.35*sm(t,.7,.85)*(1-sm(t,1.0,1.15))}}));}
// ------------------------------------------------ 2. the copper door opens. he looks, he steps over the edge, one foot, the other foot. "What's he doing to you?" all in one shot
const LEG_={N:[378,1760],F:[640,1745]},IN={x:955,y:848},m0=px(932)*.885,DOOR=T(0,[[3.14,.86,1,.9]]);
const at0=E.at(jay,{...IN,dir:-1,m:m0}),at1=E.at(jay,{...ST,m:px(ST.y)});
const GX=T(0,[[4.52,.56,.60],[5.04,.50,1]]),GY=t=>{const u=sm(t,4.60,5.04);return u+.16*Math.sin(Math.PI*sm(t,4.86,5.56));};
const FT={F:[4.36,5.04,62],N:[5.06,5.56,50]},step=(k,t)=>{const [a,b,h]=FT[k],u=cl((t-a)/(b-a)),e=u*u*(3-2*u),A=at0.T(LEG_[k]),B=at1.T(LEG_[k]),up=Math.sin(Math.PI*Math.min(1,u*1.0));const ux=sm(u,.18,1);return{u,p:[mix(A[0],B[0],ux),mix(A[1],B[1],sm(u,.25,1))-h*Math.pow(up,.8)],turn:-10*Math.sin(Math.PI*u)*(k==='N'?-1.6:1)};};
const upto800=(c)=>{const q=H.A.Y.hole;c.beginPath();c.rect(600,0,700,800);const P=q.length&&Array.isArray(q[0][0])?q[0]:q;let A=0;for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length];A+=a[0]*b[1]-b[0]*a[1];}const Q=A>0?P:P.slice().reverse();Q.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.clip();};
const SHOW=T(0,[[7.3,.35,1],[8.9,.4,0]]),PROUD=T(0,[[10.2,.35,1],[11.0,.5,.35]]);
// how he takes it: back from "Cutting my arm", a look at the arm, down at the biscuit
const RC=t=>sm(t,8.02,8.26)*(1-sm(t,9.0,9.5)),LN_=t=>sm(t,10.5,10.9);
function jayIn(t){const gx=GX(t),gy=GY(t),o={x:mix(IN.x,ST.x,gx),y:mix(IN.y,ST.y,gy),dir:-1,m:mix(m0,px(ST.y),cl(gy))},A=E.at(jay,o),foot={};for(const k of['F','N']){const s=step(k,t),q=A.inv(s.p);foot[k]=[q[0]-LEG_[k][0],q[1]-LEG_[k][1],s.turn];}
 const d=DOOR(t),go=sm(t,4.3,4.6)*(1-sm(t,5.3,5.6)),w=Math.sin(Math.PI*cl((t-4.4)/1.2));
 return[X.p('jay',t,{pose:'stop',to:'rest',u:sm(t,3.44,3.98),foot,chest:7*go+4*sm(t,5.9,6.4)*(1-sm(t,7.9,8.1))-5*RC(t)+3*LN_(t),x:t>5.6?-34*RC(t)+16*LN_(t)+14*sm(t,5.9,6.4)*(1-sm(t,7.9,8.1))+3*sin(t*.9)*sm(t,5.6,6.2):0,head:7*go+2*sm(t,5.55,5.8)-4*RC(t)+3*LN_(t),hy:5*go,
   arm:{N:{u:-9*w+7*RC(t),f:-7*w-10*RC(t)},F:{u:(t<3.5?9-10*d:0)+12*w-9*RC(t),f:-12*w-12*RC(t)}},
   eyes:[[0,[.75,.2]],[3.62,[.72,.5]],[4.24,[.55,1]],[5.06,[.72,.72]],[8.1,[.72,.85]],[8.7,'james'],[10.5,[.7,.85]],[11.1,'james']],
   face:{worry:.45+.3*sm(t,5.6,5.9)+.2*RC(t),brow:.15+.3*RC(t),smile:-.25}}),o];}
function door(c,t){const CM=[734,628,1.66],d=DOOR(t),sF=step('F',t),front=t>=4.56,nIn=t<5.24,[p,o]=jayIn(t),on=sm(t,4.95,5.1);
 room(c,t,CM,{door:d,behind:'shed',out:x=>{if(!front||nIn)S3.shade(x,958,842,70,9,.3);if(!front)put(x,jay,p,o);},floor:x=>{if(front){sh(x,712,919,56*on,7*on,.36);const n=sm(t,5.4,5.58);sh(x,ST.x+42,ST.y+1,44*n,8*n,.36);}}},
  x=>{jm(x,t,{eyes:[[0,[.9,-.1]],[3.36,[.95,-.35]],[4.4,[.95,-.1]],[5.0,[.95,-.35]],[7.35,[-.55,.6]],[8.1,'jay'],[10.25,[.2,.9]],[10.75,'jay']],arm:{N:{u:2*SHOW(t)-7*PROUD(t),f:-26*PROUD(t)-5*SHOW(t)}},
    chest:-3.2*sm(t,3.3,3.5)*(1-sm(t,4.5,5.1)),head:-5*sm(t,3.28,3.5)*(1-sm(t,3.9,4.2))-2*sm(t,4.9,5.3)+3*SHOW(t),face:{smile:.2+.2*sm(t,5.6,6)+.4*PROUD(t),brow:.6*sm(t,3.28,3.46)*(1-.6*sm(t,4.4,5))+.2*PROUD(t),wide:0}});
   if(front)put(x,jay,{...p,legClip:nIn?upto800:null},o);});}
const two=(c,t,CM,ja,jy,o={})=>room(c,t,CM,{door:1,behind:'shed',floor:x=>{sh(x,712,919,56,7,.36);sh(x,ST.x+42,ST.y+1,44,8,.36);}},x=>{jm(x,t,ja);stand(x,t,jy);},o.after);
// ------------------------------------------------ 4. the knife, close, and Jayden behind it. he'd like to leave. he doesn't
function knives(c,t){const CM=[900,596,2.02],ln=sm(t,11.5,11.95)*(1-sm(t,12.2,12.6));cam(c,...CM);H.back(c,t,{door:1,behind:'shed'});ppl(c,CM,x=>put(x,jay,X.p('jay',t,{pose:'rest',foot:{},x:20*ln-10*sm(t,12.3,12.8),eyes:[[0,[.62,.95]],[12.2,[.95,.3]],[13.2,[.6,.95]]],head:5+5*ln-3*sm(t,12.2,12.5)+3*sm(t,13.15,13.4),chest:4*ln,hy:4*ln+4*sm(t,11.72,11.82)*(1-sm(t,11.86,12.02)),face:{worry:.9,smile:-.5,brow:.2+.15*ln}}),{x:940,y:940,m:px(940),dir:-1}));
 c.setTransform(1,0,0,1,0,0);S3.poly(c,[[-10,800],[1930,770],[1930,1090],[-10,1090]],'#d6935a','#1a1512',8);S3.poly(c,[[-10,1010],[1930,985],[1930,1090],[-10,1090]],'#b87440','#1a1512',7);c.strokeStyle='rgba(120,66,30,.5)';c.lineWidth=4;c.beginPath();c.moveTo(0,872);c.lineTo(1920,846);c.moveTo(0,944);c.lineTo(1920,920);c.stroke();
 S3.shade(c,800,930,560,22,.34,'90,40,16');knife(c,780,898,1180,-3,.9);const g=sm(t,11.45,11.75)*(1-sm(t,11.75,12.1));if(g>0){const x=mix(300,690,sm(t,11.45,12.0));S3.glow(c,x,906,70,.9*g,'255,255,255');}S3.motes(c,t,{n:8,x0:100,x1:1800,y0:100,y1:760,a:.3,col:'255,240,200'});}
// ------------------------------------------------ 5. who said he could? my dad. he does the garden
const PT=T(0,[[14.35,.45,1],[16.0,.35,0]]);
function dad(c,t){const lk=sm(t,14.56,14.9)*(1-sm(t,15.62,15.95));two(c,t,[958,574,1.28],{to:'point',u:PT(t),eyes:[[0,'jay'],[14.26,[.95,-.05]],[15.3,'jay']],head:-2,chest:1.5*PT(t),arm:{F:{u:-9*PT(t)*1.5,f:-3*PT(t)+2*sin(t*5)*PT(t)*talk('james',t)}},face:{smile:.5,brow:.15}},{eyes:[[0,'james'],[14.6,[-.95,.0]],[15.66,'james']],head:2-7*lk,chest:-5*lk,x:-14*lk,arm:{N:{u:4*lk,f:-5*lk}},face:{worry:.55,brow:.05+.1*lk,smile:-.35}});}
// he leans down to him. then his hand goes to the pocket
const PI_=t=>sm(t,18.44,18.84),PO=t=>sm(t,19.18,19.86);
function asked(c,t){const l=sm(t,16.42,16.9),i=PI_(t),o=PO(t),l1=l*(1-i),dig=i*(1-o)*Math.sin((t-18.84)*19)*sm(t,18.84,18.9)*(1-sm(t,19.1,19.18));two(c,t,[648,558,2.3],{eyes:[[0,'jay'],[17.9,[.6,.1]],[18.45,'jay'],[19.0,[.85,.45]],[19.5,[.9,.1]]],head:-2+5*sm(t,18.35,18.6),face:{smile:.05,worry:.25*sm(t,18.2,18.6),brow:.4*sm(t,18.2,18.6)}},
 {eyes:[[0,'james'],[18.38,[-.3,1]],[19.5,[.35,.9]]],head:2+5*l+2*i+2*o,chest:6*l-4*i+2*o,x:18*l-16*i+6*o,hy:4*l+1.2*dig,pocket:t>18.6&&t<19.46?1:0,slip:t>19.12,
  arm:{N:{u:5*l1+mix(10*i,-22,o)+.8*dig,f:-4*l1+mix(-48*i,-60,o)+2.4*dig,h:mix(14*i,0,o)},F:{u:-8*l1+16*o,f:-9*l1-92*o}},face:{worry:.9,brow:.1+.15*l,smile:-.2}});}
// ------------------------------------------------ 7. a very small piece of paper that turns out to be a large one, close
const {jayFold,unfold}=require('./people/jayfold'),jf=jayFold();
const UT=[[20.02,.28],[20.42,.32],[20.86,.32],[21.28,.42]],UF=t=>{let k=0;for(const [a,d]of UT)k+=cl((t-a)/d);return k;};
function form(c,t){const k=UF(t),kick=i=>{const [a]=UT[i];return sm(t,a-.10,a-.01)*(1-sm(t,a+.02,a+.16));},up=-13*(kick(1)+kick(3)),tug=kick(0)+kick(2),rise=1-sm(t,19.5,20.0);room(c,t,[778,514,3.7],{door:1,behind:'shed',floor:x=>{sh(x,712,919,56,7,.36);sh(x,ST.x+42,ST.y+1,44,8,.36);}},x=>{jm(x,t,{eyes:[[0,[.9,-.2]]],head:-2});
  put(x,jf,X.p('jay',t,{pose:'fold',look:'front',paper:unfold(k),lift:up+150*rise,x:-3*tug,head:2-2*tug+3*sm(t,21.3,21.6)+4*rise,hy:3*sm(t,20.4,20.6)+4*sm(t,21.35,21.6),chest:1.2*tug,eyes:[[0,[-.1,.55]],[20.5,[-.1,.7]],[21.4,[-.1,.85]]],face:{worry:.35,brow:-.05+.25*sm(t,21.3,21.5),smile:-.25}}),{x:772,y:932,m:px(932)});});}
// ------------------------------------------------ 8, 9. knee to knee
const LK=(...L)=>t=>{let v=L[0][1],p=v,t0=-9;for(const [a,b]of L){if(t<a)break;p=v;v=b;t0=a;}return[p,v,sm(t,t0,t0+.24)];};
const UPD=LK([0,0],[23.62,1],[27.05,0],[27.7,0],[29.0,1],[31.95,0],[32.55,1]);      // 1 = he looks at James, 0 = at the form
const WR=t=>{const on=Math.max(sm(t,27.3,27.42)*(1-sm(t,28.3,28.4)),sm(t,32.05,32.1)*(1-sm(t,32.28,32.36)));return{on,x:on*(7*sin(t*23)+14*(cl((t-27.9)/.75)-.5)),y:on*(-6+5*cos(t*31))};};
function sit(t,x={}){const [a,b,u]=UPD(t),n=['down','up'],w=WR(t);return potP(t,{look:n[a],lookTo:n[b],lu:a===b?0:u,arm:{F:{x:w.x,y:w.y-16*(b&&!w.on?sm(t,0,1):0)*.5}},eyes:[[0,b?[-.75,.0]:[-.35,.55]]],...x});}
const knee=(c,t,CM,ja,jy,o={})=>room(c,t,CM,{pot:false,door:1,behind:'shed',floor:x=>{sh(x,820,930,100,10,.46);sh(x,778,952,46,8,.40);sh(x,682,929,52,7,.36);}},x=>{jm(x,t,ja);put(x,jp,sit(t,jy),{...POT,m:px(POT.y)});},o.after);
const SEE=[[0,[.9,.02]]];
function allergies(c,t){const tk=sm(t,26.1,26.4)*(1-sm(t,26.85,27.0));knee(c,t,[652,668,1.98],{eyes:[[0,[.9,.02]],[22.9,[.5,-.5]],[23.6,[.9,.02]],[26.05,[.35,-.85]],[26.85,[.9,.02]]],head:3*sm(t,23.5,23.8)*(1-sm(t,24.6,24.9))-3*tk,face:{smile:.1,brow:.3*sm(t,23.5,23.8)*(1-sm(t,24.8,25))+.35*tk}},
  {chest:-5*(1-sm(t,23.5,23.86)),breath:.9*(1-sm(t,23.5,23.8)),hy:5*Math.sin(Math.PI*sm(t,23.6,24.0)),face:{worry:.6+.3*X.on('jay',t),brow:.12,smile:0}});}
// what he writes. the sheet on his knee, his own hand with the pencil
const LT={T:[[[0,0],[1,0]],[[.5,0],[.5,1]]],U:[[[0,0],[.02,.7],[.25,1],[.6,1],[.85,.72],[.88,0]]],R:[[[0,1],[0,0],[.6,.02],[.8,.25],[.6,.48],[0,.52]],[[.3,.52],[.85,1]]],N:[[[0,1],[0,0],[.85,1],[.85,0]]],I:[[[.2,0],[.2,1]]],P:[[[0,1],[0,0],[.6,.02],[.82,.27],[.6,.54],[0,.56]]],S:[[[.8,.1],[.5,0],[.12,.1],[.08,.34],[.45,.5],[.8,.66],[.74,.92],[.4,1],[0,.9]]]};
const WORD=[['T',0],['U',1.28],['R',2.5],['N',3.66],['I',4.86],['P',5.5],['S',6.68]],INK2='#3a3a40';
function strokes(){const o=[];WORD.forEach(([l,x],i)=>LT[l].forEach(q=>o.push(q.map(([a,b])=>[452+(x+a)*146+7*b,486+b*206+(i%2?9:-7)+a*5-x*8]))));return o;}
const ST_=strokes(),LEN=q=>q.slice(1).reduce((m,p,i)=>m+Math.hypot(p[0]-q[i][0],p[1]-q[i][1]),0),PIC=ST_.length-1;
function note(c,t,blank){c.setTransform(1,0,0,1,0,0);c.fillStyle='#5f3b2c';c.fillRect(0,0,1920,1080);S3.poly(c,[[0,760],[1920,700],[1920,1080],[0,1080]],'#4d3026');
 c.translate(128,0);
 S3.poly(c,[[186,70],[1712,24],[1768,1100],[140,1100]],'rgba(40,16,12,.35)');const P=[[200,40],[620,20],[1100,30],[1700,2],[1730,540],[1748,1100],[150,1100],[176,560]];S3.poly(c,P,'#f3ebdc','#1a1512',9);S3.poly(c,[[1100,32],[1694,8],[1722,416],[1106,430]],'#e6dac6');S3.poly(c,[[184,430],[660,428],[664,800],[166,806]],'#e9decb');
 c.lineCap=c.lineJoin='round';const L=(Q,w,col)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();Q.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.stroke();};
 for(const y of[170,300,430,560,700,830,960])L([[202-(y/24),y+6],[900,y-2],[1704+y/24,y-14]],3,'#a9c4dc');for(const x of[660,1104])L([[x,26],[x+4,540],[x-3,1090]],4,'#c9b99f');for(const y of[428,802])L([[184-(y-400)/18,y+2],[900,y-5],[1722+(y-400)/30,y-10]],4,'#c9b99f');
 c.save();c.translate(330,330);c.rotate(-.018);c.fillStyle='#4a4a52';c.font='bold 74px "DejaVu Sans"';c.fillText('Any allergies?',0,0);c.restore();L([[410,724],[1500,694]],4,'#8b8378');
 const HAND=(x,y,k=2.3)=>{jp.set(c,p=>p,k);const W=(a,b)=>[x+(a-262)*k,y+(b-718)*k];jp.p={};jp.part('armF',W);jp.pencil(W);};
 if(blank){const tp=Math.max(0,sin((t-21.9)*7.4))*(1-sm(t,23.0,23.2));HAND(1512+5*sin(t*1.7),632-26*tp+3*sin(t*2.3));return;}
 // only the last letter is still to come, then his hand goes and we can read it
 const u=cl((t-27.64)/.36),D=ST_.slice(PIC),tot=D.reduce((m,q)=>m+LEN(q),0),go=u*tot;let left=go,tip=D[0][0],up=0;ST_.slice(0,PIC).forEach(q=>L(q,20,INK2));
 for(let i=0;i<D.length;i++){const q=D[i],l=LEN(q);if(left<=0)break;const o=[q[0]];let r=Math.min(left,l);for(let k=1;k<q.length&&r>0;k++){const d=Math.hypot(q[k][0]-q[k-1][0],q[k][1]-q[k-1][1]),f=Math.min(1,r/d);o.push([mix(q[k-1][0],q[k][0],f),mix(q[k-1][1],q[k][1],f)]);r-=d;}L(o,20,INK2);tip=o[o.length-1];left-=l;}
 const off=sm(t,28.04,28.40),x=tip[0]+430*off*off+20*sm(t,28.02,28.1),y=tip[1]-46*sm(t,28.02,28.14)+120*off,k=2.3;if(off>=1)return;HAND(x,y,k);}
const empty=(c,t)=>note(c,t,true);
// ------------------------------------------------ 10. nobody has ever asked him that. and then he asks
const KN=T(0,[[34.16,.7,1]]),HD=t=>sm(t,34.24,34.86)*(1-sm(t,35.22,35.66)),GAP=T(0,[[36.72,.16,.34],[37.18,.2,0]]);
function ask(c,t){const h=HD(t),q=sm(t,35.3,35.7),no=t>31.55&&t<32.3?4*sin((t-31.6)*17)*(1-sm(t,31.95,32.3)):0,[,b]=UPD(t),en=sm(t,33.9,34.4);
 // his eyes go first, the head follows. one head, no change of drawing
 knee(c,t,[634,604,2.6],{pose:'lap',to:'knee',u:KN(t),look:'up',still:en,eyes:[[0,[.9,.02]],[31.4,[.7,.5]],[32.6,[.9,.02]],[34.02,[.45,.95]],[34.9,[.2,1]],[35.14,[.9,-.02]]],hy:11*h,hx:3*h,head:no+15*h-1.5*q,chest:2.2*h,
   face:{smile:.1-.27*en,worry:.25*en+.5*q,lid:.36*h,brow:.2*sm(t,29.2,29.6)*(1-en)+.35*q}},
  {head:2*sm(t,37.4,37.8)+1.5*h,chest:-1.5*sm(t,35.9,36.3),face:{worry:(b?.95:.3)+.2*q,brow:(b?.16:0)-.1*sm(t,37.3,37.6),smile:-.18,open:GAP(t)},eyes:[[0,[-.75,0]],[31.95,[-.35,.55]],[32.55,[-.75,0]],[37.45,[-.5,.85]]]});}
const SH=[wide,door,knives,dad,asked,form,empty,allergies,note,ask];
function frame(c,t){SH[shot(t)](c,t);}
module.exports={frame,END,wav:V.wav,CUT};if(require.main===module)S.run(module.exports);
