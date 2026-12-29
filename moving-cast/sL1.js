// Episode 2, scene 1: the opening (approved times and sound: preL1.wav, never changed). Thursday night, London 1854: a man drinks from the pump, and Des comes for the water
const S=require('./stage'),{cl,mix,sm,rot,sin,cos,trk,mouth}=S;const {GlobalFonts}=require('@napi-rs/canvas');const V=S.talk('L1'),END=34.4167;V.END=END;
const O=require('./open'),{Way,lit,stream,drop,splash,drip,rings,breath,limb,arm,poly,puff,flick,INK}=O,{Place}=require('./place'),LS=require('./lstreet');
for(const [f,n]of[['im-fell-dw-pica-latin-400-normal','FELL0'],['im-fell-double-pica','FELL']])try{GlobalFonts.registerFromPath(__dirname+'/art/'+f+'.ttf',n);}catch(e){}
const way=new Way(),T=trk,id=(x,y)=>[x,y],F1=new S.Fig('open1'),F2=new S.Fig('open2'),F3=new S.Fig('open3'),F4=new S.Fig('open4'),F5=new S.Fig('open5'),F6=new S.Fig('open6'),F7=new S.Fig('open7'),F8=new S.Fig('open8'),F9=new S.Fig('open9'),PU=new S.Fig('lpump'),ROOF=new Place('oroof'),HALL=new Place('ohall');
//        1 drinks 2 roofs 3 wipes 4 all yours 5 home 6 the hall 7 Des pumps 8 lovely 9 the title
const C=[0,3.4,6.6,9.2,11.7,14.0,20.2,25.5,29.4],shot=t=>{let i=0;while(i+1<C.length&&t>=C[i+1]-1e-6)i++;return i;};
const tn=(...m)=>S.tinter(m),NEAR=tn(.95,.88,.87),FAR=tn(.70,.72,.88),IRON=tn(.84,.82,.92);
const WARM='rgba(255,164,72,.20)',NONE='rgba(255,164,72,0)',COLD='rgba(12,18,52,.40)',NO='rgba(12,18,52,0)';
const eyes=(F,W,lid,g,D)=>{for(const k of['F','N'])S.Fig.prototype.eye.call(F,F.D.eyes[k],W,cl(lid),g,D[k]);};
const E1={N:{pc:[1291,444],pr:[12.5,12.5],pk:[13,9],hi:1,lw:7,flick:[-1,3,3,-2]},F:{pc:[1176,474],pr:[11,11.5],pk:[9,8],hi:1,lw:7,flick:[-2,3,1,0]}},
 E2={N:{pc:[1405,289],pr:[8.6,9],pk:[12,8],hi:1,lw:6},F:{pc:[1301,289],pr:[8,9],pk:[10,8],hi:1,lw:6}},
 E3={N:{pc:[1056,253],pr:[6.6,7.2],pk:[8,6],hi:1,lw:4.6},F:{pc:[981,253],pr:[6.2,7.2],pk:[7,6],hi:1,lw:4.6}},
 E4={N:{pc:[599,279],pr:[9,10],pk:[10,7],hi:1,lw:6},F:{pc:[676,279],pr:[7.6,10],pk:[7,7],hi:1,lw:6}},
 E5={N:{pc:[1450,337],pr:[10,10.4],pk:[13,10],hi:1,lw:6.4},F:{pc:[1373,344],pr:[8.8,9.6],pk:[8,9],hi:1,lw:6}},
 E6={N:{pc:[950,236],pr:[7.6,8],pk:[10,6],lw:5},F:{pc:[1006,243],pr:[6.4,7.2],pk:[6,6],lw:4.6}};
const br=(t,p=0)=>sin(t*1.7+p);
// ------------------------------------------------------------------ 1: the water in his hands
const POOL=[[822,864],[842,857],[864,852],[884,843],[925,840],[963,840],[993,829],[1022,825],[1062,829],[1092,830],[1112,836],[1140,840],[1152,843],[1142,856],[1130,866],[1112,870],[1083,876],[1058,869],[1030,867],[1008,860],[990,857],[968,861],[957,872],[952,880],[932,881],[918,893],[916,908],[922,918],[918,934],[906,918],[890,906],[872,905],[862,893],[850,880],[836,873]],
 FRONT=[[816,880],[826,870],[842,868],[856,878],[866,895],[872,903],[888,899],[905,910],[918,935],[915,935],[912,905],[920,888],[940,878],[955,877],[955,868],[970,857],[992,853],[1012,857],[1032,865],[1058,866],[1082,872],[1110,866],[1130,862],[1145,848],[1155,838],[1200,838],[1200,1060],[700,1060],[700,880]];
function s1(c,t){const v={cx:1010,cy:500,z:1.3,dim:.26};way.draw(c,t,v,{moths:0});
  const SW=1.545,NE=[1728,925],B0=[1850,1080],lean=T(-1.1,[[1.36,.4,1.0,.85],[2.0,.5,.4]])(t)+.25*br(t),bd=(x,y)=>rot([x,y],B0,lean*sm(y,1080,700));
  const gulp=t>1.9&&t<3.14?Math.max(0,sin((t-1.92)*1.7*2*Math.PI))*sm(t,1.9,2.05)*(1-sm(t,3.0,3.14)):0;
  const hd=T(1.5,[[.35,.35,-.5],[1.0,.35,1.2],[1.40,.34,-6.5,.8],[3.12,.3,-4]])(t)-1.6*gulp,H=(x,y)=>rot([x,y],[1500,640],hd,bd(1500,640));
  const A=t<SW,p=cl((t-1.42)/(SW-1.42)),q=cl((t-SW)/.25),a=A?-2.6*sm(t,1.24,1.42)+12.6*p*p:-10.5*Math.pow(1-q,2.3)+1.5*gulp-1.2*sm(t,3.12,3.3)+.3*br(t,1),piv=A?NE:[1752,925];
  const in_=A?104*Math.pow(p,1.7):-82*Math.pow(1-q,4);      // his hands are already on their way in when the raised pair takes over, so they never jump
  const hand=(x,y)=>{const e=bd(...piv),r=rot([x,y],piv,a,e),b=bd(x,y),w=sm(x,1610,1750);return[mix(r[0],b[0],w)+in_*(1-sm(x,1290,1710)),mix(r[1],b[1],w)];};
  const lid=T(.04,[[1.40,.16,1,.95]])(t),g=[T(-.45,[[.2,.12,-.35],[1.0,.14,-.55]])(t),T(.35,[[.2,.14,.55]])(t)];
  F1.set(c,id2,1);F1.tint=IRON;F1.part('pump',id);
  lit(c,[[[1500,0,WARM],[1100,500,NONE]],[[1100,1080,NO],[1920,900,COLD]]],x=>{const F=F1.set(x,id2,1);F.tint=NEAR;
    F.part(A?'bodyA':'bodyB',bd);
    F.part(A?'farS':'farT',(X,Y)=>{const b=bd(X,Y),h=hand(X,Y),w=sm(Y,560,800);return[mix(b[0],h[0],w),mix(b[1],h[1],w)];});
    const farW=(X,Y)=>{const h=hand(X,Y),b=bd(X,Y),w=1-.7*sm(Y,806,1040);return[mix(b[0],h[0],w),mix(b[1],h[1],w)];};if(!A&&q<.45){F.poly([[1180,850],[1277,850],[1287,900],[1290,950],[1262,984],[1220,984]],bd,'#a68f74');F.line([[1290,951],[1262,985]],bd,5);}      // his shirt goes on behind the sleeve
    if(!A)F.part('farB',farW);
    F.part('head',H);if(!A)F.poly([[1212,592],[1240,586],[1270,580],[1300,568],[1330,550],[1350,548],[1348,572],[1330,600],[1300,618],[1260,622],[1234,612]],H,'#f7b592');
    eyes(F,H,Math.max(lid,A?S.blink(t,[.92]):0),g,E1);F.part(A?'armsA':'armsB',hand);
    if(!A){const a0=hand(1085,800),a1=hand(1240,800),y=Math.round(Math.min(a0[1],a1[1]))-7;x.save();x.beginPath();x.rect(1040,y,230,Math.round(Math.abs(a0[1]-a1[1]))+14);x.clip();F.part('farB',farW);x.restore();}});
  F1.set(c,id2,1);
  // water: from the spout, over the lip, into his palms
  const on=.17,off=1.30,f=sm(t,on,.3)*(1-.35*sm(t,1.1,off)),X0=806,Y0=702;
  const inH=q=>hand(q[0],q[1]),lvl=sm(t,.3,1.25);
  if(A){if(lvl>0){c.save();c.beginPath();c.rect(-99,-99,2200,1300);FRONT.forEach((q,i)=>{const p=hand(...q);i?c.lineTo(...p):c.moveTo(...p);});c.closePath();c.clip('evenodd');const m=[985,868],k=.18+.82*lvl,w=(x,y)=>hand(m[0]+(x-m[0])*k-60*(1-k),m[1]+(y-m[1])*mix(.5,1,lvl)+7*(1-lvl)+(1.6*sin(t*21+x*.05)+1.1*sin(t*33-x*.09))*(1-.6*sm(t,1.3,1.5)));
      F1.tint=x=>x;F1.poly(POOL,w,'#5d8397');F1.within(POOL,w,()=>{F1.poly(POOL.map(([x,y])=>[x+2,y+6]),w,'#8fb6c8');for(let i=0;i<6;i++){const u=846+50*i+9*sin(t*6+i*2),y=848+7*sin(i*2.2)+2*sin(t*9+i),L=20+8*sin(i*1.7+t*4),Q=[];for(let j=0;j<=10;j++)Q.push([u-L+2*L*j/10,y-3.4*sin(j/10*Math.PI)+1.2*sin(j*1.1+t*8)]);F1.line(Q,w,4,'#dcecf2');}});
      if(t<off+.05){const u=((t*2.6)%1);for(const z of[u,(u+.5)%1]){const r=(8+44*z)*k,Q=[];for(let i=0;i<=20;i++){const h=i/20*2*Math.PI;Q.push([872+r*cos(h),866+r*.3*sin(h)]);}F1.within(POOL,w,()=>F1.line(Q,w,3.4*(1-z*.6),'#f2fafc'));}}
      c.restore();}}
  const top=hand(866,862);if(t>on&&t<off+.2){stream(c,t,X0,Y0,top[0]-4,top[1]+3,17,f,{head:cl((t-on)/.13),tail:t>off?cl((t-off)/.17):0});if(t>on+.13&&t<off+.12)splash(c,t,top[0]-2,top[1],f,.85,9);}
  for(const [x,y,t0]of A?[[842,966,1.02],[960,1000,1.28]]:[[1108,1036,1.86],[1150,1050,2.5],[1096,1030,2.98]]){const p=A?hand(x,y):[x,y];drip(c,t,p[0],p[1],400,t0,5,{grow:.4});}
  for(const t0 of[1.95,2.75])drip(c,t,790,716,420,t0,6.5,{grow:.6});
  c.fillStyle='rgba(0,0,0,'+(1-sm(t,.08,.52))+')';c.fillRect(0,0,1920,1080);}
const id2=q=>q;
// ------------------------------------------------------------------ 2: over the roofs
function smoke(c,t,x,y,k,col='150,168,204',a=.20){c.fillStyle='rgba('+col+','+a+')';c.beginPath();const n=15,L=5.2;for(let i=0;i<n;i++){const u=((t/L+i/n)%1),m=Math.floor(t/L+i/n),r=(5+40*Math.pow(u,.8))*k*(.8+.3*sin(i*2.7+m))*(1-sm(u,.72,1)),X=x+(150*Math.pow(u,1.4)+16*sin(u*7+i*.6+t*.6)*u)*k,Y=y-(210*u-20*u*u)*k;if(r<.5)continue;c.moveTo(X+r,Y);c.arc(X,Y,r,0,7);}c.fill();}
function caption(c,t,a){if(a<=0)return;c.globalAlpha=a;c.font='74px FELL';c.textAlign='left';c.fillStyle='rgba(0,0,0,.65)';c.fillText('London, 1854',207,957);c.fillStyle='#f0e6d0';c.fillText('London, 1854',203,953);c.globalAlpha=1;}
function s2(c,t){const u=cl((t-3.4)/3.2),e=u*u*(3-2*u)*.6+u*.4,cx=mix(930,990,e),cy=mix(518,562,e),z=1.052;S.cam(c,cx,cy,z);
  const L=(k,dx=0,dy=0)=>{c.save();c.translate(dx,dy);ROOF.layer(c,k,0);c.restore();};L('back');
  for(const [x,y,k]of[[338,62,1],[1000,-10,.8]])smoke(c,t+x,x,y,k,'128,146,184',.17);
  for(let i=0;i<4;i++){c.fillStyle='rgba(126,150,192,.10)';puff(c,1420+((t*26+i*170)%560)-280,90+i*62,300-20*i,58+10*(i%2),t*.3+i);}
  // the pool of lamplight breathes with the flame
  c.save();c.globalCompositeOperation='lighter';const g=c.createRadialGradient(1030,790,20,1030,790,330);g.addColorStop(0,'rgba(255,170,70,'+(.10+.07*flick(t))+')');g.addColorStop(1,'rgba(255,150,60,0)');c.fillStyle=g;c.fillRect(690,460,700,660);c.restore();
  const shade=(x,y,w,l)=>{c.fillStyle='rgba(20,12,18,.46)';c.beginPath();c.ellipse(x+l*.45,y+4,l*.55+w,w*.34,.16,0,7);c.fill();};shade(1120,772,44,70);shade(1268,846,42,64);
  L('lamp');L('pump');O.glow(c,t,988,520,.62);O.flame(c,t,989,524,.95);O.moths(c,t,988,512,.72,3);
  const st=T(0,[[5.42,.55,1,.8]])(t),gulp=t<5.1?Math.max(0,sin(t*1.7*2*Math.PI)):0,s=.170,m0=[720,985],P=(x,y)=>[1122+(x-m0[0])*s,768+(y-m0[1])*s],top=(x,y)=>{const w=sm(y,900,760);return rot([x,y-6*st],[740,830],(10*st-1.4*gulp+.6*br(t))*w);};
  F8.set(c,q=>P(...q),s);F8.tint=tn(.92,.80,.72);F8.part('low',id);F8.part('top',top);
  const d=.6*br(t,1)+T(0,[[4.1,.5,-1.8],[5.0,.6,.6],[5.75,.35,-2.6]])(t),D0=[1290,1000],P2=(x,y)=>[1262+(x-D0[0])*.186,842+(y-D0[1])*.186];F8.set(c,q=>P2(...q),.186);F8.tint=tn(.90,.80,.76);F8.part('des',(x,y)=>rot([x+T(0,[[4.4,.5,7],[5.6,.5,-3]])(t)*sm(y,960,600),y],[1300,990],d*sm(y,980,300)));
  L('near',-(cx-960)*.30,-(cy-540)*.30);smoke(c,t+3,1857-(cx-960)*.3,676-(cy-540)*.3,1.25,'150,166,200',.22);smoke(c,t+8,1790-(cx-960)*.3,226-(cy-540)*.3,.9,'140,158,194',.18);
  c.setTransform(1,0,0,1,0,0);caption(c,t,sm(t,4.05,4.7)*(1-sm(t,6.25,6.58)));}
// ------------------------------------------------------------------ Des with the kettle in both hands (shots 3 and 8). M = figure to page. o:{k:[dx,dy,turn] of the kettle, head, lean, lid, gaze, op, open: no lid}
const wire=(F,Q,W)=>{const P=[];for(let i=0;i<Q.length-1;i++){const a=Q[Math.max(0,i-1)],b=Q[i],d=Q[i+1],e=Q[Math.min(Q.length-1,i+2)];for(let j=0;j<8;j++){const u=j/8,f=(p,q,r,s)=>.5*(2*q+(r-p)*u+(2*p-5*q+4*r-s)*u*u+(3*q-p-3*r+s)*u*u*u);P.push([f(a[0],b[0],d[0],e[0]),f(a[1],b[1],d[1],e[1])]);}}P.push(Q[Q.length-1]);F.line(P,W,15);F.line(P,W,8,'#7c7672');F.line(P.map(([x,y])=>[x-1.6,y-1]),W,2.6,'#c8c5c2');};
function desK(c,M,s,o){const F=F6.set(c,q=>M(...q),s),B0=[950,1079],bd=(x,y)=>rot([x,y],B0,(o.lean||0)*sm(y,760,420)),hp=[905,372],H=(x,y)=>rot([x,y],hp,o.head||0,bd(...hp)),kc=[1130,600],k=o.k||[0,0,0],K=(x,y)=>rot([x,y],kc,k[2],[kc[0]+k[0]+bd(...kc)[0]-kc[0],kc[1]+k[1]+bd(...kc)[1]-kc[1]]);
  F.part('body',bd);const hh=()=>{F.part('head',H);eyes(F,H,o.lid||0,o.gaze||[.8,.6],E6);const op=o.op||0;if(op>.06){const m=op*21,Q=[[944,325],[958,328],[974,328],[990,325],[986,327+m*.8],[972,328+m],[956,328+m*.9]];F.poly(Q,H,'#4a1a1a');F.line([[944,325],[956,328+m*.9],[972,328+m],[986,327+m*.8],[990,325]],H,4);}};
  if(!o.over)hh();
  wire(F,[[1036,500],[1046,474],[1040,442],[1036,414],[1042,390],[1058,374],[1084,370]],K);wire(F,[[1218,398],[1238,414],[1248,440],[1242,466],[1226,488],[1224,508]],K);F.line([[1082,369],[1120,373],[1170,385],[1220,398]],K,28);F.line([[1084,368],[1120,371],[1170,383],[1217,396]],K,18,'#3f3936');F.line([[1088,363],[1120,366],[1168,377],[1210,389]],K,4,'#6a625d');
  F.part('handF',K);F.part('kettle',K);
  // the open top with the water in it
  const el=(a,b,dy=0)=>{const Q=[];for(let i=0;i<30;i++){const u=i/30*2*Math.PI;Q.push(rot([1136+a*cos(u),491+dy+b*sin(u)],[1136,491],4.5));}return Q;};F.poly(el(84,21),K,INK);F.poly(el(78,16.5),K,'#4b9aa6');F.poly(el(70,12.5,1),K,'#0f2f36');F.within(el(70,12.5,1),K,()=>{const w=o.slosh||0;F.poly(el(66,11,6+w),K,'#7fb3c6');F.line([[1090,496+w],[1120,493+w],[1150,497+w]],K,3,'#e4f3f8');});F.line(el(70,12.5,1).slice(15,30),K,3);
  if(o.over)hh();
  const S0=[800,440],E0=[764,648],W0=[966,658],s2=bd(...S0),w2=K(...W0);F.part('armN',limb([S0,E0,W0],s2,w2,K,{hw:46,hw2:26,ew:40,body:bd,sew:[70,120]}));F.part('cuff',bd);return F;}
// ------------------------------------------------------------------ 3: he wipes his mouth. Des is behind him with the kettle
function s3(c,t){const u=t-6.6,v={cx:948,cy:725,z:1.6,dim:.16};way.draw(c,t,v);
  const lift=T(0,[[1.42,.45,1,.8],[2.1,.5,.8]])(u);
  lit(c,[[[1300,60,WARM],[800,700,NONE]],[[1000,1080,NO],[560,700,COLD]]],x=>{F6.tint=tn(.80,.76,.84);const s=.9;desK(x,(X,Y)=>[902+(X-950)*s,330+(Y-240)*s+3*br(t)],s,{k:[-6*lift,-34*lift+3*br(t,-.6),-2*lift],head:T(3,[[.5,.45,-1],[1.40,.4,-5,.8],[2.2,.5,-2]])(u)+.6*br(t,-.5),lean:T(0,[[1.42,.5,1.6],[2.2,.5,.8]])(u),gaze:[T(.7,[[.45,.14,1],[1.9,.14,.9]])(u),T(.6,[[.45,.14,.05],[1.42,.14,-.1]])(u)],lid:S.blink(u,[.47,1.85])});});
  const lo=T(0,[[.92,.5,1,.86]])(u),w1=[.10,.40,.72].reduce((m,a,i)=>m+(i%2?-1:1)*(sm(u,a,a+.2)-sm(u,a+.22,a+.42))*.9,0)*(1-lo),bdL=.35*br(t)+T(0,[[.9,.5,-1.2],[1.55,.5,-.2]])(u),B0=[1420,1080],bd=(x,y)=>rot([x,y-2.5*br(t)*sm(y,1080,500)],B0,bdL*sm(y,1080,560));
  const hp=[1420,500],hd=T(-2,[[.10,.22,2.0],[.40,.2,-2.6],[.72,.2,1.6],[.98,.4,-4.5],[1.5,.4,2.5,.8],[2.1,.4,1]])(u)+.5*br(t,-.6),H=(x,y)=>rot([x,y],hp,hd,bd(...hp));
  const lid=Math.max(T(.25,[[.2,.14,1,.95],[.86,.16,.12,.95],[1.0,.2,.06]])(u),S.blink(u,[1.52,2.4])),gz=[T(-.1,[[1.5,.13,-.95,.95],[2.42,.13,-.8]])(u),T(.1,[[1.5,.13,.05,.95]])(u)];
  lit(c,[[[1380,0,WARM],[1100,520,NONE]],[[1150,1080,NO],[1900,820,COLD]]],x=>{const F=F2.set(x,id2,1);F.tint=NEAR;
    F.part('armR',(X,Y)=>{const b=bd(X,Y),w=sm(X,880,1130);return[mix(X,b[0],w),mix(Y,b[1],w)];});F.part('body',bd);F.part('head',H);eyes(F,H,lid,gz,E2);});
  F2.set(c,id2,1);F2.tint=IRON;F2.part('pump',id);F2.tint=NEAR;F2.part('handP',id);
  const D1=1.065,dn=cl((u-.90)/(D1-.90)),J=F2.D.J,s2=bd(...J.S);lit(c,[[[1380,0,WARM],[1100,520,NONE]],[[1150,1080,NO],[1900,820,COLD]]],x=>{if(u<D1){const F=F2.set(x,id2,1),p=dn*dn;F.tint=NEAR;F.part('armL',arm([J.S,J.E,J.W],s2,-2.4*w1+9*p,2.6*w1-22*p,null,{h:3*w1-30*p,ew:46,hw:40,hw2:30,body:bd,sew:[-20,70]}));return;}
    // the arm that hangs at his side is the one from the full figure, turned over, 1.43 times the size
    const k=1.43,q=cl((u-D1)/.46),e=Math.pow(1-q,2.0),sw=e*1+.05*sin((u-D1)*7)*Math.exp(-(u-D1)*3),A=AN,F=F4.set(x,p=>[1752-(p[0]-345)*k+(s2[0]-J.S[0]),598+(p[1]-540)*k+(s2[1]-J.S[1])],k);F.tint=NEAR;F.part('armN',arm(A,A[0],29*sw+.6*br(t),-92*sw+.8*br(t,-.4),null,{h:-106*sw,ew:52,hw:40,hw2:30}));});
  for(const t0 of[7.35,8.6])drip(c,t,822,716,420,t0,6.5,{grow:.7});
  breath(c,t,7.78,1190,470,-110,-24,1.2,.24);}
// ------------------------------------------------------------------ 4: all yours. ta
function pumpFar(c,x,y,s,ang=0){PU.set(c,q=>[x+(q[0]-1520)*s,y+(q[1]-842)*s],s);PU.tint=IRON;PU.part('body',id);PU.part('handle',(X,Y)=>rot([X,Y],[1580,478],-52*ang));return{sp:[x+(1441-1520)*s,y+(566-842)*s]};}
function s4(c,t){const u=t-9.2,v={cx:1070,cy:740,z:1.6,dim:.12};way.draw(c,t,v);
  c.fillStyle='rgba(10,8,18,.42)';c.beginPath();c.ellipse(820,1064,190,26,0,0,7);c.fill();const P=pumpFar(c,800,1062,2.0);for(const t0 of[11.2])drip(c,t,P.sp[0]-4,P.sp[1]+8,430,t0,5,{grow:.6});
  const lo=T(0,[[1.28,.5,1,.86]])(u),em=V.lip('man',t),talk=V.on('man',t),of=T(.72,[[.05,.4,1,.8],[.48,.28,.86,.8],[.72,.28,1.06,.8]])(u)*(1-lo),dx=146,M=(x,y)=>[x+dx,y+2];
  const L=.4*br(t)+T(-1,[[.35,.4,1.2],[1.3,.5,-.6],[1.75,.4,.8]])(u),bd=(x,y)=>rot([x,y-2.2*br(t)*sm(y,1080,480)],[1060,1080],L*sm(y,1080,520)),hp=[1060,430],hd=T(3,[[.42,.3,-3.2,.8],[.95,.35,1.5],[1.62,.26,6,.8],[1.95,.35,0]])(u)-1.4*em[0],H=(x,y)=>rot([x,y],hp,hd,bd(...hp));
  lit(c,[[[1250,0,WARM],[1050,560,NONE]],[[1000,900,NO],[1640,760,COLD]]],x=>{const F=F3.set(x,q=>M(...q),1);F.tint=NEAR;const A=[[897,525],[772,690],[637,637]],s2=bd(897,525);
    F.part('armR',arm(A,s2,-4+4*of+9*lo,-8*(1-of)*(1-lo)+6*sin(u*9)*0-52*lo,null,{h:-16*(1-of)*(1-lo)-46*lo,ew:44,hw:36,hw2:26,body:bd,sew:[-30,60]}));
    F.part('armL',(X,Y)=>{const b=bd(X,Y),q=rot([X,Y],[1330,540],2.2*sin(u*1.7)+1.5*lo,bd(1330,540)),w=sm(Y,520,700);return[mix(b[0],q[0],w),mix(b[1],q[1],w)];});F.part('body',bd);
    const jw=em[0]*9,HJ=(X,Y)=>{const w=sm(Y,318,392)*sm(Y,300,340);return H(X,Y+jw*w);};F.part('head',HJ);eyes(F,H,S.blink(u,[.30,1.66,2.2]),[T(-.9,[[.02,.1,-.95],[.52,.13,-.55],[.86,.13,-.98],[2.3,.13,-.6]])(u),T(.15,[[.52,.13,.6],[.86,.13,.05],[2.3,.13,.4]])(u)],E3);
    mouth(F,(X,Y)=>H(X,Y+jw*.2),[968,322],[1068,316],{open:em[0],wide:em[1],smile:T(.8,[[1.7,.3,1.2]])(u)},{h:34,lw:5,sag:15});});
  // Des, close to us, from behind
  const n=T(0,[[1.42,.22,1,.8],[1.72,.3,0,.8],[2.02,.2,.45],[2.25,.3,0]])(u),dl=.35*br(t,2),s=1.31,D=(x,y)=>[705+(x-905)*s,165+(y-320)*s];
  lit(c,[[[760,300,'rgba(255,170,84,.20)'],[380,420,NONE]],[[600,700,NO],[60,900,'rgba(8,12,36,.5)']]],x=>{const F=F7.set(x,q=>D(...q),s);F.tint=tn(.86,.82,.84);const b=(X,Y)=>rot([X,Y-3*br(t,2)*sm(Y,1080,700)],[540,1080],dl);F.part('body',b);F.part('head',(X,Y)=>{const q=rot([X,Y],[552,640],T(1,[[.3,.4,-1.5],[1.3,.4,.5]])(u),b(552,640));return[q[0]+6*n,q[1]+26*n*sm(Y,660,400)+((Y-420)*.05)*n];});});
  breath(c,t,10.72,1072,345,-84,-16,1.0,.22);}
// ------------------------------------------------------------------ the man on his feet. M: figure to page is [bx+(x-595)*s, by+(y-1596)*s]
// o: feet {N:[page x, page y, size, lift, tip], F:...}, lean, bob, sway, head, armN/armF (points -> points), farP: the raised arm, lid, gaze, mouth(F,H)
const LEG={N:{H:[482,1000],A:[440,1480],C:[440,1597]},F:{H:[712,1000],A:[706,1462],C:[738,1560]}};
function manW(c,bx,by,s,o){const F=F4.set(c,q=>[bx+(q[0]-595)*s,by+(q[1]-1596)*s],s),B0=[600,1060],bd=(x,y)=>{const q=rot([x,y],B0,(o.lean||0)*sm(y,1040,560));return[q[0]+(o.sway||0),q[1]+(o.bob||0)-(o.sh||0)*sm(y,900,560)];};
  const leg=(k,z)=>{const L=LEG[k],h=bd(...L.H),f=z[2]/1,cx=595+(z[0]-bx)/s,cy=1596+(z[1]-by-z[3])/s,an=[cx-(L.C[0]-L.A[0])*f,cy-(L.C[1]-L.A[1])*f],tip=z[4]||0;
    const boot=(x,y)=>{const Y=y-L.C[1];return[cx+(x-L.C[0])*f,cy+Y*f*(1+.16*tip)-(tip<0?0:0)];},top=boot(...L.A),dn=o.knee||0,kb=z[5]||0;
    const fn=(x,y)=>{const b=bd(x,y),t=(y-L.H[1])/(L.A[1]-L.H[1]),ax=mix(L.H[0],L.A[0],t),w=mix(1,f,cl(t)),q=[mix(h[0],top[0],t)+(x-ax)*w+kb*Math.sin(Math.PI*cl(t)),mix(h[1],top[1],t)],v=sm(y,1010,1230);return[mix(b[0],q[0],v),mix(b[1],q[1],v)];};return{fn,boot};};
  const A=o.feet,LN=leg('N',A.N),LF=leg('F',A.F),first=A.N[1]<A.F[1]?['N','F']:['F','N'];
  const hp=[600,440],H=(x,y)=>rot([x,y],hp,o.head||0,bd(...hp));
  if(!o.farFront&&o.farP)F.part('armP',o.farP(bd));else if(o.armF)F.part('armF',o.armF(bd));
  for(const k of first){F.part('boot'+k,(k==='N'?LN:LF).boot);F.part('leg'+k,(k==='N'?LN:LF).fn);}
  F.part('body',bd);if(!o.lateN)F.part('armN',o.armN(bd));const jw=o.jaw||0;F.part('head',(x,y)=>H(x,y+jw*sm(y,352,430)));eyes(F,H,o.lid||0,o.gaze||[0,0],E4);o.mouth(F,H);if(o.lateN)F.part('armN',o.armN(bd));if(o.farFront&&o.farP)F.part('armP',o.farP(bd));return{bd,H};}
const smile=(k,op=0,wide=0)=>(F,H)=>mouth(F,H,[584,348],[688,353],{open:op,wide,smile:k},{h:40,lw:5.4,sag:17});
// lips pushed out in a whistle
const pucker=(k)=>(F,H)=>{const el=(a,b,x=640,y=362)=>{const Q=[];for(let i=0;i<26;i++){const u=i/26*2*Math.PI;Q.push([x+a*cos(u),y+b*sin(u)]);}return Q;},r=.86+.16*k;F.poly(el(21,19),H,'#c9745c');F.line([...el(21,19).slice(2,12)],H,4);F.line([...el(21,19).slice(15,25)],H,3.4);F.poly(el(8.6*r,9.4*r),H,INK);F.line([[604,350],[610,358],[609,368]],H,4,'#a8563c');F.line([[676,350],[670,358],[672,369]],H,4,'#a8563c');};
const AN=[[345,540],[300,800],[320,1010]],AF=[[822,540],[888,800],[895,990]],AP=[[800,522],[885,730],[1005,662]];
// footfalls anywhere on a floor. list: [time it lands, x across, distance]. -> where the foot is now
const stepAt=(L,t,air=.36)=>{let i=0;while(i+1<L.length&&t>=L[i+1][0])i++;const a=L[i],b=L[i+1];if(!b||t<b[0]-air)return{X:a[1],D:a[2],up:0,tip:b?.5*sm(t,b[0]-air-.16,b[0]-air):0,u:0,land:t-a[0]};const u=cl((t-b[0]+air)/air),e=u*u*(3-2*u);return{X:mix(a[1],b[1],e),D:mix(a[2],b[2],e),up:sin(Math.PI*u),tip:mix(.6,-1,sm(u,.2,.9)),u,land:9};};
// ------------------------------------------------------------------ 5: home, whistling. The camera backs away in front of him, the street goes past
const FDX=+(process.env.FDX||24);let LD=null;const London=()=>LD||(LD=require('./lcast')(V,LS.make('day')));
// his fist on the pump handle, as it is drawn (the handle lies across the fist), small and far away
const farHand=(B,p,at,q,an)=>{const V=B.cfg.arms.hold,f0=[922-V.W[0],778-V.W[1]],w=S.inv('desl',at,...q);let h=20;for(let i=0;i<5;i++){const r=rot(f0,[0,0],h);p.armF={v:'hold',w:[w[0]-r[0],w[1]-r[1]],h,bend:1};B.pose(p);h=B.arm.F.f+18;}};
function farDes(c,v,t){const L=London(),des=L.get('desl'),X=1040,Z=3.72,g=way.at(v,X,Z),s=.45*g[2],q=way.at(v,545,Z+.02),ps=4.05*s,cy=(t-11.2)/1.12,an=.5-.5*cos(cy*2*Math.PI);
  c.fillStyle='rgba(8,8,18,.45)';c.beginPath();c.ellipse(g[0],g[1],150*g[2],17*g[2],0,0,7);c.fill();c.beginPath();c.ellipse(q[0],q[1]-4*g[2],120*g[2],16*g[2],0,0,7);c.fill();
  PU.set(c,p=>[q[0]+(p[0]-1520)*ps,q[1]+(p[1]-846)*ps],ps);PU.tint=tn(.72,.68,.76);PU.part('body',id);const hr=p=>rot(p,[1580,478],-22-14*an),HW=p=>{const h=hr(p);return[q[0]+(h[0]-1520)*ps,q[1]+(h[1]-846)*ps];};PU.part('handle',(x,y)=>hr([x,y]));
  const sp=[q[0]+(1444-1520)*ps,q[1]+(560-846)*ps];if(an<.6)stream(c,t,sp[0],sp[1],sp[0]-1,sp[1]+46*ps,5.5*ps,.9*(1-an));
  des.set(c,p=>p,s);des.tint=tn(.78,.72,.74);des.kettle((x,y)=>[sp[0]+(x-878)*s*.9,sp[1]+4*ps+(y-1010)*s*.9]);
  const at={x:g[0]+FDX*g[2],y:g[1]+2,s,dir:-1},p=L.p('desl',t);p.ket={off:1};const gr=HW([1634,662]),w=S.inv('desl',at,...gr);p.chest=17-13*an;p.hip=5-3*an;p.head=(p.head||0)-6;p.y=(p.y||0)+10;farHand(des,p,at,gr,an);p.face.gaze=[.9,.5];S.put(c,des,'desl',p,at);}
function s5(c,t){const u=t-11.7,VZ=.50,tz=1.30-VZ*u,v={cx:985,cy:592,z:1,tz,dim:.05};way.draw(c,t,v,{mist:.8});farDes(c,v,t);
  // where he is: a steady walk towards us and a little to our right
  const Dm=1.36,PX=q=>-470+100*(q),PZ=q=>(1.16-VZ*q)+Dm-.02*q,fall=k=>-.34+.5*k,F={N:[],F:[]};for(let k=-1;k<7;k++){const T0=fall(k),q=T0+.27;F[k%2?'N':'F'].push([T0,PX(q)+(k%2?-66:66),PZ(q)]);}
  const m=way.at(v,PX(u),PZ(u)),sc=.61*m[2],ft=k=>{const z=stepAt(F[k],u,.40),g=way.at(v,z.X,z.D);return[g[0],g[1],g[2]/m[2],z.up*52*sc,z.tip,(k==='N'?-9:9)*z.up];};
  const ph=(u+.34)/.5*Math.PI,sw=cos(ph);   // +1: his far (our right) foot has just landed in front
  const bob=-9+13*Math.abs(cos(ph-.25)),sway=9*sin(ph-.2),wh=.5+.5*sin(t*13)*sm(u,.05,.2);
  const sh=(X,Y,w,a)=>{c.fillStyle='rgba(8,8,18,'+a+')';c.beginPath();c.ellipse(X,Y,w,w*.17,0,0,7);c.fill();};sh(m[0]-26,m[1]-2,300*sc,.40);
  const N_=bd=>{const f=.5+.5*sw,q=-sw;return arm(AN,bd(...AN[0]),2+6*q,-5+13*q,null,{h:-5+16*q,ew:44,body:bd,sew:[-30,60]});},F_=bd=>arm(AF,bd(...AF[0]),-2-6*sw,5-13*sw,null,{h:5-16*sw,ew:44,body:bd,sew:[-30,60]});
  lit(c,[[[1230,330,WARM],[860,420,NONE]],[[760,900,NO],[430,640,COLD]]],x=>{F4.tint=NEAR;manW(x,m[0],m[1],sc,{feet:{N:ft('N'),F:ft('F')},lean:1.1*sin(ph-.3),bob,sway,head:-2+1.6*sin(ph*1+.4)+2.2*sin(t*6.2)*.5,armN:N_,armF:F_,lid:S.blink(t,[12.35,13.6]),gaze:[T(.35,[[.7,.14,-.15],[1.5,.14,.5]])(u),T(-.1,[[.7,.14,-.35],[1.5,.14,0]])(u)],mouth:u<2.17?pucker(wh):smile(.7)});});
  const hx=m[0]+(660-595)*sc,hy=m[1]+(362-1596)*sc;for(const b0 of[11.80,12.45,13.1])breath(c,t,b0,hx+30,hy,58,-22,.55,.20);}
// ------------------------------------------------------------------ 6: his hall. He shuts the night out
const HD=265,HAT=(X,d)=>[1000+(X-1000)/d,530+HD/d,.296/d];
const leafAt=(a,U,w)=>{const X=850+258*U*cos(a*S.R),d=1-258*U*sin(a*S.R)/900;return[1000+(X-1000)/d,530+(290+505*w-530)/d,d];};
function coatSway(t){const u=t-15.64;return{a:u>0?3.4*Math.exp(-u*1.15)*sin(u*5.4):0,b:u>0?6.2*Math.exp(-u*.9)*sin(u*4.6+.3):0,k:u>0?5*Math.exp(-u*1.1)*sin(u*6.6):0};}
function hallPart(c,k,px,py,a,len){for(const [col,Q]of HALL.L[k]){c.fillStyle=HALL.tint(col);c.beginPath();for(const f of Q){for(let i=0;i<f.length;i+=4){const w=sm(f[i+1],py,py+len),q=rot([f[i],f[i+1]],[px,py],a*w*(.55+.45*w));i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]);}c.closePath();}c.fill('evenodd');}}
function s6(c,t){const u=t-14.0,SHUT=1.64,a=u<SHUT?mix(50,0,(q=>q<0?0:q*q*(2.2-1.2*q))(cl((u-.42)/(SHUT-.42)))):0,cl_=1-a/50,k=c_=>c_;
  HALL.tint=tn(1.16,1.12,1.10);const st=S.createCanvas,lay=(n)=>LS.still(HALL,c,n,x=>HALL.layer(x,n,0));
  if(a>0){HALL.layer(c,'out',0);O.glow(c,t,1072,430,.34);O.flame(c,t,1072,433,.62);for(let i=0;i<3;i++){c.fillStyle='rgba(150,172,212,.10)';puff(c,850+((t*22+i*150)%360)-50,620+20*i,170,30,t*.4+i*2);}}
  else{c.fillStyle='#0a0c14';c.fillRect(840,280,280,530);}
  lay('room');
  // the light from the street lies on the boards only while the door is open
  if(cl_>0)for(let i=0;i<4;i++){const g=c.createLinearGradient(0,800,0,1080);g.addColorStop(0,'rgba(10,11,19,'+.20*cl_+')');g.addColorStop(1,'rgba(10,11,19,'+.055*cl_+')');c.fillStyle=g;const q=i*9;c.beginPath();c.moveTo(806+q,797);c.lineTo(1122-q,797);c.lineTo(1258-q*3,1080);c.lineTo(640+q*3,1080);c.closePath();c.fill();}
  // the leaf
  const sh=mix(.62,.80,sm(a,60,0)),TT=S.tinter([sh,sh*.97,sh*1.06]);{const D=(x,y)=>{const q=leafAt(a,(x-248)/752,(y-118)/1672);return[q[0],q[1]];},n=(U,w)=>leafAt(a,U,w),e0=n(1,0),e1=n(1,1);if(a>1){const o=11*sin(a*S.R)/e0[2],dy=6*cos(a*S.R);poly(c,[[e0[0]-1,e0[1]-3],[e0[0]+o+4,e0[1]+dy-1],[e1[0]+o+4,e1[1]-dy+2],[e1[0]-1,e1[1]+4]],INK);poly(c,[[e0[0],e0[1]],[e0[0]+o,e0[1]+dy+2],[e1[0]+o,e1[1]-dy-2],[e1[0],e1[1]]],'#3d2c20');}
    c.fillStyle='rgba(0,0,0,.35)';const f0=n(0,1),f1=n(1,1);c.beginPath();c.moveTo(f0[0],f0[1]);c.lineTo(f1[0],f1[1]);c.lineTo(f1[0]-30,f1[1]+16/f1[2]);c.lineTo(f0[0]-10,f0[1]+5);c.fill();
    F9.set(c,q=>D(q[0],q[1]),.34);F9.tint=TT;F9.part('door',id);
    if(a>0&&a<30||u>SHUT){c.strokeStyle=INK;c.lineWidth=3;c.strokeRect(850,290,258,505);}}
  const W=coatSway(t),air=.4*sin(t*1.1)*(a>0?1:.3);hallPart(c,'kid',618,330,W.k+air,150);hallPart(c,'shawl',524,276,W.b+air*1.4,380);hallPart(c,'coat',415,240,W.a+air*.7,460);
  // dust shaken off the lintel
  if(u>SHUT)for(let i=0;i<16;i++){const d=u-SHUT-.02*(i%5),x=856+16.4*i+10*sin(i*3+t*2),y=286+58*d*(1+.5*sin(i*2.1))+30*d*d;if(d>0&&d<2.6&&y<790){c.fillStyle='rgba(206,190,160,'+.55*(1-d/2.6)+')';c.beginPath();c.arc(x,y,1.1+.6*(i%3),0,7);c.fill();}}
  // him: two steps after the door, a breath, then three steps towards us
  const pg=(T0,x,d)=>[T0,1000+(x-1000)*d,d],Sx={N:[pg(-1,738,.75),pg(1.02,792,.80),pg(2.42,800,.71),pg(3.22,858,.605),pg(3.98,884,.565)],F:[pg(-1,858,.765),pg(.62,905,.80),pg(1.44,925,.83),pg(2.82,968,.655),pg(3.60,1040,.575)]},fN=stepAt(Sx.N,u,.34),fF=stepAt(Sx.F,u,.34);
  const avg=(i)=>{let s_=0,n=0;for(let j=-4;j<=4;j++){const x=stepAt(Sx.N,u+j*.06,.34),y=stepAt(Sx.F,u+j*.06,.34);s_+=i?(x.D+y.D)/2:(x.X+y.X)/2;n++;}return s_/n;},mX=avg(0),mD=avg(1)-.004,m=HAT(mX,mD),s=m[2];
  const ft=(z,k)=>{const g=HAT(z.X,z.D);return[g[0],g[1],g[2]/s,z.up*44*s,z.tip,(k==='N'?-8:8)*z.up];};
  const walk=Math.max(sm(u,2.05,2.25)*(1-sm(u,3.85,4.1)),0),bob=6*(fN.up+fF.up)*-1+4+2.4*br(t);
  const push=1-sm(u,SHUT+.18,SHUT+.62),dw=leafAt(a,mix(.74,.78,cl_),mix(.44,.47,cl_)),want=[595+(dw[0]-m[0])/s,1596+(dw[1]-m[1])/s];
  const lean=T(4.0,[[.40,.8,6.5,.9],[1.62,.22,4.2],[1.95,.5,-1.4],[2.4,.5,1],[4.0,.5,-.8]])(u)+.5*br(t)+.9*sin((u-2.05)*7.6)*walk,hd=T(5,[[.7,.6,7],[1.66,.16,3],[1.95,.4,-5],[2.4,.4,0],[3.6,.4,3],[4.35,.5,-3.5],[5.05,.3,5,.8],[5.65,.4,-1]])(u)+.6*br(t,-.5);
  const farP=bd=>{const s2=bd(...AP[0]),rest=[s2[0]+118,s2[1]+405];return limb(AP,s2,[want[0]-74,want[1]+66],null,{h:0,ew:40,body:bd,sew:[-30,50],bend:undefined});};
  const pat=T(0,[[2.95,.5,1,.86]])(u),pt=[3.62,4.0,4.4].reduce((q,x)=>q+Math.exp(-(((u-x)/.085)**2)),0),rub=sm(u,4.75,4.95)*0;
  const Nn=bd=>{const s2=bd(...AN[0]);if(pat<.004)return arm(AN,s2,-2*walk*sin(u*7.6)+.6*br(t),-3-6*walk*sin(u*7.6-.4),null,{h:-3,ew:44,body:bd,sew:[-30,60]});const w0=bd(330,1008),w1=bd(520-10*pt,858+4*pt+5*sin(u*2.2)*(u>4.9?1:0));return limb(AN,s2,[mix(w0[0],w1[0],pat)-60*sin(Math.PI*cl(pat)),mix(w0[1],w1[1],pat)],null,{h:-86*pat+5*pt,ew:44,hw:34,hw2:20,body:bd,sew:[-30,60],bend:1});};
  // the arm that pushed comes down: in the middle of the drop the hanging arm takes over
  const Fh=bd=>{const e=Math.pow(1-cl((u-SHUT-.36)/.5),2);return arm(AF,bd(...AF[0]),-2-16*e+3*walk*sin(u*7.6),4-62*e+6*walk*sin(u*7.6-.4),null,{h:4-66*e,ew:44,hw:34,hw2:20,body:bd,sew:[-30,60]});},up=u<SHUT+.36;
  const Pd=bd=>{const s2=bd(...AP[0]),d=sm(u,SHUT+.20,SHUT+.40),k=limb(AP,s2,[want[0]-74,want[1]+66],null,{h:0,ew:40,body:bd,sew:[-30,50]});if(d<=0)return k;const w=k.W,to=[s2[0]+190,s2[1]+300];return limb(AP,s2,[mix(w[0],to[0],d),mix(w[1],to[1],d)],null,{h:46*d,ew:40,body:bd,sew:[-30,50]});};
  const lid=Math.max(S.blink(t,[14.5,16.05,17.55,19.62]),T(0,[[1.72,.2,.95,.95],[2.2,.2,0,.95],[4.2,.25,.9,.95],[4.86,.18,0,.95]])(u)),gz=[T(.95,[[1.9,.2,.3],[2.5,.16,.0],[5.0,.14,-.25],[5.62,.16,.05]])(u),T(.05,[[2.5,.16,.05],[5.0,.14,.85],[5.62,.16,-.05]])(u)];
  c.fillStyle='rgba(4,4,10,.5)';c.beginPath();c.ellipse(m[0],m[1]-4,330*s,52*s,0,0,7);c.fill();
  lit(c,[[[mix(1010,300,cl_),500,mix(1,0,cl_)>.02?'rgba(120,160,220,'+.26*(1-cl_)+')':NO],[760,560,'rgba(120,160,220,0)']],[[620,500,'rgba(255,196,120,.10)'],[1000,560,'rgba(8,10,26,'+mix(.16,.34,cl_)+')']]],x=>{F4.tint=tn(.88,.84,.92);manW(x,m[0],m[1],s,{feet:{N:ft(fN,'N'),F:ft(fF,'F')},lean,bob,sway:6*walk*sin(u*7.6),head:hd,armN:Nn,...(up?{farP:Pd}:{armF:Fh}),lateN:pat>.3,lid,gaze:gz,mouth:smile(T(.45,[[1.75,.4,.8],[4.2,.4,1.15],[5.05,.25,-.15],[5.65,.4,.7]])(u))});});
  breath(c,t,15.98,m[0]+92*s,m[1]-1228*s,60,-20,.6,.22);
  lay('table');c.fillStyle='rgba(6,7,16,'+.16*cl_+')';c.fillRect(0,0,1920,1080);}
// ------------------------------------------------------------------ the copper door, standing open in the street, home light coming out
function pod(c,t,X,Y,s,yb){const M=(x,y)=>[X+(x-785)*s,y<1040?Y+(y-385)*s:mix(Y+(1040-385)*s,yb,(y-1040)/38)];const f=.9+.1*sin(t*2.1)+.04*sin(t*7);
  const G=(x,y,r,a)=>{const g=c.createRadialGradient(x,y,r*.1,x,y,r);g.addColorStop(0,'rgba(255,226,150,'+a*f+')');g.addColorStop(1,'rgba(255,200,110,0)');c.save();c.globalCompositeOperation='lighter';c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);c.restore();};
  G(X+10*s,Y+420*s,760*s,.30);poly(c,[[X-190*s,yb-6],[X+215*s,yb-6],[X+330*s,yb+150*s],[X-420*s,yb+150*s]],'rgba(255,214,130,'+.34*f+')');
  F9.set(c,q=>M(...q),s);F9.tint=tn(.96,.90,.84);F9.part('pod',id);const T0=M(498,1078),T1=M(1078,1078);poly(c,[[T0[0]-4,yb-7],[T1[0]+4,yb-7],[T1[0]+8,yb+9],[T0[0]-8,yb+9]],INK);poly(c,[[T0[0],yb-3],[T1[0],yb-3],[T1[0]+3,yb+5],[T0[0]-3,yb+5]],'#a2683f');
  // the light inside moves like light in water
  c.save();c.beginPath();const D=[[601,1078],[601,660],[612,590],[650,520],[710,490],[880,482],[950,500],[985,545],[997,610],[997,1078]];D.forEach((q,i)=>{const p=M(...q);i?c.lineTo(...p):c.moveTo(...p);});c.clip();for(let i=0;i<4;i++){const u=((t*.16+i*.25)%1),x=X+(-330+760*u)*s;c.fillStyle='rgba(255,255,244,'+.30*sin(u*Math.PI)+')';c.beginPath();c.moveTo(x,Y);c.lineTo(x+90*s,Y);c.lineTo(x-60*s,yb);c.lineTo(x-190*s,yb);c.fill();}c.restore();}
// ------------------------------------------------------------------ 7: Des, who is from 2026
function s7(c,t){const u=t-20.2,v={cx:1000,cy:734,z:1.6,dim:.16};way.draw(c,t,v);pod(c,t,1772,34,.55,716);
  const PV=[1012,405],P=1.12,q=((u-.10)/P),a=u<.1?-6.5:-6.5+13.5*(.5-.5*cos(q*2*Math.PI)),dw=(.5-.5*cos(q*2*Math.PI)),vel=u<.1?0:sin(q*2*Math.PI),LV=(x,y)=>rot([x,y],PV,a);
  const lean=-2.0+3.6*dw+.3*br(t),B0=[1690,1080],bd=(x,y)=>{const w=sm(y,1050,560),r=rot([x,y],B0,-lean*w);return[r[0],r[1]+7*dw*sm(y,1080,700)];};
  const hp=[1560,470],hd=T(0,[[.5,.4,-2],[2.75,.4,-4.5,.8],[3.6,.5,1],[4.6,.4,-1]])(u)+1.8*dw,H=(x,y)=>rot([x,y],hp,hd,bd(...hp));
  // water comes with each push down, slows, and starts again
  const ph=((u-.12)/P)%1,j=Math.floor((u-.12)/P),f=u<.12?0:Math.max(j>0?.30:0,sm(ph,.04,.22)*(1-.70*sm(ph,.42,.95))),full=cl((t-20.5)/4.9);
  const ka=1.1*sin(t*2.3)+.8*f*sin(t*9),kd=5*full+2.5*f,HK=[500,498],K=(x,y)=>{const r=rot([x,y],HK,ka);return[r[0],r[1]+kd];};
  c.fillStyle='rgba(8,8,18,.45)';c.beginPath();c.ellipse(830,1090,260,34,0,0,7);c.fill();
  F5.set(c,id2,1);F5.tint=IRON;F5.part('pump',id);
  // the kettle hangs from the spout by its wire
  F5.tint=tn(.94,.92,.94);F5.part('kettle',K);const eO=(A_,B_,dy=0)=>{const Q=[];for(let i=0;i<32;i++){const z=i/32*2*Math.PI;Q.push([473+A_*cos(z),783+dy+B_*sin(z)]);}return Q;};F5.poly(eO(80,14),K,'#0f2f36');F5.within(eO(80,14),K,()=>{const y=mix(16,-2,full);F5.poly(eO(78,12,y),K,'#6fa6ba');F5.poly(eO(70,9,y-1),K,'#9fc3d6');for(let i=0;i<2;i++){const z=(t*1.9+i*.5)%1,r=8+56*z;F5.line(eO(r,r*.16,y-1).concat([[473+r,783+y-1]]),K,2.6*(1-z),'#eaf6fa');}});F5.line(eO(80,14).slice(16,32),K,3.4);
  const mth=[470,664],hit=K(471,784+mix(12,-3,full));if(f>.02){stream(c,t,mth[0],mth[1],hit[0],hit[1],17,f,{head:j===0?cl((ph*P)/.12):1});c.save();c.beginPath();const o1=K(393,740),o2=K(553,740);c.rect(o1[0],600,o2[0]-o1[0],hit[1]-590);c.clip();splash(c,t,hit[0],hit[1]-1,f,.62,7);c.restore();}
  // front lip of the kettle over the foot of the stream
  F5.line(eO(80,14).slice(0,17),K,5);
  wire(F5,[[366,802],[368,770],[350,722],[345,668],[360,606],[398,546],[446,508],[502,496],[556,510],[596,556],[611,618],[606,690],[590,740],[580,772],[580,802]],K);
  F5.tint=IRON;F5.within([[440,460],[486,460],[490,500],[470,530],[446,520]],id,()=>F5.part('pump',id));
  lit(c,[[[1900,300,'rgba(255,206,120,.34)'],[1560,420,'rgba(255,206,120,0)']],[[1500,900,NO],[1300,300,'rgba(12,18,52,.16)']]],x=>{const F=F5.set(x,id2,1);F.tint=NEAR;F.part('body',bd);F.part('head',H);
    eyes(F,H,Math.max(.03,S.blink(u,[.9,2.62,4.3])),[T(-.7,[[.55,.14,-.95],[2.72,.14,.1],[3.35,.14,-.9]])(u),T(.55,[[.55,.14,.35],[2.72,.14,-.4],[3.35,.14,.75]])(u)],E5);F.tint=IRON;F.part('lever',LV);F.tint=NEAR;
    const S1=[1425,575],E1_=[1418,785],W1=[1296,790];F.part('armF',limb([S1,E1_,W1],bd(...S1),LV(...W1),LV,{ew:40,hw:44,hw2:14,body:bd,sew:[-30,80]}));
    const S3=[1712,570],E3_=[1672,792],W3=[1446,852];F.part('armN',limb([S3,E3_,W3],bd(...S3),LV(...W3),LV,{ew:46,hw:60,hw2:16,body:bd,sew:[-20,90]}));});
  F5.set(c,id2,1);F5.tint=IRON;F5.poly([],id,INK);{const el=(r,col)=>{c.fillStyle=F5.tint(col);c.beginPath();c.arc(PV[0],PV[1],r,0,7);c.fill();};}
}
// ------------------------------------------------------------------ 8: he smells the kettle. Lovely
function s8(c,t){const u=t-25.5,v={cx:1088,cy:734,z:1.6,dim:.16};way.draw(c,t,v);pod(c,t,1640,34,.55,716);
  const up=T(0,[[1.34,.42,1,.86],[2.92,.5,.12,.86]])(u),sn=sm(u,1.76,2.1)*(1-sm(u,2.2,2.5)),ex=V.lip('des',t)[0];
  lit(c,[[[1760,300,'rgba(255,206,120,.26)'],[1120,420,'rgba(255,206,120,0)']],[[1000,900,NO],[560,500,COLD]]],x=>{F6.tint=NEAR;desK(x,(X,Y)=>[X-150,Y+4],1,{k:[44*up,-80*up+3*br(t,-.6),-4*up],lean:T(0,[[1.3,.5,3.2],[2.44,.45,.4],[2.95,.5,0]])(u)+.4*br(t),head:T(6,[[.45,.4,9],[1.34,.46,14,.9],[2.42,.42,-3],[3.0,.5,2]])(u)-1.5*ex,lid:Math.max(S.blink(u,[.62]),T(.06,[[1.55,.2,1,.95],[2.98,.22,.04,.95]])(u)),gaze:[T(.75,[[3.05,.14,.6]])(u),T(.95,[[3.05,.14,.1]])(u)],op:ex*.9,slosh:1.5*sin(t*7)*Math.exp(-Math.max(0,u-1.9)*2),over:0});});
  // the spout, close to us
  const s=1.5,M=q=>[540+(q[0]-810)*s,735+(q[1]-690)*s];c.save();F1.set(c,M,s);F1.tint=tn(.62,.60,.72);F1.part('pump',id);c.restore();
  for(const t0 of[25.75,26.85,27.95,29.05]){const e=drip(c,t,520,768,420,t0,11,{grow:.8});}
  breath(c,t,28.32,865,322,96,-22,1.1,.26);}
// ------------------------------------------------------------------ 9: the title
function s9(c,t){const u=t-29.4,tx=mix(-60,60,cl(u/5)),v={cx:1000,cy:640,z:1.3,tx,dim:.30};way.draw(c,t,v,{lamp:false,mist:1.5});
  const px=1044-tx*.55,lx=1400-tx*.95,by=1040,ps=1.17;
  // the gutter: a puddle that takes the lamplight and every drip
  const pud=(k,col)=>{c.fillStyle=col;c.beginPath();for(let i=0;i<=40;i++){const a=i/40*2*Math.PI,r=1+.10*sin(a*3+1)+.06*sin(a*5+2);c.lineTo(px-96+190*k*r*cos(a),by+14+25*k*r*sin(a));}c.fill();};pud(1,'rgba(16,18,34,.85)');pud(.96,'#2c3b58');pud(.70,'#3a4e70');
  c.save();c.beginPath();c.ellipse(px-96,by+14,184,23,0,0,7);c.clip();for(let i=0;i<5;i++){const w=(26+14*sin(i*2+t*2.3))*(1+.2*sin(t*5+i));c.fillStyle='rgba(255,196,104,'+(.26+.10*flick(t,i))+')';c.beginPath();c.ellipse(px+22+8*sin(t*1.7+i),by-2+8*i,w,2.6,0,0,7);c.fill();}c.restore();
  c.fillStyle='rgba(6,8,18,.5)';c.beginPath();c.ellipse(px+22,by+2,120,17,0,0,7);c.fill();
  const P=pumpFar(c,px,by,ps),sx=P.sp[0]-3,sy=P.sp[1]+4,gy=by+12;for(const t0 of[29.05,30.35,31.7,33.05]){const e=drip(c,t,sx,sy,gy-sy-4,t0,5.4,{grow:.9});rings(c,t,sx,gy,e,1.05);}
  // the lamp stands in front, by itself
  const ls=2.5;c.fillStyle='rgba(6,8,18,.5)';c.beginPath();c.ellipse(lx,by+34,96,15,0,0,7);c.fill();c.save();c.translate(lx-1182*ls,by+36-745*ls);c.scale(ls,ls);way.paint(c,'lamp',{});c.restore();const ly=by+36-(745-424)*ls;O.glow(c,t,lx,ly,2.3,.95);O.flame(c,t,lx,ly+10,2.35);O.moths(c,t,lx,ly-10,1.7,5);
  c.fillStyle='rgba(118,142,184,.10)';for(let i=0;i<3;i++)puff(c,((t*(30+9*i)+i*900)%2900)-500,985+36*i,620,46,t*.4+i*2);
  // words
  const w=(txt,y,sz,col,t0,sp=0)=>{const a=sm(t,t0,t0+.55)*(1-sm(t,33.3,34.0));if(a<=0)return;c.globalAlpha=a;c.font=sz+'px FELL';c.textAlign='center';c.letterSpacing=sp+'px';c.fillStyle='rgba(0,0,0,.6)';c.fillText(txt,770+3,y+4+10*(1-sm(t,t0,t0+.7)));c.fillStyle=col;c.fillText(txt,770,y+10*(1-sm(t,t0,t0+.7)));c.globalAlpha=1;c.letterSpacing='0px';};
  w('Des & Mate',236,58,'#d9a94e',29.85,1);w('THE BEST WATER',362,110,'#f4ead4',30.4,2);w('IN LONDON',474,110,'#f4ead4',30.95,2);
  c.fillStyle='rgba(0,0,0,'+sm(t,32.95,34.3)+')';c.fillRect(0,0,1920,1080);}
module.exports={END,C,frame(c,t){c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.fillStyle='#0b0f1c';c.fillRect(0,0,1920,1080);[s1,s2,s3,s4,s5,s6,s7,s8,s9][shot(t)](c,t);c.setTransform(1,0,0,1,0,0);},init(){}};
if(require.main===module)S.run(module.exports);
