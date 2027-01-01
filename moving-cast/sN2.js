// Episode 4, scene 2: The needle line. The school hall, one hour earlier. Year Sevens, Tilly, and Jayden, being very relaxed
const E=require('./ep3'),{cam,cl,mix,sm,sin,cos,K:T,put}=E,S=require('./stage'),S3=require('./set3'),{lit}=require('./light'),{words}=require('./ep3s11');
const P4=require('./places/hall4'),H=P4.hall('day'),TB=P4.table('day'),{tilly}=require('./people/tilly'),{kid,stride,calm,wince,addArm}=require('./people/kids'),{jayRest}=require('./people/jayrest'),{moalaDesk}=require('./people/moaladesk');
const ty=tilly(),jay=jayRest(),mo=moalaDesk(),K=[0,1,2,3,4,5,6].map(i=>i?kid(i):null);
const END=29.76,who={tilly:ty,jay:jay,moala:mo};for(let i=1;i<=6;i++)who['k'+i]=K[i];
const X=E.cast('J2',who,{lipk:1.45,gz:{tilly:{jay:[.9,-.45],moala:[1,-.05],rest:[.9,-.1]},jay:{tilly:[-.95,.35],moala:[.9,.05],rest:[.7,-.15]},moala:{jay:[1,-.1],rest:[.7,.5]}}}),V=X.V;
const px=y=>H.size(y)/1.75;
//          1 the line 2 the two of them 3 two yelps 4 my brother 5 mum 6 is that your mum 7 the hand 8 next 9 the gap
const CUT=[0,4.68,10.24,15.5,18.69,20.6,22.62,27.0,28.25],shot=t=>{let i=0;while(i+1<CUT.length&&t>=CUT[i+1]-1e-6)i++;return i;};
const sh=(c,x,y,rx,ry=rx*.16,a=.32)=>S3.shade(c,x,y,rx,ry,a,'110,44,14');
const feet=(c,x,y,d=1)=>{sh(c,x-14*d,y-1,30,5.5);sh(c,x+34*d,y-9,34,5.5);};
// ------------------------------------------------ the line: where everybody stands, and the two steps
const Y=[10.16,14.42],LY=918,M=px(LY),BX={1:912,2:1132,3:1352,4:1572,5:1792};
// how far somebody has come at t: whole steps behind him, and the step he is taking
function going(t,base,mu,steps){let x=base,st={};for(const [a,d,len=.66]of steps){const u=cl((t-a)/len);if(u>=1)x+=d*M/mu;else if(u>0){st=stride(u,d);break;}}return[x,st];}
const WN=t=>Y.reduce((m,y)=>Math.max(m,sm(t,y+.02,y+.12)*(1-sm(t,y+.42,y+.75))),0);
const sway=(i,t)=>2.6*sin(t*.62+i*2.3)+1.6*sin(t*1.07+i);
function kidAt(x,t,i,o={}){const P=K[i],[X0,st]=going(t,BX[i],P.mu,Y.map((y,n)=>[y+.34+.05*(5-i)+.03*n,150])),w=WN(t-.02*i),p=X.p('k'+i,t,{pose:'stand',eyes:o.eyes||[[0,[.8,-.05]],[3+i*.9,[.3,-.3]],[4.1+i*.9,[.85,-.05]],[8+i*.3,[.5,.5]],[9.2,[.9,-.05]],[17.2,[.95,-.1]]],face:{}});
 const f=wince(i,w),cf=calm(i);p.face={...p.face,smile:w>0?f.smile:(cf.smile||0),brow:(p.face.brow||0)+(w>0?f.brow:0),worry:w>0?f.worry:(i===4||i===3?.5:0),lid:Math.max(p.face.lid||0,w>0?f.lid:0),awake:f.awake};
 p.head=(p.head||0)+3*w;p.chest=(p.chest||0)-1.4*w;const q={...p,x:(st.x||0)+(st.foot?0:sway(i,t)),y:st.y||0,foot:st.foot||{},chest:(p.chest||0)+(st.chest||0),arm:addArm(p.arm,st.arm),sway:4*sin(t*.8+i)+(st.plait||0)};
 put(x,P,q,{x:X0,y:LY-3*(i%2),m:M,dir:1});return X0;}
const TX=432,JX=682;
const tillyX=t=>going(t,TX,ty.mu,Y.map(y=>[y+.62,150])),jayX=t=>going(t,JX,1175,[[Y[0]+.5,74,.6]]);
function tillyAt(x,t,o={}){const [X0,st]=tillyX(t),w=WN(t-.05),p=X.p('tilly',t,{pose:'stand',...o});p.face={...p.face,smile:(p.face.smile||0)*(1-w),brow:(p.face.brow||0)-.2*w,worry:(p.face.worry||0)+.5*w};
 put(x,ty,{...p,x:(st.x||0)+(st.foot?0:sway(7,t)),y:st.y||0,foot:st.foot||{},chest:(p.chest||0)+(st.chest||0),arm:addArm(p.arm,st.arm),plait:2*sin(t*.9)+(st.plait||0)},{x:X0,y:LY,m:M,dir:1});return X0;}
// Jayden, very relaxed: a hand in his pocket
const PKT={pocket:1,arm:{N:{u:10,f:-48,h:14}}};
function jayAt(x,t,o={},dir=1){const [X0,st]=jayX(t),w=WN(t-.03),{arm={},...r}=o,p=X.p('jay',t,{pose:'rest',...r});p.face.worry=(p.face.worry||0)+.6*w;p.face.brow=(p.face.brow||0)+.4*w;
 const s=st.foot?{x:st.x,y:st.y,foot:st.foot,chest:st.chest}:{x:sway(9,t)*1.3,y:0,foot:{},chest:0};
 put(x,jay,{...p,x:s.x+(o.x||0),y:s.y,foot:s.foot,chest:(p.chest||0)+(s.chest||0)-3*w,pocket:o.pocket,arm:addArm(addArm(p.arm,PKT.arm),arm)},{x:X0+(o.dx||0),y:LY+4,m:M,dir});return X0;}
function hall(c,t,CM,draw,o={}){cam(c,...CM);H.back(c,t,o);for(let i=1;i<=5;i++){const [q]=going(t,BX[i],K[i].mu,Y.map((y,n)=>[y+.34+.05*(5-i)+.03*n,150]));feet(c,q,LY);}feet(c,tillyX(t)[0],LY);if(o.jay!==false)feet(c,jayX(t)[0]+(o.jdx||0),LY+4,o.jd||1);lit(c,H.light,x=>{cam(x,...CM);draw(x);});cam(c,...CM);H.front(c,t);}
const line=(x,t,f,o)=>{for(let i=5;i>=1;i--)kidAt(x,t,i,o);f(x);};
// ------------------------------------------------ 1. one hour earlier
function s1(c,t){hall(c,t,[930,594,1.14],x=>line(x,t,()=>{jayAt(x,t,{pocket:1,eyes:[[0,[.5,-.8]],[1.5,[.9,-.1]],[2.62,[-1,.3]],[4.3,[.6,-.7]]],head:-5+5*sm(t,2.62,2.9)-4*sm(t,4.3,4.55),face:{smile:.15,brow:.35-.2*sm(t,2.6,2.8),lid:.10}});tillyAt(x,t,{eyes:[[0,[.9,0]],[1.55,'jay']],head:-4*sm(t,1.6,1.9),face:{smile:.2}});}));}
// ------------------------------------------------ 2. he has turned round to her
function s2(c,t){hall(c,t,[574,520,2.05],x=>line(x,t,()=>{jayAt(x,t,{pocket:1,eyes:[[0,[.9,.45]],[6.35,[.3,.9]],[7.1,[.9,.45]],[9.05,[.2,-.7]],[9.65,[.9,.45]],[10.18,[-.95,-.1]]],head:4-3*sm(t,8.9,9.2)+3*sm(t,9.6,9.9),face:{worry:.25+.3*sm(t,8.2,8.5),smile:.05,brow:.2}},-1);
  tillyAt(x,t,{eyes:[[0,'jay'],[5.6,[.95,.1]],[6.3,'jay'],[10.18,[1,-.05]]],head:-5+2*sm(t,7.9,8.2)-2*sm(t,9.9,10.1),arm:{F:{u:-4*X.on('tilly',t),f:-8*X.on('tilly',t)}},face:{smile:.15,brow:.25*sm(t,7.0,7.3)}});}),{jd:-1});}
// ------------------------------------------------ 3. a yelp, a step. another yelp, another step. he takes half, then none
function s3(c,t){hall(c,t,[846,610,1.4],x=>line(x,t,()=>{jayAt(x,t,{pocket:1,eyes:[[0,[.95,-.05]],[11.7,[-1,.3]],[12.5,[.95,-.05]],[13.0,[-1,.3]],[14.1,[.95,-.05]],[15.05,[.2,.9]]],head:-2+4*sm(t,14.9,15.2),chest:-1.5*sm(t,14.6,14.9),face:{worry:.55,smile:-.1}});
  tillyAt(x,t,{eyes:[[0,[1,-.05]],[11.25,'jay'],[14.5,[1,-.05]],[15.1,'jay']],head:-4*sm(t,11.2,11.4),face:{smile:.1}});}));}
// ------------------------------------------------ 4. my brother fainted
function s4(c,t){hall(c,t,[642,516,2.24],x=>line(x,t,()=>{jayAt(x,t,{pocket:1,eyes:[[0,[-.9,.3]],[16.6,[.4,-.2]],[17.35,[.98,.1]],[18.3,[.98,-.05]]],head:-1+2*sm(t,16.5,16.9)-3*sm(t,17.4,17.7),hy:5*sm(t,17.9,18.02)*(1-sm(t,18.05,18.25)),chest:-2*sm(t,16.6,17),face:{worry:.5+.4*sm(t,16.5,17),brow:.1+.3*sm(t,17.3,17.6),smile:-.2}});
  tillyAt(x,t,{eyes:[[0,'jay'],[16.9,[.85,.3]],[17.5,'jay']],head:-5+3*Math.exp(-Math.pow((t-17.9)/.18,2)),arm:{F:{u:-5*X.on('tilly',t),f:-12*X.on('tilly',t)}},face:{smile:.05,brow:.25}});}));}
// ------------------------------------------------ 5, 8. the table
const MM=TB.size(1012)/1.75,MAT={x:1236,y:1012,m:MM},WV=T(0,[[18.95,.4,1],[20.35,.35,0]]);
function desk(c,t,CM,mp,k){cam(c,...CM);TB.back(c,t,{chair:false});S3.shade(c,1236,1008,150,13,.3,'110,44,14');const p=X.p('moala',t,mp);let T_,s_;lit(c,TB.light,x=>{cam(x,...CM);const a=E.at(mo,MAT);T_=a.T;s_=a.s;mo.draw(x,p,a.T,a.s);});cam(c,...CM);TB.table(c);S3.shade(c,1180,781,96,7,.28,'90,36,10');
 feetT(c,KT.x,KT.y);lit(c,TB.light,x=>{cam(x,...CM);mo.over(x,p,T_,s_);const i=k,q=X.p('k'+i,t,{pose:'stand',eyes:[[0,[.9,.05]],[19.3,[.95,-.05]],[27.5,[1,.1]]],face:{}});q.face={...q.face,smile:calm(i).smile||0};put(x,K[i],{...q,foot:{},x:sway(i,t),sway:3*sin(t)},KT);});cam(c,...CM);S3.motes(c,t,{n:14,x0:200,x1:1700,y0:140,y1:980,a:.4,col:'255,250,214'});}
const KT={x:640,y:1066,m:TB.size(1066)/1.75},feetT=(c,x,y)=>{sh(c,x-12,y-1,28,5);sh(c,x+30,y-8,30,5);};
function s5(c,t){desk(c,t,[1010,636,1.5],{pose:'desk',to:'wave',u:WV(t),eyes:[[0,[.9,.4]],[18.8,[1,-.15]]],head:-3*sm(t,18.8,19.1),arm:{F:{f:11*sin((t-19.2)*9.5)*sm(t,19.3,19.45)*(1-sm(t,20.2,20.35))}},face:{smile:.55,brow:.35*sm(t,18.85,19.1)}},6);}
function s8(c,t){desk(c,t,[1060,626,1.72],{pose:'desk',eyes:[[0,[.5,.9]],[27.06,[1,-.1]]],head:3-6*sm(t,27.06,27.25),face:{smile:.2,brow:.3*sm(t,27.1,27.25)+.3*sm(t,28.0,28.2)}},5);}
// ------------------------------------------------ 6. is that your mum
const LW=T(0,[[20.72,.34,1],[21.5,.34,0]]);
function s6(c,t){const w=LW(t);hall(c,t,[640,552,1.72],x=>line(x,t,()=>{jayAt(x,t,{pose:'rest',to:'stop',u:w*.999,pocket:1,eyes:[[0,[.98,-.05]],[21.55,[-.3,.5]],[21.85,[-1,-.25]]],arm:{F:{u:46*w,h:20*w,f:-86*w+11*sin((t-20.9)*13)*sm(t,20.95,21.05)*(1-sm(t,21.4,21.5))}},head:-2*sm(t,21.8,22.1),face:{smile:.1-.2*sm(t,21.5,21.8),worry:.7}});
  tillyAt(x,t,{eyes:[[0,[1,-.1]],[20.95,'jay'],[21.5,[1,-.1]],[22.05,'jay']],head:-4,face:{smile:.2,brow:.3}});}));}
// ------------------------------------------------ 7. you can hold my hand if you want
const HND=T(0,[[22.78,.5,1,.95]]);
function s7(c,t){hall(c,t,[588,548,2.16],x=>line(x,t,()=>{const g=sm(t,26.0,26.2);jayAt(x,t,{pocket:1,eyes:[[0,[.95,-.55]],[23.15,[.7,.95]],[24.3,[.9,.45]],[25.6,[.95,-.55]],[26.0,[.62,1]]],head:2+6*sm(t,23.1,23.4)*(1-sm(t,24.2,24.5))+8*g,chest:2*sm(t,23.1,23.5)*(1-sm(t,24.2,24.6))+2.5*g,face:{worry:.55+.2*g,smile:.1*sm(t,24.5,24.8)*(1-sm(t,25.7,26)),brow:.15}},-1);
  tillyAt(x,t,{to:'hand',u:HND(t),eyes:[[0,'jay'],[25.9,[.75,.5]],[26.5,'jay']],head:-5,arm:{F:{u:1.5*sin(t*1.3)}},face:{smile:.25+.2*sm(t,22.9,23.3),brow:.2}});}),{jd:-1});}
// ------------------------------------------------ 9. exactly his size
function s9(c,t){const q=t-28.2,d=.46+.44*Math.exp(-q*.75)*cos(q*5.2);hall(c,t,[930,594,1.14],x=>line(x,t,()=>tillyAt(x,t,{pose:'hand',eyes:[[0,'jay'],[28.75,[.9,.2]],[29.1,[-1,-.05]]],head:-3*sm(t,28.3,28.6)*(1-sm(t,28.9,29.2)),face:{smile:0,brow:.35*sm(t,28.6,28.9)}})),{jay:false,door:d});}
const SH=[s1,s2,s3,s4,s5,s6,s7,s8,s9];
function frame(c,t){SH[shot(t)](c,t);if(t<4.6)words(c,t,.35,3.4,'One hour earlier');}
module.exports={frame,END,wav:V.wav,CUT};if(require.main===module)S.run(module.exports);
