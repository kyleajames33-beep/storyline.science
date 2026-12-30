// Episode 2, scene 14: Home. The yard, evening. A glass of tank water, a kettle, and one thing Mate noticed
const S=require('./stage'),{Place}=require('./place'),K=require('./gkit');const {cam,put,inv,lerp,stand,dirs,gest,wrist,trk,st,blink,cl,mix,sm,rot,sin,cos,R}=S;
// (29 Dec) everybody here has only drawn arms now. The glass goes from Mate's hand to his on the cut at SW: she holds it out over his open palm, and then it is in his fist (the fist of des-day-hold.png) and tips over the open kettle, close up.
// p.glass={full,frog}: his far fist goes round a glass: it runs through the fist, and its upper part sticks out
const ACT=require('./armacts');
const GAT=[37,32],GZ=.325/.372*1.2;
function desGl(){const B=S.make('des'),arms=B.arms;B.arms=function(k,front){const g=this.p.glass;if(k==='F'&&!front&&g){const H=this.arm.F.hand,G=(x,y)=>H(868+GAT[0]+(x-914)*GZ,812+GAT[1]+(y-899)*GZ),K_=require('./gkit');K_.glass(this.c,(x,y)=>this.T(G(x,y)),this.s*GZ,g.full);const r=K_.GL.r0;this.lip=[this.T(G(914+r,719)),this.T(G(914,719)),this.T(G(914,839))];const u=g.frog;if(u>0&&u<1){const a=this.lip[2],b=this.lip[1];frogAt(this.c,mix(a[0],b[0]+8,u),mix(a[1],b[1]+3,u),.036,60);}}return arms.call(this,k,front);};return B;}
const V=S.talk('L14'),A=require('./acting')(S,V,{light:[1,.955,.895],des:desGl()}),{des,jay,TI}=A,mate=K.mateG(),craig=new S.CAST_.Lump(),frog=new S.Fig('frog'),P=new Place('yard2');mate.tint=craig.tint=frog.tint=TI;
const END=32.5,C1=6.72,C2=8.17,C3=10.10,C4=12.80,BL=22.49,CARD=24.49;const DS=.372,JS=.322,MS=.325;const T=trk;
const KX=1513,KY=572,KS=.372,br=A.br;
// ---------------------------------------------------------------- the yard
function yard(c,t){P.sky(c,t+20);for(const l of['land','stand','tank','table'])P.layer(c,l,t);
  // one drip at a time from the tap
  const u=(t%1.45)/1.45,x=664,y0=664;c.fillStyle='#d9eef3';c.strokeStyle='#5f93a6';c.lineWidth=1.4;if(u<.72){const r=2+2.4*u/.72;c.beginPath();c.ellipse(x,y0+r,r*.8,r,0,0,7);c.fill();c.stroke();}else{const q=(u-.72)/.28;c.beginPath();c.ellipse(x,mix(y0+5,742,q*q),2.6,4.6,0,0,7);c.fill();c.stroke();}}
const sh=(c,x,y,w,l)=>K.shadowL(c,x,y,w,l,'rgba(92,28,14,.42)');
function flame(c,t,k){if(k<=0)return;for(let i=0;i<9;i++){const x=KX-44+i*11,h=(11+4*sin(t*23+i*2.1)+2*sin(t*37+i))*k;for(const [f,q]of[['#3f7fd6',1],['#9fd2f5',.5]]){c.fillStyle=f;c.beginPath();c.moveTo(x-5*q,KY+4);c.quadraticCurveTo(x-6*q,KY-h*.4*q,x+1.5*sin(t*19+i),KY+2-h*q);c.quadraticCurveTo(x+6*q,KY-h*.4*q,x+5*q,KY+4);c.fill();}}}
// ---------------------------------------------------------------- Jayden
// (30 Dec, Kyle on the sitting legs: "Legs") nobody has a drawing of Jayden, Des or Mate sitting without a chair, so nobody is bent into one: they stand
const JAT={x:728,y:950,s:JS,dir:1};
function jayStand(t){const p=A.jayP(t),b=br(t,.4,.7);p.legs=stand(jay,{f:8,n:-6});p.x=0;p.y=0;p.hip=0;p.armN={u:-2+.4*b,f:-6+b,h:-5+b};p.armF={v:'hang',u:2+.3*b,f:-3+b,h:-2+b};return p;}
// ---------------------------------------------------------------- Mate and the glass
const MAT={x:948,y:986,s:MS,dir:1};
const ga=(a,b)=>a.map((v,i)=>v+b[i]);
// [shoulder, forearm, hand] away from the drawing: held up to the light, down by her book, asking, held out to him
const G_UP=[-36,-46,-10],G_LOW=[3,8,2],G_ASK=[-8,-20,-4],G_OUT=[-26,-12,-3];
const MGA=ACT.arm(mate,'F',[[-1,'glass'],[-.35,'glass',1.1,G_UP],[6.02,'glass',.5,G_LOW],[8.26,'glass',.48,G_ASK],[9.44,'glass',.5,G_OUT]]);
function mateGl(t){const p=A.mateP(t,{}),a=MGA(t),q=1-sm(t,9.4,9.7);p.armF={v:'glass',u:a.u+.5*sin(t*1.3)*q,f:a.f+1.1*sin(t*1.3)*q,h:a.h+1.6*sin(t*1.5)*q};p.glass={full:.78,extra:null};return p;}
{const arms=mate.arms;mate.arms=function(k,front){arms.call(this,k,front);if(k==='N'&&!front&&(this.p.armN||{}).v==='book'){const W=this.arm.N.fn,a=[790,1006],b=[890,986],n=[1.3,6.6],Q=(u,o)=>[mix(a[0],b[0],u)+n[0]*o,mix(a[1],b[1],u)+n[1]*o];this.poly([Q(-.16,0),Q(0,-1.05),Q(1.02,-1.05),Q(1.02,1.05),Q(0,1.05)],W,'#1a1512');this.poly([Q(0,-.55),Q(.98,-.55),Q(.98,.55),Q(0,.55)],W,'#f0a63a');}return this;};}
// ---------------------------------------------------------------- shot 1: she holds it to the light
const ce=T(0,[[17.9,.5,.6,.95]]),CRG={x:388,y:1046,s:.35};
function wombat(c,t){sh(c,CRG.x+20,CRG.y-8,230,420);craig.draw(c,{breath:.5+.5*sin(t*1.35-1),head:-.7*sin(t*1.35-1.4)-1.2*ce(t),eye:ce(t),gaze:[T(.2,[[18.6,.2,.9],[20.4,.6,1]])(t),-.7]},S.spot('craig',CRG),CRG.s);}
const D1={x:1262,y:990,s:DS,dir:-1};
// his arms: he shows how it falls out of the sky; later his open palm comes under the glass
const desArms=(d,t)=>{const a=DHA(t),b=br(t,1,.8);d.armF={...a,f:a.f+b,h:a.h+b};d.armN={u:-1+.3*b,f:-2+b,h:-1+b};return d;};
function wideA(c,t){cam(c,995,628,1.32);yard(c,t);log(c);K.lid;K.kettle(c,KX,KY,KS);
  sh(c,JAT.x-20,JAT.y,46,150);const j=jayStand(t);A.add(j,t,{head:T(-2,[[1.7,.5,-5],[3.9,.45,2],[5.1,.4,-6],[6.3,.5,0]]),brow:T(.2,[[5.2,.3,.6],[6.3,.4,.2]]),smile:T(.3,[[4.6,.4,.6]]),gx:T(.9,[[5.35,.16,.7],[6.2,.16,.95]]),gy:T(-.55,[[3.7,.16,-.3],[5.35,.16,-1],[6.2,.16,-.4]])});put(c,jay,'jayden',j,JAT);
  const m=mateGl(t);A.add(m,t,{head:T(1,[[.4,.9,-7],[3.8,.5,-1],[5.3,.45,-9],[6.0,.45,6]]),chest:T(0,[[.3,.8,-3],[5.2,.5,-3],[6.0,.5,3]]),gx:T(.7,[[.35,.2,.85],[3.65,.16,1],[5.4,.16,.7],[6.02,.16,.85]]),gy:T(.2,[[.35,.25,-.35],[3.65,.16,-.5],[5.4,.16,-1],[6.02,.16,.8]])});m.lv.bloom=T(.2,[[.6,.8,.75],[4.0,.7,.4],[5.3,.5,1]])(t);
  const d=desArms(A.desP(t,{empty:1}),t);A.add(d,t,{chest:T(0,[[3.95,.4,4],[5.0,.45,-5],[6.6,.5,1]]),head:T(0,[[3.9,.35,4],[5.0,.45,-11],[6.5,.45,1]]),hip:T(0,[[5.0,.5,-1]]),brow:T(.2,[[3.95,.25,1.1],[4.9,.3,.6],[6.6,.4,.3]]),smile:T(.5,[[5,.4,.9]]),gx:T(.9,[[5.02,.16,.55],[6.3,.16,.9]]),gy:T(-.1,[[3.8,.16,.1],[5.02,.16,-1],[6.3,.16,.1]])});
  sh(c,MAT.x,MAT.y-2,50,250);sh(c,D1.x+6,D1.y-3,72,300);put(c,mate,'mate',m,MAT);put(c,des,'des',d,D1);wombat(c,t);P.leaves(c,t,{x:200,y:60});}
// ---------------------------------------------------------------- the page
function glassTop(c,x,y,t,on){const O=(r,f,w,st,dx=0,dy=0)=>{c.beginPath();c.arc(x+dx,y+dy,r,0,7);if(f){c.fillStyle=f;c.fill();}if(w){c.strokeStyle=st;c.lineWidth=w;c.stroke();}};O(172,'rgba(120,90,60,.26)',0,0,26,30);O(172,'#dcebee',0);O(150,'#9fd3e2',5,'#4d8296');O(150,'rgba(214,240,246,.0)',0);
  c.save();c.beginPath();c.arc(x,y,147,0,7);c.clip();O(150,'rgba(60,120,142,.30)',0,0,-26,-30);O(136,'#a9dae7',0,0,10,12);for(let i=0;i<3;i++){const u=(t*1.1+i/3)%1;O(20+118*u,0,3.4*(1-u)+.8,'rgba(238,250,252,'+(on?.85:.4)*sin(u*Math.PI)+')',3*sin(t*21)*(on?1:0),0);}O(104,0,3,'rgba(77,130,150,.45)');c.restore();
  O(172,0,9,'#2b4653');c.lineCap='round';c.strokeStyle='rgba(255,255,255,.92)';c.lineWidth=11;c.beginPath();c.arc(x,y,160,Math.PI*1.08,Math.PI*1.36);c.stroke();c.beginPath();c.arc(x,y,160,Math.PI*1.42,Math.PI*1.47);c.stroke();}
function page(c,t){const u=t-C1;c.setTransform(1,0,0,1,0,0);c.fillStyle='#7a4e34';c.fillRect(0,0,1920,1080);c.save();c.translate(960,540);c.rotate(-.035);c.translate(-960,-540);c.fillStyle='#f8f2e2';c.fillRect(170,-80,1600,1260);c.strokeStyle='#1a1512';c.lineWidth=7;c.strokeRect(170,-80,1600,1260);c.strokeStyle='#cbd9dc';c.lineWidth=3;for(let y=170;y<1100;y+=106){c.beginPath();c.moveTo(174,y);c.lineTo(1766,y);c.stroke();}c.strokeStyle='#e3a79a';c.beginPath();c.moveTo(330,-70);c.lineTo(330,1170);c.stroke();
  c.fillStyle='#2b2622';c.font='700 88px S12';c.fillText('WATER',372,374);const s='It falls out of the sky.';c.font='400 78px S12';const w=c.measureText(s).width,k=sm(u,.16,1.06);c.save();c.beginPath();c.rect(360,400,14+w*k,140);c.clip();c.fillText(s,372,480);c.restore();glassTop(c,1530,176,t,k>0&&k<1);c.restore();
  const tip=rot([372+w*k+6,462],[960,540],-2),j=k>0&&k<1?1:0,dy=j*(9*sin(u*46)),dx=j*4*sin(u*31),aw=sm(u,1.09,1.40);const X=tip[0]+dx+aw*aw*860,Y=tip[1]+dy+aw*aw*640-20*sin(Math.PI*aw),z=2.1,F=mateOld;F.set(c,q=>[X-(q[0]-892)*z,Y+(q[1]-972)*z],z);const a=2+dx*.3,Wp=(x,y)=>rot([x,y],[850,962],a),q0=[832,910],dn=[-.867,.498],nn=[.498,.867],P2=(d,o)=>[q0[0]+dn[0]*d+nn[0]*o,q0[1]+dn[1]*d+nn[1]*o];c.fillStyle='rgba(120,90,60,.22)';c.beginPath();c.ellipse(X+130,Y+20,170,22,-.12,0,7);c.fill();
  F.poly([P2(0,-17),P2(900,-26),P2(900,26),P2(0,17)],Wp,'#f0954f');F.poly([P2(0,6),P2(900,9),P2(900,26),P2(0,17)],Wp,'#bd6130');F.line([P2(0,-17),P2(900,-26)],Wp,8);F.line([P2(0,17),P2(900,26)],Wp,8);F.within([[790,600],[1100,600],[1100,1100],[838,1100],[818,960],[790,905]],Wp,()=>F.part('armF',Wp));}
const mateOld=S.make('mate');mateOld.tint=TI;
// ---------------------------------------------------------------- shot 2: is it clean?
const ASKM={head:T(6,[[8.34,.4,-3],[9.3,.5,3]]),chest:T(3,[[8.25,.45,5]]),gx:T(.85,[[8.40,.16,1],[9.5,.16,.85],[9.86,.16,.9]]),gy:T(.8,[[8.40,.16,-.7],[9.52,.16,-.25],[9.82,.16,.5],[10.24,.16,-.3]])};
// where his drawn palm has to be for the glass to stand on it
const PALM_=(()=>{const m=mateGl(10.3);A.add(m,10.3,ASKM);mate.pose(m);const g=S.spot('mate',MAT)(mate.arm.F.hand(914,896)),d=A.desP(10.3,{empty:1}),V=des.cfg.arms.palm,o=[978-V.W[0],792-V.W[1]];d.chest=8;d.head=0;const w=S.inv('des',D1,...g);let h=8;for(let i=0;i<5;i++){const e=S.rot(o,[0,0],h);d.armF={v:'palm',w:[w[0]-e[0],w[1]-e[1]],h,bend:1};des.pose(d);h=des.arm.F.f-4;}return[des.arm.F.u,des.arm.F.f,h];})();
if(process.env.DBG)console.log('palm',PALM_);
const DHA=ACT.arm(des,'F',[[0,'hang'],[4.98,'up',.5,[-8,-6,0]],[5.9,'up',.5,[2,10,8]],[7.4,'hang',.5],[9.62,'palm',.55,PALM_]]);
function askShot(c,t){cam(c,1032,590,1.72);yard(c,t);log(c);K.kettle(c,KX,KY,KS);
  const j=jayStand(t);A.add(j,t,{head:T(0,[[9.35,.4,-5],[10.0,.4,2]]),brow:T(.2,[[9.4,.25,1.2]]),smile:T(.3,[[9.4,.4,-.1]]),gx:T(.95,[[8.1,.16,.95]]),gy:T(-.4,[[9.3,.16,-.5]])});sh(c,JAT.x-20,JAT.y,46,150);put(c,jay,'jayden',j,JAT);
  const m=mateGl(t);A.add(m,t,ASKM);
  // he goes to say yes. then he remembers London
  const d=desArms(A.desP(t,{empty:1}),t),op=T(0,[[8.98,.22,1],[9.55,.55,0]])(t);d.face.open=op*17;d.face.jaw=op*11;d.face.wide=.5*op;
  A.add(d,t,{chest:T(1,[[8.95,.4,5],[9.46,.42,7]]),head:T(0,[[8.95,.35,-6],[9.46,.46,8]]),brow:T(.3,[[8.95,.25,1.0],[9.45,.5,.2]]),worry:T(0,[[9.4,.5,.9]]),smile:T(.6,[[8.95,.3,1],[9.45,.5,-.1]]),gx:T(.9,[[9.35,.16,.75]]),gy:T(0,[[9.35,.16,.55]]),lid:T(.03,[[9.5,.4,.12]])});
  sh(c,MAT.x,MAT.y-2,50,250);sh(c,D1.x+6,D1.y-3,72,300);put(c,des,'des',d,D1);put(c,mate,'mate',m,MAT);P.leaves(c,t,{x:200,y:60});}

// ---------------------------------------------------------------- shot 3: into the kettle, and the gas on
const LIT=11.80;
function frogAt(c,x,y,s,a){frog.set(c,q=>{const r=rot(q,[500,440],a);return[x+(r[0]-500)*s,y+(r[1]-440)*s];},s);frog.part('frog',(x,y)=>[x,y]);}
const D3={x:1322,y:984,s:DS,dir:1},GT=[1413,634],SW=10.35,ON=11.50;      // ON: from the pour, close, to him putting the lid on
const LK=[KX-1,KY-88],FALL=11.60;
const lidDraw=(c,q)=>{c.save();c.translate(q.x,q.y);c.rotate(q.a*R);c.translate(-LK[0],-LK[1]);K.lid(c,KX,KY,KS);c.restore();};
const tableGlass=(c,q=GT)=>{c.fillStyle='rgba(70,26,12,.34)';c.beginPath();c.ellipse(q[0]-9,q[1]+1,20,4.5,0,0,7);c.fill();K.glass(c,(x,y)=>[q[0]+(x-914)*MS,q[1]+(y-899)*MS],MS,0);};
// close on the kettle, its lid lies beside it. His fist brings the glass, tips it, and out comes more than water. (He is a little further up than in the wide view, so his drawn arm needn't bend to get over the kettle; nobody sees his feet here)
const GP=ACT.arm(des,'F',[[0,'hold',0,[-2,2,6]],[10.36,'hold',.36,[-17,-6,6]],[10.74,'hold',.46,[-22,25,62]],[11.40,'hold',.4,[-16,0,14]]]);
const lipAt=(d,at)=>{des.pose(d);const q=des.arm.F.hand(868+GAT[0]+K.GL.r0*GZ,812+GAT[1]-180*GZ);return S.spot('des',at)(q);};
let PAT=null;const pourAt=()=>{if(PAT)return PAT;const a={x:1270,y:879,s:DS,dir:1},d=A.desP(11.2,{empty:1});d.chest=3;d.hip=0;d.armF={v:'hold',u:-22,f:25,h:62};const l=lipAt(d,a),m=[KX-2,KY-(1366-1150)*KS];return PAT={...a,x:a.x+m[0]-14-l[0],y:a.y+m[1]-24-l[1]};};
function pour(c,t){cam(c,1500,503,3.3);yard(c,t);const k=K.kettle(c,KX,KY,KS,{open:true,level:t>11.05});lidDraw(c,{x:1402,y:612,a:0});
  const at=pourAt(),d=A.desP(t,{empty:1}),fg=(t-11.02)/.16,full=.78*(1-sm(t,10.95,11.38));d.chest=3;d.hip=0;d.armF=GP(t);d.armN={u:0,f:-2};d.glass={full,frog:fg};put(c,des,'des',d,at);
  const lip=des.lip,flow=sm(t,10.94,11.0)*(1-sm(t,11.33,11.41));
  if(flow>0){const m=k.mouth,x0=lip[0][0],y0=lip[0][1],w=6.5*flow,q=(u,s_)=>{const x=mix(x0,m[0]-3,1-(1-u)*(1-u))+s_*(w*(1-.35*u)+1.2*sin(t*40+u*9)),y=mix(y0,m[1]+2,u*u*.6+u*.4);return[x,y];};c.beginPath();for(let i=0;i<=8;i++)c.lineTo(...q(i/8,-1));for(let i=8;i>=0;i--)c.lineTo(...q(i/8,1));c.closePath();c.fillStyle='#bfe3ec';c.fill();c.lineWidth=1.8;c.strokeStyle='#4d8296';c.stroke();}
  if(fg>=1&&fg<1.8){const v=(fg-1)/.8,lp=lip[0];c.save();c.beginPath();c.rect(k.mouth[0]-200,0,400,k.mouth[1]+3);c.clip();frogAt(c,mix(lp[0]+4,k.mouth[0],v),mix(lp[1],k.mouth[1]+14,v*v),.036,80);c.restore();}}
// the lid goes on with a clink, and the same hand turns on the gas
const KNOB=[1500,601],GRIP=[912,856],TIP=[748,1238];
// how far a drawn arm turns to bring a point of its hand (pin) to a place of the picture
const toPlace=(d,at,v,pin,q,rel)=>{const V=des.cfg.arms[v],f0=[pin[0]-V.W[0],pin[1]-V.W[1]],w=S.inv('des',at,...q);let h=rel;for(let i=0;i<6;i++){const e=rot(f0,[0,0],h);d.armF={v,w:[w[0]-e[0],w[1]-e[1]],h,bend:1};des.pose(d);h=des.arm.F.f+rel;}const a=des.arm.F;if(process.env.DBG)console.log(v,a.u.toFixed(0),a.f.toFixed(0),h.toFixed(0),'off',Math.hypot(d.armF.w[0]-a.W[0],d.armF.w[1]-a.W[1]).toFixed(0));return[a.u,a.f,h];};
const lidUp=t=>t<FALL?14*(1-sm(t,ON,FALL))**.6:2.4*Math.abs(sin((t-FALL)*34))*Math.exp(-(t-FALL)*16);
function lidOn(c,t){cam(c,1318,563,1.92);yard(c,t);log(c);flame(c,t,sm(t,LIT,LIT+.12)*(1+.9*(1-sm(t,LIT+.05,LIT+.35))));K.kettle(c,KX,KY,KS,{open:true,level:true});lidDraw(c,{x:LK[0],y:LK[1]-lidUp(t),a:0});tableGlass(c);
  const m=A.mateP(t);{const a=ACT.arm(mate,'F',[[0,'glass',0,[4,18,20]],[11.9,'glass',.8,[14,36,34]]])(t);m.armF={v:'glass',...a};m.glass={};}A.add(m,t,{gx:()=>.95,gy:T(-.25,[[12.2,.16,0]]),head:T(-5,[[11.7,.5,-1]]),chest:()=>4});m.face.big=T(.72,[[12.0,.6,1]])(t);m.lv.droop=T(-.25,[[12,.6,.1]])(t);
  sh(c,MAT.x,MAT.y-2,50,250);put(c,mate,'mate',m,MAT);
  // (he stands a little further up here than in the wide view, his feet are out of the picture)
  const at={...D3,x:1364,y:D3.y-98},kn=T(0,[[11.62,.20,1,.95],[11.98,.36,0]])(t),d=A.desP(t,{empty:1});d.chest=T(5,[[11.62,.2,7],[12.0,.45,2]])(t);d.hip=T(1,[[12.0,.45,0]])(t);d.legs=stand(des,{f:26,n:-26});d.y=0;d.x=0;d.armN={u:br(t,1,.3),f:-3+br(t,1,.8),h:-2+br(t,1,.8)};
  A.add(d,t,{head:T(5,[[12.35,.35,-3]]),brow:T(.4,[[11.85,.25,.9]]),worry:()=>0,smile:T(.5,[[11.9,.3,.9]]),gx:T(.85,[[11.62,.12,1],[11.98,.14,.8],[12.4,.16,.9]]),gy:T(.45,[[11.62,.12,.9],[12.4,.16,.1]])});
  // his fist has the knob of the lid, and sets it on. Then his hand comes down to the gas and turns it on
  const tw=st(t,LIT-.08,.16),up=[LK[0],LK[1]-9-lidUp(Math.min(t,FALL))];
  if(t<FALL+.02){const a=toPlace(d,at,'hold',GRIP,up,4);d.armF={v:'hold',u:a[0],f:a[1],h:a[2]};}
  else{const q={...d},a=toPlace(q,at,'hold',GRIP,[LK[0],LK[1]-9],4),b=toPlace(q,at,'hang',TIP,KNOB,-6);d.armF=ACT.arm(des,'F',[[0,'hold',0,a],[FALL+.02,'hang',.26,b],[12.0,'hang',.55]])(t);d.armF.h-=12*tw*(1-sm(t,12.0,12.2));}
  sh(c,at.x,D3.y-2,72,300);put(c,des,'des',d,at);P.leaves(c,t,{x:200,y:60});}
// ---------------------------------------------------------------- shot 4: they wait
const C5=20.2;
// (30 Dec) the three of them sit on a log and wait, each one as he or she is drawn sitting (people/crewsit.js)
const LOGY=742;
function log(c){const x0=590,x1=1262,h=214,y=LOGY;c.fillStyle='rgba(92,28,14,.42)';c.beginPath();c.ellipse((x0+x1)/2-50,y+h+4,(x1-x0)/2+40,17,0,0,7);c.fill();const I='#1a1512',body=()=>{c.beginPath();c.moveTo(x0+18,y);c.bezierCurveTo(x0+190,y-7,x1-240,y+6,x1-10,y+1);c.bezierCurveTo(x1+34,y+4,x1+34,y+h-6,x1-8,y+h);c.bezierCurveTo(x1-260,y+h-5,x0+230,y+h+5,x0+16,y+h);c.closePath();};
  body();c.fillStyle=TI('#8a6248');c.fill();c.save();body();c.clip();c.fillStyle=TI('#6c4935');c.fillRect(x0-20,y+h*.52,x1-x0+80,h*.5);c.fillStyle=TI('#a57a5a');c.fillRect(x0-20,y-10,x1-x0+80,26);c.strokeStyle=TI('#4a3024');c.lineWidth=4;c.lineCap='round';for(const [a,b,l]of[[90,40,120],[240,62,150],[470,36,110],[560,84,90],[150,112,130],[360,132,160],[330,26,60],[120,164,170],[430,176,130],[70,84,80]]){c.beginPath();c.moveTo(x0+a,y+b);c.quadraticCurveTo(x0+a+l*.5,y+b+7,x0+a+l,y+b-2);c.stroke();}c.lineWidth=3;for(const [b,w,q]of[[52,5,0],[98,7,2],[150,6,4],[190,4,1]]){c.beginPath();for(let x=x0+50;x<=x1+20;x+=14){const Y=y+b+w*Math.sin(x*.013+q)+3*Math.sin(x*.041+q*2);if(Math.sin(x*.021+q*3)<-.35){c.moveTo(x,Y);continue;}x===x0+50?c.moveTo(x,Y):c.lineTo(x,Y);}c.stroke();}c.lineWidth=4;for(const [a,b,k]of[[210,120,1],[520,66,.8]]){c.fillStyle=TI('#5a3c2b');c.beginPath();c.ellipse(x0+a,y+b,26*k,13*k,-.1,0,7);c.fill();c.stroke();c.beginPath();c.ellipse(x0+a,y+b,42*k,22*k,-.1,2.6,6.6);c.stroke();}c.restore();body();c.lineWidth=5.5;c.strokeStyle=I;c.stroke();
  c.beginPath();c.ellipse(x0+18,y+h/2,42,h/2,0,0,7);c.fillStyle=TI('#d9b48a');c.fill();c.lineWidth=5.5;c.strokeStyle=I;c.stroke();c.lineWidth=2.6;c.strokeStyle=TI('#9a6f4c');for(const k of[.68,.38]){c.beginPath();c.ellipse(x0+18,y+h/2,42*k,h/2*k,0,0,7);c.stroke();}}
const SIT=require('./people/crewsit'),dS=SIT(S.make,'des'),jS=SIT(S.make,'jayden'),mS=SIT(S.make,'mate');dS.tint=jS.tint=mS.tint=TI;

function wait(c,t){t<C5?cam(c,1080,640,1.28):cam(c,1140,512,1.80);yard(c,t);const w=sm(t,13.0,14.7),ra=w*(.55*sin(t*47)+.35*sin(t*31));flame(c,t,1);
  tableGlass(c);const k=K.kettle(c,KX,KY,KS,{a:ra,lid:w*(3+3*Math.abs(sin(t*19)))});K.jet(c,t,k.spout[0],k.spout[1],w,1,-52);K.steam(c,t,k.spout[0]+8,k.spout[1]-14,.12+.88*w,{vx:26,vy:-92,s:1.05});
  log(c);const D={x:1118,y:1012,s:DS,dir:1},J={x:890,y:966,s:JS,dir:1},M={x:694,y:962,s:MS,dir:1};      // side by side, nobody in front of anybody
  // Craig, asleep in front of them. one eye opens at the end
  sh(c,D.x+110,D.y+4,92,240);sh(c,J.x+70,J.y,70,190);sh(c,M.x+60,M.y,62,190);
  const m=A.mateP(t,{shut:1});m.legs=stand(mate);
  A.add(m,t,{chest:T(4,[[17.4,.4,7],[20.3,1.1,5]]),head:T(0,[[13.9,.5,-3],[17.45,.4,-5],[20.35,1.2,3]]),gx:T(1,[[14.0,.16,1],[15.9,.16,.85],[20.4,.9,1]]),gy:T(-.4,[[14.0,.16,-.1],[15.9,.16,-.5],[20.4,.9,-.15]])});m.lv.droop=T(0,[[16.0,.8,.25],[20.3,1,.5]])(t);
  const j=jayStand(t);
  A.add(j,t,{chest:T(3,[[14.2,.6,0],[18.9,.35,-4],[20.4,1.1,2]]),head:T(5,[[14.1,.5,-2],[18.6,.3,-6],[20.45,1.2,2]]),brow:T(.2,[[14.1,.4,.4],[18.6,.2,1.3],[20.5,1,.9]]),worry:T(0,[[18.7,.3,.6]]),smile:T(.3,[[14.2,.4,.55],[18.6,.3,-.4]]),lid:T(.04,[[18.6,.15,-.05]]),gx:T(.5,[[14.0,.16,.95],[15.6,.16,.6],[18.0,.16,-.9],[19.3,.16,-.9],[20.35,.85,1]]),gy:T(.5,[[14.0,.16,-.2],[15.6,.16,.35],[18.0,.16,-.1],[20.35,.85,-.2]])});
  const d=A.desP(t,{empty:1});d.legs=stand(des);
  d.chest=1+br(t,1,.7);A.add(d,t,{chest:T(0,[[14.3,.5,-4],[18.9,.5,-1],[20.3,1.2,3]]),head:T(-5,[[14.35,.45,2],[15.2,.5,-7],[18.75,.45,-1],[20.4,1.3,4]]),brow:T(.3,[[14.3,.3,1],[15.3,.4,.4],[18.8,.25,.7],[20.4,1,.9]]),smile:T(.8,[[14.4,.3,1],[18.9,.5,0],[20.4,.8,-.5]]),worry:T(0,[[18.9,.5,.7],[20.4,.8,1]]),lid:T(.05,[[15.1,.3,1],[18.72,.18,0]]),gx:T(.4,[[14.3,.16,1],[15.0,.16,.4],[18.72,.05,-.5],[20.35,.95,1]]),gy:T(-.7,[[14.3,.16,-.1],[15.0,.16,-.6],[18.72,.05,-.05],[20.35,.95,.05]])});
  if(t>18.4){j.face.lid=.03;d.face.lid=T(1,[[18.72,.18,.05]])(t);}if(t>19.6)m.face.lid=.05;
  put(c,mS,'mate',m,M);put(c,jS,'jayden',j,J);put(c,dS,'des',d,D);wombat(c,t);
  P.leaves(c,t,{x:200,y:60});}
function frame(c,t){c.setTransform(1,0,0,1,0,0);if(t<C1)return wideA(c,t);if(t<C2)return page(c,t);if(t<SW)return askShot(c,t);if(t<ON)return pour(c,t);if(t<C4)return lidOn(c,t);if(t<BL)return wait(c,t);
  K.card(c,t,END,[[24.55,500,72,'One in four people still can\'t get'],[24.55,600,72,'safe water at home.']]);}
module.exports={END,frame,C:[C1,C2,SW,ON,C4,BL,CARD]};if(require.main===module)S.run(module.exports);
