// Episode 4, scene 4: Any allergies? The garden hut, 14 May 1796. James on his stool, the copper door, Jayden and his form
const E=require('./ep3'),{cam,cl,mix,sm,sin,cos,K:T,put}=E,S=require('./stage'),S3=require('./set3'),{lit}=require('./light');
const H=require('./places/hut').hut(),{jamesStool}=require('./people/jamesstool'),{jayPot}=require('./people/jaypot'),{jayClimb}=require('./people/jayclimb'),{jayStand}=require('./people/jaystand'),{jenner:mkJ}=require('./people/jenner');
const js=jamesStool(),jp=jayPot(),jc=jayClimb(),jay=jayStand(),je=mkJ();
const END=38.17,X=E.cast('J4',{james:js,jay:jay,jenner:je},{gz:{james:{jay:[.9,-.55],jenner:[.95,-.1],rest:[.7,-.1]},jay:{james:[.75,.55],rest:[.7,.3]},jenner:{rest:[.8,.05]}}}),V=X.V;
const px=y=>H.size(y)/1.75;
//            1 wide  2 door  3 two  4 knife 5 garden 6 asked 7 form 8 knees 9 what he writes 10 questions 11 will it hurt
const CUT=[0,3.04,5.62,11.38,12.42,16.36,19.54,21.84,27.62,28.74,34.02],shot=t=>{let i=0;while(i+1<CUT.length&&t>=CUT[i+1]-1e-6)i++;return i;};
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
function jamesP(t,x={}){const ch=chewOn(t)*(1-talk('james',t)),w=t*8.2,sw=.9*sin(t*1.9),hang=x.still?0:1;
 return X.p('james',t,{pose:'lap',look:'up',leg:{N:hang*(4.2*sin(t*2.15)),F:hang*(-3.4*sin(t*2.15+.5))},head:ch*.9*sin(w),hy:ch*1.6*Math.abs(sin(w)),face:{smile:.35-.35*ch+ch*.25*sin(w),wide:0,open:ch*.05*(1+sin(w))},chest:sw*.3,...x});}
const jm=(c,t,x)=>{put(c,js,jamesP(t,x),{...AT,m:JM});};
const jmS=c=>{sh(c,500,952,118,17);};
// ------------------------------------------------ Jayden: behind the door, over the edge, standing, sitting
const ST={x:776,y:932,dir:-1};
const stand=(c,t,x={},at=ST)=>{put(c,jay,X.p('jay',t,{pose:'rest',look:'awake',...x,arm:{F:{u:-13,f:-12},N:{u:3,f:-6},...(x.arm||{})}}),{...at,m:px(at.y)});};
const POT={x:786,y:952};
function potP(t,x={}){return X.p('jay',t,{pose:'write',look:'down',...x});}
// ------------------------------------------------ the knife on the table
function knife(c,x,y,L,a=0,sq=1){c.save();c.translate(x,y);c.scale(1,sq);c.rotate(a*Math.PI/180);const k=L/1500;c.scale(k,k);c.lineJoin=c.lineCap='round';const w=13/Math.max(.55,sq);
 const P=(pts,f,s=w)=>{c.beginPath();pts();c.fillStyle=f;c.fill();if(s){c.strokeStyle='#1a1512';c.lineWidth=s;c.stroke();}};
 P(()=>{c.moveTo(-750,4);c.quadraticCurveTo(-420,-34,-40,-26);c.lineTo(-40,26);c.quadraticCurveTo(-420,36,-750,4);c.closePath();},'#c9cdd2');P(()=>{c.moveTo(-700,4);c.lineTo(-44,-2);c.lineTo(-44,9);c.closePath();},'#f2f4f5',0);
 P(()=>{c.roundRect(-46,-32,796,64,30);},'#40291f');P(()=>{c.roundRect(-10,8,730,16,8);},'#2f1e17',0);P(()=>{c.arc(-12,0,12,0,7);},'#e0a84d',5);c.restore();}
const onTable=c=>{S3.shade(c,128,676,62,5,.3,'80,36,16');knife(c,126,672,112,-4,.5);};
function room(c,t,CM,o,draw,after){cam(c,...CM);H.back(c,t,o);sunny(c);jmS(c);if(o.floor)o.floor(c);ppl(c,CM,draw);cam(c,...CM);H.table(c);onTable(c);if(after)after(c);H.front(c,t);}
// ------------------------------------------------ 1. the hut. he is outside and calls
const CALL=T(0,[[.75,.4,1]]);
function wide(c,t){const CM=[mix(1010,1006,t/3),560,1.12];room(c,t,CM,{door:0,garden:x=>{S3.shade(x,1562,779,52,8,.3,'40,70,30');const u=CALL(t);put(x,je,X.p('jenner',t,{pose:'hang',to:'call',u,chest:-2*u,head:-2*u+2*sin(t*6)*X.on('jenner',t),face:{open:0,brow:.2,worry:.2},eyes:[[0,'rest']]}),{x:1562,y:778,m:214,dir:-1});}},
  x=>jm(x,t,{to:'eat',u:BITE(t),eyes:[[0,[.5,.3]],[1.4,[.95,-.1]]],face:{lid:.35*sm(t,.7,.85)*(1-sm(t,1.0,1.15))}}));}
// ------------------------------------------------ 2. the copper door opens
const DOOR=T(0,[[3.14,.86,1,.9]]),OUT=T(0,[[3.92,.44,1]]),back=T(0,[[5.0,.5,1]]);
function door(c,t){const CM=[706,636,1.62],d=DOOR(t),u=OUT(t),out=t>=3.92,du=sm(t,3.66,3.93);
 room(c,t,CM,{door:d,behind:'shed',out:x=>{if(!out){S3.shade(x,958,842,70,9,.3);put(x,jay,X.p('jay',t,{pose:'stop',look:'awake',arm:{F:{u:12-14*d,x:-60*(1-d)}},eyes:[[0,[.7,.2]]],head:2+9*du,chest:15*du,face:{worry:.5}}),{x:mix(mix(985,952,sm(t,3.25,3.7)),900,du),y:848+26*du,m:318+14*du,dir:-1});}},floor:x=>{if(out)sh(x,704,925,74*u,11*u);}},
  x=>{jm(x,t,{pose:'lap',to:'eat',u:.0,eyes:[[0,[.9,-.1]],[3.3,[.95,-.35]],[4.0,[.95,-.25]]],head:-3*sm(t,3.25,3.5),face:{brow:.55*sm(t,3.25,3.45),smile:.25}});
   if(out){const r=back(t);put(x,jc,X.p('jay',t,{pose:'climb',look:'front',leg:{L:40*(1-u),R:-6*(1-u)+2.5*sin(t*2.3)},hy:0,chest:10*(1-u)+1.2*sin(t*1.4),head:-4*(1-u)-4*sm(t,4.9,5.15),y:-26*Math.sin(Math.PI*cl(u)),eyes:[[0,[-.6,.25]],[4.95,[-.5,.75]]],arm:{F:{u:-6*(1-u)+3*sin(t*2.6),f:3*sin(t*2.2+1)}},face:{worry:.5,brow:.25,open:.35*sm(t,4.0,4.2)*(1-sm(t,4.75,5.0)),smile:-.2}}),{x:mix(812,706,u),y:mix(908,926,u),m:mix(338,px(926),u)});}});}
// ------------------------------------------------ 3. both of them
const two=(c,t,CM,ja,jy,o={})=>room(c,t,CM,{door:1,behind:'shed',floor:x=>{sh(x,ST.x,ST.y+2,78,12);}},x=>{jm(x,t,ja);stand(x,t,jy);},o.after);
const SHOW=T(0,[[7.3,.35,1],[8.9,.4,0]]),PROUD=T(0,[[10.2,.35,1],[11.0,.5,.35]]);
function arm(c,t){two(c,t,[640,602,1.92],{eyes:[[0,'jay'],[7.35,[-.55,.6]],[8.1,'jay'],[10.25,[.2,.9]],[10.75,'jay']],arm:{N:{u:2*SHOW(t)-7*PROUD(t),f:-26*PROUD(t)-5*SHOW(t)}},head:-2+3*SHOW(t),face:{smile:.4+.4*PROUD(t),brow:.2*PROUD(t)}},
  {eyes:[[0,[.72,.75]],[8.7,'james'],[10.5,[.7,.8]],[11.1,'james']],head:3-2*sm(t,8.6,8.9),chest:1.5*sm(t,5.6,5.9),face:{worry:.7,brow:.15,smile:-.3}});}
// ------------------------------------------------ 4. the knife, close, and Jayden behind it. he'd like to leave. he doesn't
function knives(c,t){const CM=[900,596,2.02];cam(c,...CM);H.back(c,t,{door:1,behind:'shed'});ppl(c,CM,x=>put(x,jay,X.p('jay',t,{pose:'rest',look:'awake',arm:{F:{u:-13,f:-12},N:{u:3,f:-6}},eyes:[[0,[.55,.95]],[11.86,[-.95,.05]],[12.16,[.6,.9]]],head:4-5*sm(t,11.84,12.0)+5*sm(t,12.16,12.3),hy:3*sm(t,11.6,11.7)*(1-sm(t,11.72,11.84)),face:{worry:.9,smile:-.5,brow:.2}}),{x:940,y:940,m:px(940),dir:-1}));
 c.setTransform(1,0,0,1,0,0);S3.poly(c,[[-10,800],[1930,770],[1930,1090],[-10,1090]],'#d6935a','#1a1512',8);S3.poly(c,[[-10,1010],[1930,985],[1930,1090],[-10,1090]],'#b87440','#1a1512',7);c.strokeStyle='rgba(120,66,30,.5)';c.lineWidth=4;c.beginPath();c.moveTo(0,872);c.lineTo(1920,846);c.moveTo(0,944);c.lineTo(1920,920);c.stroke();
 S3.shade(c,800,930,560,22,.34,'90,40,16');knife(c,780,898,1180,-3,.9);const g=sm(t,11.45,11.75)*(1-sm(t,11.75,12.1));if(g>0){const x=mix(300,690,sm(t,11.45,12.0));S3.glow(c,x,906,70,.9*g,'255,255,255');}S3.motes(c,t,{n:8,x0:100,x1:1800,y0:100,y1:760,a:.3,col:'255,240,200'});}
// ------------------------------------------------ 5. who said he could? my dad. he does the garden
const PT=T(0,[[14.35,.45,1],[16.0,.35,0]]);
function dad(c,t){two(c,t,[958,574,1.28],{to:'point',u:PT(t),eyes:[[0,'jay'],[14.3,[.95,-.05]],[15.3,'jay']],head:-2,arm:{F:{u:-9*PT(t),f:-3*PT(t)+2*sin(t*5)*PT(t)*talk('james',t)}},face:{smile:.5,brow:.15}},{eyes:[[0,'james'],[14.62,[-.95,.0]],[15.7,'james']],head:2-5*sm(t,14.56,14.82)+5*sm(t,15.62,15.9),chest:-4.5*sm(t,14.5,14.85)*(1-sm(t,15.65,16.05)),face:{worry:.55,brow:.05,smile:-.35}});}
function asked(c,t){two(c,t,[640,560,2.3],{eyes:[[0,'jay'],[17.9,[.6,.1]],[18.45,'jay']],head:-2+5*sm(t,18.35,18.6),face:{smile:.05,worry:.25*sm(t,18.2,18.6),brow:.4*sm(t,18.2,18.6)}},{eyes:[[0,'james']],head:4,chest:2,face:{worry:.9,brow:.1,smile:-.2}});}
// ------------------------------------------------ 7. the form (until the folding drawings are in)
const {jayFold,unfold}=require('./people/jayfold'),jf=jayFold();
const UF=T(0,[[19.95,.22,1],[20.38,.22,2],[20.80,.26,3],[21.24,.30,4]]);
function form(c,t){const k=UF(t),j=Math.min(1,...[19.95,20.38,20.8,21.24].map(a=>Math.abs(t-a-.11)*6));room(c,t,[690,522,2.75],{door:1,behind:'shed',floor:x=>{sh(x,ST.x,ST.y+2,78,12);}},x=>{jm(x,t,{eyes:[[0,[.9,-.2]]],head:-2+1.5*sm(t,20.3,20.6),face:{smile:0,brow:.15+.2*sm(t,20.8,21.1)}});
  put(x,jf,X.p('jay',t,{pose:'fold',look:'front',paper:unfold(k),lift:-5*(1-j),head:1.5*(1-j)+2*sm(t,21.2,21.5),eyes:[[0,[-.1,.55]],[21.3,[-.1,.8]]],face:{worry:.35,brow:-.05,smile:-.25}}),{x:772,y:932,m:px(932)});});}
// ------------------------------------------------ 8, 9. knee to knee
const LK=(...L)=>t=>{let v=L[0][1],p=v,t0=-9;for(const [a,b]of L){if(t<a)break;p=v;v=b;t0=a;}return[p,v,sm(t,t0,t0+.24)];};
const UPD=LK([0,0],[21.95,1],[24.62,1],[26.95,1],[27.7,0],[28.72,1],[31.95,0],[32.55,1]);      // 1 = he looks at James, 0 = at the form
const WR=t=>{const on=Math.max(sm(t,27.86,27.98)*(1-sm(t,28.62,28.74)),sm(t,32.05,32.1)*(1-sm(t,32.28,32.36)));return{on,x:on*(7*sin(t*23)+14*(cl((t-27.9)/.75)-.5)),y:on*(-6+5*cos(t*31))};};
function sit(t,x={}){const [a,b,u]=UPD(t),n=['down','up'],w=WR(t);return potP(t,{look:n[a],lookTo:n[b],lu:a===b?0:u,arm:{F:{x:w.x,y:w.y-16*(b&&!w.on?sm(t,0,1):0)*.5}},eyes:[[0,b?[-.75,.0]:[-.35,.55]]],...x});}
const knee=(c,t,CM,ja,jy,o={})=>room(c,t,CM,{door:1,behind:'shed',floor:x=>{sh(x,812,953,118,16);}},x=>{jm(x,t,ja);put(x,jp,sit(t,jy),{...POT,m:px(POT.y)});},o.after);
const SEE=[[0,[.9,.02]]];
function allergies(c,t){const tk=sm(t,26.1,26.4)*(1-sm(t,26.85,27.0));knee(c,t,[646,668,2.02],{eyes:[[0,[.9,.02]],[22.9,[.5,-.5]],[23.6,[.9,.02]],[26.05,[.35,-.85]],[26.85,[.9,.02]]],head:3*sm(t,23.5,23.8)*(1-sm(t,24.6,24.9))-3*tk,face:{smile:.1,brow:.3*sm(t,23.5,23.8)*(1-sm(t,24.8,25))+.35*tk}},
  {face:{worry:.6+.3*X.on('jay',t),brow:.12,smile:0}});}
function writes(c,t){const [,b]=UPD(t);knee(c,t,[668,640,2.46],{eyes:[[0,[.75,.75]],[28.8,[.9,.02]],[31.4,[.7,.5]],[32.6,[.9,.02]]],head:5*sm(t,27.6,27.9)*(1-sm(t,28.7,29))+(t>31.55&&t<32.3?4*sin((t-31.6)*17)*(1-sm(t,31.95,32.3)):0),face:{smile:.1,brow:.2*sm(t,29.2,29.6)}},
  {head:t<28.6?2*sin(t*9)*WR(t).on:0,face:{worry:b?.95:.3,brow:b?.16:0,smile:-.15}});}
// what he writes. the sheet on his knee, his own hand with the pencil
const LT={T:[[[0,0],[1,0]],[[.5,0],[.5,1]]],U:[[[0,0],[.02,.7],[.25,1],[.6,1],[.85,.72],[.88,0]]],R:[[[0,1],[0,0],[.6,.02],[.8,.25],[.6,.48],[0,.52]],[[.3,.52],[.85,1]]],N:[[[0,1],[0,0],[.85,1],[.85,0]]],I:[[[.2,0],[.2,1]]],P:[[[0,1],[0,0],[.6,.02],[.82,.27],[.6,.54],[0,.56]]],S:[[[.8,.1],[.5,0],[.12,.1],[.08,.34],[.45,.5],[.8,.66],[.74,.92],[.4,1],[0,.9]]]};
const WORD=[['T',0],['U',1.28],['R',2.5],['N',3.66],['I',4.86],['P',5.5],['S',6.68]],INK2='#3a3a40';
function strokes(){const o=[];WORD.forEach(([l,x],i)=>LT[l].forEach(q=>o.push(q.map(([a,b])=>[452+(x+a)*146+7*b,486+b*206+(i%2?9:-7)+a*5-x*8]))));return o;}
const ST_=strokes(),LEN=q=>q.slice(1).reduce((m,p,i)=>m+Math.hypot(p[0]-q[i][0],p[1]-q[i][1]),0),PIC=ST_.length-1;
function note(c,t){c.setTransform(1,0,0,1,0,0);c.fillStyle='#5f3b2c';c.fillRect(0,0,1920,1080);S3.poly(c,[[0,760],[1920,700],[1920,1080],[0,1080]],'#4d3026');
 c.translate(128,0);
 S3.poly(c,[[186,70],[1712,24],[1768,1100],[140,1100]],'rgba(40,16,12,.35)');const P=[[200,40],[620,20],[1100,30],[1700,2],[1730,540],[1748,1100],[150,1100],[176,560]];S3.poly(c,P,'#f3ebdc','#1a1512',9);S3.poly(c,[[1100,32],[1694,8],[1722,416],[1106,430]],'#e6dac6');S3.poly(c,[[184,430],[660,428],[664,800],[166,806]],'#e9decb');
 c.lineCap=c.lineJoin='round';const L=(Q,w,col)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();Q.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.stroke();};
 for(const y of[170,300,430,560,700,830,960])L([[202-(y/24),y+6],[900,y-2],[1704+y/24,y-14]],3,'#a9c4dc');for(const x of[660,1104])L([[x,26],[x+4,540],[x-3,1090]],4,'#c9b99f');for(const y of[428,802])L([[184-(y-400)/18,y+2],[900,y-5],[1722+(y-400)/30,y-10]],4,'#c9b99f');
 c.save();c.translate(330,330);c.rotate(-.018);c.fillStyle='#4a4a52';c.font='bold 74px "DejaVu Sans"';c.fillText('Any allergies?',0,0);c.restore();L([[410,724],[1500,694]],4,'#8b8378');
 // only the last letter is still to come, then his hand goes and we can read it
 const u=cl((t-27.64)/.36),D=ST_.slice(PIC),tot=D.reduce((m,q)=>m+LEN(q),0),go=u*tot;let left=go,tip=D[0][0],up=0;ST_.slice(0,PIC).forEach(q=>L(q,20,INK2));
 for(let i=0;i<D.length;i++){const q=D[i],l=LEN(q);if(left<=0)break;const o=[q[0]];let r=Math.min(left,l);for(let k=1;k<q.length&&r>0;k++){const d=Math.hypot(q[k][0]-q[k-1][0],q[k][1]-q[k-1][1]),f=Math.min(1,r/d);o.push([mix(q[k-1][0],q[k][0],f),mix(q[k-1][1],q[k][1],f)]);r-=d;}L(o,20,INK2);tip=o[o.length-1];left-=l;}
 const off=sm(t,28.04,28.40),x=tip[0]+430*off*off+20*sm(t,28.02,28.1),y=tip[1]-46*sm(t,28.02,28.14)+120*off,k=2.3;if(off>=1)return;jp.set(c,p=>p,k);const W=(a,b)=>[x+(a-262)*k,y+(b-718)*k];jp.p={};jp.part('armF',W);jp.pencil(W);}
// ------------------------------------------------ 10. nobody has ever asked him that. and then he asks
const KN=T(0,[[34.1,.5,1]]),HD=t=>sm(t,34.18,34.62)*(1-sm(t,35.28,35.62)),GAP=T(0,[[36.72,.16,.34],[37.18,.2,0]]);
function think(c,t){const q=t>35.28;knee(c,t,[612,588,2.86],{pose:'lap',to:'knee',u:KN(t),look:'up',lookTo:'down',lu:HD(t),still:true,eyes:[[0,[.9,.02]],[34.12,[.3,.6]],[35.0,[.1,.75]],[35.15,[-.25,.6]],[35.42,[.9,-.02]]],face:{smile:-.17,worry:.25+.5*sm(t,35.3,35.7),lid:.1*(1-sm(t,35.2,35.5)),brow:.35*sm(t,35.3,35.7)}},
  {face:{worry:.9+.2*sm(t,35.5,35.9),brow:.15-.1*sm(t,37.3,37.6),smile:-.2,open:GAP(t)},eyes:[[0,[-.75,0]],[37.45,[-.5,.85]]],head:2*sm(t,37.4,37.8)});}
const SH=[wide,door,arm,knives,dad,asked,form,allergies,note,writes,think];
function frame(c,t){SH[shot(t)](c,t);}
module.exports={frame,END,wav:V.wav,CUT};if(require.main===module)S.run(module.exports);
