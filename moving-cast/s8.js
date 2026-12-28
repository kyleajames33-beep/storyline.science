// Scene 8, March. A year later. Approved sound: pre8.wav
const S=require('./stage'),F=require('./office');const {cam,trk,cl,mix,sm,sin,cos,gest,dirs,blink,rot,stand}=S;const V=S.talk('8');const END=50.2;
const A=require('./acting')(S,V),{des,jay,semm,mate,person,T,TI}=A;const anna=S.make('annab'),SMELL=new S.Fig('smell'),WRAP=new S.Fig('smellwrap'),BOWL=new S.Fig('bowl'),WASH=new S.Fig('washp');for(const f of[anna,SMELL,WRAP,BOWL,WASH])f.tint=TI;
// one baby, wrapped one way, in every shot (build_smellwrap.py)
anna.D.parts.baby=WRAP.D.parts.wrap;anna.D.parts.babyhead=WRAP.D.parts.head;anna.D.parts.body.cols.push(['#5f7fa3',[[[296,836],[340,830],[360,940],[312,916],[292,892]]]]);S.SOLE.annab=1888;S.MID.annab=490;
const DS=.372,SS=.343,JS=.322,AS=.337,MS=.325,C=[6.9,12.75,17.55,26.55,35.55,40.55];
const YEAR=[['Apr',57],['May',36],['June',6],['July',3],['Aug',5],['Sept',12],['Oct',11],['Nov',11],['Dec',8],['Jan',10],['Feb',2],['Mar',null]],CW=700/12,COL=i=>660+CW*(i+.5);
// the sum he is doing on the plaster: the ones before
const SUM=['39','38','32','16','10','6','11','57','36'],WT=[8.95,10.45,11.95,17.2,18.8,20.4];
const NW=s=>s.length*17.5,WD=.66,prog=(t,i)=>i<3?1:cl((t-(WT[i-3]??99))/WD);
function sum(c,t){c.save();c.font='28px HW';c.fillStyle='#2a221f';c.textAlign='right';SUM.forEach((s,i)=>{const a=prog(t,i);if(a<=0)return;c.save();c.beginPath();c.rect(500,280+i*37,a>=1?120:584-NW(s)-4-500+(NW(s)+6)*a,44);c.clip();c.fillText(s,584,312+i*37);c.restore();});c.restore();}
// where the point of the pencil is: on the stroke it is making, then lifted a little and down to the next line
const tipT=t=>{let i=-1;for(let k=0;k<WT.length;k++)if(t>=WT[k]-.34)i=k;if(i<0)i=0;const n=3+i,s=SUM[n],x0=584-NW(s)-3,yb=302+n*37,a=prog(t,n),on=a>0&&a<1;const pen=[x0+(NW(s)+5)*a,yb+(on?8.5*sin(a*Math.PI*2*(s.length>1?3:1.6)):0)];const pre=i?[596,302+(n-1)*37+14]:[600,302+n*37+12],go=sm(t,WT[i]-.30,WT[i]-.02),off=sm(t,WT[i]+WD+.04,WT[i]+WD+.34);return[mix(mix(pre[0],pen[0],go),598,off),mix(mix(pre[1],pen[1],go),yb+14,off),on];};
const writing=t=>WT.reduce((m,q)=>Math.max(m,sm(t,q-.12,q)*(1-sm(t,q+.62,q+.8))),0);
function wall(c,t,people,o={}){F.B.layer(c,'room',t);F.board(c,{months:YEAR,upto:12,names:true});F.sign(c,'Door One: mothers who died');sum(c,t);people();F.motes(c,t,14,420,1580);}
const FXJ=T(COL(0),[[.7,.45,COL(1)],[1.45,.4,COL(2)],[1.95,.35,COL(3)],[2.4,.35,COL(4)],[2.75,.35,COL(5)],[3.05,.35,COL(6)],[3.35,.35,COL(7)],[3.65,.35,COL(8)],[3.95,.35,COL(9)],[4.3,.4,COL(10)],[4.75,.5,COL(11)]]),FYJ=T(418,[[1.4,.4,440],[4.6,.5,372]]);
function year(c,t){cam(c,968,474,1.72);wall(c,t,()=>{
    const s=A.add(A.semmP(t),t,{});void s;
    const fx=FXJ(t),fy=FYJ(t)+2*sin(t*2.3),bx=mix(560,fx-150,.96)+2*sin(t*5)*sm(t,.5,1)*(1-sm(t,4.6,5)),at={x:bx,y:1004-3*Math.abs(sin(t*5.2))*sm(t,.5,1)*(1-sm(t,4.6,5)),s:JS,dir:1},h=S.inv('jayden',at,fx,fy);
    const j=A.add(A.jayP(t),t,{head:T(-6,[[1.5,.5,-3],[2.6,.5,-6],[4.7,.4,-9],[5.15,.35,-3],[6.2,.4,0]]),chest:T(1,[[4.7,.5,-2],[5.2,.4,2]]),gx:T(1,[[5.4,.16,.9]]),gy:T(-.7,[[1.5,.3,-.4],[4.6,.2,-.9],[5.5,.16,-.2]]),brow:T(.3,[[1.6,.4,.9],[4.8,.3,1.2]]),smile:T(.1,[[1.8,.5,.8],[4.7,.4,.35]])});const th=-58;j.armF={v:'point',w:[h[0]-Math.cos(th*S.R)*150,h[1]-Math.sin(th*S.R)*150],h:th+32};person(c,jay,'jayden',j,at);},{});F.caption(c,'April 1848','A year later',sm(t,.5,.9)*(1-sm(t,3.9,4.4)),{right:1});}
// he is at the other end of the board with his back half turned to the good news
function semmWrites(c,t,x){const tip=tipT(t),at={x,y:1000,s:SS,dir:-1},h=S.inv('semm',at,tip[0],tip[1]);
  const s=A.add(A.semmP(t),t,{head:T(5,[[7.1,.4,1],[8.6,.5,6],[11.35,.4,2],[12.4,.5,6],[17.9,.4,3],[19.2,.5,7],[21.8,.5,3],[23.8,.5,8],[25.2,.6,12]]),chest:T(3,[[7.2,.5,0],[8.8,.5,3],[23.9,.6,6]]),gx:T(.9,[[7.2,.16,.2],[8.5,.16,.95],[11.4,.16,.3],[12.2,.16,.95],[22.1,.18,.3],[23.6,.18,.8]]),gy:T(.0,[[7.2,.16,.2],[8.5,.16,-.1],[11.4,.16,.3],[12.2,.16,0],[22.1,.18,.4],[23.6,.18,.9]]),brow:T(.2,[[17.9,.4,.7],[24.0,.5,1]]),worry:T(.3,[[17.8,.5,.8],[23.9,.5,1]])});
  // he writes with the arm that is next to the wall
  // elbow low, forearm and hand in one easy line: the higher the number, the more the hand points up
  const rest=T(0,[[22.6,.8,1]])(t),ha=mix(-36,4,cl((tip[1]-400)/190)),o=rot([1168-982,770-802],[0,0],ha+20),ww=[h[0]-o[0],h[1]-o[1]],g=[...AC.ikd(semm,s,'F','fPencil',ww),ha],rs=[82,82,84];s.armF=S.dirs(semm,'F','fPencil',...g.map((v,i)=>mix(v,rs[i],rest)));   // the pencil stays in his hand when it drops
  person(c,semm,'semm',s,at);}
function both(c,t){cam(c,940,610,1.5);wall(c,t,()=>{semmWrites(c,t,868);
    const j=A.add(A.jayP(t),t,{head:T(-2,[[7.4,.4,2],[9.5,.35,-5],[11.3,.4,1],[12.3,.35,-3]]),chest:T(1,[[9.5,.4,4],[11.6,.5,-1]]),gx:()=>.95,gy:()=>-.15,brow:T(.4,[[8.4,.3,.9],[9.5,.3,1.2],[12.0,.2,1.5]]),smile:T(.1,[[9.4,.3,.3],[12.0,.35,1]])});// he comes forward to hear it said, and on "Nobody" he goes up on his toes
    j.x+=T(0,[[9.45,.5,30],[11.0,.6,16],[11.95,.35,34]])(t);j.y+=5;j.hip+=T(0,[[9.45,.5,2]])(t);const up=T(0,[[11.98,.26,1,.7],[12.5,.35,.35]])(t);j.sh+=10*up;j.y-=9*up;j.chest+=T(0,[[9.45,.45,4],[11.2,.6,1]])(t)-3*up;j.armN={u:j.armN.u-5*up,f:j.armN.f-14*up,h:j.armN.h-16*up};j.armF={u:mix(40,34,up),f:mix(94,78,up),h:mix(98,80,up)};person(c,jay,'jayden',j,{x:1246,y:1004,s:JS,dir:-1});});}
function grin(c,t){if(t<15.2)cam(c,1286,588,1.86);else cam(c,1108,590,1.62);wall(c,t,()=>{if(t>=15.2)semmWrites(c,t,858);
    const d=A.add(A.desP(t),t,{head:T(-2,[[13.2,.35,4],[14.6,.4,-1],[15.4,.5,3]]),chest:T(0,[[13.1,.45,-3],[15.4,.6,1]]),gx:T(.9,[[15.5,.18,.95]]),brow:T(.4,[[13.1,.3,1.1],[15.6,.5,.4]]),smile:T(.6,[[13.1,.3,1],[15.6,.5,.4]]),worry:T(0,[[15.7,.5,.6]])});person(c,des,'des',d,{x:1488,y:1000,s:DS,dir:-1});
    const t2=t>=15.2,j=A.add(A.jayP(t),t,{head:T(-4,[[13.0,.3,2],[13.7,.3,-4],[14.8,.4,3],[16.0,.35,-4],[17.2,.4,3]]),chest:T(0,[[12.9,.4,3],[15.3,.5,-1],[16.0,.4,3]]),smile:T(1,[[14.9,.5,.3],[15.5,.4,-.2]]),brow:T(1.2,[[14.9,.4,.3],[16.0,.3,.9]]),gx:T(.9,[[14.7,.16,-.8],[15.25,.05,.95]]),gy:T(-.3,[[15.3,.2,-.1]]),worry:T(0,[[15.5,.4,.6]])});person(c,jay,'jayden',j,{x:1130,y:1004,s:JS,dir:t2?-1:1});});}
function before(c,t){cam(c,812,520,1.98);wall(c,t,()=>{const k=T(0,[[20.55,.95,1,.92]])(t);if(t>20.4){const step=Math.abs(sin((t-20.6)*6.4))*(1-k)*(t>20.6?1:0);const d=A.add(A.desP(t,{low:LOWB}),t,{head:T(2,[[21.0,.5,4],[21.8,.4,-1],[23.4,.5,5],[25.3,.6,8]]),chest:T(3,[[21.8,.45,5],[23.6,.6,3]]),gx:T(.9,[[24.2,.18,.6],[25.4,.18,.4]]),gy:T(.1,[[24.2,.18,.3],[25.4,.18,.8]]),brow:T(.4,[[21.8,.3,1],[24.6,.5,.8]]),worry:T(.4,[[21.8,.4,1]]),smile:()=>.35});person(c,des,'des',d,{x:mix(1440,1126,k),y:1002-8*step,s:DS,dir:-1});}semmWrites(c,t,858);});}
// ---------------------------------------------------------------- the office side: Anna at the door
function room(c,t,people,o={}){F.O.layer(c,'room',t);F.windowLight(c,t);F.list(c,{tiny:1});F.clock(c,592,372,46,615);F.O.layer(c,'desk',t);people();F.lamp(c,t);F.motes(c,t);}
function annaP(t){return{x:0,y:0,chest:1.5+A.br(t,4,.5),sh:A.br(t,4,2),head:0,legs:stand(anna),armN:{},armF:{u:0,f:0},skirt:.05*sin(t*1.1),braid:2*sin(t*1.3),face:{smile:.7,brow:.1,worry:.1,gaze:[.7,.1],lid:Math.max(.05,blink(t,[27.4,30.1,32.0,34.3]))},baby:{head:4*sin(t*1.9),hy:0,blink:blink(t,[28.4,31.2,33.6])}};}
function atDoor(c,t){const early=t<29.2;if(t>=34.12&&!early)cam(c,690,560,2.5);else cam(c,early?640:800,640,1.72);room(c,t,()=>{
    const k=T(0,[[26.6,.9,1,.95]])(t);
    if(early){const m=A.mateP(t,{shut:1});const bite=t>27.75?Math.abs(sin((t-27.75)*6.2))*(t<29.1?1:0):0;m.head=6+3*bite;m.chest=5;m.face.gaze=[.9,.8];m.face.big=t>27.8?.75:1;m.face.worry=t>27.8?.6:0;m.lv.bloom=.2;m.lv.droop=T(.2,[[27.6,.4,.75]])(t);m.lv.kick=0;person(c,mate,'mate',m,{x:372,y:992,s:MS,dir:1});}
    const a=annaP(t);a.head=T(0,[[26.8,.5,3],[28.0,.4,9],[29.1,.4,-2],[30.6,.5,2],[33.3,.35,-4],[34.6,.6,-1]])(t);a.chest+=T(3,[[27.4,.6,0],[29.5,.5,4],[33.5,.5,0]])(t);if(early){a.face.gaze=[T(.8,[[27.9,.16,-.9]])(t),T(0,[[27.9,.16,.9]])(t)];a.face.smile=T(.6,[[28.0,.3,1]])(t);a.baby.head=T(-6,[[27.3,.4,-20]])(t)+5*(t>27.7?Math.abs(sin((t-27.7)*6.2)):0);a.baby.hx=T(0,[[27.3,.4,-14]])(t);}
    else{a.face.gaze=[.85,T(-.2,[[31.6,.16,.3],[33.2,.14,-.25]])(t)];a.face.brow=T(.1,[[33.2,.2,1.1],[34.5,.5,.5]])(t);a.face.smile=T(.7,[[33.3,.3,.1],[34.9,.5,.5]])(t);a.face.worry=T(.1,[[33.3,.3,.5]])(t);}
    const o=T(0,[[29.35,.5,1,.8]])(t);const dn=T(0,[[34.28,1.25,1,.96]])(t);a.armF=early?{u:6,f:44,h:52}:{u:mix(mix(6,2,o),7,dn),f:mix(mix(44,8,o),46,dn),h:mix(mix(52,8,o),58,dn)};const atA={x:early?mix(470,600,k):600,y:1000-(early?7*Math.abs(sin(k*Math.PI*2.5)):0),s:AS,dir:1};person(c,anna,'annab',a,atA);
    if(!early){const go=T(0,[[33.95,.35,.12],[34.3,1.5,1,.99]])(t),s=A.add(A.semmP(t),t,{head:T(3,[[30.2,.5,-1],[31.3,.5,5],[32.2,.4,10],[33.1,.35,-3],[33.9,.4,2]]),chest:T(0,[[31.1,.5,5],[32.3,.35,-3],[33.2,.4,2]]),gx:T(.9,[[31.2,.16,.8],[32.02,.16,.75],[32.75,.18,.5],[33.08,.16,.95],[33.95,.16,.5]]),gy:T(0,[[31.2,.16,.35],[32.02,.16,1],[32.75,.18,.85],[33.08,.16,0]]),brow:T(.2,[[32.3,.3,.9],[33.2,.3,1]]),worry:T(.3,[[32.2,.35,1]]),smile:T(-.1,[[30.4,.5,.3],[32.2,.3,-.4]])});
      // he reaches, stops a hand's breadth short of her fingers, sees his own hand, and takes it back
      const at_={x:1062+go*560,y:1000,s:SS,dir:-1},hers=(()=>{anna.set(c,S.spot('annab',atA),atA.s);anna.pose(a);return S.spot('annab',atA)(anna.arm.F.fn(1070,662));})();
      const re=T(0,[[31.02,.68,1,.9]])(t),cr=T(0,[[32.38,.42,1,.9]])(t),pl=T(0,[[32.62,.55,1,.9],[33.68,.44,1.9,.95]])(t),ha=2-6*re,tp=[hers[0]+34+3*sin(t*2.4)+2*cr,hers[1]+13+1.5*sin(t*1.9)],h_=S.inv('semm',at_,...tp),o_=S.rot([1200,746],[982,802],ha+20),R1=[...AC.ikd(semm,s,'F','fPalm',[h_[0]-(o_[0]-982),h_[1]-(o_[1]-802)]),ha],R2=[97,-63,-50],RF_=[82,82,83];
      if(pl<=1.001)s.armF=AC.arc(semm,'F',re,RF_,R1.map((v,i)=>mix(v,R2[i],cl(pl))),'armF','fPalm',.42);else {const z=cl((pl-1)/.9),k=sin(z*Math.PI);s.armF=AC.arc(semm,'F',z,R2.map((v,i)=>v+[34,14,10][i]*k),[84,82,84],'fPalm','fRelax',.45);}   // down on his own side, elbow back, nowhere near her
      if(s.armF.v==='fPalm')s.armF.fx=[[-6*cr,.8*cr,-34*cr],[8*cr,0,12*cr]];const wk=sm(t,34.12,34.4);if(wk>0){const ph=(t-34.2)*2*Math.PI/.86;const leg=(q)=>({x:cos(q)*150,y:Math.max(0,-sin(q))*46,a:sin(q)*16});const b=stand(semm),l1=leg(ph),l2=leg(ph+Math.PI);s.legs={F:{x:b.F.x+l1.x*wk,y:b.F.y-l1.y*wk,a:-l1.a*wk},N:{x:b.N.x+l2.x*wk,y:b.N.y-l2.y*wk,a:-l2.a*wk}};s.y=wk*(20-10*Math.abs(cos(ph)));s.coat=-1.1*wk;s.armN={u:-20*cos(ph)*wk,f:(-16*cos(ph)-14)*wk};s.armF={u:20*cos(ph)*wk,f:(16*cos(ph)-10)*wk};s.head=2;s.face.gaze=[.9,.2];}
      person(c,semm,'semm',s,{x:1062+go*560,y:1000,s:SS,dir:t<34.12?-1:1});}});}
// every finger. slowly, all of it: the soap goes back in its dish, palm over the back, fingers laced, the thumb, rinse, and then he looks at them
const HA=require('./handacts'),AC=require('./act5'),{arc,ikd}=AC;
const BC8=[1111,735],WS=[86,15.4],DISH=[1238,781];
const deep8=T(0,[[37.16,.34,1,.93],[37.46,.42,0,.93],[38.36,.34,1,.93],[38.66,.42,0,.93],[39.46,.36,1,.93],[39.92,.55,0,.93]]),kind8=t=>t<37.41?'over':t<38.61?'lace':t<39.74?'fist':'palm';
const rub8=T(0,[[36.38,.25,1.35],[37.12,.2,.2],[37.56,.25,1.45],[38.32,.2,.2],[38.78,.25,1.55],[39.42,.2,0]]),PH8=(()=>{const q=[0];for(let i=1;i<48*6;i++)q.push(q[i-1]+Math.max(0,rub8(35.5+i/48))/48);return t=>{const x=cl((t-35.5)*48,0,q.length-2),i=Math.floor(x);return mix(q[i],q[i+1],x-i);};})();
const put8=T(1,[[35.52,.34,0,.95]]),back8=T(0,[[35.92,.52,1,.93]]),out8=T(0,[[40.0,.6,1,.92]]),foam8=t=>sm(t,35.0,36.9)*(1-.92*sm(t,39.52,39.72));
const soap=(c,x,y,a)=>{const P=[[-23,1],[-20,-6],[-9,-11],[7,-13],[20,-9],[23,-1],[21,8],[9,12],[-13,12],[-22,8]],W=(p,q)=>{const z=a*S.R;return[x+p*cos(z)-q*sin(z),y+p*sin(z)+q*cos(z)];},f=(Q,col,lw)=>{c.beginPath();const n=Q.length,m=i=>{const u=Q[(i+n)%n],v=Q[(i+1+n)%n];return W((u[0]+v[0])/2,(u[1]+v[1])/2);};c.moveTo(...m(-1));for(let i=0;i<n;i++)c.quadraticCurveTo(...W(...Q[i]),...m(i));c.closePath();if(col){c.fillStyle=TI(col);c.fill();}if(lw){c.lineWidth=lw;c.strokeStyle='#1a1512';c.stroke();}};f(P,'#f3ede0');f([[-22,3],[-10,1],[0,4],[10,0],[22,1],[21,8],[9,12],[-13,12],[-22,8]],'#cfc4ae');f(P,null,2);};
function handsP(t,at,s){const k=kind8(t),d=cl(deep8(t),0,1.05),up=1-d,m=cl(rub8(t)/1.2),b=S.inv('semm',at,BC8[0]-14,BC8[1]-3),q=HA.scrub(k,PH8(t),m),sw=sin(t*6.5)*d,SL=HA.slip(k,d,sw),O=cl(out8(t)),A_=16+11*d-2*O,fo=k==='palm'?30:k==='lace'?44:26;
  const n=q.n.map((w,i)=>w*up+[-6+8*sw,-6-4*sw,-5+3*sw][i]*d+[-16,10,-12][i]*O),f=q.f.map((w,i)=>w*up+SL[i]+[26,-14,-10][i]*O),sp=(g,z_)=>g&&g.map((z,i)=>z&&[z[0]*up+(z_>0?(i===4||(k==='fist'&&!i)?fo:k==='lace'?[26,12,4,0][i]:0)*sm(d,.35,.9):0)+(i<4?(1.5-i)*-3*O*z_:-7*O*z_),z[1]*up+.05*O,z[2]*up+3*O]);
  const h=HA.hold(k,{x:b[0]-mix(k==='fist'?140:118,70,d)-6*O,y:b[1]-mix({over:134,lace:126,fist:120,palm:112}[k],{over:-92,lace:-126,fist:-106,palm:-120}[k],d)-58*O,a:A_,n,f,fn:sp(q.fn,1),ff:sp(q.ff,-1),fl:q.fl});if(d>.7)h.F.apart=1;return h;}
function wash(c,t){cam(c,1010,610,1.9);room(c,t,()=>{const s_=.615,o=q=>[1040+(q[0]/1.5-960)*s_,330+(q[1]/1.5-80)*s_],d=cl(deep8(t)),m=cl(rub8(t)/1.2),pu=cl(put8(t)),bk=cl(back8(t)),O=cl(out8(t)),fm=foam8(t),r=sin(PH8(t)*2*Math.PI)*m*(1-d);
    c.fillStyle='rgba(40,30,34,.30)';c.beginPath();c.ellipse(985,1010,190,16,0,0,7);c.fill();
    const E=(x,y,a_,b_,f,st)=>{const q=o([x*1.5,y*1.5]);c.beginPath();c.ellipse(q[0],q[1],a_*s_,b_*s_,-.01,0,7);if(f){c.fillStyle=TI(f);c.fill();}if(st){c.strokeStyle='#1a1512';c.lineWidth=st;c.stroke();}},PL=(Q,f,w)=>{c.beginPath();Q.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.closePath();if(f){c.fillStyle=TI(f);c.fill();}if(w){c.lineWidth=w;c.strokeStyle='#1a1512';c.stroke();}};
    // the stool, with the dish and the soap as things of their own
    const cut=[[1199,752],[1276,752],[1276,793],[1199,793]];c.save();c.beginPath();c.rect(-300,-300,3000,2000);cut.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.closePath();c.clip('evenodd');BOWL.set(c,o,s_/1.5);BOWL.part('stool',(x,y)=>[x,y]);c.restore();
    c.save();c.beginPath();cut.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.clip();PL([[1190,763],[1300,775],[1300,800],[1190,800]],'#a87a50');c.strokeStyle='#1a1512';c.lineWidth=2.2;c.beginPath();c.moveTo(1190,763.5);c.lineTo(1300,775);c.stroke();c.restore();
    const el=(x,y,a_,b_,f,w)=>{c.beginPath();c.ellipse(x,y,a_,b_,0,0,7);if(f){c.fillStyle=TI(f);c.fill();}if(w){c.lineWidth=w;c.strokeStyle='#1a1512';c.stroke();}};
    el(DISH[0]+3,DISH[1]+7,33,7,'#64422b');el(DISH[0],DISH[1]+2,33,10,'#cfc6b4',2.2);el(DISH[0],DISH[1]-1,33,9.4,'#f1ece0',2);el(DISH[0],DISH[1]-.5,26,6,'#b9ad98',1.2);
    // he bends a long way over for the soap dish, less for the bowl
    const lean=(1-bk),at={x:958,y:1012,s:.372,dir:1},s=A.semmP(t);s.x=8+44*lean;s.y+=10+20*lean+84*d+3*Math.abs(r);s.hip=1+3*lean+2.5*d;s.chest+=8+13*lean+8*d+1.6*r;s.sh+=2*sin(PH8(t)*2*Math.PI-1)*m;s.head+=T(-4,[[35.95,.5,6],[37.2,.4,9],[37.7,.5,6],[39.0,.5,11],[39.9,.5,5],[40.2,.4,9]])(t)+r*.6;
    s.face.lid=Math.max(T(.26,[[36.1,.3,.34],[39.95,.3,.2]])(t),blink(t,[36.2,38.5,39.75]));s.face.gaze=AC.looks([[35.5,1,.75],[36.05,.85,1],[40.0,.9,.85]])(t);s.face.brow=T(.25,[[38.7,.4,.5],[40.0,.4,.75]])(t);s.face.worry=.6;s.face.smile=-.2;
    const q=handsP(Math.max(t,36.3),at,s),nw=T(-26,[[36.12,.32,0,.9]])(t);s.armN={...q.N,w:[q.N.w[0]-10*(1-bk),q.N.w[1]+nw],late:0};
    let sp=null;if(bk<.995){ // his left hand with the soap in it
      const G=[1094,806],ha=38-6*pu,lift=S.inv('semm',at,DISH[0]-6*pu,DISH[1]-9-26*pu),o_=rot(G,[982,802],ha+20),gw=[lift[0]-(o_[0]-982),lift[1]-(o_[1]-802)],g0=[...ikd(semm,s,'F','fGrip',gw),ha],g1=[...ikd(semm,s,'F','fOver',q.F.w),q.F.h-20],z=sin(cl(bk)*Math.PI);s.armF=arc(semm,'F',bk,g0.map((v,i)=>v+[-14,-50,-34][i]*z),g1,'fGrip','fOver',.42);if(s.armF.v==='fOver'){const cu=1-sm(bk,.45,.95);s.armF.fx=[0,1,2,3].map(i=>[(16+7*i)*cu,.55*cu,46*cu]).concat([[-14*cu,.1*cu,0]]);}
      if(t<35.9){semm.set(c,S.spot('semm',at),at.s);semm.pose(s);const w=S.spot('semm',at)(semm.arm.F.hand(...G));sp=[w[0]+1,w[1]+1,10*pu-2];}}else s.armF=q.F;
    // the soap: in his hand, then in the dish
    if(sp)soap(c,...sp);else soap(c,DISH[0],DISH[1]-8,-2);
    {const A0=semm.arms;if(bk>.9)semm.arms=function(k,q){c.save();c.beginPath();c.rect(-300,-300,3000,2000);c.rect(BC8[0]-95,BC8[1]+15.5,190,130);c.clip('evenodd');A0.call(this,k,q);c.restore();};person(c,semm,'semm',s,at);delete semm.arms;}      // hands down in the water do not come out under the bowl
    // his arms once more on a sheet of their own, to lay over whatever part of the bowl they are in front of
    const M8=c.getTransform(),L8=wash.cv||(wash.cv=S.createCanvas(1920,1080)),l=L8.getContext('2d');l.setTransform(1,0,0,1,0,0);l.clearRect(0,0,1920,1080);l.setTransform(M8);const T8=S.spot('semm',at);semm.set(l,T8,at.s);semm.pose(s);HA.flex(semm,s);
    const lay=(ks,path)=>{l.save();l.setTransform(1,0,0,1,0,0);l.clearRect(0,0,1920,1080);l.setTransform(M8);semm.set(l,T8,at.s);for(const k of ks)semm.arms(k);if(ks.includes('N'))HA.laced(semm,s);l.restore();c.save();c.beginPath();path();c.clip();c.setTransform(1,0,0,1,0,0);c.drawImage(L8,0,0);c.restore();semm.set(c,T8,at.s);};
    E(1076,728,171,42,'#f1ece0',3.4);E(1076,731,152,33,'#cfc6b4',2);E(1076,738,140,25,'#a9bcc0',0);
    c.strokeStyle=TI('#dfe9ea');c.lineWidth=1.8;for(let i=0;i<4;i++){const k=((t*.9+i/4)%1);c.globalAlpha=(1-k)*.9*(1-.6*O);c.beginPath();c.ellipse(BC8[0]-8+3*r,BC8[1],(30+100*k)*s_,(6+17*k)*s_,0,0,7);c.stroke();}c.globalAlpha=1;
    lay(['F','N'],()=>{c.ellipse(BC8[0],BC8[1]-6.5,108.5,29.5,0,Math.PI,2*Math.PI);c.lineTo(BC8[0]+100,BC8[1]-2);c.ellipse(BC8[0],BC8[1]-4.6,93.5,20.3,0,0,Math.PI);});
    // what is below the water line is seen through the water, with foam on it
    const wl=BC8[1]+3,hump=[37.4,38.6,39.73].reduce((a,q)=>a+7*Math.exp(-(((t-q)/(t<q?.08:.16))**2)),0);c.save();c.beginPath();c.ellipse(BC8[0],BC8[1],WS[0],WS[1]+1,0,0,7);c.rect(BC8[0]-66,BC8[1]-8,120,12);c.clip();c.globalAlpha=.62+.25*sm(d,.4,.9);c.fillStyle=TI('#a9bcc0');c.beginPath();c.moveTo(BC8[0]-100,BC8[1]+40);for(let i=0;i<=50;i++){const x=BC8[0]-100+i*4;c.lineTo(x,wl-hump*Math.exp(-(((x-BC8[0]+6)/38)**2))+.6*sin(x*.2+t*3)+.4*sin(x*.4-t*4));}c.lineTo(BC8[0]+100,BC8[1]+40);c.fill();c.restore();
    const drift=t*.7,FO=[];c.save();c.beginPath();c.ellipse(BC8[0],BC8[1]+1,WS[0]-1,WS[1]-.5,0,0,7);c.rect(BC8[0]-70,BC8[1]-32,140,33);c.clip();for(let i=0;i<13;i++){const a=i*2.4+.12*sin(drift+i),ra=(i%3===0?.55:.86)+.04*sin(t*1.3+i),g=sm(t,34.6+i*.11,35.8+i*.14);FO.push([BC8[0]+cos(a)*WS[0]*ra,BC8[1]+1+sin(a)*WS[1]*ra*.86,(3.2+2.6*((i*.618)%1))*g]);}
    // where his hands go in, the foam closes over them
    if(d>.03)for(let i=0;i<9;i++)FO.push([BC8[0]-46+i*9.5+2*sin(t*4+i),BC8[1]+1+3*sin(i*2.1)-hump*.7,(4.5+2.4*((i*.618)%1))*sm(d,.15,.8)*fm]);{const pl=[37.41,38.61].reduce((m,q)=>Math.max(m,Math.exp(-(((t-q)/(t<q?.10:.15))**2))),0);if(pl>.08)for(const [x,y,rr]of[[-50,-5,7],[-43,-13,7.5],[-34,-17,8],[-24,-15,8],[-15,-9,7.5],[-6,-4,6.5],[-30,-7,8],[-40,-3,6]])FO.push([BC8[0]+x,BC8[1]+y*pl+2,rr*pl]);}   // the plunge heaps the foam up over his hands
    HA.foam(c,FO.sort((a,b)=>a[1]-b[1]),t,1);c.restore();
    // foam on his skin: it sits on the hand and goes with it
    if(fm>.05&&d<.98){const W=S.spot('semm',at),N=semm.arm.N,F=semm.arm.F,P=[];const on=(A_,x,y,rr)=>{const w=W(A_.fn(x,y));if(w[1]<wl-1)P.push([...w,rr*.72*fm*(1-sm(d,.6,.95))]);};for(const [x,y,rr]of FOAM[kind8(t)]||FOAM.over)on(N,x,y,rr);if(bk>.98)for(const [x,y,rr]of(FOAM[kind8(t)+'F']||[]))on(F,x,y,rr);HA.foam(c,P,t,1);}
    BOWL.set(c,o,s_/1.5);BOWL.part('front',(x,y)=>[x,y]);
    // an arm that comes over the rim lies on it, not under it
    if(d>.05)lay(['N'],()=>c.rect(BC8[0]-150,BC8[1]-60,58,61));if(bk<.62)lay(['F'],()=>c.rect(BC8[0]+58,BC8[1]-60,200,140));
    // drops off his fingertips
    for(const [k,i,t0]of DROP8){const u=(t-t0)/.30;if(u<0||u>1)continue;const q=dropAt8(k,i,t0,at);if(!q||q[1]>BC8[1]-8)continue;const y=mix(q[1]+2,BC8[1]+2,u*u);if(y<q[1])continue;c.beginPath();c.ellipse(q[0],y,1.7,1.9+1.4*u,0,0,7);c.fillStyle='#e6f0f1';c.fill();c.lineWidth=.8;c.strokeStyle='#7f9aa0';c.stroke();}});}
// spots for the foam, in the drawing of each hand
const FOAM={over:[[652,801,9],[678,810,12],[697,793,8],[695,826,9],[722,816,8],[747,829,6]],lace:[[655,787,9],[683,792,11],[685,767,7],[708,791,8],[675,809,8]],fist:[[645,778,8],[667,780,10],[691,781,8],[676,802,8],[688,760,6]],palm:[]};
const DROP8=[['N',1,40.04],['F',0,40.12],['N',2,40.2],['F',1,40.28],['N',0,40.33],['F',2,40.4]],DM8={},dropAt8=(k,i,t0,at)=>{const id=k+i+t0;if(!(id in DM8)){const s=A.semmP(t0);s.x=8;s.y+=10+84*cl(deep8(t0));s.hip=1+2.5*cl(deep8(t0));s.chest+=8+8*cl(deep8(t0));const q=handsP(t0,at,s);s.armN=q.N;s.armF=q.F;semm.set(null,S.spot('semm',at),at.s);semm.pose(s);HA.flex(semm,s);DM8[id]=S.spot('semm',at)(HA.tip(semm,k,i));}return DM8[id];};
const LOWB=T(0,[[19.0,1.0,.25]]);
const BC=[2142,752];
// she takes it in both of hers
function hand(c,t){cam(c,900,560,1.9);room(c,t,()=>{const s_=.62,X0=840,o=q=>[X0-(q[0]/1.5-960)*s_,300+(q[1]/1.5-60)*s_];const low=T(92,[[41.75,1.1,0,.95],[47.6,.7,10]])(t),sn=T(0,[[43.7,.6,1],[45.4,.6,.1]])(t),nod=T(0,[[46.72,.26,8],[47.05,.24,-3],[47.35,.24,6],[47.7,.35,0]])(t),b=A.br(t,2,1);
    SMELL.set(c,o,s_/1.5);const L=low*1.5;
    const ah=(x,y)=>{const q=rot([x,y],[1850,700],T(7,[[42.6,.8,0],[45.6,.6,4]])(t)*-1+nod*-1-sn*1.2);return[q[0],q[1]-(1-sn)*3];};
    const w=(x,y)=>{const d=Math.hypot((x-1590)/330,(y-660)/330);return Math.exp(-d*d*2.2)*(1-sm(x,1700,1760)*sm(y,900,1100))*(1-sm(y,880,1120)*.9);};
    const ay=(x,y)=>y-b*2*sm(y,1600,800);WRAP.set(c,o,s_/1.5);WRAP.part('ab',(x,y)=>[x,ay(x,y)]);
    // the baby from the doorway: its own drawing, turned round and brought to this size
    const BK=.80*1.5,bw=(x,y)=>{const X=BC[0]-(x-340)*BK,Y=BC[1]+(y-725)*BK;return[X,ay(X,Y)];},hr_=3*sin(t*1.2)+T(-4,[[43.0,.5,-9],[46.9,.4,2]])(t),bh=(x,y)=>bw(...rot([x,y],[350,800],hr_));WRAP.part('wrap',bw);WRAP.part('head',bh);
    if(blink(t,[42.4,44.9,48.1])>.5)for(const [x,y]of[[345,748],[418,726]]){WRAP.poly([[x-22,y-20],[x+20,y-22],[x+22,y+18],[x-20,y+20]],bh,'#fbc39c');WRAP.line([[x-16,y],[x,y+7],[x+15,y-2]],bh,5);}
    WRAP.part('arm',(x,y)=>[x,ay(x,y)]);SMELL.part('br',(x,y)=>{const u=sm(y,560,860),q=ah(x,y);return[mix(q[0],x+2*sin(t*1.4),u),mix(q[1],y,u)];});WRAP.set(c,o,s_/1.5);WRAP.part('ah',ah);SMELL.set(c,o,s_/1.5);
    SMELL.part('sb',(x,y)=>[x,y-b*2.4*sm(y,1600,700)]);const sh=(x,y)=>{const q=rot([x,y],[1010,600],T(3,[[43.0,.6,-1],[44.6,.6,4],[46.9,.5,-1],[48.2,.7,2]])(t)+b*.4);return[q[0],q[1]-b*2.4];};SMELL.part('sh',sh);
    const wm=T(0,[[44.6,.9,1]])(t),lid=Math.max(.16+.05*wm,blink(t,[41.7,45.9,48.9])),gz=[.75,T(.75,[[43.2,.3,.2],[46.6,.2,.05]])(t)];SMELL.eye(SMELL.D.eyes.N,sh,lid,gz,{pc:[1096,378],pr:[12,14.5],pk:[16,10],lw:8,flick:[-8,3,9,0],rim:5,hi:1});SMELL.eye(SMELL.D.eyes.F,sh,lid,gz,{pc:[1196,378],pr:[10.5,14],pk:[8,10],lw:7,flick:[-2,1,7,3],rim:5,hi:1});
    if(wm>.05)SMELL.line([[1130,540],[1146,546+3*wm],[1164,546+3*wm],[1180,538-4*wm]],sh,5);
    // his hand, clean, and hers: the last hand's breadth, then her fingers under his and his thumb closing over them
    const ap=T(1,[[40.62,.68,0,.93]])(t),sq=T(0,[[41.16,.3,1,.8]])(t),fall=(x,y)=>{const k=w(x,y);return[x,y+k*L-b*1.6*(1-k)];};
    const his=(x,y)=>{const u=sm(Math.hypot(x-1290,y-990),90,430);return fall(x-(112*ap)*u,y+(20*ap-5*sin(cl((t-41.15)/.35)*Math.PI))*u);},her=(x,y)=>fall(...rot([x,y],[1622,1100],11*ap)),th=(x,y)=>his(...rot([x,y],[1510,690],-9*(1-sq)));
    WRAP.set(c,o,s_/1.5);WRAP.part('cuff',(x,y)=>fall(x,y));WRAP.part('his',his);WRAP.part('her',her);WRAP.part('thumb',th);});}
function frame(c,t){if(t<C[0])year(c,t);else if(t<C[1])both(c,t);else if(t<C[2])grin(c,t);else if(t<C[3])before(c,t);else if(t<C[4])atDoor(c,t);else if(t<C[5])wash(c,t);else hand(c,t);const k=Math.max(sm(t,END-.75,END-.06),1-sm(t,0,.35));if(k>0){c.setTransform(1,0,0,1,0,0);c.fillStyle=`rgba(12,9,8,${k})`;c.fillRect(0,0,1920,1080);}}
module.exports={END,frame,init(){}};if(require.main===module)S.run(module.exports);
