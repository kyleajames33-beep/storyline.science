// Episode 2, scene 12: Under the street. Down the hole with a lantern, along to the well, up the pipe. Then the kerb. Approved sound: preL12.wav
const S=require('./stage'),{Place}=require('./place'),{cam,cl,mix,sm,rot,sin,cos,trk,R}=S;const V=S.talk('L12'),END=50.9;V.END=END;const T=trk;
const LS=require('./lstreet'),ST=LS.make('day'),L=require('./lcast')(V,ST);Object.assign(L.CAST,{navvy:{sole:1888,mid:640,ny:30,s:.36,f:0,n:0,step:260},navvy2:{sole:1888,mid:640,ny:30,s:.35,f:0,n:0,step:260},whitesit:{sole:1745,mid:700,s:.39,f:0,n:0,who:'white'},snowsit:{sole:1950,mid:760,s:.365,f:0,n:0,who:'snow'}});
const {p:P,at:AT,person:PE}=L,K=require('./gkit'),U=new Place('under'),{arm,aim,approach}=require('./lonacts');const INK='#1a1512',PY=1578;
S.CAST.navvy2={...require('./people/navvy.js')(S)};
const G=n=>L.get(n);const nav2=G('navvy2'),TWO=S.CAST.navvy2.TWO,t0=nav2.tint;nav2.tint=x=>t0(TWO[x]||x);
// their scarves: it is still cold
const sn=G('snow');sn.D.parts.scarf=S.art('snowsit').parts.scarf;{const part=sn.part;sn.part=function(n,W){part.call(this,n,W);if(n==='collar'&&!this.noScarf)part.call(this,'scarf',(x,y)=>{const a=this.neck(x,y),u=sm(y,700,1000);return[a[0]+u*(this.p.scarfx||0),a[1]];});};}
const des=G('desl'),jay=G('jayden');K.rest(jay);G('mate');G('white');for(const n of['navvy','whitesit','snowsit'])G(n);
const C=[0,1.62,14.42,28.32,28.32,29.92,33.98,39.82,47.16],shot=t=>{let i=0;while(i+1<C.length&&t>=C[i+1])i++;return i;};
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
const jF=arm(jay,'F',[[0,'hang'],[14.90,'palm',.44,[-4,-6,-8]],[16.7,'palm',.5,[2,10,10]],[18.3,'hang',.6],[24.78,'palm',.44,[-2,-4,-4]],[27.2,'hang',.6]]);
function jayP(t){const p=P('jayden',t);p.face.smile=-.1;p.armF=jF(t,sin(t*1.6+.5));return p;}
function desP(t){const p=P('desl',t);p.armF={v:'kettle',u:sin(t*1.5),f:1.2*sin(t*1.5-.4)};p.ket={a:1.6*sin(t*1.9)};p.face.smile=0;p.face.worry=.6;return p;}
const mateP=t=>{const p=P('mate',t);p.armN={v:'shut',u:-4,f:-16};return p;};
const add=(p,t,o)=>{for(const k of['head','chest','hip','x'])if(o[k])p[k]+=o[k](t);for(const k of['brow','worry','smile'])if(o[k])p.face[k]=o[k](t);if(o.gx)p.face.gaze=[o.gx(t),o.gy(t)];return p;};
// ---------------------------------------------------------------- 1: up comes the slab
// he is drawn with the bar in both fists (people/navvy.js barN, barF): its claw goes under the edge of the slab, he leans back on it. the bar is stiff and turns on its heel; the fists stay on it
const BX=[[250,460],[1130,1650]],flip=(x,y)=>{const [a,b]=BX,d=[b[0]-a[0],b[1]-a[1]],l=Math.hypot(...d),u=[d[0]/l,d[1]/l],k=(x-a[0])*u[0]+(y-a[1])*u[1],q=[a[0]+u[0]*k,a[1]+u[1]*k];return[2*q[0]-x,2*q[1]-y];};      // the bar turned over in his hands: the claw points at the slab
const HEEL=[1192,1772],NAT=AT('navvy',1699,1602,1);
function lever(c,t){const u=T(0,[[-.2,.9,.45,.95],[.55,.95,1,.95]])(t),sh_=sin(t*13)*(u<.95?1:.2),a=-6.5*u+.25*sh_,b=(x,y)=>{const q=rot([x,y],HEEL,a);return[q[0]-6*u,q[1]-20*u];};
  const p=P('navvy',t);p.chest=2-9*u+.8*sh_;p.hip=1.5-3*u;p.x=6-34*u;p.y=2*u;p.head=8-2*u;p.armN={};p.armF={};const n=aim(G('navvy'),p,'N','barN',b(440,872),a),f=aim(G('navvy'),p,'F','barF',b(872,1120),a);p.armN={v:'barN',u:n[0],f:n[1],h:a};p.armF={v:'barF',u:f[0],f:f[1],h:a};p.hold=Z=>Z.part('bar',(x,y)=>b(...flip(x,y)));
  p.face={open:0,smile:-.4,brow:-.3,worry:.2,gaze:[.8,1],lid:.12};PE(c,'navvy',p,NAT);return u;}
function open1(c,t){cam(c,1960,1200,1);ST.back(c,t,{});ST.pump(c,t,{handle:false});const u=T(0,[[-.2,.9,.45,.95],[.55,.95,1,.95]])(t);
  const m=mateP(t);add(m,t,{gx:()=>.9,gy:()=>1,head:()=>9,chest:()=>5});PE(c,'mate',m,AT('mate',1051,PY,1));const d=desP(t);add(d,t,{gx:()=>.9,gy:()=>.9,head:()=>5,chest:()=>3});PE(c,'desl',d,AT('desl',1203,PY,1));const j=jayP(t);add(j,t,{gx:()=>.9,gy:T(.6,[[.7,.16,.9]]),head:T(6,[[.7,.5,10]]),chest:T(2,[[.7,.6,6]]),brow:T(.2,[[.8,.3,.8]])});PE(c,'jayden',j,AT('jayden',1355,PY,1));
  const s=snowP(t);add(s,t,{gx:()=>.7,gy:()=>1,head:()=>9,chest:()=>5});PE(c,'snow',s,AT('snow',2702,PY,-1));const w=whiteP(t);add(w,t,{gx:()=>.75,gy:()=>1,head:()=>9,chest:()=>4});PE(c,'white',w,AT('white',2520,PY+4,-1));
  // his mate has the lantern
  const n=P('navvy2',t);n.chest=5;n.head=8;n.armN={u:4+1.5*sin(t*1.7),f:4,h:4};n.armF={u:-14,f:-20,h:-14};n.hold=Z=>{const a=Z.arm.N.hand(520,850),b=Z.arm.F.hand(808,1190);Z.line([a,[a[0]+30,a[1]+130],[mix(a[0],b[0],.6),b[1]+20],b],(x,y)=>[x,y],15);Z.line([a,[a[0]+30,a[1]+130],[mix(a[0],b[0],.6),b[1]+20],b],(x,y)=>[x,y],8,'#b98f55');for(let i=0;i<3;i++){const o=[];for(let j=0;j<=16;j++){const q=j/16*2*Math.PI;o.push([a[0]-6+i*7+(34+i*5)*sin(q),a[1]+66+(78-i*6)*(-cos(q))]);}Z.line(o,(x,y)=>[x,y],14);Z.line(o,(x,y)=>[x,y],7.4,i%2?'#a57c46':'#c39a60');}};n.face={smile:0,gaze:[.7,1],lid:.1,brow:.2};const at=AT('navvy2',2320,1590,-1);PE(c,'navvy2',n,at);const h=nav2.arm.F.hand(808,1190),g=[at.x-(h[0]-640)*at.s,at.y+(h[1]-1888)*at.s];glow(c,g[0],g[1]+44,110,.8);lantern(c,g[0],g[1]-6,.86,.03*sin(t*2.6),t);nav2.set(c,q=>[at.x-(q[0]-640)*at.s,at.y+(q[1]-1888)*at.s],at.s);nav2.arms('F');
  lever(c,t);slab(c,5.2*u);ST.air(c,t,{});}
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
  const j=jayP(t),re=T(0,[[14.92,.4,1,.85],[18.3,.6,.0],[24.8,.42,.8,.85],[27.2,.6,0]])(t),up=re;void up;if(t>15.2&&t<18.6)j.armN={u:-8*re+4,f:-26*re-6,h:-22*re-4};
  add(j,t,{chest:T(8,[[14.85,.4,-4],[16.6,.5,3],[19.0,.6,5],[24.75,.4,2],[29.9,.4,1]]),head:T(10,[[14.85,.35,-6],[16.3,.4,4],[17.2,.4,0],[19.0,.6,8],[20.4,.4,-2],[24.75,.35,-4],[25.9,.4,3],[29.95,.4,0],[31.5,.5,4]]),brow:T(.3,[[14.85,.25,1.2],[16.6,.4,.3],[24.75,.3,.9],[31.9,.4,.8]]),worry:T(.3,[[15.0,.3,1],[24.8,.4,.6],[31.8,.4,.9]]),smile:T(-.4,[[14.7,.2,-1.3],[18.7,.4,-.5],[24.7,.3,-.9],[27.4,.4,-.5]]),gx:T(.95,[[14.8,.16,.95],[15.9,.16,.75],[17.0,.16,.95],[19.0,.16,.9],[20.3,.16,.95],[26.0,.16,1]]),gy:T(1,[[14.8,.16,-.3],[15.9,.16,.8],[17.0,.16,-.3],[19.0,.16,1],[20.3,.16,-.35],[27.0,.16,-.25]])});PE(c,'jayden',j,AT('jayden',HX.jayden,PY,1));
  const s=snowP(t);add(s,t,{gx:T(.6,[[15.0,.16,.85],[18.9,.16,.6],[20.3,.16,.7],[24.8,.16,.9],[26.9,.16,-.8]]),gy:T(1,[[15.0,.16,.3],[18.9,.16,1],[20.3,.16,.1],[24.8,.16,.3],[26.9,.16,-.1]]),head:T(8,[[15.1,.5,2],[18.9,.6,7],[20.4,.5,0],[26.9,.5,-3],[30.3,.5,2]])});PE(c,'snow',s,AT('snow',HX.snow,PY,-1));
  // Whitehead tells them the rest
  const w=whiteP(t),h1=T(0,[[21.4,.5,1,.85],[24.3,.7,0]])(t);w.armN={u:-10*h1,f:-26*h1,h:-18*h1};
  add(w,t,{chest:T(4,[[15.0,.5,0],[18.8,.5,4],[20.2,.4,-1],[23.0,.5,5]]),head:T(9,[[15.0,.4,1],[18.8,.5,8],[20.15,.4,-2],[22.5,.5,4],[23.8,.4,9],[25.2,.5,0],[26.9,.5,-4]]),worry:T(.7,[[23.6,.4,1]]),gx:T(.75,[[15.0,.16,.9],[18.8,.16,.7],[20.1,.16,.95],[23.4,.16,.7],[25.0,.16,.9],[26.9,.16,-.8]]),gy:T(1,[[15.0,.16,.2],[18.8,.16,1],[20.1,.16,.1],[23.4,.16,1],[25.0,.16,.1],[26.9,.16,-.1]])});
  PE(c,'white',w,AT('white',HX.white,PY+4,-1));ST.air(c,t,{});}
// ---------------------------------------------------------------- 5: the two of them by the pump. he is already facing the way he will sit, on the edge of the kerb (KY)
const KY=1606,WX5=2345,SX5=2692;
const wN5=arm(G('white'),'N',[[0],[30.0,'flatN',.46,[-6,-26,-30]],[31.5,'flatN',.5,[0,-8,-8]],[32.15,,.6]]);
function two(c,t){cam(c,2520,1184,1.7);ST.back(c,t,{});ST.pump(c,t,{handle:false});
  const s=snowP(t);add(s,t,{gx:T(.8,[[32.2,.16,.7]]),gy:T(.1,[[31.2,.16,.8],[32.2,.16,.15]]),head:T(-1,[[30.3,.5,2],[31.2,.5,7],[32.2,.5,3]])});PE(c,'snow',s,AT('snow',SX5,PY,-1));
  const w=whiteP(t),h=T(0,[[30.05,.5,1,.85],[32.1,.7,0]])(t);void h;w.armN=wN5(t,sin(t*1.6));add(w,t,{chest:T(-1,[[31.9,.6,4],[33.62,.36,14,.9]]),head:T(0,[[29.95,.4,-4],[31.5,.5,3],[32.3,.6,8],[33.55,.4,4]]),worry:T(.7,[[31.6,.4,1.1]]),gx:T(.95,[[31.5,.16,.8],[32.2,.16,.6]]),gy:T(-.25,[[30.6,.16,.05],[31.5,.16,.6],[32.2,.16,1]])});PE(c,'white',w,AT('white',WX5,KY,1));ST.air(c,t,{});}
// ---------------------------------------------------------------- 4: the pump that isn't one any more
function pumpShot(c,t){cam(c,2560,1130,1.34);ST.back(c,t,{});ST.pump(c,t,{handle:false});const Q=[['mate',1990,mateP(t),-.25,1],['jayden',2140,jayP(t),-.3,.95],['white',2292,whiteP(t),-.05,.95],['snow',2452,snowP(t),.15,.95]];for(const [n,x,p,gy,gx]of Q){p.face.gaze=[gx,gy];p.head+=-2+T(0,[[27.8,.5,3]])(t);if(n==='jayden'){p.face.worry=.8;p.face.smile=-.4;}PE(c,n,p,AT(n,x,PY+(n==='white'?4:0),1));}
  const d=desP(t);d.face.gaze=[.9,0];d.head+=T(0,[[27.8,.5,5]])(t);PE(c,'desl',d,AT('desl',3080,PY,-1));ST.air(c,t,{});}
// ---------------------------------------------------------------- 6 to 9: the kerb
const RY=1764,WS=[2332,RY],SS=[2604,RY];
// both sit down on a cut, where the sound has them landing: him at 34.12, Snow at 39.94. here they are down; the weight settles, then they breathe
const land=(t,a)=>T(0,[[a-.14,.14,1,.9],[a+.02,.34,-.35],[a+.40,.5,0]])(t);
const WN=arm(G('whitesit'),'N',[[0],[36.6,,.6,[1,-3,-2]],[43.4,,.7,[0,0,0]]]),SN_=arm(G('snowsit'),'N',[[0],[41.3,,.5,[-7,-30,-28]],[42.2,,.4,[-4,-20,-14]],[42.9,,.6,[0,0,0]]]);
function whiteSit(t){const p=P('whitesit',t),B=G('whitesit'),d=land(t,34.12),b=sin(t*1.6);p.legs=S.stand(B);p.noLegs=true;p.scarf=1;p.x=p.y=p.hip=0;p.armN=WN(t,b*.5);p.armF={u:0,f:-.5*b};p.sh+=T(0,[[34.48,.36,14,.95],[34.84,.75,-7,.95]])(t)-16*d;
  add(p,t,{chest:T(8,[[34.12,.30,12,.9],[34.50,.34,1],[34.86,.8,6]]),head:T(6,[[34.12,.28,12],[34.5,.4,3],[34.80,.4,9],[35.05,.4,4],[36.6,.5,12],[37.8,.4,2],[38.9,.5,8],[40.7,.5,-1],[43.4,.5,4],[45.2,.5,-2],[47.4,.4,-1],[48.8,.5,2]]),worry:T(1,[[40.9,.6,.8],[48.0,.5,.4]]),brow:T(.1,[[37.8,.3,.5],[47.4,.3,.8]]),smile:T(-.4,[[44.5,.6,-.15],[48.6,.6,.55]]),gx:T(.7,[[35.0,.16,.85],[36.7,.16,.7],[37.7,.16,.95],[39.0,.16,.7],[39.9,.16,.95],[43.3,.2,.8],[45.1,.2,.95],[47.35,.16,-.9],[48.9,.16,.9]]),gy:T(1,[[35.0,.16,.75],[36.7,.16,1],[37.7,.16,-.6],[39.0,.16,.3],[39.9,.16,.0],[43.3,.2,.8],[45.1,.2,0],[47.35,.16,-.5],[48.9,.16,0]])});p.face.smile-=1.2*p.face.open;p.face.lid=Math.max(p.face.lid,.55*sm(t,34.08,34.18)*(1-sm(t,34.36,34.54)));return p;}
function snowSit(t){const p=P('snowsit',t),B=G('snowsit'),d=land(t,39.94),b=sin(t*1.6+1);p.legs=S.stand(B);p.noLegs=true;p.scarf=1;p.x=p.y=p.hip=0;p.armN=SN_(t,b*.5);p.armF={u:0,f:-.5*b};p.sh+=T(0,[[40.16,.36,13,.95],[40.50,.7,-3,.95]])(t)-14*d;
  add(p,t,{chest:T(12,[[39.96,.34,14],[40.30,.6,1,.8],[45.0,.6,3]]),head:T(5,[[39.92,.3,9],[40.24,.4,-3],[42.0,.5,2],[43.2,.4,-4],[44.7,.5,6],[46.7,.5,3],[47.45,.35,-4],[48.8,.5,1]]),worry:()=>.4,brow:T(.1,[[41.0,.4,.6],[43.4,.5,.2],[47.5,.25,1.1],[48.7,.4,.5]]),smile:T(-.1,[[41.2,.5,.25],[43.2,.5,-.1],[45.6,.6,.2],[48.5,.6,.7]]),gx:T(.8,[[40.1,.2,.95],[41.4,.2,.6],[42.8,.2,.95],[44.5,.2,.5],[46.9,.2,.9],[47.4,.16,1]]),gy:T(.8,[[40.1,.2,.1],[41.4,.2,-.4],[42.8,.2,.05],[44.5,.2,.9],[46.9,.2,.2],[47.4,.16,-.55]])});return p;}
// Snow comes down off the basin's step: one foot, then the other (gait.js)
const DOWN=approach(G('snow'),{x0:SX5,y0:PY,s0:L.CAST.snow.s,x1:2668,y1:KY,s1:L.CAST.snow.s,D:84,t1:37.62,step:200,dt:.26,air:.25,first:'F',f:0,n:0,dir:-1});
function kerb(c,t){const n=shot(t);cam(c,...(n===6?[2265,1318,1.24]:n===7?[2488,1356,1.7]:[2235,1330,1.3]));ST.back(c,t,{});ST.pump(c,t,{handle:false});if(n!==7)slab(c,0,true);else slab(c,0,true);
  const pen=n===8;const m=mateP(t);let mx=1506;if(pen){mx=1872;m.armN={v:'book',u:-6,f:-22};const wr=T(0,[[48.7,.4,1]])(t);m.armF={u:mix(10,2,wr),f:mix(10,26,wr)};add(m,t,{chest:T(6,[[47.4,.4,10]]),head:T(3,[[47.4,.4,-3],[48.8,.5,9]]),gx:T(1,[[48.75,.16,.75],[49.9,.16,1]]),gy:T(.5,[[48.75,.16,.95],[49.9,.16,.45]])});m.lv.bloom=T(.1,[[48.2,.8,.7]])(t);}else{add(m,t,{gx:()=>1,gy:T(.7,[[37.7,.16,-.1],[39.2,.16,.6]]),head:()=>5});m.lv.droop=.4;}
  const d=desP(t);add(d,t,{gx:T(.95,[[36.5,.16,.8],[37.45,.16,.95],[40.05,.16,.55],[47.0,.01,.95]]),gy:T(.15,[[33.45,.6,.8],[36.5,.16,.95],[37.7,.16,.1],[39.2,.5,.7],[40.05,.16,1],[47.0,.01,.7],[47.6,.16,.55]]),head:T(3,[[33.5,.7,6],[36.45,.4,9],[37.65,.4,2],[39.2,.6,6],[47.0,.01,6],[48.75,.5,3]]),worry:T(1.35,[[48.75,.4,.6]]),brow:T(-.15,[[47.55,.25,.5],[48.75,.4,.2]]),smile:T(-1.5,[[48.8,.45,.35]])});const j=jayP(t);add(j,t,{gx:T(.95,[[36.32,.16,-.85],[37.2,.16,.95],[40.0,.16,.5],[47.0,.01,.95]]),gy:T(.1,[[33.4,.6,.75],[36.32,.16,-.5],[37.2,.16,.6],[37.72,.16,-.1],[39.2,.5,.7],[40.0,.16,1],[47.0,.01,.8],[47.5,.16,.2],[49.0,.16,.6]]),head:T(3,[[33.45,.7,8],[36.3,.4,1],[37.2,.4,5],[37.72,.4,1],[39.2,.6,8],[47.0,.01,8],[47.5,.35,2],[49.0,.5,4]]),worry:T(1.4,[[48.7,.4,.5]]),brow:T(.0,[[47.5,.25,.9],[48.75,.4,.3]]),smile:T(-1.3,[[48.75,.4,.3]])});
  if(n!==7){if(!pen)PE(c,'mate',m,AT('mate',mx,PY,1));PE(c,'desl',d,AT('desl',pen?1552:1660,PY,1));PE(c,'jayden',j,AT('jayden',pen?1712:1826,PY,1));if(pen)PE(c,'mate',m,AT('mate',mx,PY+4,1));}
  if(n===6){const s=snowP(t);add(s,t,{chest:T(3,[[37.7,.4,5],[39.36,.44,15,.9]]),head:T(7,[[37.02,.3,3],[37.68,.35,6],[39.22,.4,9]]),gx:T(.8,[[33.2,.16,.75]]),gy:T(.6,[[34.2,.2,1],[36.2,.16,.7],[39.15,.16,1]])});const a=DOWN(s,t);PE(c,'snow',s,t<36.9?AT('snow',SX5,PY,-1):t>37.9?AT('snow',2668,KY,-1):a);}
  // their shadows: under the seat and under the feet
  c.fillStyle=ST.shade;const el=(x,y,a,b)=>{c.beginPath();c.ellipse(x,y,a,b,0,0,7);c.fill();};for(const [x,dir]of[[WS[0],1],[SS[0]+40,-1]]){if(dir<0&&n===6)continue;el(x+20*dir,RY-6,170,22);el(x-60*dir,KY,130,16);}
  const q=(n_,p,x,dir)=>S.put(c,G(n_),n_,p,AT(n_,x,RY,dir));q('whitesit',whiteSit(t),WS[0],1);if(n>6)q('snowsit',snowSit(t),SS[0]+40,-1);ST.air(c,t,{});}
function frame(c,t){const n=shot(t);if(t>=MEM[0]&&t<MEM[1])return memory(c,t);if(n===0)open1(c,t);else if(n===1)down(c,t);else if(n===2)round(c,t,[2110,1215,1.17]);else if(n===3)pumpShot(c,t);else if(n===4){under(c,t,1300,836,3.1);c.fillStyle='rgba(12,8,14,.16)';c.fillRect(900,400,800,700);}else if(n===5)two(c,t);else kerb(c,t);c.setTransform(1,0,0,1,0,0);}
module.exports={END,frame,C:[...C,...MEM].sort((a,b)=>a-b)};if(require.main===module)S.run(module.exports);
