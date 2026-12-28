// Scene 8, March. A year later. Approved sound: pre8.wav
const S=require('./stage'),F=require('./office');const {cam,trk,cl,mix,sm,sin,cos,gest,dirs,blink,rot,stand}=S;const V=S.talk('8');const END=50.2;
const A=require('./acting')(S,V),{des,jay,semm,mate,person,T,TI}=A;const anna=S.make('annab'),SMELL=new S.Fig('smell'),BOWL=new S.Fig('bowl'),WASH=new S.Fig('washp');for(const f of[anna,SMELL,BOWL,WASH])f.tint=TI;S.SOLE.annab=1888;S.MID.annab=490;
const DS=.372,SS=.343,JS=.322,AS=.337,MS=.325,C=[6.9,12.75,17.55,26.55,35.55,40.55];
const YEAR=[['Apr',57],['May',36],['June',6],['July',3],['Aug',5],['Sept',12],['Oct',11],['Nov',11],['Dec',8],['Jan',10],['Feb',2],['Mar',null]],CW=700/12,COL=i=>660+CW*(i+.5);
// the sum he is doing on the plaster: the ones before
const SUM=['39','38','32','16','10','6','11','57','36'],WT=[8.95,10.45,11.95,17.2,18.8,20.4];
function sum(c,t){c.save();c.font='28px HW';c.fillStyle='#2a221f';c.textAlign='right';SUM.forEach((s,i)=>{const t0=i<3?-9:WT[i-3]??99,a=cl((t-t0)/.6);if(a<=0)return;c.save();c.beginPath();c.rect(520,280+i*37,8+62*a,44);c.clip();c.fillText(s,584,312+i*37);c.restore();});c.restore();}
const sumY=t=>{let n=3;for(let i=0;i<WT.length;i++)if(t>WT[i]+.75)n=4+i;return 303+Math.min(n,8)*37;};
const writing=t=>WT.reduce((m,q)=>Math.max(m,sm(t,q-.12,q)*(1-sm(t,q+.62,q+.8))),0);
function wall(c,t,people,o={}){F.B.layer(c,'room',t);F.board(c,{months:YEAR,upto:12,names:true});F.sign(c,'Door One: mothers who died');sum(c,t);people();F.motes(c,t,14,420,1580);}
const FXJ=T(COL(0),[[.7,.45,COL(1)],[1.45,.4,COL(2)],[1.95,.35,COL(3)],[2.4,.35,COL(4)],[2.75,.35,COL(5)],[3.05,.35,COL(6)],[3.35,.35,COL(7)],[3.65,.35,COL(8)],[3.95,.35,COL(9)],[4.3,.4,COL(10)],[4.75,.5,COL(11)]]),FYJ=T(418,[[1.4,.4,440],[4.6,.5,372]]);
function year(c,t){cam(c,968,474,1.72);wall(c,t,()=>{
    const s=A.add(A.semmP(t),t,{});void s;
    const fx=FXJ(t),fy=FYJ(t)+2*sin(t*2.3),bx=mix(560,fx-150,.96)+2*sin(t*5)*sm(t,.5,1)*(1-sm(t,4.6,5)),at={x:bx,y:1004-3*Math.abs(sin(t*5.2))*sm(t,.5,1)*(1-sm(t,4.6,5)),s:JS,dir:1},h=S.inv('jayden',at,fx,fy);
    const j=A.add(A.jayP(t),t,{head:T(-6,[[1.5,.5,-3],[2.6,.5,-6],[4.7,.4,-9],[5.15,.35,-3],[6.2,.4,0]]),chest:T(1,[[4.7,.5,-2],[5.2,.4,2]]),gx:T(1,[[5.4,.16,.9]]),gy:T(-.7,[[1.5,.3,-.4],[4.6,.2,-.9],[5.5,.16,-.2]]),brow:T(.3,[[1.6,.4,.9],[4.8,.3,1.2]]),smile:T(.1,[[1.8,.5,.8],[4.7,.4,.35]])});const th=-58;j.armF={v:'point',w:[h[0]-Math.cos(th*S.R)*150,h[1]-Math.sin(th*S.R)*150],h:th+32};person(c,jay,'jayden',j,at);},{});F.caption(c,'April 1848','A year later',sm(t,.5,.9)*(1-sm(t,3.9,4.4)),{right:1});}
// he is at the other end of the board with his back half turned to the good news
function semmWrites(c,t,x){const w=writing(t),yy=sumY(t),tip=[574-10*sm(t%1.5,0,.5)*w+3*sin(t*27)*w,yy+4*sin(t*21)*w+(1-w)*26],at={x,y:1000,s:SS,dir:-1},h=S.inv('semm',at,tip[0]+8,tip[1]);
  const s=A.add(A.semmP(t),t,{head:T(5,[[7.1,.4,1],[8.6,.5,6],[11.35,.4,2],[12.4,.5,6],[17.9,.4,3],[19.2,.5,7],[21.8,.5,3],[23.8,.5,8],[25.2,.6,12]]),chest:T(3,[[7.2,.5,0],[8.8,.5,3],[23.9,.6,6]]),gx:T(.9,[[7.2,.16,.2],[8.5,.16,.95],[11.4,.16,.3],[12.2,.16,.95],[22.1,.18,.3],[23.6,.18,.8]]),gy:T(.0,[[7.2,.16,.2],[8.5,.16,-.1],[11.4,.16,.3],[12.2,.16,0],[22.1,.18,.4],[23.6,.18,.9]]),brow:T(.2,[[17.9,.4,.7],[24.0,.5,1]]),worry:T(.3,[[17.8,.5,.8],[23.9,.5,1]])});
  // he writes with the arm that is next to the wall
  const rest=T(0,[[22.6,.8,1]])(t),a=8,o=rot([1168-982,770-802],[0,0],a),w0=[722,1140];s.armF={v:'fPencil',w:[mix(h[0]-o[0],742,rest),mix(h[1]-o[1],1118,rest)],h:mix(a,84,rest)};   // the pencil stays in his hand when it drops
  person(c,semm,'semm',s,at);}
function both(c,t){cam(c,940,610,1.5);wall(c,t,()=>{semmWrites(c,t,818);
    const j=A.add(A.jayP(t),t,{head:T(-2,[[7.4,.4,2],[9.5,.35,-5],[11.3,.4,1],[12.3,.35,-3]]),chest:T(1,[[9.5,.4,4],[11.6,.5,-1]]),gx:()=>.95,gy:()=>-.15,brow:T(.4,[[8.4,.3,.9],[9.5,.3,1.2],[12.0,.2,1.5]]),smile:T(.1,[[9.4,.3,.3],[12.0,.35,1]])});const h=T(0,[[9.55,.4,1],[11.3,.6,.2],[12.0,.4,.8]])(t);j.armF={u:mix(40,4,h),f:mix(94,18,h),h:mix(98,10,h)};person(c,jay,'jayden',j,{x:1246,y:1004,s:JS,dir:-1});});}
function grin(c,t){cam(c,1286,588,1.86);wall(c,t,()=>{
    const d=A.add(A.desP(t),t,{head:T(-2,[[13.2,.35,4],[14.6,.4,-1],[15.4,.5,3]]),chest:T(0,[[13.1,.45,-3],[15.4,.6,1]]),gx:T(.9,[[15.5,.18,.95]]),brow:T(.4,[[13.1,.3,1.1],[15.6,.5,.4]]),smile:T(.6,[[13.1,.3,1],[15.6,.5,.4]]),worry:T(0,[[15.7,.5,.6]])});person(c,des,'des',d,{x:1488,y:1000,s:DS,dir:-1});
    const t2=t>=15.2,j=A.add(A.jayP(t),t,{head:T(-4,[[13.0,.3,2],[13.7,.3,-4],[14.8,.4,3],[16.0,.35,-4],[17.2,.4,3]]),chest:T(0,[[12.9,.4,3],[15.3,.5,-1],[16.0,.4,3]]),smile:T(1,[[14.9,.5,.3],[15.5,.4,-.2]]),brow:T(1.2,[[14.9,.4,.3],[16.0,.3,.9]]),gx:T(.9,[[14.7,.16,-.8],[15.25,.05,.95]]),gy:T(-.3,[[15.3,.2,-.1]]),worry:T(0,[[15.5,.4,.6]])});person(c,jay,'jayden',j,{x:1130,y:1004,s:JS,dir:t2?-1:1});});}
function before(c,t){cam(c,812,520,1.98);wall(c,t,()=>{const k=T(0,[[20.55,.95,1,.92]])(t);if(t>20.4){const step=Math.abs(sin((t-20.6)*6.4))*(1-k)*(t>20.6?1:0);const d=A.add(A.desP(t,{low:LOWB}),t,{head:T(2,[[21.0,.5,4],[21.8,.4,-1],[23.4,.5,5],[25.3,.6,8]]),chest:T(3,[[21.8,.45,5],[23.6,.6,3]]),gx:T(.9,[[24.2,.18,.6],[25.4,.18,.4]]),gy:T(.1,[[24.2,.18,.3],[25.4,.18,.8]]),brow:T(.4,[[21.8,.3,1],[24.6,.5,.8]]),worry:T(.4,[[21.8,.4,1]]),smile:()=>.35});person(c,des,'des',d,{x:mix(1420,1092,k),y:1002-8*step,s:DS,dir:-1});}semmWrites(c,t,808);});}
// ---------------------------------------------------------------- the office side: Anna at the door
function room(c,t,people,o={}){F.O.layer(c,'room',t);F.windowLight(c,t);F.list(c,{tiny:1});F.clock(c,592,372,46,615);F.O.layer(c,'desk',t);people();F.lamp(c,t);F.motes(c,t);}
function annaP(t){return{x:0,y:0,chest:1.5+A.br(t,4,.5),sh:A.br(t,4,2),head:0,legs:stand(anna),armN:{},armF:{u:0,f:0},skirt:.05*sin(t*1.1),braid:2*sin(t*1.3),face:{smile:.7,brow:.1,worry:.1,gaze:[.7,.1],lid:Math.max(.05,blink(t,[27.4,30.1,32.0,34.3]))},baby:{head:4*sin(t*1.9),hy:0,blink:blink(t,[28.4,31.2,33.6])}};}
function atDoor(c,t){const early=t<29.2;cam(c,early?640:800,early?640:640,early?1.72:1.72);room(c,t,()=>{
    const k=T(0,[[26.6,.9,1,.95]])(t);
    if(early){const m=A.mateP(t,{shut:1});const bite=t>27.75?Math.abs(sin((t-27.75)*6.2))*(t<29.1?1:0):0;m.head=6+3*bite;m.chest=5;m.face.gaze=[.9,.8];m.face.big=t>27.8?.75:1;m.face.worry=t>27.8?.6:0;m.lv.bloom=.2;m.lv.droop=T(.2,[[27.6,.4,.75]])(t);m.lv.kick=0;person(c,mate,'mate',m,{x:372,y:992,s:MS,dir:1});}
    const a=annaP(t);a.head=T(0,[[26.8,.5,3],[28.0,.4,9],[29.1,.4,-2],[30.6,.5,2],[33.3,.35,-4],[34.6,.6,-1]])(t);a.chest+=T(3,[[27.4,.6,0],[29.5,.5,4],[33.5,.5,0]])(t);if(early){a.face.gaze=[T(.8,[[27.9,.16,-.9]])(t),T(0,[[27.9,.16,.9]])(t)];a.face.smile=T(.6,[[28.0,.3,1]])(t);a.baby.head=T(-6,[[27.3,.4,-20]])(t)+5*(t>27.7?Math.abs(sin((t-27.7)*6.2)):0);a.baby.hx=T(0,[[27.3,.4,-14]])(t);}
    else{a.face.gaze=[.85,T(-.2,[[31.6,.16,.3],[33.2,.14,-.25]])(t)];a.face.brow=T(.1,[[33.2,.2,1.1],[34.5,.5,.5]])(t);a.face.smile=T(.7,[[33.3,.3,.1],[34.9,.5,.5]])(t);a.face.worry=T(.1,[[33.3,.3,.5]])(t);}
    const o=T(0,[[29.35,.5,1,.8]])(t);a.armF=early?{u:6,f:44,h:52}:{u:mix(6,2,o),f:mix(44,8,o),h:mix(52,8,o)};person(c,anna,'annab',a,{x:early?mix(470,600,k):600,y:1000-(early?7*Math.abs(sin(k*Math.PI*2.5)):0),s:AS,dir:1});
    if(!early){const go=T(0,[[33.95,.35,.12],[34.3,1.5,1,.99]])(t),s=A.add(A.semmP(t),t,{head:T(3,[[30.2,.5,-1],[31.3,.5,5],[32.2,.4,10],[33.1,.35,-3],[33.9,.4,2]]),chest:T(0,[[31.1,.5,5],[32.3,.35,-3],[33.2,.4,2]]),gx:T(.9,[[31.2,.16,.8],[32.2,.16,.4],[33.05,.16,.95]]),gy:T(0,[[31.2,.16,.6],[32.2,.16,.95],[33.05,.16,0]]),brow:T(.2,[[32.3,.3,.9],[33.2,.3,1]]),worry:T(.3,[[32.2,.35,1]]),smile:T(-.1,[[30.4,.5,.3],[32.2,.3,-.4]])});
      const r=T(0,[[31.1,.55,1,.85],[32.18,.32,.42,.9],[33.05,.4,.55],[33.9,.4,0]])(t),wt=T(0,[[33.05,.35,1],[33.95,.4,0]])(t);s.armF=gest(semm,'F',cl(r),'fPalm',[68-6*wt,-14-52*wt,6-50*wt]);const wk=sm(t,34.15,34.4);if(wk>0){const ph=(t-34.2)*2*Math.PI/.86;const leg=(q)=>({x:cos(q)*150,y:Math.max(0,-sin(q))*46,a:sin(q)*16});const b=stand(semm),l1=leg(ph),l2=leg(ph+Math.PI);s.legs={F:{x:b.F.x+l1.x*wk,y:b.F.y-l1.y*wk,a:-l1.a*wk},N:{x:b.N.x+l2.x*wk,y:b.N.y-l2.y*wk,a:-l2.a*wk}};s.y=wk*(20-10*Math.abs(cos(ph)));s.coat=-1.1*wk;s.armN={u:-20*cos(ph)*wk,f:(-16*cos(ph)-14)*wk};s.armF={u:20*cos(ph)*wk,f:(16*cos(ph)-10)*wk};s.head=2;s.face.gaze=[.9,.2];}
      person(c,semm,'semm',s,{x:1062+go*560,y:1000,s:SS,dir:t<34.15?-1:1});}});}
// every finger
function wash(c,t){cam(c,1010,610,1.9);room(c,t,()=>{const s_=.615,o=q=>[1040+(q[0]/1.5-960)*s_,330+(q[1]/1.5-80)*s_];
    // faster, slower, a pause to look, then again: never an even beat
    const sp=t*7.4+1.1*sin(t*1.3)+.6*sin(t*.7),lift=T(0,[[37.25,.35,1],[38.35,.4,0]])(t),slow=(.8+.2*sin(t*1.9))*(1-.75*lift),r=sin(sp)*slow,tw=sin(t*2.1)*.8+lift*.5;
    c.fillStyle='rgba(40,30,34,.30)';c.beginPath();c.ellipse(960,1010,190,16,0,0,7);c.fill();
    const E=(x,y,a_,b_,f,st)=>{const q=o([x*1.5,y*1.5]);c.beginPath();c.ellipse(q[0],q[1],a_*s_,b_*s_,-.01,0,7);if(f){c.fillStyle=TI(f);c.fill();}if(st){c.strokeStyle='#1a1512';c.lineWidth=st;c.stroke();}};
    BOWL.set(c,o,s_/1.5);BOWL.part('stool',(x,y)=>[x,y]);E(1076,728,171,42,'#f1ece0',3.4);E(1076,731,152,33,'#cfc6b4',2);E(1076,738,140,25,'#a9bcc0',0);
    const wx=1062,wy=738;c.strokeStyle=TI('#dfe9ea');c.lineWidth=1.8;for(let i=0;i<4;i++){const k=((t*.9+i/4)%1);c.globalAlpha=(1-k)*.9*(1-.6*lift);const q=o([wx*1.5,wy*1.5]);c.beginPath();c.ellipse(q[0]+3*r,q[1],(30+100*k)*s_,(6+17*k)*s_,0,0,7);c.stroke();}c.globalAlpha=1;
    const at={x:916,y:1012,s:.372,dir:1},s=A.semmP(t);s.chest+=9+1.2*r;s.head+=T(9,[[36.4,.6,6],[37.3,.4,13],[38.4,.5,8],[39.9,.5,5]])(t)+r*.6;s.y+=10;s.x=(s.x||0)+8;s.face.lid=Math.max(T(.34,[[37.3,.3,.2],[38.4,.3,.34]])(t),blink(t,[36.6,39.3]));s.face.gaze=[.85,1];s.face.brow=T(.25,[[37.3,.3,.7],[38.6,.5,.3]])(t);s.face.worry=.6;s.face.smile=-.2;
    const [fx,fy]=o([wx*1.5,(wy-6)*1.5]),n=S.inv('semm',at,fx-74,fy-40-24*lift);const w=require('./handacts').wash(semm,s,{x:n[0],y:n[1],a:20-6*lift,r,tw});s.armN={...w.N,late:0};s.armF=w.F;person(c,semm,'semm',s,at);
    BOWL.set(c,o,s_/1.5);
    // the water closes over his fingertips
    c.save();c.beginPath();const q0=o([1076*1.5,738*1.5]);c.ellipse(q0[0],q0[1],140*s_,25*s_,0,0,7);c.clip();c.globalAlpha=.55*(1-lift);c.fillStyle=TI('#a9bcc0');c.beginPath();c.ellipse(q0[0]+8*s_+3*r,q0[1]+10,96*s_,15*s_,0,0,7);c.fill();c.restore();
    for(const [x,y,w_,p_]of[[1168,742,13,0],[1026,752,12,2.6],[1190,735,8,3.3]]){const q=o([(x+4*r+3*sin(t+p_))*1.5,(y+1.4*sin(t*2+p_))*1.5]);c.fillStyle='#eef3f2';c.beginPath();c.ellipse(q[0],q[1],w_*s_,w_*.42*s_,0,0,7);c.fill();c.strokeStyle='#8ba3a8';c.lineWidth=1.1;c.stroke();}
    BOWL.part('front',(x,y)=>[x,y]);
    for(let i=0;i<5;i++){const T_=.55+.09*i,k=((t+i*.21)%T_)/T_,n_=Math.floor((t+i*.21)/T_),q=o([(1034+17*i+12*sin(n_*7.3+i*2))*1.5,(700-18*lift+(38+18*lift)*k*k)*1.5]);if(q[1]>o([0,(wy+4)*1.5])[1])continue;c.beginPath();c.ellipse(q[0],q[1],1.6,2.6,0,0,7);c.fillStyle='#e6f0f1';c.fill();c.lineWidth=.9;c.strokeStyle='#7f9aa0';c.stroke();}});}
const LOWB=T(0,[[19.0,1.0,.25]]);
// she takes it in both of hers
function hand(c,t){cam(c,900,560,1.9);room(c,t,()=>{const s_=.62,X0=840,o=q=>[X0-(q[0]/1.5-960)*s_,300+(q[1]/1.5-60)*s_];const low=T(92,[[41.75,1.1,0,.95],[47.6,.7,10]])(t),sn=T(0,[[43.7,.6,1],[45.4,.6,.1]])(t),nod=T(0,[[46.72,.26,8],[47.05,.24,-3],[47.35,.24,6],[47.7,.35,0]])(t),b=A.br(t,2,1);
    SMELL.set(c,o,s_/1.5);const L=low*1.5;
    const ah=(x,y)=>{const q=rot([x,y],[1850,700],T(7,[[42.6,.8,0],[45.6,.6,4]])(t)*-1+nod*-1-sn*1.2);return[q[0],q[1]-(1-sn)*3];};
    const w=(x,y)=>{const d=Math.hypot((x-1590)/330,(y-660)/330);return Math.exp(-d*d*2.2)*(1-sm(x,1700,1760)*sm(y,900,1100))*(1-sm(y,880,1120)*.9);};
    SMELL.part('ab',(x,y)=>[x,y-b*2*sm(y,1600,800)]);const bh=(x,y)=>rot([x,y],[2160,840],4*sin(t*1.2)+T(0,[[43.0,.5,5],[46.9,.4,-4]])(t));SMELL.part('bh',bh);SMELL.part('br',(x,y)=>{const u=sm(y,560,860),q=ah(x,y);return[mix(q[0],x+2*sin(t*1.4),u),mix(q[1],y,u)];});SMELL.part('ah',ah);
    SMELL.part('sb',(x,y)=>[x,y-b*2.4*sm(y,1600,700)]);const sh=(x,y)=>{const q=rot([x,y],[1010,600],T(3,[[43.0,.6,-1],[44.6,.6,4],[46.9,.5,-1],[48.2,.7,2]])(t)+b*.4);return[q[0],q[1]-b*2.4];};SMELL.part('sh',sh);
    const wm=T(0,[[44.6,.9,1]])(t),lid=Math.max(.16+.05*wm,blink(t,[41.7,45.9,48.9])),gz=[.75,T(.75,[[43.2,.3,.2],[46.6,.2,.05]])(t)];SMELL.eye(SMELL.D.eyes.N,sh,lid,gz,{pc:[1096,378],pr:[12,14.5],pk:[16,10],lw:8,flick:[-8,3,9,0],rim:5,hi:1});SMELL.eye(SMELL.D.eyes.F,sh,lid,gz,{pc:[1196,378],pr:[10.5,14],pk:[8,10],lw:7,flick:[-2,1,7,3],rim:5,hi:1});
    if(wm>.05)SMELL.line([[1130,540],[1146,546+3*wm],[1164,546+3*wm],[1180,538-4*wm]],sh,5);
    SMELL.part('arms',(x,y)=>{const k=w(x,y);return[x,y+k*L-b*1.6*(1-k)];});});}
function frame(c,t){if(t<C[0])year(c,t);else if(t<C[1])both(c,t);else if(t<C[2])grin(c,t);else if(t<C[3])before(c,t);else if(t<C[4])atDoor(c,t);else if(t<C[5])wash(c,t);else hand(c,t);const k=Math.max(sm(t,END-.75,END-.06),1-sm(t,0,.35));if(k>0){c.setTransform(1,0,0,1,0,0);c.fillStyle=`rgba(12,9,8,${k})`;c.fillRect(0,0,1920,1080);}}
module.exports={END,frame,init(){}};if(require.main===module)S.run(module.exports);
