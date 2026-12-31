// Episode 3, scene 1: Peaches. Long Island 1906, everybody eats. New York 1907, a girl is sick, and Des is standing where the pantry was
const E=require('./ep3'),{cam,cl,mix,sm,sin,cos,K:T,lit,put}={...E,lit:require('./light').lit},S=require('./stage'),S3=require('./set3');
const O=require('./places/old'),VW=O.verandah(),VC=O.verandahClose(),WN=O.window(),HK=O.hall(),{dessert}=require('./dessert');
const {mary}=require('./people/marystand'),{maryPoint}=require('./people/marypoint'),{des}=require('./people/desstand'),{girl}=require('./people/girl'),EA=require('./people/eaters'),{eating,still}=EA;
const ma=mary(),mp=maryPoint(),ds=des(),gi=girl(),INK='#1a1512';
const END=31.82,X=E.cast('M1',{mary:ma,des:ds,girl:gi,boy:ma,mate:ma},{seed:3,gz:{mary:{des:[.9,-.1],girl:[.8,.75],up:[.9,-.6],rest:[.55,1]},des:{mary:[.85,.15],rest:[.5,.8]},girl:{mary:[-.95,-.05],up:[.5,-.5],rest:[-.2,.8]}}}),V=X.V;
//          black  A verandah  B faces  B2  C window  D cloth  E up the stairs  F the door  G both  H title
const CUT=[0,1.10,8.24,10.62,12.11,15.02,17.22,19.62,24.05,29.22],shot=t=>{let i=0;while(i+1<CUT.length&&t>=CUT[i+1]-1e-6)i++;return i;};
const PO=(c,f,w,fn)=>{c.beginPath();fn();if(f){c.fillStyle=f;c.fill();}c.strokeStyle=INK;c.lineWidth=w;c.lineJoin=c.lineCap='round';c.stroke();};
const dark=(c,x,y,rx,ry,a=.24)=>{c.fillStyle=`rgba(40,20,30,${a})`;c.beginPath();c.ellipse(x,y,rx,ry,0,0,7);c.fill();};
// ---------------------------------------------------------------- black: a spoon goes into something cold
function black(c,t){c.setTransform(1,0,0,1,0,0);c.fillStyle='#0d0a0c';c.fillRect(0,0,1920,1080);}
// ---------------------------------------------------------------- A: Long Island, 1906. everybody is having ice cream
const who=n=>{try{return EA.eater(n);}catch(e){return null;}},FAM={father:who('fam-father'),mother:who('fam-mother'),sister:who('fam-sister'),boy:who('boy-bust'),aunt:who('fam-aunt'),maid:who('fam-maid'),gard:who('fam-gardener')};
const WARM=[[[960,120,'rgba(255,214,150,.12)'],[960,1000,'rgba(120,50,60,.12)']]];
// somebody at the table: x middle, y where the drawing ends (behind the table), h how many pixels one unit is
const MID={father:490,mother:478,sister:480,boy:330,aunt:470},sit=(c,n,x,y,h,p,dir=1)=>{const e=FAM[n];if(!e)return;e.draw(c,p,q=>[x+(q[0]-(MID[n]||512))*h*dir,y+(q[1]-1468)*h],h);};
const BLISS=t=>sm(t,6.0,6.5);
function verandah(c,t){const CM=[968,506,1.23];cam(c,...CM);VW.back(c,t,{});const y=762,g=(n,x,s,seed,h=.288,o={})=>sit(s,n,x,y+(o.y||0),h,{...eating(t+seed*2.3,seed,{pace:o.pace||1}),...(o.p||{})},o.dir||1);
 const ask=sm(t,2.72,3.05)*(1-sm(t,4.95,5.35)),l=V.lip('boy',t),pull=T(0,[[4.05,.5,1,.93]])(t);
 lit(c,WARM,x=>{cam(x,...CM);g('father',300,x,1);g('mother',634,x,2,.280);
  // the boy points at his sister's bowl. she moves it away from him and does not look at him
  {const b0=eating(t+6.9,3),q=T(0,[[2.62,.5,1,.93],[4.9,.55,0,.95]])(t),h=1-sm(t,2.35,2.62)*(1-sm(t,5.5,5.8));if(FAM.boy)sit(x,'boy',962,y+8,.262,{...b0,eat:(b0.eat||0)*h,load:(b0.load||0)*h,point:cl(q),head:mix(b0.head||0,1.5*sin(t*3)*l[0]-2,cl(q)),chest:1.2*q,face:{...b0.face,chew:(b0.face.chew||0)*(1-cl(q)),lid:mix(b0.face.lid,S.blink(t,[4.7]),cl(q)),gaze:[mix(b0.face.gaze[0],.75,cl(q)),mix(b0.face.gaze[1],.15,cl(q))],smile:mix(b0.face.smile,1,cl(q)),open:Math.max((b0.face.open||0)*h,cl(q)*(.10+.75*l[0])),wide:l[1],brow:mix(b0.face.brow||0,.35,cl(q))}});}
  const e=eating(t+9.2,4);g('sister',1294,x,4,.262,{y:8,p:{hold:{x:64*pull,y:-6*pull,a:0},face:{...e.face,gaze:[mix(e.face.gaze[0],-.7,ask*(1-pull)),e.face.gaze[1]]},x:26*pull}});g('aunt',1630,x,5,.280);});
 cam(c,...CM);VW.front(c,t);}
// ---------------------------------------------------------------- B: along the faces. one after the other stops, eyes shut, the spoon in the mouth
const PAN=t=>mix(634,1200,sm(t,8.4,10.5));
function faces(c,t){const CM=[PAN(t),500,1.52];cam(c,...CM);VC.back(c,t);const L=[['father',226,.43,0,8.55],['mother',536,.42,0,8.85],['boy',778,.385,16,9.25],['sister',1106,.385,16,9.65],['aunt',1392,.42,0,10.05]];
 lit(c,WARM,x=>{cam(x,...CM);L.forEach(([n,X_,h,dy,t0],i)=>{const u=sm(t,t0-.42,t0),q=t<t0-.42?eating(t+i*1.7,i+11):u<1?{...EA.eat(u),nod:.3*(1-u)}:still(t,i);sit(x,n,X_,866+dy,h,q);});});
 cam(c,...CM);VC.front(c,t);}
// ---------------------------------------------------------------- B2: the people who carry the plates get some too
const crate=(c,x,y,w,h)=>{PO(c,'#c98f56',4,()=>c.rect(x,y,w,h));for(let i=1;i<3;i++)PO(c,null,3,()=>{c.moveTo(x,y+h*i/3);c.lineTo(x+w,y+h*i/3);});PO(c,'#a9713d',4,()=>c.rect(x+6,y,18,h));PO(c,'#a9713d',4,()=>c.rect(x+w-24,y,18,h));PO(c,'#e0ab72',4,()=>c.rect(x-6,y-14,w+12,16));};
function staff(c,t){const CM=[1090,712,1.62];cam(c,...CM);VW.back(c,t,{chairs:false});c.fillStyle='#f3d6b0';c.fillRect(0,905,1920,200);for(const y of[905,930,958,990,1028]){c.strokeStyle='#1a1512';c.lineWidth=2.6;c.beginPath();c.moveTo(0,y);c.lineTo(1920,y);c.stroke();}c.fillStyle='rgba(120,60,60,.13)';c.fillRect(0,905,1920,54);dark(c,806,1000,150,15);dark(c,1330,1004,130,14);const u=n=>sm(t,n-.42,n),p=(n,sd)=>t<n-.42?eating(t+sd,sd):t<n?{...EA.eat(u(n)),nod:.3*(1-u(n))}:still(t,sd);
 lit(c,WARM,x=>{cam(x,...CM);const h=.372,g=FAM.gard,m=FAM.maid;g.draw(x,p(11.0,7),q=>[812+(q[0]-512)*h,1006+(q[1]-1493)*h],h);crate(x,1214,868,176,136);m.draw(x,p(11.42,6),q=>[1326+(q[0]-470)*h,1010+(q[1]-1520)*h],h);});
 cam(c,...CM);S3.motes(c,t,{n:10,x0:500,x1:1700,y0:350,y1:950,a:.42,col:'255,244,206'});}
// ---------------------------------------------------------------- C: through the kitchen window. she hums, and cuts up more peaches
function peach(c,x,y,r,a=0,leaf=true){c.save();c.translate(x,y);c.rotate(a);const L=4.4;const O_=()=>{c.moveTo(0,-r*.86);c.bezierCurveTo(r*.5,-r*1.14,r*1.08,-r*.62,r*1.02,r*.08);c.bezierCurveTo(r*.96,r*.74,r*.42,r,0,r);c.bezierCurveTo(-r*.42,r,-r*.96,r*.74,-r*1.02,r*.08);c.bezierCurveTo(-r*1.08,-r*.62,-r*.5,-r*1.14,0,-r*.86);c.closePath();};
 c.beginPath();O_();c.fillStyle='#ffa62e';c.fill();c.save();c.clip();c.fillStyle='#f4663f';c.beginPath();c.moveTo(r*.62,-r*1.2);c.bezierCurveTo(-r*.05,-r*.2,r*.7,r*.1,-r*.06,r*1.1);c.lineTo(r*1.3,r*1.1);c.lineTo(r*1.3,-r*1.2);c.closePath();c.fill();c.restore();PO(c,null,L,O_);PO(c,null,L*.7,()=>{c.moveTo(0,-r*.86);c.quadraticCurveTo(-r*.42,-r*.4,-r*.30,r*.12);});
 if(leaf){PO(c,'#5ca52a',L*.8,()=>{c.moveTo(0,-r*.9);c.quadraticCurveTo(-r*.24,-r*1.5,-r*.95,-r*1.35);c.quadraticCurveTo(-r*.66,-r*.92,0,-r*.9);});}c.restore();}
function bowl(c,x,y,w){PO(c,'#dfe6ef',4.4,()=>{c.moveTo(x-w,y-w*.62);c.bezierCurveTo(x-w*.9,y-w*.1,x-w*.5,y,x-w*.34,y);c.lineTo(x+w*.34,y);c.bezierCurveTo(x+w*.5,y,x+w*.9,y-w*.1,x+w,y-w*.62);c.closePath();});c.strokeStyle='#5f7fb4';c.lineWidth=7;c.beginPath();c.moveTo(x-w*.93,y-w*.46);c.quadraticCurveTo(x,y-w*.40,x+w*.93,y-w*.46);c.stroke();}
// a peach cut in half, the red where the stone was
const half=(c,x,y,r,a)=>{c.save();c.translate(x,y);c.rotate(a);PO(c,'#e8502f',4.4,()=>c.ellipse(0,0,r,r*.96,0,0,7));c.fillStyle='#ffb51f';c.beginPath();c.ellipse(0,0,r*.84,r*.80,0,0,7);c.fill();c.fillStyle='#ff8415';c.strokeStyle='#d9391f';c.lineWidth=3.4;c.beginPath();c.ellipse(0,-r*.08,r*.40,r*.42,0,0,7);c.fill();c.stroke();c.restore();};
function onBench(c,t){// a bowl of whole ones on the left, the slices beside her, one lands now and then
 const f=838;c.fillStyle='rgba(90,40,10,.25)';for(const [x,w]of[[560,150],[1190,136]]){c.beginPath();c.ellipse(x+14,f+4,w,11,0,0,7);c.fill();}
 for(const [x,y,r,a,l]of[[548,668,44,-.12,1],[480,726,45,-.3,0],[648,728,45,.3,0],[564,734,47,.08,0]])peach(c,x,y,r,a,!!l);bowl(c,565,f,138);
 for(const [x,y,r,a]of[[1126,756,40,-.35],[1252,756,40,.3],[1188,742,44,0]])half(c,x,y,r,a);bowl(c,1190,f,122);}
const KN=t=>{const u=(t*1.35)%1;return sm(u,0,.62)-sm(u,.68,.98);};
function win(c,t){const CM=[960,560,1.12];cam(c,...CM);WN.back(c,t);const up=sm(t,13.95,14.15);
 S3.inside(c,WN.A.Y.hole,x0=>{lit(x0,[[[1455,390,'rgba(255,214,110,.16)'],[300,900,'rgba(96,40,60,.16)']]],x=>{cam(x,...CM);const k=KN(t);
   put(x,ma,X.p('mary',t,{pose:'peel',look:'down',lookTo:'front',lu:up,eyes:[[0,[.35,.9]],[14.0,[.4,.1]]],arm:{N:{u:-1.2*k,f:5*k-2}},head:2.6*sin(t*2.4)+1.5*up,chest:.8*sin(t*2.4-.5),face:{smile:.45+.35*up,brow:.18*sin(t*2.4)+.1}}),{x:880,y:1290,m:1010/1.72});});});
 cam(c,...CM);WN.front(c,t,{});S3.inside(c,WN.A.Y.hole,x=>onBench(x,t));}
// ---------------------------------------------------------------- D: the cloth. the same hand
const COLD=[[[0,300,'rgba(120,160,214,.20)'],[1900,900,'rgba(60,40,80,.14)']]];
const HL=S.art('handsmary'),stair=(c,t)=>{c.setTransform(1,0,0,1,0,0);const st=['#8a4f35','#a4603f'];c.fillStyle=st[0];c.fillRect(0,0,1920,1080);for(let i=0;i<5;i++){const y=60+i*230;c.fillStyle='#c98a5e';c.fillRect(0,y,1920,52);c.fillStyle='rgba(50,20,16,.32)';c.fillRect(0,y+52,1920,26);c.strokeStyle=INK;c.lineWidth=4;c.beginPath();c.moveTo(0,y);c.lineTo(1920,y);c.moveTo(0,y+52);c.lineTo(1920,y+52);c.stroke();}
 c.fillStyle='rgba(150,190,235,.14)';c.fillRect(0,0,1920,1080);};

const HT=S.art('handtake').layers.all,TNC=S.tinter([.95,.96,1]);gi.tint=TNC;
const draw=(c,A,W,tint=v=>v)=>{for(const [col,Q]of A){c.fillStyle=tint(col);c.beginPath();for(const q of Q){for(let i=0;i<q.length;i++){const p=W(q[i][0],q[i][1]);i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]);}c.closePath();}c.fill('evenodd');}};
// her hand (page 1536 x 1024, fingers to the left, more arm added on the right): the place between thumb and fingers at x,y, mirrored, turned by a. only 'thumb' is drawn over what she holds
const THUMB=[[150,330],[520,300],[560,330],[600,470],[470,478],[440,474],[330,492],[180,470]];
const handW=(x,y,k,a)=>{const A=a*Math.PI/180,co=cos(A)*k,si=sin(A)*k;return(u,v)=>{const p=-(u-330),q=v-505;return[x+p*co-q*si,y+p*si+q*co];};};
let HOLD=null;const cloth0=gi.cloth.bind(gi);
gi.cloth=function(){const c=gi.c,h=HOLD;if(h&&h.r>0)draw(c,HT,h.W,TNC);cloth0();if(h&&h.r>0){c.save();c.beginPath();THUMB.map(q=>h.W(...q)).forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();c.clip();draw(c,HT,h.W,TNC);c.restore();}};
const TURN=T(0,[[16.0,.62,1,.95]]),REACH=T(0,[[15.12,.62,1,.95],[16.78,.5,0,.95]]),AWAY=T(0,[[15.5,.42,1,.95],[16.72,.45,0,.95]]);
function clothShot(c,t){stair(c,t);const u=TURN(t),r=REACH(t),lift=AWAY(t),G={x:1040,y:2170,k:1.42},W=q=>[G.x+(q[0]-530)*G.k,G.y+(q[1]-1505)*G.k],up=sin(Math.PI*u);
 lit(c,COLD,x=>{x.setTransform(1,0,0,1,0,0);const rel=sm(t,16.6,16.95),p=X.p('girl',t,{pose:'sit',look:'down',cloth:{turn:u,y:-12*up},arm:{F:{f:-15*lift,u:-5*lift}},eyes:[[0,'rest'],[15.45,'mary'],[16.75,[-.3,.3]]],head:-1.5*rel+1.2*sin(t*1.1),face:{worry:.6-.35*rel,smile:-.35+.35*rel,brow:.25*sm(t,15.45,15.65)*(1-rel),lid:.20-.14*sm(t,15.45,15.65)*(1-sm(t,16.55,16.75))+.62*rel}});
  const q=gi.head?gi.head(400,196):[400,196],P=W([q[0],q[1]-12*up]);HOLD={r:r>.01?r:0,W:handW(mix(120,P[0],r),mix(-560,P[1],r),.40,56-8*up)};gi.draw(x,p,W,G.k);HOLD=null;});}
// ---------------------------------------------------------------- E: up to bed. the cupboard behind them is only a cupboard
const HM=[1152,628,1.25],hz=y=>HK.size(y)/1.72,WINTER=[[[80,200,'rgba(150,190,240,.13)'],[1700,900,'rgba(60,30,50,.15)']]];
const WAG=T(4,[[17.3,.3,-8],[17.62,.22,-1],[17.85,.25,-9],[18.6,.3,-4]]);
// back to bed: the spoon goes up, over her head, to where the stairs go
const UPST=T(0,[[17.36,.40,1,.93],[18.72,.45,.8,.95]]);
mp.g.poses.point.back[0].lim={u:[-34,8],f:[-26,16]};
function upstairs(c,t){const CM=HM;cam(c,...CM);HK.back(c,t,{});dark(c,1304,1048,140,14);
 lit(c,WINTER,x=>{cam(x,...CM);dark(x,1722,786,96,10,.3);const k=430/1440*1.02;gi.draw(x,X.p('girl',t,{pose:'sit',look:'down',cloth:{turn:1},eyes:[[0,'mary'],[17.75,'up'],[18.7,'mary']],head:-5*sm(t,17.75,17.95)*(1-sm(t,18.7,18.9)),face:{worry:.4,smile:-.15,lid:.12}}),q=>[1740+(q[0]-530)*k,800+(q[1]-1505)*k],k);
  put(x,mp,X.p('mary',t,{pose:'point',eyes:[[0,'girl'],[17.42,'up'],[18.25,'girl']],arm:{F:{f:.8*WAG(t)-4*UPST(t),u:-6-24*UPST(t)}},head:-2*sm(t,17.55,17.7)*(1-sm(t,18.1,18.3)),face:{smile:.35,brow:.4,worry:.55}}),{x:1272,y:1046,m:hz(1040)*.93});});
 cam(c,...CM);HK.front(c,t,{table:true});}
// ---------------------------------------------------------------- F, G: where the cupboard was
const desIn=(x,t,o={})=>{const d=t<21?0:0;put(x,ds,X.p('des',t,{pose:'hathold',look:'bare',hold:{a:2.5*sin(t*1.3),x:3*sin(t*2.1),y:0},eyes:[[0,'mary'],[20.9,[-.8,-.1]],[21.8,[.2,-.8]],[22.7,'mary'],[25.0,[.55,.95]],[25.9,'mary'],[26.9,[.55,.95]],[27.6,'mary']],face:{worry:.5,smile:.35,brow:.3*sm(t,27.7,27.9)*(1-sm(t,29,29.2))},...o}),{x:1026,y:838,m:hz(842)*.9});void d;};
const maryAt=(x,t,p={})=>put(x,ma,X.p('mary',t,{pose:'hips',eyes:[[0,'des'],[22.0,[.9,.6]],[22.8,'des'],[25.1,[.9,.5]],[26.0,'des']],face:{smile:-.25+.2*sm(t,28.4,28.8),brow:.35+.45*sm(t,28.55,28.8),worry:-.15},...p}),{x:1346,y:1000,m:hz(1000)*.97,dir:-1});
function doorShot(CM){return(c,t)=>{cam(c,...CM);HK.back(c,t,{door:true,out:x=>desIn(x,t)});dark(c,1352,1002,120,13);lit(c,WINTER,x=>{cam(x,...CM);maryAt(x,t);});cam(c,...CM);HK.front(c,t,{table:true});};}
const doorA=doorShot([960,540,1]),doorB=doorShot([1200,560,1.86]);
// ---------------------------------------------------------------- H: the title, over the bowl
require('@napi-rs/canvas').GlobalFonts.registerFromPath(__dirname+'/art/im-fell-double-pica.ttf','Fell');
function title(c,t){const CM=[520,560,1.9];cam(c,...CM);HK.back(c,t,{steam:0});HK.front(c,t,{table:true});c.setTransform(1,0,0,1,0,0);c.fillStyle=`rgba(18,14,24,${.30+.34*sm(t,29.22,29.6)})`;c.fillRect(0,0,1920,1080);
 const wd=c.createLinearGradient(0,880,0,1080);wd.addColorStop(0,'#6d3f2a');wd.addColorStop(1,'#4a2a1e');c.fillStyle=wd;c.fillRect(0,900,1920,180);c.strokeStyle='#120c0c';c.lineWidth=6;c.beginPath();c.moveTo(0,900);c.lineTo(1920,900);c.stroke();c.lineWidth=3;c.strokeStyle='rgba(18,10,10,.55)';for(const y of[956,1022]){c.beginPath();c.moveTo(0,y);c.lineTo(1920,y);c.stroke();}
 dessert(c,{x:372,y:990,w:470,lw:6.4,shadow:'rgba(10,6,14,.5)'});
 const w=(s,y,z,col,a)=>{if(a<=0)return;c.globalAlpha=a;c.font=`${z}px Fell`;c.textAlign='center';c.textBaseline='alphabetic';c.fillStyle='rgba(12,9,10,.6)';c.fillText(s,1244,y+5);c.fillStyle=col;c.fillText(s,1240,y);c.globalAlpha=1;c.textAlign='left';};
 w('Des & Mate',390,60,'#f0be6e',sm(t,29.3,29.6));w('THE COOK WHO',540,128,'#f3ead6',sm(t,29.6,29.9));w('NEVER GOT SICK',690,128,'#f3ead6',sm(t,30.1,30.4));}
const SHOTS=[black,verandah,faces,staff,win,clothShot,upstairs,doorA,doorB,title];
const {words}=require('./ep3s11');
function frame(c,t){const f=SHOTS[shot(t)];if(f)f(c,t);if(t>1.1&&t<5.1)words(c,t,1.35,4.9,'Oyster Bay, New York, 1906');if(t>15.02&&t<19.62)words(c,t,15.2,19.4,'Six months later. Another house.');if(f){}else{c.setTransform(1,0,0,1,0,0);c.fillStyle='#333';c.fillRect(0,0,1920,1080);}}
module.exports={frame,END,wav:V.wav};if(require.main===module)S.run(module.exports);
