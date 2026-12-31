// Episode 3, scene 13: The box. 1938. A young nurse empties the locker beside a stripped bed: a hat, a pair of glasses, and right at the back a box of tablets (that part: sM13b.js)
const E=require('./ep3'),{cam,cl,mix,sm,sin,cos,K:T,put}=E,S=require('./stage'),{lit}=require('./light'),LAT=require('./places/later'),{nurse1938,lower}=require('./people/nurse1938'),{pbox}=require('./pbox'),B2=require('./sM13b');
const R=LAT.room(),C=LAT.roomClose(),nu=nurse1938(),BX=S.art('cardboard').layers,HG=S.art('hatglasses').layers,HN=S.art('insidehands').layers,INK='#1a1512';
const CUT1=2.62,END=14.4;
function draw(c,A,W,tint){for(const [col,Q]of A){c.fillStyle=tint?tint(col):col;c.beginPath();for(const q of Q){for(let i=0;i<q.length;i++){const p=W(q[i][0],q[i][1]);i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]);}c.closePath();}c.fill('evenodd');}}
const at=(x,y,k,px,py,a=0)=>{const A=a*Math.PI/180,co=cos(A)*k,si=sin(A)*k;return(u,v)=>{const p=u-px,q=v-py;return[x+p*co-q*si,y+p*si+q*co];};};
const PALE=[[[300,200,'rgba(255,250,226,.12)'],[1700,980,'rgba(60,64,40,.16)']]];
const dark=(c,x,y,rx,ry,a=.26)=>{c.fillStyle=`rgba(40,30,24,${a})`;c.beginPath();c.ellipse(x,y,rx,ry,0,0,7);c.fill();};
// ---------------------------------------------------------------- the bed has been stripped. the hat goes into the box
const LO=T(-.62,[[.75,1.15,1,.95]]);
function wide(c,t){const CM=[905,560,1.09],u=LO(t),k=.21,bx=1352,by=750,s=.452,uu=(u+.62)/1.62;cam(c,...CM);R.back(c,t);dark(c,1545,962,120,11);
 cam(c,...CM);draw(c,BX.back,at(bx,by,k,834,776));
 lit(c,PALE,x=>{cam(x,...CM);const l=lower(Math.max(0,u)),y0=u<0?u*64:0;const arm={F:{...(l.arm.F||{}),y:(l.arm.F.y||0)+y0},N:{...(l.arm.N||{}),y:(l.arm.N.y||0)+y0}};const br=.5+.5*sin(t*1.4);
  nu.draw(x,{pose:'pack',breath:br,chest:l.chest+.4*sin(t*.8),head:l.head+1.5*sm(t,1.9,2.3),arm,face:{open:0,smile:-.15,worry:.25,brow:0,lid:.12+S.blink(t,[.35,2.05]),gaze:[-.35,.75]}},([a,b])=>[1524+(a-650)*s,962+(b-1512)*s],s);});
 cam(c,...CM);draw(c,BX.front,at(bx,by,k,834,776));R.front(c,t,{});void uu;}
// ---------------------------------------------------------------- close: the box on the chair, the open locker. a hand goes in, right to the back
const IN_=T(0,[[2.85,1.55,1,.9]]);
function close(c,t){const u=IN_(t),TOP=[[142,355],[612,355],[612,897],[142,897]];c.setTransform(1,0,0,1,0,0);C.back(c,t);
 // on the chair: hat and glasses are in
 dark(c,1385,628,380,16,.30);draw(c,BX.back,at(1385,640,.60,834,776));draw(c,HG.hat,at(1372,342,.56,470,410,-3));draw(c,HG.glasses,at(1476,262,.42,1315,200,-8));draw(c,BX.front,at(1385,640,.60,834,776));
 // right at the back of the locker, in the dark, there is something left
 const push=5*sm(t,4.55,4.8);c.save();pbox(c,{x:296-push,y:752,w:200,a:-5,flip:0,old:1},S.tinter([.36,.36,.40]));c.restore();
 // the hand: her arm comes from the right, over the door, and goes in
 const k=mix(.50,.375,u),X=mix(1080,372,u)-12*sm(t,4.35,4.6),Y=mix(560,742,u)+8*sin(t*2.2)*(1-u),a=mix(166,171,u)+1.2*sin(t*1.7);
 const W=at(X,Y,k,1480+700,500,a);
 c.save();draw(c,HN.open,W,S.tinter([.99,.965,.92]));
 // her white sleeve goes on out of the picture
 {const Q=(P,f)=>{c.beginPath();P.map(p=>W(...p)).forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));if(f){c.closePath();c.fillStyle=f;c.fill();}else{c.strokeStyle=INK;c.lineWidth=11*k;c.lineCap='round';c.stroke();}},top=[[718,772],[300,850],[-3200,1120]],bot=[[716,232],[300,190],[-3200,60]];Q([...top,...bot.slice().reverse()],'#f6ecdc');Q([[718,232],[300,190],[-3200,60],[-3200,330],[300,330],[718,345]],'#dccdb9');Q(top);Q(bot);}
 c.restore();
 // inside it is dark: the further in, the darker
 c.save();c.beginPath();TOP.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();c.clip();const g=c.createLinearGradient(612,0,142,0);g.addColorStop(0,'rgba(24,24,28,.10)');g.addColorStop(1,'rgba(24,24,28,.46)');c.fillStyle=g;c.fillRect(142,355,470,542);c.restore();
 C.front(c,t,{locker:false});c.fillStyle='rgba(255,250,226,.05)';c.fillRect(0,0,1920,1080);}
function frame(c,t){(t<CUT1?wide:t<5.2?close:B2.frame)(c,t);}
module.exports={frame,END};if(require.main===module)S.run(module.exports);
