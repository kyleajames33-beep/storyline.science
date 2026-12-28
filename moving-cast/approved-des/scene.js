const {Des,J,L1,L2,cl,mix,sm,rot,createCanvas,R}=require('./des2d');const {loadImage}=require('/home/claude/w/des-and-mate/node_modules/@napi-rs/canvas');
const W=1920,H=1080,END=9.9,CUT=2.42,SC=.485,X0=1010,GY=1022;const sin=Math.sin,cos=Math.cos;
const st=(t,t0,dur,z=.78)=>{const x=t-t0;if(x<=0)return 0;const w=5.2/dur,wd=w*Math.sqrt(1-z*z);return 1-Math.exp(-z*w*x)*(cos(wd*x)+z*w/wd*sin(wd*x));};
const trk=(v0,K)=>t=>{let v=v0,p=v0;for(const [t0,dur,val,z]of K){v+=(val-p)*st(t,t0,dur,z);p=val;}return v;};
// ---- the walk: planted boots first, everything else follows from them
const ST=.42,DS=212,V=DS/ST,T1=1.75,DE=.5,root=t=>t<T1?V*t:t<T1+DE?V*(T1+(t-T1)-(t-T1)**2/(2*DE)):V*(T1+DE/2),FIN=root(9);
const FALL=[-.76,-.34,.08,.50,.92,1.34,1.76,2.20],LAND=FALL.map((t,i)=>i>=6?FIN:root(t)+DS*.5);         // even: far boot, odd: near boot
const TOE=[792,1948],HEEL=[568,1936];
function boot(k,t){const base=k==='N'?-167:0,dy=k==='N'?18:0;let i=k==='F'?0:1;while(i+2<FALL.length&&t>=FALL[i+2]-.40)i+=2;const at=(x,a,piv,up)=>{const q=rot(J.ank,piv,a);return{x:q[0]+x+base,y:q[1]+dy-(up||0),a};};
  const x1=LAND[i],t1=FALL[i],lift=FALL[i]-.36;
  if(t<t1){const x0=LAND[i-2]??x1-2*DS,u=cl((t-lift)/(t1-lift)),big=cl((x1-x0)/300);if(t<lift){const q=cl((t-lift+.06)/.06);return{...at(x0,20*big*q,TOE),air:0};}const e=u*u*(3-2*u),a=u<.5?mix(20*big,30*big,sin(u*Math.PI)):0;const pitch=u<.42?mix(20,34,sm(u,0,.42))*big:mix(34,-17,sm(u,.42,.92))*big;const p0=rot(J.ank,TOE,20*big),p1=rot(J.ank,HEEL,-17*big);return{x:mix(p0[0]+x0,p1[0]+x1,e)+base,y:mix(p0[1],p1[1],e)-(sin(Math.PI*u)*34*big+6*sin(Math.PI*u))+dy,a:pitch,air:1};}
  const big=cl((x1-(LAND[i-2]??x1-300))/300),d=cl((t-t1)/.10);const nx=FALL[i+2];let a=-17*big*(1-d*d*(3-2*d)),piv=HEEL;if(nx){const h=cl((t-(nx-.36-.20))/.20);if(h>0){a=20*cl((LAND[i+2]-x1)/300)*h*h;piv=TOE;}}return{...at(x1,a,piv),air:0};}
const wk=t=>1-sm(t,1.7,2.3),ph=t=>(t-.08)/(2*ST)*2*Math.PI;            // 0 when the far boot lands
// ---- acting
const hipX=trk(0,[[2.1,.6,0],[2.95,.6,-16],[3.42,.3,12],[3.68,.6,-14],[4.5,.9,14],[5.3,.5,4],[5.9,.6,-10],[8.2,.7,6],[9.0,.6,-8]]);
const hipT=trk(0,[[2.95,.6,-2],[3.42,.3,3],[3.7,.6,-1.5],[4.5,.9,2.2],[5.9,.6,-1.5],[8.2,.7,1.5],[9.0,.6,-.5]]);
const chest=trk(4.5,[[1.85,.45,8],[2.12,.6,-1],[2.55,.6,3],[2.98,.5,-6],[3.38,.28,8],[3.68,.55,-4],[4.45,.8,0],[5.32,.4,-3],[5.88,.5,2.5],[6.7,.7,.5],[8.15,.6,5],[9.0,.5,-2.5]]);
const head=trk(-2,[[1.9,.45,3],[2.2,.5,-1],[2.55,.5,9],[3.02,.4,-7],[3.38,.24,9],[3.66,.45,-6],[4.3,.7,2],[4.95,.5,-1],[5.34,.34,-5],[5.9,.4,5],[6.8,.6,1],[8.12,.45,11],[9.0,.4,-5],[9.45,.25,-2]]);
const sh=trk(0,[[2.9,.5,14],[3.45,.3,0],[4.0,.5,12],[4.5,.8,-6],[5.34,.3,12],[5.9,.4,18],[6.6,.6,0],[8.9,.4,12],[9.5,.4,0]]);
const drop=trk(0,[[1.9,.35,24],[2.15,.55,4],[2.95,.45,0],[3.4,.26,22],[3.68,.5,2],[4.5,.8,14],[5.32,.35,0],[5.9,.5,8],[8.15,.6,16],[9.0,.45,2]]);
const wx=trk(860,[[2.5,.6,846],[3.0,.45,872],[3.24,.30,764,.9],[3.66,.5,868],[4.5,.8,850],[5.34,.4,858],[8.0,.6,836],[9.05,.6,858]]),wy=trk(828,[[2.5,.6,790],[3.0,.4,800],[3.22,.32,676,.9],[3.66,.55,800],[4.5,.8,836],[5.34,.35,818],[8.0,.6,772],[9.05,.6,826]]),wr=trk(0,[[2.5,.6,6],[3.0,.4,8],[3.22,.32,-14,.9],[3.68,.55,4],[4.5,.8,-3],[8.0,.6,12],[9.05,.6,0]]);
const nu=trk(0,[[2.1,.6,4],[2.95,.6,12],[3.4,.3,-6],[3.68,.6,8],[4.5,.9,2],[5.34,.4,8],[5.92,.5,16],[6.7,.8,3],[8.15,.6,-5],[9.0,.5,9]]),nf=trk(0,[[2.1,.6,-4],[2.98,.6,4],[3.42,.3,-16],[3.7,.6,0],[4.55,.9,-6],[5.36,.4,-2],[5.92,.5,-14],[6.75,.8,-5],[8.18,.6,-14],[9.02,.5,-2]]);
const jawT=trk(0,[[3.04,.30,42],[3.44,.12,3,.95]]),BITE=3.46;
const chewP=(()=>{const A=[];let a=0;for(let i=0;i<END*48+20;i++){A.push(a);a+=Math.max(0,trk(0,[[3.72,.3,2.5],[5.30,.2,0],[6.4,.5,1.7],[8.2,.5,.9],[9.0,.4,0]])(i/48))/48;}return t=>{const x=t*48,i=Math.floor(x);return mix(A[i],A[i+1],x-i);};})(),chewA=trk(0,[[3.72,.25,1],[5.30,.2,.12],[6.4,.4,.8],[9.0,.4,.1],[9.42,.2,0]]);
const BL=[.7,2.42,4.95,6.75,7.7,8.1,9.0,9.62];
function face(t){const b=BL.reduce((m,q)=>Math.max(m,t<q-.08?0:t<q?(t-q+.08)/.08:t<q+.05?1:Math.max(0,1-(t-q-.05)/.14)),0);const g=Math.exp(-(((t-9.40)/.09)**2)),a=chewP(t)*2*Math.PI,c=chewA(t);
  const lid=trk(.02,[[2.5,.3,.24],[3.05,.25,.06],[3.4,.15,.6],[3.85,.4,.72],[4.85,.3,.5],[5.32,.16,0],[6.7,.5,.06],[8.1,.25,.26],[9.0,.25,0]])(t);
  return{lid:Math.max(cl(lid),b),gaze:[trk(.1,[[2.46,.2,.5],[3.2,.2,.7],[4.0,.4,.1],[5.30,.12,1.05],[8.08,.14,.55],[8.98,.14,1.05]])(t),trk(0,[[2.46,.2,.75],[3.1,.2,.35],[4.0,.4,.2],[5.30,.12,-.12],[8.08,.14,.85],[8.98,.14,-.12]])(t)],brow:trk(.1,[[2.5,.35,.7],[3.05,.3,1],[3.42,.2,.1],[3.9,.4,.55],[5.31,.2,1.05],[6.0,.4,.7],[8.1,.35,.35],[8.98,.25,1.1]])(t),worry:trk(0,[[5.9,.4,.3],[8.98,.35,1]])(t),smile:trk(.5,[[2.5,.4,1],[3.9,.4,1],[5.3,.3,.3],[5.95,.3,.6],[9.0,.3,-.4]])(t),
    open:jawT(t),jaw:Math.max(0,jawT(t))+c*(4.5-4.5*cos(a))+g*5,chew:c*sin(a),bulge:trk(0,[[3.62,.25,1],[6.4,.6,.8],[9.0,.5,.55],[9.38,.15,0]])(t)*(1+.14*c*sin(a+1)),tash:c*1.6*sin(a+.6)-jawT(t)*.05,tashy:g*-4,gulp:g};}
function pose(t){const r=root(t),w=wk(t),h=ph(t),F=boot('F',t),N=boot('N',t),x=r+hipX(t);
  // how far the hips must sink for the planted legs to reach
  let need=0;for(const [k,b]of[['F',F],['N',N]]){if(b.air)continue;const dx=b.x-((k==='F'?625:458)+x),d=Math.min(Math.abs(dx),400);need=Math.max(need,(J.hipF[1]+(L1+L2))-(b.y-Math.sqrt((L1+L2)**2-d*d)+ (L1+L2)));}
  return{F,N,x,need};}
function P(t){let n=0,ws=0;for(let i=-4;i<=4;i++){const g=Math.exp(-i*i/7);n+=g*pose(t+i/60).need;ws+=g;}const q=pose(t),w=wk(t),h=ph(t),f=face(t);const bob=w*13*(1-cos(2*h-.9))/2;const y=Math.max(q.need,n/ws)+Math.max(0,drop(t))+bob;
  const lag=(fn,d)=>fn(t-d)-fn(t);const hw=u=>head(u)+wk(u)*2.0*sin(2*ph(u)+.4);
  const p={x:q.x,y,hip:hipT(t)+w*1.6*sin(h+.3),chest:chest(t)+w*1.8*sin(2*h-.6),sh:sh(t)+w*4*sin(2*h+1.4),head:hw(t)-chest(t)*.25,hx:0,hy:f.gulp*-4,legs:{F:q.F,N:q.N},
    hat:cl(lag(hw,.07)*.55,-5,5),haty:cl(lag(u=>-Math.max(0,drop(u))*.6-wk(u)*7*cos(2*ph(u)),.06),-6,6),hair:cl(lag(hw,.10)*1.3+w*3*sin(2*h-1.2),-11,11),
    armN:{u:nu(t)+w*(-24*cos(h)+2),f:nf(t)+w*(-24*cos(h-.45)-13),h:nf(t-.05)*.9+w*(-20*cos(h-.95)-10)},face:f,bitten:t>=BITE};
  p.armF={w:[wx(t)+q.x+w*9*cos(h-.5)+(chest(t))*4.2,wy(t)+y*.9+w*9*sin(2*h-1.5)+(chest(t))*.6],h:wr(t)+w*3*sin(2*h-2)};return p;}
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),tc={},tint=c=>tc[c]||(tc[c]='rgb('+hex(c).map((v,i)=>Math.round(v*[1.0,.955,.895][i])).join(',')+')');
let BG=null;const d=new Des();d.tint=tint;const T=q=>[X0+(q[0]-FIN-545)*SC,GY+(q[1]-1958)*SC];
async function init(){BG=await loadImage('/home/claude/w/desflat/bg.png');}
function frameAt(c,t){const p=P(t);const z=t>=CUT?1.92:1,fx=1075,fy=300;           // one cut, to waist up
  c.setTransform(z,0,0,z,z>1?960-fx*z:0,z>1?540-fy*z-0:0);c.imageSmoothingQuality='high';c.drawImage(BG,0,0);
  // one flat shadow, long and to the right, joined to his boots
  c.fillStyle='rgba(128,44,24,.55)';c.beginPath();for(const k of['F','N']){const f=p.legs[k],v=T([f.x+42,1962+(k==='N'?18:0)]),up=cl((1745-f.y+(k==='N'?18:0))/60);c.ellipse(v[0],v[1],78*(1-.25*up),11*(1-.25*up),0,0,7);c.closePath();}c.fill();
  {const a=T([p.x+545,1968]);c.beginPath();c.moveTo(a[0]-60,a[1]-4);c.bezierCurveTo(a[0]+60,a[1]-12,a[0]+300,a[1]-34,a[0]+430,a[1]-46);c.bezierCurveTo(a[0]+520,a[1]-58,a[0]+560,a[1]-40,a[0]+470,a[1]-28);c.bezierCurveTo(a[0]+330,a[1]-8,a[0]+120,a[1]+10,a[0]-40,a[1]+8);c.closePath();c.fillStyle='rgba(128,44,24,.34)';c.fill();}
  d.draw(c,p,T,SC);}
module.exports={frameAt,init,W,H,END,P,FALL,face};
if(require.main===module){const fs=require('fs');(async()=>{await init();const F=process.argv[3].split(',').map(Number),cols=+process.argv[4]||6,cr=(process.argv[5]||'0:0:1920:1080').split(':').map(Number),w=+(process.argv[6]||420),h=Math.round(w*cr[3]/cr[2]);const o=createCanvas(w*cols,h*Math.ceil(F.length/cols)),x=o.getContext('2d'),v=createCanvas(W,H),c=v.getContext('2d');F.forEach((t,i)=>{frameAt(c,t);x.drawImage(v,cr[0],cr[1],cr[2],cr[3],(i%cols)*w,Math.floor(i/cols)*h,w,h);x.fillStyle='#c00';x.font='20px sans-serif';x.fillText(t.toFixed(2),(i%cols)*w+6,Math.floor(i/cols)*h+22);});fs.writeFileSync(process.argv[2],o.toBuffer('image/jpeg',90));})();}
