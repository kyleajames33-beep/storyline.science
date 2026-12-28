// The brewery yard (Episode 2 scene 4), flat shapes. Size = the painting: Des .30 at the front (y 1000), see size(y) for further back.
//   const B=require('./brewery'); B.back(c,t) walls, vats, steam behind people; B.front(c,t,{barrel,sack}) near barrel and sacks; B.air(c,t) steam and dust in front
//   B.cask(c,x,y,r,turn) a barrel rolling on its side; B.tub(c,x,y,s,t,at) an open tub with froth, returns where the paddle goes in; B.puff
const S=require('./stage'),R=require('./room_c');const {cl,mix,sm,sin,cos}=S;const INK='#1a1512';
const room=new R.Room('brewery');const P2=Math.PI*2,h=R.hash;
const size=y=>.30*(y-480)/520;
const poly=(c,P,f,s,w)=>{c.beginPath();P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();if(f){c.fillStyle=f;c.fill();}if(s){c.strokeStyle=s;c.lineWidth=w;c.lineJoin='round';c.stroke();}};
const line=(c,P,s,w)=>{c.beginPath();P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.strokeStyle=s;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.stroke();};
// steam: flat puffs, each one shape, that swell, turn and thin out as they climb
function puff(c,x,y,r,seed,turn,a,col){if(a<=.004)return;c.fillStyle=`rgba(${col},${a})`;c.beginPath();for(let i=0;i<6;i++){const q=i/6*P2+turn+seed,d=r*(.50+.22*h(seed+i,3)),k=r*(.50+.22*h(seed+i,5)),X=x+cos(q)*d,Y=y+sin(q)*d*.86;c.moveTo(X+k,Y);c.arc(X,Y,k,0,P2);}c.moveTo(x+r*.7,y);c.arc(x,y,r*.7,0,P2);c.fill();}
function steam(c,t,x,y,o={}){const n=o.n||9,H=o.h||260,w=o.w||24,sp=o.sp||.13,col=o.col||'206,200,196',a=o.a||.2,L=[];for(let i=0;i<n;i++){const k=t*sp+i/n,g=Math.floor(k),u=k-g;L.push([u,i+g*n]);}L.sort((p,q)=>q[0]-p[0]);
  for(const [u,id]of L){const s=id*1.37+(o.seed||0);puff(c,x+(o.lean||0)*Math.pow(u,1.25)+w*(.25+1.1*u)*sin(t*.55+u*5+s*.1+(o.seed||0)),y-H*Math.pow(u,.92),w*(.45+1.9*Math.pow(u,.75))*(.85+.3*h(s,2)),s,t*.25*(h(s,4)>.5?1:-1),a*sm(u,0,.10)*(1-sm(u,.45,1)),col);}}
// a barrel on its side, its end toward us, rolling along. x,y: where it touches the ground
const WOOD=['#8a5b39','#7c5032'],HOOP='#5f6670',HOOPD='#454b55',FACE='#a06f47';
function cask(c,x,y,r,turn){const ox=-r*1.05,oy=-r*.34,n=16,rad=d=>r*(.90+.16*sin(Math.PI*(.12+d*.80))),C=d=>[x+ox*d,y-r-.0+oy*d];c.save();
  c.fillStyle='rgba(28,18,16,.36)';c.beginPath();c.ellipse(x+ox*.45,y+2+oy*.35,r*1.55,r*.24,.16,0,7);c.fill();
  c.fillStyle=INK;for(let i=n;i>=0;i--){const d=i/n,q=C(d);c.beginPath();c.arc(q[0],q[1],rad(d)+2.6,0,7);c.fill();}
  const hoop=d=>(d>.02&&d<.13)||(d>.26&&d<.35)||(d>.66&&d<.75)||(d>.88);
  for(let i=n*2;i>=0;i--){const d=i/n/2,q=C(d);c.fillStyle=hoop(d)?HOOP:WOOD[0];c.beginPath();c.arc(q[0],q[1],rad(d),0,7);c.fill();}
  // the gaps between the staves turn with it
  const vx=ox/Math.hypot(ox,oy),vy=oy/Math.hypot(ox,oy);for(let j=0;j<15;j++){const a=turn+j/15*P2,nx=cos(a),ny=sin(a);if(nx*vx+ny*vy<.10)continue;for(const [d0,d1]of[[.14,.255],[.355,.655],[.755,.875]])line(c,[0,.33,.66,1].map(k=>{const d=mix(d0,d1,k),q=C(d);return[q[0]+nx*rad(d),q[1]+ny*rad(d)];}),'#4a2d1c',1.7);}
  // underside in shade, fixed to the light and not to the barrel
  c.globalAlpha=.30;c.fillStyle='#1d1420';c.beginPath();{const q0=C(0),q1=C(1);for(let a=20;a<=150;a+=10)c.lineTo(q0[0]+cos(a*S.R)*rad(0),q0[1]+sin(a*S.R)*rad(0));for(let a=170;a>=60;a-=10)c.lineTo(q1[0]+cos(a*S.R)*rad(1)*.8,q1[1]+sin(a*S.R)*rad(1)*.55);}c.fill();c.globalAlpha=1;
  const q=C(0);c.fillStyle=INK;c.beginPath();c.arc(q[0],q[1],rad(0)+1.6,0,7);c.fill();c.fillStyle=HOOP;c.beginPath();c.arc(q[0],q[1],rad(0)-.6,0,7);c.fill();c.fillStyle='#8a5b39';c.beginPath();c.arc(q[0],q[1],rad(0)*.90,0,7);c.fill();const k=rad(0)*.80;c.fillStyle=INK;c.beginPath();c.arc(q[0],q[1],k+2,0,7);c.fill();c.fillStyle=FACE;c.beginPath();c.arc(q[0],q[1],k,0,7);c.fill();
  c.save();c.beginPath();c.arc(q[0],q[1],k,0,7);c.clip();const ca=cos(turn),sa=sin(turn),T=(u,v)=>[q[0]+(u*ca-v*sa)*k,q[1]+(u*sa+v*ca)*k];poly(c,[T(-1.1,-.38),T(1.1,-.38),T(1.1,.02),T(-1.1,.02)],'#ae7c50');poly(c,[T(-1.1,.40),T(1.1,.40),T(1.1,.76),T(-1.1,.76)],'#94643f');for(const v of[-.72,-.38,.02,.40,.76])line(c,[T(-1.1,v),T(1.1,v)],'#4a2d1c',1.8);for(const [u,v,w]of[[-.5,-.2,.34],[.2,.2,.4],[-.1,-.55,.3],[.1,.58,.36]])line(c,[T(u,v),T(u+w,v+.02)],'#7a5031',1.3);
  c.globalAlpha=.22;c.fillStyle='#1d1420';c.beginPath();c.arc(q[0],q[1],k*1.05,0,7);c.arc(q[0]-k*.16,q[1]-k*.20,k*1.04,0,7,true);c.fill('evenodd');c.globalAlpha=1;c.restore();const b=T(.02,-.56);c.fillStyle=INK;c.beginPath();c.arc(b[0],b[1],k*.10,0,7);c.fill();c.fillStyle='#c79a63';c.beginPath();c.arc(b[0],b[1],k*.065,0,7);c.fill();c.restore();}
// an open tub of beer. x,y middle of its foot. o.at: where the paddle stands in the froth (-1..1, -1..1). half: 'back' (inside and froth) or 'front' is not needed: the paddle is drawn between
const TB={w:92,h:128,ry:24};
function tub(c,x,y,s,t,part){const w=TB.w*s,H=TB.h*s,ry=TB.ry*s,top=y-H,wb=w*.86;
  if(part==='back'){c.fillStyle='rgba(28,18,16,.34)';c.beginPath();c.ellipse(x+w*.12,y+1,w*1.25,ry*.8,0,0,7);c.fill();c.fillStyle=INK;c.beginPath();c.ellipse(x,top,w+2.4,ry+2.4,0,0,7);c.fill();c.fillStyle='#6b452c';c.beginPath();c.ellipse(x,top,w,ry,0,0,7);c.fill();c.save();c.beginPath();c.ellipse(x,top+2*s,w*.91,ry*.84,0,0,7);c.clip();c.fillStyle='#b9782f';c.fillRect(x-w,top-ry,2*w,2*ry+9);
    for(let i=0;i<16;i++){const a=t*.9+i*2.4,q=.25+.7*h(i,3),X=x+cos(a*(.55+.3*h(i,2))+i)*w*.8*q,Y=top+4*s+sin(a*(.55+.3*h(i,2))+i)*ry*.7*q;c.fillStyle=i%3?'#f7e8c4':'#fdf6df';c.beginPath();c.ellipse(X,Y,w*(.13+.13*h(i,5)),ry*(.16+.15*h(i,6)),0,0,7);c.fill();}c.restore();return;}
  const E=(yy,W,a0,a1,k=1)=>{const o=[];for(let i=0;i<=14;i++){const a=mix(a0,a1,i/14);o.push([x+cos(a)*W,yy+sin(a)*ry*k]);}return o;};
  const body=E(top,w,Math.PI,0).concat(E(y-ry*.6,wb,0,Math.PI,.9));poly(c,body,'#8a5b39',INK,3*s+1.2);c.save();c.beginPath();body.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.clip();poly(c,[[x+w*.38,top-9],[x+w*1.2,top-9],[x+w*1.2,y+9],[x+w*.32,y+9]],'#71482d');
  for(const u of[-.74,-.46,-.16,.14,.44,.72])line(c,[[x+w*u,top+ry*Math.sqrt(1-u*u)],[x+wb*u,y]],'#4a2d1c',1.6);for(const v of[.24,.72]){const W=mix(w,wb,v)+3,yy=mix(top,y-ry*.6,v);const A=E(yy,W,Math.PI,0),B_=E(yy+15*s,W,0,Math.PI);poly(c,A.concat(B_),HOOP,INK,1.6);}c.restore();line(c,E(top,w,Math.PI,0),INK,3*s+.6);}
const flick=t=>.5+.28*sin(t*8.1)+.14*sin(t*13.7+1)+.08*sin(t*21.3);
// a drop off the pipe, and rings where it lands in the puddle
function drip(c,t,x,y0,y1,per,ph,w=20){const u=((t+ph)%per)/per,f=.34;if(u<.22){const k=u/.22;c.fillStyle='#cfe0e6';c.beginPath();c.ellipse(x,y0+k*3,1.8+1.4*k,2+3*k,0,0,7);c.fill();}else{const tt=(u-.22)*per,d=tt/f;if(d<1){c.fillStyle='#cfe0e6';c.beginPath();c.ellipse(x,mix(y0+4,y1,d*d),2.1,5,0,0,7);c.fill();}else for(const l of[0,.22]){const q=(tt-f-l)/.9;if(q>0&&q<1){c.strokeStyle=`rgba(236,214,170,${.6*(1-q)})`;c.lineWidth=1.8;c.beginPath();c.ellipse(x,y1,4+w*q,(4+w*q)*.24,0,0,7);c.stroke();}}}}
const PUD=[[404,930,88,17],[1372,922,120,16],[700,886,96,12],[1220,858,60,9]];
function back(c,t){room.draw(c);
  // warm light breathing on the copper, and the lamp
  const f=flick(t),g=.5+.5*sin(t*.9);c.save();c.beginPath();c.moveTo(748,790);c.lineTo(748,480);c.bezierCurveTo(770,300,1150,300,1172,480);c.lineTo(1172,790);c.closePath();c.clip();R.glow(c,960,700,300,.16+.07*g+.05*f,'255,170,84');
  for(const [x,k]of[[893,0],[1052,2]]){c.fillStyle=`rgba(255,226,150,${.16+.20*(.5+.5*sin(t*1.3+k))})`;c.beginPath();c.moveTo(x-7,574);c.bezierCurveTo(x+9,568,x+9,580,x+8,600);c.lineTo(x+5,660+6*sin(t*1.3+k));c.bezierCurveTo(x-2,668,x-7,660,x-8,640);c.closePath();c.fill();}
  steam(c,t,836,440,{h:170,w:17,n:8,sp:.17,lean:42,a:.17,seed:3,col:'236,206,170'});steam(c,t,1084,440,{h:170,w:17,n:8,sp:.15,lean:-34,a:.17,seed:8,col:'236,206,170'});steam(c,t,965,650,{h:300,w:22,n:9,sp:.12,lean:-26,a:.13,seed:14,col:'236,206,170'});steam(c,t,780,690,{h:140,w:13,n:6,sp:.2,lean:14,a:.13,seed:19,col:'236,206,170'});c.restore();
  // lamp: flame inside the glass
  R.glow(c,1336,404,230+16*f,.16+.07*f,'255,186,92');const s=t*8;for(const [w,hh,col]of[[11,33,'#f08a2c'],[7.5,23,'#ffd065'],[4,13,'#fff4cf']]){const l=1.8*sin(s*.8)+1.2*sin(s*1.9),H=hh*(1+.10*sin(s*1.3)+.06*sin(s*2.7));c.fillStyle=col;c.beginPath();c.moveTo(1338-w*.5,424);c.bezierCurveTo(1338-w*.75,424-H*.4,1338+l*.4-w*.2,424-H*.6,1338+l,424-H);c.bezierCurveTo(1338+l*.4+w*.3,424-H*.6,1338+w*.75,424-H*.35,1338+w*.5,424);c.fill();}line(c,[[1322,376],[1327,422]],'#33241a',2.6);line(c,[[1354,376],[1351,422]],'#33241a',2.6);
  // the sign hangs from two chains and moves a hair in the draught
  const a=(.42*sin(t*1.05)+.16*sin(t*1.9+1))*S.R;c.save();c.translate(960,-40);c.rotate(a);c.translate(-960,40);for(const x of[741,1178])for(let i=0;i<9;i++){const y=-12+i*12.4;c.lineWidth=5.4;c.strokeStyle=INK;c.beginPath();if(i%2)c.ellipse(x,y,5.6,8.6,0,0,7);else{c.moveTo(x,y-8);c.lineTo(x,y+8);}c.stroke();c.lineWidth=2.5;c.strokeStyle='#8b8580';c.beginPath();if(i%2)c.ellipse(x,y,5.6,8.6,0,0,7);else{c.moveTo(x,y-7);c.lineTo(x,y+7);}c.stroke();}
  c.fillStyle='rgba(16,12,18,.34)';c.fillRect(698,104,544,158);for(const [col,Q]of room.Y.layers.sign){c.fillStyle=room.tint(col);room.path(c,Q);c.fill('evenodd');}c.strokeStyle=INK;c.lineWidth=5;c.lineJoin='round';c.strokeRect(690,91,539,156);c.lineWidth=2.4;c.strokeRect(704,104,511,130);c.restore();
  // vents and the hot pipe
  steam(c,t,316,336,{h:330,w:23,n:11,sp:.12,lean:-66,a:.17,seed:1});steam(c,t,1436,330,{h:300,w:21,n:10,sp:.13,lean:180,a:.16,seed:6});steam(c,t,1506,590,{h:150,w:15,n:7,sp:.19,lean:30,a:.15,seed:11});steam(c,t,1608,322,{h:200,w:13,n:7,sp:.15,lean:26,a:.10,seed:23});
  for(const [x,y,w,hh]of PUD){for(let i=0;i<4;i++){const k=sin(t*(.8+.2*i)+i*2+x);c.fillStyle=`rgba(255,196,120,${.10+.12*(.5+.5*k)})`;c.beginPath();c.ellipse(x+(h(i,x*.01)-.5)*w*1.1+7*k,y+(h(i,x*.013)-.5)*hh*.7,w*(.12+.08*k),1.9,0,0,7);c.fill();}}
  drip(c,t,404,196,930,2.6,0);drip(c,t,1424,250,918,3.4,1.2,24);}
function front(c,t,o={}){const L=(k)=>{for(const [col,Q]of room.Y.layers[k]){c.fillStyle=room.tint(col);room.path(c,Q);c.fill('evenodd');}};if(o.barrel!==false){c.fillStyle=INK;c.beginPath();[[-4,774],[90,770],[131,779],[137,792],[150,850],[154,900],[151,962],[140,1014],[122,1030],[70,1036],[-4,1036]].forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.fill();L('barrel');}if(o.sack!==false)L('sack');}
function air(c,t){steam(c,t,-40,1060,{h:240,w:60,n:7,sp:.07,lean:260,a:.07,seed:31});steam(c,t,1990,1060,{h:260,w:66,n:7,sp:.06,lean:-240,a:.07,seed:37});R.dust(c,t,300,300,1640,900,20,'255,220,160');}
module.exports={back,front,air,cask,tub,TB,steam,puff,size,poly,line,room,R,INK,flick};
if(require.main===module){const cv=S.createCanvas(1920,1080),c=cv.getContext('2d');const t=+(process.argv[2]||4);back(c,t);const t0=Date.now();back(c,t);tub(c,880,836,.8,t,'back');tub(c,880,836,.8,t,'front');cask(c,1300,905,80,.7);cask(c,1100,905,80,0);front(c,t);air(c,t);cv.data();console.log(Date.now()-t0,'ms');S.fs.writeFileSync('/tmp/main/dE/a.jpg',cv.toBuffer('image/jpeg',92));}
