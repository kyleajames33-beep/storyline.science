// Episode 4, scene 15: Home. The yard in the evening. Somebody has put a bandaid on Craig as well. Mate holds out a branch. Then her notebook, and two cards
const E=require('./ep3'),{cam,cl,mix,sm,sin,cos,K:T,put}=E,S=require('./stage'),S3=require('./set3'),{lit}=require('./light'),{card}=require('./gkit'),F4=require('./form4');
const Y=require('./places/yard4').yard(),{jayBandaid}=require('./people/jaybandaid'),{craigBandaid,doze}=require('./people/craigbandaid'),{mateStand}=require('./people/matestand'),{wr}=require('./wr'),{mateBranch}=require('./people/matebranch'),{moalaTea,moalaHold}=require('./people/moalatea'),{moalaDesk}=require('./people/moaladesk');
const jb=jayBandaid(),cb=craigBandaid(),ms=mateStand(),mb=mateBranch(),mt=moalaTea(),mh=moalaHold(),md=moalaDesk();
require('@napi-rs/canvas').GlobalFonts.registerFromPath(__dirname+'/art/patrick-hand-latin-400-normal.ttf','MATEHAND');
const END=45.22,X=E.cast('J15',{jay:jb,mate:ms,moala:mt},{lipk:1.45,gz:{jay:{mate:[1,-.35],moala:[1,-.2],rest:[.9,.5]},mate:{jay:[-.8,.55],moala:[.95,.0],rest:[.6,.6]},moala:{mate:[1,-.1],jay:[1,.15],rest:[.5,.8]}}}),V=X.V;
//          1 the yard 2 eleven seconds 3 may I have one 4 not one 5 and if you could not 6 the rest of us 7 she goes back to him 8 the notebook 9 one of Craig's eyes 10 card 1 11 card 2
const CUT=[0,1.62,6.98,12.45,16.60,21.85,24.52,26.60,29.70,31.22,38.22],shot=t=>{let i=0;while(i+1<CUT.length&&t>=CUT[i+1]-1e-6)i++;return i;};
const m=y=>Y.size(y)/1.75,sh=(c,x,y,rx,ry=rx*.16,a=.34)=>S3.shade(c,x,y,rx,ry,a,'74,14,26'),sw=(t,i)=>2.8*sin(t*(.55+.05*i)+i*1.9);
// who sits and stands where: Craig, Jayden and, on the lower step, Mate. Doctor Moala behind the table, Mate at its left end
const CR={x:215,y:822,m:m(972)},JB={x:590,y:972,m:m(972)},M1={x:876,y:962,m:m(962)},MO={x:1427,y:866,m:m(866)},M2={x:MO.x-.88*MO.m,y:884,m:MO.m};
const craig=(x,t,f={})=>put(x,cb,{...doze(t),face:{lid:1},...f},CR),jay=(x,t,o={})=>put(x,jb,X.p('jay',t,o),JB);
const stepSh=c=>{sh(c,CR.x+5,CR.y+3,198,11,.30);sh(c,JB.x+4,838,92,9,.30);sh(c,JB.x-62,JB.y-3,36,6.5);sh(c,JB.x+72,JB.y-5,38,6.5);};
const mateSh=(c,q,k=1)=>{sh(c,q.x-34*k,q.y-2,38*k,6);sh(c,q.x+44*k,q.y-7,38*k,6);};
// all of somebody's arms and what they hold, once more, over the table
const over=(M,c,p,T_,s)=>{M.set(c,T_,s);const {e,sw:w}=M.poseAt(p),A=M.arms(M.cur);for(const a of[...(A.back||[]),...(A.mid||[]),...(A.front||[])])M.armDraw(a,M.cur,p,M.body,e,w);};
// Doctor Moala at the table: who = drawing, mate = draws Mate (between her hands, or beside the table), on = things on the table
function yard(c,t,CM,o){cam(c,...CM);Y.back(c,t,{chair:false});stepSh(c);sh(c,MO.x+10,MO.y-4,120,10,.30);if(o.msh)mateSh(c,o.msh,o.msk||1);const p=o.mp,M=o.who,a=E.at(M,MO);
 lit(c,Y.light,x=>{cam(x,...CM);craig(x,t,o.craig);if(o.jay)jay(x,t,o.jay);if(o.mateB)o.mateB(x);M.draw(x,p,a.T,a.s);});cam(c,...CM);Y.table(c);
 lit(c,Y.light,x=>{cam(x,...CM);if(o.on)o.on(x);if(M===mt)over(mt,x,p,a.T,a.s);else M.over(x,p,a.T,a.s);if(o.mate)o.mate(x);if(o.again)M.over(x,p,a.T,a.s,o.again);});cam(c,...CM);S3.motes(c,t,{n:9,x0:200,x1:1800,y0:420,y1:1000,a:.5,col:'255,226,170'});}
// her cup standing on the table at cx, cy (in her hands the handle is hidden, so it gets one here, and the tea in it)
const cupOn=(x,cx,cy)=>{const s=MO.m/mt.mu,a=E.at(mt,MO),dx=(cx-MO.x)/s-(458-mt.g.mid),dy=(cy-MO.y)/s+(mt.g.sole-726),W=(a,b)=>[a+dx,b+dy],H=F4.curve([[408,612],[364,612],[352,650],[374,684],[412,688]],8);mt.set(x,a.T,a.s);mt.line(H,W,27);mt.line(H,W,13,'#efe8dd');mt.part('cup',W);const e=[];for(let i=0;i<24;i++){const q=i/24*2*Math.PI;e.push([459+42*cos(q),602.5+5.5*sin(q)]);}mt.poly(e,W,'#8a4f28');};
// ------------------------------------------------ 1. the yard
const SIP=T(0,[[.10,.5,1,.9],[.95,.5,0]]);
const tea=(t,o={})=>({pose:'tea',...o});
function s1(c,t){const s=SIP(t);yard(c,t,[960,540,1],{who:mt,mp:X.p('moala',t,tea(t,{hold:{x:-12*s,y:-70*s,a:3*s},head:6*s+1*sm(t,2.1,2.4),eyes:[[0,[.5,.9]],[2.1,'jay']],face:{lid:.45*s,smile:.25}})),msh:M1,
 jay:{eyes:[[0,[.55,1]],[1.55,'mate']],head:3-12*sm(t,1.5,1.85),face:{smile:.15+.25*sm(t,1.6,2),brow:.25*sm(t,1.7,1.95)},chest:-1*sm(t,1.6,2)},
 mateB:x=>put(x,ms,X.p('mate',t,{pose:'point',lines:6,eyes:[[0,[.6,.95]],[2.1,'jay']],head:-2*sm(t,2.1,2.4),lv:{t}}),M1)});}
// ------------------------------------------------ 2. eleven seconds
function s2(c,t){yard(c,t,[646,612,1.76],{who:mt,mp:X.p('moala',t,tea(t,{eyes:[[0,'jay'],[6.2,[.5,.9]]],face:{smile:.3}})),msh:M1,
 jay:{eyes:[[0,[.55,1]],[1.74,'mate'],[5.05,[.9,.6]],[5.6,'mate'],[6.35,[.5,1]]],head:3-12*sm(t,1.74,2.06)+6*sm(t,5.0,5.25)*(1-sm(t,5.55,5.85))+11*sm(t,6.3,6.6),chest:-1.2*sm(t,1.74,2.1)+1.6*sm(t,5.0,5.4),hy:3*sm(t,5.0,5.2),face:{smile:.15+.25*sm(t,1.75,2.1)-.75*sm(t,4.95,5.25),brow:.3*sm(t,1.8,2.1)*(1-sm(t,5,5.2))+.2,worry:.5*sm(t,4.95,5.25)}},
 mateB:x=>put(x,ms,X.p('mate',t,{pose:'point',lines:6,eyes:[[0,[.6,.95]],[2.05,'jay'],[3.95,[.6,.95]],[5.45,'jay'],[6.1,[.6,.95]],[6.6,'jay']],head:1-3*sm(t,2.05,2.35)+4*sm(t,3.95,4.2)*(1-sm(t,5.4,5.7))+1.5*Math.sin(Math.PI*cl((t-5.95)/.45)),lv:{t,up:.25*sm(t,3.3,3.55)*(1-sm(t,4.1,4.4))+.25*sm(t,5.4,5.7)}}),M1)});}
// ------------------------------------------------ 3. she holds out a branch. Doctor Moala takes it in both hands, turns it over. it's bark
// Doctor Moala turns the branch over: hand and forearm go round along their own line, as a wrist does
let TWIST=0;const part0=mb.part.bind(mb);mb.part=(n,W)=>part0(n,n==='armF'&&TWIST>0?(x,y)=>{const w=sm(x,660,800),q=cos(Math.PI*TWIST),k=mix(1,(q<0?-1:1)*Math.max(.45,Math.abs(q)),w),a=mix(638,643,w);return W(x,a+(y-a)*k);}:W);
const ARM=T(0,[[7.02,.62,1,.92]]),TK=T(0,[[7.45,.5,1]]),LOOK=T(0,[[9.32,.45,1,.9],[10.55,.7,0]]),TIP=T(0,[[9.55,.4,1],[10.0,.45,-.7],[10.5,.5,0]]);
function s3(c,t){TWIST=sm(t,9.50,10.02);const u=ARM(t),k=TK(t),l=LOOK(t),a=TIP(t),hold={x:22*(1-k)-6*l,y:28*(1-k)-24*l,a:4*a},z=mb.mu/mh.mu;
 yard(c,t,[1284,574,2.20],{who:mh,msh:M2,msk:.84,jay:{eyes:[[0,'moala']],head:-8},on:x=>cupOn(x,1546,624),
  mp:X.p('moala',t,{pose:'hold',hold,eyes:[[0,'mate'],[7.6,[.75,.7]],[8.45,'mate'],[9.3,[.7,.85]],[10.35,'mate'],[11.5,[.75,.7]],[12.0,'mate']],head:-2+5*l-2*sm(t,10.3,10.6),chest:1.2*l,face:{smile:.25+.2*sm(t,10.4,10.8),brow:.3*sm(t,7.2,7.5)*(1-sm(t,8.2,8.5))+.35*sm(t,9.35,9.6)*(1-sm(t,10.1,10.4)),worry:.35*sm(t,10.3,10.7)}}),
  mate:x=>put(x,mb,X.p('mate',t,{pose:'hang',to:'out',u:u*.999,eyes:[[0,'moala'],[7.15,[.85,.75]],[8.05,'moala'],[9.45,[.85,.8]],[10.5,'moala']],head:-1+2*sm(t,7.1,7.4)*(1-sm(t,7.9,8.2))+2*l,chest:1.4*u,lv:{t,up:.2*sm(t,8.1,8.5)*(1-sm(t,11.2,11.8)),droop:.35*sm(t,11.3,12.0)},arm:{F:{x:hold.x*z*sm(k,.2,1)*1,y:80*sm(u,.35,1)+hold.y*z*sm(k,.3,1)-20*Math.sin(Math.PI*cl((t-7.2)/.7)),h:4*a}}}),M2),again:['N']});}
// ------------------------------------------------ 4. what happens to somebody who has not had any
const SP4=T(1,[[13.0,.6,0]]);
const mateH=(x,t,o)=>(TWIST=0,put(x,mb,X.p('mate',t,{pose:'hang',foot:{},x:sw(t,2),...o,lv:{t,...(o.lv||{})}}),M2));
function s4(c,t){const s=SP4(t);yard(c,t,[1306,566,1.60],{who:mt,msh:M2,msk:.84,jay:{eyes:[[0,'moala']],head:-8},
 mp:X.p('moala',t,tea(t,{hold:{x:-12*s-4*sm(t,14.9,15.4),y:-70*s+14*sm(t,14.9,15.5),a:3*s},eyes:[[0,[.5,.9]],[13.15,'mate'],[15.9,[.75,.35]],[16.2,'mate']],head:6*s-2*sm(t,13.2,13.6)+1.5*sm(t,15.6,16),face:{lid:.45*s,smile:.3-.35*sm(t,14.6,15.2),worry:.35*sm(t,14.7,15.3),brow:.25*sm(t,13.3,13.6)*(1-sm(t,14.6,15))}})),
 mate:x=>mateH(x,t,{eyes:[[0,'moala'],[14.95,[.7,.75]],[15.55,'moala']],head:-1+3*sm(t,14.9,15.15)*(1-sm(t,15.5,15.75)),lv:{droop:.35+.35*sm(t,14.7,15.5)}})});}
// ------------------------------------------------ 5. and if you could not? she puts her tea down
const DN=T(0,[[20.98,.52,1,.95]]);
function s5(c,t){const d=DN(t),b=sm(t,20.3,20.85);yard(c,t,[1282,560,2.46],{who:mt,msh:M2,msk:.84,jay:{eyes:[[0,'moala']],head:-8},
 mp:X.p('moala',t,tea(t,{still:.5*b,hold:{x:-4-36*d,y:14+28*d-6*Math.sin(Math.PI*cl((t-16.9)/1.2)),a:0},eyes:[[0,'mate'],[17.9,[.8,.3]],[18.25,'mate'],[20.95,[.55,1]],[21.5,'mate']],head:-1+2.2*Math.sin(Math.PI*cl((t-17.1)/.8))+4*sm(t,20.9,21.15)*(1-sm(t,21.45,21.75)),chest:1.3*d,face:{smile:.2*sm(t,16.9,17.3)*(1-sm(t,19.8,20.3))-.12*b,worry:.15+.45*b,brow:.2*sm(t,16.9,17.2)*(1-sm(t,18.6,19))}})),
 mate:x=>mateH(x,t,{still:.5*b,eyes:[[0,'moala'],[18.75,[.5,.9]],[19.2,'moala'],[21.0,[.85,.6]],[21.5,'moala']],head:2.5*sm(t,18.7,18.95)*(1-sm(t,19.15,19.4)),lv:{droop:.6+.25*sm(t,18.7,19.3)}})});}
// ------------------------------------------------ 6. then the rest of us make sure we've had ours
function s6(c,t){yard(c,t,[1012,612,1.33],{who:md,msh:M2,msk:.84,on:x=>cupOn(x,1322,628),craig:{},
 jay:{eyes:[[0,'moala'],[23.5,[.55,1]],[24.2,'moala']],head:-8+9*sm(t,23.45,23.75)*(1-sm(t,24.15,24.4)),face:{smile:.1,worry:.2}},
 mp:X.p('moala',t,{pose:'desk',eyes:[[0,'mate'],[22.75,[1,.35]],[23.75,'mate']],head:-1+2.2*sm(t,22.7,23.0)*(1-sm(t,23.7,24.0)),chest:1,face:{smile:.2,worry:.25,brow:.12}}),
 mate:x=>mateH(x,t,{eyes:[[0,'moala'],[23.15,[-.9,.35]]],head:-2.5*sm(t,23.2,23.6),lv:{droop:.7-.3*sm(t,23.3,24.2)}})});}
// ------------------------------------------------ 7. she goes back to the step and stands next to him
function s7(c,t){yard(c,t,[742,598,1.98],{who:md,msh:M1,on:x=>cupOn(x,1322,628),mp:X.p('moala',t,{pose:'desk',eyes:[[0,'jay']],face:{smile:.15}}),
 jay:{eyes:[[0,'mate'],[25.35,[.5,1]],[26.1,'mate']],head:-9+10*sm(t,25.3,25.65)*(1-sm(t,26.05,26.4)),face:{smile:.2,brow:.15*(1-sm(t,25.2,25.5))}},
 mateB:x=>put(x,ms,X.p('mate',t,{pose:'point',lines:6,eyes:[[0,'jay'],[24.95,[-.72,.78]],[25.75,[.6,.95]]],head:-1+2.5*sm(t,25.7,26.0),chest:-1.2*sm(t,24.9,25.3)*(1-sm(t,25.7,26.1)),lv:{t,droop:.45-.3*sm(t,25.0,25.7)}}),M1)});}
// ------------------------------------------------ 8. the notebook. she adds a question mark. the box is still empty
const PENCIL='#3a3a40',Q=[F4.curve([[0,.20],[.16,.02],[.50,-.02],[.74,.16],[.66,.42],[.40,.56],[.36,.76]],9),F4.curve([[.35,.965],[.385,.985],[.36,1.0],[.345,.975]],3)];
const QX=1172,QY=472,QS=104,qm=Q.map(q=>q.map(([a,b])=>[QX+a*QS*.92,QY-QS+b*QS]));
const PCOM=T(0,[[26.90,.62,1,.95],[28.55,.5,0]]);
function s8(c,t){c.setTransform(1,0,0,1,0,0);c.fillStyle='#c98050';c.fillRect(0,0,1920,1080);c.strokeStyle='#3a1a14';c.lineWidth=7;c.beginPath();c.moveTo(0,930);c.lineTo(1920,880);c.stroke();S3.poly(c,[[0,934],[1920,884],[1920,1080],[0,1080]],'#6b4440');
 c.save();c.translate(960,560);c.rotate(-.022);c.lineJoin=c.lineCap='round';const P=(f,w,fn,st='#1a1512')=>{c.beginPath();fn();if(f){c.fillStyle=f;c.fill();}if(w){c.strokeStyle=st;c.lineWidth=w;c.stroke();}};
 P('rgba(60,14,20,.34)',0,()=>c.roundRect(-806,-470,1660,1200,20));P('#4f8a4a',9,()=>c.roundRect(-840,-500,1680,1200,20));P('#f7f1e0',7,()=>c.roundRect(-742,-462,1548,1160,10));for(let i=0;i<12;i++)P(null,3,()=>{c.moveTo(-650,-330+i*84);c.lineTo(770,-330+i*84);},'#cfdcc6');P(null,3,()=>{c.moveTo(-650,-462);c.lineTo(-650,690);},'#e5a79c');
 for(let i=0;i<12;i++){const y=-420+i*94;P('#3a2f2a',0,()=>c.arc(-706,y,11,0,7));P(null,13,()=>{c.moveTo(-706,y);c.quadraticCurveTo(-770,y-34,-846,y+4);});P(null,6,()=>{c.moveTo(-706,y);c.quadraticCurveTo(-770,y-34,-846,y+4);},'#b9bfc4');}
 const w=(s,x,y,z,col='#33475e',b=.03)=>{c.font=z+'px MATEHAND';c.textBaseline='alphabetic';c.fillStyle=c.strokeStyle=col;c.lineWidth=z*b;c.fillText(s,x,y);c.strokeText(s,x,y);};
 w('WHAT IF YOU ARE NOT PEOPLE?',-600,-254,114);w('THEN YOU\u2019RE FINE',-600,-86,114);w('RECOMMENDATION:',-600,118,92);
 P('#fffdf4',8,()=>{c.moveTo(-600,160);c.lineTo(700,152);c.lineTo(706,440);c.lineTo(-596,446);c.closePath();},'#33475e');c.restore();
 // and now the question mark, in pencil
 const u=cl((t-27.62)/.62),r=F4.partial(qm,u);if(u>0)r.out.forEach(q=>{if(q.length>1)F4.L(c,q,15,PENCIL);});
 const k=PCOM(t),tip=u>0?[r.tip[0],r.tip[1]-22*r.up]:qm[0][0],tx=mix(tip[0]+420,tip[0],k)+(u>0&&u<1?0:3*sin(t*2.3)),ty=mix(tip[1]+900,tip[1],k)+(u>0&&u<1?0:3*sin(t*1.7)),z=1.22;
 lit(c,Y.light,x=>{x.setTransform(1,0,0,1,0,0);ms.set(x,([a,b])=>[tx-(a-828)*z,ty+(b-888)*z],z);const W=(a,b)=>[a,b];ms.part('pen',W);const d=[-.885,.465],n=[-d[1],d[0]],P0=[612,884],tube=(w0,w1,col)=>ms.poly([[P0[0]+n[0]*w0,P0[1]+n[1]*w0],[P0[0]+d[0]*1700+n[0]*(w0-6),P0[1]+d[1]*1700+n[1]*(w0-6)],[P0[0]+d[0]*1700+n[0]*(w1+6),P0[1]+d[1]*1700+n[1]*(w1+6)],[P0[0]+n[0]*w1,P0[1]+n[1]*w1]],W,col);
  tube(-27,25,'#1a1512');tube(-19,17,'#f0954f');tube(6,17,'#bd6130');ms.within([[596,660],[900,660],[900,1100],[596,1100]],W,()=>ms.part('pointN',W));});c.setTransform(1,0,0,1,0,0);}
// ------------------------------------------------ 9. one of Craig's eyes is open
const EYE=T(1,[[30.02,.30,0,.95],[30.96,.13,1]]);
function s9(c,t){yard(c,t,[330,738,3.05],{who:md,mp:X.p('moala',t,{pose:'desk'}),msh:M1,craig:{...doze(t),face:{lid:EYE(t),gaze:[mix(.1,.8,sm(t,30.34,30.46)),mix(.05,-.12,sm(t,30.34,30.46))],brow:.7*sm(t,30.0,30.25)*(1-sm(t,30.9,31.05))}},jay:{eyes:[[0,'mate']],head:-8},mateB:x=>put(x,ms,X.p('mate',t,{pose:'point',lines:6,eyes:[[0,[.6,.95]]],lv:{t}}),M1)});}
// ------------------------------------------------ 10, 11. two cards
const C1=31.22,C2=38.22,L1=[['Vaccination wiped out smallpox.',232,1,0],['It was declared gone in 1980.',334,1,0],['A farmer called Benjamin Jesty tried cowpox',520,0,.25],['22 years before Jenner, on his wife and two',622,0,.25],['of his sons, with a stocking needle.',724,0,.25]],L2=[['Jenner wrote, \u201cI selected a healthy boy,',232,0,0],['about eight years old.\u201d',334,0,0],['He never said whether he asked him.',470,0,.2],['All the asking is ours,',656,1,.4],['and so is James saying no.',758,1,.4]];
const cards=(c,t)=>{const a=t<C2?C1:C2,b=t<C2?C2:END+.2;card(c,t,b,(t<C2?L1:L2).map(([s,y,bold,d])=>[a-.12+d,y+46,78,s,bold,b+.28]));};
const SH=[s1,s2,s3,s4,s5,s6,s7,s8,s9,cards,cards];
function frame(c,t){SH[shot(t)](c,t);}
module.exports={frame,END,wav:V.wav,CUT};if(require.main===module)S.run(module.exports);
