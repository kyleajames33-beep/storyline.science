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
// q: {des,mo,jay,mate} the poses (leave one out and nobody is there); o.cam, o.dir:{mo:1} turns somebody round, o.extra(x) somebody else, drawn before the front two
function four(c,t,q,o={}){const wide=o.wide,W=wide?FW:N,z=wide?fz:nz,L=wide?FAR:NEAR,CM=o.cam||(wide?[960,540,1]:[975,731,1.55]);cam(c,...CM);W.back(c,t,{inside:o.inside});if(o.over)o.over(c);
  const w=wide?.85:1;for(const [n,dx,r]of[['mo',-6,128],['mate',0,130],['des',-10,150],['jay',4,120]])if(q[n])sh(c,L[n].x+dx*w,L[n].y-6,r*w);
  lit(c,MOON,x=>{cam(x,...CM);for(const n of o.order||['mate','mo','jay','des']){if(o.before&&o.before[n])o.before[n](x);if(q[n])put(x,P[n],q[n],{...at(L,z,n),...((o.at||{})[n]||{})});}if(o.extra)o.extra(x);});
  cam(c,...CM);W.front(c,t);}
// Mary in the lit window, seen from the yard: washing up out of the bucket. big: the wide place, else the close one
const {maryWash,rub}=require('./people/marywash'),mw=maryWash();mw.tint=S.tinter([.98,.90,.72]);
const small=(t,big=true,o={})=>c=>{const k=big?.0725:.0335,X=(big?229:225.5)+(big?3.4:1.6)*sin(t*.7),Y=big?492:446.5;mw.draw(c,{pose:'wash',breath:.5+.5*sin(t*1.3),head:3*sin(t*1.6)+1.5*sin(t*.7),chest:1.5*sin(t*.9),arm:rub(t*.8),t,foam:.8,face:{lid:S.blink(t,[1.4,3.9,6.6,9.1,49.3,51.4]),gaze:[-.3,.6],smile:.9,worry:-.4,...o.face}},q=>[X+(q[0]-510)*k,Y+(q[1]-1440)*k],k);};
module.exports={small,...E,lit,T,TINT,MOON,N,FW,WI,des,mo,jay,mate,nz,fz,NEAR,FAR,MU,P,four,sh,at};
