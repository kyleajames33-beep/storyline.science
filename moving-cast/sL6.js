// Episode 2, scene 6. From the beginning. Snow's room in the evening, then number forty. Approved sound: preL6.wav
const S=require('./stage'),{cam,cl,mix,sm,rot,sin,cos,trk,dirs,gest}=S;const V=S.talk('L6'),END=52.3;V.END=END;
const RM=require('./room'),R=RM.make('evening'),{size}=RM,L=require('./rcast')(V,R),{p:P,person:PE,go}=L,Q=require('./roomsit')(R),STR=require('./lstreet'),ST=STR.make('dusk'),D=STR.DOORS[1];
const snow=L.get('snow'),white=L.get('white'),jay=L.get('jayden'),des=L.get('desl'),mate=L.get('mate'),liz=L.get('liz');
// the kettle in her hands: drop the crumbs of hand and apron the tracing left under it
{const K=liz.D.parts.ket,lo=q=>q.every(v=>v[1]>942)&&Math.max(...q.map(v=>v[0]))<962;K.cols=K.cols.map(([c,Q])=>[c,Q.filter(q=>!lo(q))]);K.sil=K.sil.map(q=>q.map(([x,y])=>[x,Math.min(y,967)]));}
//        1 room  2 Des, Snow  3 Des, Snow, Jayden  4 room  5 Des  6 the list, he gets up  7 the kettle  8 number forty  9 closer
const C=[0,5.98,15.22,23.0,31.08,37.22,39.87,41.37,47.82],shot=t=>{let i=0;while(i+1<C.length&&t>=C[i+1])i++;return i;};
const look=K=>{const a=K.map(q=>[q[0],.16,q[1]]),b=K.map(q=>[q[0],.16,q[2]]),x=trk(K[0][1],a.slice(1)),y=trk(K[0][2],b.slice(1));return t=>[x(t),y(t)];};
const AT=(n,x,y,dir)=>({x,y,dir,s:L.CAST[n].s*size(y)});
const CH={x:452,y:1006},at={desl:AT('desl',528,1004,1),snowA:AT('snow',752,984,-1),snowB:AT('snow',834,984,-1),jayden:AT('jayden',1132,960,-1),mate:AT('mate',1318,962,-1),white:AT('white',1545,996,-1)};
// ---------------------------------------------------------------- Des in the chair
const WR=[616,716];                                    // where Snow holds his wrist
const upk=trk(1,[[38.34,.86,0,.96]]),heap=t=>sm(t,38.34,39.0);
const mugAt=t=>[590+trk(0,[[6.15,.5,62,.95],[7.75,.6,0],[14.9,.5,-44],[29.0,.45,2]])(t),628+trk(0,[[1.0,.6,14],[6.15,.5,-78,.95],[7.75,.6,10],[11.6,.6,4],[14.9,.5,108],[29.0,.45,26]])(t)+1.5*sin(t*1.6)];
// where the bottom of the mug is from 29.98 on; it touches the floor at TOUCH, his fist opens at LG
const MF=[700,996],MS=.372,SW=30.34,TOUCH=30.62,LG=30.74,leanM=t=>sm(t,29.98,30.48)*(1-sm(t,30.84,31.62));
const mugB=t=>{const e=cl((t-29.98)/(TOUCH-29.98)),u=e*e*(3-2*e)*.55+e*.45,a=mugAt(29.98),q=[a[0]+147*MS,a[1]+58*MS];return[mix(q[0],MF[0],u)-15*sin(Math.PI*u),mix(q[1],MF[1],u)];};
des.cfg={...des.cfg,arms:{...des.cfg.arms,openF:{...des.cfg.arms.armF,parts:[['armFr']]}}};
{const arms=des.arms;des.arms=function(k,front){const a=(this.p||{})['arm'+k]||{};if(k==='F'&&!front&&a.mug){mugAtFloor(this.c,...a.mug);this.set(this.c,S.spot('desl',at.desl),at.desl.s);}
  const A=this.arm[k],d=a.to&&!front?[a.to[0]-A.W[0],a.to[1]-A.W[1]]:[0,0];if(Math.hypot(...d)<1)return arms.call(this,k,front);
  const fn=A.fn,hd=A.hand,v=A.v,o=this.J['S'+k],L2=(v.W[0]-o[0])**2+(v.W[1]-o[1])**2;A.fn=(x,y)=>{const q=fn(x,y),u=cl(((x-o[0])*(v.W[0]-o[0])+(y-o[1])*(v.W[1]-o[1]))/L2);return[q[0]+d[0]*u,q[1]+d[1]*u];};A.hand=(x,y)=>{const q=hd(x,y);return[q[0]+d[0],q[1]+d[1]];};arms.call(this,k,front);A.fn=fn;A.hand=hd;};}
function desP(t){const p=P('desl',t),n=shot(t),k=n<=5?upk(t):0;p.legs=null;Q.sit(des,p,k);p.head+=2;const hold=t<14.35?1:0;
  const wr=n<=1?trk(1,[[14.32,.5,0,.95]])(t):0,rest=S.inv('desl',at.desl,520,788),wg=S.inv('desl',at.desl,WR[0]-14,WR[1]);
  if(n<=4||k>.55)p.armN={w:[mix(rest[0],wg[0],wr),mix(rest[1],wg[1],wr)+trk(0,[[33.1,.4,-34],[35.5,.5,0]])(t)],h:mix(-62,-74,wr),late:1,bend:1};
  else {const q=S.inv('desl',at.desl,430,770),g=sm(t,38.78,WALK);p.armN={w:[mix(mix(rest[0],q[0],1-k),300,g),mix(mix(rest[1],q[1],1-k),1112,g)],h:mix(-20,-8,g),bend:1};}
  if(n<=3&&t<29.98)p.armF={v:'mug',w:S.inv('desl',at.desl,...mugAt(t)),h:trk(-6,[[6.2,.5,4],[7.8,.5,-6],[29.2,.5,0]])(t),bend:1};
  else if(n<=3){const b=mugB(t);if(t<SW)p.armF={v:'mug',w:S.inv('desl',at.desl,b[0]-147*MS,b[1]-58*MS),h:0,bend:1};
    else{const h=16,o=rot([47,33],[0,0],h),f=[b[0]-36-o[0]*MS,b[1]-34-o[1]*MS],g=sm(t,LG+.05,31.12),w=S.inv('desl',at.desl,mix(f[0],640,g)-10*sin(Math.PI*g),mix(f[1],852,g));p.ket={off:1};p.armF=t<LG?{v:'kettle',w,to:w,h,bend:1,mug:b}:{v:'openF',w,to:w,h:mix(92,66,g),bend:1};}}
  else{const dn=1-sm(t,31.08,31.66),r=S.inv('desl',at.desl,610+36*dn,776+84*dn),g=trk(0,[[32.6,.45,1,.85],[34.0,.5,.35],[34.55,.4,.9,.85],[37.0,.6,0]])(t),u=S.inv('desl',at.desl,628,690);p.armF={w:[mix(r[0],u[0],g),mix(r[1],u[1],g)],h:mix(92,14,g),bend:1};if(k<.6)p.armF={w:[mix(p.armF.w[0],640,(.6-k)/.6),mix(p.armF.w[1],1060,(.6-k)/.6)],h:70};}
  p.head+=trk(0,[[1.45,.5,2],[3.4,.4,-3],[4.85,.35,3],[6.2,.4,-3],[9.4,.35,-6],[10.3,.4,1],[11.8,.4,-3],[14.4,.4,3],[15.4,.5,-2],[18.9,.35,-4],[19.8,.35,2],[21.0,.5,1],[23.2,.5,4],[29.35,.4,-5],[30.0,.4,3],[31.3,.5,7],[32.6,.5,3],[34.5,.4,7],[36.9,.5,5],[38.3,.5,-2]])(t);
  p.face.gaze=look([[0,.75,.45],[1.6,.95,.05],[3.4,.9,-.45],[6.1,.8,-.3],[7.7,.95,-.45],[9.5,.75,.3],[10.4,.95,-.45],[11.8,.95,-.3],[14.35,.7,.35],[15.3,.95,-.45],[20.9,1,-.05],[23.0,.95,-.4],[25.8,.7,.5],[27.9,.95,-.35],[29.4,1,-.1],[30.0,.55,.95],[31.3,.8,.5],[32.7,.95,-.2],[34.4,.7,.6],[35.9,.95,-.1],[37.2,1,-.1]])(t);
  p.face.brow=trk(.2,[[1.6,.3,.7],[3.4,.4,.4],[4.9,.3,1],[6.2,.3,1.1],[8.2,.4,.6],[9.45,.2,1.4],[10.5,.4,.7],[12.4,.4,1],[14.4,.4,.5],[18.9,.25,1.2],[20,.4,.4],[29.3,.3,1.2],[30.7,.5,.1],[34.5,.4,.5]])(t);
  p.face.worry=trk(.1,[[1.7,.4,.5],[4.8,.4,0],[8.4,.4,.5],[12,.4,.1],[21.1,.4,.5],[29.3,.3,0],[30.8,.6,.8],[34.6,.6,1.1]])(t);p.face.smile=trk(.35,[[1.6,.4,.1],[4.9,.3,.75],[6.4,.4,.3],[12.0,.4,.7],[14.4,.4,.3],[21,.4,.05],[29.35,.35,1],[30.75,.7,-.15],[34.4,.6,-.35]])(t);
  const lm=leanM(t);p.hip+=30*lm;p.head+=24*lm;p.y+=14*lm;p.chest+=62*lm+trk(0,[[4.9,.5,-2],[6.2,.5,3],[7.8,.6,-1],[12,.5,2],[15,.5,-2],[29.3,.5,-3],[30.8,.8,5],[32.7,.5,7],[36.5,.6,4],[38.4,.4,0]])(t);return p;}
function chairDes(c,t){const n=shot(t),B=des,sp=S.spot('desl',at.desl),u=n<=5?heap(t):1;if(t>=LG){RM.shade(c,MF[0],MF[1]-2,22);mugAtFloor(c,...MF);}Q.back(c,CH.x,CH.y);Q.front(c,CH.x,CH.y);
  if(n<=5&&t<WALK){const p=desP(t);c.fillStyle=R.shade;c.beginPath();c.ellipse(at.desl.x+40,at.desl.y+4,78,11,0,0,7);c.fill();S.put(c,B,'desl',p,at.desl);}
  if(n===5&&t>=WALK&&t<39.6)PE(c,'desl',taking(t),desT);
  Q.arm(c,CH.x,CH.y);if(n>5||t>=WALK)des.pose({legs:S.stand(des,{f:14,n:-10}),armN:{},armF:{}});Q.blanket(c,B,sp,t,u,CH.x,CH.y,at.desl.s);
  if(n<=5&&(n<=4||upk(t)>.55)){B.set(c,sp,at.desl.s);B.arms('N');B.part('sleeveN',B.arm.N.sl);if(n<=4){const v=sp(B.arm.N.S);c.fillStyle=B.tint(B.D.parts.sleeveN.cols[0][0]);c.beginPath();c.ellipse(v[0]+14,v[1]-8,10,9,0,0,7);c.fill();}}
}
function mugAtFloor(c,x,y){const I=(a,b)=>[a,b],H=[[944,716],[916,712],[900,726],[897,758],[898,792],[910,818],[944,824]];des.set(c,q=>[x+(q[0]-1015)*MS,y+(q[1]-864)*MS],MS);des.line(H,I,33);des.line(H,I,17,'#efece6');des.mug(I);}
// ---------------------------------------------------------------- Snow
function snowP(t){const n=shot(t),A=n<=1,p=P('snow',t),a=A?at.snowA:at.snowB;
  if(A){const sn=trk(0,[[6.2,.55,1,.95],[7.55,.55,0,.95]])(t),h=trk(1,[[14.25,.55,0,.95]])(t);p.chest+=9*h+20*sn;p.hip+=3*h+5*sn;p.head+=7+17*sn+trk(0,[[3.35,.4,-6],[4.6,.4,1],[7.7,.4,-4],[9.2,.4,1],[10.4,.35,-5],[11.6,.4,1],[14.3,.5,-6]])(t);
    const w=S.inv('snow',a,WR[0]-6,WR[1]-43),r=[856,1170];p.armF={w:[mix(r[0],w[0],h),mix(r[1],w[1],h)],h:mix(-6,14,h),bend:1};
    p.face.gaze=look([[0,.8,.85],[3.35,.9,.35],[4.8,.8,.8],[6.05,.8,.75],[7.55,.95,.35],[9.7,.95,.35],[11.7,.9,.4],[14.1,.8,.85],[14.8,.6,.9]])(t);p.face.brow=trk(0,[[3.4,.3,.5],[4.9,.4,.1],[6.05,.25,-.55],[7.6,.3,.6],[9.5,.3,-.1],[10.4,.3,.5],[12.9,.3,.9],[14.2,.4,.2]])(t);p.face.worry=trk(.1,[[6.05,.3,-.5],[7.7,.3,.2],[13.4,.4,.7]])(t);p.face.lid=Math.max(p.face.lid,trk(0,[[6.75,.2,.75],[7.35,.2,0],[14.4,.4,.3]])(t));p.face.smile=trk(-.1,[[6.1,.3,-.45],[7.6,.3,-.1],[14.2,.4,-.35]])(t);}
  else{p.armF={u:-2,f:-10};p.armN={u:2,f:-10};p.head+=trk(2,[[15.3,.4,-3],[17.2,.4,3],[18.6,.4,4],[19.85,.3,7],[21.1,.4,-3],[23.05,.4,-4],[24.8,.4,3],[25.7,.4,-2],[27.9,.4,2],[29.3,.4,-1],[33,.6,3],[37.3,.5,-2]])(t);p.chest+=trk(1,[[15.3,.5,-2],[18.5,.5,3],[23,.5,1],[25,.5,3]])(t);
    const g=trk(0,[[15.4,.45,1,.85],[18.0,.6,0],[23.1,.42,.9,.85],[24.6,.4,.78],[25.0,.4,1,.85],[28.0,.6,0]])(t);p.armF=g>.01?gest(snow,'F',g,'palm',[66-4*trk(0,[[23,.4,1]])(t),-18-8*trk(0,[[23,.4,1]])(t),0]):p.armF;
    {const tk=[18.0,28.0].reduce((m,a)=>Math.max(m,sm(t,a,a+.09)*(1-sm(t,a+.12,a+.30))),0);p.armF.u+=19*tk;p.armF.f+=15*tk;if(p.armF.h!==undefined)p.armF.h+=12*tk;}      // he draws his arm in as it comes down: well clear of the mug

    p.face.gaze=look([[15.2,.9,.45],[17.1,.5,.8],[18.6,.9,.45],[19.8,.45,.9],[20.9,-.95,-.05],[21.6,-.95,-.05],[23.0,-.9,0],[24.4,.9,.5],[25.6,-.9,0],[26.8,.8,.3],[28.35,-1,-.1],[29.35,.9,.5],[31.0,-.8,.05],[32.6,.9,.45],[37.2,-1,-.05],[38.7,.9,.3]])(t);p.face.brow=trk(.2,[[15.3,.3,.8],[17.2,.4,.4],[19.8,.3,.1],[20.9,.3,.5],[23.1,.3,.8],[24.9,.3,1],[28.4,.3,.5],[29.35,.25,1],[31,.4,.2]])(t);p.face.worry=trk(.2,[[17.6,.4,.7],[23,.4,.3],[33,.6,.8]])(t);p.face.smile=trk(-.1,[[19.8,.3,-.4],[23,.3,.05],[29.6,.3,.3],[31.5,.5,-.1]])(t);p.face.lid=Math.max(p.face.lid,trk(0,[[19.75,.3,.4],[20.7,.3,0]])(t));}
  return p;}
// ---------------------------------------------------------------- the others
function jayP(t){const p=P('jayden',t),n=shot(t);const ask=trk(0,[[1.35,.4,1,.8],[3.1,.6,0],[20.85,.4,1,.8],[22.9,.6,0]])(t),br=trk(0,[[30.85,.5,1,.98],[31.5,.85,-.35,.98],[32.7,.7,0]])(t);p.armF={u:mix(40,8,ask),f:mix(94,34,ask),h:mix(98,28,ask)};p.sh+=16*Math.max(0,br)-14*Math.max(0,-br);p.chest+=trk(0,[[1.4,.4,3],[3.2,.5,0],[20.8,.4,4],[22.9,.5,0]])(t)-3*br;
  p.head+=trk(0,[[1.4,.35,-4],[3.2,.4,1],[6.2,.5,4],[7.8,.5,0],[14.3,.4,3],[20.8,.35,-4],[22.8,.4,2],[30.9,.5,-6],[31.5,.7,7],[32.8,.5,1],[37.4,.5,-1]])(t);p.face.worry=trk(.7,[[13,.5,.3],[17,.5,.8],[25,.5,.6],[30.9,.5,0],[34.7,.5,.7]])(t);p.face.brow=trk(.4,[[1.4,.3,.9],[12.2,.3,1],[16,.4,.4],[20.8,.3,1.1],[23.4,.5,.5],[29.5,.3,.9],[31.6,.5,.1]])(t);p.face.smile=trk(-.2,[[4.9,.4,.1],[12.4,.4,.2],[18,.4,-.3],[29.6,.3,.35],[31.5,.5,.7],[34.6,.5,-.2]])(t);
  if(t>31.45&&t<32.25)p.face.open=Math.max(p.face.open,.20*sin((t-31.45)/.8*Math.PI));p.face.lid=Math.max(p.face.lid,trk(0,[[31.3,.35,.9],[32.3,.25,0]])(t));p.face.gaze=look([[0,.95,.2],[2.4,.95,.0],[4.8,.95,.2],[6.2,.95,.1],[20.7,.95,-.15],[28.4,-.9,-.05],[29.4,.95,.2],[32.8,.95,.2],[37.25,-.95,-.05],[38.6,.95,.1]])(t);return p;}
function mateP(t){const p=P('mate',t);p.face.gaze=look([[0,.95,.15],[6,.9,.1],[9.6,.95,.2],[20.9,.9,.05],[28.4,-.9,-.1],[29.4,.95,.2],[37.25,-.95,-.1],[38.6,.95,0]])(t);p.head+=trk(0,[[4.9,.5,3],[12,.5,-3],[29.4,.5,-4],[32.6,.6,4]])(t);p.lv.droop=trk(.3,[[12,.6,0],[19.9,.6,.4],[29.5,.5,-.2],[33.5,.8,.6]])(t);return p;}
// Whitehead goes down his list until he finds the line. he looks at it, looks at Des, and says nothing
function whiteP(t){const p=P('white',t),n=shot(t),b=sin(t*1.6),rd=n===5?trk(.35,[[37.3,.55,1,.95],[38.75,.7,.55,.95]])(t):0;p.armF={v:'list',u:14-22*rd+.6*b,f:42-48*rd+b,h:44-46*rd+b};p.face.gaze=look([[0,.95,.1],[6,.95,.05],[28.6,.95,-.05],[29.5,.95,.1],[37.2,.55,.55],[37.75,.6,.75],[38.05,.75,.75],[38.6,.95,.1]])(t);p.head+=trk(0,[[28.5,.4,-3],[29.5,.5,1],[37.25,.45,6],[37.8,.35,8],[38.65,.6,0]])(t);p.face.worry=trk(.3,[[25,.5,.6],[29.6,.4,.1],[34.6,.5,.8],[37.8,.35,1.1]])(t);p.face.brow=trk(.2,[[28.5,.3,.7],[29.6,.4,.4],[37.8,.25,.9],[38.7,.4,.3]])(t);p.face.smile=trk(-.1,[[29.5,.3,.3],[31,.5,-.1],[37.8,.3,-.6]])(t);p.sh+=trk(0,[[37.8,.35,8],[38.7,.8,-12]])(t);
  if(n===5){const g=trk(0,[[37.25,.4,1,.9],[38.7,.6,0]])(t),y=mix(700,790,cl((t-37.4)/.42));if(g>.01){const r=[436,1075];p.armN={w:[mix(r[0],800+4*sin(t*9)*sm(t,37.4,37.5)*(1-sm(t,37.8,37.9)),g),mix(r[1],y+70,g)],h:mix(0,-78,g),late:1,bend:1};}}
  return p;}
// ---------------------------------------------------------------- his kettle on the table, spout toward him
const GX=des.G,KT=[1070,728],kF=(x,y)=>[2*GX[0]-x,y];const ketTable=c=>{RM.shade(c,KT[0]+6,KT[1]-3,50);const k=.36;des.set(c,q=>[KT[0]+(q[0]-GX[0])*k,KT[1]+(q[1]-1354)*k],k);des.kettle((x,y)=>kF(x,y));};
const dk=des.kettle;des.flip=false;des.kettle=W=>dk.call(des,des.flip?(x,y)=>W(...kF(x,y)):W);
const desT=AT('desl',958,1006,1),TK=40.60,WALK=39.12;
function taking(t){const p=P('desl',t),k=upk(t),rl=sm(t,WALK,WALK+.34);p.head-=2*(1-rl);const g=go('desl',p,t,{t0:WALK,from:958-528,dt:.27,step:300,lean:7});const T=S.inv('desl',desT,KT[0],KT[1]-(1354-GX[1])*.36),off=q=>{const o=rot([GX[0]-838,GX[1]-972],[0,0],q);return o;};
  const u=sm(t,40.02,TK-.05),lift=trk(0,[[TK+.02,.6,1,.92]])(t),h=mix(40,24,u)-10*lift,o=off(h),w1=[T[0]-o[0]-30*lift,T[1]-o[1]-150*lift],w0=[p.x+mix(648,760,rl),mix(1058,1082,rl)];p.x+=Q.SIT.x*k;p.y+=Q.SIT.y*k;p.hip+=-4*k+16.5*sin(Math.PI*k);p.chest+=-k+26.4*sin(Math.PI*k);p.armF={v:u>.35?'kettle':'armF',w:[mix(w0[0],w1[0],u),mix(w0[1],w1[1],u)-60*sin(Math.PI*u)],h:u>.35?h:70-40*u,bend:1};p.ket={a:3*sin((t-TK)*7)*Math.exp(-(t-TK)*2)*(t>TK?1:0),off:t<TK};
  p.face.gaze=look([[39.8,.8,.6],[40.85,.7,.35]])(t);p.face.smile=-.1;p.face.worry=.5;p.face.brow=.1;p.head+=trk(4,[[40.7,.4,8]])(t);p.chest+=5*u-4*lift;return p;}
// ---------------------------------------------------------------- number forty
const DS=AT.call(null,'desl',0,1004,1);const dD={x:1882,y:1502,dir:1,s:.372},zK=1.377;
const TH=49.35,TL=50.05;                               // she has hold of it; he lets go
const holdG=t=>[2046+trk(-46,[[42.7,.6,0,.9]])(t),1044+trk(74,[[42.7,.6,0,.9],[46.2,1.2,9],[47.9,.8,-3]])(t)+1.2*sin(t*2.3)+sm(t,45,48.5)*1.5*sin(t*13)];     // his arm starts to shake a little
function desD(t){const p=P('desl',t);const o=rot([GX[0]-838,GX[1]-972],[0,0],-6),g=S.inv('desl',dD,...holdG(Math.min(t,TL))),away=sm(t,TL+.05,TL+.75),W=[g[0]-o[0],g[1]-o[1]];p.armF={v:'kettle',w:[mix(W[0],846,away)-20*sin(Math.PI*away),mix(W[1],1030,away)-26*sin(Math.PI*cl(away*1.6))],h:mix(-6,34,away),bend:1};if(away>=.45)p.armF={w:[mix(W[0],820,away),mix(W[1],1040,away)],h:80};p.ket={a:1.5*sin(t*1.9),off:t>=TL};
  p.chest+=trk(4,[[43,.5,2],[45.3,.5,0],[47.9,.5,4],[50.2,.7,0]])(t);p.head+=trk(3,[[42.9,.4,-1],[45.4,.4,2],[46.1,.4,-3],[47.9,.5,5],[50.3,.6,2]])(t);p.face.gaze=look([[41.3,.9,-.15],[42.9,.95,-.1],[44.3,.8,.25],[45.2,.95,-.1],[47.7,.7,.35],[48.6,.95,-.05],[49.3,.8,.3],[50.4,.95,-.1]])(t);p.face.brow=trk(.4,[[43,.4,.7],[46.4,.4,.2],[47.9,.4,.8]])(t);p.face.worry=trk(.4,[[43,.4,.2],[46.5,.4,.9],[50.3,.6,.5]])(t);p.face.smile=trk(.1,[[42.9,.4,.6],[46.6,.5,.0],[48.0,.6,.35],[50.4,.6,.5]])(t);return p;}
const lizAt=t=>{const u=sm(t,42.0,42.75);return{x:mix(2176,2170,u),y:mix(1262,1300,u),dir:-1,s:mix(.275,.285,u),u};};
function lizP(t,a){const p=P('liz',t);const w=(t-42.0)/.75;if(w>0&&w<1){const k=w<.5?'F':'N',v=w<.5?w*2:w*2-1;p.legs[k].y-=60*sin(Math.PI*v);p.skirt=.4*sin(w*Math.PI*2);}
  p.face.gaze=look([[41,.9,-.05],[42.9,.95,-.08],[44.4,.85,.45],[45.5,.95,-.08],[47.4,.5,.6],[48.3,.85,.5],[49.9,.8,.35],[50.7,.95,-.1]])(t);p.face.worry=trk(.5,[[45.9,.4,.9],[50.6,.5,.6]])(t);p.face.brow=trk(.1,[[42.9,.3,.5],[44.6,.4,.2],[46,.3,.5],[50.7,.4,.5]])(t);p.face.smile=trk(-.2,[[46,.3,-.35],[50.9,.7,.05]])(t);p.head+=trk(0,[[43.0,.4,-3],[44.5,.4,4],[45.9,.4,-2],[47.4,.5,6],[48.3,.5,5],[50.7,.5,-4]])(t);p.braid=trk(0,[[43,.5,3],[50,.5,-4]])(t);
  const G=holdG(Math.min(t,TL)),ob=[(a.x-G[0])/a.s-(1055-690),(G[1]-a.y)/a.s+(1712-557)],pull=trk(0,[[TL,.75,1,.86]])(t);
  // close up: her own hands go to the same kettle, one on the handle, one under it; then he lets go
  if(shot(t)>=8){const r=trk(0,[[48.42,.72,1,.95]])(t),rn=trk(0,[[48.52,.76,1,.95]])(t),g=[1055+mix(ob[0],-6,pull),557+mix(ob[1],92,pull)];liz.kg=g;liz.tl=3*sin((t-TL)*6)*Math.exp(-(t-TL)*2.2)*(t>TL?1:0);p.armN={v:'none'};p.armF={v:'none'};p.chest+=3*r*(1-pull)+5*sm(t,TL,TL+.2)*(1-sm(t,TL+.3,TL+1));
    const go=(A,B,u,l)=>[mix(A[0],B[0],u),mix(A[1],B[1],u)-l*sin(Math.PI*u)];liz.far={n:r>.8?'fist':'relax',to:go(LH.REST.F,[g[0]-50,g[1]+46],r,60),k:.50};liz.near={n:rn>.72?'palmup':'relax',to:go(LH.REST.N,[g[0]-96,g[1]+446],rn,-30),k:.50};}
  return p;}
const LH=require('./lizhands');
function closeUp(c,t,a){const him=desD(t),her=()=>{const p=lizP(t,a);LH.draw(()=>S.put(c,liz,'liz',p,a),liz);},fist=()=>{liz.set(c,S.spot('liz',a),a.s);LH.reachArm(liz,'F',liz.far,1);};
  if(t<TL){her();PE(c,'desl',him,dD);if(liz.far.n==='fist')fist();}
  else{PE(c,'desl',him,dD);her();const g=S.inv('desl',dD,...S.spot('liz',a)(liz.kg));des.set(c,S.spot('desl',dD),dD.s);des.kettle((x,y)=>rot([x,y],GX,liz.tl,g));fist();}}
function forty(c,t){const n=shot(t);if(n===7)cam(c,2046,1100,1.30);else cam(c,2046,1086,1.95);const o=trk(0,[[41.47,.85,1,.97]])(t),a=lizAt(t),out=a.y>1270;des.flip=true;
  ST.back(c,t,{d2:o,in2:out?null:()=>S.put(c,liz,'liz',lizP(t,a),a)});const old=L.TI;for(const B of[des,liz])B.tint=TD;
  if(out){c.fillStyle='rgba(40,26,24,.40)';c.beginPath();c.ellipse(a.x+8,a.y+2,52,8,0,0,7);c.fill();}
  // his arm holds the kettle out in front of her step; once she has it, she and the kettle are in front of his hand
  if(n===8)closeUp(c,t,a);else{if(out)S.put(c,liz,'liz',lizP(t,a),a);PE(c,'desl',desD(t),dD);}
  ST.air(c,t,{leaves:true});for(const B of[des,liz])B.tint=old;des.flip=false;}
const TD=S.tinter(ST.light);
// ---------------------------------------------------------------- the whole room
const Z=[[950,644,1.27],[640,652,2.0],[812,640,1.55],[938,644,1.24],[742,650,1.74],[950,644,1.24],[986,650,1.62]];
function things(c,t){RM.bottle(c,1404,727,.78);RM.tubes(c,1262,716,.62);RM.jar(c,1330,716,.8);if(!(shot(t)===6&&t>=TK))ketTable(c);}
// the name of the pump on the plan, the same slip of paper as in scene 3
function label(c){const m=RM.M,a=-13*S.R,q=(u,v)=>m(u,v),W_=142,u0=30,v0=80,h=25;RM.poly(c,[q(u0+2,v0+3),q(u0+W_+3,v0+3),q(u0+W_+3,v0+h+3),q(u0+2,v0+h+3)],'rgba(60,40,24,.35)');RM.line(c,[q(8,9),q(u0+10,v0+2)],'#a5342a',2.6);RM.poly(c,[q(u0,v0),q(u0+W_,v0),q(u0+W_,v0+h),q(u0,v0+h)],'#efe3c4','#3a2a1e',2);const p=q(u0+W_/2,v0+h/2+.5);c.save();c.translate(...p);c.rotate(a);c.font='17.5px FELL';c.fillStyle='#3a2a1e';c.textAlign='center';c.textBaseline='middle';c.fillText('Broad Street pump',0,0);c.restore();}
function frame(c,t){const n=shot(t);if(n>=7){forty(c,t);c.setTransform(1,0,0,1,0,0);return;}cam(c,...Z[n]);R.back(c,t,{map:200});label(c);PE(c,'mate',mateP(t),at.mate);PE(c,'jayden',jayP(t),at.jayden);R.table(c);things(c,t);PE(c,'white',whiteP(t),at.white);if(n===5&&t>=38.9)PE(c,'snow',snowP(t),at.snowB);chairDes(c,t);
  if(n===6)PE(c,'snow',snowP(t),{...at.snowB,x:784,dir:1});if(n===6||t>=39.6){des.flip=true;PE(c,'desl',taking(t),desT);des.flip=false;}else if(t<38.9){PE(c,'snow',snowP(t),n<=1?at.snowA:at.snowB);if(n<=1){c.save();c.beginPath();c.rect(540,300,400,384);c.clip();des.set(c,S.spot('desl',at.desl),at.desl.s);des.part('armMug',des.arm.F.fn);des.part('mug',des.arm.F.hand);c.restore();}}
  R.air(c,t);c.setTransform(1,0,0,1,0,0);}
module.exports={END,frame,C};if(require.main===module)S.run(module.exports);
