// Episode 3, scene 12: The island. An ambulance that rocks; a cottage, a woman and a dog; a laundry; a hospital kitchen in 1915 and a name on a hook; two beds; and twenty-three years at a window. Nobody of the crew is in the picture, Mate tells it
const E=require('./ep3'),{cam,cl,mix,sm,sin,cos,K:T,lit,put}={...E,lit:require('./light').lit},S=require('./stage'),X12=require('./ep3s12'),{words,maryBag}=require('./ep3s11');
const L=require('./places/later'),S3=require('./set3'),{Art3}=S3;const NY=L.ny(),IS=L.island(),LA=L.laundry(),HO=L.hospital(),BE=L.beds();
IS.E=new Art3('island3T');IS.L=new Art3('islandlT');LA.A=new Art3('laundry3T');HO.A=new Art3('hosp15T');
const {maryDress}=require('./people/marydress'),{maryLaundry}=require('./people/marylaundry'),{maryCook,stir}=require('./people/marycook'),{maryOld}=require('./people/maryold'),{boss,drop}=require('./people/boss'),{cleaner,laugh}=require('./people/cleaner'),{porter}=require('./people/porter'),MB=require('./people/marybust');
const md=maryDress(),mg=maryDress(),mh=maryBag(),ml=maryLaundry(),mc=maryCook(),mo=maryOld(),bo=boss(),cl_=cleaner(),po=porter(),hm=X12.handsMary();
const TN=S.tinter([.93,.94,1.03]),TI=S.tinter([.89,.91,.975]),TL=S.tinter([.965,.945,.95]),TH=S.tinter([1,.985,.95]),TK=S.tinter([1,.955,.86]);
md.tint=mh.tint=TI;ml.tint=bo.tint=TL;hm.base=TL;cl_.tint=po.tint=TH;mc.tint=TK;mo.tint=S.tinter([.96,.90,.84]);
// thirty years later the red hair is grey
mg.tint=(()=>{const h=c=>{const [r,g,b]=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));return c[0]==='#'&&r>150&&g>80&&g<175&&b<100&&r-b>85;},M={};return c=>M[c]||(M[c]=TI(h(c)?(parseInt(c.slice(1,3),16)>205?'#d8d2ca':'#aca59e'):c));})();
const END=62.93,X=E.cast('M12',{mary:ml,boss:bo,cleaner:cl_,porter:po},{gz:{mary:{boss:[.75,-.55],rest:[.6,.55]},boss:{mary:[-.7,.45],rest:[-.6,.4]},cleaner:{porter:[.7,.05],rest:[.6,.1]},porter:{cleaner:[-.7,.1],rest:[-.6,.1]}}}),V=X.V;
//         A street B island  C let go D pay  E any good F hands G corridor H two talk I she hears J hook   K beds  L alone  M window
const CUT=[0,6.66,12.12,16.53,21.25,23.85,25.76,30.3,34.98,37.23,41.87,46.62,52.45],shot=t=>{let i=0;while(i+1<CUT.length&&t>=CUT[i+1]-1e-6)i++;return i;};
const shade=(c,x,y,rx,ry=rx*.13,a=.26,col='52,30,40')=>{c.fillStyle=`rgba(${col},${a})`;c.beginPath();c.ellipse(x,y,rx,ry,0,0,7);c.fill();};
// ---------------------------------------------------------------- the ambulance
const SIT=4.12;
function street(c,t){const CM=[960,548,1.03];cam(c,...CM);NY.back(c,t);
  // it rocks: five policemen and a cook. then Doctor Baker sits down
  const w=1-sm(t,SIT-.02,SIT+.12),v=t-SIT,b=v>0?Math.exp(-v*3.4)*cos(v*12.5)*sm(v,-.02,.14):0,late=.35*sm(t,SIT+.9,SIT+1.3)*Math.pow(Math.max(0,sin((t-SIT)*2.6)),3);
  const a=w*(1.9*sin(t*8.1)+.8*sin(t*13.3+1))+(v>0?1.5*b:0)+late*sin(t*11),y=w*-5*Math.abs(sin(t*8.1+.7))+(v>0?13*b:0)+2.5*sm(v,0,.14);
  const jolt=w*Math.max(0,sin(t*4.05+.4)),look=sm(t,.5,.8);
  cam(c,...CM);const r=X12.ambulance(c,{x:372,y:914,k:.93,t,p:{t,a,y,turn:.14,swing:-a*2.4+4*sin(t*3)*w,snow:1},inside:B=>X12.inside(B,t,SIT),
   near:{t,breath:.5+.5*sin(t*1.5),head:-5*look+2.2*sin(t*1.1)-2.5*jolt+3.5*sm(t,5.0,5.5),ears:.25+.6*look*(.6+.4*jolt)-.5*sm(t,5.0,5.4),eye:[mix(.3,-1,look)+.9*sm(t,5.6,5.8),.15],lid:X.p('boss',t).face.lid,tail:7*sin(t*1.7)+5*sin(t*2.9)},
   far:{t,breath:.5+.5*sin(t*1.3+1),head:3+2*sin(t*.9+2)-5*sm(t,1.5,1.9)+5*sm(t,4.9,5.4),ears:.2+.6*sm(t,1.45,1.6)-.5*sm(t,4.8,5.2),eye:[mix(.4,-1,sm(t,1.45,1.6))+1.1*sm(t,5.2,5.4),.1],lid:X.p('cleaner',t).face.lid,tail:0},
   drv:{breath:.5+.5*sin(t*1.4),head:2.2*sin(t*1.9)*w-3*sm(t,SIT,SIT+.15)+3*sm(t,SIT+.6,SIT+1),hx:3*sin(t*8.1)*w,face:{gaze:[-1+1.2*sm(t,5.1,5.25),.1-.5*sm(t,5.1,5.25)],lid:X.p('porter',t).face.lid,worry:.7,brow:.5*sm(t,SIT,SIT+.12)-.3*sm(t,SIT+.9,SIT+1.2),smile:-.5}}},TN);
  S3.glow(c,...r.lamp,120,.22+.03*sin(t*7),'255,206,110');
  // breath of the horses
  for(const [n,ph]of[[r.noseF,1.1],[r.noseN,0]])for(let i=0;i<2;i++){const u=((t*.42+ph+i*.5)%1),al=.5*sin(Math.PI*u)*(1-u*.4);c.fillStyle=`rgba(255,255,255,${al.toFixed(3)})`;c.beginPath();c.ellipse(n[0]+14+46*u,n[1]+6-10*u,8+20*u,5+11*u,-.2,0,7);c.fill();}
  cam(c,...CM);NY.front(c,t);words(c,t,.3,3.7,'New York, 1907');}
// ---------------------------------------------------------------- the island. L_ the grey light from the water
const LI=[[[1920,300,'rgba(214,224,246,.12)'],[0,900,'rgba(40,38,70,.14)']]],mi=y=>IS.size(y)/1.7;
const LOOK=pl=>pl;void LOOK;
const ISL={x:640,y:886};
function island(c,t){const CM=[806,606,1.24],y=ISL.y,m=mi(y);cam(c,...CM);IS.back(c,t,{city:0});cam(c,...CM);shade(c,ISL.x+6,y-2,54,7,.24);shade(c,ISL.x+110,y+4,34,5,.22);
  const up=sm(t,9.0,9.3)-sm(t,10.6,10.9);lit(c,LI,x=>{cam(x,...CM);put(x,md,X.p('mary',t,{pose:'fold',eyes:[[0,[.9,-.05]],[8.95,[.75,.9]],[10.55,[.95,-.05]]],face:{open:0,wide:0,worry:.7,smile:-.3},head:4*up-1.5*sm(t,11,11.3),hy:0}),{...ISL,m,mu:855});
   X12.dog(X12.pen(x,.78,TI,p=>[ISL.x+112+p[0]*.78,y+6+p[1]*.78]),{head:-9+7*(1-sm(t,8.2,8.5))-5*up,ear:3*sin(t*1.3)+16*Math.pow(Math.max(0,sin(t*.9+1)),14),wag:10*sin(t*9)*up,lid:X.p('boss',t+3).face.lid});});IS.front(c,t);words(c,t,6.95,11.6,'North Brother Island, New York');}
function letgo(c,t){const CM=[872,684,1.98],y=920,m=mi(y);cam(c,...CM);IS.back(c,t,{city:0});cam(c,...CM);shade(c,680,y-2,64,9,.24);shade(c,832,y+8,40,6,.22);const dn=sm(t,14.35,14.75)-sm(t,15.5,15.75);
  lit(c,LI,x=>{cam(x,...CM);put(x,mh,X.p('mary',t,{pose:'bag',swing:1.1*sin(t*.9),eyes:[[0,[.95,-.12]],[14.3,[.7,.95]],[15.45,[-.75,-.05]],[16.1,[.9,-.1]]],face:{open:0,wide:0,worry:.55,brow:.15*sm(t,15.4,15.6),smile:-.15+.3*dn},head:3.5*dn-1.5*sm(t,15.45,15.7)}),{x:676,y,m,mu:855});
   X12.dog(X12.pen(x,.86,TI,p=>[832+p[0]*-.86,y+10+p[1]*.86]),{head:-10-6*dn,ear:2.5*sin(t*1.3)+12*dn,wag:14*sin(t*11)*(.25+.75*dn),lid:X.p('boss',t+5).face.lid});});}
// ---------------------------------------------------------------- the laundry. coins into a wet hand
const LL=[[[0,200,'rgba(236,240,255,.10)'],[1500,1000,'rgba(60,30,34,.16)']]],MM={x:352,y:1078,m:438,mu:838},BB={y:1040,m:436,mu:845};
const DROPS=[17.35,18.15,20.95,22.62];
function pay(c,t,CM){cam(c,...CM);LA.back(c,t,{counter:false});const hit=DROPS.reduce((s,q)=>s+(t>q+.26?Math.exp(-(t-q-.26)*9)*sin((t-q-.26)*22):0),0),up=sm(t,19.15,19.5)-sm(t,20.75,21.0)+sm(t,21.5,21.8)-sm(t,22.45,22.65)+sm(t,23.1,23.35);
  const pm=X.p('mary',t,{pose:'pay',eyes:[[0,[.75,.6]],[19.1,'boss'],[20.75,[.75,.6]],[21.45,'boss'],[22.45,[.75,.6]],[23.05,'boss']],face:{worry:.6,smile:-.4,lid:.05},head:3-7*up,hy:-2*up,arm:{F:{u:2.2*hit,f:1.4*hit}}}),h=q=>DROPS.reduce((s,d)=>s+(Math.abs(t-d+q)<.5?1:0),0);void h;
  cam(c,...CM);shade(c,900,1034,110,14,.3);
  lit(c,LL,x=>{cam(x,...CM);const A=put(x,ml,pm,MM);const palm=A.T(ml.held.F(845,590));cam(x,...CM);const o={...BB,x:palm[0]+(610-108)*BB.m/BB.mu-4},iv=E.at(bo,o).inv(palm);
   // the whole tub stands in front of her, then her arm once more, going into the water
   LA.A.tint=TL;LA.tub(x);LA.A.tint=v=>v;ml.set(x,A.T,A.s);{const w=A.inv([0,742])[1];ml.within([[0,300],[600,300],[600,w],[0,w]],(u,v)=>[u,v],()=>ml.armDraw(ml.g.poses.pay.front[0],'pay',pm,ml.body,0,.5));const f=A.T([276,w]);X12.foam(x,f[0],f[1],1,t,TL);}
   const lie=[[-10,6],[14,2],[2,-5],[-20,-4]],coins=DROPS.map((d,i)=>{if(t<d)return null;const to=[iv[0]+lie[i][0],iv[1]+lie[i][1]-2],u=(t-d)/.26;return u<1?drop(u,to):{x:to[0],y:to[1],a:38,k:.3};}).filter(Boolean);
   const giv=DROPS.reduce((s,d)=>s+sm(t,d-.3,d-.06)*(1-sm(t,d+.12,d+.5)),0);
   put(x,bo,X.p('boss',t,{pose:'pay',coins,eyes:[[0,[-.75,.6]],[18.75,'mary'],[20.7,[-.75,.6]],[21.4,'mary'],[22.45,[-.75,.6]],[22.85,'mary']],face:{smile:-.3},head:-1.5*sm(t,18.7,19)+1.5*sm(t,20.6,20.9),arm:{N:{u:-3.4+3.4*giv,f:3*giv}}}),o);});
  cam(c,...CM);LA.front(c,t,{counter:false});}
const C1=[644,618,1.5],C2=[646,506,2.15];
function hands(c,t){const CM=[560,430,1.7];cam(c,...CM);LA.back(c,t,{tub:false,counter:false});c.setTransform(1,0,0,1,0,0);const g=sm(t,24.15,24.7),z=.8*sin(t*1.5);
  lit(c,LL,x=>{x.setTransform(1,0,0,1,0,0);const P=X.p('mary',t,{pose:'hands',eyes:[[0,[.55,.75]],[24.55,[-.35,.85]],[25.3,[.1,.9]]],arm:{N:{u:-2.5*g+z,f:3*g,y:-10*g},F:{u:-1.2*z,f:0,y:-4+6*g}},head:1.5+1.5*sm(t,24.4,24.8),face:{open:0,wide:0,worry:.75,smile:-.5,lid:.10}});
   put(x,hm,P,{x:930,y:1276,m:1240,mu:1508,mid:490,sole:1384});const h=hm.held.F,A=E.at(hm,{x:930,y:1276,m:1240,mu:1508,mid:490,sole:1384}),q=X12.pen(x,A.s,TL,p=>A.T(h(...p)));for(const [a,b,r]of[[738,952,-8],[772,944,6],[752,936,-4],[790,956,10]])X12.coin(q,a,b,r);});
  c.setTransform(1,0,0,1,0,0);S3.steam(c,360,1060,t,3.0,.9,{w:130,n:5,h:150,v:.18});S3.steam(c,1560,1060,t+2,3.0,.9,{w:130,n:5,h:150,v:.18});}
// ---------------------------------------------------------------- the hospital
// the lamp hangs a little higher here, or it sits on the porter's head
{const tn=HO.A.turn.bind(HO.A);HO.A.turn=(c,k,o,a)=>{c.save();if(k==='lamp')c.translate(0,-70);tn(c,k,o,a);c.restore();};}
const LH=[[[1920,200,'rgba(255,250,226,.12)'],[300,1000,'rgba(70,40,52,.14)']]],mhp=y=>HO.size(y)/1.7,CLN={x:868,y:984,mu:872},POR={x:1240,y:1000,mu:852},CK={x:520,y:752,m:306,mu:862,dir:-1};
const stop=t=>1-sm(t,34.72,34.98);
let PH=0;const cookP=(t,x={})=>{const k=stop(t);void PH;return X.p('mary',t,{pose:'stir',arm:stir(Math.min(t,34.98),k),face:{open:0,wide:0,worry:.5+.6*(1-k),smile:-.35,lid:0,brow:.35*(1-k)},eyes:[[0,[.4,.5]],[27.9,[.2,.55]],[34.78,[-.8,.0]]],head:3.5*k-1*(1-k),...x});};
// the top of the stove comes towards us, so that the pan stands on it
function hob(x){const I='#1a1512',P=(f,w,Q)=>{x.beginPath();Q.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.closePath();x.fillStyle=TK(f);x.fill();if(w){x.strokeStyle=I;x.lineWidth=w;x.lineJoin='round';x.stroke();}};
 P('#4d474a',2.4,[[84,478],[448,478],[470,514],[60,514]]);P('#332e32',2.4,[[60,514],[470,514],[470,526],[60,526]]);x.fillStyle='rgba(255,220,190,.16)';x.fillRect(64,511,402,2.6);for(const X_ of[200,404]){x.beginPath();x.ellipse(X_,497,64,13,0,0,7);x.fillStyle=TK('#2a2629');x.fill();x.strokeStyle=I;x.lineWidth=2;x.stroke();}}
function cook(x,t,CM){cam(x,...CM);const q=CK,f=CM[2];void f;hob(x);X12.pot(x,404,497,104,50,TK,'back',2.4);lit(x,[[[300,300,'rgba(255,214,140,.14)'],[900,900,'rgba(80,30,20,.12)']]],y=>{cam(y,...CM);put(y,mc,cookP(t),q);});cam(x,...CM);X12.pot(x,404,497,104,50,TK,'front',2.4);S3.steam(x,404,444,t,1.0,.8,{w:46,n:4});}
const laughK=(t,a)=>sm(t,a,a+.25);
function corridor(c,t,CM,o={}){cam(c,...CM);HO.back(c,t,{steam:0,out:x=>{X12.hook(x,634,384,.56,TK,{sway:.5*sin(t*.7)});cook(x,t,CM);cam(x,...CM);}});cam(c,...CM);shade(c,CLN.x+10,CLN.y-4,96,12,.2,'90,56,50');shade(c,POR.x+150,POR.y-2,300,17,.18,'90,56,50');
  const k1=laughK(t,34.62)*.9,k2=laughK(t,35.05),l1=laugh(t,k1),l2=laugh(t+.13,k2);
  lit(c,LH,x=>{cam(x,...CM);const m1=mhp(CLN.y),m2=mhp(POR.y),pp=X.p('porter',t,{pose:'push',eyes:[[0,'cleaner'],[27.9,[-.4,.5]],[30.7,'cleaner']],chest:l2.chest,head:l2.head-2*sm(t,33,33.3)*(1-k2),breath:l2.breath,face:{open:l2.open*k2,smile:.35+.2*k2,laugh:k2>.6?1:0,worry:-.1,brow:.35*(sm(t,33.0,33.2)-sm(t,34.4,34.7))}}),A=E.at(po,{...POR,m:m2});
   X12.trolley(x,A.T,A.s,TH);po.draw(x,pp,A.T,A.s);X12.trolleyBar(x,A.T,A.s,TH);
   put(x,cl_,X.p('cleaner',t,{pose:'lean',mop:.5*sin(t*.8),eyes:[[0,'porter'],[29.2,[.4,.6]],[30.5,'porter'],[31.9,[.75,.35]],[32.9,'porter']],chest:l1.chest,head:l1.head+2*sm(t,30.6,30.9)*(1-k1),breath:l1.breath,face:{lid:.36*(1-.4*sm(t,33.2,33.5)),open:l1.open*k1,smile:.3+.3*k1,brow:-.1}}),{...CLN,m:m1});});
  cam(c,...CM);HO.front(c,t);if(o.words){words(c,t,26.0,30.1,'Sloane Hospital for Women',{size:58,y:950});words(c,t,26.0,30.1,'New York, 1915',{size:58,y:1018});}}
// ---------------------------------------------------------------- a name on a hook
function name(c,t){c.setTransform(1,0,0,1,0,0);X12.kitchenWall(c,v=>v);X12.pot(c,258,1150,420,232,TK,'back',7);X12.hook(c,1330,452,2.32,TK,{sway:.45*sin(t*.8)});
  const e=sm(t,40.3,40.55);lit(c,[[[200,300,'rgba(255,226,160,.12)'],[1700,900,'rgba(90,34,20,.16)']]],x=>{x.setTransform(1,0,0,1,0,0);put(x,mc,X.p('mary',t,{pose:'stir',arm:{F:{x:2*sin(t*.8),y:2*cos(t*.7)}},eyes:[[0,[-.75,.1]],[38.95,[-.55,.05]],[40.3,[.3,.05]]],face:{open:0,wide:0,worry:1.05,smile:-.5,brow:.15*e},head:-1.5+2.5*e}),{x:700,y:2010,m:1120,mu:862,dir:-1});});c.setTransform(1,0,0,1,0,0);X12.pot(c,258,1150,420,232,TK,'front',7);S3.steam(c,250,900,t,2.6,.7,{w:120,n:4,h:120,v:.2});
  S3.motes(c,t,{n:10,x0:300,x1:1700,y0:100,y1:1000,a:.3,col:'255,238,190'});}
function beds(c,t){cam(c,1031,566,1.085);BE.back(c,t);cam(c,1031,566,1.085);X12.curtains(c,t,v=>v);BE.front(c,t);}
// ---------------------------------------------------------------- the island again. no dog
const CITY=T(0,[[49.9,1.7,.30,.97],[53.0,1.9,.64,.97],[57.2,2.0,1,.97]]),DUSK=t=>.10*sm(t,46,52)+.34*sm(t,52.6,56.5)+.56*sm(t,56.8,60.2);
function alone(c,t){const CM=[806,606,1.24],y=ISL.y,m=mi(y);cam(c,...CM);IS.back(c,t,{late:true,city:CITY(t)});cam(c,...CM);shade(c,ISL.x+6,y-2,54,7,.24);
  lit(c,LI,x=>{cam(x,...CM);put(x,mg,X.p('mary',t,{pose:'fold',eyes:[[0,[.9,-.05]],[48.0,[.75,.9]],[49.5,[.95,-.1]]],face:{open:0,wide:0,worry:.75,smile:-.4,lid:.05},head:4*(sm(t,48.0,48.4)-sm(t,49.5,49.9)),chest:1.2}),{...ISL,m,mu:855});});}
const OM={x:322,y:862,m:700,mu:1300,mid:480,sole:1330};
function windowOld(c,t){const CM=[960,540,1],g=CITY(t),n=DUSK(t),lt=sm(t,56.9,61.2);cam(c,...CM);IS.back(c,t,{late:true,city:g,smoke:0});
  // evening comes over the water
  c.setTransform(1,0,0,1,0,0);const q=c.createLinearGradient(0,0,0,1080);q.addColorStop(0,`rgba(34,32,92,${(.70*n).toFixed(3)})`);q.addColorStop(.44,`rgba(150,74,112,${(.42*n).toFixed(3)})`);q.addColorStop(.48,`rgba(44,42,100,${(.60*n).toFixed(3)})`);q.addColorStop(1,`rgba(20,22,66,${(.74*n).toFixed(3)})`);c.fillStyle=q;c.fillRect(0,0,1920,1080);X12.cityLights(c,t,IS.L.Y.towers,g,lt);
  X12.room35(c,t,n);const [a,b,d,e]=X12.WIN;S3.inside(c,[[a-4,b-4],[d+4,b-4],[d+4,e+4],[a-4,e+4]],x=>lit(x,[[[100,300,`rgba(255,210,130,${.08+.10*n})`],[760,700,`rgba(30,30,84,${.10+.26*n})`]]],y=>{y.setTransform(1,0,0,1,0,0);put(y,mo,X.p('mary',t,{pose:'glass',eyes:[[0,[.75,-.05]],[53.1,[.8,-.3]],[55.2,[.7,.05]],[57.4,[.8,-.35]],[59.9,[.65,-.1]]],face:{open:0,wide:0,worry:.6,smile:-.12+.10*sm(t,58,60),lid:.04},head:-1.5*sm(t,53.1,53.7)+1.5*sm(t,55.2,55.8)-2*sm(t,57.4,58.2)+1*sm(t,59.9,60.6)}),OM);}));
  c.setTransform(1,0,0,1,0,0);X12.glass(c,t);const W=S.tinter([mix(.93,.52,n),mix(.93,.52,n),mix(.98,.74,n)]);X12.cottageWall(c,t,W,n);}
const SH=[street,island,letgo,(c,t)=>pay(c,t,C1),(c,t)=>pay(c,t,C2),hands,(c,t)=>corridor(c,t,[960,560,1.04],{words:1}),(c,t)=>corridor(c,t,[966,560,1.36]),(c,t)=>corridor(c,t,[640,474,2.1]),name,beds,alone,windowOld];
function frame(c,t){SH[shot(t)](c,t);}
module.exports={frame,END,wav:V.wav};if(require.main===module)S.run(module.exports);
