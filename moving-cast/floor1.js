// things scenes 1, 6 and 6b share: the pair on the floor, the copper door, the flat shadow under someone sitting
const S=require('./stage'),A=require('./act5'),H=require('./hall');const {cl,mix,sm,rot,sin,cos,trk,blink,art}=S;const {em,breath,looks}=A;
const TI=S.tinter([.955,.945,.925]);
const mk=n=>{const f=S.make(n),d=f.draw.bind(f);f.tint=TI;f.draw=(c,p,T,s)=>{p.legs=p.legs||S.stand(f);return d(c,p,T,s);};return f;};
// Anna sits with her back at x, soles at y. she faces left. the nurse kneels in front of her, facing right
const annaT=(at)=>q=>[at.x+(q[0]-1720)*at.s,at.y+(q[1]-1330)*at.s],nurseT=(at,dx=0,dy=0)=>q=>{const X=1455+(q[0]-1415)*1.26+dx,Y=585+(q[1]-467)*1.26+dy;return[at.x+(X-1720)*at.s,at.y+(Y-1330)*at.s];};
const flat=(c,P,col)=>{c.fillStyle=col;c.beginPath();const n=P.length;const m=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];c.moveTo(...m(P[n-1],P[0]));for(let i=0;i<n;i++)c.quadraticCurveTo(...P[i],...m(P[i],P[(i+1)%n]));c.closePath();c.fill();};
const SH='rgba(38,30,30,.34)';
const annaShade=(c,at)=>{const T=annaT(at);flat(c,[[700,1290],[900,1215],[1300,1190],[1760,1240],[1800,1330],[1700,1372],[1200,1384],[840,1370]].map(T),SH);},nurseShade=(c,at,dx=0)=>{const T=annaT(at);flat(c,[[170+dx,1300],[420+dx,1240],[800+dx,1250],[960+dx,1310],[820+dx,1370],[420+dx,1386],[200+dx,1366]].map(T),SH);};
// ------------------------------------------------------------------ the copper door. o.open 0 shut .. 1 as drawn, o.fade 0..1 there, o.in(c): what stands inside (clipped), glow
const P_=art('pod'),paths={};const {Path2D}=require('@napi-rs/canvas');
const path=Q=>{const p=new Path2D();for(const q of Q){q.forEach(([x,y],i)=>i?p.lineTo(x,y):p.moveTo(x,y));p.closePath();}return p;};
const FR=P_.layers.frame.map(([k,Q])=>[k,path(Q)]);
// the opening as one clean rounded shape, and the outline of the whole frame
const RR=(x0,y0,x1,y1,r,n=8)=>{const o=[];for(const [cx,cy,a]of[[x1-r,y0+r,-90],[x1-r,y1-r,0],[x0+r,y1-r,90],[x0+r,y0+r,180]])for(let i=0;i<=n;i++){const u=(a+90*i/n)*Math.PI/180;o.push([cx+r*cos(u),cy+r*sin(u)]);}return o;};
const OPN=RR(885,160,1236,950,112,12),OUT=RR(814,75,1298,1033,170,14);
const poly=(c,P,f,s,w)=>{c.beginPath();P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();if(f){c.fillStyle=f;c.fill();}if(s){c.strokeStyle=s;c.lineWidth=w;c.lineJoin='round';c.stroke();}};
const LFO=RR(466,118,808,1002,150,10);const HG=812,WL=1.34,TH1=138.3;
function leaf(c,open,tint=x=>x){const th=open*TH1*Math.PI/180,kx=Math.cos(th)*WL,pk=.16,b=.59*sm(open*TH1,60,TH1),ym=560;const M=([x,y])=>{const u=(HG-x)/348,k=1+pk*u*(sin(th)-b);return[HG+(HG-x)*kx*(1+.05*u*(sin(th)-b)),ym+(y-ym)*k];};
  const edge=sm(1-Math.abs(cos(th)),.2,.98)*20*(kx>0?1:-1);if(Math.abs(edge)>.6)for(let i=6;i>=0;i--){const E=LFO.map(q=>{const v=M(q);return[v[0]+edge*i/6,v[1]];});poly(c,E,i===6?'#1a1512':tint('#5a3322'),i===6?'#1a1512':null,6);}   // the thickness of the wood, seen edge-on
  for(const [k,Q]of P_.layers.leaf){c.fillStyle=tint(k);c.beginPath();for(const q of Q){q.forEach((p,i)=>{const v=M(p);i?c.lineTo(...v):c.moveTo(...v);});c.closePath();}c.fill('evenodd');}}
// at: {x,y,s} x of the frame's middle, y of its bottom
const POD=[1056,1030],podT=at=>q=>[at.x+(q[0]-POD[0])*at.s,at.y+(q[1]-POD[1])*at.s];
function pod(c,at,o){const a=o.fade??1;if(a<=0)return;c.save();c.translate(at.x-POD[0]*at.s,at.y-POD[1]*at.s);c.scale(at.s,at.s);
  if(a<1)c.globalAlpha=a;
  c.fillStyle='rgba(30,22,20,'+.3+')';c.beginPath();c.ellipse(1066,1030,262,16,0,0,7);c.fill();
  for(const [k,p]of FR){c.fillStyle=k;c.fill(p,'evenodd');}
  poly(c,OPN,'#f3dca4');
  c.save();c.beginPath();OPN.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();c.clip();
  poly(c,[[885,160],[1236,160],[1236,560],[1180,470],[1090,420],[985,440],[910,520],[885,600]],'#fbecc2');poly(c,[[880,900],[1240,878],[1240,960],[880,960]],'#d9b877');poly(c,[[880,896],[1240,874],[1240,880],[880,902]],'#a9803f');
  poly(c,[[880,150],[912,150],[904,560],[912,960],[880,960]],'#c98f52');
  if(o.in){c.scale(1/at.s,1/at.s);c.translate(-(at.x-POD[0]*at.s),-(at.y-POD[1]*at.s));o.in(c);}
  c.restore();poly(c,OPN,null,'#1a1512',7);
  if(o.over){c.save();c.scale(1/at.s,1/at.s);c.translate(-(at.x-POD[0]*at.s),-(at.y-POD[1]*at.s));o.over(c);c.restore();}
  if(o.leaf!==false)leaf(c,o.open??1);
  c.restore();}
// the line of light that draws the door before it is there. u 0..1
function outline(c,at,u,a=1){if(a<=0||u<=0)return;c.save();c.translate(at.x-POD[0]*at.s,at.y-POD[1]*at.s);c.scale(at.s,at.s);const P=OUT.concat([OUT[0]]);let L=0;const D=[0];for(let i=1;i<P.length;i++){L+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);D.push(L);}
  for(const [w,col]of[[30,'rgba(255,226,140,.25)'],[15,'rgba(255,232,160,.55)'],[6,'#fff8dc']]){c.globalAlpha=a;c.strokeStyle=col;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.beginPath();for(const d of[0,1]){for(let i=0;i<P.length;i++){const k=(i+(d?0:0)),q=d?P[P.length-1-i]:P[i],l=d?L-D[P.length-1-i]:D[i];if(l>L*u/2)break;i?c.lineTo(...q):c.moveTo(...q);}}c.stroke();}c.restore();}
// a short walk with planted feet. w:{x0,x1,y0,y1,s0,s1,dir,t0,steps,dt} -> at, legs, how far, whether walking. each foot is flat before the other leaves
function walk(B,n,t,w){const J=B.J,Q=(J.legs||{}),aF=(Q.F||J).ank,D=Q.N?Q.N.ank[0]-Q.F.ank[0]:J.hipN[0]-J.hipF[0],T1=w.t0+w.steps*w.dt,u0=cl((t-w.t0)/(T1-w.t0)),ez=w.ease?u0*u0*(3-2*u0):mix(u0,u0*u0*(3-2*u0),.45),d=w.dir||1;const lerp1=u=>({x:mix(w.x0,w.x1,u),y:mix(w.y0,w.y1??w.y0,u),s:mix(w.s0,w.s1??w.s0,u),dir:d});const at=lerp1(ez);
  const off={F:[aF[0]+(w.f??6),aF[1]],N:[aF[0]+D+(w.n??-6),aF[1]+(Q.N?0:17)]},wp=(k,u)=>{const a=lerp1(u);return[a.x+d*(off[k][0]-S.MID[n])*a.s,a.y+(off[k][1]-S.SOLE[n])*a.s];};const legs={};const fwd=Math.sign((w.x1-w.x0)*d)||1;
  for(const k of['F','N']){let a=0,b=0,q=0;for(let i=0;i<w.steps;i++){if((i%2===0?(w.first||'F'):(w.first==='N'?'F':'N'))!==k)continue;const ti=w.t0+i*w.dt,land=Math.min(1,(i+1)/Math.max(1,w.steps-1));if(t>=ti){a=b;b=land;q=cl((t-ti)/(w.dt*.92));}}
    const e=q*q*(3-2*q),P=wp(k,a),R=wp(k,b),air=q>0&&q<1,L=Math.hypot(R[0]-P[0],R[1]-P[1]),lift=Math.min(1,L/60)*(w.lift??1);const v=S.inv(n,at,mix(P[0],R[0],e),mix(P[1],R[1],e)-(air?sin(Math.PI*q)*22*lift*(at.s/.25):0));legs[k]={x:v[0],y:v[1],a:air?fwd*(q<.42?24*sin(q/.42*Math.PI/2):mix(24,-12,sm(q,.42,.9))*(1-sm(q,.93,1)))*lift:0,air};}
  return{at,legs,u:ez,on:t>w.t0&&t<T1,ph:(t-w.t0)/w.dt};}
// all the colour gone out of somebody. k 0..1, on top of a tint
const PMAP={'#fabf93':'#e6d9c8','#d98f6c':'#b9a79a','#a8603f':'#7d6a62','#f7c4a0':'#e6d9c8','#dc9a78':'#b9a79a','#fbc094':'#e6d9c8','#dc9a74':'#b9a79a'},hx_=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),pale=(k,base=TI)=>c=>{const p=PMAP[c];if(!p||k<=0)return base(c);const a=hx_(c),d=hx_(p);return base('#'+a.map((v,i)=>Math.round(mix(v,d[i],k)).toString(16).padStart(2,'0')).join(''));};
module.exports={pale,walk,S,A,H,TI,mk,annaT,nurseT,annaShade,nurseShade,flat,SH,pod,podT,outline,leaf,POD,OPN,OUT,poly,em,breath,looks};
if(require.main===module){const cv=S.createCanvas(2400,1000),c=cv.getContext('2d');const L=new H.Flat('longwall');[[0,.0,.5,.4],[0,1,1],[.2,1,1],[.5,1,1],[.75,1,1],[1,1,1]].forEach(([op,fa,u,b],i)=>{c.setTransform(1,0,0,1,0,0);c.save();c.beginPath();c.rect(i*400,0,400,1000);c.clip();c.translate(i*400-500,0);L.layer(c);pod(c,{x:700,y:890,s:.72},{open:op,fade:fa});if(!i)outline(c,{x:700,y:890,s:.72},.7);c.restore();});S.fs.writeFileSync('/tmp/main/dA/pod.jpg',cv.toBuffer('image/jpeg',92));}
