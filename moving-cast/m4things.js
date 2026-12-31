// Things of Episode 3, scene 4 (and wherever they are needed again): one tap handle, the heap of handles, the dog. Drawn in code, flat colours, one shade, dark outline
const C=require('./core');const {cl,mix,sm,rot,sin,cos}=C,INK='#1a1512',GO='#e8a731',GS='#c98420',GL='#fbd06e';
const rn=(i,k=1)=>{const v=sin(i*127.1+k*311.7)*43758.5453;return v-Math.floor(v);};
const dot=(c,x,y,r,f)=>{c.fillStyle=f;c.beginPath();c.arc(x,y,r,0,7);c.fill();};
// a brass cross handle. x,y its middle, r from the middle to the end of an arm, o: {a turned round its own stem (degrees), n:[x,y,z] which way its stem points away (z: toward us), lw outline, tint, hub:false}
//   the four arms lie in the plane across the stem; whatever is nearer to us is drawn later
function handle(c,x,y,r,o={}){const T=o.tint||(q=>q),n=o.n||[0,-.86,.5],l=Math.hypot(...n),N=n.map(v=>v/l),lw=o.lw||r*.12,b=r*.25,rod=r*.26,h=r*.66;
 let u=Math.abs(N[2])>.9?[1,0,0]:[-N[1],N[0],0];const d=u[0]*N[0]+u[1]*N[1]+u[2]*N[2];u=u.map((v,i)=>v-d*N[i]);const ul=Math.hypot(...u);u=u.map(v=>v/ul);const v=[N[1]*u[2]-N[2]*u[1],N[2]*u[0]-N[0]*u[2],N[0]*u[1]-N[1]*u[0]];
 const arms=[0,1,2,3].map(k=>{const t=((o.a||0)+90*k+20)*Math.PI/180;return[0,1,2].map(i=>(u[i]*cos(t)+v[i]*sin(t))*r);}).sort((p,q)=>p[2]-q[2]);
 c.save();c.translate(x,y);c.lineCap=c.lineJoin='round';const seg=(p,w,f)=>{c.strokeStyle=f;c.lineWidth=w;c.beginPath();c.moveTo(0,0);c.lineTo(p[0],p[1]);c.stroke();};
 const sk=()=>{const e=[-N[0]*h,-N[1]*h],L=Math.hypot(...e)||1,q=[-e[1]/L,e[0]/L],w0=r*.21,w1=r*.29,P=[[q[0]*w0,q[1]*w0],[e[0]+q[0]*w1,e[1]+q[1]*w1],[e[0]-q[0]*w1,e[1]-q[1]*w1],[-q[0]*w0,-q[1]*w0]];c.beginPath();P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();c.lineWidth=lw*2;c.strokeStyle=INK;c.stroke();
   const a=Math.atan2(q[1],q[0]),z=Math.abs(N[2]);c.beginPath();c.ellipse(e[0],e[1],w1,w1*Math.max(.18,z),a,0,7);c.stroke();c.fillStyle=T(GS);c.fill();c.beginPath();P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();c.fill();if(N[2]<0){c.beginPath();c.ellipse(e[0],e[1],w1*.62,w1*.62*z,a,0,7);c.fillStyle='#50351c';c.fill();}};
 const back=arms.filter(p=>p[2]<0),front=arms.filter(p=>p[2]>=0),arm=p=>{const k=1+.10*p[2]/r;seg(p,rod+lw*2,INK);dot(c,p[0],p[1],b*k+lw,INK);seg(p,rod,T(p[2]<0?GS:GO));dot(c,p[0],p[1],b*k,T(GO));dot(c,p[0]-b*.22,p[1]-b*.32,b*.36,T(GL));};
 const hub=()=>{const a=Math.atan2(N[1],N[0])+Math.PI/2,z=Math.max(.42,Math.abs(N[2]));c.beginPath();c.ellipse(0,0,r*.34+lw,(r*.34)*z+lw,a,0,7);c.fillStyle=INK;c.fill();c.beginPath();c.ellipse(0,0,r*.34,r*.34*z,a,0,7);c.fillStyle=T(GO);c.fill();c.beginPath();c.ellipse(-r*.05,-r*.05,r*.15,r*.13*z,a,0,7);c.fillStyle=T(GL);c.fill();};
 if(N[2]>=0){if(o.hub!==false&&o.skirt!==false)sk();back.forEach(arm);front.forEach(arm);hub();}else{back.forEach(arm);hub();front.forEach(arm);if(o.skirt!==false)sk();}
 c.restore();}
// the heap: x,y the middle of its foot, w how wide, r how big one handle is. the dark ones behind only fill; the ones in front lie so that one can see what they are
const LIST=[];{const add=(L,b)=>L.forEach(([x,y,nx,ny,nz,a],i)=>{const k=LIST.length;LIST.push({b,x,y,a:a??rn(k,7)*90,n:[nx??(rn(k,11)-.5)*1.2,ny??-.4-.5*rn(k,13),nz??.5+.5*rn(k,19)]});});
 add([[-.02,.98],[-.20,.70],[.20,.72],[-.35,.34],[.36,.36],[.0,.52]],1);
 add([[.05,.80,.30,-.45,.85,12],[-.17,.46,-.45,-.45,.8,40],[.22,.44,.5,-.45,.75,8],[-.36,.04,-.35,-.5,.8,24],[.03,.14,.1,-.25,.95,52],[.38,.02,.45,-.4,.8,33],[-.15,-.10,.2,-.85,.55,15],[.20,-.10,-.35,-.8,.6,60]],0);}
function heap(c,x,y,w,r,o={}){const H=w*.44,T0=o.tint||(v=>v),TB=v=>T0({'#e8a731':'#d3942a','#fbd06e':'#e6ac48','#c98420':'#ab6f16'}[v]||v);if(o.shade!==false){c.fillStyle=o.shadeCol||'rgba(110,52,24,.30)';c.beginPath();c.ellipse(x+w*.05,y+r*.35,w*.60,r*.62,0,0,7);c.fill();}
 c.fillStyle='#50351c';c.beginPath();c.moveTo(x-w*.44,y+r*.1);c.quadraticCurveTo(x-w*.32,y-H*.55,x,y-H*.98);c.quadraticCurveTo(x+w*.32,y-H*.55,x+w*.44,y+r*.1);c.closePath();c.fill();
 const lw=o.lw||r*.1;for(const q of LIST)handle(c,x+q.x*w,y-q.y*H,r,{a:q.a,n:q.n,lw,tint:()=>INK});for(const q of LIST)handle(c,x+q.x*w,y-q.y*H,r,{a:q.a,n:q.n,lw:lw*.62,tint:q.b?TB:T0});}
// ---------------------------------------------------------------- the dog: a red kelpie, sitting, its body to the left. its head can turn: yaw 0 looks left (at the tap), 1 looks at us. built from round things in space, so nothing jumps
// dog(c,{x,y,h},{yaw,pitch,roll,ear,wag,breath,lid,tongue,gaze:[x,y]},tint)   x,y between its front paws, h height sitting
function dog(c,at,p,T=q=>q){const s=at.h/100,R0='#a4532a',R1='#7d3a1c',TA='#dd9a5a',TL='#f0bd80',lw=at.lw||2.2;c.save();c.translate(at.x,at.y);c.scale(s,s);c.lineJoin=c.lineCap='round';const L=lw/s,br=p.breath||0;
 const P=(d,f,w=L,k=INK)=>{c.beginPath();d();if(f){c.fillStyle=T(f);c.fill();}if(w){c.strokeStyle=k;c.lineWidth=w;c.stroke();}};
 c.fillStyle='rgba(110,52,24,.28)';c.beginPath();c.ellipse(22,1,44,5,0,0,7);c.fill();
 // the head, in space: X to its nose, Y to its left ear.., Z up
 const yw=mix(-168,-90,p.yaw||0)*Math.PI/180,pt=(p.pitch||0)*Math.PI/180,ro=(p.roll||0)*Math.PI/180,k=15.5,O=[4+3*(p.yaw||0)+(p.hx||0),-80-br*1.2+(p.hy||0)];
 const pr=([X,Y,Z])=>{const x=X*cos(pt)+Z*sin(pt),z=-X*sin(pt)+Z*cos(pt),sx=x*cos(yw)-Y*sin(yw),d=-(x*sin(yw)+Y*cos(yw));const q=[sx,-z];return[O[0]+k*(q[0]*cos(ro)-q[1]*sin(ro)),O[1]+k*(q[0]*sin(ro)+q[1]*cos(ro)),d];};
 const ball=(a,r,f,g=0)=>{const q=pr(a);c.fillStyle=f===INK?INK:T(f);c.beginPath();c.arc(q[0],q[1],r*k+g,0,7);c.fill();};
 const tube=(A,f,g=0)=>{for(let i=0;i<=16;i++){const u=i/16;ball([mix(A[0][0],A[1][0],u),0,mix(A[0][1],A[1][1],u)],mix(A[0][2],A[1][2],u),f,g);}};
 const neck=(f,g)=>{c.fillStyle=f===INK?INK:T(f);c.beginPath();const q=pr([-.35,0,-.35]);for(let i=0;i<=10;i++){const u=i/10,x=mix(q[0],6,u),y=mix(q[1],-58-br,u),r=mix(11.5,14,u);c.moveTo(x+r+g,y);c.arc(x,y,r+g,0,7);}c.fill();};
 // tail on the ground behind
 const w=(p.wag||0);P(()=>{c.moveTo(48,-13);c.bezierCurveTo(62,-6+w*2,74,-6-w*6,84,-14-w*13);c.bezierCurveTo(88,-17-w*13,90,-11-w*12,87,-8-w*10);c.bezierCurveTo(78,2-w*3,62,3,46,-2);c.closePath();},R0);
 // far front leg
 P(()=>{c.moveTo(6,-40);c.lineTo(8,-8);c.quadraticCurveTo(3,-6,2,-2);c.quadraticCurveTo(2,0,5,0);c.lineTo(16,0);c.lineTo(19,-38);c.closePath();},R1);
 neck(INK,L);
 // body: from the neck over the back to the haunch
 P(()=>{c.moveTo(-6,-62-br);c.bezierCurveTo(-13,-52-br,-12,-40-br*.6,-5,-33);c.bezierCurveTo(2,-26,12,-20,22,-12);c.lineTo(26,0);c.lineTo(50,0);c.bezierCurveTo(60,-6,60,-24,52,-36);c.bezierCurveTo(44,-50,30,-64-br,18,-71-br);c.closePath();},R0);
 // chest, lighter
 P(()=>{c.moveTo(-6,-60-br);c.bezierCurveTo(-12,-51-br,-11,-41-br*.6,-4.5,-34);c.bezierCurveTo(0,-38,2,-48,1,-58-br);c.closePath();},TA,0);
 // haunch and hind foot
 P(()=>{c.moveTo(30,-30);c.bezierCurveTo(20,-24,18,-10,24,-3);c.lineTo(14,-3);c.quadraticCurveTo(8,-3,9,0);c.lineTo(46,0);c.bezierCurveTo(60,-4,58,-26,46,-32);c.bezierCurveTo(40,-35,34,-33,30,-30);c.closePath();},R0,0);
 P(()=>{c.moveTo(31,-29);c.bezierCurveTo(20,-24,18,-10,24,-5);c.quadraticCurveTo(18,-5,13,-5);c.quadraticCurveTo(7,-4,9,0);c.lineTo(46,0);},null);P(()=>{c.moveTo(22,-5);c.quadraticCurveTo(12,-5.5,10,-1);c.lineTo(26,-1);c.closePath();},TA,0);
 // near front leg
 P(()=>{c.moveTo(-6,-40);c.bezierCurveTo(-6,-26,-3,-16,-4,-8);c.quadraticCurveTo(-10,-6,-10,-2);c.quadraticCurveTo(-10,0,-7,0);c.lineTo(5,0);c.quadraticCurveTo(8,-18,10,-34);c.closePath();},R0,0);
 P(()=>{c.moveTo(-6,-38);c.bezierCurveTo(-5,-26,-3,-16,-4,-8);c.quadraticCurveTo(-10,-6,-10,-2);c.quadraticCurveTo(-10,0,-7,0);c.lineTo(5,0);c.quadraticCurveTo(8,-18,10,-32);},null);P(()=>{c.moveTo(-4.4,-9);c.quadraticCurveTo(-9,-6,-9,-1);c.lineTo(4.6,-1);c.lineTo(6,-10);c.closePath();},TA,0);
 const er=(sd,inn)=>{const fl=p.ear||0,e=sd>0?(p.earL||0):(p.earR||0),b0=[.12,sd*.22,.80],b1=[-.30,sd*.92,.22],tp=[-.30-.25*fl,sd*(1.02+.25*fl+.25*e),1.78-.5*fl-.3*e],m0=[.02,sd*.62,1.35],m1=[-.62,sd*1.12,1.0],q=[b0,m0,tp,m1,b1].map(pr);return q;};
 const ear=(sd)=>{const q=er(sd),d=()=>{c.moveTo(q[0][0],q[0][1]);c.quadraticCurveTo(q[1][0],q[1][1],q[2][0],q[2][1]);c.quadraticCurveTo(q[3][0],q[3][1],q[4][0],q[4][1]);c.closePath();};const face=pr([1,sd*.5,0])[2]>pr([-1,sd*.5,0])[2]*.0;const op=()=>{c.moveTo(q[0][0],q[0][1]);c.quadraticCurveTo(q[1][0],q[1][1],q[2][0],q[2][1]);c.quadraticCurveTo(q[3][0],q[3][1],q[4][0],q[4][1]);};P(op,null,L*2);P(d,R0,L*.6,T(R0));const g=[(q[0][0]+q[4][0])/2,(q[0][1]+q[4][1])/2],z=v=>[mix(g[0],v[0],.66),mix(g[1],v[1],.70)];const i=q.map(z);if(face)P(()=>{c.moveTo(i[0][0],i[0][1]);c.quadraticCurveTo(i[1][0],i[1][1],i[2][0],i[2][1]);c.quadraticCurveTo(i[3][0],i[3][1],i[4][0],i[4][1]);c.closePath();},R1,0);};
 const far=pr([0,1,0])[2]<pr([0,-1,0])[2]?1:-1;ear(far);
 const MZ=[[.55,-.30,.60],[1.52,-.42,.40]];neck(R0,0);ball([0,0,0],1,INK,L);tube(MZ,INK,L);{c.save();c.beginPath();const q=pr([0,0,0]);c.rect(q[0]-22,q[1]-4,60,44);c.clip();neck(R0,0);c.restore();}ball([0,0,0],1,R0);tube([[.30,-.24,.74],[.62,-.3,.62]],R0);tube([[.86,-.36,.52],[1.52,-.42,.40]],TA);
 ear(-far);
 // mouth, nose
 const mth=[[1.72,-.24],[1.62,0],[1.72,.24]];void mth;const y0=Math.sin((1-(p.yaw||0))*Math.PI/2);const m=[[1.05,-far*.44*1,-.62],[1.45,-far*.34,-.70],[1.80,0,-.60]].map(pr),n=[[1.05,far*.44,-.62],[1.45,far*.34,-.70],[1.80,0,-.60]].map(pr);
 if(p.tongue){const t0=pr([1.62,0,-.70]),u=p.tongue;P(()=>{c.moveTo(t0[0]-3.4,t0[1]);c.lineTo(t0[0]-3,t0[1]+8*u);c.quadraticCurveTo(t0[0],t0[1]+12*u,t0[0]+3,t0[1]+8*u);c.lineTo(t0[0]+3.4,t0[1]);c.closePath();},'#d9696b',L*.8);}
 for(const [q,on]of[[m,1],[n,(p.yaw||0)>.35]])if(on)P(()=>{c.moveTo(q[0][0],q[0][1]);c.quadraticCurveTo(q[1][0],q[1][1],q[2][0],q[2][1]);},null,L*.9);
 const ns=pr([1.86,0,-.16]);P(()=>{c.ellipse(ns[0],ns[1],k*mix(.17,.25,p.yaw||0),k*.17,0,0,7);},'#1f1714',0);dot(c,ns[0]-1,ns[1]-1.1,.9,'#8d7a70');
 // eyes: one of them comes round as it turns
 const g=p.gaze||[0,0],lid=cl(p.lid||0);for(const sd of[far,-far]){const e=pr([.80,sd*.46,.20]),fw=pr([.80*1.2,sd*.56,.22])[2]-pr([0,0,0])[2],z=sm(fw,.12,.45);if(z<=.02)continue;const rx=k*.155*mix(.6,1,z),ry=k*.175;
  c.save();c.beginPath();c.ellipse(e[0],e[1],rx+L*.42,ry+L*.42,0,0,7);c.fillStyle=INK;c.fill();c.beginPath();c.ellipse(e[0],e[1],rx,ry,0,0,7);c.fillStyle=lid>.8?T(R1):'#f2dcae';c.fill();c.clip();if(lid<=.8){dot(c,e[0]+g[0]*rx*.42,e[1]+g[1]*ry*.4,k*.150,'#2a1710');dot(c,e[0]+g[0]*rx*.42-1,e[1]+g[1]*ry*.4-1.2,.95,'#fff');if(lid>.02){c.fillStyle=T(R1);c.fillRect(e[0]-rx-2,e[1]-ry-2,2*rx+4,(2*ry+2)*lid);}}c.restore();
  const b=pr([.74,sd*.44,.56]);c.fillStyle=T(TL);c.beginPath();c.ellipse(b[0],b[1]-(p.brow||0)*2,k*.13*mix(.6,1,z),k*.09,0,0,7);c.fill();}
 c.restore();}
module.exports={handle,heap,dog};
if(require.main===module){const cv=C.createCanvas(1900,1500),c=cv.getContext('2d');c.fillStyle='#f0cfa0';c.fillRect(0,0,1900,1500);heap(c,420,400,520,108,{lw:7});heap(c,1000,380,230,48,{lw:4});[[0,-.86,.5],[0,-1,.1],[0,-.2,1],[.6,-.6,.6],[-.7,-.5,-.5],[0,-.5,-.8]].forEach((n,i)=>handle(c,1250+(i%3)*200,150+Math.floor(i/3)*200,66,{n,a:i*17,lw:6}));
 [0,.2,.4,.6,.8,1].forEach((y,i)=>dog(c,{x:120+i*310,y:900,h:300,lw:5},{yaw:y,gaze:[mix(-.8,0,y),.2]}));[[0,0,-14,0],[0,-14,0,0],[0,14,8,.5],[1,0,16,0],[1,0,0,0,1],[.5,0,0,.3]].forEach(([yaw,pitch,roll,wag,tongue],i)=>dog(c,{x:120+i*310,y:1400,h:300,lw:5},{yaw,pitch,roll,wag,tongue,lid:i===3?1:0}));C.fs.writeFileSync('/tmp/m48/things.jpg',cv.toBuffer('image/jpeg',90));}
