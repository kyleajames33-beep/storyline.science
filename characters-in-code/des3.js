const R=require('./rig3');const {D,cl,mix,sm,add,sub,mul,dot,len,nor,crs,lerp,frame,ring,table,disc,ball,curve,ik,INK}=R;
const {HP,hand,inkHand,fillHand,SK,SS}=require('./hand3');
const C={hat:'#c9a469',hatS:'#a9834c',under:'#8b6b43',band:'#51423c',hair:'#a19993',hairS:'#7f7874',brow:'#544a48',shirt:'#77848f',shirtS:'#626d78',shorts:'#c4a574',shortsS:'#a4845a',belt:'#76452f',beltS:'#5c3524',buckle:'#b9b4ab',sock:'#bdb5ad',sockS:'#9b938c',boot:'#b0692f',bootS:'#8a4e22',sole:'#5e4233',el:'#4e3b34',dirt:'#8a5a37',mouth:'#5a1f1c',teeth:'#f6efe2',tongue:'#d9705f',white:'#fbf8f0'};
const TORSO=table([[-414,57,40,-37],[-450,58,42,-37],[-500,60,43,-39],[-550,65,44,-41],[-585,69,40,-40],[-608,62,33,-34],[-628,44,27,-29],[-646,29,25,-26]].reverse().map(r=>r));
const HEAD=table([[-92,46,42,-48],[-70,50,47,-53],[-46,51,50,-55],[-20,48,47,-54],[4,48,47,-47],[24,46,50,-32],[44,42,54,-12],[60,37,56,4],[72,31,55,12],[80,23,49,18],[84,13,42,24]]);
const REST={x:0,z:0,drop:0,yaw:35,hipRoll:0,hipPitch:0,chest:{yaw:0,pitch:0,roll:0},shL:0,shR:0,head:{yaw:45,pitch:0,roll:0},
 L:{f:[0,0,0],yaw:0,pitch:0},Rf:null,face:{lid:.24,low:0,gaze:[0,0],brow:0,worry:.35,open:0,smile:.4,jaw:0,chew:0},drag:[0,0],hatLag:0};
function des(pen,p,o={}){
  const c=pen.c,th=p.yaw,near=Math.sin(th*D)>=0?'R':'L',far=near==='R'?'L':'R',sg={L:1,R:-1};
  const HF=frame([p.x,-398+p.drop,p.z],th,p.hipPitch,p.hipRoll),hip=v=>HF.at([v[0],v[1]+398,v[2]]);
  const CB=hip([0,-470,0]);const CF=frame(CB,th+p.chest.yaw,p.hipPitch*.4+p.chest.pitch,p.hipRoll*.3+p.chest.roll),che=v=>CF.at([v[0],v[1]+470,v[2]]);
  const body=v=>{const w=sm(-v[1],420,560);return lerp(hip(v),che(v),w);};
  const NK=che([0,-644,2]);const h=p.head,HD=frame(add(NK,frame([0,0,0],mix(th+p.chest.yaw,h.yaw,.5),h.pitch*.55+p.chest.pitch*.5,h.roll*.5+p.chest.roll*.5).dir([0,-68,10])),h.yaw,h.pitch,h.roll);
  const J={HF,CF,HD,near,far};
  // ---------------- legs
  const leg=(k,from=.35)=>{const s=sg[k],F=p.feet[k],hj=hip([s*29,-386,0]),FF=frame([0,0,0],F.yaw,F.pitch,0),toe=add(F.p,FF.dir([0,0,0]));   // F.p: the ground point under the ankle
    // lifting the heel turns the foot about the ball of the foot
    const piv=[0,0,62*(F.pitch>0?1:-.45)],flat=frame([0,0,0],F.yaw,0,0),B=add(F.p,flat.dir(piv)),AN=add(B,FF.dir([-piv[0],-70,-piv[2]])),foot=v=>add(B,FF.dir([v[0],v[1],v[2]-piv[2]]));
    const kd=nor(add(frame([0,0,0],mix(th,F.yaw,.5),0,0).dir([s*.12,0,1]),[0,-.1,0]));const [KN,A2]=ik(hj,AN,168,152,kd);J['knee'+k]=KN;J['hip'+k]=hj;
    const sh=nor(sub(A2,KN)),tg=nor(sub(KN,hj));
    const skinH=pen.loft([from>.5?disc(lerp(hj,KN,from),tg,21.5,18):ball(lerp(hj,KN,from),24),ball(lerp(hj,KN,.74),20.5),ball(lerp(hj,KN,.9),19),ball(KN,20),ball(lerp(KN,A2,.14),18.5),ball(add(lerp(KN,A2,.36),mul(kd,-3)),20),ball(lerp(KN,A2,.62),17.5),ball(lerp(KN,A2,.86),14.5)]);
    pen.shape(skinH,SK,SS,9);
    {const q=KN,u=nor(crs(tg,kd));for(const i of[-1,1]){const a=add(q,add(mul(kd,19),add(mul(u,i*7),mul(sh,-7))));if(kd[2]>-.35)pen.line(curve([a,add(a,add(mul(sh,9),mul(u,-i*2.5))),add(a,add(mul(sh,15),mul(u,-i*6)))],5),.5);}}
    // sock, bunched
    const up=mul(sh,-1),S0=lerp(KN,A2,.985);const so=pen.loft([[0,20],[7,23.5],[13,20.5],[20,24],[27,20.5],[33,23.5],[40,21],[44,19]].map(([q,r])=>disc(add(S0,mul(up,q+18)),up,r,14)));pen.shape(so,C.sock,C.sockS,7);
    for(const q of[3,16])pen.line(curve(disc(add(S0,mul(up,q+28)),up,21.4,14).filter(v=>v[2]>S0[2]+up[2]*(q+28)-1).sort((a,b)=>a[0]-b[0]),3),.5);
    const bt=table([[-108,22,25,-26],[-86,20.5,23,-24],[-62,22,30,-27],[-50,27,54,-30],[-36,32,80,-33],[-22,33.5,91,-34],[-13,33,93,-35]]);const rr=[];for(let y=-108;y<=-13;y+=7.9)rr.push(ring(y,...bt(y),2.5,20).map(foot));
    const so2=pen.loft([ring(-15,35,97,-37,2.7).map(foot),ring(0,35,97,-37,2.7).map(foot)]);pen.ink(so2);pen.shape(pen.loft(rr),C.boot,C.bootS,10);pen.ink(so2,.55);pen.fill(so2,C.sole);
    // elastic sides
    for(const e of[-1,1]){const nz=FF.dir([e,0,0])[2];if(nz>.12){const P=[[-106,-9],[-106,8],[-70,9],[-46,5],[-42,-1],[-50,-8],[-72,-10]].map(([y,b])=>foot([e*(bt(y)[0]+.3),y,b]));const H=[pen.P(curve(P.concat([P[0]]),4))];pen.fill(H,C.el);pen.line(H[0],.5,{even:1});}}
    return{hj,KN,kd,tg};};
  const pel=()=>{const H=[];for(const y of[-426,-412,-396,-380,-368])H.push(ring(y,...[[-426,57,40,-38],[-412,60,43,-41],[-396,62,43,-43],[-380,62,42,-42],[-368,60,39,-39]].find(q=>q[0]===y).slice(1)).map(hip));return pen.loft(H);};
  const shLeg=(k,g)=>{const s=sg[k],u=g.tg,fwd=nor(sub(g.kd,mul(u,dot(g.kd,u)))),sd=crs(u,fwd),out=[];for(const [q,w,f]of[[-6,33,38],[25,36,41],[60,38,42],[96,40.5,43],[108,41,43]]){const m=add(g.hj,mul(u,q)),r=[];for(let i=0;i<18;i++){const t=i/18*2*Math.PI;r.push(add(m,add(mul(sd,w*Math.sin(t)),mul(fwd,f*Math.cos(t)-1))));}out.push(r);}return{H:pen.loft(out),hem:q=>{const m=add(g.hj,mul(u,q)),r=[];for(let i=0;i<=24;i++){const t=i/24*2*Math.PI;r.push(add(m,add(mul(sd,41*Math.sin(t)),mul(fwd,43*Math.cos(t)-1))));}return r;}};};
  const front=(P,z0)=>{let best=[],cur=[];for(const v of P.concat(P)){if(v[2]>=z0)cur.push(v);else{if(cur.length>best.length)best=cur;cur=[];}if(cur.length>P.length)break;}return cur.length>best.length?cur:best;};
  const hemline=(S,q)=>{const P=S.hem(q),z=P.reduce((a,v)=>a+v[2],0)/P.length,f=front(P,z);if(f.length>3)pen.line(f,.55,{t:.05});};
  const gF=leg(far),gN=leg(near),sF=shLeg(far,gF),sN=shLeg(near,gN),pH=pel(),all=pH.concat(sN.H),every=all.concat(sF.H);
  pen.ink(every);pen.fill(every,C.shorts,C.shortsS,12);pen.within(sF.H,()=>{hemline(sF,96);const y=pen.cam.pt(hip([0,-352,0]))[1];pen.within([[[-9999,y],[9999,y],[9999,y+9999],[-9999,y+9999]]],()=>pen.ink(sN.H,.9));});
  pen.fill(sN.H,C.shorts,C.shortsS,12);pen.within(pH,()=>pen.fill(every,C.shorts,C.shortsS,12));
  pen.within(all,()=>{hemline(sN,96);                // pocket, fly, dirt
    const hp=(a,y,b)=>hip([a,y,b]);const onH=(phi,y)=>{const q=ring(y,62,43,-42,2.3,72),i=Math.round(((phi+360)%360)/5)%72;return hip(q[i]);};
    if(HF.dir([Math.sin(28*D),0,Math.cos(28*D)])[2]>.1)pen.line(curve([onH(8,-408),onH(9,-385),onH(4,-352),hip([0,-338,30])],6),.5);
    for(const e of[-1,1])if(HF.dir([e*.8,0,.6])[2]>.15)pen.line(curve([onH(e*38,-410),onH(e*44,-392),onH(e*66,-372),onH(e*80,-366)],6),.5);
    if(o.dirt!==false)for(const k of['L','R']){const g=k===near?gN:gF,s=sg[k];if(HF.dir([s*.75,0,.6])[2]<0&&k!==near)continue;}
  });
  for(const k of[far,near]){const g=k===near?gN:gF,S_=k===near?sN:sF;if(g.tg[2]>.085&&g.tg[1]>0){const op=[R.hull(pen.P(S_.hem(108)))];pen.ink(op,.7);pen.fill(op,'#7a6040');leg(k,.645);}}
  if(o.prints)o.prints(pen,{hip,gN,gF,sN,sF,near,far,all});
  // ---------------- arms worked out first
  const arm=k=>{const s=sg[k],H=p.hands[k],SJ=che([s*(63+(H.reach||0)),-596-(k==='L'?p.shL:p.shR),-2+(H.fwd||0)]);const pole=H.pole?nor(H.pole):nor(frame([0,0,0],th+p.chest.yaw,0,0).dir([s*.55,.75,-.8]));const [E,W]=ik(SJ,H.w,116,112,pole);J['sh'+k]=SJ;J['el'+k]=E;J['wr'+k]=W;
    const hd=hand(pen,W,H.d||sub(W,E),H.n||[0,0,1],k,H.pose||HP.rest);hd.dust=p.dust||0;
    const up=pen.loft([ball(lerp(SJ,E,.25),18),ball(lerp(SJ,E,.7),15.5),ball(E,14.5)]),fo=pen.loft([ball(E,14.5),ball(lerp(E,W,.22),16),ball(lerp(E,W,.5),14.6),ball(lerp(E,W,.8),11.4),ball(W,10.6)]);
    const u=nor(sub(E,SJ)),IN=che([s*36,-618-(k==='L'?p.shL:p.shR)*.5,-3]),sl=[ball(IN,13)];const sd0=CF.dir([s,0,0]);const sd=nor(sub(sd0,mul(u,dot(sd0,u)))),fw=crs(u,sd);for(const [q,w,f]of[[2,24,26],[14,28,30],[34,30,32],[58,31.5,33],[74,33,34.5]]){const m=add(SJ,mul(u,q)),r=[];for(let i=0;i<16;i++){const t=i/16*2*Math.PI;r.push(add(m,add(mul(sd,w*Math.cos(t)),mul(fw,f*Math.sin(t)))));}sl.push(r);}
    return{k,s,SJ,E,W,hd,up,fo,u,up2:pen.loft([disc(add(SJ,mul(u,74)),u,15.8,18),ball(lerp(SJ,E,.8),15.2),ball(E,14.5)]),sl:pen.loft(sl),cuff:q=>{const m=add(SJ,mul(u,q)),r=[];for(let i=0;i<=24;i++){const t=i/24*2*Math.PI;r.push(add(m,add(mul(sd,32.5*Math.cos(t)),mul(fw,34*Math.sin(t)))));}return r;},H};};
  const AF=arm(far),AN=arm(near);J.AF=AF;J.AN=AN;
  const drawArm=(A,part='all',hook,mid)=>{
    if(part==='all'&&A.u[2]>.12){           // the sleeve opens toward us: we see into it, and the arm comes out over the top
      pen.shape(A.sl,C.shirt,C.shirtS,9);const P=A.cuff(61),z=P.reduce((a,v)=>a+v[2],0)/P.length,f=front(P,z);const op=[R.hull(pen.P(A.cuff(74)))];pen.within(A.sl,()=>{if(f.length>3)pen.line(f,.55,{t:.05});});if(mid)mid();pen.ink(op,.75);pen.fill(op,'#47515b');
      const cl_=[[...op[0]]];const B=A.up2.concat(A.fo);pen.ink(B);inkHand(pen,A.hd,{noThumb:!!hook});pen.fill(B,SK,SS,8);if(!hook)fillHand(pen,A.hd);else hook(A);return;}
if(part!=='fore'){pen.ink(A.up);}if(part!=='upper'){pen.ink(A.fo);inkHand(pen,A.hd,{noThumb:!!hook});}
    if(part!=='fore')pen.fill(A.up,SK,SS,8);if(part!=='upper'){pen.fill(A.fo.concat(part==='fore'?[]:A.up),SK,SS,8);if(!hook)fillHand(pen,A.hd);else hook(A);}
    if(part!=='fore'){pen.shape(A.sl,C.shirt,C.shirtS,9);const P=A.cuff(63),z=P.reduce((a,v)=>a+v[2],0)/P.length,f=front(P,z);pen.within(A.sl,()=>{if(f.length>3)pen.line(f,.55,{t:.05});});if(mid)mid();
      if(part==='all'&&mid&&A.W[2]>A.SJ[2]-6){const {E,W}=A;pen.ink(pen.loft([ball(lerp(E,W,.24),16),ball(lerp(E,W,.5),14.6),ball(lerp(E,W,.8),11.4),ball(W,10.6)]));inkHand(pen,A.hd,{noThumb:!!hook});pen.fill(A.fo,SK,SS,8);if(!hook)fillHand(pen,A.hd);else hook(A);}}};
  const farFront=p.hands[far].front;
  drawArm(AF,farFront?'upper':'all',!farFront&&o.hook?.[far]);
  // ---------------- shirt
  const T=[];for(let y=-414;y>=-646;y-=14.5)T.push(ring(y,...TORSO(y)).map(body));const TH=pen.loft(T);
  const bandB=pen.loft([ring(-640,31,28,-30).map(che),ring(-662,29,24,-33).map(che)]);
  pen.ink(TH);pen.ink(bandB);pen.fill(TH,C.shirt,C.shirtS,13);pen.fill(bandB,C.shirtS);
  const on=(phi,y,out=0)=>{const [w,f,b]=TORSO(y),q=ring(y,w+out,f+out,b-out,2.3,72);const i=(phi/5+144)%72,i0=Math.floor(i),u=i-i0;return body(lerp(q[i0%72],q[(i0+1)%72],u));};
  const vis=(phi)=>CF.dir([Math.sin(phi*D),0,Math.cos(phi*D)])[2];
  pen.within(TH,()=>{
    if(vis(8)>.05){pen.line([-600,-570,-540,-500,-460,-416].map(y=>on(9,y)),.6,{t:.05});for(const y of[-572,-535,-498,-461])if(vis(0)>.12){const q=pen.P([on(1,y)])[0],r=3.1*pen.cam.s;c.beginPath();c.ellipse(q[0],q[1],r*Math.max(.3,vis(0)),r,0,0,7);c.fillStyle=C.shirtS;c.fill();c.strokeStyle=INK;c.lineWidth=1.8*pen.cam.s;c.stroke();}}
    if(vis(38)>.1){const a=[on(20,-556),on(52,-556),on(52,-522),on(37,-512),on(20,-522),on(20,-556)];pen.line(a.flatMap((v,i)=>i<5?[v,lerp(v,a[i+1],.5)]:[v]),.5,{even:1});pen.line([on(20,-544),on(36,-538),on(52,-544)],.45);}
    pen.line(curve([on(-62,-436),on(-40,-428),on(-14,-434)],5),.45);pen.line(curve([on(66,-450),on(44,-440),on(24,-446)],5),.4);
    if(vis(180)>.2){pen.line([on(130,-592),on(180,-588),on(230,-592)],.55);pen.line([on(180,-588),on(180,-500)],.45);}
  });
  // belt
  const bl=pen.loft([ring(-428,60,43,-40).map(hip),ring(-409,62,45,-43).map(hip)]);pen.shape(bl,C.belt,C.beltS,5);
  const HV=phi=>HF.dir([Math.sin(phi*D),0,Math.cos(phi*D)])[2],onB=(phi,y)=>{const q=ring(y,62,45,-43,2.3,72);return hip(q[((Math.round(phi/5)%72)+72)%72]);};
  for(const f of[-55,40,-120,120,180])if(HV(f)>.15){const a=pen.P([onB(f,-432),onB(f+8,-432),onB(f+8,-405),onB(f,-405)]);pen.ink([R.hull(a)],.6);pen.fill([R.hull(a)],C.shorts);}
  if(HV(0)>.1){const a=[onB(-12,-431),onB(12,-431),onB(12,-406),onB(-12,-406)],b=[onB(-7,-426),onB(7,-426),onB(7,-411),onB(-7,-411)];const A=pen.P(a),B=pen.P(b);pen.ink([A],.7);pen.fill([A],C.buckle);pen.fill([B],C.belt);pen.line(B.concat([B[0]]),.45,{even:1});}
  // ---------------- neck, collar, head
  const nb=che([0,-628,4]),nt=HD.at([0,30,-10]);const NH=pen.loft([ball(nb,25),ball(lerp(nb,nt,.5),22.5),ball(nt,23)]);
  const VN=CF.dir([0,0,1])[2];const vH=pen.P([che([-22,-650,22]),che([22,-650,22]),che([13,-618,38]),che([1,-596,42]),che([-12,-618,38])]);
  if(VN>-.1){pen.ink([vH],.4);pen.fill([vH],SK);}
  pen.ink(NH);pen.fill(NH,SK,SS,16);if(VN>-.1)pen.fill([vH],SK);
  for(const e of(near==='R'?[1,-1]:[-1,1])){if(CF.dir([e*.55,0,.84])[2]<-.12)continue;const q=[[e*31,-664,-8],[e*25,-660,20],[e*13,-636,36],[e*2,-603,43],[e*19,-586,44.5],[e*38,-610,38],[e*47,-634,16],[e*45,-645,-8]].map(che);const Q=pen.P(q);pen.shape([Q],C.shirt,C.shirtS,5,.85);}
  head(pen,HD,p,o);
  if(o.afterHead)o.afterHead(J);
  if(farFront){drawArm(AF,'fore',o.hook?.[far]);}
  if(o.between)o.between(J);
  // near arm; its shoulder opens into the shirt so there's no line round the top
  drawArm(AN,'all',o.hook?.[near],()=>{const a=che([AN.s*30,-606,0]),b=add(AN.SJ,CF.dir([-AN.s*6,2,0]));pen.within(TH,()=>pen.fill(pen.loft([ball(a,20),ball(b,20)]),C.shirt));});
  J.drawArm=drawArm;J.TH=TH;return J;}
function head(pen,HD,p,o){const c=pen.c,f={...REST.face,...p.face},j=f.jaw||0;
  const jy=y=>y+j*sm(y,34,62),HT=y=>{const q=HEAD(y).slice();if(f.chew){const g=f.chew*Math.exp(-(((y-38)/16)**2));q[0]+=6*Math.abs(g);}return q;};
  const at=v=>HD.at(v),on=(phi,y,out=0)=>{const [w,a,b]=HT(y),q=ring(jy(y),w+out,a+out,b-out,2.3,72);const i=((phi/5)%72+72)%72,i0=Math.floor(i),u=i-i0;return at(lerp(q[i0%72],q[(i0+1)%72],u));};
  const vz=phi=>HD.dir([Math.sin(phi*D),0,Math.cos(phi*D)])[2];
  const [dx,dy]=p.drag||[0,0];
  // hat: its own frame, sits back on the head
  const HH=frame([0,0,0],0,-10+(p.hatPitch||0),-3+(p.hatRoll||0)),hat=v=>at(add([0,-76,-4],HH.dir(v)));
  const N=60,bO=[],bI=[];for(let i=0;i<N;i++){const t=i/N*2*Math.PI,s=Math.sin(t),k=Math.cos(t);const cu=-30*Math.abs(s)**2.6+(k>0?17*k*k:5*k*k);bO.push(hat([128*s,cu+3*Math.sin(3*t),124*k]));bI.push(hat([57*s,0,60*k]));}
  const quad=i=>{const a=i%N,b=(i+1)%N,P=pen.P([bI[a],bO[a],bO[b],bI[b]]);let A=0;for(let q=0;q<4;q++){const u=P[q],v=P[(q+1)%4];A+=u[0]*v[1]-v[0]*u[1];}return{H:[R.hull(P)],up:A<0,z:(bO[a][2]+bI[a][2])/2,i:a};};
  const Q=[...Array(N).keys()].map(quad),zc=hat([0,0,0])[2],back=Q.filter(q=>q.z<zc),fr=Q.filter(q=>q.z>=zc);
  const brim=(S)=>{for(const q of S)pen.fill(q.H,q.up?C.hat:C.under);for(const q of S){pen.c.strokeStyle=q.up?C.hat:C.under;pen.c.lineWidth=1.2;pen.path(q.H);pen.c.stroke();}};
  const below=HD.dir(HH.dir([0,1,0]))[2]>.02;
  const crown=()=>{const CR=table([[0,58,61,-62],[-20,57,60,-61],[-42,54,57,-57],[-58,50,54,-53],[-68,44,47,-46],[-74,31,33,-32]]);const cr=(y0,y1,n)=>{const H=[];for(let i=0;i<=n;i++){const y=mix(y0,y1,i/n);H.push(ring(y,...CR(y),2.4,24).map(v=>hat([v[0],v[1]+(y<-48?((v[2]/60)**2)*-10+8*(-(y+48)/26)*Math.exp(-((v[0]/22)**2)):0),v[2]])));}return pen.loft(H);};
      const crH=cr(4,-74,11),bd=cr(3,-23,3);pen.shape(crH,C.hat,C.hatS,12);pen.within(crH,()=>{pen.ink(bd,.6);pen.fill(bd,C.band);if(vz(-18)>.3)pen.line(curve([hat([-24,-65,38]),hat([-13,-53,52]),hat([-19,-39,55])],5),.5);});};
  // hair behind the head
  const tuft=(phi,y,L,flick,w)=>{const a=on(phi,y,-4),out=nor(sub(on(phi,y,10),on(phi,y,0)));const m=add(a,add(mul(out,L*.52),[dx*.45,L*.42+dy*.4,0])),e=add(a,add(mul(out,L*(.72+flick)),[dx,L*(.86-flick*.8)+dy,0]));const P=curve([a,m,e],6);return pen.tube(P,t=>w*Math.max(.09,(1-t**1.7)));};
  const TU=[];for(const [y,L,fl,w,n,of]of[[-36,34,.40,19,6,6],[-6,42,.46,20,7,0],[17,42,.60,18,7,12]])for(let i=0;i<n;i++)TU.push({phi:104+of*.6+i*((152-of*1.2)/(n-1)),y,L:L*(1+.13*Math.sin(i*2.3+y)),fl,w});
  const cap=()=>{const H=[];const ys=[-88,-70,-52,-34,-16,2,16,26];for(let i=0;i<ys.length-1;i++)for(const [f0,f1]of[[74,130],[130,180],[180,230],[230,286]]){const pt=[];for(const y of[ys[i],ys[i+1]])for(let f=f0;f<=f1+.1;f+=(f1-f0)/7){const g=f0===74?Math.max(f,74+Math.max(0,(y+30)*.22)):f1===286?Math.min(f,286-Math.max(0,(y+30)*.22)):f;pt.push([on(g,y,3.5),vz(g)]);}const v=pt.filter(q=>q[1]>-.02).map(q=>q[0]);if(v.length>4)H.push(R.hull(pen.P(v)));}return H;};
  const drawT=S=>{const H=S.map(t=>tuft(t.phi,t.y,t.L,t.fl,t.w));for(const h of H)pen.ink(h);S.forEach((t,i)=>{if(i%1===0)pen.ink(H[i],.55);pen.fill(H[i],C.hair,C.hairS,5);});return H;};
  if(below)crown();
  pen.ink(back.map(q=>q.H[0]));brim(back);
  drawT(TU.filter(t=>vz(t.phi)<=.16).sort((a,b)=>vz(a.phi)-vz(b.phi)));
  const moust=()=>{
  const tash=e=>{const lf=(f.puff||0),P=[[0,25+j*.12,60],[e*17,24+j*.18-lf,61],[e*36,29+j*.25-lf*1.5,55],[e*53,39+j*.3-lf*2,48],[e*66,51+j*.3-lf*2.4,46]].map((v,i)=>add(at([v[0],v[1]-cl(f.smile||0)*[0,1,4,10,17][i],v[2]]),[dx*.10*i,dy*.12*i,0])),r=[8.5,12,10.5,6.5,.9];const P2=curve(P.map((v,i)=>[...v,r[i]]),5);return pen.loft(P2.map(v=>ball(v.slice(0,3),Math.max(.6,v[3]))));};
  const tH=[-1,1].map(e=>({e,H:tash(e),z:vz(e*50)})).sort((a,b)=>a.z-b.z);for(const t of tH)pen.ink(t.H);for(const t of tH)pen.fill(t.H,C.hair,C.hairS,6);
  for(const t of tH)if(t.z>0)for(const [a,b,d]of[[14,30,0],[24,33,0],[34,38,0],[44,45,0]])pen.line(curve([at([t.e*a,b-8,64-a*.2]),at([t.e*(a+4),b,64-a*.22]),at([t.e*(a+9),b+5,61-a*.24])],4),.42);};
  // nose bridge ink goes behind the face so it only shows past the edge of it
  const NO=[[[0,-36,45],8],[[0,-20,55],9],[[0,-4,67],10.5],[[0,8,79],12.5],[[0,13,86],13]],nN=curve(NO.map(([v,r])=>[...v,r]),4).map(v=>ball(at([v[0],v[1]+(f.sniff||0),v[2]]),v[3])),nH=pen.loft(nN),nT=pen.loft(nN.slice(8)),nB=pen.loft(nN.slice(0,13));
  const away=vz(0)<-.08;if(away){moust();pen.ink(nH);pen.fill(nH,SK,SS,6);}
  const hr=[];for(let y=-92;y<=84;y+=5.5)hr.push(ring(jy(y),...HT(y)).map(at));const FH=pen.loft(hr);pen.ink(FH);if(!away)pen.ink(nB);pen.fill(FH,SK,SS,11);
  pen.within(FH,()=>{const s=[];for(let q=-100;q<=100;q+=10)s.push(on(q,-60-4*Math.cos(q*D)));const A=pen.P(s),B=pen.P([-100,0,100].map(q=>on(q,-95)));pen.c.fillStyle=SS;pen.c.beginPath();A.forEach((v,i)=>i?pen.c.lineTo(...v):pen.c.moveTo(...v));pen.c.lineTo(B[2][0]+30,B[2][1]-20);pen.c.lineTo(B[0][0]-30,B[0][1]-20);pen.c.fill();});
  // eyes sit on the face and go round with it
  const zf=vz(0)>=0,ex=[-1,1].sort((a,b)=>vz(a*25)-vz(b*25));
  pen.within(FH,()=>{for(const e of ex){const v=vz(e*26);if(v<.04)continue;const m=on(e*25,-21,1.2),r=sub(on(e*25+7,-21,1.2),on(e*25-7,-21,1.2)),tx=nor(r),ty=nor(sub(on(e*25,-12,1),on(e*25,-30,1))),E=(a,b)=>add(m,add(mul(tx,a),mul(ty,b)));const RX=12.6,RY=12.4,el=(rx,ry,x=0,y=0)=>{const q=[];for(let i=0;i<28;i++){const t=i/28*2*Math.PI;q.push(E(x+rx*Math.cos(t),y+ry*Math.sin(t)));}return[pen.P(q)];};
      const W=el(RX,RY);if(f.lid>.93){const q=[];for(let x=-RX;x<=RX;x+=2)q.push(E(x,3+(1-(x/RX)**2)*5.5));pen.line(q,.9);pen.line(curve([E(-RX+2,-7),E(0,-9.5),E(RX-2,-7)],5),.4);continue;}pen.ink(W,.62);pen.fill(W,C.white);
      pen.within(W,()=>{const gx=f.gaze[0]*6.4,gy=f.gaze[1]*6.2;pen.fill(el(5.4,5.7,gx-e*1.2,gy),'#1b1412');pen.fill(el(1.5,1.5,gx-e*1.2-1.8,gy-2.2),'#ffffff');
        const y=-RY+2*RY*cl(f.lid)*(1-.18*(f.low||0)),tl=(f.worry||0)*3.2*e;const cv=[];for(let x=-RX-3;x<=RX+3;x+=2)cv.push(E(x,y+x*tl/12-x*tx[1]*1.0+(1-(x/RX)**2)*(f.lid>.55?4.5*(f.lid-.4):-1.6)));const A=pen.P(cv),T=pen.P([E(RX+4,-RY-6),E(-RX-4,-RY-6)]);pen.fill([A.concat(T)],SK);pen.line(A,.72,{even:1});
        if(f.low>0){const b=[];for(let x=-RX-3;x<=RX+3;x+=2)b.push(E(x,RY-7*f.low-(1-(x/RX)**2)*2.5*f.low));const A2=pen.P(b),T2=pen.P([E(RX+4,RY+6),E(-RX-4,RY+6)]);pen.fill([A2.concat(T2)],SK);pen.line(A2,.5,{even:1});}});
      pen.line(curve([E(-9*e*1,RY+4.5),E(0,RY+7.5),E(9*e,RY+5)],5),.42);if(e*0===0&&vz(e*52)>.2){pen.line(curve([on(e*47,-24),on(e*54,-27)],3),.42);pen.line(curve([on(e*47,-18),on(e*55,-17)],3),.42);}}});
  pen.within(FH,()=>{for(const e of[-1,1])if(vz(e*52)>.1)pen.line(curve([on(e*30,18),on(e*42,30),on(e*46,46)],5),.42);});
  // brows
  for(const e of ex){if(vz(e*24)<.02)continue;const u=f.brow||0,w=f.worry||0,P=curve([on(e*8,-46-u*9-w*12,4),on(e*20,-51-u*12-w*7,5),on(e*34,-50-u*11,4.5),on(e*47,-43-u*8+w*8,2.5)],5),fd=HD.dir([0,0,1]),mid=P[P.length>>1];for(const q of P){const k=dot(sub(q,mid),fd);q[1]-=k*fd[1]*1.15;}const H=pen.loft(P.map((v,i)=>{const t=i/(P.length-1);return ball(v,6.2-3.4*t);}));pen.shape(H,C.brow,null,0,.55);}
  // mouth, under the moustache
  const op=f.open||0;pen.within(FH,()=>{const w=mix(20,15,cl(op/14)),sl=(f.smile||0)*9,top=[],bot=[];for(let q=-w*1.5;q<=w*1.5;q+=w/5){const u=q/(w*1.5);top.push(on(q,43+j*.0-sl*u*u,.6));bot.push(on(q,43+(op)*(1-u*u)-sl*u*u,.6));}
    if(op>1.2){const M=[pen.P(top).concat(pen.P(bot).reverse())];pen.ink(M,.6);pen.fill(M,C.mouth);pen.within(M,()=>{const t=[],b=[];for(let q=-w*1.3;q<=w*1.3;q+=w/4){t.push(on(q,36));b.push(on(q,47));}if(op>5)pen.fill([pen.P(t).concat(pen.P(b).reverse())],C.teeth);if(op>9){const m=[];for(let q=-w*.8;q<=w*.8;q+=w/5)m.push(on(q,43+op*.62));const z=[];for(let q=-w*.8;q<=w*.8;q+=w/5)z.push(on(q,43+op+6));pen.fill([pen.P(m).concat(pen.P(z).reverse())],C.tongue);}});}
    else pen.line(bot,.6);pen.line(curve([on(-9,61),on(0,63),on(9,61)],4),.4);});
  // hair in front, ear
  const cp=cap();if(cp.length){pen.ink(cp,.6);pen.fill(cp,C.hair,C.hairS,6);}
  drawT(TU.filter(t=>vz(t.phi)>.16).sort((a,b)=>b.y-a.y));
  if(cp.length)pen.fill(cp,C.hair);
  for(const e of[-1,1]){if(vz(e*92)<-.12)continue;const cc=on(e*86,-2,4),T=[];const oe=(k,q)=>{const o=[];for(let i=0;i<18;i++){const t=i/18*2*Math.PI;o.push(add(cc,HD.dir([e*(q+3*Math.cos(t)*-1),17*k*Math.sin(t)-2,12*k*Math.cos(t)])));}return o;};const EH=pen.loft([oe(.9,-3),oe(1,3),oe(.92,8)]);pen.shape(EH,SK,SS,4,.9);if(vz(e*92)>.15)pen.line(curve([[9.5,-9,5],[9.5,-12,-3],[9.5,-4,-6],[9.5,2,-1],[9.5,7,-3]].map(v=>add(cc,HD.dir([e*v[0],v[1],v[2]]))),5),.45);}
  // sideburn covers the front of the ear's root
  // moustache then nose
  if(!away){moust();  pen.ink(nT);pen.fill(nH,SK,SS,6);pen.fill(nB,SK);pen.fill(nT,SK,SS,5);
  for(const e of[-1,1])if(vz(e*70)>.05)pen.line(curve([at([e*9,-2,66]),at([e*13.5,6,70]),at([e*12,16,74])],5),.45);}
  if(!below)crown();
  pen.ink(fr.map(q=>q.H[0]));brim(fr);brim(back.filter(q=>q.i===fr[0]?.i));const ed=Q.filter(q=>Math.abs(q.z-zc)<16&&q.z<zc);brim(ed);
}
module.exports={des,REST,C,HP};
