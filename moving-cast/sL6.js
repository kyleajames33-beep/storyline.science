// Episode 2, scene 6. From the beginning. Snow's room in the evening, then number forty. Approved sound: preL6.wav
const S=require('./stage'),{cam,cl,mix,sm,rot,sin,cos,trk,dirs,gest}=S;const V=S.talk('L6'),END=52.3;V.END=END;
const RM=require('./room'),R=RM.make('evening'),{size}=RM,L=require('./rcast')(V,R),{p:P,person:PE,go}=L,Q=require('./roomsit')(R),STR=require('./lstreet'),ST=STR.make('dusk'),D=STR.DOORS[1];
const {arm,stride,aim}=require('./lonacts');L.CAST.deschair={sole:1490,mid:545,s:.372};const dc=L.get('deschair');const snow=L.get('snow'),white=L.get('white'),jay=L.get('jayden'),des=L.get('desl'),mate=L.get('mate'),liz=L.get('liz');
// the kettle in her hands: drop the crumbs of hand and apron the tracing left under it
{const K=liz.D.parts.ket,lo=q=>q.every(v=>v[1]>942)&&Math.max(...q.map(v=>v[0]))<962;K.cols=K.cols.map(([c,Q])=>[c,Q.filter(q=>!lo(q))]);K.sil=K.sil.map(q=>q.map(([x,y])=>[x,Math.min(y,967)]));}
//        1 room  2 Des, Snow  3 Des, Snow, Jayden  4 room  5 Des  6 the list, the rug comes off  7 he is up: the kettle  8 number forty  9 closer  10 she has it
const C=[0,5.98,15.22,23.0,31.08,37.22,38.92,41.37,47.82,50.0],shot=t=>{let i=0;while(i+1<C.length&&t>=C[i+1])i++;return i;};
const look=K=>{const a=K.map(q=>[q[0],.16,q[1]]),b=K.map(q=>[q[0],.16,q[2]]),x=trk(K[0][1],a.slice(1)),y=trk(K[0][2],b.slice(1));return t=>[x(t),y(t)];};
const AT=(n,x,y,dir)=>({x,y,dir,s:L.CAST[n].s*size(y)});
const CH={x:488,y:1006},at={dc:AT('deschair',560,1004,1),snowB:AT('snow',874,984,-1),jayden:AT('jayden',1132,960,-1),mate:AT('mate',1318,962,-1),white:AT('white',1545,996,-1)};
// ---------------------------------------------------------------- Des in the chair
// he is one approved drawing (people/deschair.js): his hand over his knee, the other one held out to be looked at, or with the mug. nobody touches anybody
const heap=t=>sm(t,38.34,39.0),MF=[735,816],MS=.372,TOUCH=30.62,LG=30.74;       // where the mug stands on the little stool; it touches the wood at TOUCH, he lets go at LG
const base=t=>{const p=P('desl',t),n=shot(t);p.hip=0;p.head+=trk(0,[[1.45,.5,2],[3.4,.4,-3],[4.85,.35,3],[6.2,.4,-3],[9.4,.35,-6],[10.3,.4,1],[11.8,.4,-3],[14.4,.4,3],[15.4,.5,-2],[18.9,.35,-4],[19.8,.35,2],[21.0,.5,1],[23.2,.5,4],[29.35,.4,-5],[30.0,.4,3],[31.3,.5,7],[32.6,.5,3],[34.5,.4,7],[36.9,.5,5],[38.3,.5,-2]])(t);
  p.face.gaze=look([[0,.75,.45],[1.6,.95,.05],[3.4,.9,-.45],[6.1,.8,-.3],[7.7,.95,-.45],[9.5,.75,.3],[10.4,.95,-.45],[11.8,.95,-.3],[14.35,.7,.35],[15.3,.95,-.45],[20.9,1,-.05],[23.0,.95,-.4],[25.8,.7,.5],[27.9,.95,-.35],[29.4,1,-.1],[30.0,.65,.85],[31.0,.8,.5],[32.7,.95,-.2],[34.4,.7,.6],[35.9,.95,-.1],[37.2,1,-.1]])(t);
  p.face.brow=trk(.2,[[1.6,.3,.7],[3.4,.4,.4],[4.9,.3,1],[6.2,.3,1.1],[8.2,.4,.6],[9.45,.2,1.4],[10.5,.4,.7],[12.4,.4,1],[14.4,.4,.5],[18.9,.25,1.2],[20,.4,.4],[29.3,.3,1.2],[30.7,.5,.1],[34.5,.4,.5]])(t);
  p.face.worry=trk(.1,[[1.7,.4,.5],[4.8,.4,0],[8.4,.4,.5],[12,.4,.1],[21.1,.4,.5],[29.3,.3,0],[30.8,.6,.8],[34.6,.6,1.1]])(t);p.face.smile=trk(.35,[[1.6,.4,.1],[4.9,.3,.75],[6.4,.4,.3],[12.0,.4,.7],[14.4,.4,.3],[21,.4,.05],[29.35,.35,1],[30.75,.7,-.15],[34.4,.6,-.35]])(t);
  p.chest+=trk(0,[[4.9,.5,-2],[6.2,.5,3],[7.8,.6,-1],[12,.5,2],[15,.5,-2],[29.3,.5,-3],[29.95,.55,6],[30.9,.7,3],[32.7,.5,5],[36.5,.6,4],[38.36,.5,14]])(t);p.sh+=trk(0,[[34.6,.6,-8],[38.3,.4,0]])(t);void n;
  p.armN={u:1.0*sin(t*1.6)-10*heap(t),f:1.4*sin(t*1.6-.4)-14*heap(t),h:1.4*sin(t*1.6-.4)-10*heap(t),skip:1};return p;};
const dF=(()=>{const p=base(TOUCH+.05),h=4,o=rot([150,58],[0,0],h),w=S.inv('deschair',at.dc,...MF),A=aim(dc,p,'F','mug',[w[0]-o[0],w[1]-o[1]],h);
  return arm(dc,'F',[[0,'palm',0,[-6,-15,-8]],[3.45,'palm',.5,[-9,-24,-18]],[4.9,'palm',.5,[-4,-12,-2]],[5.97,'mug',.005,[4,8,4]],[6.15,'mug',.5,[-14,-32,-22]],[7.75,'mug',.6,[2,4,0]],[11.7,'mug',.5,[-6,-14,-10]],[14.5,'mug',.6,[8,18,8]],[21,'mug',.7,[6,12,6]],[25.6,'mug',.7,[9,20,9]],[29.98,'mug',TOUCH-29.98,A],[LG,'palm',.005,A],[LG+.01,'palm',.48,[20,38,26]],[32.6,'palm',.46,[-8,-24,-16]],[34.0,'palm',.6,[14,24,16]],[34.55,'palm',.46,[-6,-20,-8]],[36.9,'palm',.7,[20,38,28]]]);})();
const desP=t=>{const p=base(t);p.armF=dF(t,sin(t*1.6));if(t>TOUCH-.1&&t<LG+.02)p.armF=dF(t,0);return p;};
// the rug over his legs, in his own coordinates (the order roomsit.js wants)
const LAP=t=>{const w=i=>3*sin(t*1.1+i);return[[222,930],[330,922],[470,945],[600,940],[690,942],[768,980],[800,1050],[790+w(1),1140],[800+w(2),1222],[740+w(3),1246],[668+w(4),1222],[566+w(5),1256],[486+w(6),1232],[392+w(7),1262],[300+w(8),1238],[212+w(9),1230],[166,1150],[170,1030]];};
// the chair, a little lower than it was: his feet are on the floor. and the stool for his mug
const low=(c,f)=>{c.save();c.translate(0,CH.y*(1-.82));c.scale(1,.82);f();c.restore();};
function stool(c){const [x,y]=[MF[0],MF[1]+3],T=R.PT,W1=T('#754a2f'),W2=T('#553420'),W3=T('#93643f'),I=RM.INK;RM.shade(c,x,994,40);RM.poly(c,[[x+8,y+6],[x+17,y+6],[x+20,986],[x+11,986]],W2,I,4);for(const d of[-1,1])RM.poly(c,[[x+d*20,y+8],[x+d*30,y+8],[x+d*36,996],[x+d*26,996]],W1,I,4);RM.line(c,[[x-29,924],[x+29,924]],I,9);RM.line(c,[[x-28,924],[x+28,924]],W2,4);
  RM.curve(c,[[x-46,y+2],[x-30,y-5],[x,y-7],[x+30,y-5],[x+46,y+2],[x+44,y+11],[x+24,y+16],[x,y+18],[x-24,y+16],[x-44,y+11]]);c.fillStyle=W1;c.fill();c.strokeStyle=I;c.lineWidth=4.5;c.stroke();RM.line(c,[[x-36,y+3],[x-14,y-1],[x+20,y-1]],W3,3,true);}
function chairDes(c,t){const n=shot(t),B=dc,sp=S.spot('deschair',at.dc),up=n>=6;low(c,()=>{Q.back(c,CH.x,CH.y);Q.front(c,CH.x,CH.y);});c.save();if(up)c.translate(-92,0);stool(c);if(t<C[1]||t>=LG)mugAtFloor(c,...MF);c.restore();
  if(!up){const p=desP(t);c.fillStyle=R.shade;c.beginPath();c.ellipse(at.dc.x+30,at.dc.y+2,88,12,0,0,7);c.fill();S.put(c,B,'deschair',p,at.dc);}
  low(c,()=>Q.arm(c,CH.x,CH.y));Q.blanket(c,B,sp,t,up?1:heap(t),CH.x,CH.y,at.dc.s,{lap:LAP,hs:.82});if(!up){B.set(c,sp,at.dc.s);B.arms('N');}}
function mugAtFloor(c,x,y){const I=(a,b)=>[a,b],H=[[944,716],[916,712],[900,726],[897,758],[898,792],[910,818],[944,824]];des.set(c,q=>[x+(q[0]-1015)*MS,y+(q[1]-864)*MS],MS);des.line(H,I,33);des.line(H,I,17,'#efece6');des.mug(I);}
// ---------------------------------------------------------------- Snow
const sF=arm(snow,'F',[[0,,0,[-2,-8,-8]],[15.36,'palm',.46,[0,-2,-4]],[17.2,'palm',.4,[4,14,10]],[18.0,,.6,[-2,-8,-8]],[23.05,'palm',.46,[-3,-8,-10]],[24.6,'palm',.4,[2,10,10]],[25.0,'palm',.4,[-4,-10,-12]],[28.0,,.6,[-2,-8,-8]]]);
function snowP(t){const n=shot(t),A=n<=1,p=P('snow',t);
  if(A){const sn=trk(0,[[6.2,.55,1,.95],[7.55,.55,0,.95]])(t),h=trk(1,[[14.25,.55,0,.95]])(t);p.chest+=5*h+20*sn;p.hip+=1.5*h+5*sn;p.head+=7+17*sn+trk(0,[[3.35,.4,-6],[4.6,.4,1],[7.7,.4,-4],[9.2,.4,1],[10.4,.35,-5],[11.6,.4,1],[14.3,.5,-6]])(t);
    p.armF={u:-4*sn,f:-8*sn};p.armN={u:p.armN.u-6*sn,f:p.armN.f-10*sn};
    p.face.gaze=look([[0,.8,.85],[3.35,.9,.35],[4.8,.8,.8],[6.05,.8,.75],[7.55,.95,.35],[9.7,.95,.35],[11.7,.9,.4],[14.1,.8,.85],[14.8,.6,.9]])(t);p.face.brow=trk(0,[[3.4,.3,.5],[4.9,.4,.1],[6.05,.25,-.55],[7.6,.3,.6],[9.5,.3,-.1],[10.4,.3,.5],[12.9,.3,.9],[14.2,.4,.2]])(t);p.face.worry=trk(.1,[[6.05,.3,-.5],[7.7,.3,.2],[13.4,.4,.7]])(t);p.face.lid=Math.max(p.face.lid,trk(0,[[6.75,.2,.75],[7.35,.2,0],[14.4,.4,.3]])(t));p.face.smile=trk(-.1,[[6.1,.3,-.45],[7.6,.3,-.1],[14.2,.4,-.35]])(t);}
  else{p.armF={u:-2,f:-10};p.armN={u:2,f:-10};p.head+=trk(2,[[15.3,.4,-3],[17.2,.4,3],[18.6,.4,4],[19.85,.3,7],[21.1,.4,-3],[23.05,.4,-4],[24.8,.4,3],[25.7,.4,-2],[27.9,.4,2],[29.3,.4,-1],[33,.6,3],[37.3,.5,-2]])(t);p.chest+=trk(1,[[15.3,.5,-2],[18.5,.5,3],[23,.5,1],[25,.5,3]])(t);
    p.armF=sF(t,sin(t*1.6));
    p.face.gaze=look([[15.2,.9,.45],[17.1,.5,.8],[18.6,.9,.45],[19.8,.45,.9],[20.9,-.95,-.05],[21.6,-.95,-.05],[23.0,-.9,0],[24.4,.9,.5],[25.6,-.9,0],[26.8,.8,.3],[28.35,-1,-.1],[29.35,.9,.5],[31.0,-.8,.05],[32.6,.9,.45],[37.2,-1,-.05],[38.7,.9,.3]])(t);p.face.brow=trk(.2,[[15.3,.3,.8],[17.2,.4,.4],[19.8,.3,.1],[20.9,.3,.5],[23.1,.3,.8],[24.9,.3,1],[28.4,.3,.5],[29.35,.25,1],[31,.4,.2]])(t);p.face.worry=trk(.2,[[17.6,.4,.7],[23,.4,.3],[33,.6,.8]])(t);p.face.smile=trk(-.1,[[19.8,.3,-.4],[23,.3,.05],[29.6,.3,.3],[31.5,.5,-.1]])(t);p.face.lid=Math.max(p.face.lid,trk(0,[[19.75,.3,.4],[20.7,.3,0]])(t));}
  return p;}
// ---------------------------------------------------------------- the others
const jF=arm(jay,'F',[[0,'hang'],[1.33,'palm',.46,[0,4,2]],[3.1,'hang',.62],[20.82,'palm',.46,[-3,-2,-4]],[22.8,'hang',.62]]);
function jayP(t){const p=P('jayden',t),n=shot(t);const ask=trk(0,[[1.35,.4,1,.8],[3.1,.6,0],[20.85,.4,1,.8],[22.9,.6,0]])(t),br=trk(0,[[30.85,.5,1,.98],[31.5,.85,-.35,.98],[32.7,.7,0]])(t);p.armF=jF(t,sin(t*1.6+.5));void ask;p.sh+=16*Math.max(0,br)-14*Math.max(0,-br);p.chest+=trk(0,[[1.4,.4,3],[3.2,.5,0],[20.8,.4,4],[22.9,.5,0]])(t)-3*br;
  p.head+=trk(0,[[1.4,.35,-4],[3.2,.4,1],[6.2,.5,4],[7.8,.5,0],[14.3,.4,3],[20.8,.35,-4],[22.8,.4,2],[30.9,.5,-6],[31.5,.7,7],[32.8,.5,1],[37.4,.5,-1]])(t);p.face.worry=trk(.7,[[13,.5,.3],[17,.5,.8],[25,.5,.6],[30.9,.5,0],[34.7,.5,.7]])(t);p.face.brow=trk(.4,[[1.4,.3,.9],[12.2,.3,1],[16,.4,.4],[20.8,.3,1.1],[23.4,.5,.5],[29.5,.3,.9],[31.6,.5,.1]])(t);p.face.smile=trk(-.2,[[4.9,.4,.1],[12.4,.4,.2],[18,.4,-.3],[29.6,.3,.35],[31.5,.5,.7],[34.6,.5,-.2]])(t);
  if(t>31.45&&t<32.25)p.face.open=Math.max(p.face.open,.20*sin((t-31.45)/.8*Math.PI));p.face.lid=Math.max(p.face.lid,trk(0,[[31.3,.35,.9],[32.3,.25,0]])(t));p.face.gaze=look([[0,.95,.2],[2.4,.95,.0],[4.8,.95,.2],[6.2,.95,.1],[20.7,.95,-.15],[28.4,-.9,-.05],[29.4,.95,.2],[32.8,.95,.2],[37.25,-.95,-.05],[38.6,.95,.1]])(t);return p;}
function mateP(t){const p=P('mate',t);p.face.gaze=look([[0,.95,.15],[6,.9,.1],[9.6,.95,.2],[20.9,.9,.05],[28.4,-.9,-.1],[29.4,.95,.2],[37.25,-.95,-.1],[38.6,.95,0]])(t);p.head+=trk(0,[[4.9,.5,3],[12,.5,-3],[29.4,.5,-4],[32.6,.6,4]])(t);p.lv.droop=trk(.3,[[12,.6,0],[19.9,.6,.4],[29.5,.5,-.2],[33.5,.8,.6]])(t);return p;}
// Whitehead goes down his list until he finds the line. he looks at it, looks at Des, and says nothing
function whiteP(t){const p=P('white',t),n=shot(t),b=sin(t*1.6),rd=n===5?trk(.35,[[37.3,.55,1,.95],[38.75,.7,.55,.95]])(t):0;p.armF={v:'list',u:14-22*rd+.6*b,f:42-48*rd+b,h:44-46*rd+b};p.face.gaze=look([[0,.95,.1],[6,.95,.05],[28.6,.95,-.05],[29.5,.95,.1],[37.2,.55,.55],[37.75,.6,.75],[38.05,.75,.75],[38.6,.95,.1]])(t);p.head+=trk(0,[[28.5,.4,-3],[29.5,.5,1],[37.25,.45,6],[37.8,.35,8],[38.65,.6,0]])(t);p.face.worry=trk(.3,[[25,.5,.6],[29.6,.4,.1],[34.6,.5,.8],[37.8,.35,1.1]])(t);p.face.brow=trk(.2,[[28.5,.3,.7],[29.6,.4,.4],[37.8,.25,.9],[38.7,.4,.3]])(t);p.face.smile=trk(-.1,[[29.5,.3,.3],[31,.5,-.1],[37.8,.3,-.6]])(t);p.sh+=trk(0,[[37.8,.35,8],[38.7,.8,-12]])(t);
  return p;}
// ---------------------------------------------------------------- his kettle on the table, spout toward him
const GX=des.G,KT=[1070,728],kF=(x,y)=>[2*GX[0]-x,y];const ketTable=c=>{RM.shade(c,KT[0]+6,KT[1]-3,50);const k=.36;des.set(c,q=>[KT[0]+(q[0]-GX[0])*k,KT[1]+(q[1]-1354)*k],k);des.kettle((x,y)=>kF(x,y));};
const dk=des.kettle;des.flip=false;des.kettle=W=>dk.call(des,des.flip?(x,y)=>W(...kF(x,y)):W);
const desT=AT('desl',896,1006,1),TK=40.60;
// (30 Dec, Kyle: Des right over John Snow, legs twisted) he no longer walks across Snow. (30 Dec, 2nd: ChatGPT) and he isn't suddenly standing there either: the shot is on the kettle and the others, and he comes into it from the chair's side
const WD=stride(des,{from:(896-660)/.372,t1:40.02,step:160,dt:.34,air:.30,first:'F',f:14,n:-10}),kW=q=>S.inv('desl',desT,KT[0],KT[1]-(1354-GX[1])*.36-q),ko=h=>rot([GX[0]-838,GX[1]-972],[0,0],h);
const tF=(()=>{const p=P('desl',40.7);p.chest+=5;const a=(q,h)=>{const g=kW(q),o=ko(h);return aim(des,p,'F','kettle',[g[0]-o[0]-(q?18:0),g[1]-o[1]],h);};return arm(des,'F',[[0,'hang'],[40.06,'kettle',TK-40.08,a(0,-24)],[TK+.02,'kettle',.62,a(15,-26)]]);})();
function taking(t){const p=P('desl',t);p.armF={v:'hang'};p.armN={u:p.armN.u,f:p.armN.f};WD.dress(p,t,{F:t<40.06});if(t>=40.06)p.armF=tF(t);p.ket={a:3*sin((t-TK)*7)*Math.exp(-(t-TK)*2)*(t>TK?1:0),off:t<TK};const u=sm(t,40.02,TK-.05);
  p.face.gaze=look([[39.0,.8,.6],[40.85,.7,.35]])(t);p.face.smile=-.1;p.face.worry=.5;p.face.brow=.1;p.head+=trk(4,[[40.7,.4,8]])(t);p.chest+=5*u;return p;}
// ---------------------------------------------------------------- number forty
const DS=AT.call(null,'desl',0,1004,1);const dD={x:1882,y:1502,dir:1,s:.372},zK=1.377;
const TL=50.0;                               // on the cut she has it in both hands, as she is drawn
const holdG=t=>[2050+trk(-34,[[42.7,.6,0,.9]])(t),1098+trk(34,[[42.7,.6,0,.9],[46.2,1.2,8],[47.9,.8,-2]])(t)+1.2*sin(t*2.3)+sm(t,45,48.5)*1.3*sin(t*13)];     // his arm starts to shake a little
const gone=arm(des,'F',[[0,'palm',0,[6,34,30]],[50.35,'hang',.7]]);
function desD(t){const p=P('desl',t),g=S.inv('desl',dD,...holdG(t)),h=-20,o=ko(h);p.ket={a:1.5*sin(t*1.9),off:t>=TL};
  p.chest+=trk(4,[[43,.5,2],[45.3,.5,0],[47.9,.5,4],[50.2,.7,0]])(t);p.head+=trk(3,[[42.9,.4,-1],[45.4,.4,2],[46.1,.4,-3],[47.9,.5,5],[50.3,.6,2]])(t);p.face.gaze=look([[41.3,.9,-.15],[42.9,.95,-.1],[44.3,.8,.25],[45.2,.95,-.1],[47.7,.7,.35],[48.6,.95,-.05],[49.3,.8,.3],[50.4,.95,-.1]])(t);p.face.brow=trk(.4,[[43,.4,.7],[46.4,.4,.2],[47.9,.4,.8]])(t);p.face.worry=trk(.4,[[43,.4,.2],[46.5,.4,.9],[50.3,.6,.5]])(t);p.face.smile=trk(.1,[[42.9,.4,.6],[46.6,.5,.0],[48.0,.6,.35],[50.4,.6,.5]])(t);
  if(t>=TL)p.armF=gone(t);else{const q=aim(des,p,'F','kettle',[g[0]-o[0],g[1]-o[1]],h);p.armF={v:'kettle',u:q[0],f:q[1],h:q[2]};}return p;}
const lizAt=t=>{const u=sm(t,42.0,42.75);return{x:mix(2176,2170,u),y:mix(1262,1300,u),dir:-1,s:mix(.275,.285,u),u};};
// she puts her open hand out for it (30 Dec, lizzie-reach.png), and on the cut she has it
const RE=arm(liz,'F',[[0],[48.75,'reachF',.62,[8,20,14]],[49.42,'reachF',.50,[0,25,12]]]);
function lizP(t,a){const p=P('liz',t);const w=(t-42.0)/.75;if(w>0&&w<1){const k=w<.5?'F':'N',v=w<.5?w*2:w*2-1;p.legs[k].y-=60*sin(Math.PI*v);p.legs[k].air=1;p.skirt=.4*sin(w*Math.PI*2);}
  p.face.gaze=look([[41,.9,-.05],[42.9,.95,-.08],[44.4,.85,.45],[45.5,.95,-.08],[47.4,.5,.6],[48.3,.85,.5],[49.9,.8,.35],[50.7,.95,-.1]])(t);p.face.worry=trk(.5,[[45.9,.4,.9],[50.6,.5,.6]])(t);p.face.brow=trk(.1,[[42.9,.3,.5],[44.6,.4,.2],[46,.3,.5],[50.7,.4,.5]])(t);p.face.smile=trk(-.2,[[46,.3,-.35],[50.9,.7,.05]])(t);p.head+=trk(0,[[43.0,.4,-3],[44.5,.4,4],[45.9,.4,-2],[47.4,.5,6],[48.3,.5,5],[50.7,.5,-4]])(t);p.braid=trk(0,[[43,.5,3],[50,.5,-4]])(t);
  if(t<TL&&t>48.7){p.armF=RE(t,sin(t*1.6)*.5);p.chest+=3*sm(t,48.8,49.4);}
  if(t>=TL){p.hold='kettle';p.armN={v:'ket'};p.armF={};p.ks=1.32;p.tilt=2.4*sin((t-TL)*5)*Math.exp(-(t-TL)*1.8);p.chest+=4*Math.exp(-(t-TL)*3);}
  return p;}
function forty(c,t){const n=shot(t);if(n===7)cam(c,2046,1100,1.30);else if(n===8)cam(c,2046,1086,1.95);else cam(c,2087,1004,2.90);const o=trk(0,[[41.47,.85,1,.97]])(t),a=lizAt(t),out=a.y>1270;des.flip=true;
  ST.back(c,t,{d2:o,in2:out?null:()=>S.put(c,liz,'liz',lizP(t,a),a)});const old=L.TI;for(const B of[des,liz])B.tint=TD;
  if(out){c.fillStyle='rgba(40,26,24,.40)';c.beginPath();c.ellipse(a.x+8,a.y+2,52,8,0,0,7);c.fill();}
  // his arm holds the kettle out in front of her step; once she has it, she and the kettle are in front of his hand
  if(out)S.put(c,liz,'liz',lizP(t,a),a);PE(c,'desl',desD(t),dD);
  ST.air(c,t,{leaves:true});for(const B of[des,liz])B.tint=old;des.flip=false;}
const TD=S.tinter(ST.light);
// ---------------------------------------------------------------- the whole room
const Z=[[950,644,1.27],[640,652,2.0],[812,640,1.55],[938,644,1.24],[742,650,1.74],[950,644,1.24],[1240,575,1.92]];
function things(c,t){RM.bottle(c,1404,727,.78);RM.tubes(c,1262,716,.62);RM.jar(c,1330,716,.8);if(!(shot(t)===6&&t>=TK))ketTable(c);}
// the name of the pump on the plan, the same slip of paper as in scene 3
function label(c){const m=RM.M,a=-13*S.R,q=(u,v)=>m(u,v),W_=142,u0=30,v0=80,h=25;RM.poly(c,[q(u0+2,v0+3),q(u0+W_+3,v0+3),q(u0+W_+3,v0+h+3),q(u0+2,v0+h+3)],'rgba(60,40,24,.35)');RM.line(c,[q(8,9),q(u0+10,v0+2)],'#a5342a',2.6);RM.poly(c,[q(u0,v0),q(u0+W_,v0),q(u0+W_,v0+h),q(u0,v0+h)],'#efe3c4','#3a2a1e',2);const p=q(u0+W_/2,v0+h/2+.5);c.save();c.translate(...p);c.rotate(a);c.font='17.5px FELL';c.fillStyle='#3a2a1e';c.textAlign='center';c.textBaseline='middle';c.fillText('Broad Street pump',0,0);c.restore();}
// shot 1 (30 Dec): he feels Des's pulse. Both men are one drawing (people/pulse.js); Des keeps his mug in his other hand
const PULSE=require('./people/pulse')(S);PULSE.des.tint=PULSE.snow.tint=snow.tint;const PS=.372,PX=342,PY=390.5,pT=q=>[PX+q[0]*PS,PY+q[1]*PS];
function pulse(c,t){const d=base(t),s=snowP(t),lw=f=>{c.save();c.translate(0,CH.y*(1-.95));c.scale(1,.95);f();c.restore();};d.hip=s.hip=0;s.head-=7;d.chest=.5*(d.chest-1.4)+.8*sin(t*1.6);s.chest=.6*(s.chest-1.4)+.7*sin(t*1.5+1);
  lw(()=>{Q.back(c,CH.x,CH.y);Q.front(c,CH.x,CH.y);});stool(c);c.fillStyle=R.shade;c.beginPath();c.ellipse(618,1002,104,13,0,0,7);c.fill();c.beginPath();c.ellipse(884,1000,86,12,0,0,7);c.fill();
  PULSE.des.draw(c,{...d,skip:['pdArmN']},pT,PS);lw(()=>Q.arm(c,CH.x,CH.y));PULSE.des.draw(c,{...d,only:['pdArmN']},pT,PS);PULSE.snow.draw(c,s,q=>pT(PULSE.toDes(q[0],q[1])),PS*PULSE.k);}
function frame(c,t){const n=shot(t);if(n>=7){forty(c,t);c.setTransform(1,0,0,1,0,0);return;}cam(c,...Z[n]);R.back(c,t,{map:200});label(c);PE(c,'mate',mateP(t),at.mate);PE(c,'jayden',jayP(t),at.jayden);R.table(c);things(c,t);PE(c,'white',whiteP(t),at.white);if(n===6)PE(c,'snow',snowP(t),{...at.snowB,x:575,y:976,dir:1});if(n===0){pulse(c,t);R.air(c,t);c.setTransform(1,0,0,1,0,0);return;}chairDes(c,t);
  if(n===6){des.flip=true;PE(c,'desl',taking(t),desT);des.flip=false;}else PE(c,'snow',snowP(t),at.snowB);
  R.air(c,t);c.setTransform(1,0,0,1,0,0);}
module.exports={END,frame,C};if(require.main===module)S.run(module.exports);
