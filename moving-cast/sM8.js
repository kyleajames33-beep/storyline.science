// Episode 3, scene 8: Telling her. The window without a word, the four behind the tank, Jayden's phone. Places, seats and light as in scene 7 (m7yard.js)
const Y=require('./m7yard'),{cam,cl,mix,sm,sin,cos,T,lit,put,four,cast,WI,nz,sh}=Y,S=require('./stage'),B8=require('./m8things'),{drape,bucket,phone,keyAt,WORD}=B8;
const mary=require('./m7crew').mary(),{maryWash,rub}=require('./people/marywash'),{des:desP_}=require('./people/desstand'),{jayPhone,typeAt}=require('./people/jayphone');
const END=41.1,GZ={des:{moala:[-.95,.05],jay:[-1,.05],win:[.95,-.15],rest:[.95,-.12]},moala:{des:[.9,.05],jay:[.85,.12],win:[.95,-.25],rest:[.95,-.2]},jay:{moala:[.85,-.05],des:[.9,-.05],mate:[-.95,0],win:[.9,-.15],rest:[.9,-.12]},mate:{moala:[.9,-.1],des:[.9,-.05],jay:[.75,.25],win:[.9,-.2],rest:[.9,-.15]}};
const X=cast('M8',{moala:Y.mo,des:Y.des,jay:Y.jay,mate:Y.mate,mary},{gz:GZ}),V=X.V,mv=(...L)=>T(0,L),pl=(t,a,b,o=.3)=>sm(t,a,a+o)*(1-sm(t,b,b+o));
const CUT=[0,3.1,5.1,11.0,16.3,19.92,27.38,34.74,37.64],shot=t=>{let i=0;while(i+1<CUT.length&&t>=CUT[i+1]-1e-6)i++;return i;};
const D=(t,x={})=>X.p('des',t,{pose:'crouch',towel:1,...x}),M=(t,x={})=>X.p('moala',t,{pose:t>19.9&&t<27.37?'open':'rest',...x,arm:{F:{u:3,f:36},...(x.arm||{})}}),J=(t,x={})=>X.p('jay',t,{pose:'crouch',sway:.3*sin(t*.8),...x}),A=(t,x={})=>X.p('mate',t,{pose:'crouch',t,...x});
// the tea towel over his shoulder: goes with his body
{const dr=Y.des.draw.bind(Y.des);Y.des.draw=(c,p,F,s)=>{const r=dr(c,p,F,s);if(p.towel){const S_=Y.des,a=F(S_.body(322,508)),b=F(S_.body(422,498)),d=Math.sign(b[0]-a[0])||1;c.save();c.translate((a[0]+b[0])/2,(a[1]+b[1])/2);c.scale(d,1);c.rotate(-.10);drape(c,0,6*s,128*s,268*s,{dome:20*s,lw:7.6*s,tint:S_.tint,sway:.5*sin((p.breath||0)*2)});c.restore();}return r;};}
// ---------------------------------------------------------------- the window. we can't hear a word
const LW=[[[960,120,'rgba(255,226,140,.16)'],[960,1000,'rgba(110,40,30,.12)']]],TW_=S.tinter([.985,.945,.88]),mw=maryWash(),dS=desP_();mary.tint=mw.tint=dS.tint=TW_;
mary.g.poses.pat={sw:.38,back:mary.g.poses.wave.back.map(a=>a.part.length===0?{...a,S:[662,440],E:[792,588],W:[918,498]}:a),front:mary.g.poses.hang.front};
// drying: his far sleeve and upper arm, which the plate hides as long as it is up
{const sk=(S,p)=>{const J=S.now('F',p,S.body,0),I=(x,y)=>[x,y],e=[mix(J.S[0],J.E[0],.74),mix(J.S[1],J.E[1],.74)];S.line([J.S,e],I,72,'#1a1512');S.line([J.S,e],I,56,'#fbad79');},d=dS.g.poses.dry;dS.g={...dS.g,poses:{...dS.g.poses,dry:{...d,back:[{obj:1,draw:(S,W,p)=>sk(S,p)},{k:'F',part:'bukFs',with:true,S:[560,564],E:[618,724],W:[580,830]}]}}};}
const DW={x:1290,y:1338,m:588,mu:833,dir:-1},MW={x:850,y:1338,m:588,mu:855};
// talking without sound: words, small stops
const babble=t=>{const w=Math.max(0,sin(t*3.1+.6)+.55);return{open:Math.min(.75,w)*Math.max(0,.35+.65*sin(t*17.3)*sin(t*7.1+1)),wide:.4*sin(t*5.3)};};
const PU=mv([.55,.5,1,.95]),AU=mv([1.62,.4,21],[2.08,.46,-28],[2.60,.42,12]),AF=mv([1.62,.4,95],[2.08,.46,40],[2.60,.42,62]);
function wA(c,t){cam(c,960,540,1);WI.back(c,t);const on=1-sm(t,2.28,2.42),q=babble(t),pat=sm(t,1.0,1.08)*(1-sm(t,1.5,1.6))*sin((t-1.0)*Math.PI*2*3.6),dip=pl(t,1.68,2.06,.3),laid=sm(t,2.46,2.58);
  const nudge=2.2*Math.max(0,-pat)+3*pl(t,2.5,2.56,.12);
  lit(c,LW,x=>{x.setTransform(1,0,0,1,0,0);
   const look=sm(t,2.62,2.74),dp=X.p('des',t,{pose:'hathold',look:'bare',eyes:[[0,[.15,1]],[2.62,[.85,.05]]],hold:{y:4*sin(t*1.7)+nudge,a:1.6*sin(t*1.3)},chest:1.6-.8*look,head:4+2.4*sin(t*2.6)*on-4*look,hy:4*(1-look),face:{open:q.open*on,wide:q.wide*on,worry:.9,smile:-.15,brow:.25*Math.max(0,sin(t*2.2))*on+.45*look}}),D0=put(x,dS,dp,DW);
   // she
   const mp=X.p('mary',t,{pose:'hang',to:'pat',u:cl(PU(t)),look:'front',eyes:[[0,[.9,-.05]],[1.6,[.55,.95]],[2.08,[.85,.25]],[2.62,[.9,-.05]]],chest:1+1.4*sm(t,.6,.95)*(1-sm(t,1.55,1.8))+4.5*dip+2.4*pl(t,2.2,2.72,.25),y:34*dip,head:2.6*sin(t*1.1)*.4+3*pl(t,.75,1.5)+6*dip,arm:{F:{u:AU(t)+1.4*pat,f:AF(t)+7*pat}},face:{worry:.35*(1-sm(t,2.1,2.5)),brow:.12,smile:.15+.4*sm(t,.9,1.2)}});
   // the bucket stands in front of her, her arm goes past it
   const M0=E_at(mary,MW);mary.draw(x,mp,M0.T,M0.s);
   const has=t>=1.98,hp=M0.T(mary.held.F(955,585)),hat=D0.T(dS.held.obj([465,566])),top=[hat[0],hat[1]+3];
   if(has){const k=laid,X_=mix(hp[0]+4,top[0],k),Y_=mix(hp[1]-12,top[1],k);drape(x,X_,Y_,mix(128,200,sm(t,2.42,2.62)),mix(176,136,sm(t,2.42,2.62)),{dome:mix(16,44,sm(t,2.42,2.62)),lw:6,tint:TW_,sway:(1-laid)*1.4*sin((t-2.0)*9)});
     if(k<1){x.save();const h=mary.held.F;mary.set(x,M0.T,M0.s);mary.within([[900,500],[985,500],[985,572],[900,572]],h,()=>mary.part('foreF',h));x.restore();}}
   bucket(x,832,962,232,t,{tint:TW_});bucket(x,832,962,232,t,{front:true,tint:TW_});});
  WI.front(c,t);}
const E_at=(P,o)=>require('./ep3').at(P,o);
// two plates
const PL=mv([3.9,.26,1,.96],[4.22,.34,0,.96]);
function wB(c,t){const CM=[1035,548,1.22];cam(c,...CM);WI.back(c,t,{steam:.7,steamAt:[840,740]});const d=PL(t),r=(1-cl(d*3))*sm(t,3.05,3.2);
  lit(c,LW,x=>{cam(x,...CM);const a=(t-3.1)*2*Math.PI*1.9;bucket(x,840,962,232,t,{tint:TW_});
   put(x,mw,X.p('mary',t,{pose:'wash',t,foam:.9,arm:rub(t*.85),eyes:[[0,[-.2,.75]],[3.75,[.95,-.1]],[4.75,[-.2,.75]]],head:1.2*sin(t*2.2)+3*pl(t,3.75,4.7),face:{smile:.85,worry:-1.5,brow:.1+.2*pl(t,3.75,4.6)}}),{x:840,y:936,m:588,mu:1326,mid:510,sole:1440});
   bucket(x,840,962,232,t,{front:true,tint:TW_});
   put(x,dS,X.p('des',t,{pose:'dry',look:'bare',eyes:[[0,[.55,.95]],[3.86,[.3,1]],[4.5,[.55,.95]],[4.72,[.9,.0]]],y:92*d,hold:{y:200*d,a:-6*d},ik:{N:{x:24*cos(a)*r,y:200*d+22*sin(a)*r}},chest:1+5*d+.5*sin(a)*r,head:3+4*d-3*sm(t,4.7,4.9),hy:3,face:{worry:.95,smile:-.25,brow:.2*sm(t,4.7,4.9)}}),{...DW,x:1262});});
  cam(c,...CM);WI.front(c,t);}
// ---------------------------------------------------------------- behind the tank again. he has a tea towel over his shoulder
function tA(c,t){const oh=sm(t,8.5,8.9),two=sm(t,9.75,10.1);four(c,t,{
  des:D(t,{eyes:[[0,'win'],[5.62,'jay'],[7.0,[.35,.6]],[8.3,'moala'],[9.35,[.3,.75]],[10.45,'moala']],head:mv([5.6,.4,-3],[7.0,.4,3],[8.4,.3,-1],[9.4,.4,4],[10.4,.4,0])(t),face:{worry:.9,smile:-.3}}),
  mo:M(t,{eyes:[[0,'des'],[10.55,[.35,.7]]],head:mv([5.4,.4,-2],[8.6,.35,2.5],[9.9,.4,5])(t),breath:-.8*two,face:{worry:.4+.6*oh,smile:-.15-.2*two,lid:.55*pl(t,9.95,10.5,.25),brow:-.1*two}}),
  jay:J(t,{eyes:[[0,'des'],[8.75,'moala'],[9.6,'des']],head:mv([5.3,.25,-3],[6.35,.4,0],[9.7,.35,-4])(t),face:{worry:.2+.5*oh,brow:.5*pl(t,9.8,10.9),smile:-.2*oh}}),
  mate:A(t,{eyes:[[0,'des'],[8.8,'moala'],[9.8,'des']],lv:{droop:.1+.5*oh,bloom:.3*(1-oh)}})},{cam:[1020,722,1.5]});}
function tB(c,t){const ic=sm(t,14.95,15.3);four(c,t,{
  des:D(t,{eyes:[[0,[.4,.6]],[11.4,'moala'],[12.75,[.5,.75]],[14.1,[.9,-.05]],[15.7,'moala']],head:mv([11.4,.4,-3],[12.8,.4,4],[14.0,.4,-1],[15.6,.4,1])(t),chest:.8*sm(t,12.8,13.2),face:{worry:.9,smile:-.2+.35*pl(t,14.4,15.6),brow:.3*pl(t,14.3,15.5)}}),
  mo:M(t,{eyes:[[0,'des'],[15.35,'des']],arm:{F:{u:3-9*pl(t,11.15,12.7),f:36-24*pl(t,11.15,12.7)}},head:mv([11.1,.3,-2.5],[12.6,.4,0],[15.3,.45,6])(t),hy:4*ic,face:{worry:.55,brow:.2*pl(t,11.1,12.6)-.1*ic,smile:-.2,lid:.93*sm(t,15.32,15.5)}}),
  jay:J(t,{eyes:[[0,'moala'],[13.3,'des'],[15.5,[.2,.95]]],head:mv([13.2,.4,-2],[15.5,.4,5])(t),face:{worry:.5}}),
  mate:A(t,{eyes:[[0,'moala'],[13.4,'des']],lv:{droop:.5}})},{cam:[864,757,1.93]});}
// ---------------------------------------------------------------- he types
const TY0=16.42,TY1=17.66,KEYS=[...WORD].map((ch,i)=>({ch,t:TY0+(i-5)/(WORD.length-5)*(TY1-TY0)})).slice(5),LEFT='QWERTASDFGZXCV',PH_=S.tinter([.80,.78,.95]);
function thumbAt(t,left){const K=KEYS.filter(k=>k.ch!==' '?LEFT.includes(k.ch)===left:left).map(k=>[k.t,keyAt(k.ch)]);if(!left)K.push([17.84,[1284,1022]]);const home=left?[700,1000]:[1230,1000];let a=[TY0-.4,home],b=null;for(const q of K){if(q[0]<=t)a=q;else{b=q;break;}}
  let x,y;if(b){const u=sm(t,Math.max(a[0]+.03,b[0]-.16),b[0]);x=mix(a[1][0],b[1][0],u);y=mix(a[1][1],b[1][1],u)-10*sin(u*Math.PI);}else{x=a[1][0];y=a[1][1];}const dn=K.reduce((m,q)=>Math.max(m,sm(t,q[0]-.05,q[0])*(1-sm(t,q[0]+.03,q[0]+.10))),0);
  const go=sm(t,left?17.72:17.94,left?18.0:18.24);x=mix(x,left?520:1352,go);y=mix(y,left?1220:1000,go);y+=2*sin(t*2.1+(left?1:0));return[x,y+8+(1-dn)*5,dn];}
function screen(c,t){c.setTransform(1,0,0,1,0,0);c.fillStyle='#6d2a30';c.fillRect(0,0,1920,1080);const br=2*sin(t*1.2);
  // the blanket falls down on both sides of him
  c.lineJoin=c.lineCap='round';for(const s of[-1,1]){const X_=(v,y)=>960+s*(v+34*sin(y*.006+(s>0?1.4:0))+3*sin(t*.7+y*.004)),P=()=>{c.beginPath();c.moveTo(960+s*1000,-20);for(let y=-20;y<=1100;y+=20)c.lineTo(X_(640,y),y);c.lineTo(960+s*1000,1100);c.closePath();};P();c.fillStyle=PH_('#ab3b2d');c.fill();c.save();P();c.clip();
   const L=(f,w,col)=>{c.beginPath();f();c.lineWidth=w;c.strokeStyle=PH_(col);c.stroke();};for(const v of[770,980])L(()=>{for(let y=-40;y<=1120;y+=20)y===-40?c.moveTo(X_(v,y),y):c.lineTo(X_(v,y),y);},92,'#872f27');for(const y0 of[130,450,770,1090])L(()=>{c.moveTo(X_(600,y0),y0);c.quadraticCurveTo(960+s*820,y0+46,960+s*1010,y0+20);},92,'#872f27');
   for(const v of[706,846,916])L(()=>{for(let y=-40;y<=1120;y+=20)y===-40?c.moveTo(X_(v,y),y):c.lineTo(X_(v,y),y);},8,'#cb7739');for(const y0 of[56,206,376,526,696,846,1016])L(()=>{c.moveTo(X_(600,y0),y0);c.quadraticCurveTo(960+s*820,y0+46,960+s*1010,y0+20);},8,'#cb7739');
   // folds
   for(const [v,w]of[[812,30],[905,20]]){c.beginPath();c.moveTo(X_(v,-20),-20);c.quadraticCurveTo(X_(v-26,500),500,X_(v+18,1100),1100);c.lineTo(X_(v+18+w,1100),1100);c.quadraticCurveTo(X_(v+w*.4,500),500,X_(v,-20),-20);c.fillStyle='rgba(40,12,20,.34)';c.fill();}c.restore();
   c.beginPath();for(let y=-20;y<=1100;y+=20)y===-20?c.moveTo(X_(640,y),y):c.lineTo(X_(640,y),y);c.lineWidth=11;c.strokeStyle='#1a1512';c.stroke();}
  c.save();c.translate(960,540+br);c.rotate(.35*sin(t*.8)*Math.PI/180);c.translate(-960,-540);const n=KEYS.filter(k=>k.t<=t).length,pr=KEYS.find(k=>t>=k.t-.02&&t<k.t+.07);
  phone(c,t,{typed:5+n,press:pr&&pr.ch,kb:1-sm(t,17.92,18.16),load:sm(t,17.86,18.2),res:T(0,[[18.12,.42,1,.97]])(t),L:t<18.05?thumbAt(t,true):null,R:thumbAt(t,false)},S.tinter([.96,.95,1]));c.restore();}
// ---------------------------------------------------------------- they lock her up. on an island
const jp=jayPhone();jp.tint=Y.TINT;
// his shirt behind the phone, where the arm was in front of it in the drawing
{const o=jp.armDraw.bind(jp);jp.armDraw=(a,...r)=>{o(a,...r);if(a.part==='farA')jp.poly([[588,618],[636,604],[668,612],[690,640],[694,720],[640,740],[588,740]],jp.body,'#585c6c');};}const SIT={y:1034,k:.95,dir:-1,mid:560,sole:1215,mu:1227},sitAt=x=>({...SIT,x,m:nz(1034)});
const LOW=mv([26.32,.62,1,.95]);
// Jayden on the ground with his phone. u 0 in front of him .. 1 put down
const sit=(t,x={})=>{const u=t<26?0:cl(LOW(t)),ty=t<25.55?.5*Math.max(0,sin(t*1.9)):0;return X.p('jay',t,{pose:'phone',look:'tired',sway:.2*sin(t*.8),phone:{x:-10*u,y:132*u},thumb:t<26.2?.9*Math.sin(Math.max(0,((t*.62)%1-.55)/.45)*Math.PI):0,...x,arm:{F:{x:-14*u,y:-6*ty+96*u},...(x.arm||{})}});};
const glow=(x,a,X_,Y_)=>{if(a<=0)return;x.save();x.globalCompositeOperation='source-atop';const g=x.createRadialGradient(X_,Y_,4,X_,Y_,128);g.addColorStop(0,`rgba(176,214,255,${.34*a})`);g.addColorStop(.5,`rgba(166,206,255,${.17*a})`);g.addColorStop(1,'rgba(160,200,255,0)');x.fillStyle=g;x.fillRect(X_-200,Y_-200,400,400);x.restore();};
const JX=1106;
function pA(c,t){const u=t<26?0:cl(LOW(t)),li=1-sm(u,.25,.8),loc=sm(t,21.0,21.4),isl=sm(t,22.75,23.1);four(c,t,{
  des:D(t,{eyes:[[0,'jay'],[23.4,[.3,.7]],[24.5,[-1,.1]],[26.7,[.5,.75]]],head:mv([20.1,.35,-3],[23.4,.4,3],[24.5,.4,0],[26.7,.4,4])(t),face:{worry:.95,smile:-.35}}),
  mo:M(t,{eyes:[[0,[.9,.3]],[21.2,[.85,.1]],[24.45,[1,-.05]],[25.9,[.9,.25]],[27.0,[.85,.1]]],head:mv([20.0,.4,3],[21.3,.35,0],[23.0,.4,3],[24.6,.3,-1],[26.0,.4,2])(t),chest:2.4*sm(t,19.95,20.5),arm:{F:{u:3,f:38}},face:{worry:.5+.5*loc,smile:-.2-.15*isl,brow:.3*pl(t,21.1,22.4)}}),
  mate:A(t,{eyes:[[0,[.8,.55]],[23.9,[.85,.2]],[25.75,[.8,.5]],[26.9,[.8,.25]]],head:mv([20.0,.4,3],[24.1,.3,-3],[25.7,.4,1],[27.0,.4,4])(t),lv:{bloom:.75*pl(t,24.0,25.9),droop:.15+.3*isl*(1-pl(t,24.0,25.9))+.75*sm(t,26.6,27.2)}})},
  {over:c=>{sh(c,JX+8,1030,170,17);},cam:[946,757,1.86],at:{mo:{dir:1,x:812},des:{x:640},mate:{x:1428}},
   before:{des:x=>{const p=sit(t,{eyes:[[0,[.5,1]],[20.75,[.8,-.05]],[21.45,[.5,1]],[22.95,[.85,-.05]],[23.75,[.5,1]],[26.85,[.35,.9]]],head:mv([20.7,.3,-4],[21.45,.35,0],[22.9,.3,-4],[23.8,.4,1],[26.4,.5,6])(t),face:{worry:.75+.4*isl,smile:-.35,brow:.25*pl(t,20.7,23.4)}}),a=put(x,jp,p,sitAt(JX));const g=a.T([705,560]);glow(x,li,g[0],g[1]);}}});}
// ---------------------------------------------------------------- where, and when
const low=(t,x={})=>sit(Math.max(t,27.4),x),lowP=(t,x={})=>{const p=X.p('jay',t,{pose:'phone',look:'tired',sway:.2*sin(t*.8),phone:{x:-10,y:132},arm:{F:{x:-14,y:96}},...x});return p;};void low;
function qA(c,t){const ny=sm(t,30.8,31.0),o7=sm(t,33.3,33.6);four(c,t,{
  des:D(t,{eyes:[[0,[.55,.6]],[27.75,'moala'],[29.6,[.9,-.1]],[30.55,[.5,.75]],[31.55,'moala'],[32.45,[.85,-.25]],[33.3,[.45,.8]],[34.35,'moala']],head:mv([27.7,.3,-4],[29.5,.4,1],[30.6,.3,4],[31.6,.4,0],[32.5,.35,-3],[33.3,.4,6])(t),chest:1.2*o7+2.6*pl(t,29.5,31.3,.35),y:5*pl(t,29.5,31.3,.35),face:{worry:1,smile:-.3-.2*o7,brow:.35*pl(t,27.6,28.6)+.25*pl(t,32.35,33.2)}}),
  mo:M(t,{eyes:[[0,'des']],head:mv([27.45,.3,-3],[28.4,.4,1],[30.3,.35,-1],[31.9,.25,3],[33.0,.4,0],[34.0,.4,-3])(t),arm:{F:{u:3-3*pl(t,28.3,30.4),f:36-12*pl(t,28.3,30.4)}},face:{worry:.35,brow:.2*pl(t,28.3,30.6)+.3*pl(t,31.0,33.0)+.35*sm(t,33.9,34.2),smile:-.15}}),
  mate:A(t,{eyes:[[0,'des'],[28.1,'moala'],[30.95,'des'],[32.3,'moala'],[33.5,'des']],lv:{droop:.8}})},
  {over:c=>{sh(c,JX+64,1030,170,17);},cam:[692,716,2.62],before:{des:x=>put(x,jp,lowP(t,{eyes:[[0,[.35,.9]],[27.9,[.9,-.1]],[30.95,[1,-.1]],[32.35,[.85,-.1]],[33.6,[1,-.1]]],head:mv([27.9,.35,-3],[33.6,.4,-1])(t),face:{worry:.8,smile:-.3,brow:.2*sm(t,33.7,34)}}),sitAt(JX+52))}});}
// a long look at him, at the window
function qB(c,t){const w=sm(t,35.75,36.1);four(c,t,{
  des:D(t,{eyes:[[0,'moala'],[35.35,[.4,.8]],[36.0,'win'],[37.2,'moala']],head:mv([35.35,.4,4],[36.05,.4,-1])(t),face:{worry:1,smile:-.45}}),
  mo:M(t,{eyes:[[0,'des'],[35.72,'win']],head:mv([34.8,.4,2],[35.75,.45,-3.5],[36.5,.25,1])(t),breath:1.0*pl(t,35.85,36.4,.35),face:{worry:.35+.35*w,smile:-.15,brow:.1*w}}),
  mate:A(t,{eyes:[[0,'moala'],[36.0,'win']],lv:{droop:.7}})},
  {cam:[868,660,1.285],inside:Y.small(t,false),over:c=>sh(c,1196,1030,170,17),at:{des:{x:626},mo:{x:984},mate:{x:1456}},before:{des:x=>put(x,jp,lowP(t,{eyes:[[0,'moala'],[35.95,'win'],[37.0,'moala']],head:-1,face:{worry:.8,smile:-.3}}),sitAt(1196))}});}
// ---------------------------------------------------------------- mum
function qC(c,t){const ask=sm(t,38.7,39.1);four(c,t,{
  des:D(t,{eyes:[[0,'win'],[38.35,'jay']],head:mv([38.3,.4,-3])(t),face:{worry:1,smile:-.3+.2*sm(t,39.9,40.3)}}),
  mo:M(t,{eyes:[[0,'jay'],[40.15,[.55,.35]],[40.55,'jay']],arm:{F:{u:3,f:40}},head:mv([38.0,.35,2.5],[39.2,.4,0],[40.2,.4,3])(t),face:{worry:.6+.3*ask,smile:-.1+.3*sm(t,40.1,40.6),brow:.25*ask*(1-sm(t,40.2,40.6))}}),
  mate:A(t,{eyes:[[0,'jay'],[39.6,'moala']],lv:{droop:.7-.6*sm(t,39.3,40.2),bloom:.35*sm(t,39.6,40.4)}})},
  {over:c=>{sh(c,JX+8,1030,170,17);},cam:[946,757,1.86],at:{mo:{dir:1,x:812},des:{x:640},mate:{x:1428}},
   before:{des:x=>put(x,jp,lowP(t,{look:'awake',eyes:[[0,[.4,.85]],[37.75,[.85,-.1]]],head:mv([37.7,.40,-7],[38.9,.35,-5],[39.6,.35,-8])(t),hy:-7*sm(t,37.7,38.1),chest:-2*ask,face:{worry:.9,smile:-.15,brow:.3*ask}}),sitAt(JX))}});}
const SH=[wA,wB,tA,tB,screen,pA,qA,qB,qC];
function frame(c,t){SH[shot(t)](c,t);}
module.exports={frame,END,wav:V.wav};if(require.main===module)S.run(module.exports);
