// shared: easing, colour, joints, drawing traced parts
const {createCanvas,loadImage}=require('@napi-rs/canvas');const fs=require('fs');
const INK='#1a1512',R=Math.PI/180,sin=Math.sin,cos=Math.cos,cl=(x,a=0,b=1)=>x<a?a:x>b?b:x,mix=(a,b,t)=>a+(b-a)*t,sm=(x,a,b)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x);};
const rot=(p,o,a,to=o)=>{const c=cos(a*R),s=sin(a*R),x=p[0]-o[0],y=p[1]-o[1];return[to[0]+x*c-y*s,to[1]+x*s+y*c];};
// how something with weight moves: slow start, a touch past, settle.  trk(start,[[time, how long, new value, springiness],...])
const st=(t,t0,dur,z=.78)=>{const x=t-t0;if(x<=0)return 0;const w=5.2/dur,wd=w*Math.sqrt(1-z*z);return 1-Math.exp(-z*w*x)*(cos(wd*x)+z*w/wd*sin(wd*x));};
const trk=(v0,K)=>t=>{let v=v0,p=v0;for(const [t0,dur,val,z]of K){if(t<=t0)break;v+=(val-p)*st(t,t0,dur,z);p=val;}return v;};
const blink=(t,B)=>B.reduce((m,q)=>Math.max(m,t<q-.08?0:t<q?(t-q+.08)/.08:t<q+.05?1:Math.max(0,1-(t-q-.05)/.14)),0);
const art=n=>JSON.parse(fs.readFileSync(__dirname+'/art/'+n+'.json'));
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
// colours pulled toward the light of the room: tinter([r,g,b])
const tinter=(m,k=[0,0,0])=>{const T={};return c=>T[c]||(T[c]=c[0]!=='#'?c:'rgb('+hex(c).map((v,i)=>Math.round(cl(v*m[i]+k[i],0,255))).join(',')+')');};
class Fig{constructor(name){this.D=art(name);this.tint=x=>x;}
  set(c,T,s){this.c=c;this.T=T;this.s=s;return this;}
  trace(Q,W){const c=this.c,T=this.T;c.beginPath();for(const q of Q){for(let i=0;i<q.length;i++){const v=T(W(q[i][0],q[i][1]));i?c.lineTo(v[0],v[1]):c.moveTo(v[0],v[1]);}c.closePath();}}
  part(n,W){const d=this.D.parts[n],c=this.c;if(!d)throw Error('no part '+n);c.fillStyle=this.tint(INK);this.trace(d.sil,W);c.fill('evenodd');for(const [k,q]of d.cols){c.fillStyle=this.tint(k);this.trace(q,W);c.fill('evenodd');}}
  poly(Q,W,col){this.c.fillStyle=this.tint(col);this.trace([Q],W);this.c.fill();}
  line(Q,W,w,col=INK){const c=this.c,T=this.T;c.strokeStyle=this.tint(col);c.lineWidth=w*this.s;c.lineCap=c.lineJoin='round';c.beginPath();Q.forEach((q,i)=>{const v=T(W(q[0],q[1]));i?c.lineTo(...v):c.moveTo(...v);});c.stroke();}
  within(Q,W,f){const c=this.c;c.save();this.trace([Q],W);c.clip();f();c.restore();}
  // an eye from its traced white: lid 0 open..1 shut, gaze -1..1, e:{pc:[x,y],pr:[rx,ry],pk:[how far it can look],lw,iris}
  eye(E,W,lid,gaze,e){let x0=1e9,x1=-1e9;for(const q of E){x0=Math.min(x0,q[0]);x1=Math.max(x1,q[0]);}const lo=x=>{let a=1e9,b=-1e9;for(let i=0;i<E.length;i++){const p=E[i],q=E[(i+1)%E.length];if((p[0]-x)*(q[0]-x)<=0&&p[0]!==q[0]){const y=mix(p[1],q[1],(x-p[0])/(q[0]-p[0]));a=Math.min(a,y);b=Math.max(b,y);}}return[a,b];};
    const L=[],B=[],n=18;for(let i=0;i<=n;i++){const x=mix(x0+.4,x1-.4,i/n),[a,b]=lo(x);L.push([x,mix(a,b,lid)]);B.push([x,b-(e.low||0)*(b-a)*.32]);}
    if(lid<.93){const w=L.concat(B.slice().reverse());this.poly(w,W,e.white||'#fdf9f1');this.within(w,W,()=>{const px=e.pc[0]+gaze[0]*e.pk[0],py=e.pc[1]+gaze[1]*e.pk[1],el=(rx,ry,dx=0,dy=0)=>{const o=[];for(let i=0;i<26;i++){const a=i/26*2*Math.PI;o.push([px+dx+rx*cos(a),py+dy+ry*sin(a)]);}return o;};if(e.iris)this.poly(el(e.pr[0]*1.45,e.pr[1]*1.3),W,e.iris);this.poly(el(...e.pr),W,'#17110f');if(e.hi)this.poly(el(e.pr[0]*.3,e.pr[1]*.3,-e.pr[0]*.3,-e.pr[1]*.4),W,'#ffffff');});if(e.low>.05)this.line(B.slice(2,-2),W,(e.lw||6)*.5);}
    if(e.rim&&lid<.97)this.line(B,W,e.rim);const f=e.flick||[-3,1,5,-1];this.line(lid<.9?[[x0+f[0],L[1][1]+f[1]],...L.slice(1,-1),[x1+f[2],L[n-1][1]+f[3]]]:L.map(([x,y])=>[x,y-1]),W,e.lw||6.4);}
}
// a drawn mouth: corners L and Rr, m:{open 0..1, wide -1..1, smile -1..1}; o:{h: tallest, sag, lw}
function mouth(F,W,L,Rr,m,o={}){const op=cl(m.open||0),sm_=m.smile??.4,g=sm(sm_,-.34,.42),k0=1-g,wd=(m.wide||0)*(.35+.65*g),h=(o.h||44)*op*(1-.25*Math.max(0,wd)),cx=(L[0]+Rr[0])/2,Wd=Rr[0]-L[0],dx=wd*9*op-(op>.55?(op-.55)*16*(1-Math.max(0,wd)):0)-Wd*.10*k0*sm(op,.1,.5),l=[L[0]-dx,L[1]],r=[Rr[0]+dx*.7,Rr[1]],n=16,sag=(o.sag||11)*sm_;
  // happy: the corners sit high and the top lip hangs between them. sad or plain talk: the corners drop and the top lip arches over them, so nobody grins on a sad line
  const cd=h*.40*k0,up=(o.sag||11)*.35*k0*sm(op,.08,.3),top=[],bot=[];for(let i=0;i<=n;i++){const u=i/n,k=4*u*(1-u),x=mix(l[0],r[0],u),y=mix(l[1],r[1],u),s=sag*k*(1-op*.55),a=Math.pow(k,.62);top.push([x,y+s+cd*(1-a)-(op*2+up)*k]);bot.push([x,y+s+cd+(h-cd)*a]);}
  if(h<5){F.line(top,W,o.lw||6);if(sm_>.15&&o.tick!==0)F.line([[l[0]-4,l[1]-7],[l[0],l[1]],[l[0]+3,l[1]+5]],W,(o.lw||6)*.8);return;}
  const M=top.concat(bot.slice().reverse());F.poly(M,W,o.inside||'#4a1a1a');F.within(M,W,()=>{const t=top.map(([x,y])=>[x,y-3]),th=Math.min(13,h*.36)*(.62+.38*g);if(op>.18||m.fv)F.poly(t.concat(top.map(([x,y],i)=>[x,y+(m.fv?Math.max(th,h*.78):th)*Math.pow(4*(i/n)*(1-i/n),.3)]).reverse()),W,'#f8f2e6');   /* m.fv: f and v, the top teeth rest on the bottom lip */if(op>.42){const g_=[];for(let i=0;i<22;i++){const a=i/22*2*Math.PI;g_.push([cx+3+(r[0]-l[0])*.27*cos(a),(l[1]+r[1])/2+sag*.4+h*1.0+h*.34*sin(a)]);}F.poly(g_,W,'#cf6a5c');}});F.line(M.concat([M[0]]),W,o.lw||6);}
// mouth sizes over time from a recording: [open 0..1, wide -1..1] sampled 48 times a second
function lips(wav,sr=48000){const N=Math.floor(wav.length/(sr/48)),o=[];let mx=1e-9;for(let i=0;i<N;i++){let e=0,z=0;const a=i*sr/48;for(let k=1;k<sr/48*1.6&&a+k<wav.length;k++){const v=wav[a+k];e+=v*v;if((v>0)!==(wav[a+k-1]>0))z++;}e=Math.sqrt(e/(sr/48));mx=Math.max(mx,e);o.push([e,z]);}return o.map(([e,z])=>[cl(Math.pow(e/mx,.65)*1.15-.06),cl((z-26)/40,-1,1)]);}
module.exports={createCanvas,loadImage,fs,INK,R,cl,mix,sm,rot,st,trk,blink,art,tinter,Fig,mouth,lips,sin,cos};
