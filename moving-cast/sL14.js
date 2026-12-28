// Episode 2, scene 14: Home. The yard, evening. A glass of tank water, a kettle, and one thing Mate noticed
const S=require('./stage'),{Place}=require('./place'),K=require('./gkit');const {cam,put,inv,lerp,stand,dirs,gest,wrist,trk,st,blink,cl,mix,sm,rot,sin,cos,R}=S;
const V=S.talk('L14'),A=require('./acting')(S,V,{light:[1,.955,.895]}),{des,jay,TI}=A,mate=K.mateG(),craig=new S.CAST_.Lump(),frog=new S.Fig('frog'),P=new Place('yard2');mate.tint=craig.tint=frog.tint=TI;K.rest(des);K.rest(jay);
const END=29.5,C1=6.72,C2=8.17,C3=10.45,C4=12.39,BL=22.49,CARD=24.49;const DS=.372,JS=.322,MS=.325;const T=trk;
const KX=1513,KY=572,KS=.372,br=A.br;
// ---------------------------------------------------------------- the yard
function yard(c,t){P.sky(c,t+20);for(const l of['land','stand','tank','table'])P.layer(c,l,t);
  // one drip at a time from the tap
  const u=(t%1.45)/1.45,x=664,y0=664;c.fillStyle='#d9eef3';c.strokeStyle='#5f93a6';c.lineWidth=1.4;if(u<.72){const r=2+2.4*u/.72;c.beginPath();c.ellipse(x,y0+r,r*.8,r,0,0,7);c.fill();c.stroke();}else{const q=(u-.72)/.28;c.beginPath();c.ellipse(x,mix(y0+5,742,q*q),2.6,4.6,0,0,7);c.fill();c.stroke();}}
const sh=(c,x,y,w,l)=>K.shadowL(c,x,y,w,l,'rgba(92,28,14,.42)');
function flame(c,t,k){if(k<=0)return;for(let i=0;i<9;i++){const x=KX-44+i*11,h=(11+4*sin(t*23+i*2.1)+2*sin(t*37+i))*k;for(const [f,q]of[['#3f7fd6',1],['#9fd2f5',.5]]){c.fillStyle=f;c.beginPath();c.moveTo(x-5*q,KY+4);c.quadraticCurveTo(x-6*q,KY-h*.4*q,x+1.5*sin(t*19+i),KY+2-h*q);c.quadraticCurveTo(x+6*q,KY-h*.4*q,x+5*q,KY+4);c.fill();}}}
// ---------------------------------------------------------------- sitting down: hips low, feet planted
function sitJay(t,at,seat){const p=A.jayP(t);p.y=seat;p.x=-165;p.legs={F:{x:p.legs.F.x+16,y:p.legs.F.y,a:0},N:{x:p.legs.N.x+40,y:p.legs.N.y,a:0}};p.hip=3;p.chest=9+br(t,.4,.7);p.hy=0;return p;}
const JAT={x:742,y:936,s:JS,dir:1};
function jaySitTank(t){const p=sitJay(t,JAT,150);p.armN={v:'armN',u:8,f:-22,h:-8};p.armF=dirs(jay,'F','rest',80,50,66);return p;}
// ---------------------------------------------------------------- Mate and the glass
const MAT={x:948,y:986,s:MS,dir:1};
function mateGl(t){const p=A.mateP(t,{shut:1}),up=T(.0,[[-.35,1.2,1,.95],[6.15,.5,.55],[C2-.3,.45,.62],[9.05,.5,.72]])(t);
  p.armF={v:'glass',w:[mix(846,902,up)+3*sin(t*1.3),mix(930,596,up)+3*sin(t*1.9)],h:2.4*sin(t*1.5)-3};p.glass={full:.78,extra:null};return p;}
// ---------------------------------------------------------------- shot 1: she holds it to the light
const ce=T(0,[[17.9,.5,.6,.95]]),CRG={x:388,y:1046,s:.35};
function wombat(c,t){sh(c,CRG.x+20,CRG.y-8,230,420);craig.draw(c,{breath:.5+.5*sin(t*1.35-1),head:-.7*sin(t*1.35-1.4)-1.2*ce(t),eye:ce(t),gaze:[T(.2,[[18.6,.2,.9],[20.4,.6,1]])(t),-.7]},S.spot('craig',CRG),CRG.s);}
const D1={x:1262,y:990,s:DS,dir:-1};
function wideA(c,t){cam(c,995,628,1.32);yard(c,t);K.lid;K.kettle(c,KX,KY,KS);
  sh(c,JAT.x-20,JAT.y,46,150);const j=jaySitTank(t);A.add(j,t,{head:T(-2,[[1.7,.5,-5],[3.9,.45,2],[5.1,.4,-6],[6.3,.5,0]]),brow:T(.2,[[5.2,.3,.6],[6.3,.4,.2]]),smile:T(.3,[[4.6,.4,.6]]),gx:T(.9,[[5.35,.16,.7],[6.2,.16,.95]]),gy:T(-.55,[[3.7,.16,-.3],[5.35,.16,-1],[6.2,.16,-.4]])});put(c,jay,'jayden',j,JAT);
  const m=mateGl(t);A.add(m,t,{head:T(1,[[.4,.9,-7],[3.8,.5,-1],[5.3,.5,-9],[6.2,.5,4]]),chest:T(0,[[.3,.8,-3],[5.2,.5,-3],[6.2,.5,4]]),gx:T(.7,[[.35,.2,.85],[3.65,.16,1],[5.4,.16,.7],[6.2,.16,.8]]),gy:T(.2,[[.35,.25,-.35],[3.65,.16,-.5],[5.4,.16,-1],[6.2,.16,.6]])});m.lv.bloom=T(.2,[[.6,.8,.75],[4.0,.7,.4],[5.3,.5,1]])(t);
  const d=A.desP(t,{empty:1}),pt=T(0,[[5.02,.45,1,.8],[6.75,.5,0]])(t);d.armF=K.gestR(des,pt,'armF',[24,-62,-74]);d.armN={u:-2-4*pt,f:-8-20*pt,h:-6-16*pt};A.add(d,t,{chest:T(0,[[3.95,.4,4],[5.0,.45,-5],[6.6,.5,1]]),head:T(0,[[3.9,.35,4],[5.0,.45,-11],[6.5,.45,1]]),hip:T(0,[[5.0,.5,-1]]),brow:T(.2,[[3.95,.25,1.1],[4.9,.3,.6],[6.6,.4,.3]]),smile:T(.5,[[5,.4,.9]]),gx:T(.9,[[5.02,.16,.55],[6.3,.16,.9]]),gy:T(-.1,[[3.8,.16,.1],[5.02,.16,-1],[6.3,.16,.1]])});
  sh(c,MAT.x,MAT.y-2,50,250);sh(c,D1.x+6,D1.y-3,72,300);put(c,mate,'mate',m,MAT);put(c,des,'des',d,D1);wombat(c,t);P.leaves(c,t,{x:200,y:60});}
// ---------------------------------------------------------------- the page
function page(c,t){const u=t-C1;c.setTransform(1,0,0,1,0,0);c.fillStyle='#7a4e34';c.fillRect(0,0,1920,1080);c.save();c.translate(960,540);c.rotate(-.035);c.translate(-960,-540);c.fillStyle='#f8f2e2';c.fillRect(170,-80,1600,1260);c.strokeStyle='#1a1512';c.lineWidth=7;c.strokeRect(170,-80,1600,1260);c.strokeStyle='#cbd9dc';c.lineWidth=3;for(let y=170;y<1100;y+=106){c.beginPath();c.moveTo(174,y);c.lineTo(1766,y);c.stroke();}c.strokeStyle='#e3a79a';c.beginPath();c.moveTo(330,-70);c.lineTo(330,1170);c.stroke();
  c.fillStyle='#2b2622';c.font='700 88px S12';c.fillText('WATER',372,374);const s='It falls out of the sky.';c.font='400 78px S12';const w=c.measureText(s).width,k=sm(u,.16,1.06);c.save();c.beginPath();c.rect(360,400,14+w*k,140);c.clip();c.fillText(s,372,480);c.restore();c.restore();
  const tip=rot([372+w*k+6,462],[960,540],-2),j=k>0&&k<1?1:0,dy=j*(9*sin(u*46)),dx=j*4*sin(u*31),aw=sm(u,1.14,1.45);const X=tip[0]+dx+aw*60,Y=tip[1]+dy+aw*60,z=2.1,F=mateOld;F.set(c,q=>[X-(q[0]-892)*z,Y+(q[1]-972)*z],z);const a=2+dx*.3,Wp=(x,y)=>rot([x,y],[850,962],a),q0=[832,910],dn=[-.867,.498],nn=[.498,.867],P2=(d,o)=>[q0[0]+dn[0]*d+nn[0]*o,q0[1]+dn[1]*d+nn[1]*o];c.fillStyle='rgba(120,90,60,.22)';c.beginPath();c.ellipse(X+130,Y+20,170,22,-.12,0,7);c.fill();
  F.poly([P2(0,-17),P2(900,-26),P2(900,26),P2(0,17)],Wp,'#f0954f');F.poly([P2(0,6),P2(900,9),P2(900,26),P2(0,17)],Wp,'#bd6130');F.line([P2(0,-17),P2(900,-26)],Wp,8);F.line([P2(0,17),P2(900,26)],Wp,8);F.within([[790,600],[1100,600],[1100,1100],[838,1100],[818,960],[790,905]],Wp,()=>F.part('armF',Wp));}
const mateOld=S.make('mate');mateOld.tint=TI;
// ---------------------------------------------------------------- shot 2: is it clean?
function askShot(c,t){cam(c,1032,590,1.72);yard(c,t);K.kettle(c,KX,KY,KS);
  const j=jaySitTank(t);A.add(j,t,{head:T(0,[[9.35,.4,-5],[10.0,.4,2]]),brow:T(.2,[[9.4,.25,1.2]]),smile:T(.3,[[9.4,.4,-.1]]),gx:T(.95,[[8.1,.16,.95]]),gy:T(-.4,[[9.3,.16,-.5]])});sh(c,JAT.x-20,JAT.y,46,150);put(c,jay,'jayden',j,JAT);
  const m=mateGl(t);A.add(m,t,{head:T(2,[[8.1,.4,-3],[9.4,.5,3]]),chest:T(0,[[8.05,.45,5]]),gx:T(.9,[[8.05,.16,1],[9.6,.16,.85],[10.0,.16,1]]),gy:T(-.2,[[8.05,.16,-.7],[9.62,.16,-.25],[10.0,.16,-.7]])});
  // he goes to say yes. then he remembers London
  const d=A.desP(t,{empty:1});d.armF=K.gestR(des,0);const re=T(0,[[9.86,.5,1,.92]])(t),op=T(0,[[8.98,.22,1],[9.55,.55,0]])(t);d.face.open=op*17;d.face.jaw=op*11;d.face.wide=.5*op;
  A.add(d,t,{chest:T(1,[[8.95,.4,5],[9.6,.5,-1],[9.86,.5,9]]),head:T(0,[[8.95,.35,-6],[9.5,.55,6],[9.95,.5,8]]),brow:T(.3,[[8.95,.25,1.0],[9.45,.5,.2]]),worry:T(0,[[9.4,.5,.9]]),smile:T(.6,[[8.95,.3,1],[9.45,.5,-.1]]),gx:T(.9,[[9.35,.16,.75]]),gy:T(0,[[9.35,.16,.55]]),lid:T(.03,[[9.5,.4,.12]])});
  if(re>.01){const w0=wrist(des,d,'F'),g=glassXY(t),h=inv('des',D1,g[0]+30,g[1]+26);d.armF={v:re>.4?'armF':'rest',w:[mix(w0[0],h[0],re),mix(w0[1],h[1],re)-20*sin(Math.PI*cl(re))],h:mix(88,-6,re)};}
  sh(c,MAT.x,MAT.y-2,50,250);sh(c,D1.x+6,D1.y-3,72,300);put(c,mate,'mate',m,MAT);put(c,des,'des',d,D1);P.leaves(c,t,{x:200,y:60});}
function glassXY(t){const m=mateGl(t);mate.pose(m);const q=mate.arm.F.hand(K.GL.x,820);return[MAT.x+(q[0]-S.MID.mate)*MAT.s,MAT.y+(q[1]-S.SOLE.mate)*MAT.s];}
// ---------------------------------------------------------------- shot 3: into the kettle, and the gas on
const D3={x:1300,y:984,s:DS,dir:1},tilt=T(0,[[10.56,.34,1,.95],[11.42,.34,0,.95]]),LIT=11.80;
function desGlass(){const d=S.CAST.des,B=new S.Biped({...d,arms:{...d.arms,fist:{E:[722,918],W:[868,812],ew:30,parts:[['armH']]}}});B.tint=TI;B.arms=function(k,front){if(k==='F'&&!front&&(this.p.armF||{}).v==='fist'&&this.p.glass){const H=this.arm.F.hand,z=MS/DS,G=(x,y)=>H(908+(x-K.GL.x)*z,690+(y-808)*z);K.glass(this.c,(x,y)=>this.T(G(x,y)),this.s*z,this.p.glass.full);this.lip=[this.T(G(K.GL.x+K.GL.r0,K.GL.top)),this.T(G(K.GL.x,K.GL.top)),this.T(G(K.GL.x,K.GL.bot-60))];const f=this.p.glass.frog;if(f>0&&f<1){const a=this.lip[2],b=this.lip[1];const q=[mix(a[0],b[0]+8,f),mix(a[1],b[1]+3,f)];frogAt(this.c,q[0],q[1],.036,60);}}return S.Biped.prototype.arms.call(this,k,front);};return B;}
function frogAt(c,x,y,s,a){frog.set(c,q=>{const r=rot(q,[500,440],a);return[x+(r[0]-500)*s,y+(r[1]-440)*s];},s);frog.part('frog',(x,y)=>[x,y]);}
const desG=desGlass();
// the wrist folds a long way when he pours: fill the fold instead of leaving a hole
desG.part=function(n,W){if(n!=='armH')return S.Fig.prototype.part.call(this,n,W);const d=this.D.parts[n],c=this.c;c.fillStyle=this.tint(S.INK);this.trace(d.sil,W);c.fill('nonzero');for(const [k,q]of d.cols){c.fillStyle=this.tint(k);this.trace(q,W);c.fill('nonzero');}};
function pour(c,t){cam(c,1290,612,1.6);yard(c,t);flame(c,t,sm(t,LIT,LIT+.12)*(1+.9*(1-sm(t,LIT+.05,LIT+.35))));const on=sm(t,LIT,LIT+.1);
  const k=K.kettle(c,KX,KY,KS,{open:t<C4,level:t>11.0});K.lid(c,1402,739,KS);      // the lid waits on the table
  const J3={x:1052,y:992,s:JS,dir:1},M3={x:838,y:986,s:MS,dir:1};
  const m=A.mateP(t,{shut:1});m.armF={u:10,f:26,h:20};m.armF.v='armF';A.add(m,t,{gx:T(1,[[10.95,.14,.95]]),gy:T(-.1,[[10.95,.14,-.25]]),head:T(0,[[10.95,.35,-5],[11.7,.5,-1]]),lid:T(.05,[[10.98,.14,0]])});m.face.big=T(1,[[11.0,.2,.72],[12.0,.6,1]])(t);m.lv.droop=T(0,[[11.0,.4,-.25],[12,.6,.1]])(t);
  const j=A.jayP(t);j.armF=K.gestR(jay,0);A.add(j,t,{gx:()=>1,gy:T(-.2,[[11.75,.16,.05]]),head:T(1,[[10.5,.5,4],[11.8,.3,-3]]),brow:T(.2,[[11.8,.2,.9]])});
  sh(c,M3.x,M3.y,50,230);sh(c,J3.x,J3.y,54,230);sh(c,D3.x,D3.y-2,72,300);put(c,mate,'mate',m,M3);put(c,jay,'jayden',j,J3);
  // Des: he pours without looking, then turns the knob
  const u=tilt(t),kn=T(0,[[11.38,.42,1,.95]])(t),d=A.desP(t,{empty:1});d.chest=6+T(0,[[10.4,.4,4],[11.36,.4,9]])(t);d.hip=1+3*kn;d.x=T(0,[[11.34,.4,16]])(t);d.legs=stand(des,{f:26,n:-26});d.y=5;
  A.add(d,t,{head:T(0,[[10.5,.4,-3],[11.4,.35,7],[11.95,.35,-3]]),brow:T(.4,[[11.85,.25,.9]]),worry:()=>0,smile:T(.5,[[11.9,.3,.9]]),gx:T(.3,[[10.45,.01,.2],[11.4,.14,1],[12.1,.16,.8]]),gy:T(-.55,[[11.4,.14,.9],[11.95,.16,.1]])});
  const lipAt=[KX-10,456],a=100*u,fr=rot([42,-190],[0,0],a),w=[lipAt[0]-fr[0]*DS,lipAt[1]-fr[1]*DS],rest=[1432,470],bk=T(0,[[11.45,.45,1]])(t),wx=mix(mix(rest[0],w[0],u),1418,bk),wy=mix(mix(rest[1],w[1],u),552,bk),h=inv('des',D3,wx,wy);
  const full=.78*(1-sm(t,10.76,11.38));d.armF={v:'fist',w:h,h:a+4*sin(t*2)};const fg=(t-10.98)/.16;d.glass={full,frog:t<10.98?0:fg};
  if(kn>.01){const w0=wrist(desG,d,'N'),g=inv('des',D3,KX-34,KY+20),tw=st(t,LIT-.16,.2);d.armN={v:'armN',w:[mix(w0[0],g[0],kn),mix(w0[1],g[1],kn)],h:mix(-6,-78,kn)+16*tw,late:1};}
  const flow=sm(t,10.78,10.86)*(1-sm(t,11.32,11.42));
  put(c,desG,'des',d,D3);
  if(flow>0){const [lp]=desG.lip,m=k.mouth,x0=lp[0],y0=lp[1],w=6.5*flow,q=(u,s_)=>{const x=mix(x0,m[0]-3,1-(1-u)*(1-u))+s_*(w*(1-.35*u)+1.2*sin(t*40+u*9)),y=mix(y0,m[1]+2,u*u*.6+u*.4);return[x,y];};c.beginPath();for(let i=0;i<=8;i++)c.lineTo(...q(i/8,-1));for(let i=8;i>=0;i--)c.lineTo(...q(i/8,1));c.closePath();c.fillStyle='#bfe3ec';c.fill();c.lineWidth=1.8;c.strokeStyle='#4d8296';c.stroke();}
  if(fg>=1&&fg<1.75){const v=(fg-1)/.75,lp=desG.lip[0];frogAt(c,mix(lp[0]+4,k.mouth[0],v),mix(lp[1],k.mouth[1]+8,v*v),.036,80);}
  P.leaves(c,t,{x:200,y:60});}
// ---------------------------------------------------------------- shot 4: they wait
const LOGY=848;
function log(c){const x0=606,x1=1268,h=122,y=LOGY;c.fillStyle='rgba(92,28,14,.42)';c.beginPath();c.ellipse((x0+x1)/2-50,y+h+4,(x1-x0)/2+40,17,0,0,7);c.fill();const I='#1a1512',body=()=>{c.beginPath();c.moveTo(x0+18,y);c.bezierCurveTo(x0+190,y-7,x1-240,y+6,x1-10,y+1);c.bezierCurveTo(x1+34,y+4,x1+34,y+h-6,x1-8,y+h);c.bezierCurveTo(x1-260,y+h-5,x0+230,y+h+5,x0+16,y+h);c.closePath();};
  body();c.fillStyle=TI('#8a6248');c.fill();c.save();body();c.clip();c.fillStyle=TI('#6c4935');c.fillRect(x0-20,y+62,x1-x0+80,60);c.fillStyle=TI('#a57a5a');c.fillRect(x0-20,y-10,x1-x0+80,26);c.strokeStyle=TI('#4a3024');c.lineWidth=4;c.lineCap='round';for(const [a,b,l]of[[70,34,120],[240,48,150],[450,30,110],[560,56,90],[150,74,130],[360,80,160],[330,20,60]]){c.beginPath();c.moveTo(x0+a,y+b);c.quadraticCurveTo(x0+a+l*.5,y+b+7,x0+a+l,y+b-2);c.stroke();}c.restore();body();c.lineWidth=5.5;c.strokeStyle=I;c.stroke();
  c.beginPath();c.ellipse(x0+18,y+h/2,25,h/2,0,0,7);c.fillStyle=TI('#d9b48a');c.fill();c.lineWidth=5.5;c.strokeStyle=I;c.stroke();c.lineWidth=2.6;c.strokeStyle=TI('#9a6f4c');for(const k of[.68,.38]){c.beginPath();c.ellipse(x0+18,y+h/2,25*k,h/2*k,0,0,7);c.stroke();}}
const sitY=(at,sole,foot,s)=>0;
const C5=20.2;
function wait(c,t){t<C5?cam(c,1080,640,1.28):cam(c,1122,506,1.84);yard(c,t);const w=sm(t,13.0,14.7),ra=w*(.55*sin(t*47)+.35*sin(t*31));flame(c,t,1);
  const k=K.kettle(c,KX,KY,KS,{a:ra,lid:w*(3+3*Math.abs(sin(t*19)))});K.jet(c,t,k.spout[0],k.spout[1],w,1,-52);K.steam(c,t,k.spout[0]+8,k.spout[1]-14,.12+.88*w,{vx:26,vy:-92,s:1.05});
  log(c);const D={x:1150,y:986,s:DS,dir:1},J={x:918,y:990,s:JS,dir:1},M={x:716,y:988,s:MS,dir:1};
  // Craig, asleep in front of them. one eye opens at the end
  sh(c,D.x+60,D.y,70,240);sh(c,J.x+40,J.y,50,190);sh(c,M.x+40,M.y,50,190);
  const m=A.mateP(t,{shut:1});m.y=205;m.x=-150;m.legs=stand(mate);m.legs.F.x+=26;m.legs.N.x+=70;m.armF={u:26,f:64,h:50};m.armN={v:'shut',u:-4,f:-12};
  A.add(m,t,{chest:T(4,[[17.4,.4,7],[20.3,1.1,5]]),head:T(0,[[13.9,.5,-3],[17.45,.4,-5],[20.35,1.2,3]]),gx:T(1,[[14.0,.16,1],[15.9,.16,.85],[20.4,.9,1]]),gy:T(-.4,[[14.0,.16,-.1],[15.9,.16,-.5],[20.4,.9,-.15]])});m.lv.droop=T(0,[[16.0,.8,.25],[20.3,1,.5]])(t);
  const j=sitJay(t,J,168);j.armN={v:'armN',u:-6,f:-46,h:-40};j.armF=dirs(jay,'F','rest',70,34,66);
  A.add(j,t,{chest:T(3,[[14.2,.6,0],[18.9,.35,-4],[20.4,1.1,2]]),head:T(5,[[14.1,.5,-2],[18.6,.3,-6],[20.45,1.2,2]]),brow:T(.2,[[14.1,.4,.4],[18.6,.2,1.3],[20.5,1,.9]]),worry:T(0,[[18.7,.3,.6]]),smile:T(.3,[[14.2,.4,.55],[18.6,.3,-.4]]),lid:T(.04,[[18.6,.15,-.05]]),gx:T(.5,[[14.0,.16,.95],[15.6,.16,.6],[18.0,.16,-.9],[19.3,.16,-.9],[20.35,.85,1]]),gy:T(.5,[[14.0,.16,-.2],[15.6,.16,.35],[18.0,.16,-.1],[20.35,.85,-.2]])});
  const d=A.desP(t,{empty:1});d.y=338;d.x=-232;d.legs=stand(des,{f:20,n:26});d.legs.F.x+=60;d.legs.N.x+=70;d.hip=3;d.armF=dirs(des,'F','rest',74,38,60);d.armN={u:-14,f:-56,h:-52,late:1};
  // one boot taps while he waits
  const tap=t<17.4?Math.max(0,sin((t-12.6)*6.2))*sm(t,12.6,13)*(1-sm(t,17,17.4)):0;d.legs.F.a=-9*tap;
  d.chest=5+br(t,1,.7);A.add(d,t,{chest:T(0,[[14.3,.5,-4],[18.9,.5,-1],[20.3,1.2,3]]),head:T(-5,[[14.35,.45,2],[15.2,.5,-7],[18.75,.45,-1],[20.4,1.3,4]]),brow:T(.3,[[14.3,.3,1],[15.3,.4,.4],[18.8,.25,.7],[20.4,1,.9]]),smile:T(.8,[[14.4,.3,1],[18.9,.5,0],[20.4,.8,-.5]]),worry:T(0,[[18.9,.5,.7],[20.4,.8,1]]),lid:T(.05,[[15.1,.3,1],[18.72,.18,0]]),gx:T(.4,[[14.3,.16,1],[15.0,.16,.4],[18.72,.05,-.5],[20.35,.95,1]]),gy:T(-.7,[[14.3,.16,-.1],[15.0,.16,-.6],[18.72,.05,-.05],[20.35,.95,.05]])});
  if(t>18.4){j.face.lid=.03;d.face.lid=T(1,[[18.72,.18,.05]])(t);}if(t>19.6)m.face.lid=.05;
  put(c,mate,'mate',m,M);put(c,jay,'jayden',j,J);put(c,des,'des',d,D);wombat(c,t);
  P.leaves(c,t,{x:200,y:60});}
function frame(c,t){c.setTransform(1,0,0,1,0,0);if(t<C1)return wideA(c,t);if(t<C2)return page(c,t);if(t<C3)return askShot(c,t);if(t<C4)return pour(c,t);if(t<BL)return wait(c,t);
  K.card(c,t,END,[[24.55,500,72,'One in four people still can\'t get'],[24.55,600,72,'safe water at home.']]);}
module.exports={END,frame,C:[C1,C2,C3,C4,BL,CARD]};if(require.main===module)S.run(module.exports);
