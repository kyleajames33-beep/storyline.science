// Episode 2, scene 12: Under the street. Down the hole with a lantern, along to the well, up the pipe. Then the kerb. Approved sound: preL12.wav
const S=require('./stage'),{Place}=require('./place'),{cam,cl,mix,sm,rot,sin,cos,trk,R}=S;const V=S.talk('L12'),END=50.9;V.END=END;const T=trk;
const LS=require('./lstreet'),ST=LS.make('day'),L=require('./lcast')(V,ST);Object.assign(L.CAST,{navvy:{sole:1888,mid:640,ny:30,s:.36,f:0,n:0,step:260},navvy2:{sole:1888,mid:640,ny:30,s:.35,f:0,n:0,step:260},whitesit:{sole:1745,mid:700,s:.39,f:0,n:0,who:'white'},snowsit:{sole:1950,mid:760,s:.365,f:0,n:0,who:'snow'}});
const {p:P,at:AT,person:PE}=L,K=require('./gkit'),U=new Place('under');const INK='#1a1512',PY=1578;
S.CAST.navvy2={...require('./people/navvy.js')(S)};
const G=n=>L.get(n);const nav2=G('navvy2'),TWO=S.CAST.navvy2.TWO,t0=nav2.tint;nav2.tint=x=>t0(TWO[x]||x);
// their scarves: it is still cold
const sn=G('snow');sn.D.parts.scarf=S.art('snowsit').parts.scarf;{const part=sn.part;sn.part=function(n,W){part.call(this,n,W);if(n==='collar'&&!this.noScarf)part.call(this,'scarf',(x,y)=>{const a=this.neck(x,y),u=sm(y,700,1000);return[a[0]+u*(this.p.scarfx||0),a[1]];});};}
const des=G('desl'),jay=G('jayden');K.rest(jay);G('mate');G('white');
const C=[0,1.62,14.42,28.32,28.32,29.92,34.02,39.72,47.16],shot=t=>{let i=0;while(i+1<C.length&&t>=C[i+1])i++;return i;};
const poly=(c,Q,f,w,st)=>{c.beginPath();Q.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();if(f){c.fillStyle=f;c.fill();}if(w){c.strokeStyle=st||INK;c.lineWidth=w;c.lineJoin='round';c.stroke();}};
const line=(c,Q,w,st=INK)=>{c.beginPath();Q.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.strokeStyle=st;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.stroke();};
// ---------------------------------------------------------------- the lantern. (x,y) = where it hangs from
function lantern(c,x,y,s,a,t){c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);const f=.5+.3*sin(t*9.1)+.2*sin(t*14.7);line(c,[[0,0],[0,10]],5);c.beginPath();c.arc(0,26,17,Math.PI*1.02,-.02);c.strokeStyle=INK;c.lineWidth=5;c.stroke();
  poly(c,[[-13,26],[13,26],[20,40],[-20,40]],'#5a4a38',4);poly(c,[[-17,40],[17,40],[20,86],[-20,86]],'#f6c65a',4);poly(c,[[-9,44],[9,44],[11,82],[-11,82]],'#ffe9a8');c.fillStyle='#fff8dc';c.beginPath();c.ellipse(0,69-3*f,4.6,11+3*f,0,0,7);c.fill();line(c,[[-9,41],[-11,85]],2.6);line(c,[[9,41],[11,85]],2.6);poly(c,[[-23,86],[23,86],[19,100],[-19,100]],'#5a4a38',4);c.restore();}
const glow=(c,x,y,r,k,col='255,200,96')=>{for(const [q,a]of[[1,.10],[.66,.13],[.36,.17]]){c.fillStyle='rgba('+col+','+a*k+')';c.beginPath();c.ellipse(x,y,r*q,r*q*.92,0,0,7);c.fill();}};
// ---------------------------------------------------------------- the slab outside number forty
const SX=2058,SW=286,SYB=1520,SYF=1584;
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
  const p=P('navvy',t);p.chest=10-11*u+1.2*sin(t*13)*(u<.95?1:.2);p.hip=5-3*u;p.y=36+18*u;p.x=24-86*u;p.head=7-3*u;p.hold=Z=>Z.part('bar',(x,y)=>b(...flip(x,y)));p.armN={w:b(530,1000),h:a+36*u+10};p.armF={w:b(866,1124),h:a};p.face={open:0,smile:-.4,brow:-.3,worry:.2,gaze:[.8,1],lid:.12};PE(c,'navvy',p,AT('navvy',1850,1602,1));return u;}
function open1(c,t){cam(c,2036,1200,1.04);ST.back(c,t,{});ST.pump(c,t,{handle:false});const u=T(0,[[-.2,.9,.45,.95],[.55,.95,1,.95]])(t);
  const m=mateP(t);add(m,t,{gx:()=>.9,gy:()=>1,head:()=>9,chest:()=>5});PE(c,'mate',m,AT('mate',1166,PY,1));const d=desP(t);add(d,t,{gx:()=>.9,gy:()=>.9,head:()=>5,chest:()=>3});PE(c,'desl',d,AT('desl',1318,PY,1));const j=jayP(t);add(j,t,{gx:()=>.9,gy:T(.6,[[.7,.16,.9]]),head:T(6,[[.7,.5,10]]),chest:T(2,[[.7,.6,6]]),brow:T(.2,[[.8,.3,.8]])});PE(c,'jayden',j,AT('jayden',1470,PY,1));
  const s=snowP(t);add(s,t,{gx:()=>.7,gy:()=>1,head:()=>9,chest:()=>5});PE(c,'snow',s,AT('snow',2822,PY,-1));const w=whiteP(t);add(w,t,{gx:()=>.75,gy:()=>1,head:()=>9,chest:()=>4});PE(c,'white',w,AT('white',2640,PY+4,-1));
  // his mate has the lantern
  const n=P('navvy2',t);n.chest=5;n.head=8;n.armN={u:4+1.5*sin(t*1.7),f:4,h:4};n.armF={u:-14,f:-20,h:-14};n.hold=Z=>{const a=Z.arm.N.hand(520,850),b=Z.arm.F.hand(808,1190);Z.line([a,[a[0]+30,a[1]+130],[mix(a[0],b[0],.6),b[1]+20],b],(x,y)=>[x,y],15);Z.line([a,[a[0]+30,a[1]+130],[mix(a[0],b[0],.6),b[1]+20],b],(x,y)=>[x,y],8,'#b98f55');for(let i=0;i<3;i++){const o=[];for(let j=0;j<=16;j++){const q=j/16*2*Math.PI;o.push([a[0]-6+i*7+(34+i*5)*sin(q),a[1]+66+(78-i*6)*(-cos(q))]);}Z.line(o,(x,y)=>[x,y],14);Z.line(o,(x,y)=>[x,y],7.4,i%2?'#a57c46':'#c39a60');}};n.face={smile:0,gaze:[.7,1],lid:.1,brow:.2};const at=AT('navvy2',2446,1590,-1);PE(c,'navvy2',n,at);const h=nav2.arm.F.hand(808,1190),g=[at.x-(h[0]-640)*at.s,at.y+(h[1]-1888)*at.s];glow(c,g[0],g[1]+44,110,.8);lantern(c,g[0],g[1]-6,.86,.03*sin(t*2.6),t);nav2.set(c,q=>[at.x-(q[0]-640)*at.s,at.y+(q[1]-1888)*at.s],at.s);nav2.arms('F');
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
// ---------------------------------------------------------------- 3 and 5: standing round the hole
const HX={mate:1512,desl:1668,jayden:1838,white:2470,snow:2650};
const WG={F:[[0,HX.white,PY+4],[33.46,2408,1604],[33.96,2322,1626]],N:[[0,HX.white,PY+4],[33.72,2346,1622]]};      // where his feet go: round the end of the hole, to the kerb
{const B=G('white'),a=B.cfg.arms;B.cfg={...B.cfg,arms:{...a,armFo:{...a.armF}}};}
function round(c,t,V3){cam(c,...V3);ST.back(c,t,{});ST.pump(c,t,{handle:false});slab(c,0,true);
  const late=t>29,m=mateP(t);add(m,t,{gx:T(1,[[14.9,.16,.75],[19.2,.16,.9],[24.8,.16,.7],[27.0,.16,1]]),gy:T(.95,[[15.2,.16,-.1],[19.2,.16,.5],[20.2,.16,-.15],[27.3,.16,-.1]]),head:T(8,[[15.2,.5,0],[19.2,.6,5],[20.3,.5,-1],[29.9,.4,-2],[31.6,.5,4]])});m.lv.droop=T(.2,[[15.6,.6,.7],[29.6,.01,.6]])(t);PE(c,'mate',m,AT('mate',HX.mate,PY,1));
  const d=desP(t);add(d,t,{gx:T(.9,[[15.2,.16,.9],[25.8,.16,1]]),gy:T(.9,[[15.4,.16,.3],[18.8,.16,1],[20.6,.16,0],[25.8,.16,.8],[26.7,.16,-.1]]),head:T(7,[[15.4,.5,2],[18.8,.5,8],[20.5,.5,1],[25.9,.4,6],[26.8,.5,-1],[30.3,.5,2]]),worry:T(.6,[[16.5,.4,1]]),brow:T(.1,[[26.5,.3,.9]]),smile:()=>-.2});PE(c,'desl',d,AT('desl',HX.desl,PY,1));
  // he has worked it out
  const j=jayP(t),re=T(0,[[14.92,.4,1,.85],[18.3,.6,.0],[24.8,.42,.8,.85],[27.2,.6,0]])(t),up=re;j.armF=K.gestR(jay,up,'armF',[60,-4,-6]);if(t>15.2&&t<18.6)j.armN={u:-18*up+4,f:-50*up-6,h:-40*up-4};
  add(j,t,{chest:T(8,[[14.85,.4,-4],[16.6,.5,3],[19.0,.6,5],[24.75,.4,2],[29.9,.4,1]]),head:T(10,[[14.85,.35,-6],[16.3,.4,4],[17.2,.4,0],[19.0,.6,8],[20.4,.4,-2],[24.75,.35,-4],[25.9,.4,3],[29.95,.4,0],[31.5,.5,4]]),brow:T(.3,[[14.85,.25,1.2],[16.6,.4,.3],[24.75,.3,.9],[31.9,.4,.8]]),worry:T(.3,[[15.0,.3,1],[24.8,.4,.6],[31.8,.4,.9]]),smile:T(-.4,[[14.7,.2,-1.3],[18.7,.4,-.5],[24.7,.3,-.9],[27.4,.4,-.5]]),gx:T(.95,[[14.8,.16,.95],[15.9,.16,.75],[17.0,.16,.95],[19.0,.16,.9],[20.3,.16,.95],[26.0,.16,1]]),gy:T(1,[[14.8,.16,-.3],[15.9,.16,.8],[17.0,.16,-.3],[19.0,.16,1],[20.3,.16,-.35],[27.0,.16,-.25]])});PE(c,'jayden',j,AT('jayden',HX.jayden,PY,1));
  const s=snowP(t);add(s,t,{gx:T(.6,[[15.0,.16,.85],[18.9,.16,.6],[20.3,.16,.7],[24.8,.16,.9],[26.9,.16,-.8]]),gy:T(1,[[15.0,.16,.3],[18.9,.16,1],[20.3,.16,.1],[24.8,.16,.3],[26.9,.16,-.1]]),head:T(8,[[15.1,.5,2],[18.9,.6,7],[20.4,.5,0],[26.9,.5,-3],[30.3,.5,2]])});PE(c,'snow',s,AT('snow',HX.snow,PY,-1));
  // Whitehead tells them the rest
  const w=whiteP(t),h1=T(0,[[21.4,.5,1,.85],[24.3,.7,0]])(t),h2=T(0,[[30.1,.5,1,.85],[33.0,.6,0]])(t);w.armN={u:-10*h1-24*h2,f:-26*h1-52*h2,h:-18*h1-40*h2};const dn=late?sm(t,33.70,34.12):0;
  add(w,t,{chest:T(4,[[15.0,.5,0],[18.8,.5,4],[20.2,.4,-1],[23.0,.5,5],[29.95,.4,-1],[31.9,.5,5]]),head:T(9,[[15.0,.4,1],[18.8,.5,8],[20.15,.4,-2],[22.5,.5,4],[23.8,.4,9],[25.2,.5,0],[26.9,.5,-4],[29.9,.35,-3],[31.9,.5,6],[33.2,.5,9]]),worry:T(.7,[[23.6,.4,1],[31.6,.4,1.1]]),gx:T(.75,[[15.0,.16,.9],[18.8,.16,.7],[20.1,.16,.95],[23.4,.16,.7],[25.0,.16,.9],[26.9,.16,-.8],[29.93,.01,.9],[31.8,.16,.75]]),gy:T(1,[[15.0,.16,.2],[18.8,.16,1],[20.1,.16,.1],[23.4,.16,1],[25.0,.16,.1],[26.9,.16,-.1],[29.93,.01,.1],[31.8,.16,1]])});
  let wa=AT('white',HX.white,PY+4,-1);if(late&&t>WG.F[1][0]-.4){const y0=w.y;wa=L.path('white',w,t,{...WG,dir:-1,s:()=>L.CAST.white.s,lean:4*sm(t,33.2,33.4),air:.26,lift:12}).at;w.y=y0+40*sm(t,33.10,33.42)+100*dn;w.chest+=17*dn;w.hip+=9*dn;w.x=-46*dn;if(dn>0)w.armF={v:'armFo',u:-9*dn,f:-16*dn,h:0};w.armN={u:w.armN.u+16*dn,f:w.armN.f+4*dn,h:w.armN.h};w.sh-=10*dn;}
  PE(c,'white',w,wa);ST.air(c,t,{});}
// ---------------------------------------------------------------- 4: the pump that isn't one any more
function pumpShot(c,t){cam(c,2560,1130,1.34);ST.back(c,t,{});ST.pump(c,t,{handle:false});const Q=[['mate',1990,mateP(t),-.25,1],['jayden',2140,jayP(t),-.3,.95],['white',2292,whiteP(t),-.05,.95],['snow',2452,snowP(t),.15,.95]];for(const [n,x,p,gy,gx]of Q){p.face.gaze=[gx,gy];p.head+=-2+T(0,[[27.8,.5,3]])(t);if(n==='jayden'){p.face.worry=.8;p.face.smile=-.4;}PE(c,n,p,AT(n,x,PY+(n==='white'?4:0),1));}
  const d=desP(t);d.face.gaze=[.9,0];d.head+=T(0,[[27.8,.5,5]])(t);PE(c,'desl',d,AT('desl',3080,PY,-1));ST.air(c,t,{});}
// ---------------------------------------------------------------- 6 to 9: the kerb
const RY=1764,WS=[2262,RY],SS=[2560,RY];
const hold=(B,p)=>{const a=B.cfg.arms;p.armN={w:a.armN.W.slice(),...p.armN,u:undefined,f:undefined};p.armF={w:a.armF.W.slice(),...p.armF,u:undefined,f:undefined};return p;};
function whiteSit(t){const p=P('whitesit',t),B=G('whitesit');p.legs=S.stand(B);p.scarf=1;p.armN={};p.armF={};
  // the last of the way down: one hand goes to the kerb and takes his weight, he lands, the coat settles after him, the hand comes back to his knee, and he breathes out
  const D=250*(1-sm(t,33.84,34.40))-T(0,[[34.38,.12,9,.9],[34.48,.34,0]])(t),tl=T(190,[[34.12,.60,0,.62]])(t),br=T(0,[[33.90,.30,1,.95],[34.52,.42,0,.95]])(t),set=T(27,[[34.06,.42,17,.9],[34.42,.5,1,.8]])(t),hm=B.cfg.arms.armN.W;p.rise=Math.abs(D)<.3?0:D;p.tail=Math.abs(tl)<.3?0:tl;p.fill=br>.01||p.rise>1;p.y-=D;p.x+=.22*D;p.hip+=-9*br;p.sh+=-18*br+T(0,[[34.50,.40,15,.95],[34.92,.75,-5,.95]])(t);
  if(br>.004){const go=[372,1236],q=[mix(hm[0],go[0],br),mix(hm[1],go[1],br)-(t>34.4?46:0)*sin(Math.PI*br)];p.armN={w:q,to:q,h:46*br};}
  add(p,t,{chest:()=>set,head:T(16,[[34.10,.5,10],[34.5,.4,3],[34.72,.3,8],[35.05,.4,4],[36.6,.5,12],[37.8,.4,2],[38.9,.5,8],[40.7,.5,-1],[43.4,.5,4],[45.2,.5,-2],[47.4,.4,-1],[48.8,.5,2]]),worry:T(1,[[40.9,.6,.8],[48.0,.5,.4]]),brow:T(.1,[[37.8,.3,.5],[47.4,.3,.8]]),smile:T(-.4,[[44.5,.6,-.15],[48.6,.6,.55]]),gx:T(.7,[[35.0,.16,.85],[36.7,.16,.7],[37.7,.16,.95],[39.0,.16,.7],[39.9,.16,.95],[43.3,.2,.8],[45.1,.2,.95],[47.35,.16,-.9],[48.9,.16,.9]]),gy:T(1,[[35.0,.16,.75],[36.7,.16,1],[37.7,.16,-.6],[39.0,.16,.9],[39.9,.16,.0],[43.3,.2,.8],[45.1,.2,0],[47.35,.16,-.5],[48.9,.16,0]])});p.face.smile-=1.2*p.face.open;return hold(B,p);}
function snowSit(t){const p=P('snowsit',t),B=G('snowsit');p.legs=S.stand(B);p.scarf=1;p.armN={};p.armF={};const g=T(0,[[41.3,.5,1,.85],[42.9,.6,0]])(t);
  // both hands on his knees all the way down
  const D=240*(1-sm(t,39.50,40.12))-T(0,[[40.10,.12,8,.9],[40.20,.34,0]])(t),tl=T(150,[[39.80,.62,0,.62]])(t);p.rise=Math.abs(D)<.3?0:D;p.tail=Math.abs(tl)<.3?0:tl;p.fill=p.rise>1;p.y-=D;p.x+=.2*D;p.sh+=T(-8,[[40.16,.36,13,.95],[40.50,.7,-3,.95]])(t);
  add(p,t,{chest:T(27,[[39.70,.45,19,.9],[40.02,.55,1,.8],[45.0,.6,3]]),head:T(9,[[39.75,.6,5],[40.1,.4,-1],[40.5,.4,-3],[42.0,.5,2],[43.2,.4,-4],[44.7,.5,6],[46.7,.5,3],[47.45,.35,-4],[48.8,.5,1]]),worry:()=>.4,brow:T(.1,[[41.0,.4,.6],[43.4,.5,.2],[47.5,.25,1.1],[48.7,.4,.5]]),smile:T(-.1,[[41.2,.5,.25],[43.2,.5,-.1],[45.6,.6,.2],[48.5,.6,.7]]),gx:T(.95,[[41.4,.2,.6],[42.8,.2,.95],[44.5,.2,.5],[46.9,.2,.9],[47.4,.16,1]]),gy:T(.1,[[41.4,.2,-.4],[42.8,.2,.05],[44.5,.2,.9],[46.9,.2,.2],[47.4,.16,-.55]])});
  if(g>.01){const a=B.cfg.arms.armN.W;p.armN={w:[mix(a[0],760,g),mix(a[1],1080,g)],h:-46*g,late:1};}return hold(B,p);}
const SG={F:[[0,2650,PY],[37.36,2606,1602]],N:[[0,2650,PY],[37.62,2602,1610]]};{const B=G('snow'),a=B.cfg.arms;B.cfg={...B.cfg,arms:{...a,armFo:{...a.armF}}};}
function kerb(c,t){const n=shot(t);cam(c,...(n===6?[2300,1318,1.24]:n===7?[2470,1356,1.7]:[2300,1330,1.3]));ST.back(c,t,{});ST.pump(c,t,{handle:false});if(n!==7)slab(c,0,true);else slab(c,0,true);
  const pen=n===8;const m=mateP(t);let mx=1560;if(pen){mx=2006;m.armN={v:'book',u:-6,f:-22};const wr=T(0,[[48.7,.4,1]])(t);m.armF={u:mix(10,2,wr),f:mix(10,26,wr)};add(m,t,{chest:T(6,[[47.4,.4,10]]),head:T(3,[[47.4,.4,-3],[48.8,.5,9]]),gx:T(1,[[48.75,.16,.75],[49.9,.16,1]]),gy:T(.5,[[48.75,.16,.95],[49.9,.16,.45]])});m.lv.bloom=T(.1,[[48.2,.8,.7]])(t);}else{add(m,t,{gx:()=>1,gy:T(.7,[[37.7,.16,-.1],[39.2,.16,.6]]),head:()=>5});m.lv.droop=.4;}
  const d=desP(t);add(d,t,{gx:()=>.95,gy:T(.75,[[37.7,.16,0],[39.1,.16,.7]]),head:T(6,[[37.7,.4,1],[39.1,.5,5]])});const j=jayP(t);add(j,t,{gx:()=>.95,gy:T(.9,[[37.7,.16,-.2],[39.1,.16,.8]]),head:T(8,[[37.7,.4,1],[39.1,.5,7]]),worry:()=>.8,smile:()=>-.4});
  if(n!==7){if(!pen)PE(c,'mate',m,AT('mate',1576,PY,1));PE(c,'desl',d,AT('desl',pen?1640:1730,PY,1));PE(c,'jayden',j,AT('jayden',pen?1816:1900,PY,1));if(pen)PE(c,'mate',m,AT('mate',mx,PY+4,1));}
  if(n===6){const s=snowP(t),h=sm(t,39.08,39.36),u=sm(t,39.30,39.98);add(s,t,{chest:T(3,[[37.7,.4,5],[39.06,.34,15]]),head:T(7,[[37.02,.3,3],[37.68,.35,6],[39.1,.4,9]]),gx:T(.7,[[39.1,.16,.8]]),gy:()=>1});const y0=s.y,sa=t>SG.F[1][0]-.4?L.path('snow',s,t,{...SG,dir:-1,s:()=>L.CAST.snow.s,lean:3*sm(t,37.0,37.2)*(1-sm(t,37.5,37.8)),air:.27,lift:11}).at:AT('snow',SG.F[0][1],PY,-1);
    s.y=y0+42*sm(t,36.98,37.30)*(1-sm(t,37.62,38.05))+18*h+235*u;s.chest+=17*u;s.hip+=6*h+9*u;s.x=-34*h-70*u;s.sh-=8*h;
    if(h>.004){const B=G('snow');B.pose(s);const w0=B.arm.N.W.slice(),w1=B.arm.F.W.slice(),on=(k,e,dx,dy)=>{const l=B.leg[k];return[mix(l.h[0],l.kn[0],e)+dx,mix(l.h[1],l.kn[1],e)+dy];},a=on('N',.56,18,-92),b=on('F',.56,34,-96);s.armN={w:[mix(w0[0],a[0],h),mix(w0[1],a[1],h)],h:mix(0,-24,h)};s.armF={v:'armFo',w:[mix(w1[0],b[0],h),mix(w1[1],b[1],h)],h:mix(0,-20,h)};}
    PE(c,'snow',s,sa);}
  c.fillStyle=ST.shade;for(const [x,on]of[[WS[0],1],[SS[0],n>6]])if(on){c.beginPath();c.ellipse(x+20,RY-6,170,22,0,0,7);c.fill();c.beginPath();c.ellipse(x-60,1606,130,16,0,0,7);c.fill();}
  const q=(n_,p,x,dir)=>S.put(c,G(n_),n_,p,AT(n_,x,RY,dir));q('whitesit',whiteSit(t),WS[0],1);if(n>6)q('snowsit',snowSit(t),SS[0]+40,-1);ST.air(c,t,{});}
function frame(c,t){const n=shot(t);if(n===0)open1(c,t);else if(n===1)down(c,t);else if(n===2)round(c,t,[2110,1215,1.17]);else if(n===3)pumpShot(c,t);else if(n===4){under(c,t,1300,836,3.1);c.fillStyle='rgba(12,8,14,.16)';c.fillRect(900,400,800,700);}else if(n===5)round(c,t,[2200,1215,1.3]);else kerb(c,t);c.setTransform(1,0,0,1,0,0);}
module.exports={END,frame,C};if(require.main===module)S.run(module.exports);
