// Episode 2, scene 12: Under the street. Down the hole with a lantern, along to the well, up the pipe. Then the kerb. Approved sound: preL12.wav
const S=require('./stage'),{Place}=require('./place'),{cam,cl,mix,sm,rot,sin,cos,trk,R}=S;const V=S.talk('L12'),END=50.9;V.END=END;const T=trk;
const LS=require('./lstreet'),ST=LS.make('day'),L=require('./lcast')(V,ST);Object.assign(L.CAST,{navvy:{sole:1888,mid:640,ny:30,s:.36,f:0,n:0,step:260},navvy2:{sole:1888,mid:640,ny:30,s:.35,f:0,n:0,step:260},whitesit:{sole:1745,mid:700,s:.39,f:0,n:0,who:'white'},snowsit:{sole:1950,mid:760,s:.365,f:0,n:0,who:'snow'}});
const {p:P,at:AT,person:PE}=L,K=require('./gkit'),U=new Place('under');const INK='#1a1512',PY=1578;
S.CAST.navvy2={...require('./people/navvy.js')(S)};
const G=n=>L.get(n);const nav2=G('navvy2'),TWO=S.CAST.navvy2.TWO,t0=nav2.tint;nav2.tint=x=>t0(TWO[x]||x);
// their scarves: it is still cold
const sn=G('snow');sn.D.parts.scarf=S.art('snowsit').parts.scarf;{const part=sn.part;sn.part=function(n,W){part.call(this,n,W);if(n==='collar'&&!this.noScarf)part.call(this,'scarf',(x,y)=>{const a=this.neck(x,y),u=sm(y,700,1000);return[a[0]+u*(this.p.scarfx||0),a[1]];});};}
const des=G('desl'),jay=G('jayden');K.rest(jay);G('mate');G('white');for(const n of['navvy','whitesit','snowsit'])G(n);
const C=[0,1.62,14.42,28.32,28.32,29.92,33.08,40.42,47.16],shot=t=>{let i=0;while(i+1<C.length&&t>=C[i+1])i++;return i;};
const poly=(c,Q,f,w,st)=>{c.beginPath();Q.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();if(f){c.fillStyle=f;c.fill();}if(w){c.strokeStyle=st||INK;c.lineWidth=w;c.lineJoin='round';c.stroke();}};
const line=(c,Q,w,st=INK)=>{c.beginPath();Q.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.strokeStyle=st;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.stroke();};
// ---------------------------------------------------------------- the lantern. (x,y) = where it hangs from
function lantern(c,x,y,s,a,t){c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);const f=.5+.3*sin(t*9.1)+.2*sin(t*14.7);line(c,[[0,0],[0,10]],5);c.beginPath();c.arc(0,26,17,Math.PI*1.02,-.02);c.strokeStyle=INK;c.lineWidth=5;c.stroke();
  poly(c,[[-13,26],[13,26],[20,40],[-20,40]],'#5a4a38',4);poly(c,[[-17,40],[17,40],[20,86],[-20,86]],'#f6c65a',4);poly(c,[[-9,44],[9,44],[11,82],[-11,82]],'#ffe9a8');c.fillStyle='#fff8dc';c.beginPath();c.ellipse(0,69-3*f,4.6,11+3*f,0,0,7);c.fill();line(c,[[-9,41],[-11,85]],2.6);line(c,[[9,41],[11,85]],2.6);poly(c,[[-23,86],[23,86],[19,100],[-19,100]],'#5a4a38',4);c.restore();}
const glow=(c,x,y,r,k,col='255,200,96')=>{for(const [q,a]of[[1,.10],[.66,.13],[.36,.17]]){c.fillStyle='rgba('+col+','+a*k+')';c.beginPath();c.ellipse(x,y,r*q,r*q*.92,0,0,7);c.fill();}};
// ---------------------------------------------------------------- the slab outside number forty
const SX=1928,SW=286,SYB=1520,SYF=1584;
function slab(c,lift,open){ // open: it has gone, the hole shows
  const hole=[[SX+18,SYB],[SX+SW-14,SYB],[SX+SW,SYF],[SX,SYF]];poly(c,hole,'#17110f',5);c.save();c.beginPath();hole.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.clip();poly(c,[[SX,SYB],[SX+SW,SYB],[SX+SW,SYB+34],[SX,SYB+34]],'#4a2f24');for(let r=0;r<3;r++)for(let i=0;i<9;i++)line(c,[[SX+i*36+(r&1?18:0),SYB+r*13+2],[SX+i*36+(r&1?18:0),SYB+r*13+11]],2.4,'#2a1a14');for(let r=1;r<3;r++)line(c,[[SX,SYB+r*13],[SX+SW,SYB+r*13]],2.4,'#2a1a14');
  if(open)glow(c,SX+SW/2,SYF-8,120,1.2);c.restore();if(open)return;
  const a=lift,h=(x,y)=>rot([x,y],[SX+SW,y+4],a);const tl=h(SX+18,SYB-4),tr=[SX+SW-14,SYB-4],br=[SX+SW,SYF-4],bl=h(SX,SYF-4);poly(c,[bl,br,[br[0],br[1]+18],[bl[0],bl[1]+18]],'#77736b',5);poly(c,[tl,tr,br,bl],'#aaa69b',5);line(c,[[mix(bl[0],br[0],.2),mix(tl[1],bl[1],.4)],[mix(bl[0],br[0],.36),mix(tl[1],bl[1],.62)],[mix(bl[0],br[0],.5),mix(tl[1],bl[1],.55)]],3,'#6f6b63');line(c,[[mix(tl[0],tr[0],.62),mix(tl[1],bl[1],.3)],[mix(tl[0],tr[0],.8),mix(tl[1],bl[1],.36)]],3,'#8b877d');line(c,[[mix(bl[0],br[0],.66),mix(tr[1],br[1],.74)],[mix(bl[0],br[0],.9),mix(tr[1],br[1],.7)]],3,'#c2beb3');}
// ---------------------------------------------------------------- who stands where
const wLip=t=>V.lip('white',t)[0];
function whiteP(t,o={}){const p=P('white',t);p.scarf=1;p.face.worry=.75;p.face.brow=.1;p.face.smile=-.35-1.3*p.face.open;return p;}
function snowP(t){const p=P('snow',t);p.face.brow=.1;p.face.worry=.45;p.face.smile=-.15;return p;}
function jayP(t){const p=P('jayden',t);p.face.smile=-.1;p.armF=K.gestR(jay,0);return p;}
function desP(t){const p=P('desl',t);p.armF={v:'kettle',u:sin(t*1.5),f:1.2*sin(t*1.5-.4)};p.ket={a:1.6*sin(t*1.9)};p.face.smile=0;p.face.worry=.6;return p;}
const mateP=t=>{const p=P('mate',t);p.armN={v:'shut',u:-4,f:-16};return p;};
const add=(p,t,o)=>{for(const k of['head','chest','hip','x'])if(o[k])p[k]+=o[k](t);for(const k of['brow','worry','smile'])if(o[k])p.face[k]=o[k](t);if(o.gx)p.face.gaze=[o.gx(t),o.gy(t)];return p;};
// ---------------------------------------------------------------- 1: up comes the slab
const BX=[[250,460],[1130,1650]],flip=(x,y)=>{const [a,b]=BX,d=[b[0]-a[0],b[1]-a[1]],l=Math.hypot(...d),u=[d[0]/l,d[1]/l],k=(x-a[0])*u[0]+(y-a[1])*u[1],q=[a[0]+u[0]*k,a[1]+u[1]*k];return[2*q[0]-x,2*q[1]-y];};
const HEEL=flip(1196,1720);
function lever(c,t){const u=T(0,[[-.2,.9,.45,.95],[.55,.95,1,.95]])(t),a=-14*u,off=[-86,64];const b=(x,y)=>{const q=rot([x,y],HEEL,a);return[q[0]+off[0],q[1]+off[1]];};
  const p=P('navvy',t);p.chest=10-11*u+1.2*sin(t*13)*(u<.95?1:.2);p.hip=5-3*u;p.y=36+18*u;p.x=24-86*u;p.head=7-3*u;p.hold=Z=>Z.part('bar',(x,y)=>b(...flip(x,y)));p.armN={w:b(530,1000),h:a+36*u+10};p.armF={w:b(866,1124),h:a};p.face={open:0,smile:-.4,brow:-.3,worry:.2,gaze:[.8,1],lid:.12};PE(c,'navvy',p,AT('navvy',1720,1602,1));return u;}
function open1(c,t){cam(c,1960,1200,1);ST.back(c,t,{});ST.pump(c,t,{handle:false});const u=T(0,[[-.2,.9,.45,.95],[.55,.95,1,.95]])(t);
  const m=mateP(t);add(m,t,{gx:()=>.9,gy:()=>1,head:()=>9,chest:()=>5});PE(c,'mate',m,AT('mate',1051,PY,1));const d=desP(t);add(d,t,{gx:()=>.9,gy:()=>.9,head:()=>5,chest:()=>3});PE(c,'desl',d,AT('desl',1203,PY,1));const j=jayP(t);add(j,t,{gx:()=>.9,gy:T(.6,[[.7,.16,.9]]),head:T(6,[[.7,.5,10]]),chest:T(2,[[.7,.6,6]]),brow:T(.2,[[.8,.3,.8]])});PE(c,'jayden',j,AT('jayden',1355,PY,1));
  const s=snowP(t);add(s,t,{gx:()=>.7,gy:()=>1,head:()=>9,chest:()=>5});PE(c,'snow',s,AT('snow',2702,PY,-1));const w=whiteP(t);add(w,t,{gx:()=>.75,gy:()=>1,head:()=>9,chest:()=>4});PE(c,'white',w,AT('white',2520,PY+4,-1));
  // his mate has the lantern
  const n=P('navvy2',t);n.chest=5;n.head=8;n.armN={u:4+1.5*sin(t*1.7),f:4,h:4};n.armF={u:-14,f:-20,h:-14};n.hold=Z=>{const a=Z.arm.N.hand(520,850),b=Z.arm.F.hand(808,1190);Z.line([a,[a[0]+30,a[1]+130],[mix(a[0],b[0],.6),b[1]+20],b],(x,y)=>[x,y],15);Z.line([a,[a[0]+30,a[1]+130],[mix(a[0],b[0],.6),b[1]+20],b],(x,y)=>[x,y],8,'#b98f55');for(let i=0;i<3;i++){const o=[];for(let j=0;j<=16;j++){const q=j/16*2*Math.PI;o.push([a[0]-6+i*7+(34+i*5)*sin(q),a[1]+66+(78-i*6)*(-cos(q))]);}Z.line(o,(x,y)=>[x,y],14);Z.line(o,(x,y)=>[x,y],7.4,i%2?'#a57c46':'#c39a60');}};n.face={smile:0,gaze:[.7,1],lid:.1,brow:.2};const at=AT('navvy2',2320,1590,-1);PE(c,'navvy2',n,at);const h=nav2.arm.F.hand(808,1190),g=[at.x-(h[0]-640)*at.s,at.y+(h[1]-1888)*at.s];glow(c,g[0],g[1]+44,110,.8);lantern(c,g[0],g[1]-6,.86,.03*sin(t*2.6),t);nav2.set(c,q=>[at.x-(q[0]-640)*at.s,at.y+(q[1]-1888)*at.s],at.s);nav2.arms('F');
  lever(c,t);slab(c,9.5*u);ST.air(c,t,{});}
// ---------------------------------------------------------------- 2: down, along, up
const kf=(K_)=>t=>{let i=0;while(i+2<K_.length&&t>=K_[i+1][0])i++;const a=K_[i],b=K_[i+1],h=b[0]-a[0],u=cl((t-a[0])/h),z=K_[i-1]||a,y=K_[i+2]||b;return[1,2].map(k=>{const m0=(b[k]-z[k])/((b[0]-z[0])||1)*h,m1=(y[k]-a[k])/((y[0]-a[0])||1)*h,u2=u*u,u3=u2*u;return(2*u3-3*u2+1)*a[k]+(u3-2*u2+u)*m0+(-2*u3+3*u2)*b[k]+(u3-u2)*m1;});};
const PATH=kf([[1.62,548,318],[2.1,548,322],[4.2,556,560],[5.0,578,612],[6.5,742,694],[7.2,846,742],[8.4,1010,800],[9.5,1236,842],[10.2,1330,846],[11.7,1356,838],[12.5,1398,690],[13.3,1408,330],[13.75,1406,236],[14.42,1406,230]]),Z2=2.5;
const DROPS=[9.7,10.6,11.5,28.52,29.62];      // when each drip lands (they are in the sound)
const WX=1394,WY=906,WR=157,HOLE=[1240,846];
function wellWater(c,t){const body=[[WX-WR,WY],[1237,948],[1290,970],[1350,982],[1410,985],[1470,981],[1520,968],[1552,947],[WX+WR,WY]];
  const tint=.10+.09*DROPS.filter(d=>t>d+.2).length*(t>20?.6:1);
  c.save();c.beginPath();body.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();c.clip();c.fillStyle='#4d93ac';c.fillRect(1230,880,330,120);c.fillStyle='rgba(28,70,92,.35)';c.fillRect(1230,948,330,60);c.fillStyle='rgba(120,190,206,.35)';poly(c,[[1262,900],[1290,900],[1296,975],[1270,966]],'rgba(170,220,230,.30)');poly(c,[[1500,900],[1514,900],[1516,972],[1504,976]],'rgba(170,220,230,.26)');
  c.fillStyle='rgba(60,70,76,.62)';c.fillRect(1398,900,36,62);c.fillStyle='rgba(30,40,46,.6)';c.fillRect(1424,900,10,62);
  // what comes in with every drip
  for(const d of DROPS){const v=t-d;if(v<0||v>9)continue;const k=1-Math.exp(-v*1.1),a=.62*Math.exp(-v*.24);for(const [f,q]of[['rgba(106,84,34,'+a*.55+')',1],['rgba(92,70,26,'+a*.7+')',.6]]){c.fillStyle=f;c.beginPath();for(let i=0;i<7;i++){const x=1256+k*(18+i*9)+4*sin(t*.8+i*2),y=916+k*(12+7*(i%4))+3*sin(t*.6+i),r=(5+k*(11+4*(i%3)))*q;c.moveTo(x+r,y);c.ellipse(x,y,r,r*.72,0,0,7);}c.fill();}}
  c.restore();
  c.fillStyle='#86bccb';c.beginPath();c.ellipse(WX,WY,WR,29,0,0,7);c.fill();c.fillStyle='rgba(104,86,40,'+Math.min(.5,tint)+')';c.beginPath();c.ellipse(1300,WY+2,72+8*tint*10,17,0,0,7);c.fill();c.save();c.beginPath();c.ellipse(WX,WY,WR,29,0,0,7);c.clip();
  for(let i=0;i<3;i++){const u=((t*.16+i/3)%1);c.strokeStyle='rgba(226,246,250,'+.6*sin(u*Math.PI)+')';c.lineWidth=2;c.beginPath();c.ellipse(1416,WY,24+110*u,5+20*u,0,0,7);c.stroke();}
  for(const d of DROPS){const v=t-d;if(v<0||v>1.5)continue;for(const l of[0,.16]){const u=(v-l)/1.2;if(u<=0||u>=1)continue;c.strokeStyle='rgba(240,250,250,'+.95*(1-u)+')';c.lineWidth=2.6*(1-u)+.6;c.beginPath();c.ellipse(1256,WY+5,5+72*u,1.6+14*u,0,0,7);c.stroke();}}
  c.restore();c.strokeStyle='#dff2f6';c.lineWidth=2.4;c.beginPath();c.ellipse(WX,WY,WR-1,28,0,.12,Math.PI-.12);c.stroke();c.strokeStyle='#2a4d5c';c.lineWidth=2;c.beginPath();c.ellipse(WX,WY,WR,29.5,0,0,7);c.stroke();
  // the pipe stands in front of the back half of the water
  for(const [x,w,f]of[[1397,36,'#6e6861'],[1403,6,'#91897d'],[1418,6,'#3b3d41'],[1424,7,'#54504d']]){c.fillStyle=f;c.fillRect(x,872,w,35);}line(c,[[1398,872],[1398,905]],2.6);line(c,[[1433,872],[1433,905]],2.6);c.strokeStyle='#e8f6f8';c.lineWidth=1.8;c.beginPath();c.ellipse(1416,907,21,4,0,0,Math.PI);c.stroke();}
const FLOW=[[752,688],[776,697],[788,728],[800,762],[824,794],[880,808],[955,820],[1004,838],[1050,858],[1110,862],[1176,856]],FL=(()=>{const a=[0];for(let i=1;i<FLOW.length;i++)a.push(a[i-1]+Math.hypot(FLOW[i][0]-FLOW[i-1][0],FLOW[i][1]-FLOW[i-1][1]));return a;})(),LEN=FL[FL.length-1];
const flowAt=d=>{let i=0;while(i+2<FL.length&&d>=FL[i+1])i++;const u=cl((d-FL[i])/(FL[i+1]-FL[i]));return[mix(FLOW[i][0],FLOW[i+1][0],u),mix(FLOW[i][1],FLOW[i+1][1],u)];};
function seep(c,t){ // brown water, creeping: a wet skin, and glints that travel along it
  const wet=(k,f,ph)=>{const A=[],B=[];for(let i=0;i<=70;i++){const u=i/70,p=flowAt(u*LEN),q=flowAt(Math.min(LEN,u*LEN+3)),a=u>.985?0:Math.atan2(q[1]-p[1],q[0]-p[0]),w=(6+9*sin(Math.min(1,u*1.5)*Math.PI*.5)*(1-.35*sm(u,.8,1)))*k,up=w*(1+.30*sin(u*31+ph)+.16*sin(u*67-t*1.4)),dn=w*(1.1+.42*sin(u*23+ph*2)+.2*sin(u*53+1)+.10*sin(u*40-t*1.1));A.push([p[0]-sin(a)*dn,p[1]+cos(a)*dn]);B.push([p[0]+sin(a)*up,p[1]-cos(a)*up]);}poly(c,A.concat(B.reverse()),f);};
  wet(1.7,'rgba(58,40,16,.42)',0);wet(1.05,'rgba(112,86,34,.80)',1.3);wet(.55,'rgba(142,112,48,.85)',2.1);
  for(let i=0;i<13;i++){const d=((i/13*LEN+t*26)%LEN),p=[];for(let j=0;j<5;j++)p.push(flowAt(Math.min(LEN,d+j*(3+i%3))));const o=((i%3)-1)*4.2,k=sin(d/LEN*Math.PI);line(c,p.map(([x,y])=>[x,y+o]),i%2?3:2.2,'rgba('+(i%2?'214,184,108':'92,68,26')+','+.8*k+')');}
  // through the wall of the well, and down the inside
  line(c,[[1170,857],[1192,852],[1212,848],[HOLE[0],HOLE[1]]],13,'rgba(58,40,16,.55)');line(c,[[1170,857],[1192,852],[1212,848],[HOLE[0],HOLE[1]]],6.5,'#806229');
  poly(c,[[1235,842],[1243,841],[1245,852],[1242,866],[1241,881],[1238,881],[1236,862]],'#7a5c24',1.6,'#2a1d10');
  for(const d of DROPS){const v=t-(d-.20);if(v>-.7&&v<=0){const r=5.4*(1+v/.75);c.fillStyle='#8a6a2c';c.strokeStyle='#2a1d10';c.lineWidth=1.6;c.beginPath();c.ellipse(1241,880+r*.6,r*.8,r,0,0,7);c.fill();c.stroke();}else if(v>0&&v<.20){const u=v/.20,y=mix(884,WY+4,u*u),x=mix(1242,1256,u);c.fillStyle='#8a6a2c';c.strokeStyle='#2a1d10';c.lineWidth=1.6;c.beginPath();c.ellipse(x,y,4,6.4,0,0,7);c.fill();c.stroke();}}
  for(const d of DROPS){const v=t-d;if(v>0&&v<.34)for(let i=0;i<5;i++){const a=(-150+i*30)*R,s=36+8*(i%2),x=1256+cos(a)*s*v*1.3,y=WY+3+sin(a)*s*v*1.6+190*v*v;c.fillStyle='#a08040';c.beginPath();c.arc(x,y,2.2*(1-v),0,7);c.fill();}}}
function scum(c,t){c.save();c.beginPath();c.ellipse(517,652,178,58,.02,0,7);c.clip();for(let i=0;i<7;i++){const u=((t*.035+i/7)%1),a=.5*sin(u*Math.PI);c.strokeStyle='rgba(150,124,56,'+a+')';c.lineWidth=3.4;c.beginPath();c.ellipse(517,654,30+140*u,8+42*u,.02,(i*1.3+t*.12)%6.28,(i*1.3+t*.12)%6.28+1.7);c.stroke();}
  // slow fat bubbles
  for(let i=0;i<5;i++){const L_=2.3+.5*i,q=(t+i*1.37)%L_,x=400+((i*83+Math.floor((t+i*1.37)/L_)*61)%230),y=640+((i*37)%34);if(q<1.5){const r=9*sm(q,0,1.3);c.fillStyle='#7f6a2c';c.strokeStyle='#33280f';c.lineWidth=2.2;c.beginPath();c.ellipse(x,y,r,r*.72,0,Math.PI,0);c.fill();c.stroke();}else if(q<1.95){const u=(q-1.5)/.45;c.strokeStyle='rgba(190,164,90,'+(1-u)+')';c.lineWidth=2;c.beginPath();c.ellipse(x,y,8+12*u,3+5*u,0,0,7);c.stroke();}}c.restore();}
function under(c,t,fx,fy,z,lit){cam(c,fx,fy,z);U.layer(c,'room',0);U.layer(c,'sludge',0);scum(c,t);U.layer(c,'front',0);seep(c,t);wellWater(c,t);
  const rise=sm(t,11.6,12.1)*(1-sm(t,13.6,13.9));if(rise>0)for(let i=0;i<9;i++){const u=((t*1.15+i/9)%1),y=mix(900,360,u);line(c,[[1407+4*(i%3),y],[1407+4*(i%3),y-20]],3,'rgba(206,226,232,'+.75*rise*sin(u*Math.PI)+')');}}
function down(c,t){const [fx,fy]=PATH(t);under(c,t,fx,fy,Z2);
  // the lantern comes down on its rope, swings, and stays
  const ly=mix(250,498,sm(t,1.3,4.2)),sw=5*sin((t-1.6)*2.3)*Math.exp(-(t-1.6)*.22)*R,lx=492,top=-120,tip=rot([lx,ly],[lx,top],sw/R*.55);line(c,[[lx,top],tip],5.5,INK);line(c,[[lx,top],tip],2.6,'#b98f55');
  // dark, except where the light is
  const g0=[tip[0],tip[1]+48],k=sm(t,5.2,6.8),g=[mix(g0[0],fx,k),mix(g0[1],fy,k)],day=1-sm(fy,300,520);const W2=1920/Z2/2+20,H2=1080/Z2/2+20,gr=c.createRadialGradient(g[0],g[1],70,g[0],g[1],430);gr.addColorStop(0,'rgba(12,8,14,0)');gr.addColorStop(.45,'rgba(12,8,14,'+.26*(1-day)+')');gr.addColorStop(1,'rgba(12,8,14,'+.60*(1-day)+')');c.fillStyle=gr;c.fillRect(fx-W2,Math.max(fy-H2,404),W2*2,H2*2);
  if(t<7.4){glow(c,g0[0],g0[1],190,.9*(1-k*.4));lantern(c,tip[0],tip[1],.8,sw*1.4,t);}
  c.setTransform(1,0,0,1,0,0);}
// ---------------------------------------------------------------- "Then her husband fell ill": the moment he gave way outside this door and Lizzie took his weight. It is drawn by sL8.js itself, so it is always the same as in scene 8
// MEM: from, to (here); M8: where that is in scene 8 (his knees go at 18.34, his weight is on her by 18.9). It always stops just before scene 8's own next cut, wherever that is put; MV: a steady view of the two of them, whatever the camera does in scene 8
const L8=require('./sL8'),MEM=[19.6,21.3],M8=Math.min(18.02,Math.min(...L8.C.filter(x=>x>19))-.03-(MEM[1]-MEM[0])),MV=[2262,1262,1.52];
function memory(c,t){const [x,y,z]=MV,st=c.setTransform;c.setTransform=function(a,b,d,e,f,g){return a===1&&e===1&&!f&&!g?st.call(c,1,0,0,1,0,0):st.call(c,z,0,0,z,960-x*z,540-y*z);};try{L8.frame(c,M8+t-MEM[0]);}finally{delete c.setTransform;}
  c.setTransform(1,0,0,1,0,0);c.save();c.globalCompositeOperation='saturation';c.fillStyle='rgba(128,128,128,.24)';c.fillRect(0,0,1920,1080);c.globalCompositeOperation='source-over';c.fillStyle='rgba(250,224,172,.27)';c.fillRect(0,0,1920,1080);c.restore();}
// ---------------------------------------------------------------- 3 and 5: standing round the hole
const HX={mate:1482,desl:1638,jayden:1808,white:2420,snow:2600};
function round(c,t,V3){cam(c,...V3);ST.back(c,t,{});ST.pump(c,t,{handle:false});slab(c,0,true);
  const m=mateP(t);add(m,t,{gx:T(1,[[14.9,.16,.75],[19.2,.16,.9],[24.8,.16,.7],[27.0,.16,1]]),gy:T(.95,[[15.2,.16,-.1],[19.2,.16,.5],[20.2,.16,-.15],[27.3,.16,-.1]]),head:T(8,[[15.2,.5,0],[19.2,.6,5],[20.3,.5,-1],[29.9,.4,-2],[31.6,.5,4]])});m.lv.droop=T(.2,[[15.6,.6,.7],[29.6,.01,.6]])(t);PE(c,'mate',m,AT('mate',HX.mate,PY,1));
  const d=desP(t);add(d,t,{gx:T(.9,[[15.2,.16,.9],[25.8,.16,1]]),gy:T(.9,[[15.4,.16,.3],[18.8,.16,1],[20.6,.16,0],[25.8,.16,.8],[26.7,.16,-.1]]),head:T(7,[[15.4,.5,2],[18.8,.5,8],[20.5,.5,1],[25.9,.4,6],[26.8,.5,-1],[30.3,.5,2]]),worry:T(.6,[[16.5,.4,1]]),brow:T(.1,[[26.5,.3,.9]]),smile:()=>-.2});PE(c,'desl',d,AT('desl',HX.desl,PY,1));
  // he has worked it out
  const j=jayP(t),re=T(0,[[14.92,.4,1,.85],[18.3,.6,.0],[24.8,.42,.8,.85],[27.2,.6,0]])(t),up=re;j.armF=K.gestR(jay,up,'armF',[60,-4,-6]);if(t>15.2&&t<18.6)j.armN={u:-18*up+4,f:-50*up-6,h:-40*up-4};
  add(j,t,{chest:T(8,[[14.85,.4,-4],[16.6,.5,3],[19.0,.6,5],[24.75,.4,2],[29.9,.4,1]]),head:T(10,[[14.85,.35,-6],[16.3,.4,4],[17.2,.4,0],[19.0,.6,8],[20.4,.4,-2],[24.75,.35,-4],[25.9,.4,3],[29.95,.4,0],[31.5,.5,4]]),brow:T(.3,[[14.85,.25,1.2],[16.6,.4,.3],[24.75,.3,.9],[31.9,.4,.8]]),worry:T(.3,[[15.0,.3,1],[24.8,.4,.6],[31.8,.4,.9]]),smile:T(-.4,[[14.7,.2,-1.3],[18.7,.4,-.5],[24.7,.3,-.9],[27.4,.4,-.5]]),gx:T(.95,[[14.8,.16,.95],[15.9,.16,.75],[17.0,.16,.95],[19.0,.16,.9],[20.3,.16,.95],[26.0,.16,1]]),gy:T(1,[[14.8,.16,-.3],[15.9,.16,.8],[17.0,.16,-.3],[19.0,.16,1],[20.3,.16,-.35],[27.0,.16,-.25]])});PE(c,'jayden',j,AT('jayden',HX.jayden,PY,1));
  const s=snowP(t);add(s,t,{gx:T(.6,[[15.0,.16,.85],[18.9,.16,.6],[20.3,.16,.7],[24.8,.16,.9],[26.9,.16,-.8]]),gy:T(1,[[15.0,.16,.3],[18.9,.16,1],[20.3,.16,.1],[24.8,.16,.3],[26.9,.16,-.1]]),head:T(8,[[15.1,.5,2],[18.9,.6,7],[20.4,.5,0],[26.9,.5,-3],[30.3,.5,2]])});PE(c,'snow',s,AT('snow',HX.snow,PY,-1));
  // Whitehead tells them the rest
  const w=whiteP(t),h1=T(0,[[21.4,.5,1,.85],[24.3,.7,0]])(t);w.armN={u:-10*h1,f:-26*h1,h:-18*h1};
  add(w,t,{chest:T(4,[[15.0,.5,0],[18.8,.5,4],[20.2,.4,-1],[23.0,.5,5]]),head:T(9,[[15.0,.4,1],[18.8,.5,8],[20.15,.4,-2],[22.5,.5,4],[23.8,.4,9],[25.2,.5,0],[26.9,.5,-4]]),worry:T(.7,[[23.6,.4,1]]),gx:T(.75,[[15.0,.16,.9],[18.8,.16,.7],[20.1,.16,.95],[23.4,.16,.7],[25.0,.16,.9],[26.9,.16,-.8]]),gy:T(1,[[15.0,.16,.2],[18.8,.16,1],[20.1,.16,.1],[23.4,.16,1],[25.0,.16,.1],[26.9,.16,-.1]])});
  PE(c,'white',w,AT('white',HX.white,PY+4,-1));ST.air(c,t,{});}
// ---------------------------------------------------------------- 5: the two of them by the pump. he is already facing the way he will sit, on the edge of the kerb (KY)
const KY=1606,WX5=2345,SX5=2692;
function two(c,t){cam(c,2520,1184,1.7);ST.back(c,t,{});ST.pump(c,t,{handle:false});
  const s=snowP(t);add(s,t,{gx:T(.8,[[32.2,.16,.7]]),gy:T(.1,[[31.2,.16,.8],[32.2,.16,.15]]),head:T(-1,[[30.3,.5,2],[31.2,.5,7],[32.2,.5,3]])});PE(c,'snow',s,AT('snow',SX5,PY,-1));
  const w=whiteP(t),h=T(0,[[30.05,.5,1,.85],[32.1,.7,0]])(t);w.armN={u:-24*h,f:-52*h,h:-40*h};add(w,t,{chest:T(-1,[[31.9,.6,4]]),head:T(0,[[29.95,.4,-4],[31.5,.5,3],[32.3,.6,8]]),worry:T(.7,[[31.6,.4,1.1]]),gx:T(.95,[[31.5,.16,.8],[32.2,.16,.6]]),gy:T(-.25,[[30.6,.16,.05],[31.5,.16,.6],[32.2,.16,1]])});PE(c,'white',w,AT('white',WX5,KY,1));ST.air(c,t,{});}
// ---------------------------------------------------------------- 4: the pump that isn't one any more
function pumpShot(c,t){cam(c,2560,1130,1.34);ST.back(c,t,{});ST.pump(c,t,{handle:false});const Q=[['mate',1990,mateP(t),-.25,1],['jayden',2140,jayP(t),-.3,.95],['white',2292,whiteP(t),-.05,.95],['snow',2452,snowP(t),.15,.95]];for(const [n,x,p,gy,gx]of Q){p.face.gaze=[gx,gy];p.head+=-2+T(0,[[27.8,.5,3]])(t);if(n==='jayden'){p.face.worry=.8;p.face.smile=-.4;}PE(c,n,p,AT(n,x,PY+(n==='white'?4:0),1));}
  const d=desP(t);d.face.gaze=[.9,0];d.head+=T(0,[[27.8,.5,5]])(t);PE(c,'desl',d,AT('desl',3080,PY,-1));ST.air(c,t,{});}
// ---------------------------------------------------------------- 6 to 9: the kerb
const RY=1764,WS=[2332,RY],SS=[2604,RY];
const hold=(B,p)=>{const a=B.cfg.arms;p.armN={w:a.armN.W.slice(),...p.armN,u:undefined,f:undefined};p.armF={w:a.armF.W.slice(),...p.armF,u:undefined,f:undefined};return p;};
// all the way down in one go. K_: k0 the knees start to bend, dn he lands, F/N: [lifts, lands] for each foot. D = how far he still is above the seat (D0 = standing on the edge of the kerb)
function going(t,q){const u=cl((t-q.k0)/(q.dn-q.k0)),e=.62*(u*u*(3-2*u))+.38*Math.pow(u,2.3),D=q.D0*(1-e)-T(0,[[q.dn-.01,.11,q.b,.9],[q.dn+.10,.34,0]])(t),leg=(k,A,B,l)=>{const [a,b]=q[k],v=cl((t-a)/(b-a)),g=v*v*(3-2*v),x=mix(A[0],B[0],Math.pow(g,.8)),y=mix(A[1],B[1],g)-l*sin(Math.PI*Math.min(1,v*1.25))*(1-g);return{a:[x,y],r:v<=0||v>=1?0:mix(16,-12,sm(v,.12,.62))*(1-sm(v,.8,1))*sm(v,0,.12),m:sm(t,q.k0+.1,b)};};
  return{D,u,g:{st:t<q.N[1]?0:1,open:cl((t-q.N[1])/q.op),F:leg('F',q.f0,q.f1,46),N:leg('N',q.n0,q.n1,30)}};}
// the seated sleeve is a bit longer than the standing one: it takes over straight (z=0) and only then bends, so the elbow never jumps
const reach=(B,k,T_,z,h)=>{const a=B.cfg.arms['arm'+k],s=B.J['S'+k],o=B.arm[k].S,L=(Math.hypot(a.E[0]-s[0],a.E[1]-s[1])+Math.hypot(a.W[0]-a.E[0],a.W[1]-a.E[1]))*.985,d=Math.hypot(T_[0]-o[0],T_[1]-o[1]),m=mix(Math.max(1,L/d),1,z);return{w:[o[0]+(T_[0]-o[0])*m,o[1]+(T_[1]-o[1])*m],to:T_,h};};
const WQ={k0:33.22,dn:34.12,F:[33.58,34.02],N:[33.99,34.31],op:.38,D0:398,b:10,f0:[770,1208],n0:[582,1242],f1:[913,1573],n1:[680,1619]};
function whiteSit(t){const p=P('whitesit',t),B=G('whitesit'),a=B.cfg.arms;p.legs=S.stand(B);p.scarf=1;p.armN={};p.armF={};
  // his weight goes onto the near leg, the knees bend, one foot goes down into the road, the hand goes to the kerb and takes the weight, he lands, the other foot follows, the coat falls open, the hand comes back to his knee, and he breathes out
  const q=going(t,WQ),D=q.D,on=t<34.9;if(on||q.g.open<1)p.go=q.g;p.y-=D;p.x+=T(34,[[33.08,.30,12,.95],[33.60,.50,0,.95]])(t);p.hip+=T(0,[[33.08,.30,-4,.95],[33.38,.40,7],[33.90,.4,0]])(t);
  const br=sm(t,33.50,34.04)*(1-sm(t,34.54,34.90));p.sh+=T(0,[[33.10,.35,-10],[33.68,.38,-22],[34.14,.10,12,.9],[34.24,.26,-6],[34.48,.36,14,.95],[34.84,.75,-7,.95]])(t);
  add(p,t,{chest:T(1,[[33.10,.32,4],[33.32,.42,17],[33.76,.38,7],[34.12,.32,15,.9],[34.50,.34,1],[34.86,.8,6]]),head:T(8,[[33.10,.3,2],[33.36,.44,-8],[33.96,.3,2],[34.16,.28,13],[34.5,.4,3],[34.80,.4,9],[35.05,.4,4],[36.6,.5,12],[37.8,.4,2],[38.9,.5,8],[40.7,.5,-1],[43.4,.5,4],[45.2,.5,-2],[47.4,.4,-1],[48.8,.5,2]]),worry:T(1,[[40.9,.6,.8],[48.0,.5,.4]]),brow:T(.1,[[33.5,.3,.45],[34.1,.3,.1],[37.8,.3,.5],[47.4,.3,.8]]),smile:T(-.4,[[44.5,.6,-.15],[48.6,.6,.55]]),gx:T(.6,[[33.14,.16,-.75],[34.24,.2,.7],[35.0,.16,.85],[36.7,.16,.7],[37.7,.16,.95],[39.0,.16,.7],[39.9,.16,.95],[43.3,.2,.8],[45.1,.2,.95],[47.35,.16,-.9],[48.9,.16,.9]]),gy:T(1,[[35.0,.16,.75],[36.7,.16,1],[37.7,.16,-.6],[39.0,.16,.3],[39.9,.16,.0],[43.3,.2,.8],[45.1,.2,0],[47.35,.16,-.5],[48.9,.16,0]])});p.face.smile-=1.2*p.face.open;p.face.lid=Math.max(p.face.lid,.55*sm(t,34.12,34.22)*(1-sm(t,34.36,34.54)));
  const hang=()=>{p.armN={v:'upN'};p.armF={v:'upF',under:1};B.pose(p);return[B.arm.N.W.slice(),B.arm.F.W.slice()];},H=t<34.06?hang():0;
  // the near hand: hangs, goes down and back to the kerb, holds, and comes home to his knee
  const hm=a.armN.W,KH=[390,1240];if(t<33.50)p.armN={v:'upN'};else if(t<34.2||br>.004){const f=t<34.2?H?[H[0][0],H[0][1]]:KH:hm,w=[mix(f[0],KH[0],br)-(t<34.2?34*sin(Math.PI*br):0),mix(f[1],KH[1],br)-(t>34.3?46:0)*sin(Math.PI*br)];p.armN={...(H?reach(B,'N',w,sm(t,33.5,33.9),0):{w,to:w}),h:mix(t<34.2?48:0,46,br),away:1};}else p.armN={w:hm.slice()};
  // the far hand goes to the far knee and stays there
  const e=sm(t,33.36,33.92);if(t<33.40)p.armF={v:'upF',under:1};else{const W=a.armF.W,w=H?[mix(H[1][0],W[0]+.5*(p.x-0),e),mix(H[1][1],W[1]-D*.96,e)]:W.slice();p.armF={...(H?reach(B,'F',w,e,0):{w,to:w}),h:mix(38,0,e)};}
  return p;}
const SQ={k0:39.20,dn:39.94,F:[39.50,39.86],N:[39.82,40.10],op:.31,D0:415,b:9,f0:[746,1423],n0:[568,1453],f1:[938,1776],n1:[717,1826]};
// people/sitter.js keeps the coat shut until he is down. Here (scene 12 only) the same pieces move all the way down with him: the front falls back off his legs and the tail hangs behind him, so nothing is left to change once he sits. The numbers are the coat's own, from people/snowsit.js
{const B=G('snowsit'),cfg=B.cfg,dr=cfg.draw,DUM=S.createCanvas(8,8).getContext('2d'),UNDER=.72,Y0=1100,near=(x,y)=>{const v=cl((y-1050)/435),r=(x-460)/240;return[330+50*v+r*(195-25*v),y+140-50*v-70*v*(1-r)];},far=(x,y)=>[750+(x-706)*.7,1130+(y-1100)*.12],LN=[[697,872],[676,900],[669,960],[668,1040],[655,1090],[634,1140],[640,1190]],LF_=[[704,872],[738,900],[742,960],[744,1010],[760,1060],[790,1120],[850,1180]],MID_=y=>700+(y-880)*.05;
 B.cfg={...cfg,draw(S_,p){const g=p.go,q=g?g.open:1;if(!g||g.st>=1||q<=0)return dr(S_,p);const c0=S_.c;if(!S_.sitP){S_.c=DUM;dr(S_,p);S_.c=c0;}
  // where each piece of the shut coat lies now
  const P_=S_.part,shut={};S_.part=function(n,W){shut[n]=W;};S_.c=DUM;dr(S_,p);S_.c=c0;
  const e=q*q*(3-2*q),px=p.x||0,py=p.y||0,go=(W,z)=>(x,y)=>{const a=W(x,y),w=e*sm(y,Y0-40,Y0+60);if(!w)return a;const b=z(x,y);return[mix(a[0],b[0]+px,w),mix(a[1],b[1]+py,w)];},top=[[100,300],[1400,300],[1400,Y0+40],[100,Y0+40]],low=[[100,Y0+40],[1400,Y0+40],[1400,1900],[100,1900]],tk=1-sm(q,0,1);
  S_.part=function(n,W){if(this.headOnly)return P_.call(this,n,W);
   if(n==='coatB'){P_.call(this,n,W);if(q>=UNDER)this.within(low,this.body,()=>P_.call(this,'coatN',go(shut.coatN,near)));
    P_.call(this,'sTail',(x,y)=>{const v=sm(y,1060,1400),f=x<=990,b=this.body(x,y),w=1-sm(y,1100,1300),X=f?mix(x,475+(x-240)*.3,tk*sm(x,700,600)):x-tk*60;return[X+px+(b[0]-x-px)*w,mix(y+py,b[1],w)-tk*90*v*(f?1:1.6)];});return;}
   if(n==='coatF')return P_.call(this,n,go(W,far));
   if(n==='coatN'){const f=()=>P_.call(this,n,go(W,near));if(q<UNDER)f();else this.within(top,this.body,f);
    const u=Math.min(1,q/.7),k=u*u*(3-2*u),z=sm(q,.7,1),A=LN.map(([x,y])=>[mix(MID_(y),x,k)-520*z,y]),D=LF_.map(([x,y])=>[mix(MID_(y),x,k)+520*z,y]);if(k<.02)return;const Q=(z?[[A[0][0],A[0][1]-400*z],[D[0][0],D[0][1]-400*z]]:[]).concat(D,A.slice().reverse());
    this.within(Q,this.body,()=>P_.call(this,'sBody',this.body));if(z<.02){this.line(A,this.body,8);this.line(D,this.body,8);}return;}
   return P_.call(this,n,W);};
  try{dr(S_,p);}finally{S_.part=P_;}}};}
function snowSit(t){const p=P('snowsit',t),B=G('snowsit'),a=B.cfg.arms;p.legs=S.stand(B);p.scarf=1;p.armN={};p.armF={};const g=T(0,[[41.3,.5,1,.85],[42.9,.6,0]])(t);
  // both hands on his thighs all the way down
  const q=going(t,SQ),D=q.D;q.g.open=cl((t-39.36)/.72);if(t<SQ.N[1]||q.g.open<1)p.go=q.g;p.y-=D;p.x+=T(34,[[39.0,.30,16,.95],[39.5,.42,0,.95]])(t);p.hip+=T(0,[[39.0,.3,-3,.95],[39.3,.35,8],[39.76,.4,0]])(t);p.sh+=T(0,[[39.2,.4,-10],[39.95,.10,8,.9],[40.05,.3,-6],[40.16,.36,13,.95],[40.50,.7,-3,.95]])(t);
  add(p,t,{chest:T(5,[[39.04,.4,18],[39.62,.4,23],[39.96,.4,15],[40.30,.6,1,.8],[45.0,.6,3]]),head:T(6,[[39.06,.4,9],[39.66,.4,4],[39.98,.3,9],[40.24,.4,-3],[42.0,.5,2],[43.2,.4,-4],[44.7,.5,6],[46.7,.5,3],[47.45,.35,-4],[48.8,.5,1]]),worry:()=>.4,brow:T(.1,[[41.0,.4,.6],[43.4,.5,.2],[47.5,.25,1.1],[48.7,.4,.5]]),smile:T(-.1,[[41.2,.5,.25],[43.2,.5,-.1],[45.6,.6,.2],[48.5,.6,.7]]),gx:T(.8,[[39.1,.16,.8],[40.1,.2,.95],[41.4,.2,.6],[42.8,.2,.95],[44.5,.2,.5],[46.9,.2,.9],[47.4,.16,1]]),gy:T(.6,[[39.06,.16,1],[40.1,.2,.1],[41.4,.2,-.4],[42.8,.2,.05],[44.5,.2,.9],[46.9,.2,.2],[47.4,.16,-.55]])});
  if(t<39.10){p.armN={v:'upN'};p.armF={v:'upF',under:1};}else if(t<40.2){p.armN={v:'upN'};p.armF={v:'upF',under:1};B.pose(p);const n=B.arm.N.W.slice(),f=B.arm.F.W.slice(),e=sm(t,39.06,39.44),Wn=a.armN.W,Wf=a.armF.W,wn=[mix(n[0],Wn[0]+.6*p.x,e)-20*sin(Math.PI*e),mix(n[1],Wn[1]-D*.94,e)],wf=[mix(f[0],Wf[0]+.6*p.x,e),mix(f[1],Wf[1]-D*.94,e)];p.armN=reach(B,'N',wn,e,mix(46,0,e));p.armF=reach(B,'F',wf,e,mix(38,0,e));}
  else{p.armN={w:a.armN.W.slice()};p.armF={w:a.armF.W.slice()};}
  if(g>.01){const W=a.armN.W;p.armN={w:[mix(W[0],760,g),mix(W[1],1080,g)],h:-46*g,late:1};}return p;}
const SG={F:[[0,SX5,PY],[37.36,2670,KY-2]],N:[[0,SX5,PY],[37.62,2668,KY]]};
function kerb(c,t){const n=shot(t);cam(c,...(n===6?[2265,1318,1.24]:n===7?[2488,1356,1.7]:[2235,1330,1.3]));ST.back(c,t,{});ST.pump(c,t,{handle:false});if(n!==7)slab(c,0,true);else slab(c,0,true);
  const pen=n===8;const m=mateP(t);let mx=1506;if(pen){mx=1872;m.armN={v:'book',u:-6,f:-22};const wr=T(0,[[48.7,.4,1]])(t);m.armF={u:mix(10,2,wr),f:mix(10,26,wr)};add(m,t,{chest:T(6,[[47.4,.4,10]]),head:T(3,[[47.4,.4,-3],[48.8,.5,9]]),gx:T(1,[[48.75,.16,.75],[49.9,.16,1]]),gy:T(.5,[[48.75,.16,.95],[49.9,.16,.45]])});m.lv.bloom=T(.1,[[48.2,.8,.7]])(t);}else{add(m,t,{gx:()=>1,gy:T(.7,[[37.7,.16,-.1],[39.2,.16,.6]]),head:()=>5});m.lv.droop=.4;}
  const d=desP(t);add(d,t,{gx:T(.95,[[36.5,.16,.8],[37.45,.16,.95],[40.05,.16,.55],[47.0,.01,.95]]),gy:T(.15,[[33.45,.6,.8],[36.5,.16,.95],[37.7,.16,.1],[39.2,.5,.7],[40.05,.16,1],[47.0,.01,.7],[47.6,.16,.55]]),head:T(3,[[33.5,.7,6],[36.45,.4,9],[37.65,.4,2],[39.2,.6,6],[47.0,.01,6],[48.75,.5,3]]),worry:T(1.35,[[48.75,.4,.6]]),brow:T(-.15,[[47.55,.25,.5],[48.75,.4,.2]]),smile:T(-1.5,[[48.8,.45,.35]])});const j=jayP(t);add(j,t,{gx:T(.95,[[36.32,.16,-.85],[37.2,.16,.95],[40.0,.16,.5],[47.0,.01,.95]]),gy:T(.1,[[33.4,.6,.75],[36.32,.16,-.5],[37.2,.16,.6],[37.72,.16,-.1],[39.2,.5,.7],[40.0,.16,1],[47.0,.01,.8],[47.5,.16,.2],[49.0,.16,.6]]),head:T(3,[[33.45,.7,8],[36.3,.4,1],[37.2,.4,5],[37.72,.4,1],[39.2,.6,8],[47.0,.01,8],[47.5,.35,2],[49.0,.5,4]]),worry:T(1.4,[[48.7,.4,.5]]),brow:T(.0,[[47.5,.25,.9],[48.75,.4,.3]]),smile:T(-1.3,[[48.75,.4,.3]])});
  if(n!==7){if(!pen)PE(c,'mate',m,AT('mate',mx,PY,1));PE(c,'desl',d,AT('desl',pen?1552:1660,PY,1));PE(c,'jayden',j,AT('jayden',pen?1712:1826,PY,1));if(pen)PE(c,'mate',m,AT('mate',mx,PY+4,1));}
  if(n===6&&t<38.96){const s=snowP(t);add(s,t,{chest:T(3,[[37.7,.4,5]]),head:T(7,[[37.02,.3,3],[37.68,.35,6]]),gx:T(.8,[[33.2,.16,.75]]),gy:T(.6,[[34.2,.2,1],[36.2,.16,.7]])});const y0=s.y,sa=t>SG.F[1][0]-.4?L.path('snow',s,t,{...SG,dir:-1,s:()=>L.CAST.snow.s,lean:3*sm(t,37.0,37.2)*(1-sm(t,37.5,37.8)),air:.27,lift:11}).at:AT('snow',SG.F[0][1],PY,-1);s.y=y0+42*sm(t,36.98,37.30)*(1-sm(t,37.62,38.05));PE(c,'snow',s,sa);}
  // their shadows: under the standing man, then under the seat and his feet
  c.fillStyle=ST.shade;const el=(x,y,a,b)=>{if(a>1){c.beginPath();c.ellipse(x,y,a,b,0,0,7);c.fill();}};for(const [x,dir,k0,dn,s_]of[[WS[0],1,WQ.k0,WQ.dn,.39],[SS[0]+40,-1,SQ.k0,SQ.dn,.365]]){if(dir<0&&t<38.96)continue;const u=sm(t,k0,dn),v=sm(t,dn-.24,dn+.2);el(x+14+13*dir*(1-u),KY+2,s_*195*(1-v),s_*29*(1-v));el(x+20*dir,RY-6,170*v,22*v);el(x-60*dir,KY,130*u,16*u);}
  const q=(n_,p,x,dir)=>S.put(c,G(n_),n_,p,AT(n_,x,RY,dir));q('whitesit',whiteSit(t),WS[0],1);if(t>=38.96)q('snowsit',snowSit(t),SS[0]+40,-1);ST.air(c,t,{});}
function frame(c,t){const n=shot(t);if(t>=MEM[0]&&t<MEM[1])return memory(c,t);if(n===0)open1(c,t);else if(n===1)down(c,t);else if(n===2)round(c,t,[2110,1215,1.17]);else if(n===3)pumpShot(c,t);else if(n===4){under(c,t,1300,836,3.1);c.fillStyle='rgba(12,8,14,.16)';c.fillRect(900,400,800,700);}else if(n===5)two(c,t);else kerb(c,t);c.setTransform(1,0,0,1,0,0);}
module.exports={END,frame,C:[...C,...MEM].sort((a,b)=>a-b)};if(require.main===module)S.run(module.exports);
