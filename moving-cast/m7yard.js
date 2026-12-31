// The yard behind the water tank, for scenes 7 and 8: the four in their places, the light, Mary in the window. Same seats in both scenes
const E=require('./ep3'),{cam,cl,mix,sm,sin,cos,K:T,lit,put}={...E,lit:require('./light').lit},S=require('./stage');
const O=require('./places/outside'),{Art3}=require('./set3'),CR=require('./m7crew');
const N=O.tankClose(),FW=O.tank(),WI=O.window();N.A=new Art3('tank3cT');
const des=CR.des(),mo=CR.moala(),jay=CR.jay(),mate=CR.mate();
const TINT=S.tinter([.90,.885,.95]);for(const p of[des,mo,jay,mate])p.tint=TINT;
const nz=y=>N.size(y)/1.7,fz=y=>FW.size(y)/1.7;
// the moon from the upper left, the dark from below
const MOON=[[[380,-60,'rgba(150,180,255,.12)'],[1350,900,'rgba(24,20,84,.17)']],[[0,620,'rgba(255,190,84,.10)'],[760,560,'rgba(255,190,84,0)']]];
const sh=(c,x,y,rx,ry=rx*.12,a=.34)=>{c.fillStyle=`rgba(66,14,30,${a})`;c.beginPath();c.ellipse(x,y,rx,ry,0,0,7);c.fill();};
// where they crouch. near: the close place, far: the wide one. k: Jayden is fourteen
const NEAR={des:{x:664,y:1032},mo:{x:926,y:1006},jay:{x:1166,y:1032,k:.95},mate:{x:1436,y:1002}},FAR={des:{x:545,y:950},mo:{x:752,y:928},jay:{x:945,y:950,k:.95},mate:{x:1168,y:960}};
const MU={des:1000,mo:1055,jay:1278,mate:1142},P={des,mo,jay,mate};
const at=(L,z,n)=>({...L[n],dir:-1,m:z(L[n].y),mu:MU[n]});
// the ground at night: darker towards the back, a fence, dry grass, stones, a few low rises, so that nobody crouches in front of one red colour
const rn=(i,k)=>{const v=Math.sin(i*127.1+k*311.7)*43758.5453;return v-Math.floor(v);};
function ground(c,t,wide){c.save();if(wide){c.beginPath();c.rect(-20,400,1980,720);c.moveTo(40,500);c.lineTo(566,500);c.lineTo(566,701);c.lineTo(40,701);c.closePath();c.clip('evenodd');}const H=wide?604:498,B=1110,k0=wide?.62:1,g=c.createLinearGradient(0,H,0,B);g.addColorStop(0,'rgba(22,14,66,.50)');g.addColorStop(.35,'rgba(24,14,62,.30)');g.addColorStop(1,'rgba(24,14,58,.12)');c.fillStyle=g;c.fillRect(-20,H,1980,B-H);
 // low rises: one shape a little darker, its edge a little lighter
 for(const [x,y,w,h]of wide?[[420,664,520,15],[1000,700,700,18],[250,770,560,22],[900,846,820,28],[300,1000,900,40]]:[[300,578,620,20],[1040,612,760,26],[420,706,760,32],[1120,800,900,40],[360,900,900,44],[1000,1060,1200,60]]){c.fillStyle='rgba(58,12,40,.20)';c.beginPath();c.moveTo(x-w/2,y);c.bezierCurveTo(x-w/4,y-h,x+w/4,y-h*.8,x+w/2,y);c.bezierCurveTo(x+w/4,y+h*.5,x-w/4,y+h*.42,x-w/2,y);c.fill();c.strokeStyle='rgba(255,170,130,.16)';c.lineWidth=2.4*k0;c.beginPath();c.moveTo(x-w/2+20,y-2);c.bezierCurveTo(x-w/4,y-h,x+w/4,y-h*.8,x+w/2-20,y-2);c.stroke();}
 // the fence at the back
 const fy=wide?640:556,ph=wide?34:56;c.strokeStyle='#171226';c.lineWidth=1.5*k0+.4;for(const q of[.22,.52,.82]){c.beginPath();for(let x=-20;x<=1960;x+=20){const u=((x%240)+240)%240/240;const y=fy-ph*(1-q)+4*Math.sin(Math.PI*u);x===-20?c.moveTo(x,y):c.lineTo(x,y);}c.stroke();}
 for(let i=0;i<9;i++){const x=-10+i*240+10*rn(i,3),w=(wide?6:10);c.save();c.translate(x,fy);c.rotate((rn(i,5)-.5)*.10);c.fillStyle='#4a3550';c.strokeStyle='#171226';c.lineWidth=2.6*k0+.6;c.beginPath();c.rect(-w/2,-ph-4*rn(i,7),w,ph+8);c.fill();c.stroke();c.restore();}
 // stones and dry grass, bigger towards us. the tips move a little
 const N_=wide?26:22;for(let i=0;i<N_;i++){const v=Math.pow(rn(i,1),1.25),y=mix(wide?650:560,1072,v),x=rn(i,2)*1960-20,k=mix(.42,1.25,v)*(wide?.72:1);if(i%3===0){c.fillStyle='#7d4350';c.strokeStyle='#1d1020';c.lineWidth=2.6*k;for(const [dx,dy,r]of[[0,0,15],[24,5,9]]){c.beginPath();c.moveTo(x+(dx-r)*k,y+dy*k);c.quadraticCurveTo(x+(dx-r*.8)*k,y+(dy-r*.85)*k,x+dx*k,y+(dy-r*.9)*k);c.quadraticCurveTo(x+(dx+r)*k,y+(dy-r*.7)*k,x+(dx+r)*k,y+dy*k);c.closePath();c.fill();c.stroke();}}
  else{c.fillStyle='rgba(50,10,36,.28)';c.beginPath();c.ellipse(x,y+2*k,30*k,5*k,0,0,7);c.fill();c.lineCap=c.lineJoin='round';for(let j=0;j<7;j++){const a=(j-3)*.27+(rn(i,j+9)-.5)*.16,l=(30+16*rn(i,j+20))*k,sw=2.6*sin(t*1.3+i+j*.5)*k,x1=x+Math.sin(a)*l+sw,y1=y-Math.cos(a)*l,b=3.4*k,xb=x+(j-3)*3.6*k;c.beginPath();c.moveTo(xb-b,y);c.quadraticCurveTo(xb+(x1-xb)*.35-b*.6,y-(y-y1)*.6,x1,y1);c.quadraticCurveTo(xb+(x1-xb)*.45+b,y-(y-y1)*.5,xb+b,y);c.closePath();c.fillStyle=j%2?'#8c7a62':'#a08a66';c.fill();c.strokeStyle='#1d1020';c.lineWidth=2.1*k;c.stroke();}}}c.restore();}
// q: {des,mo,jay,mate} the poses (leave one out and nobody is there); o.cam, o.dir:{mo:1} turns somebody round, o.extra(x) somebody else, drawn before the front two
function four(c,t,q,o={}){const wide=o.wide,W=wide?FW:N,z=wide?fz:nz,L=wide?FAR:NEAR,CM=o.cam||(wide?[960,540,1]:[975,731,1.55]);cam(c,...CM);W.back(c,t,{inside:o.inside});ground(c,t,wide);if(o.over)o.over(c);
  const w=wide?.85:1;for(const [n,dx,r]of[['mo',-6,128],['mate',0,130],['des',-10,150],['jay',4,120]])if(q[n])sh(c,(((o.at||{})[n]||{}).x??L[n].x)+dx*w*(((o.at||{})[n]||{}).dir===1?-1:1),L[n].y-6,r*w);
  lit(c,MOON,x=>{cam(x,...CM);for(const n of o.order||['mate','mo','jay','des']){if(o.before&&o.before[n])o.before[n](x);if(q[n])put(x,P[n],q[n],{...at(L,z,n),...((o.at||{})[n]||{})});}if(o.extra)o.extra(x);});
  cam(c,...CM);W.front(c,t);}
// Mary in the lit window, seen from the yard: washing up out of the bucket. big: the wide place, else the close one
const {maryWash,rub}=require('./people/marywash'),mw=maryWash();mw.tint=S.tinter([.98,.90,.72]);
const small=(t,big=true,o={})=>c=>{const k=big?.0725:.0335,X=(big?229:225.5)+(big?3.4:1.6)*sin(t*.7),Y=big?492:446.5;mw.draw(c,{pose:'wash',breath:.5+.5*sin(t*1.3),head:3*sin(t*1.6)+1.5*sin(t*.7),chest:1.5*sin(t*.9),arm:rub(t*.8),t,foam:.8,face:{lid:S.blink(t,[1.4,3.9,6.6,9.1,49.3,51.4]),gaze:[-.3,.6],smile:.9,worry:-.4,...o.face}},q=>[X+(q[0]-510)*k,Y+(q[1]-1440)*k],k);};
module.exports={small,...E,lit,T,TINT,MOON,N,FW,WI,des,mo,jay,mate,nz,fz,NEAR,FAR,MU,P,four,sh,at};
