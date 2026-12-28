// Episode 2, scene 2. Sunday. Approved sound: preL2.wav
const S=require('./stage'),{cam,cl,mix,sm,rot,sin,cos,trk,dirs}=S;const V=S.talk('L2'),END=92.3;V.END=END;
const LS=require('./lstreet'),ST=LS.make('day'),L=require('./lcast')(V,ST),{p:P,at:AT,person:PE,go}=L;
const snow=L.get('snow'),white=L.get('white'),jay=L.get('jayden'),des=L.get('desl'),mate=L.get('mate'),liz=L.get('liz'),cart=S.make('carter');cart.tint=S.tinter(ST.light);
//        1 cart  2 the vicar  3 the four  4 two close  5 empty street  6 two close  7 the tea  8 Snow  9 Lizzie  10 write her down  11 the pump  12 close  13 home
const C=[0,6.2,10.5,24.70,31.90,36.62,42.86,52.32,62.2,72.62,77.97,82.6,85.42],shot=t=>{let i=0;while(i+1<C.length&&t>=C[i+1])i++;return i;};
const CAM=[[1610,1192,.86],[1130,1080,.94],[1690,1180,1.14],[1395,1150,1.72],[1776,999,.5405],[1395,1150,1.72],[2150,1160,1.1],[2030,1150,1.42],[1930,1150,1.13],[1725,1150,1.78],[2256,1180,1.0],[2560,1200,1.62],[2232,1180,1.0]];
const PV=1546,look=K=>{const x=trk(K[0][1],K.slice(1).map(q=>[q[0],.16,q[1]])),y=trk(K[0][2],K.slice(1).map(q=>[q[0],.16,q[2]]));return t=>[x(t),y(t)];};
// turning round: the drawing narrows, swaps over while it is moving, and opens out. K: [[time, new direction, how long]]
const turn=(d0,K)=>t=>{let d=d0;for(const [T,n,l=.2]of K){if(t<T-l/2)break;const u=cl((t-T+l/2)/l);d=mix(d,n,u*u*(3-2*u));}return Math.sign(d||1)*Math.max(.6,Math.abs(d));};
const T=trk;
// ---------------------------------------------------------------- the cart: he walks at one pace from before the scene starts
const VX=375,DT=.46,WS=.73,xc=t=>1812+VX*(t-5.6);
function carter(c,t){const x=xc(t);if(x<200||x-1000*WS>CAM[shot(t)][0]+1300)return;const B=cart,J=B.J,n0=Math.floor(t/DT)-3,f={F:[[],[]],N:[[],[]]},st=VX*DT/WS,W=k=>(xc(0)+VX*k*DT)/WS;for(let i=0;i<8;i++){const k=n0+i,s=((k%2)+2)%2?'N':'F';f[s][0].push(k*DT);f[s][1].push(W(k)+st*.42);}
  const X=x/WS,legs={};for(const k of['F','N']){const Q=J.legs[k],jj=k==='F'?{ank:Q.ank,toe:J.toe,heel:J.heel}:{ank:Q.ank,toe:B.toeN,heel:B.heelN},off=k==='F'?-90:158,z=S.foot(jj,f[k][0],f[k][1],t,{air:DT*.86});legs[k]={x:z.x-X+off,y:z.y+(k==='N'?4:0),a:z.a,air:z.air};}
  const h=t/DT*Math.PI,p={x:0,y:9-9*cos(2*h-.5),legs,chest:1.5*sin(2*h),head:2+1.6*sin(2*h+.7),armN:{},armF:{u:-16*sin(h),f:-14*sin(h-.4)-6},coat:-.5+.45*sin(2*h-.6),lid:S.blink(t,[3.6,5.2,7.1])};
  c.fillStyle=ST.shade;c.beginPath();c.ellipse(x-560*WS,1790,330*WS+60,26,0,0,7);c.fill();c.beginPath();c.ellipse(x+30,1786,150,18,0,0,7);c.fill();B.go(c,p,{x,y:1784,s:WS},x/(191*WS),{shake:.7*sin(t*23)*Math.max(0,sin(t*5.1))+.4*sin(t*31)});}
// ---------------------------------------------------------------- the Reverend
const SF=[842,640],hanky=(w,b=0)=>({late:w>.5?1:0,...dirs(white,'F',w>.5?'hanky':'low',mix(88,57,w)+b,mix(-8,-112,w)+b,mix(-20,-130,w)+b)});
const wLip=t=>V.lip('white',t)[0];
function whiteFace(p,t){p.face.brow=T(.3,[[7.7,.25,.9],[10.2,.4,.4],[13.0,.4,-.1],[15.9,.35,.6],[18.4,.4,.2],[22.4,.3,.9],[24.6,.4,.0],[31.2,.4,-.2],[33.1,.5,.2],[36.7,.3,.6],[40.3,.25,1.0],[42.0,.4,.5],[63.9,.4,.5],[66.6,.5,.3],[74.4,.4,.2],[85.3,.4,.6]])(t);p.face.worry=T(.4,[[13.0,.4,.3],[16.0,.4,.7],[24.4,.5,1],[36.7,.4,.3],[41.8,.4,.2],[63.9,.4,.6],[66.7,.5,1.15],[74.4,.6,.8],[85.3,.4,.3]])(t);p.face.smile=T(0,[[13.0,.4,.35],[14.6,.4,0],[24.5,.4,-.5],[37,.4,0],[63.8,.4,.35],[66.7,.5,-.5],[74.4,.5,-.3],[85.2,.4,.55],[88.0,.5,.35],[90.8,.6,.1]])(t);return p;}
function whiteB(t){const p=whiteFace(P('white',t),t);                                        // at the door
  const kn=[6.60,7.15].reduce((m,k)=>m+Math.exp(-(((t-k)/.045)**2)),0),kk=1-sm(t,7.26,7.5);
  if(kk>0)p.armF={v:'knock',u:-4+4*kn+10*(1-kk),f:-9+13*kn+44*(1-kk),h:-9+15*kn+44*(1-kk)};else{const w=T(0,[[7.36,.3,1,.9],[7.72,.24,0,.9],[10.05,.3,1,.9]])(t);p.armF=hanky(w,-4*wLip(t));}
  p.head+=T(-2,[[7.15,.3,-6],[7.55,.3,3],[7.8,.3,-5],[9.2,.4,-1],[9.9,.4,2]])(t);p.chest+=T(3,[[7.2,.3,-1],[7.75,.35,7],[9.9,.5,2]])(t);p.armN={u:T(0,[[7.8,.35,22,.8],[9.6,.5,2]])(t),f:T(0,[[7.8,.35,-34,.8],[9.6,.5,-4]])(t)};p.face.gaze=look([[6.2,.3,-.3],[7.15,.2,-.8],[7.55,.95,.1]])(t);p.sh+=T(0,[[7.75,.25,10],[9.6,.5,0]])(t);return p;}
function whiteC(t){const p=whiteFace(P('white',t),t),n=shot(t);const g=n===2?go('white',p,t,{t0:10.20,from:430,dt:.30,step:250,keepF:1,lean:7}):{on:0};
  // the hanky comes down when he talks and goes back up when he remembers the air
  const w=T(1,[[12.75,.3,0,.9],[14.35,.3,1,.9],[15.8,.3,0,.9],[20.8,.3,1,.9],[22.3,.3,0,.9],[29.4,.4,.42,.9],[31.1,.3,0,.9],[36.4,.3,1,.9],[40.15,.28,0,.9],[41.55,.3,1,.9]])(t);p.armF=hanky(w,1.2*sin(t*1.7)-5*wLip(t));
  const a=T(0,[[16.0,.4,1,.8],[19.2,.4,1.8,.8],[20.6,.5,0],[24.7,.5,.5,.8],[27.3,.6,0],[33.3,.4,.8],[35.0,.4,0],[40.3,.3,.7],[41.6,.4,0]])(t);if(g.on<.05)p.armN={u:p.armN.u-16*a,f:p.armN.f-44*a,h:-30*a};
  p.head+=T(0,[[12.9,.3,3],[14.6,.4,-1],[16.1,.35,-4],[18.4,.35,5],[20.8,.4,0],[22.4,.3,-5],[23.6,.5,2],[24.7,.5,5],[27.6,.6,2],[31.2,.35,6],[33.2,.5,0],[34.9,.5,7],[36.9,.4,-2],[40.3,.3,-6],[41.7,.4,0]])(t);p.chest+=T(0,[[16.0,.5,4],[20.7,.5,-1],[22.4,.4,3],[24.7,.6,-2],[33.2,.5,2],[36.8,.4,-3],[40.3,.3,4],[41.9,.5,0]])(t);
  p.face.gaze=look([[10.4,.95,.05],[12.1,.95,.2],[14.7,.9,.2],[17.9,.5,.9],[19.4,.95,.1],[21.1,.95,-.1],[23.8,.8,.25],[26.0,.2,.8],[27.4,.85,.2],[31.2,.4,.7],[33.2,.9,.2],[34.9,.3,.8],[36.6,.85,.2]])(t);p.face.lid=Math.max(p.face.lid,T(.05,[[24.6,.5,.25],[28,.4,.05],[31.1,.3,.35],[33.4,.4,.08],[36.6,.3,0]])(t));return p;}
// with his list: number forty
const pencil=on=>{white.onTop=on>.01?(B,p)=>{const h=B.arm.N.hand;B.line([[470,1168],[446,1196+0]],h,11);B.line([[474,1120],[468,1212]],h,13);B.line([[474,1122],[468,1208]],h,7,'#d9a441');B.poly([[464,1204],[472,1205],[466,1224]],h,'#2b2622');}:null;};
function whiteD(t){const p=whiteFace(P('white',t),t),n=shot(t),b=sin(t*1.6);p.armF={v:'list',u:.6*b+T(0,[[64.0,.5,10],[69.6,.6,26],[73.0,.6,20],[85.3,.5,24]])(t),f:b+T(0,[[64.0,.5,16],[69.6,.6,40],[73,.6,30],[85.3,.5,38]])(t),h:b+T(0,[[64.0,.5,14],[69.6,.6,40],[73,.6,30],[85.3,.5,38]])(t)};
  const pn=T(0,[[70.75,.42,1,.9],[71.75,.7,0]])(t);if(pn>.002)p.armN={u:p.armN.u-46*pn,f:p.armN.f-96*pn,h:-84*pn};
  const ok=T(0,[[85.5,.4,1,.8],[87.9,.5,0]])(t);p.armN={u:(p.armN.u||0)-26*ok,f:(p.armN.f||0)-74*ok,h:(p.armN.h||0)-70*ok};
  if(n===9){const k=T(0,[[74.7,.4,1,.8],[76.4,.6,.2]])(t);p.armN={u:p.armN.u-14*k,f:p.armN.f-40*k,h:-36*k};}
  p.head+=T(0,[[63.9,.35,-4],[65.6,.4,2],[66.6,.35,4],[69.7,.6,9],[72.8,.4,2],[74.6,.4,6],[76.3,.5,9],[78,.5,3],[85.3,.35,-3],[86.6,.4,3],[88.2,.5,-1],[90.8,.5,4]])(t);p.chest+=T(0,[[63.9,.5,4],[66.7,.5,-3],[69.7,.6,4],[74.5,.5,-1],[85.3,.5,5],[88.2,.6,1]])(t);p.sh+=T(0,[[66.6,.3,7],[69.6,.9,-7],[74.4,.4,5],[76.6,.8,-6]])(t);
  p.face.gaze=look([[62.2,.95,.1],[63.7,.9,.35],[70.9,.6,.8],[71.7,.9,.35],[72.8,.95,.1],[74.4,.95,.15],[75.9,.3,.8],[78,.95,.1],[80.7,.95,.0],[85.4,.95,.25],[88.2,.95,.1],[90.0,.95,.1]])(t);p.face.lid=Math.max(p.face.lid,T(.05,[[69.6,.6,.3],[73,.4,.1],[75.7,.5,.32],[78,.4,.05]])(t));return p;}
// ---------------------------------------------------------------- Jayden
function jayP(t){const p=P('jayden',t);p.face.brow=T(.2,[[2.0,.4,.5],[5.4,.4,.3],[7.9,.2,1],[10.8,.4,.3],[14.4,.3,.9],[16.4,.4,.3],[23.2,.3,.9],[27.8,.3,1.1],[31.3,.2,.2],[36.7,.3,.6],[40.4,.3,.2],[42.95,.35,1.15],[44.6,.3,.4],[49.3,.3,.9],[52.3,.25,1.2],[56.2,.3,.7],[66.7,.3,.9],[72.5,.3,.6],[85,.3,.8],[87.8,.25,1.2],[90.8,.4,.3]])(t);p.face.worry=T(.1,[[24.8,.4,.6],[27.8,.3,.8],[31.4,.3,1.2],[36.7,.4,.4],[43.0,.4,1],[56.2,.3,1],[58.0,.4,.6],[66.7,.4,1.2],[85,.3,1],[90.8,.4,1.3]])(t);p.face.smile=T(.15,[[10.9,.3,.45],[14.3,.4,.05],[22.6,.3,.35],[24.7,.4,-.2],[31.3,.3,-.5],[36.6,.3,.1],[41.6,.3,.3],[43,.4,-.3],[66.7,.4,-.5]])(t);
  p.head+=T(0,[[2.1,.5,-3],[7.9,.25,-5],[10.7,.4,2],[14.4,.3,-4],[16.3,.5,2],[23.5,.4,7],[25,.5,0],[27.8,.3,-5],[30.9,.5,2],[36.6,.3,-4],[38.6,.35,3],[40.3,.4,-2],[41.6,.3,3],[42.95,.5,6],[44.4,.4,-3],[46.6,.4,2],[49.4,.35,-4],[52.35,.25,-7],[54.2,.5,0],[56.3,.35,5],[58.2,.5,1],[66.6,.4,4],[72.55,.35,-4],[74.4,.5,2],[78,.5,0],[87.8,.25,-5],[90.9,.5,6]])(t);
  p.chest+=T(0,[[14.4,.4,4],[16.4,.5,0],[27.8,.35,5],[31.2,.4,-3],[36.6,.35,5],[40.2,.5,0],[44.5,.4,5],[47.8,.5,1],[49.4,.4,5],[51.3,.5,1],[52.3,.25,-6],[54.5,.6,1],[56.3,.4,5],[58.3,.5,0],[72.5,.4,5],[74.6,.5,0],[87.75,.3,9],[90.9,.6,2]])(t);
  const k=T(0,[[14.4,.35,1,.8],[16,.5,0],[27.9,.3,.8,.8],[30.7,.5,0],[36.7,.3,1.1,.8],[38.7,.3,.5,.8],[39.6,.4,0],[44.6,.35,1.1,.8],[47.5,.5,.2],[49.4,.35,1,.8],[51,.5,0],[72.5,.35,1,.8],[74.3,.5,0]])(t);p.armF={u:mix(40,12,k),f:mix(94,30,k),h:mix(98,20,k)};p.armN={u:p.armN.u-6*k,f:-6-16*k,h:-4};
  const r=T(0,[[87.7,.3,1,.85],[90.9,.6,0]])(t);if(r>0)p.armF={u:mix(p.armF.u,-14,r),f:mix(p.armF.f,-6,r),h:mix(p.armF.h,-10,r)};return p;}
const jG={0:[[0,.95,-.15],[3.3,-.3,.3],[4.3,.3,.7],[4.9,.95,.4],[5.7,.95,.2]],1:[[6.2,.95,.2],[7.75,.95,-.05]],2:[[10.5,.95,-.05],[10.8,-.9,0],[12.0,.95,-.1],[20.9,-.95,-.1],[22.4,.95,-.1],[23.4,-.9,.8],[24.5,.95,-.1]],3:[[24.7,.95,-.1],[31.7,.2,.6]],4:[[31.9,.9,-.2]],5:[[36.6,.95,-.1],[41.7,.95,-.1],[42.4,.3,-.7]],6:[[42.8,.2,-.6],[43.2,.95,-.05],[47.9,.95,-.1]],7:[[52.3,.95,-.1],[55.0,.95,.0]],8:[[62.2,.95,-.05],[66.5,.95,.15],[70.8,.6,.1],[71.9,.95,.2]],9:[[72.6,.95,-.1]],10:[[78,.95,.05]],11:[[82.6,.95,.05]],12:[[85.4,.6,-.1],[86.9,.95,.1],[89.8,.95,-.2]]};
const jGz=Object.fromEntries(Object.entries(jG).map(([k,v])=>[k,look(v)]));
// ---------------------------------------------------------------- Mate
const mG={0:look([[0,.9,-.2],[3.2,-.8,.2],[4.4,.2,.7],[5.2,.9,.5]]),1:look([[6.2,.9,.4],[8.0,.9,-.1]]),2:look([[10.4,.9,-.1],[17.8,.6,.9],[19.6,.9,-.1],[23.3,-.8,.7],[24.4,.9,-.1]]),6:look([[42.8,.9,-.1]]),7:look([[52,.9,-.2]]),8:look([[62,.9,.1]])};
function mateP(t){const n=shot(t),p=P('mate',t);p.face.gaze=(mG[n]||mG[n===3||n===5?2:8])(t);p.head+=T(0,[[3.2,.5,-4],[5.2,.5,3],[8,.3,-6],[10.6,.35,5],[12.6,.4,-3],[17.8,.5,8],[19.6,.5,0],[31.2,.6,6],[43.2,.5,-3],[52.3,.3,-8],[54,.6,0]])(t);p.lv.droop=T(0,[[24.8,.8,.35],[31.3,.8,.8],[43,.8,.4]])(t);p.lv.bloom=(p.lv.bloom||0)+T(0,[[10.7,.4,.4],[13.2,.6,0]])(t);const a=T(0,[[10.75,.35,1,.8],[12.6,.5,0]])(t);p.armF={u:6-24*a,f:16-86*a};return p;}
// ---------------------------------------------------------------- Des and his tea
const HG=[322,366],hatA=t=>sm(t,4.5,4.9)*(1-sm(t,5.98,6.4)),hatB=t=>sm(t,4.92,5.2)*(1-sm(t,5.68,5.94));
const sip=T(0,[[1.05,.4,1,.9],[1.75,.4,0,.9],[20.0,.35,.7,.9],[20.75,.3,0,.9],[42.95,.45,1.08,.9],[44.5,.45,0,.9]]),aim=T(0,[[47.95,.4,1,.8],[49.9,.5,0]]),held=T(0,[[54.95,.35,1,.9],[57.2,.5,0]]),sag=T(0,[[56.6,.7,.6],[66.7,.8,1],[88,.8,1.3]]);
function desP(t){const p=P('desl',t),s=sip(t),a=aim(t),h=held(t),q=sag(t);p.armF={v:'mug',u:.8*sin(t*1.5)-40*s-30*a+12*h+8*q,f:1.2*sin(t*1.5-.5)-88*s+25*a+22*h+14*q,h:.8*sin(t*1.5-.8)-74*s+8*a+6*h+4*q};{const lo=T(0,[[61.4,.7,1,.95]])(t);if(lo>0){des.pose(p);const w=des.arm.F.W;p.armF={v:'mug',w:[mix(w[0],806,lo),mix(w[1],1006+6*sin(t*1.5),lo)],h:mix(p.armF.h,2,lo)};}}
  p.head+=T(0,[[1.05,.4,-10],[1.8,.4,1],[3.3,.4,3],[20.0,.35,-7],[20.75,.3,-4],[22.3,.4,2],[23.35,.4,15],[24.6,.4,2],[42.95,.45,-13],[44.55,.45,1],[48.0,.4,-3],[50.1,.4,2],[52.35,.2,-9],[53.8,.4,-3],[55.2,.4,-6],[57.3,.5,2],[60,.5,4],[66.7,.6,8],[79,.6,4],[88,.8,9]])(t);
  p.face.open=Math.max(p.face.open,14*sm(s,.7,1));p.face.gaze=look([[0,.95,-.2],[1.9,.95,.1],[3.0,.95,.25],[4.0,.95,.5],[5.4,.7,.7],[6.1,-.2,.6],[7.8,.95,.1],[20,.8,.4],[20.8,.95,.05],[23.35,.4,.98],[24.6,.95,.1],[42.9,.7,.5],[44.6,.95,.15],[48,.95,-.05],[50.2,.95,.15],[52.3,.95,-.1],[58.7,.8,.6],[60,.95,-.1],[62.2,.95,.1],[69,.7,.8],[72,.95,.1],[88.2,.6,.9],[90.9,.95,0]])(t);
  p.face.brow=T(.2,[[2,.3,.7],[3.4,.4,.2],[20.8,.25,1],[22.4,.4,.5],[23.4,.3,.1],[25,.4,.3],[44.6,.4,.9],[49.9,.4,.3],[51.0,.3,.9],[52.3,.18,1.5],[54,.4,.7],[58,.4,.3],[60.2,.4,.7]])(t);p.face.worry=T(0,[[21,.4,.3],[24.8,.4,.6],[31.3,.4,.9],[42.9,.4,.0],[52.3,.3,.7],[57,.4,.4],[60,.4,.9],[66.7,.5,1.2]])(t);p.face.smile=T(.5,[[24.8,.4,.1],[42.8,.4,.55],[52.3,.3,.15],[60,.4,0],[66.7,.5,-.15]])(t);
  if(t>52.3&&t<58.7){p.face.lid=t>54.9&&t<56.6?-.06:p.face.lid;p.chest-=3*sm(t,52.3,52.6);}
  // one boot lifts so he can look under it
  const b=T(0,[[23.5,.3,1,.9],[24.45,.25,0,.9]])(t);p.legs.F={...p.legs.F,x:p.legs.F.x+26*b,y:p.legs.F.y-60*b,a:-24*b};
  // the hat
  des.hatOff=false;const ha=hatA(t),hb=hatB(t);if(ha>.001){const R=[165,545],W0=[198,680];des.pose(p);const g0=des.head(...HG),hh=mix(4,14,hb),tgt=[g0[0]-8*hb,g0[1]-44*hb],o=rot([R[0]-W0[0],R[1]-W0[1]],[0,0],hh),wt=[tgt[0]-o[0],tgt[1]-o[1]],rest=[304,1118];p.hat=-8*hb;p.haty=-44*hb;p.hatx=-6*hb;p.armN={v:ha>.4?'upN':'armN',late:1,w:[mix(rest[0],wt[0],ha)-70*sin(Math.PI*ha),mix(rest[1],wt[1],ha)],h:ha>.4?hh:-40*ha,bend:1};}
  return p;}
// ---------------------------------------------------------------- Doctor Snow
function snowP(t){const p=P('snow',t),n=shot(t);p.face.brow=T(.1,[[52.4,.3,.7],[54.6,.4,.2],[57.7,.3,.5],[59.7,.4,.8],[80.4,.3,.7],[82.5,.25,1],[84.6,.4,.3]])(t);p.face.worry=T(.2,[[59.7,.4,.7],[82.5,.3,1.1]])(t);p.face.smile=-.1;
  if(n===6){go('snow',p,t,{t0:50.62,from:760,dt:.27,step:330,lean:8});p.face.gaze=[.95,.1];return p;}
  if(n===7){const near=T(0,[[54.95,.35,1,.9],[57.15,.5,0]])(t),eye=T(0,[[55.3,.28,-1,.85],[55.95,.28,1,.85],[56.7,.4,0]])(t);p.chest+=T(9,[[54.2,.5,4],[55.0,.4,12],[57.3,.5,3],[58.7,.5,1],[59.9,.4,4]])(t);p.hip+=4*near;p.head+=T(4,[[55.1,.4,3],[57.3,.5,-1],[58.6,.4,9],[59.75,.35,-3]])(t)+7*eye;p.x+=16*eye*near;
    p.face.gaze=look([[52.3,.95,.05],[53.9,.8,.3],[55.2,.75,-.05],[55.95,.98,-.05],[56.7,.8,.4],[57.6,.95,.0],[58.6,.5,.95],[59.65,.95,-.05],[61.4,.95,.0]])(t);
    if(t<57.6){if(near>.02){const m=S.inv('snow',{...SA},...wristOfDes(t)),w0=[846,1150];const u=near;p.armF={v:u>.35?'palm':'armF',w:[mix(w0[0],m[0]-104,u),mix(w0[1],m[1]+62,u)],h:mix(60,4,u)};}}
    else{const k=T(0,[[57.75,.42,1,.9]])(t),wr=t>58.72&&t<60.0?1:0,z=wr*sin(t*31)*(.6+.4*sin(t*9));p.armF=k>.4?{v:'book',u:14*(1-k)+.6*sin(t*1.5),f:30*(1-k)}:{u:-10*k/.4,f:-40*k/.4};p.armN=k>.4?{v:'note',u:12*(1-k)+z*.7,f:34*(1-k)+z*2.4,h:34*(1-k)+z*4}:{u:-8*k/.4,f:-50*k/.4};}
    return p;}
  // by the pump: he has been looking at the water
  p.armF={v:'book',u:.6*sin(t*1.5),f:0};p.armN={v:'note',u:.8*sin(t*1.4),f:T(0,[[82.6,.35,-16,.8],[84.6,.5,0]])(t)+sin(t*1.4),h:T(0,[[82.6,.35,-26,.8],[84.6,.5,0]])(t)};p.head+=T(6,[[80.35,.35,-2],[82.45,.3,-6],[83.9,.4,3],[87,.5,-2],[90.8,.5,5]])(t);p.chest+=T(3,[[80.4,.4,5],[82.45,.35,9],[84.4,.5,3]])(t);
  p.face.gaze=look([[62,.9,.5],[78,.9,.45],[80.3,.95,.15],[81.5,.95,.35],[85.3,.95,.35],[86.9,-.2,.3],[87.8,-.95,.1],[90.9,-.8,.3]])(t);return p;}
// ---------------------------------------------------------------- Lizzie
const JB=[2694,1500],LS_=.285;                                                         // the jug stands on the basin, under the spout
const pumpU=t=>{const K=[[77.6,.10],[78.05,.10],[78.40,.34],[78.80,.06],[79.20,.34],[79.62,.06],[79.98,.32],[80.36,.05],[81.0,0]];let i=0;while(i+1<K.length&&t>=K[i+1][0])i++;if(i+1>=K.length)return 0;const u=cl((t-K[i][0])/(K[i+1][0]-K[i][0]));return mix(K[i][1],K[i+1][1],u*u*(3-2*u));};
const flow=T(0,[[78.15,.2,1],[80.45,.45,0]]),jugFull=t=>cl((t-78.2)/2.2);
function lizFace(p,t){p.face.worry=T(.6,[[64,.3,.4],[66.4,.4,1.1],[70,.5,.9],[81.5,.3,.7],[82.7,.25,1.1],[85.6,.5,.45],[88,.3,.8]])(t);p.face.brow=T(.1,[[64,.3,.6],[66.4,.4,.0],[80.6,.3,.5],[82.7,.2,.9],[85.6,.5,.4]])(t);p.face.smile=T(-.2,[[66.3,.4,-.4],[81.4,.3,-.05],[82.7,.3,-.4],[86.0,.5,.12]])(t);return p;}
const O1=[2132,1306],O2=[2140,1500],LK=[[62.35,2132,1262,.92],[62.95,2134,1306,.97],[63.35,2150,1391,.985],[63.85,2206,1506,1]];
const HOME=[[86.95,2610,1604,1],[89.05,2148,1500,1],[89.42,2140,1391,.985],[89.8,2134,1306,.97],[90.35,2132,1262,.93]];
const along=(K,t)=>{let i=0;while(i+2<K.length&&t>=K[i+1][0])i++;const a=K[i],b=K[i+1],u=cl((t-a[0])/(b[0]-a[0]));return[1,2,3].map(j=>mix(a[j],b[j],u));};
// a walk where the ground isn't level: feet go up and down in time, body follows the path
function step_(p,t,hz,on,k=1){const h=t*hz*Math.PI,lf=Math.max(0,sin(h)),ln=Math.max(0,-sin(h));p.legs.F={x:p.legs.F.x+on*62*cos(h)*k,y:p.legs.F.y-on*lf*58,a:on*(lf>0?14*cos(h):0)};p.legs.N={x:p.legs.N.x-on*62*cos(h)*k,y:p.legs.N.y-on*ln*58,a:on*(ln>0?-14*cos(h):0)};p.y=(p.y||0)+on*7*(1-cos(2*h));p.skirt=(p.skirt||0)+on*.5*sin(h);p.braid=(p.braid||0)+on*7*sin(2*h-.7);p.chest+=on*2;}
function lizP(t){const n=shot(t),p=lizFace(P('liz',t),t);
  if(n===8||n===9){p.hold='jug';p.jug={full:0};p.armN={v:'jug',u:sin(t*1.5),f:sin(t*1.5)};const on=sm(t,62.3,62.45)*(1-sm(t,63.7,63.95));step_(p,t,2.5,on);p.head+=T(4,[[63.9,.3,-5],[66.45,.4,5],[68.6,.5,8],[70.6,.4,2]])(t);p.face.gaze=look([[62.2,.6,.6],[63.7,.95,-.35],[66.6,.5,.7],[67.6,.9,-.3],[68.9,.4,.85],[70.4,.95,-.3],[71.2,-.7,.1]])(t);p.face.lid=Math.max(p.face.lid,T(0,[[68.8,.4,.35],[70.4,.3,0]])(t));return p;}
  return p;}
function lizPump(c,t){                                                                    // hauling on a handle nearly as tall as she is
  const p=lizFace(P('liz',t),t),u=pumpU(t),g=LS.grip(u,.80),x=3140,y=1566,at=AT('liz',x,y,-1);const k=(u-.06)/.28;p.chest=-4+11*(1-k);p.hip=-2+3*(1-k);p.y=16*(1-k);p.head=3-6*k;p.face.gaze=[.95,mix(.5,.1,cl(k))];p.skirt=.3*(k-.5);p.braid=8*(k-.5);p.legs.N.x-=34;p.legs.F.x+=40;
  const HA=require('./handacts'),SKN=['#fbcaa9','#d99981','#9a5f42','#fde0c8'],g2=LS.grip(u,.70),w=S.inv('liz',at,g[0],g[1]),w2=S.inv('liz',at,g2[0],g2[1]);p.armN={v:'none'};p.armF={v:'none'};
  // both hands on the handle: the far arm goes on before her body, the near one after
  const arm=(sh,to)=>{const s0=liz.body(...sh),d=Math.hypot(to[0]-s0[0],to[1]-s0[1]),a=Math.atan2(to[1]-s0[1],to[0]-s0[0]),wr=[to[0]-52*cos(a),to[1]-52*sin(a)],m=[(s0[0]+wr[0])/2,(s0[1]+wr[1])/2+Math.max(20,210-d*.42)];HA.reach(liz,[s0,m,wr],104,70,'#b8402c','#8b2f20',q=>HA.hand(liz,'fist',wr,q,.50,SKN,{fat:2}));};
  const sk=liz.arms;let k0=0;liz.arms=function(k,f){if(f)return;arm(k==='F'?[800,712]:[552,716],k==='F'?w2:w);};PE(c,'liz',p,at);liz.arms=sk;}
{const pt=liz.part.bind(liz);liz.part=function(n,W){if(n==='ket'&&liz.noKet)return;return pt(n,W);};}
const jugStands=(c,t)=>{const s=LS_,I=(x,y)=>[x,y];liz.set(c,q=>[JB[0]-(q[0]-743)*s,JB[1]+(q[1]-1064)*s],s);c.fillStyle='rgba(30,28,36,.35)';c.beginPath();c.ellipse(JB[0]+6,JB[1]+1,38,7,0,0,7);c.fill();
  const H=[];for(let i=0;i<=16;i++){const u=i/16,v=1-u,b=[v*v*v,3*v*v*u,3*v*u*u,u*u*u],K=[[846,762],[962,730],[978,868],[876,912]];H.push([0,1].map(j=>K.reduce((m,k,l)=>m+b[l]*k[j],0)));}liz.line(H,I,36);liz.line(H,I,20,'#ecdfbe');liz.within([[600,690],[856,690],[852,784],[880,850],[888,905],[880,1090],[600,1090]],I,()=>liz.part('jug',I));};
// she lets go, comes round the front, and picks it up
const RND=[[80.62,3140,1566,1],[81.75,2830,1604,1],[82.0,2822,1604,1]];
function lizRound(c,t){const p=lizFace(P('liz',t),t),got=t>=82.12,[x,y,k]=along(RND,t),on=sm(t,80.62,80.8)*(1-sm(t,81.6,81.85));step_(p,t,2.6,on);p.face.gaze=look([[80.4,.95,.2],[80.9,.9,.7],[81.6,.95,-.35],[81.95,.9,.8]])(t);p.head+=T(2,[[81.55,.3,-4],[81.95,.3,8]])(t);const r=T(0,[[81.7,.36,1,.95],[82.16,.4,0]])(t);p.chest+=12*r;p.hip+=4*r;
  if(got){p.hold='jug';p.armN={v:'jug',u:0,f:0};p.jug={full:1};const at=AT('liz',x,y,-1);liz.pose(p);const b=liz.body(743,1064),w=S.inv('liz',at,...JB);const m=sm(t,82.12,82.55);p.ob=[mix(w[0]-b[0],0,m),mix(w[1]-b[1],0,m)];if(m<.99){const v=liz.body(620,1000);p.armN={v:'jug',w:[v[0]+p.ob[0],v[1]+p.ob[1]],h:0};}}
  else if(r>.02){const at=AT('liz',x,y,-1),w=S.inv('liz',at,JB[0]+34,JB[1]-64),w0=[896,1044];p.armF={w:[mix(w0[0],w[0],r),mix(w0[1],w[1],r)],h:-20*r,over:1};p.armN={w:[mix(462,w[0]-70,r),mix(1066,w[1]+20,r)],h:-30*r,late:1};}
  if(!got)jugStands(c,t);PE(c,'liz',p,AT('liz',x,y,-1));}
// between Snow and home, holding it with both arms
function lizHeld(c,t){const p=lizFace(P('liz',t),t);p.hold='jug';p.jug={full:1};p.armN={v:'jug',u:sin(t*1.5),f:sin(t*1.5)};let x=2610,y=1604,k=1,on=0;if(t<83.4&&t>=82.6){on=1-sm(t,83.1,83.4);x=2610+190*(1-sm(t,82.4,83.4));}
  if(t>=86.95){[x,y,k]=along(HOME,t);on=sm(t,86.95,87.2)*(1-sm(t,90.2,90.35));}
  step_(p,t,on&&t>86?2.7:2.4,on);p.head+=T(0,[[82.75,.25,-7],[84.35,.35,-2],[85.3,.35,-5],[86.95,.4,3]])(t);p.face.gaze=look([[82.6,.95,-.2],[82.8,.95,-.45],[84.45,.55,-.2],[84.95,.98,-.3],[86.95,.95,.1],[88.3,.9,.4]])(t);
  if(t>=88.0&&t<88.8)p.face.gaze=[-.6,.1];return[p,x,y,k];}
// ---------------------------------------------------------------- who stands where
const X={white:1240,jayden:1494,mate:1748,desl:2096},Y={white:PV+8,jayden:PV+4,mate:PV-16,desl:PV};
const DA={x:2096,y:PV,s:.372,dir:1},SA={x:2406,y:PV+8,s:.365,dir:-1};
function wristOfDes(t){const p=desP(t);des.pose(p);const W=des.arm.F.W;return S.spot('desl',DA)(W);}
const jD=turn(1,[[7.85,-1]]),mD=turn(1,[[8.05,-1]]),jT=turn(-1,[[43.35,1]]),mT=turn(-1,[[42.9,1,.1]]),dT=turn(-1,[[47.95,1],[50.15,-1]]),wT=turn(1,[[73.05,-1]]);
const lid=(p,a)=>{p.face.lid=Math.max(p.face.lid,a);return p;};
const J=(c,t,x,d,y=Y.jayden)=>{const p=jayP(t);p.face.gaze=jGz[shot(t)](t);PE(c,'jayden',p,AT('jayden',x,y,d));},M=(c,t,x,d)=>PE(c,'mate',mateP(t),AT('mate',x,Y.mate,d)),D=(c,t,x,d)=>PE(c,'desl',desP(t),AT('desl',x,Y.desl,d)),W=(c,t,x,d)=>PE(c,'white',whiteC(t),AT('white',x,Y.white,d));
const DR=t=>T(0,[[62.25,.62,1,.98],[90.33,.40,0,.99]])(t);
function lizDoor(c,t,back){let q;if(t<64){const [x,y,k]=along(LK,t);if((y<1300)!==back)return;const p=lizP(t);p.chest+=0;PE(c,'liz',p,AT('liz',x,y,t<63.75?-1:-1,LS_*k));}else if(!back&&t<78){const p=lizP(t),wk=t>71.1;let x=2206,y=1506;if(wk){const u=(t-71.1);x=2206+190*u;y=1506+34*cl(u/1.2);step_(p,t,2.5,sm(t,71.1,71.3));}PE(c,'liz',p,AT('liz',x,y,wk?turn(-1,[[71.1,1]])(t):-1));}}
const SHOT=[
 (c,t)=>{M(c,t,X.mate,1);D(c,t,X.desl,-1);J(c,t,X.jayden,1);carter(c,t);},
 (c,t)=>{const p=whiteB(t),dn=go('white',p,t,{t0:99,from:1,dt:.3});void dn;c.fillStyle=ST.shade;PE(c,'white',p,AT('white',478,1318,1));M(c,t,X.mate,mD(t));D(c,t,X.desl,-1);J(c,t,X.jayden,jD(t));carter(c,t);},
 (c,t)=>{M(c,t,X.mate,-1);D(c,t,X.desl,-1);J(c,t,X.jayden,-1);W(c,t,X.white,1);},
 (c,t)=>{M(c,t,X.mate,-1);J(c,t,X.jayden,-1);W(c,t,X.white,1);},
 (c,t)=>{M(c,t,X.mate,-1);D(c,t,X.desl,-1);J(c,t,X.jayden,turn(-1,[[32.35,1],[35.4,-1]])(t));W(c,t,X.white,1);},
 (c,t)=>{M(c,t,X.mate,-1);J(c,t,X.jayden,-1);W(c,t,X.white,1);},
 (c,t)=>{M(c,t,X.mate,mT(t));D(c,t,X.desl,dT(t));J(c,t,X.jayden,jT(t));},
 (c,t)=>{M(c,t,X.mate,1);D(c,t,X.desl,1);J(c,t,X.jayden,1);PE(c,'snow',snowP(t),SA);},
 (c,t)=>{M(c,t,1140,1);D(c,t,1372,1);J(c,t,1632,1);PE(c,'white',whiteD(t),AT('white',1880,PV+10,1));lizDoor(c,t,false);},
 (c,t)=>{D(c,t,1372,1);J(c,t,1632,1);lizDoor(c,t,false);PE(c,'white',whiteD(t),AT('white',1880,PV+10,wT(t)));},
 (c,t)=>{D(c,t,1376,1);J(c,t,1630,1);PE(c,'white',whiteD(t),AT('white',1868,PV+10,1));PE(c,'snow',snowP(t),AT('snow',2360,PV+2,1));if(t<80.62){jugStands(c,t);lizPump(c,t);}else lizRound(c,t);},
 (c,t)=>{PE(c,'snow',snowP(t),AT('snow',2360,PV+2,1));const [p,x,y]=lizHeld(c,t);PE(c,'liz',p,AT('liz',x,y,-1));},
 (c,t)=>{D(c,t,1376,1);J(c,t,1630,1);PE(c,'white',whiteD(t),AT('white',1868,PV+10,1));PE(c,'snow',snowP(t),AT('snow',2360,PV+2,1));if(t<89.8+.02){const [p,x,y,k]=lizHeld(c,t);PE(c,'liz',p,AT('liz',x,y,-1,LS_*k));}}];
function frame(c,t){const n=shot(t);cam(c,...CAM[n]);if(n===4){}pencil(n===8?T(0,[[70.75,.3,1],[72.3,.3,0]])(t):0);
  const inHall=c=>{if(n===8&&t<62.96)lizDoor(c,t,true);if(n===12&&t>=89.82&&t<90.6){const [p,x,y,k]=lizHeld(c,t);S.put(c,liz,'liz',p,AT('liz',x,y,-1,LS_*k));}};
  ST.back(c,t,{d2:DR(t),in2:inHall});const pump=()=>ST.pump(c,t,n===10?{ang:pumpU(t),flow:flow(t),to:t<82?JB[1]-92:undefined,drip:t>82}:{});
  if(n===6&&t>50.4)PE(c,'snow',snowP(t),AT('snow',2406,1492,-1));pump();SHOT[n](c,t);ST.air(c,t,{});c.setTransform(1,0,0,1,0,0);}
module.exports={END,frame,C};if(require.main===module)S.run(module.exports);
