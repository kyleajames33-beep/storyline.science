// Scene 12, Home. Evening. He washes his hands beautifully.
const S=require('./stage'),{Place}=require('./place');const {cam,put,inv,shadow,lerp,stand,dirs,wrist,trk,st,blink,cl,mix,sm,rot,sin,cos}=S;const fs=require('fs');
const old=require('/home/claude/w/desflat/scene.js'),{walk}=require('./gait'),{crew,at:handTo,sand:SAND,fit,go:step}=require('./crewacts'),{arm:ARM}=require('./armacts');const LIP=JSON.parse(fs.readFileSync(__dirname+'/lips/s12.json'));
const Y=new Place('yard'),des=S.make('des'),jay=S.make('jayden'),mate=S.make('mate'),craig=new S.CAST_.Lump();
const EVE=S.tinter([1,.955,.895]);for(const f of[des,jay,mate,craig])f.tint=EVE;
const END=31.2,OFF=13.89,C1=2.4,C2=5.2,C3=8.1,C4=12.3,C5=13.75,C6=16.55,BLACK=23.75;
const L1=19.03,L2=19.77,L3=20.41;
const lip=(k,t0,t)=>{const a=LIP[k],i=(t-t0)*48;if(i<0||i>=a.length-1)return[0,0];const j=Math.floor(i),u=i-j;return[mix(a[j][0],a[j+1][0],u),mix(a[j][1],a[j+1][1],u)];};
const breath=(t,k=1,p=0)=>sin(t*1.55+p)*k;
// ---------------------------------------------------------------- Des at the tap
const DS=.285,AT1={x:1157,y:982,s:.290,dir:1},AT2={x:1440,y:962,s:DS,dir:-1};
const sp=trk(0,[[-1,.3,1.9],[2.2,.5,1.4],[5.4,.4,2.1],[8.9,.3,2.6],[9.9,.3,1.7],[10.75,.25,0]]),PH=(()=>{const a=[0];for(let i=1;i<48*13;i++)a.push(a[i-1]+Math.max(0,sp(i/48))/48);return t=>{const x=cl(t*48,0,a.length-2),i=Math.floor(x);return mix(a[i],a[i+1],x-i);};})();
const between=trk(0,[[1.6,.4,1],[3.4,.4,0],[6.2,.4,1],[9.35,.35,1],[10.1,.35,0]]);           // rubbing palms / working in between the fingers
const off=trk(0,[[10.85,.42,1,.9]]),twist=trk(0,[[11.25,.22,1,.9]]),WATER=11.36;
// tap off, and he is already on his way round: hands up and dripping, a look back at the kids, one step past the tap. The cut lands in the middle of it
const away=trk(0,[[11.68,.56,1,.92]]),goR=walk(des,0,[['N',11.98,330],['F',12.34,760]],.34);
function washing(t){const a=PH(t)*2*Math.PI,k=between(t),e=cl(sp(t)/1.6),r=sin(a)*e,r2=sin(a-1.1)*e,up=off(t);
  const p={x:14+3*sin(a*.5),y:16+4*Math.abs(cos(a))*e,hip:3-3*cl(up),chest:10+r*2.2-up*11,sh:4+3*r2,head:7+1.6*sin(a-.8)*e-up*10,hat:-1.2*sin(a-1.6)*e,haty:1.5*cos(a*2-1)*e,hair:2*sin(a-1.9)*e,legs:stand(des,{f:26,n:-20})};
  // both hands move together with his shoulders; they slide along each other a little
  const aw=away(t);if(aw>.004){const w0=p.x;p.x=0;p.y=mix(p.y,2,aw);p.legs=undefined;goR.dress(p,t,{N:false,F:false});p.wx=p.x;p.x+=w0*(1-sm(t,12.0,12.3));p.legs={F:{...p.legs.F,x:p.legs.F.x+26*(1-sm(t,12.0,12.3))},N:{...p.legs.N,x:p.legs.N.x-20*(1-sm(t,12.0,12.3))}};p.chest=mix(p.chest,3,aw);p.head=mix(p.head,-6,aw)-5*sm(t,11.86,12.15);p.hat+=3*sm(t,12.0,12.3);p.sh+=6*aw;}
  des.set(null,z=>z,1);des.pose({...p,armN:{},armF:{}});const sN=des.arm.N.S,sF=des.arm.F.S,ang=22*S.R,am=mix(17,9,k);
  p.armN=handTo(des,'N','washN',[710+cos(ang)*r*am+k*7*sin(a*.5),965+sin(ang)*r*am-k*7],r*3+k*(8+6*sin(a*.5)),20);
  p.armF=handTo(des,'F','washF',[800-cos(ang)*r*am*.45,950-sin(ang)*r*am*.45+k*4],-r*4-k*6,20);
  if(t>=10.8){const h=inv('des',AT1,1262,606),q=handTo(des,'F','reach',[h[0]-52-sF[0]+des.J.SF[0],h[1]+66-sF[1]+des.J.SF[1]],undefined),tw=30*twist(t),L=crew(des,{N:[[0,'washN',0,[p.armN.u,p.armN.f,p.armN.h]],[11.62,'armN',.6]],F:[[0,'washF',0,[p.armF.u,p.armF.f,p.armF.h]],[10.8,'reach',.42,[q.u,q.f,q.h]],[11.62,'up',.5,[2,6,8]]]});L(p,t);if(p.armF.v==='reach')p.armF.h+=tw*.7;}
  p.face={lid:Math.max(mix(.26,.02,up),blink(t,[1.1,6.0,10.6,11.9])),gaze:[mix(mix(.75,1,up),-1,sm(t,11.84,11.96)),mix(mix(1,-.5,up),.1,sm(t,11.70,11.84))],brow:.25+.5*up,smile:.8+.2*away(t),tash:1.5*sin(a*.5)*e};return p;}
// ---------------------------------------------------------------- Des showing them off, wiping them, and the sandwich
const uL=trk(-86,[[12.22,.56,0,.70],[14.05,.35,-20]]),wipe=trk(0,[[13.98,.52,1,.95]]),grab=trk(0,[[15.22,.42,1,.92]]),lift=trk(0,[[15.80,.7,1,.86]]),GOT=15.74,strk=t=>t<14.42?0:t<15.14?(1-cos((t-14.42)/.36*2*Math.PI))/2:0;
const SW=[1345,712];
const SHOW=crew(des,{N:[[0,'upN',0,[10,20,16]],[12.22,'upN',.5],[13.8,'armN',.52,[-10,-20,-16]],[15.15,'armN',.4]],F:[[0,'up',0,[8,18,20]],[12.22,'up',.5],[13.8,'hang',.52,[4,10,8]],[14.95,'hang',.25,[1,3,3]]]});
// where his gripping hand has to be for the bread in it to be the bread on the bench, tipped back by TIPB
const TIPB=20,BASE=[800,806],bench=q=>[SW[0]-(q[0]-800)*DS,SW[1]+(q[1]-806)*DS],tipped=q=>{const r=rot([q[0],q[1]],[838,806],TIPB);return bench(r);};
function gripAt(p){const L=des.cfg.arms.sand,o=rot([838-L.W[0],806-L.W[1]],[0,0],TIPB),b=inv('des',AT2,...bench([838,806]));return{W:[b[0]-o[0],b[1]-o[1]]};}
const breadAt=t=>{const k=sm(t,GOT-.20,GOT-.02);return q=>{const a=bench(rot([q[0],q[1]],[838,806],TIPB*k));return a;};};
function showing(t){const g=grab(t),l=lift(t),w=wipe(t),s=strk(t),n=sin((t-12.5)*5)*Math.exp(-Math.max(0,t-12.5)*1.6)*3;
  const cr=1-trk(0,[[12.12,.62,1,.86]])(t);   // the end of the turn: weight still travelling, hat and hair late
  const p={x:-6*w+18*g*(1-l)+230*cr,y:4+10*w+s*8+26*g*(1-l)+34*cr,hip:-1+2*w+3*g*(1-l)-5*cr,chest:-3+6*w+13*cr+s*2+11*g*(1-l)-3*l,sh:10*(1-w)+breath(t,1.5),head:-3+9*cr+trk(0,[[12.75,.35,6],[13.25,.35,-3],[14.2,.4,9],[15.0,.3,-2],[15.2,.35,9],[15.85,.5,2]])(t),hat:-n*.6-7*cr,haty:n*.4,hair:n+16*cr,legs:stand(des,{f:10,n:-8+190*sm(cr,.05,.5)})};
  // both hands up (des-day-handup, and the same turned over), down onto his shorts and wiped, then the far one goes for the sandwich on the bench
  p.x+=34*g*(1-l);SHOW(p,t);if(p.armN.v==='upN'){p.armN.f+=n;p.armN.h+=n*1.6;}if(p.armF.v==='up'){p.armF.f-=n;p.armF.h-=n*1.6;}
  if(t>14.36&&t<15.2){p.armN.u+=5*s;p.armN.f+=13*s;p.armN.h+=11*s;p.armF.u-=2*s;p.armF.f-=9*s;p.armF.h-=7*s;}
  // the bread stays where it is until it is really in his hand: his palm goes in under and behind it, it tips back into the palm, the fingers close (one place, one angle, no hop), and only then does it go up
  if(g>.004){const G=gripAt(p),v=t<GOT?'palm':'sand';
    if(t>=GOT){const to=[mix(G.W[0],872,l),mix(G.W[1],812,l)-40*sin(Math.PI*cl(l))];p.armF=l<=0?{v,on:1,w:G.W,h:TIPB}:{...fit(des,{...p,armF:{v,w:to,h:mix(TIPB,0,l)}},'F',30,64).armF,on:1};}
    else{const z=ARM.to?0:0,PW=des.cfg.arms.palm.W,ph=(()=>{des.set(null,q=>q,1);des.pose({...p,armN:{},armF:{v:'palm',w:[G.W[0]+6,G.W[1]+10],h:26}});const a=des.arm.F;return{u:a.u,f:a.f,h:26};})();p.armF=ARM(des,'F',[[0,'hang',0,[1,3,3]],[15.22,'palm',GOT-15.30,[ph.u,ph.f,ph.h]]],{u:30,e:64})(t);}}
  const lk=trk(-.5,[[12.42,.14,1],[12.78,.14,.2],[13.22,.14,1.05],[14.15,.14,.3],[15.0,.14,1],[15.2,.14,.7],[15.9,.2,.6]])(t),ly=trk(-.1,[[12.78,.14,-.35],[13.22,.14,-.1],[14.15,.14,1],[15.0,.14,-.05],[15.2,.14,1],[15.9,.2,.6]])(t);
  p.face={lid:Math.max(trk(.05,[[14.15,.2,.25],[15.0,.2,0],[15.25,.2,.25]])(t),blink(t,[13.2,14.9,15.86])),gaze:[lk,ly],brow:trk(.8,[[14.2,.3,.3],[15.0,.3,.7]])(t),smile:1,open:0};return p;}
function eating(t){const q=old.P(t-OFF),F=old.P(20).x-old.P(20).legs.F.x+626;const base=2170;q.legs=stand(des,{f:10,n:-8});return q;}
const FINX=(()=>{const p=old.P(9);return p.legs.F.x-626;})();
function desP(t){if(t<C4)return washing(t);const a=()=>showing(t),b=()=>{const q=eating(t);q.x-=FINX;q.armF={v:q.bitten?'sand2':'sand',w:[q.armF.w[0]-FINX,q.armF.w[1]],h:q.armF.h};q.armN={v:'armN',u:q.armN.u||0,f:q.armN.f||0,h:q.armN.h||0};return fit(des,q,'F');};const u=sm(t,16.35,16.85);return u<=0?a():u>=1?b():lerp(a(),b(),u);}
// mud: he has been wearing these all day
const MUD=[[438,1122,13,46,0],[462,1130,12,54,0],[486,1126,11,44,0],[668,1140,12,44,1],[690,1146,12,52,1],[712,1138,9,38,1],[560,1236,22,11,0]];
function mud(c,S_){const f=S_.shortsFn(false),g=S_.shortsFn(true);MUD.forEach(([x,y,a,b,far],i)=>{const o=[];for(let j=0;j<20;j++){const u=j/20*2*Math.PI,r=1+.10*sin(j*2.3+i*4);o.push([x+a*r*cos(u)+(b>a?sin(y+i)*2:0),y+b*(sin(u)>0?1.15:.85)*r*sin(u)]);}S_.poly(o,far?g:f,i===6?'#a37a48':'#96683c');});}
des.onShorts=(S_)=>mud(null,S_);const BREAD=[[785,690,12,8],[806,712,11,8],[768,664,9,7],[842,640,8,6]];const crumbs=(S_,W,two)=>BREAD.forEach(([x,y,a,b],i)=>{if(two&&y<680&&x<800)return;const o=[];for(let j=0;j<14;j++){const u=j/14*2*Math.PI;o.push([x+a*cos(u)*(1+.15*sin(j*2+i)),y+b*sin(u)]);}S_.poly(o,W,'#b98652');});
// one sandwich the whole way through: it came home with a bite out of it, and at 17.5 he takes the second (build_bite2.py)
des.cfg.arms.sand2={...des.cfg.arms.sand,front:[['foreF'],['handS2','hand']]};
let NOW=0;des.onTop=(S_,p)=>{const v=(p.armF||{}).v,m=NOW>14.45;if(v==='sand'||v==='sand2'){crumbs(S_,S_.arm.F.hand,v==='sand2');handMud(S_,S_.arm.F,[[905,690,12,7],[912,722,13,7],[890,752,10,6]]);}else if(m&&v==='palm')handMud(S_,S_.arm.F,[[955,800,20,13],[1010,770,13,7],[985,822,12,7]]);else if(m&&v==='hang')handMud(S_,S_.arm.F,[[738,1176,13,18],[724,1222,9,11]]);if(m)handMud(S_,S_.arm.N,[[300,1190,15,20],[318,1240,10,12]]);};
function handMud(S_,arm,pts){pts.forEach(([x,y,a,b],i)=>{const o=[];for(let j=0;j<14;j++){const u=j/14*2*Math.PI,r=1+.25*sin(j*2.1+i*3);o.push([x+a*r*cos(u),y+b*r*sin(u)]);}S_.poly(o,arm.hand,'#8a5a34');});}
// a sandwich by itself: the one in his hand, with the fingers' side finished off
function sandwich(c,T,s){des.set(c,T,s);const I=(x,y)=>[x,y],X=(a,b)=>[(a*1.087-30)/2.5+729.7,(b*1.087-30)/2.5+573.7];const E=[X(300,20),X(520,20),X(600,200),X(520,470),X(470,600),X(0,640),X(0,0)];des.poly([X(385,185),X(455,175),X(476,250),X(470,470),X(440,560),X(250,572),X(300,470),X(385,430)],I,'#b07a45');
  des.within([X(-20,-10),X(500,-10),X(500,190),X(388,196),X(352,260),X(352,330),X(385,430),X(410,445),X(405,570),X(320,575),X(-20,640)],I,()=>des.part('handS',I));des.poly([X(380,190),X(446,190),X(452,330),X(430,452),X(300,462),X(300,300)],I,'#f1deae');crumbs(des,I);des.line([X(468,180),X(474,260),X(466,400),X(452,478),X(448,540),X(320,572)],I,9);des.line([X(300,480),X(450,462)],I,7);des.line([X(330,515),X(448,496)],I,7,'#7f9f49');}
// ---------------------------------------------------------------- Jayden
const ASK=crew(jay,{F:[[0,'hang'],[L3+.02,'point',.45,[2,14,10]],[22.5,'hang',.65]]});
function jayP(t){const T4=t<C4,at={x:T4?900:1172,y:T4?948:952,s:.247,dir:1};const near=trk(0,[[14.55,.5,1],[17.4,.5,2],[L1-.15,.35,3],[L2,.6,2.4],[L3-.2,.4,4],[22.4,.8,3]])(t);
  const op1=lip('jay2b10',L1,t),op2=lip('jay2a11',L3,t),o=Math.max(op1[0],op2[0]),w=op1[0]>op2[0]?op1[1]:op2[1],talk=cl((t-L3+.2)/.3)*(1-cl((t-L3-2.2)/.5));
  const p={x:trk(0,[[2.0,.9,8],[6.5,.8,-6],[9.2,.8,8],[14.6,.5,-10],[L1-.1,.5,8],[L3-.2,.6,16],[22.7,.7,2]])(t),y:0,hip:0,chest:trk(1,[[9.1,.7,5],[11.6,.5,-1],[14.55,.5,-4],[L1-.15,.5,4],[L3-.15,.5,7],[22.6,.7,2]])(t),sh:breath(t,2)+trk(0,[[14.55,.4,10],[16,.6,0]])(t),head:trk(1,[[2.6,.5,-4],[5.6,.5,3],[9.3,.5,5],[11.5,.4,0],[13.9,.4,-3],[14.5,.35,5],[15.3,.4,1],[17.35,.3,-6],[L1-.1,.3,4],[L3-.1,.4,-4],[L3+.9,.4,5],[22.6,.6,-3]])(t)+o*-2.5,legs:stand(jay,{f:6,n:-6})};
  p.y=6+Math.abs(p.x)*.35;p.hair=(st(t,17.35,.5)-st(t+.1,17.35,.5))*30;
  p.armN={u:4+p.x*.25+breath(t,.6),f:-6+breath(t,.8,1),h:-4};
  ASK(p,t,breath(t,.6,1));{const jab=sin(cl((t-L3-.75)/.5)*Math.PI);if(p.armF.v==='point'){p.armF.f-=9*jab;p.armF.h-=9*jab;}}
  const wt=t<C4,sm_=trk(.55,[[9.3,.5,1],[14.5,.35,.1],[15.6,.5,-.1],[17.35,.3,-.6]])(t),br=trk(.1,[[9.3,.4,.5],[14.5,.3,.7],[17.35,.25,1.3],[L1,.4,.6],[L3,.4,.9]])(t);
  p.face={open:o,wide:w,smile:sm_,brow:br,worry:trk(0,[[14.5,.3,.5],[17.35,.3,1],[L3,.5,.5]])(t),lid:Math.max(.02,blink(t,[1.7,4.9,7.2,10.0,12.9,15.05,18.1,20.2,22.2])),gaze:wt?[.8,.25]:[trk(.8,[[15.85,.2,.7]])(t),trk(-.1,[[14.35,.14,.55],[15.35,.14,.3],[16.2,.3,-.05]])(t)]};return[p,at];}
// ---------------------------------------------------------------- Mate
function mateP(t){const T4=t<C4,at={x:T4?718:985,y:T4?968:972,s:.25,dir:1},shut=t>=C2-.1;const wr=t<C1?1:0;
  const p={x:trk(0,[[5.5,.6,-6],[7.05,.5,4],[9.4,.8,10],[13.9,.6,4],[17.4,.4,-10],[L3+1.2,.7,12]])(t),y:0,hip:0,chest:trk(3,[[5.45,.6,-3],[7.0,.5,2],[9.4,.8,6],[14.6,.5,0],[17.4,.35,-6],[L3+1.2,.7,6]])(t),head:trk(6,[[5.45,.6,2],[6.95,.4,10],[7.55,.5,-3],[9.5,.6,-5],[13.8,.5,-7],[14.6,.4,4],[17.38,.3,-8],[L1,.5,2],[L3+1.1,.6,8]])(t),hx:0,legs:stand(mate)};p.y=6+Math.abs(p.x)*.3;
  const ww=sin(t*9)+.5*sin(t*14.3);p.armN={v:shut?'shut':'book',u:trk(0,[[5.4,.6,-7],[9.4,.8,-3],[17.4,.4,-10]])(t),f:trk(0,[[5.4,.6,-22],[9.4,.8,-15],[17.4,.4,-30]])(t)};p.armF=wr?{w:[863+10*ww+((t*22)%46)-23,891+4*sin(t*18)],h:ww*2.5}:{u:trk(8,[[9.4,.7,2],[17.4,.4,-14],[L3+1.2,.6,6]])(t),f:trk(30,[[9.4,.7,10],[17.4,.4,-22],[L3+1.2,.6,24]])(t)};
  p.lv={t,droop:trk(.1,[[5.5,.8,.55],[7.5,.6,.1],[9.5,.7,-.1],[14.6,.5,.35],[17.4,.35,-.3],[18.4,.9,.6]])(t),bloom:trk(0,[[9.5,.8,1],[14.6,.6,0]])(t),kick:(st(t,17.38,.7,.35)-st(t,17.38,1.6,.9))*16};
  p.face={gaze:[trk(.8,[[5.5,.2,.55],[6.98,.14,-.25],[7.5,.16,1],[14.4,.2,.9]])(t),trk(.95,[[5.5,.2,.85],[6.98,.14,1],[7.5,.16,-.05],[14.4,.16,.5],[15.4,.2,.35],[16.3,.3,-.1]])(t)],lid:Math.max(trk(.12,[[5.5,.4,.3],[7.5,.3,.05],[9.6,.5,.16],[14.4,.3,.02],[18.5,.6,.2]])(t),blink(t,[1.4,6.2,8.9,11.2,14.0,16.0,18.3,21.2,23.0])),low:trk(0,[[9.5,.6,.35],[14.4,.3,0]])(t),worry:trk(0,[[5.5,.4,.5],[7.5,.4,0],[17.4,.3,.6]])(t),big:trk(1,[[17.4,.25,.72],[19.5,.8,.9]])(t)};return[p,at];}
// ---------------------------------------------------------------- Craig
const eye=trk(0,[[6.22,.5,.62,.95],[6.92,.16,0,.95]]);
const craigP=t=>({breath:.5+.5*sin(t*1.35-1),head:-.7*sin(t*1.35-1.4)+trk(0,[[6.2,.5,-1.2],[6.95,.3,0]])(t),eye:eye(t),gaze:[trk(.2,[[6.45,.2,.9]])(t),-.7]});
// ---------------------------------------------------------------- water
const TAP=[1252,657];
function drop(c,x,y,r,vx=0,vy=1){const a=Math.atan2(vy,vx);c.beginPath();c.ellipse(x,y,r*1.5,r,a,0,7);c.fillStyle='#d9eef3';c.fill();c.lineWidth=1.3;c.strokeStyle='#5f93a6';c.stroke();}
function sheet(c,x,y0,y1,w0,w1,t){if(y1<=y0)return;const n=9,l=[],r=[];for(let i=0;i<=n;i++){const u=i/n,y=mix(y0,y1,u),w=mix(w0,w1,u)*(1+.16*sin(u*9-t*21)),m=x+1.2*sin(u*7-t*17);l.push([m-w,y]);r.push([m+w,y]);}c.beginPath();l.concat(r.reverse()).forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();c.fillStyle='#cfe8ef';c.fill();c.lineWidth=1.8;c.strokeStyle='#5f93a6';c.stroke();c.beginPath();c.moveTo(x-w0*.25,y0+2);c.lineTo(x-w1*.2,mix(y0,y1,.8));c.strokeStyle='#ffffff';c.lineWidth=1.8;c.stroke();}
const run=t=>t<WATER?1:0;
const HY=704;
const streak=(c,x,y,l,w)=>{c.beginPath();c.moveTo(x,y-l);c.bezierCurveTo(x+w*.5,y-l*.5,x+w,y-w,x,y+w*.6);c.bezierCurveTo(x-w,y-w,x-w*.5,y-l*.5,x,y-l);c.fillStyle='#dff1f5';c.fill();c.lineWidth=.9;c.strokeStyle='#6d9fb0';c.stroke();};
function waterBack(c,t){if(t<WATER)sheet(c,TAP[0],TAP[1],HY,4.4,3.6,t);else if(t<WATER+.12)sheet(c,TAP[0],mix(TAP[1],HY,(t-WATER)/.12),HY,2.6,3.4,t);}
function drips(c,t){for(let i=0;i<5;i++){const T=.42,k=Math.floor((t+i*.09)/T),u=((t+i*.09)%T)/T;const late=k*T-i*.09;if(late>WATER+.4)continue;const x=1190+i*9+4*Math.sin(k*9.1+i);if(late<C4)drop(c,x,768+164*u*u,1.4,0,1);}}
function runoff(c,t){for(let i=0;i<9;i++){const T=.19,ph=i*.0737,k=Math.floor((t+ph)/T),u=((t+ph)%T)/T;if(k*T-ph>WATER+.12)continue;const x=1222+((k*29+i*13)%46),y=mix(722,752,u*u*.7+u*.3);streak(c,x,y,9+9*u,2.1);}}
function wet(c,t){c.fillStyle='rgba(70,40,30,.34)';c.beginPath();c.ellipse(1236,752,58,8,.05,0,7);c.fill();const r=cl(t/9);c.fillStyle='#8f4226';c.beginPath();c.ellipse(1212,934,52+34*r,9+4*r,0,0,7);c.fill();c.fillStyle='#d79a86';c.beginPath();c.ellipse(1206+3*sin(t*2),932,(30+22*r),3.6+1.6*r,0,0,7);c.fill();}
function splash(c,t){runoff(c,t);if(t<WATER+.25)for(let i=0;i<9;i++){const T=.27+.02*(i%4),k=Math.floor((t+i*.077)/T),u=((t+i*.077)%T)/T;if((k*T-i*.077)>WATER)continue;const s1=Math.sin((k*37+i*91)*12.9),s2=Math.sin((k*17+i*53)*78.2)*.5+.5,vx=s1*95,vy=-40-60*s2,x=1251+s1*5+vx*u*T,y=702+vy*u*T+420*(u*T)**2;drop(c,x,y,(1+.8*s2)*(1-.4*u),vx,vy+840*u*T);}}
// the last drops off the tap. they fall behind him while he steps past
function tapDrops(c,t){for(const [q,x,y0,y1]of[[WATER+.62,1251,665,744],[WATER+1.25,1251,665,744],[13.9,1251,665,744],[18.0,1251,665,744],[22.75,1251,665,744]]){const u=(t-q)/.27;if(u>-1.6&&u<0)drop(c,x,y0+1.5,2.4*(1+u/1.7));else if(u>=0&&u<1)drop(c,x,mix(y0,y1,u*u),2.4,0,1);}}
// ---------------------------------------------------------------- the picture
function ground(c,t){Y.sky(c,t);Y.layer(c,'land',t);c.fillStyle='rgba(96,26,12,.40)';c.beginPath();[[1230,884],[1396,948],[1470,952],[1780,912],[1880,900],[1900,880],[1700,850],[1300,840]].forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.fill();c.beginPath();[[110,930],[590,930],[800,902],[770,872],[160,868]].forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.fill();}
function world(c,t){NOW=t;ground(c,t);Y.layer(c,'tank',t);Y.layer(c,'tap',t);if(t<C5+20)wet(c,t);Y.layer(c,'table',t);
  const [jp,ja]=jayP(t),[mp,ma]=mateP(t),dp=desP(t),da=t<C4?AT1:AT2;
  shadow(c,ma.x+12,ma.y-2,48,230);shadow(c,ja.x,ja.y-2,44,220);shadow(c,da.x+(t<C4?(dp.wx||0)*da.s:8),da.y-3,54,250);
  if(t<GOT){c.fillStyle='rgba(40,18,10,.45)';c.beginPath();c.ellipse(SW[0]+8,SW[1]+1,26,4,0.12,0,7);c.fill();}const BR=()=>{if(t<GOT)sandwich(c,breadAt(t),DS);};if(t<15.24)BR();
  put(c,mate,'mate',mp,ma);put(c,jay,'jayden',jp,ja);
  if(t<C4){waterBack(c,t);drips(c,t);}
  const past=t>WATER+.3&&t<C4;if(past)tapDrops(c,t);des.after=null;put(c,des,'des',dp,da);if(t>=15.24)BR();
  splash(c,t);if(!past)tapDrops(c,t);
  if(t<C4){shadow(c,340,1034,250,560);craig.draw(c,craigP(t),S.spot('craig',{x:330,y:1040,s:.34}),.34);}
  Y.leaves(c,t);}
// the page
const {GlobalFonts}=require('@napi-rs/canvas');GlobalFonts.registerFromPath(__dirname+'/art/kalam-latin-400-normal.ttf','S12');GlobalFonts.registerFromPath(__dirname+'/art/kalam-latin-700-normal.ttf','S12');
function page(c,t){const u=t-C1;c.setTransform(1,0,0,1,0,0);c.fillStyle='#7a4e34';c.fillRect(0,0,1920,1080);c.save();c.translate(960,540);c.rotate(-.035);c.translate(-960,-540);
  c.fillStyle='#e9dfc8';c.fillRect(150,-60,1640,1260);c.fillStyle='#f8f2e2';c.fillRect(170,-80,1600,1260);c.strokeStyle='#1a1512';c.lineWidth=7;c.strokeRect(170,-80,1600,1260);c.strokeStyle='#cbd9dc';c.lineWidth=3;for(let y=170;y<1100;y+=106){c.beginPath();c.moveTo(174,y);c.lineTo(1766,y);c.stroke();}c.strokeStyle='#e3a79a';c.beginPath();c.moveTo(330,-70);c.lineTo(330,1170);c.stroke();
  c.fillStyle='#2b2622';c.textBaseline='alphabetic';c.font='700 84px S12';c.fillText('HUMANS',372,160);c.font='400 66px S12';c.fillText('They got there in the end.',372,268);c.fillText('It took them a very long time.',372,374);
  c.font='700 74px S12';c.fillText('RECOMMENDATION',372,560);c.strokeStyle='#2b2622';c.lineWidth=7;c.lineJoin='round';c.beginPath();c.moveTo(374,602);c.lineTo(1562,596);c.lineTo(1568,942);c.lineTo(370,950);c.closePath();c.stroke();c.restore();
  // her pencil comes to the box, stops, and goes away again
  const k=trk(0,[[.8,.55,1,.9],[1.92,.45,0,.95]])(u),dx=trk(0,[[1.36,.26,-26],[1.62,.26,10]])(u),dy=trk(0,[[1.25,.22,10],[1.5,.25,-16]])(u);const tip=[mix(2100,1290,k)+dx,mix(1560,800,k)+dy],s=2.1;c.save();mate.set(c,q=>[tip[0]-(q[0]-850)*s,tip[1]+(q[1]-962)*s],s);const a=mix(-10,4,k)+dx*.05;
  c.fillStyle='rgba(120,90,60,.22)';c.beginPath();c.ellipse(tip[0]+130,tip[1]+20,170,22,-.12,0,7);c.fill();const Wp=(x,y)=>rot([x,y],[850,962],a),q0=[832,910],dn=[-.867,.498],nn=[.498,.867],P2=(d,o)=>[q0[0]+dn[0]*d+nn[0]*o,q0[1]+dn[1]*d+nn[1]*o];mate.poly([P2(0,-17),P2(900,-26),P2(900,26),P2(0,17)],Wp,'#f0954f');mate.poly([P2(0,6),P2(900,9),P2(900,26),P2(0,17)],Wp,'#bd6130');mate.line([P2(0,-17),P2(900,-26)],Wp,8);mate.line([P2(0,17),P2(900,26)],Wp,8);mate.within([[790,600],[1100,600],[1100,1100],[838,1100],[818,960],[790,905]],Wp,()=>mate.part('armF',Wp));c.restore();
  // the cover comes over
  const q=cl((u-2.3)/.24),e=q*q;if(q>0){const x=mix(-40,2000,e),b=sin(Math.PI*e)*150;c.fillStyle='#6b4530';c.beginPath();c.moveTo(-20,-20);c.lineTo(x,-20-b);c.lineTo(x,1100+b);c.lineTo(-20,1100);c.closePath();c.fill();c.strokeStyle='#1a1512';c.lineWidth=12;c.stroke();if(q>=1){c.fillStyle='#7a4e34';c.fillRect(0,0,1920,1080);c.fillStyle='#5f3b27';c.fillRect(0,0,150,1080);c.save();c.translate(1010,500);c.rotate(-.035);c.fillStyle='#f8f2e2';c.fillRect(-430,-150,860,300);c.strokeStyle='#1a1512';c.lineWidth=8;c.strokeRect(-430,-150,860,300);c.fillStyle='#2b2622';c.textAlign='center';c.font='700 130px S12';c.fillText('REPORT',0,44);c.restore();c.textAlign='left';}}}
function card(c,t){c.setTransform(1,0,0,1,0,0);c.fillStyle='#0d0a09';c.fillRect(0,0,1920,1080);const a=(t0,x)=>{c.globalAlpha=cl((t-t0)/.35)*(1-cl((t-END+.45)/.4));x();c.globalAlpha=1;};c.textAlign='center';c.fillStyle='#f3e6c9';a(24.25,()=>{c.font='700 96px S12';c.fillText('Behind Door One',960,380);});a(25.1,()=>{c.font='400 66px S12';c.fillText('1846:  one mother in nine died.',960,560);});a(26.6,()=>{c.font='400 66px S12';c.fillText('1848:  one in eighty.',960,680);});c.textAlign='left';}
function frame(c,t){if(t>=BLACK)return card(c,t);if(t>=C1&&t<C2)return page(c,t);
  const V=t<C1?[960,540,1]:t<C3?[646,762,1.76]:t<C4?[1062,700,1.7]:t<C5?[1440,528,3.1]:t<C6?[1244,692,1.76]:[1262,566,2.4];cam(c,...V);world(c,t);}
module.exports={END,frame,init(){},desP,jayP,mateP,C1,C2,C3,C4,C5,C6,WATER,OFF,BLACK};
if(require.main===module)S.run(module.exports);
