// Episode 2, scene 2. Sunday. Approved sound: preL2.wav
const S=require('./stage'),{cam,cl,mix,sm,rot,sin,cos,trk,dirs}=S;const V=S.talk('L2'),END=92.3;V.END=END;
const LS=require('./lstreet'),ST=LS.make('day'),L=require('./lcast')(V,ST),{p:P,at:AT,person:PE,go0}=L;
// the shared walk lets the body sink as the back leg stretches and then jump up when that foot lifts. here the hips stay as low as the legs need and come up smoothly
const smoothY=(f,t,d)=>{const H=[];for(let k=-24;k<=24;k++)H.push(f(t+k*d));let a=0,w=0;for(let k=-12;k<=12;k++){const g=1+Math.cos(k/13*Math.PI);let m=-1e9;for(let j=k+12;j<=k+36;j++)if(H[j]>m)m=H[j];a+=g*m;w+=g;}return a/w;};
const go=(n,p,t,w)=>{const dt=w.dt||.40,r=go0(n,p,t,w);if(t<w.t0-3*dt||t>w.t0+dt*(Math.max(2,Math.round(w.from/(w.s||L.CAST[n].s)/(w.step||L.CAST[n].step)))+1)+1)return r;p.y=Math.max(p.y||0,smoothY(T=>{const q=P(n,T);q.y=0;go0(n,q,T,w);return q.y;},t,dt*.03));return r;};
const snow=L.get('snow'),white=L.get('white'),jay=L.get('jayden'),des=L.get('desl'),mate=L.get('mate'),liz=L.get('liz'),cart=S.make('carter');cart.tint=S.tinter(ST.light);
//        1 cart  2 the vicar  3 the four  4 two close  5 empty street  6 two close  7 the tea  8 Snow  9 Lizzie  10 write her down  11 the pump  12 close  13 home  14 up the steps
const C=[0,6.2,10.5,24.70,31.90,36.62,42.86,52.32,62.2,72.62,77.97,82.6,85.42,87.86],shot=t=>{let i=0;while(i+1<C.length&&t>=C[i+1])i++;return i;};
const CAM=[[1610,1192,.86],[1130,1080,.94],[1690,1180,1.14],[1395,1150,1.72],[1776,999,.5405],[1395,1150,1.72],[2150,1160,1.1],[2030,1150,1.42],[2130,1180,1.56],[1725,1150,1.78],[2256,1180,1.0],[2560,1200,1.62],[2170,1182,1.04],[2170,1205,1.36]];
const PV=1546,look=K=>{const x=trk(K[0][1],K.slice(1).map(q=>[q[0],.16,q[1]])),y=trk(K[0][2],K.slice(1).map(q=>[q[0],.16,q[2]]));return t=>[x(t),y(t)];};
// nobody turns round in view: one drawing is one angle, so people already face the new way when a shot begins, and eyes, head and body do the rest
const T=trk;
// ---------------------------------------------------------------- the cart: he walks at one pace from before the scene starts
const VX=375,DT=.46,WS=.73,xc=t=>1812+VX*(t-5.6);
function carter(c,t){const x=xc(t);if(x<200||x-1000*WS>CAM[shot(t)][0]+1300)return;const B=cart,J=B.J,n0=Math.floor(t/DT)-3,f={F:[[],[]],N:[[],[]]},st=VX*DT/WS,W=k=>(xc(0)+VX*k*DT)/WS;for(let i=0;i<8;i++){const k=n0+i,s=((k%2)+2)%2?'N':'F';f[s][0].push(k*DT);f[s][1].push(W(k)+st*.42);}
  const X=x/WS,legs={};for(const k of['F','N']){const Q=J.legs[k],jj=k==='F'?{ank:Q.ank,toe:J.toe,heel:J.heel}:{ank:Q.ank,toe:B.toeN,heel:B.heelN},off=k==='F'?-90:158,z=S.foot(jj,f[k][0],f[k][1],t,{air:DT*.86});legs[k]={x:z.x-X+off,y:z.y+(k==='N'?4:0),a:z.a,air:z.air};}
  const h=t/DT*Math.PI,p={x:0,y:9-9*cos(2*h-.5),legs,chest:1.5*sin(2*h),head:2+1.6*sin(2*h+.7),armN:{},armF:{u:-16*sin(h),f:-14*sin(h-.4)-6},coat:-.5+.45*sin(2*h-.6),lid:S.blink(t,[3.6,5.2,7.1])};
  c.fillStyle=ST.shade;c.beginPath();c.ellipse(x-560*WS,1790,330*WS+60,26,0,0,7);c.fill();c.beginPath();c.ellipse(x+30,1786,150,18,0,0,7);c.fill();B.go(c,p,{x,y:1784,s:WS},x/(191*WS),{shake:.7*sin(t*23)*Math.max(0,sin(t*5.1))+.4*sin(t*31)});}
const climb=require('./people/climb');
// down off the doorstep, one boot at a time, and away along the street. after the cut he comes in from the side
const OFF={start:{x:478,y:1318},steps:[['F',9.66,9.94,548,1391],['N',10.05,10.32,636,1496],['F',10.40,10.64,736,1546]]};
// ---------------------------------------------------------------- the Reverend
const SF=[842,640],hanky=(w,b=0)=>({late:w>.5?1:0,...dirs(white,'F',w>.5?'hanky':'low',mix(88,57,w)+b,mix(-8,-112,w)+b,mix(-20,-130,w)+b)});
const wLip=t=>V.lip('white',t)[0];
function whiteFace(p,t){p.face.brow=T(.3,[[7.7,.25,.9],[10.2,.4,.4],[13.0,.4,-.1],[15.9,.35,.6],[18.4,.4,.2],[22.4,.3,.9],[24.6,.4,.0],[31.2,.4,-.2],[33.1,.5,.2],[36.7,.3,.6],[40.3,.25,1.0],[42.0,.4,.5],[63.9,.4,.5],[66.6,.5,.3],[74.4,.4,.2],[85.3,.4,.6]])(t);p.face.worry=T(.4,[[13.0,.4,.3],[16.0,.4,.7],[24.4,.5,1],[36.7,.4,.3],[41.8,.4,.2],[63.9,.4,.6],[66.7,.5,1.15],[74.4,.6,.8],[85.3,.4,.3],[91.0,.5,.9]])(t);p.face.smile=T(0,[[13.0,.4,.35],[14.6,.4,0],[24.5,.4,-.5],[37,.4,0],[63.8,.4,.35],[66.7,.5,-.5],[74.4,.5,-.3],[85.2,.4,.55],[89.0,.6,.3],[91.0,.5,-.35]])(t);return p;}
function whiteB(t){const p=whiteFace(P('white',t),t);                                        // at the door
  const kn=[6.60,7.15].reduce((m,k)=>m+Math.exp(-(((t-k)/.045)**2)),0),kk=1-sm(t,7.26,7.5);
  if(kk>0)p.armF={v:'knock',u:-4+4*kn+10*(1-kk),f:-9+13*kn+44*(1-kk),h:-9+15*kn+44*(1-kk)};else{const w=T(0,[[7.36,.3,1,.9],[7.72,.24,0,.9],[10.05,.3,1,.9]])(t);p.armF=hanky(w,-4*wLip(t));}
  p.head+=T(-2,[[7.15,.3,-6],[7.55,.3,3],[7.8,.3,-5],[9.2,.4,-1],[9.9,.4,2]])(t);p.chest+=T(3,[[7.2,.3,-1],[7.75,.35,7],[9.9,.5,2]])(t);p.armN={u:T(0,[[7.8,.35,22,.8],[9.6,.5,2]])(t),f:T(0,[[7.8,.35,-34,.8],[9.6,.5,-4]])(t)};p.face.gaze=look([[6.2,.3,-.3],[7.15,.2,-.8],[7.55,.95,.1]])(t);p.sh+=T(0,[[7.75,.25,10],[9.6,.5,0]])(t);return p;}
function whiteC(t){const p=whiteFace(P('white',t),t),n=shot(t);const g=n===2?go('white',p,t,{t0:10.36,from:585,dt:.29,step:250,keepF:1,lean:7}):{on:0};
  // the hanky comes down when he talks and goes back up when he remembers the air
  const w=T(1,[[12.75,.3,0,.9],[14.35,.3,1,.9],[15.8,.3,0,.9],[20.8,.3,1,.9],[22.3,.3,0,.9],[29.4,.4,.42,.9],[31.1,.3,0,.9],[36.4,.3,1,.9],[40.15,.28,0,.9],[41.55,.3,1,.9]])(t);p.armF=hanky(w,1.2*sin(t*1.7)-5*wLip(t));
  const a=T(0,[[16.0,.4,1,.8],[19.2,.4,1.8,.8],[20.6,.5,0],[40.3,.3,.7],[41.6,.4,0]])(t);if(g.on<.05)p.armN={u:p.armN.u-16*a,f:p.armN.f-44*a,h:-30*a};
  p.head+=T(0,[[12.9,.3,3],[14.6,.4,-1],[16.1,.35,-4],[18.4,.35,5],[20.8,.4,0],[22.4,.3,-5],[23.6,.5,2],[24.7,.5,5],[27.6,.6,2],[31.2,.35,6],[33.2,.5,0],[34.9,.5,7],[36.9,.4,-2],[40.3,.3,-6],[41.7,.4,0]])(t);p.chest+=T(0,[[16.0,.5,4],[20.7,.5,-1],[22.4,.4,3],[24.7,.6,-2],[33.2,.5,2],[36.8,.4,-3],[40.3,.3,4],[41.9,.5,0]])(t);
  p.face.gaze=look([[10.4,.95,.05],[12.1,.95,.2],[14.7,.9,.2],[17.9,.5,.9],[19.4,.95,.1],[21.1,.95,-.1],[23.8,.8,.25],[26.0,.2,.8],[27.4,.85,.2],[31.2,.4,.7],[33.2,.9,.2],[34.9,.3,.8],[36.6,.85,.2]])(t);p.face.lid=Math.max(p.face.lid,T(.05,[[24.6,.5,.25],[28,.4,.05],[31.1,.3,.35],[33.4,.4,.08],[36.6,.3,0]])(t));return p;}
// with his list: number forty
const pencil=on=>{white.onTop=on>.01?(B,p)=>{const h=B.arm.N.hand;B.line([[470,1168],[446,1196+0]],h,11);B.line([[474,1120],[468,1212]],h,13);B.line([[474,1122],[468,1208]],h,7,'#d9a441');B.poly([[464,1204],[472,1205],[466,1224]],h,'#2b2622');}:null;};
// n 9: he is already facing Jayden, but his eyes are still on her. n 12: kind to Lizzie, then to the doctor, then he watches her in, and last he looks at the boy
const wG8=look([[62.2,.95,.1],[63.7,.9,.35],[70.9,.6,.8],[71.7,.9,.35]]),wG9=look([[72.5,.9,.1],[73.2,.95,.1],[74.5,.95,.2],[75.9,.3,.8],[77.3,.95,.2]]),wG10=look([[77.9,.95,.1],[80.7,.95,.0],[81.7,.95,.2],[85.3,.95,.4],[86.42,.95,-.08],[87.62,.95,.35],[88.75,.95,.0],[90.95,-.5,.65]]);
function whiteD(t){const p=whiteFace(P('white',t),t),n=shot(t),b=sin(t*1.6);p.armF={v:'list',u:.6*b+T(0,[[64.0,.5,10],[69.6,.6,26],[73.0,.6,20],[85.3,.02,14]])(t),f:b+T(0,[[64.0,.5,16],[69.6,.6,40],[73,.6,30],[85.3,.02,88]])(t),h:b+T(0,[[64.0,.5,14],[69.6,.6,40],[73,.6,30],[85.3,.02,48]])(t)};
  const pn=T(0,[[70.75,.42,1,.9],[71.75,.7,0]])(t);if(pn>.002)p.armN={u:p.armN.u-46*pn,f:p.armN.f-96*pn,h:-84*pn};
  // a mild hand to the doctor: no need for that
  const ok=T(0,[[86.42,.42,1,.85],[87.72,.55,0]])(t);p.armN={u:(p.armN.u||0)-68*ok+7*sm(t,87.9,88.3),f:(p.armN.f||0)-92*ok,h:(p.armN.h||0)-112*ok};
  p.head+=T(0,[[63.9,.35,-4],[65.6,.4,2],[66.6,.35,4],[69.7,.6,9],[72.8,.4,2],[74.6,.4,6],[76.3,.5,9],[78,.5,3],[85.3,.02,5],[86.6,.35,-2],[88.05,.4,3],[89.1,.5,-4],[91.2,.5,6]])(t);p.chest+=T(0,[[63.9,.5,4],[66.7,.5,-3],[69.7,.6,4],[74.5,.5,-1],[85.3,.02,4],[86.45,.4,7],[87.8,.6,1]])(t);p.sh+=T(0,[[66.6,.3,7],[69.6,.9,-7],[74.4,.4,5],[76.6,.8,-6]])(t);
  if(n===9){p.back=1;p.head=-p.head+2;p.chest=p.chest*.3-3;}p.face.gaze=(n===8?wG8:n===9?wG9:wG10)(t);p.face.lid=Math.max(p.face.lid,T(.05,[[69.6,.6,.3],[73,.4,.1],[75.7,.5,.32],[78,.4,.05]])(t));return p;}
// ---------------------------------------------------------------- Jayden
function jayP(t){const p=P('jayden',t);p.face.brow=T(.2,[[2.0,.4,.5],[5.4,.4,.3],[7.9,.2,1],[10.8,.4,.3],[14.4,.3,.9],[16.4,.4,.3],[23.2,.3,.9],[27.8,.3,1.1],[31.3,.2,.2],[36.7,.3,.6],[40.4,.3,.2],[42.95,.35,1.15],[44.6,.3,.4],[49.3,.3,.9],[52.3,.25,1.2],[56.2,.3,.7],[66.7,.3,.9],[72.5,.3,.6],[85,.3,.8],[87.8,.25,1.2],[90.8,.4,.3]])(t);p.face.worry=T(.1,[[24.8,.4,.6],[27.8,.3,.8],[31.4,.3,1.2],[36.7,.4,.4],[43.0,.4,1],[56.2,.3,1],[58.0,.4,.6],[66.7,.4,1.2],[85,.3,1],[90.8,.4,1.3]])(t);p.face.smile=T(.15,[[10.9,.3,.45],[14.3,.4,.05],[22.6,.3,.35],[24.7,.4,-.2],[31.3,.3,-.5],[36.6,.3,.1],[41.6,.3,.3],[43,.4,-.3],[66.7,.4,-.5]])(t);
  p.head+=T(0,[[2.1,.5,-3],[7.9,.25,-5],[10.7,.4,2],[14.4,.3,-4],[16.3,.5,2],[23.5,.4,7],[25,.5,0],[27.8,.3,-5],[30.9,.5,2],[33.3,.4,-2],[35.6,.4,5],[36.6,.3,-4],[38.6,.35,3],[40.3,.4,-2],[41.6,.3,3],[42.95,.5,6],[44.4,.4,-3],[46.6,.4,2],[49.4,.35,-4],[52.35,.25,-7],[54.2,.5,0],[56.3,.35,5],[58.2,.5,1],[66.6,.4,4],[72.55,.35,-4],[74.4,.5,1],[76.35,.5,9],[78.6,.5,0],[87.8,.25,-5],[91.4,.5,6]])(t);
  p.chest+=T(0,[[14.4,.4,4],[16.4,.5,0],[27.8,.35,5],[31.2,.4,-3],[36.6,.35,5],[40.2,.5,0],[44.5,.4,5],[47.8,.5,1],[49.4,.4,5],[51.3,.5,1],[52.3,.25,-6],[54.5,.6,1],[56.3,.4,5],[58.3,.5,0],[61.5,.45,5],[72.5,.4,5],[74.6,.5,0],[76.45,.6,-3],[78.6,.5,0],[87.6,.3,9],[91.0,.6,0]])(t);
  const k=T(0,[[36.7,.3,1.1,.8],[38.7,.3,.5,.8],[39.6,.4,0],[44.6,.35,1.1,.8],[47.5,.5,.2],[49.4,.4,0],[72.5,.35,.8,.8],[74.3,.5,0]])(t);p.armF=shot(t)===9?{u:mix(40,58,k),f:mix(94,28,k),h:mix(98,14,k)}:{u:mix(40,12,k),f:mix(94,30,k),h:mix(98,20,k)};p.armN={u:p.armN.u-6*k,f:-6-16*k,h:-4};
  if(t>87.8&&t<89.0)p.face.lid=.02;const r=T(0,[[87.68,.34,1,.85],[90.75,.8,0]])(t);if(r>0)p.armF={u:mix(p.armF.u,-14,r),f:mix(p.armF.f,-2,r),h:mix(p.armF.h,-12,r)};return p;}
const jG={0:[[0,.95,-.15],[3.3,-.3,.3],[4.3,.3,.7],[4.9,.95,.4],[5.7,.95,.2]],1:[[6.1,-.9,.15],[7.2,.95,-.1]],2:[[10.5,.95,-.05],[10.8,-.9,0],[12.0,.95,-.1],[20.9,-.95,-.1],[22.4,.95,-.1],[23.4,-.9,.8],[24.5,.95,-.1]],3:[[24.7,.95,-.1],[31.7,.2,.6]],4:[[31.8,.9,-.2],[33.2,-.8,0],[35.0,.9,-.2]],5:[[36.6,.95,-.1],[41.7,.95,-.1],[42.4,.3,-.7]],6:[[42.7,-.6,-.1],[43.25,.95,-.05],[47.9,.95,-.1]],7:[[52.3,.95,-.1],[55.0,.95,.0],[61.35,.95,.35]],8:[[62.2,.95,-.05],[66.5,.95,.15],[70.8,.6,.1],[71.9,.95,.2]],9:[[72.5,.95,.35],[73.7,.95,-.1],[76.15,.35,.95]],10:[[78,.95,.05]],11:[[82.6,.95,.05]],12:[[85.3,.95,.05]],13:[[87.8,.95,.0],[89.3,.95,-.15],[91.3,.5,.7]]};
const jGz=Object.fromEntries(Object.entries(jG).map(([k,v])=>[k,look(v)]));
// ---------------------------------------------------------------- Mate
const mG={0:look([[0,.9,-.2],[3.2,-.8,.2],[4.4,.2,.7],[5.2,.9,.5]]),1:look([[6.1,-.8,.35],[8.0,.9,-.1]]),2:look([[10.4,.9,-.1],[17.8,.6,.9],[19.6,.9,-.1],[23.3,-.8,.7],[24.4,.9,-.1]]),6:look([[42.8,.9,-.1]]),7:look([[52,.9,-.2],[61.5,.8,.4]]),8:look([[62,.9,.1]])};
function mateP(t){const n=shot(t),p=P('mate',t);p.face.gaze=(mG[n]||mG[n===3||n===5?2:8])(t);p.head+=T(0,[[3.2,.5,-4],[5.2,.5,3],[8,.3,-6],[10.6,.35,5],[12.6,.4,-3],[17.8,.5,8],[19.6,.5,0],[31.2,.6,6],[43.2,.5,-3],[52.3,.3,-8],[54,.6,0]])(t);p.lv.droop=T(0,[[24.8,.8,.35],[31.3,.8,.6],[34.2,.8,.8],[43,.8,.4],[61.45,.7,.9]])(t);p.lv.bloom=(p.lv.bloom||0)+T(0,[[10.7,.4,.4],[13.2,.6,0]])(t);const a=T(0,[[10.75,.35,1,.8],[12.6,.5,0]])(t);p.armF={u:6-24*a,f:16-86*a};return p;}
// ---------------------------------------------------------------- Des and his tea
const HG=[322,366],hatA=t=>sm(t,4.5,4.9)*(1-sm(t,5.98,6.4)),hatB=t=>sm(t,4.92,5.2)*(1-sm(t,5.68,5.94));
const sip=T(0,[[1.05,.4,1,.9],[1.75,.4,0,.9],[20.0,.35,.7,.9],[20.75,.3,0,.9],[42.95,.45,1.08,.9],[44.5,.45,0,.9]]),aim=T(0,[[48.05,.42,1.5,.85],[49.75,.5,0]]),held=T(0,[[54.95,.35,1,.9],[57.2,.5,0]]),sag=T(0,[[56.6,.7,.6],[66.7,.8,1],[76.9,.7,1.3],[89.9,.9,1.9]]);
function desP(t){const p=P('desl',t),s=sip(t),a=aim(t),h=held(t),q=sag(t);p.armF={v:'mug',u:.8*sin(t*1.5)-40*s-9*a+12*h+8*q,f:1.2*sin(t*1.5-.5)-88*s-14*a+22*h+14*q,h:.8*sin(t*1.5-.8)-74*s-12*a+6*h+4*q};{const lo=T(0,[[61.15,.7,1,.95]])(t);if(lo>0){des.pose(p);const w=des.arm.F.W;p.armF={v:'mug',w:[mix(w[0],806,lo),mix(w[1],1006+6*sin(t*1.5),lo)],h:mix(p.armF.h,2,lo)};}}
  p.head+=T(0,[[1.05,.4,-10],[1.8,.4,1],[3.3,.4,3],[20.0,.35,-7],[20.75,.3,-4],[22.3,.4,2],[23.35,.4,15],[24.6,.4,2],[42.95,.45,-13],[44.55,.45,1],[48.0,.4,-3],[50.1,.4,2],[52.35,.2,-9],[53.8,.4,-3],[55.2,.4,-6],[57.3,.5,2],[60,.5,4],[66.7,.6,8],[79,.6,4],[89.95,.7,11]])(t);
  p.face.open=Math.max(p.face.open,14*sm(s,.7,1));p.face.gaze=look([[0,.95,-.2],[1.9,.95,.1],[3.0,.95,.25],[4.0,.95,.5],[5.4,.7,.7],[6.1,-.2,.6],[7.8,.95,.1],[20,.8,.4],[20.8,.95,.05],[23.35,.4,.98],[24.6,.95,.1],[42.8,.8,.5],[44.35,.95,.1],[45.0,-.9,.0],[47.85,.7,.45],[48.4,.95,.0],[49.75,-.9,.0],[51.0,.3,-.7],[51.75,-.9,.0],[52.2,.95,-.1],[58.7,.8,.6],[60,.95,-.1],[60.95,.65,.9],[62.2,.95,.1],[69,.7,.8],[72,.95,.1],[76.75,.6,.85],[78.0,.95,.1],[89.75,.55,.95]])(t);
  p.face.brow=T(.2,[[2,.3,.7],[3.4,.4,.2],[20.8,.25,1],[22.4,.4,.5],[23.4,.3,.1],[25,.4,.3],[44.6,.4,.9],[49.9,.4,.3],[51.0,.3,.9],[52.3,.18,1.5],[54,.4,.7],[58,.4,.3],[60.2,.4,.7]])(t);p.face.worry=T(0,[[21,.4,.3],[24.8,.4,.6],[31.3,.4,.9],[42.9,.4,.0],[52.3,.3,.7],[57,.4,.4],[60,.4,.9],[66.7,.5,1.2]])(t);p.face.smile=T(.5,[[24.8,.4,.1],[42.8,.4,.55],[52.3,.3,.15],[60,.4,0],[66.7,.5,-.15]])(t);
  if(t>52.3&&t<58.7){p.face.lid=t>54.9&&t<56.6?-.06:p.face.lid;p.chest-=3*sm(t,52.3,52.6);}
  // one boot lifts so he can look under it
  const b=T(0,[[23.5,.3,1,.9],[24.45,.25,0,.9]])(t);p.legs.F={...p.legs.F,x:p.legs.F.x+26*b,y:p.legs.F.y-60*b,a:-24*b};
  // the hat
  des.hatOff=false;const ha=hatA(t),hb=hatB(t);if(ha>.001){const R=[165,545],W0=[198,680];des.pose(p);const g0=des.head(...HG),hh=mix(4,14,hb),tgt=[g0[0]-8*hb,g0[1]-44*hb],o=rot([R[0]-W0[0],R[1]-W0[1]],[0,0],hh),wt=[tgt[0]-o[0],tgt[1]-o[1]],rest=[304,1118];p.hat=-8*hb;p.haty=-44*hb;p.hatx=-6*hb;p.armN={v:ha>.4?'upN':'armN',late:1,w:[mix(rest[0],wt[0],ha)-70*sin(Math.PI*ha),mix(rest[1],wt[1],ha)],h:ha>.4?hh:-40*ha,bend:1};}
  return p;}
// ---------------------------------------------------------------- Doctor Snow
// a head turned over the shoulder: only the head is the other way round. Hands, paper, coat and feet stay where they were across the cut
const lookBack=(B,ax,nk)=>{const pose=B.pose,part=B.part;B.part=function(n,W){if(n==='neck'&&(this.p||{}).back){if(!nk)return;const h=this.head,b=this.body,I=(x,y)=>[x,y],e=nk.e.map(([k,x,y])=>k==='h'?h(x,y):b(x,y));const md=[(e[0][0]+e[1][0])/2-nk.in,(e[0][1]+e[1][1])/2];this.poly([e[0],md,...e.slice(1)],I,nk.col);this.line([e[0],md,e[1]],I,nk.lw);return;}part.call(this,n,W);if(n==='face'&&(this.p||{}).back&&!nk){const h=this.head;this.line([[586,436],[600,462],[618,486],[640,504]],h,9);}};
 B.pose=function(p){pose.call(this,p);if(p.back){const h=this.head,b=this.body,[n0,n1]=this.J.neckY;this.head=(x,y)=>h(2*ax-x,y);this.neck=(x,y)=>{const w=sm(y,n0,n1),a=b(x,y),e=h(x-(this===snow?22:16),y);return[mix(a[0],e[0],w),mix(a[1],e[1],w)];};}return this;};};
lookBack(white,694);lookBack(snow,700,{e:[['h',632,428],['b',742,574],['b',640,610],['h',745,530]],col:'#d59070',lw:9,in:8});
// his notebook lives in his coat pocket. noBook: it is in his hand, so the pocket is flat. put: 0..1 the pencil hand takes it down and into the pocket
const PK={x0:533,x1:641,y0:1013,y1:1096},BKP=[[545,1018],[560,1020],[630,1056],[636,1062],[624,1096],[612,1097],[538,1078],[534,1072]];
{const arms=snow.arms;snow.arms=function(k,front){if(k==='N'&&!front){const p=this.p||{},b=this.body;if(p.noBook){this.poly([[PK.x0,PK.y0],[PK.x1,PK.y0],[PK.x1,PK.y1],[PK.x0,PK.y1]],b,'#4c5f6d');this.line([[540,1086],[575,1097],[632,1104]],b,5);}
  if(p.stub||p.stubbed){const I=(x,y)=>[x,y],[A,B]=p.stub||STUB.map(q=>b(...q)),l=Math.hypot(B[0]-A[0],B[1]-A[1]),e=[B[0]+(B[0]-A[0])/l*4,B[1]+(B[1]-A[1])/l*4];this.line([A,e],I,22);this.line([A,B],I,13,'#ad7d52');}
  const q=p.put;if(q&&q.book){this.within(q.clip?NOTCH:ALL,b,()=>this.within(BKP,q.book,()=>this.part('coatN',q.book)));}
  if(q&&q.clip){this.within(NOTCH,b,()=>arms.call(this,k,front));return;}}
  return arms.call(this,k,front);};}
const ALL=[[-900,-900],[2500,-900],[2500,2600],[-900,2600]],NOTCH=[[-900,-900],[2500,-900],[2500,2600],[672,2600],[672,1106],[632,1104],[575,1097],[500,1080],[500,2600],[-900,2600]];
const reach=(p,g)=>g>.02?S.gest(snow,'F',g,'palm',[70,46,34]):p.armF;
const BOOK={go:56.40,open:57.74,at:t=>{const K=[[56.40,81.92],[56.90,81.42],[57.02,81.28],[57.28,81.02],[57.74,80.54]];let i=0;while(i<3&&t>K[i+1][0])i++;return mix(K[i][1],K[i+1][1],cl((t-K[i][0])/(K[i+1][0]-K[i][0])));}};const STUB=[[572,1024],[582,968]];const PUT={up:80.62,over:80.98,sw:81.04,in:81.28,out:81.40,end:81.92};
function pocket(p,t){const a=sm(t,PUT.up-.06,PUT.over),d=sm(t,PUT.over,PUT.in),o=sm(t,PUT.out,PUT.out+.24),e=sm(t,PUT.out+.18,PUT.end),P0=[664,985],P1=[560,935],P2=[548,1012],P3=[516,930],P4=[446,1190];
  const M=(A,B_,u)=>[mix(A[0],B_[0],u),mix(A[1],B_[1],u)];snow.pose({...p,armN:{}});const b=(q)=>snow.body(...q);let w=M(P0,P1,a);w=M(w,P2,d);if(t<PUT.sw){p.armN={v:'note',w:b(w),h:mix(12,84,a)+p.chest,bend:1};}else if(t<PUT.out){p.armN={w:b(w),h:4-10*d+p.chest,bend:1};}
  else{const q=M(M(P2,P3,o),P4,e);p.armN={w:b(q),h:mix(mix(4,-10,o),0,e)+p.chest,bend:1};}
  const clip=t>PUT.over-.02&&t<PUT.out+.26;let book=null;
  if(t<PUT.in+.02){snow.pose(t<PUT.sw?p:{...p,armN:{v:'note',w:b(P1),h:84+p.chest,bend:1}});const H=snow.arm.N.hand,bd=snow.body,sh=mix(1.9,1,sm(t,PUT.up-.1,PUT.up+.1)),held=(x,y)=>{const u=(x-586)*1.25*sh,v=(y-1056)*1.25,g=-78*S.R;return H(800+u*cos(g)-v*sin(g),950+u*sin(g)+v*cos(g));};book=(x,y)=>{const A=held(x,y),B=bd(x,y),u=sm(t,PUT.over,PUT.in);return[mix(A[0],B[0],u),mix(A[1],B[1],u)];};}
  // the pencil goes in beside the book: out of his fingers and down behind it
  if(t>=PUT.sw){const u=sm(t,PUT.sw-.04,PUT.in);snow.pose({...p,armN:{v:'note',w:b(P1),h:84+p.chest,bend:1}});const H=snow.arm.N.hand,A=[H(800,915),H(705,803)],B=STUB.map(q=>snow.body(...q));p.stub=[M(A[0],B[0],u),M(A[1],B[1],u)];}
  p.put={clip,book};}
function snowP(t){const p=P('snow',t),n=shot(t);p.face.brow=T(.1,[[52.4,.3,.7],[54.6,.4,.2],[57.7,.3,.5],[59.7,.4,.8],[80.4,.3,.6],[81.92,.2,1],[84.5,.4,.6],[90.9,.5,.3]])(t);p.face.worry=T(.2,[[59.7,.4,.7],[78,.3,.2],[81.95,.25,1.15]])(t);p.face.smile=T(-.28,[[80.4,.2,.12],[81.88,.16,-.55]])(t);
  if(n===6){p.stubbed=1;go('snow',p,t,{t0:50.62,from:760,dt:.27,step:330,lean:8});p.face.gaze=[.95,.1];return p;}
  if(n===7){const near=T(0,[[54.95,.35,1,.9],[57.15,.5,0]])(t),eye=T(0,[[55.3,.28,-1,.85],[55.95,.28,1,.85],[56.7,.4,0]])(t);p.chest+=T(9,[[54.2,.5,4],[55.0,.4,12],[57.3,.5,3],[58.7,.5,1],[59.9,.4,4]])(t);p.hip+=4*near;p.head+=T(4,[[55.1,.4,3],[57.3,.5,-1],[58.6,.4,9],[59.75,.35,-3]])(t)+7*eye;p.x+=16*eye*near;
    p.face.gaze=look([[52.3,.95,.05],[53.9,.8,.3],[55.2,.75,-.05],[55.95,.98,-.05],[56.7,.8,.4],[57.6,.95,.0],[58.6,.5,.95],[59.65,.95,-.05],[61.4,.95,.0]])(t);
    // his far hand has Des's wrist; it lets go and comes round, open, in front of him
    if(t<BOOK.open){if(near>.02||t>57){const m=S.inv('snow',{...SA},...wristOfDes(t)),w0=t<56?[846,1150]:[838,1030],u=near;p.armF={v:t>56||u>.35?'palm':'armF',w:[mix(w0[0],m[0]-104,u),mix(w0[1],m[1]+62,u)],h:mix(t<56?60:12,4,u)};}
      // meanwhile his near hand goes into the coat pocket (56.9) and brings the notebook and pencil out (57.2). He lays the book on his open hand and it falls open (57.74)
      if(t>BOOK.go){const q=BOOK.at(t);p.noBook=q<PUT.in+.02;pocket(p,q);}else p.stubbed=1;}
    else{const k=mix(.4,1,sm(t,BOOK.open,BOOK.open+.3)),wr=t>58.72&&t<60.0?1:0,z=wr*sin(t*31)*(.6+.4*sin(t*9));p.noBook=1;p.armF={v:'book',u:14*(1-k)+.6*sin(t*1.5),f:30*(1-k)};p.armN={v:'note',u:6*(1-k)+z*.7,f:10*(1-k)+z*2.4,h:10*(1-k)+z*4};}
    return p;}
  // by the pump: he is writing down what he sees. He looks up and asks, nearly smiling. Then he knows: eyes to the jug, head, the pencil drops away, and half a step
  const dn=T(0,[[82.02,.36,1,.9]])(t),bk=T(0,[[82.12,.5,1,.9]])(t),wr=t>78.75&&t<80.15?1:0,z=wr*sin(t*31)*(.6+.4*sin(t*9)),ln=n===11?T(.35,[[82.5,.36,1,.85],[83.8,.45,.35],[84.25,.45,.04]])(t):n===10?.35*sm(t,82.12,82.6):0;
  // he stops writing, shuts the notebook, and while he asks he puts it and the pencil away in his coat pocket. Both hands are empty before the cut, and stay so
  const kF=T(1,[[80.36,.42,0,.9]])(t),open=n===10&&kF>.4;void dn;void bk;
  p.armF=open?{v:'book',u:.6*sin(t*1.5)+14*(1-kF),f:30*(1-kF)}:n===10?{u:-10*kF/.4,f:-40*kF/.4}:reach(p,n===11?T(.35,[[82.56,.4,1.06,.85],[83.86,.42,0]])(t):0);
  p.armN={u:.8*sin(t*1.4),f:1.4*sin(t*1.4)};
  if(n===10&&t<81.98){p.noBook=t<PUT.in+.02;if(open)p.armN={v:'note',u:.8*sin(t*1.4)+z*.7+6*(1-kF),f:sin(t*1.4)+z*2.4+10*(1-kF),h:sin(t*1.4)+z*4+10*(1-kF)};else pocket(p,t);}else p.stubbed=1;
  p.head+=T(4,[[78.8,.4,10],[80.2,.35,0],[82.0,.35,9],[82.9,.4,3],[84.0,.5,-1],[84.9,.45,8]])(t);p.chest+=T(3,[[80.3,.4,6],[82.05,.35,4]])(t)+(n===11?19:12)*ln;p.hip+=(n===11?8:4)*ln;
  if(t>81.7&&t<83.7)p.face.lid=t>82.92&&t<83.02?.6:.02;
  halfStep(snow,p,t,82.08,.34,134);p.y=Math.max(p.y,(n===10?40:64)*ln);p.face.gaze=(n<12?sG10:sG12)(t);if(n<12)return p;
  // he has not moved, only his head has come round after her. His near hand starts out to her; the vicar's hand stops him, and then he can only watch
  p.back=1;const up=T(0,[[85.75,.38,1,.85],[86.72,.5,0]])(t),aw=T(0,[[86.0,.3,8],[86.8,.5,0],[90.75,.6,-9]])(t);p.armN={u:p.armN.u+15*up,f:p.armN.f+40*up,h:p.armN.f+18*up};
  p.chest=5+.5*sin(t*1.6)-9*up;p.hip=1-2*up;p.x-=6*up;p.head=T(-6,[[86.55,.35,2],[88.1,.4,-4],[89.25,.5,2],[91.35,.6,-9]])(t)+.5*sin(t*.7);p.sh+=aw;p.face.lid=Math.max(p.face.lid,T(0,[[91.2,.5,.3]])(t));return p;}
const sG10=look([[62,.9,.5],[78,.9,.5],[78.75,.5,.95],[80.2,.95,.2],[81.86,.75,.95],[82.7,.95,.55],[83.3,.8,.9],[83.95,.95,.65],[84.85,.5,.95],[85.2,-.3,.95]]),sG12=look([[85.3,.9,.7],[86.3,.95,-.02],[87.5,.9,.6],[88.45,.95,.3],[89.2,.95,.0],[91.1,.6,.75]]);
// one step with planted feet: the front foot goes out and lands, the weight follows, the back foot stays where it is and only its heel comes up. dx in her or his own units
function halfStep(B,p,t,t0,d,dx){const J=B.J,Q=J.legs,u=cl((t-t0)/d),e=u*u*(3-2*u),w=sm(t,t0+d*.2,t0+d*1.35);if(u<=0)return;const F=p.legs.F,N=p.legs.N,an=Q.N.ank,o=[an[0]-Q.F.ank[0],an[1]-Q.F.ank[1]],h=15*w,k=rot(an,[J.toe[0]+o[0],J.toe[1]+o[1]],h);
  p.legs.F={x:F.x+dx*e,y:F.y-30*sin(Math.PI*u),a:u<1?-12*sin(Math.PI*u):0};p.legs.N={x:N.x+k[0]-an[0],y:N.y+k[1]-an[1],a:h};p.x+=dx*.6*w;p.coat=(p.coat||0)-.7*sin(Math.PI*cl((t-t0)/(d*1.8)));let need=0;for(const q of['F','N']){const hk=Q[q].hip,l=Math.hypot(Q[q].knee[0]-hk[0],Q[q].knee[1]-hk[1])+Math.hypot(Q[q].ank[0]-Q[q].knee[0],Q[q].ank[1]-Q[q].knee[1]),v=p.legs[q].x-hk[0]-p.x;if(q==='F'&&u<1)continue;need=Math.max(need,p.legs[q].y-Math.sqrt(Math.max(0,l*l-v*v))*.999-hk[1]);}p.y=Math.max(p.y,need*w);}
// ---------------------------------------------------------------- Lizzie
const JB=[2694,1500],LS_=.285;                                                         // the jug stands on the basin, under the spout
const pumpU=t=>{const K=[[77.6,.10],[78.05,.10],[78.40,.34],[78.80,.06],[79.20,.34],[79.62,.06],[79.98,.32],[80.36,.05],[81.0,0]];let i=0;while(i+1<K.length&&t>=K[i+1][0])i++;if(i+1>=K.length)return 0;const u=cl((t-K[i][0])/(K[i+1][0]-K[i][0]));return mix(K[i][1],K[i+1][1],u*u*(3-2*u));};
const flow=T(0,[[78.15,.2,1],[80.45,.45,0]]),jugFull=t=>cl((t-78.2)/2.2);
function lizFace(p,t){p.face.worry=T(.6,[[64,.3,.4],[66.4,.4,1.1],[70,.5,.9],[81.5,.3,.7],[82.7,.25,1.1],[85.6,.5,.45],[88,.3,.8]])(t);p.face.brow=T(.1,[[64,.3,.6],[66.4,.4,.0],[80.6,.3,.5],[82.7,.2,.9],[85.6,.5,.4]])(t);p.face.smile=T(-.2,[[66.3,.4,-.4],[81.4,.3,-.05],[82.7,.3,-.4],[86.0,.5,.12]])(t);return p;}
// every footfall, [time, x, ground]: each foot is put down, stays put while the weight goes over it, and only then the other one lifts
const sc=y=>mix(LS_,.262,cl((1500-y)/254)),wk=(p,t,K,o={})=>{const q={air:.27,lift:12,dir:-1,s:sc,lean:2,...o},hips=T=>{const z={legs:{},chest:0},a=L.path('liz',z,T,q).at;return a.y+a.s*z.y;};
  // her hips: as low as the planted foot needs, and they only come up once the other foot is taking the weight (no jump when a foot leaves the ground)
  const hy=smoothY(hips,t,.0125);
  const a=L.path('liz',p,t,q),m=Math.min(1,a.on);p.y=Math.max(p.y,(hy-a.at.y)/a.at.s);p.skirt=.35*sin(t*6)*m;p.braid=5*sin(t*6-.7)*m;return a.at;};
// down the steps: the leading boot goes down in front of her, lands, and takes her weight
const DOWN={start:{x:2134,y:1246},steps:[['F',62.66,62.96,2140,1306],['N',63.02,63.34,2162,1391],['F',63.42,63.76,2192,1500],['N',63.86,64.14,2200,1506]]};
const onSteps=(n,p,t,Q,s)=>{const q=climb(t,Q),at=AT(n,q.x,q.y,-1,s(q.y));climb.legs(p,q,at,L.get(n).J);return[at,q];};
const GO={F:[[72.2,2200,1506],[72.95,2290,1524],[73.55,2440,1545],[74.15,2590,1560]],N:[[72.3,2200,1506],[73.25,2365,1535],[73.85,2515,1552]]};
const RND={F:[[70,3129,1566],[80.92,3035,1582],[81.4,2890,1602],[81.88,2822,1606]],N:[[70,3150,1566],[81.16,2962,1594],[81.64,2838,1606]]};
// with the jug full: small careful steps, past the basin, a stop when he speaks, on past him, a stop for the vicar, and up the steps bringing her feet together on each one
const FUL={F:[[82,2822,1606],[82.88,2758,1612],[83.45,2700,1620],[84.55,2510,1618],[85.11,2346,1608],[85.7,2190,1590]],N:[[82,2838,1606],[83.15,2728,1616],[83.72,2704,1620],[84.27,2598,1620],[84.83,2424,1614],[85.4,2268,1600],[86.02,2196,1590],[87.34,2190,1586]]};
function lizP(t){const p=lizFace(P('liz',t),t),k=(t>69?0:1);p.hold='jug';p.jug={full:0};p.armN={v:'jug',u:sin(t*1.5),f:sin(t*1.5)};const at=shot(t)===9?wk(p,t,GO,{...GO,dir:1}):onSteps('liz',p,t,DOWN,sc)[0];if(shot(t)===8){const w=sm(t,62.6,62.8)*(1-sm(t,64.0,64.2));p.skirt=.3*sin(t*7.5)*w;p.braid=4*sin(t*7.5-.7)*w;p.chest+=3*w;}
  p.head+=T(4,[[62.8,.4,8],[63.9,.3,-5],[66.45,.4,5],[68.6,.5,8],[70.6,.4,2],[71.55,.4,-3],[72.5,.02,6]])(t);p.face.gaze=look([[62.2,.6,.6],[62.75,.7,.9],[63.7,.95,-.35],[66.6,.5,.7],[67.6,.9,-.3],[68.9,.4,.85],[70.4,.95,-.3],[71.35,-.9,.15],[72.5,.8,.5]])(t);p.face.lid=Math.max(p.face.lid,T(0,[[68.8,.4,.35],[70.4,.3,0]])(t));return[p,at];}
function lizPump(c,t){                                                                    // hauling on a handle nearly as tall as she is
  const p=lizFace(P('liz',t),t),u=pumpU(t),g=LS.grip(u,.80),x=3140,y=1566,at=AT('liz',x,y,-1);const k=(u-.06)/.28;p.chest=-4+11*(1-k);p.hip=-2+3*(1-k);p.y=16*(1-k);p.head=3-6*k;p.face.gaze=[.95,mix(.5,.1,cl(k))];p.skirt=.3*(k-.5);p.braid=8*(k-.5);p.legs.N.x-=34;p.legs.F.x+=40;
  const HA=require('./handacts'),SKN=['#fbcaa9','#d99981','#9a5f42','#fde0c8'],g2=LS.grip(u,.70),w=S.inv('liz',at,g[0],g[1]),w2=S.inv('liz',at,g2[0],g2[1]);p.armN={v:'none'};p.armF={v:'none'};
  // both hands on the handle: the far arm goes on before her body, the near one after
  const arm=(sh,to)=>{const s0=liz.body(...sh),d=Math.hypot(to[0]-s0[0],to[1]-s0[1]),a=Math.atan2(to[1]-s0[1],to[0]-s0[0]),wr=[to[0]-52*cos(a),to[1]-52*sin(a)],m=[(s0[0]+wr[0])/2,(s0[1]+wr[1])/2+Math.max(20,210-d*.42)];HA.reach(liz,[s0,m,wr],104,70,'#b8402c','#8b2f20',q=>HA.hand(liz,'fist',wr,q,.50,SKN,{fat:2}));};
  const sk=liz.arms;let k0=0;liz.arms=function(k,f){if(f)return;arm(k==='F'?[800,712]:[552,716],k==='F'?w2:w);};PE(c,'liz',p,at);liz.arms=sk;}
{const pt=liz.part.bind(liz);liz.part=function(n,W){if(n==='ket'&&liz.noKet)return;
  if(n==='legN'||n==='legF'){const c=liz.c;c.save();liz.trace([[[-600,1396],[2000,1396],[2000,3200],[-600,3200]]],liz.body);c.clip();pt(n,W);c.restore();return;}      // a knee lifted for a step stays inside her skirt
  return pt(n,W);};}
const jugAt=(c,X,Y)=>{const s=LS_,I=(x,y)=>[x,y];liz.set(c,q=>[X-(q[0]-743)*s,Y+(q[1]-1064)*s],s);
  const H=[];for(let i=0;i<=16;i++){const u=i/16,v=1-u,b=[v*v*v,3*v*v*u,3*v*u*u,u*u*u],K=[[846,762],[962,730],[978,868],[876,912]];H.push([0,1].map(j=>K.reduce((m,k,l)=>m+b[l]*k[j],0)));}liz.line(H,I,36);liz.line(H,I,20,'#ecdfbe');liz.within([[600,690],[856,690],[852,784],[880,850],[888,905],[880,1090],[600,1090]],I,()=>liz.part('jug',I));};
const jugStands=(c,t)=>{c.fillStyle='rgba(30,28,36,.35)';c.beginPath();c.ellipse(JB[0]+6,JB[1]+1,38,7,0,0,7);c.fill();jugAt(c,...JB);};
// she lets go, comes round the front, and picks it up: one hand round the handle, the other under it. The same two arms from the pump to the cut
const LH=require('./lizhands'),HA_=require('./handacts'),SK_=['#fbcaa9','#d99981','#9a5f42','#fde0c8'];
// q: {n: hand, to: where, k: size, flip, turn: extra turn of the hand}. like lizhands.reachArm, but the hand can be the other way round
function lizArm(B,w,q,only){const s0=B.body(...(w==='F'?[796,722]:[548,730])),to=q.to,d=Math.hypot(to[0]-s0[0],to[1]-s0[1]),a=Math.atan2(to[1]-s0[1],to[0]-s0[0]),wr=[to[0]-50*cos(a),to[1]-50*sin(a)],m=[(s0[0]+wr[0])/2-(q.flip?-14:14),(s0[1]+wr[1])/2+Math.max(16,200-d*.42)],hd=e=>HA_.hand(B,q.n,wr,e+(q.turn||0),q.k,SK_,{fat:2,flip:q.flip});if(only){hd(Math.atan2(wr[1]-m[1],wr[0]-m[0])/S.R);return;}
  const cap=(r,f)=>B.poly(Array.from({length:22},(_,i)=>[s0[0]+r*cos(i*Math.PI/11),s0[1]+r*sin(i*Math.PI/11)]),(x,y)=>[x,y],f);cap(56,'#17110f');HA_.reach(B,[s0,m,wr],96,68,'#b8402c','#8b2f20',hd);cap(48,'#b8402c');}
function lizRound(c,t){const p=lizFace(P('liz',t),t),got=t>=82.12,at=wk(p,t,RND,RND);p.face.gaze=look([[80.4,.95,.2],[80.9,.9,.7],[81.6,.95,-.35],[81.95,.9,.8]])(t);p.head+=T(2,[[81.55,.3,-4],[81.95,.3,8]])(t);const r=sm(t,81.62,82.06),up=sm(t,82.12,82.56),off=1-sm(t,80.62,80.98),gn=1-sm(t,80.62,81.02);p.chest+=13*r*(1-up);p.hip+=5*r*(1-up);p.chest+=6.5*gn;p.y+=17*gn+26*r*(1-up);p.head+=1.5*gn;
  liz.pose(p);const inv=(x,y)=>S.inv('liz',at,x,y),mx=(a,b,u,dy=0)=>[mix(a[0],b[0],u),mix(a[1],b[1],u)+dy*sin(Math.PI*u)],W=S.spot('liz',at)(liz.body(743,1064)),J_=[mix(JB[0],W[0],up),mix(JB[1],W[1],up)-10*sin(Math.PI*up)],on=(x,y)=>inv(J_[0]-(x-743)*LS_,J_[1]+(y-1064)*LS_);
  const sw=sin((t-80.92)*Math.PI/.48)*(1-r)*(1-gn),g=s=>{const q=LS.grip(pumpU(t),s);return inv(q[0],q[1]);},F0=[LH.REST.F[0]+26*sw,LH.REST.F[1]],N0=[LH.REST.N[0]-26*sw,LH.REST.N[1]];
  liz.far={n:off>.9||r>.94?'fist':'relax',k:.5,to:r>0?mx(F0,on(934,836),r,-60):mx(F0,g(.70),off)};liz.near={n:off>.9?'fist':r>.55?'nback':'relax',flip:off<=.28&&r<=.55,turn:28*sm(r,.55,1),k:.5,to:r>0?mx(N0,on(690,1015),r,-20):mx(N0,g(.80),off)};
  p.armF={over:1};p.armN={late:1};const held=t>81.62;if(!held)jugStands(c,t);const sk=liz.arms;liz.arms=function(k,f){if(f)return;if(k==='F'){lizArm(this,'F',this.far);return;}
    if(held){const T_=this.T,z=this.s;if(got)jugAt(c,...J_);else jugStands(c,t);this.set(c,T_,z);c.save();const e=[[856,560],[852,784],[884,850],[890,905],[880,1200],[1300,1200],[1300,560]].map(([x,y])=>[J_[0]-(x-743)*LS_,J_[1]+(y-1064)*LS_]);c.beginPath();e.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.clip();lizArm(this,'F',this.far,true);c.restore();}lizArm(this,'N',this.near);};PE(c,'liz',p,at);liz.arms=sk;}
// holding it with both arms. She stops when he speaks, looks up at him, and goes home all the same
function lizHeld(c,t){liz.tw=null;const p=lizFace(P('liz',t),t);p.hold='jug';p.jug={full:1};p.armN={v:'jug',u:sin(t*1.5),f:sin(t*1.5)};const at=wk(p,t,FUL,FUL);
  p.head+=T(4,[[82.9,.3,-6],[84.05,.35,5],[85.7,.35,-5],[86.5,.35,3],[87.0,.35,-6]])(t);p.face.gaze=look([[82.5,.9,.7],[82.85,.95,-.45],[84.0,.8,.75],[84.9,.95,.1],[85.55,.95,-.35],[86.6,.75,.8],[86.92,.55,-.85]])(t);
  // she turns: eyes, head, then shoulders go round to the door. The near boot is planted, the other comes up on its toe for the step, and she leans back from the weight of the jug
  const hd=sm(t,86.96,87.34),sh=sm(t,87.12,87.58),ft=sm(t,87.44,87.80);liz.tw=[48*hd,40*sh];p.hip+=3*sh;p.chest-=9*sh;p.head+=5*hd;p.x-=16*sh;p.ob=[10*sh,-8*sh];p.tilt=-5*sh;p.skirt=(p.skirt||0)-.45*sh;p.braid=(p.braid||0)+9*hd-5*sh;p.legs.F={...p.legs.F,x:p.legs.F.x+20*ft,y:p.legs.F.y-52*ft,a:26*sm(ft,0,.5)-20*sm(ft,.5,1)};
  return[p,at];}
// one drawing, but her face, collar and apron go round on her: what is drawn on the front slides towards the edge she is turning to, the outline stays where it is
{const wr=(cx,R_,deg)=>x=>{const u=(x-cx)/R_;if(u<=-1||u>=1||!deg)return x;return x+R_*(sin(Math.min(Math.PI/2,Math.asin(u)+deg*S.R))-u)*sm(u,-1,-.35);};
 const pose=liz.pose,part=liz.part;liz.pose=function(p){pose.call(this,p);if(this.tw&&this.tw[0]>.01){const h=this.head,f=wr(690,162,this.tw[0]);this.head=(x,y)=>h(f(x),y);}return this;};
 liz.part=function(n,W){if(this.tw&&this.tw[1]>.01&&(n==='bodice'||n==='neck'||n==='skirt')){const f=n==='skirt'?wr(680,250,this.tw[1]*.8):wr(669,160,this.tw[1]);return part.call(this,n,(x,y)=>W(f(x),y));}return part.call(this,n,W);};}
// away from us, up the steps and in (people/lizback.js). Each boot is put down and stays, she rises over it, the other comes up beside it. She stops when Jayden speaks. Inside, her heel sends the door shut
Object.assign(L.CAST,{lizback:{sole:1588,mid:625,s:.311,f:0,n:0,ny:6,step:230}});const lizb=L.get('lizback');
const UP={start:{x:2190,y:1590},steps:[['F',87.44,87.72,2186,1496],['N',87.98,88.24,2182,1496],['F',88.30,88.56,2174,1391],['N',88.80,89.04,2170,1391],['F',89.16,89.40,2160,1306],['N',89.60,89.82,2154,1306],['F',89.78,90.00,2146,1246],['N',90.02,90.22,2140,1238]],rise:.36},scB=y=>mix(.311,.283,cl((1500-y)/254));
const KICK=90.24;
function lizUp(t){const p=P('lizback',t);p.hold='jug';const [at,q]=onSteps('lizback',p,t,UP,scB),r=T(0,[[87.8,.3,1],[88.75,.4,.25],[89.2,.3,1],[90.1,.4,.2]])(t);
  const w=q.F.air||q.N.air?1:0,sw=sin((t-87.6)*Math.PI/.52);p.x=0;p.chest=2.5*r+1.6*sw*r;p.hip=1.2*sw*r;p.skirt=.35*sw*r;p.braid=4*sin((t-87.7)*Math.PI/.52-.8)*r;void w;
  p.head=2*r-2*sw*r+T(0,[[88.12,.4,-5],[88.72,.5,3],[89.3,.4,0]])(t)+.5*sin(t*1.3);p.sh=T(0,[[88.12,.3,6],[88.8,.5,0]])(t)+1.5*sin(t*1.6);p.ob=[0,3*sin((t-87.6)*Math.PI/.26)*r];
  // the kick: weight on the far foot, the near boot goes back against the door
  const k=sm(t,KICK-.10,KICK)*(1-sm(t,KICK+.22,KICK+.42));if(k>0){p.legs.F.x+=92*k;p.legs.F.y-=26*k+20*sin(Math.PI*k);p.legs.F.a=-16*k;p.chest-=5*k;p.hip-=3*k;p.x-=16*k;}
  return[p,at];}
// ---------------------------------------------------------------- who stands where
const X={white:1240,jayden:1494,mate:1748,desl:2096},Y={white:PV+8,jayden:PV+4,mate:PV-16,desl:PV};
const DA={x:2096,y:PV,s:.372,dir:1},SA={x:2406,y:PV+8,s:.365,dir:-1};
function wristOfDes(t){const p=desP(t);des.pose(p);const W=des.arm.F.W;return S.spot('desl',DA)(W);}
const lid=(p,a)=>{p.face.lid=Math.max(p.face.lid,a);return p;};
const J=(c,t,x,d,y=Y.jayden)=>{const p=jayP(t);p.face.gaze=jGz[shot(t)](t);PE(c,'jayden',p,AT('jayden',x,y,d));},M=(c,t,x,d)=>PE(c,'mate',mateP(t),AT('mate',x,Y.mate,d)),D=(c,t,x,d)=>PE(c,'desl',desP(t),AT('desl',x,Y.desl,d)),W=(c,t,x,d)=>PE(c,'white',whiteC(t),AT('white',x,Y.white,d));
const SLAM=90.82;                                                                    // the door lands on its sound
const DR=t=>t<90?T(0,[[62.25,.62,1,.98]])(t):1-Math.pow(cl((t-KICK)/(SLAM-KICK)),1.7);
const SHOT=[
 (c,t)=>{M(c,t,X.mate,1);D(c,t,X.desl,-1);J(c,t,X.jayden,1);carter(c,t);},
 (c,t)=>{const p=whiteB(t),q=climb(t,OFF),at=AT('white',q.x,q.y,1);if(t>9.5){climb.legs(p,q,at,white.J);const w=sm(t,9.62,9.8);p.chest+=5*w;p.head+=5*w*(1-sm(t,10.3,10.5));p.coat=-.5*sin((t-9.66)*Math.PI/.4)*w;p.armN={u:(p.armN.u||0)+14*sin((t-9.66)*Math.PI/.4)*w,f:(p.armN.f||0)-8*w};}PE(c,'white',p,at);M(c,t,X.mate,-1);D(c,t,X.desl,-1);J(c,t,X.jayden,-1);carter(c,t);},
 (c,t)=>{M(c,t,X.mate,-1);D(c,t,X.desl,-1);J(c,t,X.jayden,-1);W(c,t,X.white,1);},
 (c,t)=>{M(c,t,X.mate,-1);J(c,t,X.jayden,-1);W(c,t,X.white,1);},
 (c,t)=>{M(c,t,X.mate,-1);D(c,t,X.desl,-1);J(c,t,X.jayden,-1);W(c,t,X.white,1);},
 (c,t)=>{M(c,t,X.mate,-1);J(c,t,X.jayden,-1);W(c,t,X.white,1);},
 (c,t)=>{M(c,t,X.mate,1);D(c,t,X.desl,1);J(c,t,X.jayden,1);},
 (c,t)=>{M(c,t,X.mate,1);D(c,t,X.desl,1);J(c,t,X.jayden,1);PE(c,'snow',snowP(t),SA);},
 // just the vicar and Lizzie at the door; Jayden comes up beside him when he hears
 (c,t)=>{PE(c,'white',whiteD(t),AT('white',1880,PV+10,1));if(t>=62.74){const [p,at]=lizP(t);PE(c,'liz',p,at);}if(t>67.6){const p=jayP(t);go('jayden',p,t,{t0:68.1,from:520,dt:.42});{const sw=9*sin((t-68.1)*Math.PI/.42)*(1-sm(t,69.9,70.5));p.armF={u:40-sw,f:94-sw,h:98-sw};p.armN={u:sw,f:-4+sw,h:-4+sw};}PE(c,'jayden',p,AT('jayden',1640,PV,1));}},
 (c,t)=>{const [p,at]=lizP(t);if(t<74)PE(c,'liz',p,at);D(c,t,1372,1);J(c,t,1632,1);PE(c,'white',whiteD(t),AT('white',1880,PV+10,1));},
 (c,t)=>{D(c,t,1376,1);J(c,t,1630,1);PE(c,'white',whiteD(t),AT('white',1880,PV+10,1));PE(c,'snow',snowP(t),AT('snow',2360,PV+2,1));if(t<80.62){jugStands(c,t);lizPump(c,t);}else lizRound(c,t);},
 (c,t)=>{PE(c,'snow',snowP(t),AT('snow',2360,PV+2,1));const [p,at]=lizHeld(c,t);PE(c,'liz',p,at);},
 // Jayden stands in front of the vicar, so his hand is seen; both men have her between them and the door
 (c,t)=>{D(c,t,1376,1);last(c,t,()=>{const [p,at]=lizHeld(c,t);PE(c,'liz',p,at);});},
 (c,t)=>last(c,t,()=>{if(t<INN){const [p,at]=lizUp(t);PE(c,'lizback',p,at);}})];
function last(c,t,lizzie){PE(c,'white',whiteD(t),AT('white',1880,PV+10,1));PE(c,'snow',snowP(t),AT('snow',2360,PV+2,1));lizzie();
  const p=jayP(t);p.face.gaze=jGz[shot(t)](t);go('jayden',p,t,{t0:87.5,from:132,dt:.27,step:205,keepF:1,lean:5});PE(c,'jayden',p,AT('jayden',1742,1592,1));}
const INN=90.14;
function frame(c,t){const n=shot(t);cam(c,...CAM[n]);if(n===4){}pencil(n===8?T(0,[[70.75,.3,1],[72.3,.3,0]])(t):0);
  const inHall=c=>{if(n===8&&t<62.74){const [p,at]=lizP(t);PE(c,'liz',p,at);}if(n===13&&t>=INN&&t<91.1){const [p,at]=lizUp(t);PE(c,'lizback',p,at);}};
  ST.back(c,t,{d2:DR(t),in2:inHall});const pump=()=>ST.pump(c,t,n===10?{ang:pumpU(t),flow:t<81.6?flow(t):0,to:t<82?JB[1]-92:undefined,drip:t>82}:{});
  if(n===6&&t>50.4)PE(c,'snow',snowP(t),AT('snow',2406,1492,-1));pump();SHOT[n](c,t);ST.air(c,t,{});c.setTransform(1,0,0,1,0,0);}
module.exports={END,frame,C};if(require.main===module)S.run(module.exports);
