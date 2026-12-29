// Episode 2, scene 14: Home. The yard, evening. A glass of tank water, a kettle, and one thing Mate noticed
const S=require('./stage'),{Place}=require('./place'),K=require('./gkit');const {cam,put,inv,lerp,stand,dirs,gest,wrist,trk,st,blink,cl,mix,sm,rot,sin,cos,R}=S;
// Des with a hand that closes on the glass (the one glass goes from Mate's hand to his, over the kettle and down on the table). p.glass={full,at:[x,y] where its foot is from his wrist, flip, frog}; p.glassN: the same glass is held by his near hand too
function desGl(){const d=S.make('desl'),B=new S.Biped({...d.cfg,arms:{...d.cfg.arms,gs:{E:[722,918],W:[868,812],ew:30,parts:[['armHs']]},half:{E:[722,918],W:[868,812],parts:[['armFr']]},nf:{E:[312,905],W:[306,1122],hand:92,parts:[['armNf']]},np:{E:[312,905],W:[304,1120],hand:85,parts:[['armNp']]},gsN:{E:[334,882],W:[188,776],ew:30,parts:[['armHsM']]},kf:{E:[716,880],W:[838,972],hand:30,ew:34,sew:[-30,60],parts:[['armKet']]}}});const Z=.325/.372;{const m=q=>[1056-q[0],q[1]-36],P_=B.D.parts.armHs;B.D.parts.armHsM={sil:P_.sil.map(r=>r.map(m)),cols:P_.cols.map(([k,r])=>[k,r.map(q=>q.map(m))])};}
  B.arms=function(k,front){if(k==='N'&&!front&&this.p.hold)this.p.hold();if(k==='F'&&!front&&this.p.holdF)this.p.holdF();const to=!front&&(this.p['arm'+k]||{}).to;if(to){const A=this.arm[k],d=[to[0]-A.W[0],to[1]-A.W[1]];if(Math.hypot(...d)>1){const fn=A.fn,hd=A.hand,v=A.v,o=this.J['S'+k],L2=(v.W[0]-o[0])**2+(v.W[1]-o[1])**2;this.p={...this.p,['arm'+k]:{...this.p['arm'+k],to:null},hold:k==='N'?null:this.p.hold,holdF:k==='F'?null:this.p.holdF};A.fn=(x,y)=>{const q=fn(x,y),u=cl(((x-o[0])*(v.W[0]-o[0])+(y-o[1])*(v.W[1]-o[1]))/L2);return[q[0]+d[0]*u,q[1]+d[1]*u];};A.hand=(x,y)=>{const q=hd(x,y);return[q[0]+d[0],q[1]+d[1]];};this.arms(k,front);A.fn=fn;A.hand=hd;return;}}const g=this.p.glass;if(k==='F'&&!front&&this.skipF)return;if(k==='F'&&!front&&g&&!g.off){const H=this.arm.F.hand,f=g.flip?-1:1,G=(x,y)=>H(868+g.at[0]+(x-914)*Z*f,812+g.at[1]+(y-899)*Z),K_=require('./gkit');K_.glass(this.c,(x,y)=>this.T(G(x,y)),this.s*Z,g.full);const r=K_.GL.r0;this.lip=[this.T(G(914+r,719)),this.T(G(914,719)),this.T(G(914,839))];const u=g.frog;if(u>0&&u<1){const a=this.lip[2],b=this.lip[1];frogAt(this.c,mix(a[0],b[0]+8,u),mix(a[1],b[1]+3,u),.036,60);}}return S.Biped.prototype.arms.call(this,k,front);};
  // he turns round. p.turn={h,b}: 1 = as drawn, 0 = square on to us, h -1 = his head has gone round to the other side. It is the same drawing all the time: his face, collar, buttons and buckle slide round to the front, the outline stays, and from there they go on to the other side. At b 0 the scene goes on with him drawn facing the other way
  const slide=(cx,r,deg)=>x=>{const u=(x-cx)/r;return u<=-1||u>=1?x:x+r*(sin(Math.max(-Math.PI/2,Math.asin(u)-deg*R))-u)*sm(-u,-1,-.35);};
  B.pose=function(p){S.Biped.prototype.pose.call(this,p);this.hatW=this.slB=null;const w=p.turn;if(!w)return this;const J=this.J,h0=this.head,bd=this.body,[y0,y1]=J.neckY,nk=this.nk,n0=J.neck[0];const ln=-30*(1-w.h);this.neck=(x,y)=>{const k=sm(y,y0,y1),a=bd(x,y),b=h0(x+ln,y);return[mix(a[0],b[0],k),mix(a[1],b[1],k)];};
    const a=1-Math.abs(w.h),f=slide(594,160,33*a),go=X=>w.h>=0?h0(...X):rot([2*n0-X[0],X[1]],J.neck,-(p.head||0),nk);this.head=(x,y)=>go([f(x)-36*a,y]);this.hatW=(x,y)=>go([x-30*a,y]);if(w.b<1)this.slB=slide(528,160,26*(1-Math.max(0,w.b)));return this;};
  // a wrist or sleeve that folds a long way is filled in, never a hole
  B.part=function(n,W){if(n==='sleeveF'&&this.skipF)return;if(this.hatW&&(n==='hat'||n==='hatU'))W=this.hatW;if(this.slB&&n==='neck'){const f=this.slB,b=this.body;this.poly([[540,604],[636,604],[592,674],[572,674]],(x,y)=>b(f(x),y),'#f3a56e');}if(this.slB&&/^short|^shirt$/.test(n)){const w0=W,f=this.slB;W=(x,y)=>w0(f(x),y);}if(n==='sleeveN'){S.Fig.prototype.part.call(this,n,W);if(this.p.tuckN)this.poly([[366,664],[436,664],[436,724],[366,724]],this.arm.N.up,'#75818b');return;}if(!/^arm(Hs|HsM|Nf)$/.test(n))return S.Fig.prototype.part.call(this,n,W);const d=this.D.parts[n],c=this.c;c.fillStyle=this.tint(S.INK);this.trace(d.sil,W);c.fill('nonzero');for(const [k,q]of d.cols){c.fillStyle=this.tint(k);this.trace(q,W);c.fill('nonzero');}};return B;}
const V=S.talk('L14'),A=require('./acting')(S,V,{light:[1,.955,.895],des:desGl()}),{des,jay,TI}=A,mate=K.mateG(),craig=new S.CAST_.Lump(),frog=new S.Fig('frog'),P=new Place('yard2');mate.tint=craig.tint=frog.tint=TI;K.rest(des);K.rest(jay);
const END=32.5,C1=6.72,C2=8.17,C3=10.10,C4=12.80,BL=22.49,CARD=24.49;const DS=.372,JS=.322,MS=.325;const T=trk;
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
const GRIP=9.92,LETS=10.02,LIFT=[8.26,8.66];       // his fingers are shut on it; hers open
const BOOK=[6.06,6.58];
function mateGl(t){const p=A.mateP(t,{}),up=T(.0,[[-.35,1.2,1,.95],[6.15,.5,.55],[C2-.3,.45,.62],[9.05,.5,.72]])(t),of=sm(t,9.50,9.86),aw=sm(t,LETS,LETS+.36),q=[mix(mix(mix(846,902,up),944,of),850,aw),mix(mix(mix(930,596,up),770,of),930,aw)];
  p.armF={v:'glass',w:[q[0]+3*sin(t*1.3)*(1-of),q[1]+3*sin(t*1.9)*(1-of)],h:(2.4*sin(t*1.5)-3)*(1-of)-2*of+14*aw};p.glass=t<LETS?{full:.78,extra:null}:{};p.open=t<9?.9*(1-sm(t,C2,C2+.12))*(t>C1?1:0):sm(t,LETS-.04,LETS+.12);
  if(t>BOOK[0]&&t<LIFT[1]){const u=t<C1?sm(t,...BOOK):1-sm(t,...LIFT),s0=[583,795],a0=Math.atan2(q[1]-s0[1],q[0]-s0[0])/R,d0=Math.hypot(q[0]-s0[0],q[1]-s0[1]),v=cl(u/.5),z=cl((u-.5)/.5),d=u<.5?mix(d0,394,sm(v,0,.6)):mix(394,275,z),a=u<.5?mix(a0,-3,v):mix(-3,19.3,z);mate.pose({...p,armF:{}});const S0=mate.arm.F.S;p.armF={v:'glass',w:[S0[0]+d*cos(a*R),S0[1]+d*sin(a*R)],h:mix(p.armF.h,0,u),bend:u<.5?1:-1,onBook:u>.5};}
  return p;}
// her fingers and thumb swing open (the same drawing, turned at the knuckles)
// a glass that stands on the book is drawn after the book
{const arms=mate.arms;mate.arms=function(k,front){arms.call(this,k,front);if(k==='N'&&!front&&(this.p.armN||{}).v==='book'){const W=this.arm.N.fn,a=[790,1006],b=[890,986],n=[1.3,6.6],Q=(u,o)=>[mix(a[0],b[0],u)+n[0]*o,mix(a[1],b[1],u)+n[1]*o];this.poly([Q(-.16,0),Q(0,-1.05),Q(1.02,-1.05),Q(1.02,1.05),Q(0,1.05)],W,'#1a1512');this.poly([Q(0,-.55),Q(.98,-.55),Q(.98,.55),Q(0,.55)],W,'#f0a63a');}return this;};}
{const arms=mate.arms;mate.arms=function(k,front){const a=(this.p||{}).armF||{};if(a.onBook&&!front&&k==='F'){const g=this.p.glass;this.p.glass={};arms.call(this,k,front);this.p.glass=g;return this;}if(a.onBook&&!front&&k==='N'){arms.call(this,k,front);const w=this.arm.F.W;this.within([[w[0]-60,300],[1500,300],[1500,1400],[w[0]-60,1400]],(x,y)=>[x,y],()=>arms.call(this,'F',front));return this;}return arms.call(this,k,front);};}
{const arms=mate.arms;mate.arms=function(k,front){const o=(this.p||{}).open||0;if(k!=='F'||front||o<=0)return arms.call(this,k,front);const A_=this.arm.F,fn=A_.fn,hd=A_.hand,wp=(x,y)=>{let q=[x,y];const f=sm(x,908,940)*sm(y,905,880),h=(1-sm(x,872,890))*sm(x,800,826);if(f>0)q=rot(q,[925,892],34*o*f);if(h>0&&y<850)q=rot(q,[868,852],-20*o*h*sm(y,850,815));return q;};A_.fn=(x,y)=>fn(...wp(x,y));A_.hand=(x,y)=>hd(...wp(x,y));arms.call(this,k,front);A_.fn=fn;A_.hand=hd;return this;};}
// ---------------------------------------------------------------- shot 1: she holds it to the light
const ce=T(0,[[17.9,.5,.6,.95]]),CRG={x:388,y:1046,s:.35};
function wombat(c,t){sh(c,CRG.x+20,CRG.y-8,230,420);craig.draw(c,{breath:.5+.5*sin(t*1.35-1),head:-.7*sin(t*1.35-1.4)-1.2*ce(t),eye:ce(t),gaze:[T(.2,[[18.6,.2,.9],[20.4,.6,1]])(t),-.7]},S.spot('craig',CRG),CRG.s);}
const D1={x:1262,y:990,s:DS,dir:-1};
function wideA(c,t){cam(c,995,628,1.32);yard(c,t);K.lid;K.kettle(c,KX,KY,KS);
  sh(c,JAT.x-20,JAT.y,46,150);const j=jaySitTank(t);A.add(j,t,{head:T(-2,[[1.7,.5,-5],[3.9,.45,2],[5.1,.4,-6],[6.3,.5,0]]),brow:T(.2,[[5.2,.3,.6],[6.3,.4,.2]]),smile:T(.3,[[4.6,.4,.6]]),gx:T(.9,[[5.35,.16,.7],[6.2,.16,.95]]),gy:T(-.55,[[3.7,.16,-.3],[5.35,.16,-1],[6.2,.16,-.4]])});put(c,jay,'jayden',j,JAT);
  const m=mateGl(t);A.add(m,t,{head:T(1,[[.4,.9,-7],[3.8,.5,-1],[5.3,.45,-9],[6.0,.45,6]]),chest:T(0,[[.3,.8,-3],[5.2,.5,-3],[6.0,.5,3]]),gx:T(.7,[[.35,.2,.85],[3.65,.16,1],[5.4,.16,.7],[6.02,.16,.85]]),gy:T(.2,[[.35,.25,-.35],[3.65,.16,-.5],[5.4,.16,-1],[6.02,.16,.8]])});m.lv.bloom=T(.2,[[.6,.8,.75],[4.0,.7,.4],[5.3,.5,1]])(t);
  const d=A.desP(t,{empty:1}),pt=T(0,[[5.02,.45,1,.8],[6.75,.5,0]])(t);d.armF=K.gestR(des,pt,'armF',[24,-62,-74]);d.armN={u:-2-4*pt,f:-8-20*pt,h:-6-16*pt};A.add(d,t,{chest:T(0,[[3.95,.4,4],[5.0,.45,-5],[6.6,.5,1]]),head:T(0,[[3.9,.35,4],[5.0,.45,-11],[6.5,.45,1]]),hip:T(0,[[5.0,.5,-1]]),brow:T(.2,[[3.95,.25,1.1],[4.9,.3,.6],[6.6,.4,.3]]),smile:T(.5,[[5,.4,.9]]),gx:T(.9,[[5.02,.16,.55],[6.3,.16,.9]]),gy:T(-.1,[[3.8,.16,.1],[5.02,.16,-1],[6.3,.16,.1]])});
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
// once it is his, the glass comes in towards him
const heldAt=(t,B0)=>{const b=sm(t,LETS+.01,10.34);return[mix(B0[0],1188,b),mix(B0[1],592,b)-7*sin(Math.PI*b)];};
function desTake(t,at=D1){
  // he goes to say yes. then he remembers London
  const d=A.desP(t,{empty:1});d.armF=K.gestR(des,0);op=T(0,[[8.98,.22,1],[9.55,.55,0]])(t);d.face.open=op*17;d.face.jaw=op*11;d.face.wide=.5*op;
  A.add(d,t,{chest:T(1,[[8.95,.4,5],[9.46,.42,9],[10.02,.3,1]]),head:T(0,[[8.95,.35,-6],[9.46,.46,8],[10.00,.26,-1]]),brow:T(.3,[[8.95,.25,1.0],[9.45,.5,.2]]),worry:T(0,[[9.4,.5,.9]]),smile:T(.6,[[8.95,.3,1],[9.45,.5,-.1]]),gx:T(.9,[[9.35,.16,.75],[10.06,.10,-1]]),gy:T(0,[[9.35,.16,.55],[10.06,.10,.25]]),lid:T(.03,[[9.5,.4,.12]])});
  const re=sm(t,9.50,GRIP-.05),cl_=sm(t,GRIP-.09,GRIP);
  if(re>0){const w0=wrist(des,d,'F'),B0=foot0(Math.min(t,LETS)),ft=heldAt(t,B0),h=2*(1-sm(t,LETS+.01,10.34)),of=cl_<=0?[84,-14]:[mix(84,35,cl_),mix(-14,-30,cl_)],w=inv('des',at,ft[0],ft[1]),o=rot(of,[0,0],h),v=cl_<=0?(re>.35?'armF':'rest'):cl_<.75?'half':'gs';
    d.armF={v,w:[mix(w0[0],w[0]-o[0],re),mix(w0[1],w[1]-o[1],re)+46*sin(Math.PI*re)],h:mix(88,h,re),open:1};d.glass={full:.78,at:of,flip:1,off:t<LETS};}
  return{d,re,cl_};}
function askShot(c,t){cam(c,1032,590,1.72);yard(c,t);K.kettle(c,KX,KY,KS);
  const j=jaySitTank(t);A.add(j,t,{head:T(0,[[9.35,.4,-5],[10.0,.4,2]]),brow:T(.2,[[9.4,.25,1.2]]),smile:T(.3,[[9.4,.4,-.1]]),gx:T(.95,[[8.1,.16,.95]]),gy:T(-.4,[[9.3,.16,-.5]])});sh(c,JAT.x-20,JAT.y,46,150);put(c,jay,'jayden',j,JAT);
  const m=mateGl(t);A.add(m,t,ASKM);
  const {d,re,cl_}=desTake(t);
  const under=re>0&&cl_<=0;
  sh(c,MAT.x,MAT.y-2,50,250);sh(c,D1.x+6,D1.y-3,72,300);if(under)put(c,des,'des',d,D1);put(c,mate,'mate',m,MAT);des.skipF=under;put(c,des,'des',d,D1);des.skipF=false;P.leaves(c,t,{x:200,y:60});}
// where the foot of the glass in Mate's hand is
function foot0(t){const m=mateGl(t);A.add(m,t,ASKM);mate.pose(m);const q=mate.arm.F.hand(914,899);return[MAT.x+(q[0]-S.MID.mate)*MAT.s,MAT.y+(q[1]-S.SOLE.mate)*MAT.s];}
// ---------------------------------------------------------------- shot 3: into the kettle, and the gas on
const LIT=11.80;
function frogAt(c,x,y,s,a){frog.set(c,q=>{const r=rot(q,[500,440],a);return[x+(r[0]-500)*s,y+(r[1]-440)*s];},s);frog.part('frog',(x,y)=>[x,y]);}
const D3={x:1322,y:984,s:DS,dir:1},GT=[1413,634],DOWN=12.18;
// the lid: his far hand comes down on its knob, lifts it out from under the handle, keeps it low and out of the way while he pours, and drops it back on
const LK=[KX-1,KY-88],GRAB=10.64,OFF=[10.66,10.96],ON=[11.27,11.57],FALL=11.60;
const lidAt=t=>{const u=t<11.1?sm(t,...OFF):1-sm(t,...ON),q=[LK[0]-84*sm(u,.20,1),LK[1]-20*sin(Math.PI*cl(u*1.25))*(u<.8?1:cl((1-u)*5))+116*sm(u,.12,1)-(t>11.1?8*sm(t,ON[0],ON[1])*(1-Math.pow(cl((t-ON[1])/(FALL-ON[1])),2)):0),-20*sm(u,.3,1)];return{x:q[0],y:q[1]-(t>FALL?2.4*Math.abs(sin((t-FALL)*34))*Math.exp(-(t-FALL)*16):0),a:q[2]};};
const lidDraw=(c,q)=>{c.save();c.translate(q.x,q.y);c.rotate(q.a*R);c.translate(-LK[0],-LK[1]);K.lid(c,KX,KY,KS);c.restore();};
const tableGlass=(c,q=GT)=>{c.fillStyle='rgba(70,26,12,.34)';c.beginPath();c.ellipse(q[0]-9,q[1]+1,20,4.5,0,0,7);c.fill();K.glass(c,(x,y)=>[q[0]+(x-914)*MS,q[1]+(y-899)*MS],MS,0);};
// HT, BT: when his head and his body go round. SW: he is square on, and the drawing goes over to the other side. The hand that has the glass is the same one all the way: it is on the far side of him before, and on our side after
const HT=[10.12,10.33],BT=[10.24,10.46],SW=10.35,FR=[10.32,10.47],FL_=[10.47,10.62];
const bodyX=t=>mix(D1.x,D3.x,sm(t,10.24,10.60))+(t<SW?0:10*(1-sm(t,SW,10.60))),bodyY=t=>mix(D1.y,D3.y,sm(t,10.24,10.60));
const feet=(d,at,t)=>{for(const [side,[a,b],x0,x1]of[['L',FL_,1226.7,1280.3],['R',FR,1297.7,1361.8]]){const u=cl((t-a)/(b-a)),e=u*u*(3-2*u),x=mix(x0,x1,e),k=(side==='L')===(at.dir<0)?'F':'N',g=d.legs[k];d.legs[k]={x:545+at.dir*(x-at.x)/at.s,y:g.y-(at.y-mix(D1.y,D3.y,e))/at.s-26*sin(Math.PI*u),a:0};}};
// he starts to turn in the wide view; we cut in close (at SW) just as his body goes round, so nobody sees the drawing change sides
function pour(c,t){if(t<SW)cam(c,1032,590,1.72);else cam(c,1318,563,1.92);yard(c,t);flame(c,t,sm(t,LIT,LIT+.12)*(1+.9*(1-sm(t,LIT+.05,LIT+.35))));
  const lq=lidAt(t),held=t<ON[1],k=t<SW?K.kettle(c,KX,KY,KS):K.kettle(c,KX,KY,KS,{open:true,level:t>11.05});if(!held)lidDraw(c,lq);
  // the two of them are where they were
  const m=mateGl(t);A.add(m,t,{gx:T(.9,[[10.2,.16,1],[10.95,.14,.95]]),gy:T(.5,[[10.24,.16,-.3],[10.95,.14,-.25]]),head:T(3,[[10.2,.35,0],[10.95,.35,-5],[11.7,.5,-1]]),chest:T(5,[[10.2,.4,4]]),lid:T(.05,[[10.98,.14,0]])});m.face.big=T(1,[[11.0,.2,.72],[12.0,.6,1]])(t);m.lv.droop=T(0,[[11.0,.4,-.25],[12,.6,.1]])(t);
  const j=jaySitTank(t);if(t<SW)A.add(j,t,{head:()=>2,brow:()=>1.2,smile:()=>-.1,gx:()=>.95,gy:()=>-.5});else A.add(j,t,{gx:()=>.95,gy:T(-.4,[[11.75,.16,-.1]]),head:T(1,[[10.5,.5,3],[11.8,.3,-3]]),brow:T(.3,[[11.8,.2,.9]]),smile:T(0,[[11.9,.3,.4]])});
  sh(c,JAT.x-20,JAT.y,46,150);put(c,jay,'jayden',j,JAT);sh(c,MAT.x,MAT.y-2,50,250);put(c,mate,'mate',m,MAT);
  if(t<SW){const at={...D1,x:bodyX(t),y:bodyY(t)},{d}=desTake(t,at),h=1-2*sm(t,...HT);d.turn={h,b:1-2*sm(t,...BT)};if(h<0)d.face.gaze=[.95,.35];d.face.lid=Math.max(d.face.lid,.96*sm(t,10.15,10.20)*(1-sm(t,10.25,10.31)));d.chest*=1-sm(t,10.12,SW);d.hip*=1-sm(t,10.12,SW);d.y+=5*sm(t,10.2,SW);d.legs=stand(des,{f:14,n:-10});feet(d,at,t);sh(c,at.x+6,at.y-3,72,300);put(c,des,'des',d,at);P.leaves(c,t,{x:200,y:60});return;}
  // Des, facing the stove. The glass is in his near hand, held in front of him where we can see it; the far hand goes over the top of it to the lid. Then the glass tips over the open kettle
  const at={...D3},in_=1,dn=sm(t,11.92,DOWN),up=sm(t,DOWN+.08,DOWN+.5),kn=T(0,[[11.62,.20,1,.95],[11.98,.36,0]])(t),d=A.desP(t,{empty:1});
  d.chest=7+T(3,[[10.68,.28,10],[11.34,.24,7],[11.60,.22,12],[12.00,.4,8],[12.26,.45,-3]])(t);d.hip=1+T(2,[[10.70,.28,5],[11.36,.3,2],[12.2,.4,0]])(t);d.chest*=mix(.05,1,in_);d.hip*=mix(.1,1,in_);d.legs=stand(des,in_<1?{f:14,n:-10}:{f:26,n:-26});if(in_<1){feet(d,at,t);d.turn={h:2*sm(t,...HT)-1,b:2*sm(t,...BT)-1};}d.y=5+9*kn+8*dn*(1-up);d.x=0;
  A.add(d,t,{head:T(-4,[[10.70,.35,2],[11.4,.3,5],[12.35,.35,-3]]),brow:T(.4,[[11.85,.25,.9]]),worry:()=>0,smile:T(.5,[[11.9,.3,.9]]),gx:T(.95,[[10.74,.14,.85],[11.62,.12,1],[11.98,.14,.8],[12.4,.16,.9]]),gy:T(.3,[[10.74,.14,.45],[11.62,.12,.9],[12.4,.16,.1]])});
  // the glass: where its foot is, and how far it is tipped
  const a=T(0,[[10.77,.22,80,.98],[11.04,.30,96,.95],[11.40,.20,0,.95]])(t),e0=sm(t,10.67,10.95),e1=sm(t,11.41,11.70),Q0=[1366,588],Q1=[1448,471],Q2=[1376,580],bob=0,B1=Q0,sw=1;
  const foot=[mix(mix(mix(Q0[0],Q1[0],e0*e0*(.4+.6*e0)),Q2[0],e1),GT[0],dn),mix(mix(mix(Q0[1],Q1[1],e0),Q2[1],e1),GT[1],dn)-9*sin(Math.PI*dn)+bob].map((v,i)=>mix(B1[i],v,sw)+(i?24*sin(Math.PI*sw):0)),held_=t<DOWN+.05,full=.78*(1-sm(t,10.94,11.37)),fg=(t-11.04)/.15,GW=(x,y)=>{const r=rot([(x-914)*MS,(y-899)*MS],[0,0],a);return[foot[0]+r[0],foot[1]+r[1]];},lip=[GW(914+K.GL.r0,719),GW(914,719),GW(914,839)];
  const ANG=(k,o)=>{des.pose({...d,['arm'+k]:o});const q=des.arm[k],f=(p,r)=>Math.atan2(r[1]-p[1],r[0]-p[0])/R;return[f(q.S,q.E),f(q.E,q.W)];},IN=(x,y)=>inv('des',at,x,y),hn=mix(-128,-74,cl(a/90)),gp=rot([0,-25],[0,0],a),gw=IN(foot[0]+gp[0],foot[1]+gp[1]),gk=rot([1,60],[0,0],hn),wg=[gw[0]-gk[0],gw[1]-gk[1]];
  if(held_){d.tuckN=1;d.hold=()=>{K.glass(c,GW,MS,full);if(fg>0&&fg<1)frogAt(c,mix(lip[2][0],lip[1][0]+8,fg),mix(lip[2][1],lip[1][1]+3,fg),.036,60);des.set(c,S.spot('des',at),at.s);};if(false){const g=IN(foot[0],foot[1]),w=[g[0]+35,g[1]+30];d.armN={v:'gsN',w,to:w,h:0,bend:-1,late:1};}else if(in_<1){const A0=ANG('N',{v:'nf',w:wg,h:hn,bend:1}),k=sm(t,SW,10.60),kf=sm(t,SW-.08,10.56),fa=A0[1]<-90?A0[1]+360:A0[1];d.armN={...dirs(des,'N','nf',mix(94,A0[0],k),mix(176,fa,kf),hn+92),to:wg,late:1};}else d.armN={v:'nf',w:wg,to:wg,h:hn,late:1,bend:1};}
  else if(up<.999){d.tuckN=up<.5?1:0;const A0=ANG('N',{v:'nf',w:wg,h:hn,bend:1});d.armN={...gest(des,'N',1-up,'nf',[A0[0],A0[1],hn+92],[102,81,80],.45),late:up<.8};}
  // the far hand: a fist over the knob of the lid, then on the gas
  {const kq=rot([lq.x,lq.y-7],[lq.x,lq.y],lq.a),ho=t<11.2?mix(20,-6,sm(t,...OFF)):mix(-6,14,sm(t,...ON)),gr=rot([44,58],[0,0],ho),L0=IN(kq[0],kq[1]),wl=[L0[0]-gr[0],L0[1]-gr[1]],tw=st(t,LIT-.10,.18),hk=30+34*tw,gk2=rot([44,58],[0,0],hk),k2=IN(1506,602),wk=[k2[0]-gk2[0],k2[1]-gk2[1]],arr=sm(t,SW-.14,GRAB),off=sm(t,11.98,12.34);
    if(t<FALL+.02){if(held)d.holdF=()=>{lidDraw(c,lq);des.set(c,S.spot('des',at),at.s);};if(arr<1){const A1=ANG('F',{v:'kf',w:wl,h:ho,bend:1});d.armF=K.gestR(des,arr,'kf',[A1[0],A1[1],ho+30],undefined,.3);}else d.armF={v:'kf',w:wl,to:wl,h:ho,bend:1,over:t>OFF[0]+.1&&t<ON[1]-.08};}
    else if(off<=0){const g=sm(t,FALL+.02,LIT-.04),w=[mix(wl[0],wk[0],g)-14*sin(Math.PI*g),mix(wl[1],wk[1],g)];d.armF={v:'kf',w,to:w,h:mix(ho,hk,g),bend:1};}
    else if(off<.999){const A1=ANG('F',{v:'kf',w:wk,h:hk,bend:1});d.armF=K.gestR(des,1-off,'kf',[A1[0],A1[1],hk+30]);}}
  const flow=sm(t,10.94,11.0)*(1-sm(t,11.33,11.41));
  if(!held_)tableGlass(c);sh(c,at.x,D3.y-2,72,300);put(c,des,'des',d,at);
  if(flow>0){const m=k.mouth,x0=lip[0][0],y0=lip[0][1],w=6.5*flow,q=(u,s_)=>{const x=mix(x0,m[0]-3,1-(1-u)*(1-u))+s_*(w*(1-.35*u)+1.2*sin(t*40+u*9)),y=mix(y0,m[1]+2,u*u*.6+u*.4);return[x,y];};c.beginPath();for(let i=0;i<=8;i++)c.lineTo(...q(i/8,-1));for(let i=8;i>=0;i--)c.lineTo(...q(i/8,1));c.closePath();c.fillStyle='#bfe3ec';c.fill();c.lineWidth=1.8;c.strokeStyle='#4d8296';c.stroke();}
  if(fg>=1&&fg<1.75){const v=(fg-1)/.75,lp=lip[0];frogAt(c,mix(lp[0]+4,k.mouth[0],v),mix(lp[1],k.mouth[1]+8,v*v),.036,80);}
  P.leaves(c,t,{x:200,y:60});}
// ---------------------------------------------------------------- shot 4: they wait
const LOGY=848;
function log(c){const x0=606,x1=1268,h=122,y=LOGY;c.fillStyle='rgba(92,28,14,.42)';c.beginPath();c.ellipse((x0+x1)/2-50,y+h+4,(x1-x0)/2+40,17,0,0,7);c.fill();const I='#1a1512',body=()=>{c.beginPath();c.moveTo(x0+18,y);c.bezierCurveTo(x0+190,y-7,x1-240,y+6,x1-10,y+1);c.bezierCurveTo(x1+34,y+4,x1+34,y+h-6,x1-8,y+h);c.bezierCurveTo(x1-260,y+h-5,x0+230,y+h+5,x0+16,y+h);c.closePath();};
  body();c.fillStyle=TI('#8a6248');c.fill();c.save();body();c.clip();c.fillStyle=TI('#6c4935');c.fillRect(x0-20,y+62,x1-x0+80,60);c.fillStyle=TI('#a57a5a');c.fillRect(x0-20,y-10,x1-x0+80,26);c.strokeStyle=TI('#4a3024');c.lineWidth=4;c.lineCap='round';for(const [a,b,l]of[[70,34,120],[240,48,150],[450,30,110],[560,56,90],[150,74,130],[360,80,160],[330,20,60]]){c.beginPath();c.moveTo(x0+a,y+b);c.quadraticCurveTo(x0+a+l*.5,y+b+7,x0+a+l,y+b-2);c.stroke();}c.restore();body();c.lineWidth=5.5;c.strokeStyle=I;c.stroke();
  c.beginPath();c.ellipse(x0+18,y+h/2,25,h/2,0,0,7);c.fillStyle=TI('#d9b48a');c.fill();c.lineWidth=5.5;c.strokeStyle=I;c.stroke();c.lineWidth=2.6;c.strokeStyle=TI('#9a6f4c');for(const k of[.68,.38]){c.beginPath();c.ellipse(x0+18,y+h/2,25*k,h/2*k,0,0,7);c.stroke();}}
const sitY=(at,sole,foot,s)=>0;
const C5=20.2;
function wait(c,t){t<C5?cam(c,1080,640,1.28):cam(c,1122,506,1.84);yard(c,t);const w=sm(t,13.0,14.7),ra=w*(.55*sin(t*47)+.35*sin(t*31));flame(c,t,1);
  tableGlass(c);const k=K.kettle(c,KX,KY,KS,{a:ra,lid:w*(3+3*Math.abs(sin(t*19)))});K.jet(c,t,k.spout[0],k.spout[1],w,1,-52);K.steam(c,t,k.spout[0]+8,k.spout[1]-14,.12+.88*w,{vx:26,vy:-92,s:1.05});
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
module.exports={END,frame,C:[C1,C2,SW,C4,BL,CARD]};if(require.main===module)S.run(module.exports);
