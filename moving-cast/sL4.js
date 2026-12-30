// Episode 2 scene 4, The brewery. Right beside the pump. Steam, barrels, enormous pink healthy men
const S=require('./stage'),B=require('./brewery'),{arm,stride,aim}=require('./lonacts');const {cam,put,inv,stand,trk,blink,cl,mix,sm,rot,sin,cos}=S;
const V=S.talk('L4'),END=25.8;V.END=END;Object.assign(S.SOLE,{snow:1965,white:1745,brewer:1692,brewer2:1692,brewer3:1692,brewer4:1692});Object.assign(S.MID,{snow:650,white:650,brewer:640,brewer2:640,brewer3:640,brewer4:640});
const A=require('./acting')(S,V,{light:[.97,.915,.85],shade:'rgba(26,18,20,.36)'});const {des,br}=A;
const snow=S.make('snow'),white=S.make('white'),boss=S.make('brewer'),gin=S.make('brewer2'),old=S.make('brewer3'),stir=S.make('brewer4');for(const f of[snow,white,boss,old])f.tint=A.TI;const FAR=S.tinter([.90,.83,.77]);for(const f of[gin,stir])f.tint=FAR;
const CUT=[2.3,5.1,5.1,14.8,20.3],GY={des:1004,jay:992,snow:994,white:984,boss:1002},SZ={des:.30,jay:.262,snow:.285,white:.325,boss:.41};
const BL=k=>{const a=[];let x=.7+k*.77;while(x<END){a.push(x);x+=2.2+1.7*Math.abs(sin(x*3.1+k));}return a;},bl={snow:BL(1),white:BL(2.2),boss:BL(3.1),gin:BL(4.3),old:BL(5.2),stir:BL(6.4)};
// eyes go to whoever is talking (map: speaker -> [x,y]); extra = [t, x, y] for looks between lines
const eyes=(map,first,extra=[])=>{const E=V.lines.filter(q=>map[q.who]).map(q=>[q.t-.08,...map[q.who]]).concat(extra).sort((a,b)=>a[0]-b[0]);const X=trk(first[0],E.map(e=>[e[0],.13,e[1]])),Y=trk(first[1],E.map(e=>[e[0],.13,e[2]]));return t=>[X(t),Y(t)];};
// ------------------------------------------------ walking in (gait.js): [who, how far they come, when the last foot is down, which foot first, where the feet stand]
const WI={white:stride(white,{from:2300,t1:1.86,step:350,dt:.37,first:'N',f:4,n:-4}),jayden:stride(A.jay,{from:2500,t1:1.74,step:340,dt:.36,first:'F',f:6,n:-6}),snow:stride(snow,{from:2560,t1:1.98,step:370,dt:.38,first:'F',f:4,n:-4}),des:stride(des,{from:2540,t1:1.80,step:370,dt:.37,first:'N',f:14,n:-10})};
// ------------------------------------------------ the brewers at work, further back
const hd=t=>Math.max(0,sin(t));
// he strolls past with his own pint
let RW=null;function rollMan(c,t,o){const s=o.s||.33,y=o.y||898,d=o.x1>o.x0?1:-1,L=Math.abs(o.x1-o.x0);RW=RW||stride(gin,{from:L/s,t1:o.t1,step:270,dt:(o.t1-o.t0)/(Math.ceil(L/s/270)+1),air:.40});const r=94,at={x:o.x1,y,s,dir:d},p={x:0,y:0,hip:0,chest:3,sh:0,head:2+2*sin(t*1.3),legs:null,belly:3*sin(t*5),coat:0,armN:{},armF:{u:1.5*sin(t*2),f:2*sin(t*2.6),h:2*sin(t*2.6)}};
  RW.dress(p,t,{F:false});const bx=at.x+d*p.x*s+d*236,turn=bx/r;p.face={open:0,smile:.8,lid:blink(t,bl.gin),gaze:[.9,.3],brow:.2};A.person(c,gin,'brewer2',p,at);}   // the barrel that rolled along by itself is out: rolling one needs a drawing of him bending to it
// both his hands on one long pole (30 Dec, brewer-stir.png): the pole turns about a point in the mash, the two fists are put on it, wherever it is
const PG={F:[994,545],N:[868,937],a:17.7,b:[1015,1270]};      // where the pole goes through each fist, and its lean, in the drawing; b: the point it turns about
stir.onGrip=(F,p)=>{const a=p.pole*S.R,u=k=>[PG.b[0]+p.px+sin(a)*k,PG.b[1]-cos(a)*k];for(const [w,k]of[[27,'#1a1512'],[17,'#9a6a3e']])F.line([u(930),u(-250)],(x,y)=>[x,y],w,k==='#1a1512'?k:FAR(k));};
function stirMan(c,t,x=1062,y=815){const s=.262,at={x,y,s,dir:-1},q=t*2.35,p={x:8*sin(q),y:3,hip:1,chest:8+3*sin(q),sh:0,head:5+2*sin(q+.6),legs:stand(stir),belly:3*sin(q),coat:.12*sin(q),pole:-5+7*cos(q),px:10*cos(q)};p.armN={};p.armF={};
  const a=p.pole*S.R,g=k=>[PG.b[0]+p.px+sin(a)*k,PG.b[1]-cos(a)*k],h=p.pole-PG.a;for(const [k,v,W,d]of[['F','stirF',[1024,640],715+10*sin(q)],['N','stirN',[800,945],318+10*sin(q)]]){const o=rot([W[0]-PG[k][0],W[1]-PG[k][1]],[0,0],h),G=g(d),z=aim(stir,{...p,armN:{},armF:{}},k,v,[G[0]+o[0],G[1]+o[1]],h);p['arm'+k]={v,u:z[0],f:z[1],h:z[2]};}
  p.face={smile:.8,lid:blink(t,bl.stir),gaze:[.6,.8],brow:.1};
  const tx=x-104,ty=y+13;B.tub(c,tx,ty,.80,t,'back');A.person(c,stir,'brewer4',p,at);B.tub(c,tx,ty,.80,t,'front');B.steam(c,t,tx,ty-100,{h:190,w:15,n:7,sp:.17,lean:24,a:.17,seed:41,col:'240,222,196'});}
function oldMan(c,t,at,o={}){const l=.5+.5*sin(t*.9),ha=o.laugh?o.laugh(t):0,j=ha*sin(t*15);const p={x:0,y:ha*2,hip:0,chest:-1+br(t,1,.7)-ha*4+j*.7,sh:br(t,1,2)+ha*(4+4*sin(t*15)),head:2-ha*7+2*sin(t*.7),legs:stand(old,{f:4,n:-4}),belly:br(t,1,1.5)+j*4};const up=o.up?o.up(t):0;p.armF={w:[1050+8*sin(t*.8)-30*up,700-96*up+6*sin(t*1.1)],h:-4*up+2*sin(t*1.1)};p.armN={u:-3*ha+j,f:-6*ha+2*j,h:-6*ha+2*j};p.face={open:ha*.55*(.7+.3*sin(t*15)),wide:.6,smile:.9,lid:Math.max(ha*.75,blink(t,bl.old)),gaze:o.gaze||[.6,.2],brow:.2+ha*.4};A.person(c,old,'brewer3',p,at);}
// ------------------------------------------------ the boss
const bH=trk(0,[[5.6,.6,3],[7.55,.4,-6],[8.15,.25,4],[8.9,.5,1],[9.6,.4,4],[11.5,.5,2],[12.2,.3,-5],[12.95,.4,4],[14.2,.5,-3],[17.3,.35,6],[17.9,.4,3]]),bC=trk(0,[[7.55,.5,-2],[8.2,.4,2],[12.2,.35,-3],[13.1,.5,2],[14.1,.4,-3],[17.3,.5,4]]),bUp=trk(0,[[12.75,.5,.62,.72],[14.6,.7,.2],[17.6,.5,.4]]),bLa=trk(0,[[14.0,.35,1],[14.9,.6,0],[18.0,.2,.6]]);
const bE=eyes({snow:[.8,.45],white:[1,.4],jay:[.9,.5],des:[1,.45]},[.7,.4],[[7.4,-.3,-.7],[8.05,.8,.45],[12.6,.2,.6],[13.2,.85,.45],[15.6,.95,.5]]);
// his hand goes to his belly when he laughs, and stays there a while
const bN=arm(boss,'N',[[0],[7.75,'bellyN',.5],[10.2,,.6],[13.85,'bellyN',.45],[16.6,,.6],[17.85,'bellyN',.45]]);
function bossP(t){const [op,wd]=V.lip('brew',t),ha=bLa(t),j=ha*sin(t*15.5),up=bUp(t),p={x:0,y:0,hip:0,chest:bC(t)+br(t,3,.7)+j*.6,sh:br(t,3,2)+ha*(3+4*sin(t*15.5))+trk(0,[[8.1,.2,14],[8.8,.4,0]])(t),head:bH(t)-op*3,legs:stand(boss),belly:br(t,3,1.6)+j*4.5,coat:.05*sin(t)};p.armF={w:[1050-34*up+4*sin(t*.9),700-104*up+5*sin(t*1.2)+j*3],h:-6*up+1.6*sin(t*1.2)+j};
  p.armN=bN(t,br(t,2,1));if(p.armN.v){p.armN.u+=j;p.armN.f+=1.5*j;p.armN.h+=2*j;}
  p.face={open:Math.max(op,ha*.5*(.6+.4*sin(t*15.5))),wide:Math.max(wd,ha*.6),smile:.75,lid:Math.max(ha*.7,blink(t,bl.boss),trk(0,[[8.1,.2,.3],[8.8,.3,0]])(t)),gaze:bE(t),brow:trk(.1,[[7.5,.3,.7],[8.2,.3,.4],[9.5,.3,.6],[10.6,.4,.2],[12.15,.25,.9],[13.3,.5,.3],[17.25,.25,1],[18,.4,.5]])(t)};return p;}
// ------------------------------------------------ Snow, with his notebook
const sE=eyes({snow:[.9,-.35],brew:[.9,-.35],white:[-.9,.05],des:[-1,.1],jay:[-1,.1]},[.9,-.1],[[5.55,.9,.95],[6.15,.9,-.35],[8.75,.8,.95],[10.3,.9,-.35],[14.95,.8,.9],[15.5,-.6,.1],[16.6,.9,-.3]]);
function snowP(t){const [op,wd]=V.lip('snow',t),wr=Math.max(trk(0,[[8.75,.2,1],[9.35,.15,0]])(t),trk(0,[[13.4,.2,1],[14.75,.2,0]])(t));const p={x:0,y:0,hip:0,chest:2+br(t,1.4,.5)+trk(0,[[6.1,.4,4],[7.8,.5,1],[10.35,.4,5],[12,.5,1],[15.1,.7,-2]])(t),sh:br(t,1.4,2),head:trk(2,[[5.5,.3,9],[6.12,.3,-3],[7.9,.4,0],[8.75,.3,9],[10.3,.3,-3],[12.4,.4,0],[13.4,.3,8],[14.9,.4,1],[15.5,.5,-3]])(t)-op*2.6,legs:stand(snow,{f:4,n:-4}),armN:{v:'note',w:[655+wr*7*sin(t*19),975+wr*4*sin(t*31)-(1-wr)*8],h:wr*3*sin(t*19)},armF:{v:'book',u:br(t,1.4,.6),f:br(t,1.4,1)},coat:0};
  p.face={open:op,wide:wd,smile:.15,lid:Math.max(blink(t,bl.snow),sE(t)[1]>.6?.28:.02),gaze:sE(t),brow:trk(.1,[[6.15,.3,.6],[7.9,.4,.2],[8.3,.2,1],[8.9,.3,.3],[10.3,.3,.7],[12.6,.3,.3],[13,.25,1],[14.2,.5,.2],[15.4,.3,.6]])(t),worry:.15};return p;}
// ------------------------------------------------ the Reverend
const wE=eyes({snow:[.9,0],brew:[1,-.4],white:[1,-.4],des:[-.9,.1],jay:[-.9,.1]},[.9,0],[[14.9,.8,0],[15.7,1,-.1],[16.4,1,-.4],[18.02,.85,.75],...[18.34,18.7,19.18,19.66,20.9,21.5,22.1,22.7,23.5,24.1,24.7].flatMap(q=>[[q-.06,1,-.12],[q+.26,.85,.75]])]);
const CNT=[18.34,18.7,19.18,19.66,20.9,21.5,22.1,22.7,23.5,24.1,24.7];
// (30 Dec) he counts the dead on his fingers. (no list here any more)
const WFA_=arm(white,'F',[[0,'armF'],[18.0,'cntF',.42]]),WNA_=arm(white,'N',[[0,'armN'],[17.9,'cntN',.44]]),WFA=(t,b)=>WFA_(t,b),WNA=(t,b,nod)=>{const a=WNA_(t,b);if(a.v==='cntN'){const u=t-18.34;a.u=(a.u||0)-1*(1-nod);a.f=(a.f||0)-7*(1-nod)*sm(t,18.2,18.3);a.h=(a.h||0)-9*(1-nod)*sm(t,18.2,18.3);void u;}return a;};
function whiteP(t){const [op,wd]=V.lip('white',t);let nod=0,mum=0;for(const q of CNT){const u=(t-q)/.34;if(u>0&&u<1){nod=sin(Math.PI*u);mum=nod;}}const p={x:0,y:0,hip:0,chest:2+br(t,2.6,.5)+trk(0,[[9.3,.3,6],[10.3,.5,1],[18.0,.4,4]])(t),sh:br(t,2.6,2),head:trk(0,[[8.3,.25,-4],[9.35,.25,5],[10.2,.4,0],[13,.3,-4],[14,.5,0],[15.4,.6,-3]])(t)-op*3+nod*5,legs:stand(white,{f:4,n:-4}),armN:t>17.95?WNA(t,br(t,2.6,.5),nod):{u:br(t,2.6,.8),f:br(t,2.6,1)},armF:t>17.95?WFA(t,br(t,2.6,.5)):{u:br(t,2,.8),f:0},hair:0};
  p.face={open:Math.max(op,mum*.20),wide:Math.max(wd,.2),smile:trk(.05,[[17.95,.5,-.25]])(t),lid:blink(t,bl.white),gaze:wE(t),brow:trk(.2,[[8.3,.2,1],[10.4,.5,.4],[12.9,.25,1],[14.2,.5,.5],[17.95,.5,.15]])(t),worry:trk(.3,[[8.4,.3,.6],[17.95,.5,.5]])(t)};return p;}
// ------------------------------------------------ Jayden
const jE=eyes({jay:[.9,-.1],snow:[1,0],brew:[1,-.4],white:[.9,0]},[.9,0],[[2.35,.9,-.5],[3.35,-.95,.1],[4.5,.7,.1],[15.3,.9,.2],[16.0,-1,.05],[18.0,.9,-.15],[22.6,.95,-.2]]);
const jF=arm(A.jay,'F',[[0,'hang'],[2.29,'mask',.005],[5.1,'hang',.005]]);
function jayP(t){const p=A.jayP(t),wv=trk(0,[[2.42,.32,1,.8],[4.75,.3,0]])(t),l=V.lip('jay',t)[0];p.chest+=trk(0,[[2.4,.3,-6],[4.4,.5,-2],[5.2,.1,0],[20.4,.35,7],[22.3,.5,2]])(t);p.head+=trk(0,[[2.38,.28,-10],[3.3,.3,-5],[4.6,.4,-2],[5.2,.1,0],[15.9,.4,-4],[18.05,.45,2],[19.2,.7,7],[20.35,.3,3],[21.1,.25,9],[22.4,.5,2],[24.2,.5,5]])(t);p.sh+=trk(0,[[2.4,.25,16],[4.6,.5,0]])(t);
  p.armF=jF(t,br(t,1.4));void wv;void l;
  p.face.gaze=jE(t);p.face.brow=trk(.15,[[2.38,.2,-.5],[4.5,.4,.1],[8.3,.25,.9],[9.6,.5,.3],[12.8,.25,.9],[14.5,.6,.3],[16,.3,.8],[18.0,.5,-.2],[19.6,.4,.7],[21.2,.3,1],[23,.4,.5],[24.3,.4,.9]])(t);p.face.smile=trk(.1,[[2.36,.2,-1],[4.6,.4,-.3],[8.3,.3,.4],[12.8,.3,.6],[16,.3,-.3],[18,.5,-.2],[22.9,.3,.5],[24.3,.4,.8]])(t);p.face.worry=trk(0,[[2.4,.2,.8],[4.6,.4,.2],[18,.5,.1],[19.6,.4,.6],[22.4,.5,.2]])(t);p.face.lid=Math.max(p.face.lid,trk(0,[[2.38,.2,.55],[3.3,.2,.4],[4.5,.3,.05],[19.3,.4,.18],[20.3,.2,.05]])(t));return p;}
// ------------------------------------------------ Des loves it here
const dE=eyes({jay:[.95,.2],snow:[1,0],brew:[1,-.3],white:[1,0],des:[1,-.25]},[.9,0],[[4.55,.9,-.2],[8.9,1,.1],[13.4,1,.1],[15.0,1,.05],[16.9,1,-.3],[18.0,1,.1],[20.3,.9,.1],[21.0,.9,.25],[22.3,.5,-.5],[22.72,.95,.2],[23.8,.6,-.5],[25.3,.95,.15]]);
let DT_=0;const dF=arm(des,'F',[[0,'hang'],[16.95,'palm',.46,[-4,-4,-6]],[18.05,'hang',.6],[22.62,'palm',.46,[-3,2,10]],[24.15,'hang',.7]]);
function desP(t){DT_=t;const p=A.desP(t,{empty:true}),sn=trk(0,[[2.65,.75,1],[4.05,.7,0]])(t);p.chest+=-5*sn+trk(0,[[17.0,.3,5],[18.0,.6,3],[19,1,5],[20.4,.3,1]])(t);p.sh+=14*sn+trk(0,[[17.15,.25,8],[17.7,.4,0],[22.64,.40,8],[23.3,.45,0]])(t);p.head+=-9*sn+trk(0,[[13.3,.5,3],[17.05,.25,-4],[17.95,.45,2],[20.4,.3,0],[22.62,.42,-3],[23.9,.4,-4],[25.35,.35,-1]])(t);
  p.face.lid=Math.max(p.face.lid,sn,trk(0,[[18,.4,.12],[20.3,.2,0]])(t));p.face.smile=trk(.6,[[2.7,.6,1.6],[5,.3,.8],[13.2,.5,1.4],[18,.5,1.6],[20.9,.4,.2],[22.6,.3,.9]])(t);p.face.brow=trk(.2,[[2.7,.5,.9],[4.6,.5,.4],[12.9,.3,1],[14.5,.5,.4],[16.95,.25,1.1],[18.2,.3,.6],[20.95,.3,1.1],[22.55,.4,.7]])(t);p.face.worry=trk(.1,[[17,.3,.5],[18.2,.3,.1],[20.95,.4,.7],[23,.5,.4]])(t);p.face.gaze=dE(t);
  p.armF=dF(t,sin(t*1.6));
  return p;}
// sweat on his temple
const DROPS=[[590,258,18.6,1.1],[664,244,20.4,1.2],[566,372,21.0,1.2],[708,252,22.0,1]];
des.onTop=(F,p)=>{const t=DT_;if(t>18.05){for(const [x,y,t0,k]of DROPS){const per=2.9*k+.4,u=(t-t0)<0?-1:((t-t0)%per)/per;if(u<0)continue;const r=11*k*sm(u,0,.35)*(1-sm(u,.93,1)),yy=y+22*Math.pow(sm(u,.45,1),1.6);if(r<1)continue;const Q=[[x,yy-r*1.9],[x+r*.55,yy-r*.7],[x+r*.82,yy+r*.2],[x+r*.5,yy+r*.85],[x,yy+r],[x-r*.5,yy+r*.85],[x-r*.82,yy+r*.2],[x-r*.55,yy-r*.7]];F.poly(Q,F.head,'#1a1512');const z=.70;F.poly(Q.map(q=>[x+(q[0]-x)*z,yy+(q[1]-yy)*z]),F.head,'#cfe9f3');F.poly([[x-r*.3,yy-r*.1],[x-r*.05,yy-r*.35],[x-r*.05,yy+r*.3],[x-r*.3,yy+r*.3]],F.head,'#ffffff');}}
};
// ------------------------------------------------ who stands where
const at=(n,x,o={})=>({x,y:o.y||GY[n],s:o.s||SZ[n],dir:o.dir||1});
// weight goes slowly from one foot to the other; the feet stay put
const PH={des:.4,jayden:2.1,snow:3.3,white:4.6,brewer:5.7,mate:1.2},sway=(p,n,t)=>{const a=PH[n],q=sin(t*.62+a)+.5*sin(t*.37+a*2);p.x=(p.x||0)+7*q;p.hip=(p.hip||0)+.8*q;p.chest-=.5*q;p.sh=(p.sh||0)+1.5*sin(t*.9+a);return p;};
let WALK=false,TT=0;const P=(c,f,n,p,a)=>A.person(c,f,n,WALK?p:sway(p,n,TT),a);
function frame(c,t){const sh=CUT.filter(q=>t>=q-1e-6).length;WALK=sh===0;TT=t;
  if(sh===0){cam(c,960,540,1);B.back(c,t);stirMan(c,t);oldMan(c,t,{x:1625,y:930,s:.345,dir:-1},{laugh:t=>.8*sm(t,.2,.6)*(1-sm(t,1.7,2.2)),gaze:[.7,.1]});
    P(c,boss,'brewer',Object.assign(bossP(t),{head:3}),{x:1410,y:972,s:.385,dir:-1});
    for(const [f,n,g,k]of[[white,'white',whiteP,'white'],[A.jay,'jayden',jayP,'jay'],[snow,'snow',snowP,'snow'],[des,'des',desP,'des']]){const p=g(t);p.armN={};p.armF=n==='des'||n==='jayden'?{v:'hang'}:{};WI[n].dress(p,t);p.face.gaze=[.8,-.2-.3*sin(t*.9)];P(c,f,n,p,at(k,{white:700,jayden:520,snow:860,des:335}[n]));}
    B.front(c,t);B.air(c,t);}
  else if(sh===1){cam(c,582,690,1.65);B.back(c,t);stirMan(c,t,1100,818);rollMan(c,t,{x0:1112,x1:702,t0:2.0,t1:5.3,y:893,s:.33});P(c,des,'des',desP(t),at('des',400));P(c,A.jay,'jayden',jayP(t),at('jay',680));B.front(c,t);B.air(c,t);}
  else if(sh===2){cam(c,1060,622,1.9);B.back(c,t);stirMan(c,t,1125,818);P(c,snow,'snow',snowP(t),at('snow',790));P(c,boss,'brewer',bossP(t),at('boss',1325,{dir:-1}));B.air(c,t);}
  else if(sh===3){cam(c,990,628,1.75);B.back(c,t);stirMan(c,t,1125,818);P(c,white,'white',whiteP(t),at('white',590));P(c,snow,'snow',snowP(t),at('snow',805));P(c,boss,'brewer',bossP(t),at('boss',1330,{dir:-1}));B.air(c,t);}
  else if(sh===4){cam(c,790,662,1.35);B.back(c,t);stirMan(c,t,1085,815);P(c,white,'white',whiteP(t),at('white',622));P(c,A.jay,'jayden',jayP(t),at('jay',478));P(c,snow,'snow',snowP(t),at('snow',886));P(c,des,'des',desP(t),at('des',310));P(c,boss,'brewer',bossP(t),at('boss',1310,{dir:-1}));B.front(c,t);B.air(c,t);}
  else{cam(c,482,690,2);B.back(c,t);P(c,white,'white',whiteP(t),at('white',784,{y:972,s:.318}));P(c,des,'des',desP(t),at('des',330));P(c,A.jay,'jayden',jayP(t),at('jay',598,{dir:-1}));B.front(c,t);B.air(c,t);}
  c.setTransform(1,0,0,1,0,0);}
module.exports={END,frame,C:CUT};if(require.main===module)S.run(module.exports);
