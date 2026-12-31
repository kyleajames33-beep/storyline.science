// Episode 3, scene 4: Handles. Morning in the main street. Des on the kerb with his big spanner and every tap handle of the town
const E=require('./ep3'),{cam,cl,mix,sm,sin,cos,K:T,lit,put}={...E,lit:require('./light').lit},S=require('./stage');
const O=require('./places/outside'),{Art3,drip}=require('./set3'),W=O.street(),C=O.kerb();W.A=new Art3('street3T');C.A=new Art3('street3cT');
const {handle,heap,dog}=require('./m4things'),{moala}=require('./people/moala');
const des=require('./m4kerb')(),mo=moala(),mc=require('./m4crouch')();
const END=22.34,X=E.cast('M4',{moala:mo,des},{gz:{moala:{des:[.75,.55],heap:[.55,.95],rest:[.75,.5]},des:{moala:[.85,-.55],heap:[.55,1],rest:[.3,.8]}}}),V=X.V;
const CUT=[0,6.45,9.78,17.1],shot=t=>{let i=0;while(i+1<CUT.length&&t>=CUT[i+1]-1e-6)i++;return i;};
const SUN=[[[260,-60,'rgba(255,248,214,.16)'],[1500,1120,'rgba(96,36,40,.13)']]];
const px=y=>W.size(y)/1.7,cz=y=>C.size(y)/1.7,sh=(c,x,y,rx,ry,a=.26)=>{c.fillStyle=`rgba(112,48,24,${a})`;c.beginPath();c.ellipse(x,y,rx,ry,0,0,7);c.fill();};
const ppl=(c,CM,f)=>lit(c,SUN,x=>{cam(x,...CM);f(x);});
// her bag, standing on the ground by itself: the one of her standing drawing, with its handle
function bag(x,X,Y,k){const W=(a,b)=>[a,b];mo.set(x,([a,b])=>[X+(a-655)*k,Y+(b-1448)*k],k);const arc=[];for(let i=0;i<=16;i++){const u=i/16,q=Math.PI*(1-u);arc.push([627+42*cos(q),1168-52*Math.pow(sin(q),.7)]);}mo.line(arc,W,21,'#1a1512');mo.line(arc,W,9.5,'#80492a');x.save();x.beginPath();x.rect(X-200*k,Y-292*k,500*k,400*k);x.clip();mo.part('bag',W);x.restore();mo.line([[557,1160],[531,1414]],W,8.5,'#1a1512');mo.line([[557,1158],[600,1157],[656,1163]],W,6,'#1a1512');}
// the red shop's door knob would sit right beside Des's mouth: painted over with the door
function knob(c){c.fillStyle='#8d503f';c.fillRect(855.6,552,18.6,34.5);c.strokeStyle='#1a1512';c.lineCap='round';for(const [a,b,d,e,w]of[[855,554.6,875,554.6,1.4],[855,574,875,574.2,1.6],[867.9,540,867.9,554,1.5],[867.9,575,867.9,590,1.4]]){c.lineWidth=w;c.beginPath();c.moveTo(a,b);c.lineTo(d,e);c.stroke();}}
// where they are in the street
const MO={x:660,y:742},DE={x:938,y:893,dir:-1},HP={x:772,y:779,w:126,r:26};
const mv=(...L)=>T(0,L);
function pair(c,t,CM,m,d,o={}){cam(c,...CM);W.back(c,t,{drip:true});knob(c);sh(c,MO.x+14,MO.y-3,66,9);sh(c,DE.x-26,DE.y-3,72,9,.30);sh(c,DE.x+4,801,62,9,.26);
  ppl(c,CM,x=>{put(x,mo,m,{...MO,m:px(MO.y)});});cam(c,...CM);if(o.dog)o.dog();heap(c,HP.x,HP.y,HP.w,HP.r,{lw:2.4});ppl(c,CM,x=>put(x,des,d,{...DE,m:px(800),mu:833}));}
// ---------------------------------------------------------------- what are those
const M1=mv([1.15,.4,4],[2.9,.45,0],[4.15,.35,3.5],[5.2,.35,-1],[6.0,.3,-3]),D1=mv([.5,.5,5],[1.35,.4,7],[2.75,.4,-2],[4.02,.18,2.5],[4.25,.3,-1.5],[5.95,.35,-4]);
function A(c,t){pair(c,t,[812,646,1.88],
  X.p('moala',t,{pose:'bag',eyes:[[0,[.95,-.05]],[1.05,'heap'],[3.0,'des'],[4.2,'heap'],[5.2,'des'],[6.1,[1,-.1]]],head:M1(t),hy:1.6*Math.max(0,M1(t)),face:{worry:.25,brow:.25*sm(t,1.0,1.3)-.1*sm(t,2.9,3.2),smile:-.1}}),
  X.p('des',t,{pose:'kerb',eyes:[[0,'rest'],[1.25,'heap'],[2.7,'moala'],[3.88,'heap'],[4.5,'moala'],[5.95,[1,-.12]]],head:D1(t),hold:{y:2*sin(t*1.1),a:1.6*sm(t,.4,.8)*(1-sm(t,1.1,1.5))-1.2*sm(t,3.9,4.1)*(1-sm(t,4.5,5))},face:{smile:.55,brow:.2*sm(t,3.8,4.0)}}));}
// ---------------------------------------------------------------- all the way up the street, every tap
const DR=6.72,PI_=mv([DR,.2,17],[7.12,.3,4],[8.0,.3,0]),RO=mv([7.15,.3,-11],[7.62,.4,3],[8.75,.35,11]),YA=mv([7.62,.5,1,.96]);
function dogP(t){const b=S.blink(t,[7.66,8.42,9.55]);return{yaw:cl(YA(t)),pitch:8+PI_(t)*(1-.6*cl(YA(t))),roll:RO(t),gaze:[mix(-.85,-.2,cl(YA(t))),mix(.5,0,sm(t,7.1,7.4))],lid:b,breath:.6+.6*sin(t*3.1),wag:(.5+.5*sin(t*9))*sm(t,8.0,8.3)*(1-sm(t,9.0,9.5))*.8,earL:.5*S.blink(t,[7.3,9.2]),earR:.7*S.blink(t,[8.62]),ear:.10*sin(t*1.3)+.25*sm(t,DR,DR+.2)*(1-sm(t,7.1,7.4))};}
function B(c,t){const CM=[902,532,1.275];pair(c,t,CM,
  X.p('moala',t,{pose:'bag',eyes:[[0,[1,-.1]],[7.55,[1,.05]],[8.35,'des']],head:-3+3*sm(t,8.3,8.7),face:{worry:.5,brow:.2,smile:-.15}}),
  X.p('des',t,{pose:'kerb',eyes:[[0,[1,-.12]],[8.3,'moala']],head:-4+4*sm(t,8.25,8.6)+2.5*sm(t,8.6,8.75)*(1-sm(t,9.0,9.4)),hold:{y:-16*sm(t,8.45,8.65)*(1-sm(t,9.35,9.75)),a:-4*sm(t,8.45,8.7)*(1-sm(t,9.35,9.75))},face:{smile:.5,brow:.35*sm(t,8.45,8.6)*(1-sm(t,9.3,9.6))}}),
  {dog:()=>dog(c,{x:1353,y:729,h:114,lw:2.3},dogP(t))});}
// ---------------------------------------------------------------- it was last time
const M3=mv([10.05,.2,2],[10.7,.4,0],[13.55,.3,3],[14.1,.25,6],[14.45,.35,1]),SHK=t=>3.2*sin((t-15.75)*5.4)*sm(t,15.75,16.0)*(1-sm(t,16.6,17.0)),D3=mv([10.9,.3,-3],[12.3,.2,-6],[12.6,.2,-2],[14.05,.35,-5],[15.25,.7,3],[16.72,.4,9]);
function Ct(c,t){const sad=sm(t,15.1,15.9),pr=sm(t,10.95,11.3)*(1-sad);pair(c,t,[808,637,1.97],
  X.p('moala',t,{pose:'bag',eyes:[[0,'des'],[14.75,[.2,.25]],[15.3,'des']],head:M3(t)+SHK(t),face:{worry:.2+.5*sm(t,14.8,15.4),smile:-.1+.4*sm(t,13.4,13.8)*(1-sm(t,14.6,15.1)),brow:.12*sm(t,9.9,10.1)*(1-sm(t,10.9,11.2))}}),
  X.p('des',t,{pose:'kerb',eyes:[[0,'moala'],[12.15,[.95,-.15]],[12.62,'moala'],[16.72,'heap']],head:D3(t),chest:-1.6*pr+2.6*sad,breath:-.6*sad,hold:{y:-9*(sm(t,12.2,12.35)-sm(t,12.45,12.6)+sm(t,12.75,12.85)-sm(t,12.95,13.1))+4*sad},face:{smile:.5+.35*pr-1.0*sad,worry:.9*sad,brow:.3*pr-.1*sad}}));}
// ---------------------------------------------------------------- they all look the same
const HN=mv([17.32,.4,26],[17.95,.42,-52],[18.6,.65,44]),HF=mv([17.32,.42,-50],[17.95,.42,20],[18.65,.65,40]),HD=mv([17.35,.4,-3],[18.0,.4,3.5],[18.75,.4,0]),UP=t=>sm(t,18.82,19.3)*(1-sm(t,20.95,21.4));
const AR=mv([18.62,.5,1,.94],[21.65,.7,.12]);
function D(c,t){const CM=[866,574,1.115];cam(c,...CM);C.back(c,t,{drip:false,fly:false});drip(c,t,398,448,597,{s:.9,ph:1.2});drip(c,t,1637,448,597,{s:.9,every:3.1,ph:.6});sh(c,508,768,190,17);sh(c,340,772,82,10);sh(c,1190,1010,160,17,.30);sh(c,1246,812,130,16,.26);const a=AR(t);
  ppl(c,CM,x=>{const q={x:492,y:768,m:cz(768)};bag(x,330,775,.428);
   put(x,mc,X.p('moala',t,{pose:'open',eyes:[[0,[.75,.35]],[17.6,[.8,.3]],[18.66,'heap'],[19.55,'des'],[21.75,[.7,.5]]],head:1.5+2.5*sm(t,18.6,18.9)*(1-sm(t,19.4,19.8)),arm:{F:{f:34-40*a+5*V.on('moala',t)*sin(t*4.3)*a,u:3-7*a}},face:{worry:.75,smile:-.15,brow:.15*a}}),q);});
  cam(c,...CM);heap(c,812,784,262,54,{lw:4.6});
  const w=5*sin(t*.9);ppl(c,CM,x=>put(x,des,X.p('des',t,{pose:'two',look:'down',...(UP(t)>0?{look:'down',lookTo:'hat',lu:UP(t)}:{}),chest:1.5,eyes:[[0,[.35,.35]],[17.3,[.85,.25]],[17.92,[.25,.45]],[18.85,[.9,-.05]],[21.0,[.4,.5]],[21.7,[.75,.5]]],ik:{N:{x:-12,y:92+.55*HN(t)+w,a:.10*HN(t)},F:{x:58,y:36+.8*HF(t)-w,a:-.12*HF(t)}},hN:8*sin(t*.7),hF:20+8*sin(t*.6+1),head:HD(t),face:{worry:.5,smile:-.35}}),{x:1244,y:1012,m:cz(812),mu:833,dir:-1}));}
const SH=[A,B,Ct,D];
function frame(c,t){SH[shot(t)](c,t);}
module.exports={frame,END,wav:V.wav};if(require.main===module)S.run(module.exports);
