// handacts.js: things two hands do together, for any person who has the new hands (people/semm.js: nWash, fWash ...)
const {ikd}=require('./act5');const D=Math.PI/180;
// washing: palms together, sliding along each other and turning. (x,y) = near wrist in the figure's own coordinates, a = which way the fingers point (degrees, 0 = right, 90 = down), r = rub -1..1 (use a sine), tw = twist -1..1
//   const q=wash(semm,p,{x:700,y:960,a:14,r:Math.sin(t*9),tw:Math.sin(t*2.3)}); p.armN=q.N; p.armF=q.F;
function wash(B,p,{x,y,a=12,r=0,tw=0,amp=15,vN='nWash',vF='fWash',K=1}){
  const c=Math.cos(a*D),s=Math.sin(a*D),n=[x+c*r*amp-s*tw*3,y+s*r*amp+c*tw*3],o=[10.8,-61.3].map(v=>v*K),c2=Math.cos((a-2.5)*D),s2=Math.sin((a-2.5)*D),f=[x+o[0]*c2-o[1]*s2-c*r*amp*.8,y+o[0]*s2+o[1]*c2-s*r*amp*.8+tw*2];
  return{N:{v:vN,w:n,h:a+23.2+tw*5},F:{v:vF,w:f,h:a+54.6-tw*6}};}      // both arms are drawn pointing 23.2 degrees up
// a hand from the library on its own: hand(fig,'fist',wrist,angle,size,[skin,shadow,crease,light],{flip}) in the figure's own coordinates. angle 0 = forearm pointing right, size = figure units per sheet pixel (Semmelweis .72)
let LIB=null;const BASE=['#fabf93','#d98f6c','#a8603f','#fcd9bf'];
function hand(F,name,w,ang,k,cols,o={}){if(!LIB)LIB=JSON.parse(require('fs').readFileSync(__dirname+'/art/handlib.json'));const h=LIB[name],a0=Math.atan2(h.W[1]-h.A[1],h.W[0]-h.A[0]),a=ang*D-a0*(o.flip?-1:1),c=Math.cos(a),s=Math.sin(a),f=o.flip?-1:1;const M=(x,y)=>{const X=(x-h.W[0])*k,Y=(y-h.W[1])*k*f;return[w[0]+X*c-Y*s,w[1]+X*s+Y*c];};const cc=F.c;
  cc.fillStyle=F.tint('#17110f');F.trace(h.part.sil,M);cc.fill('evenodd');if(o.fat){cc.strokeStyle=F.tint('#17110f');cc.lineWidth=o.fat;cc.lineJoin='round';cc.stroke();}for(const [q,Q]of h.part.cols){const i=BASE.indexOf(q);cc.fillStyle=F.tint(i<0?q:cols[i]);F.trace(Q,M);cc.fill('evenodd');}}
// a sleeve and hand drawn from shoulder to wrist, for a reach that no drawn arm fits. P: shoulder, elbow, wrist
function reach(F,P,W0,W1,cloth,shade,hd){const n=18,Q=[];for(let i=0;i<=n;i++){const u=i/n,v=1-u;Q.push([v*v*P[0][0]+2*v*u*P[1][0]+u*u*P[2][0],v*v*P[0][1]+2*v*u*P[1][1]+u*u*P[2][1]]);}const nrm=i=>{const a=Q[Math.max(0,i-1)],b=Q[Math.min(n,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]);return[-(b[1]-a[1])/l,(b[0]-a[0])/l];};
  const side=(g,s0,s1)=>{const A=[],B=[];for(let i=0;i<=n;i++){const u=i/n,w=(W0+(W1-W0)*u)/2+g,N=nrm(i);A.push([Q[i][0]+N[0]*w*s0,Q[i][1]+N[1]*w*s0]);B.unshift([Q[i][0]+N[0]*w*s1,Q[i][1]+N[1]*w*s1]);}return A.concat(B);};const I=(x,y)=>[x,y];
  if(hd)hd(Math.atan2(Q[n][1]-Q[n-2][1],Q[n][0]-Q[n-2][0])/D);F.poly(side(8,-1,1),I,'#17110f');F.poly(side(0,-1,1),I,cloth);F.poly(side(0,.35,1),I,shade);const e=Q[n],N=nrm(n),w=W1/2+7;F.line([[e[0]-N[0]*w,e[1]-N[1]*w],[e[0]+N[0]*w,e[1]+N[1]*w]],I,9);}
// ---- washing properly: four holds from depth/washsheet.png (build_washholds.py), with fingers that bend, and hands that slide against each other
//   const q=hold('over',{x,y,a,n:[along,across,turn],f:[along,across,turn],fn:[finger,...],ff:[...]}); p.armN=q.N; p.armF=q.F;     kinds: palm, over, lace, fist
//   (x,y) = near wrist in the figure's own coordinates, a = which way the near forearm points beyond the way it is drawn. finger = [turn at the knuckle, curl 0..1, bend at the middle joint], first finger to little finger, then the thumb
let HT=null;const tab=()=>HT||(HT=JSON.parse(require('fs').readFileSync(__dirname+'/art/washholds.json')));
function hold(kind,{x,y,a=12,n=[0,0,0],f=[0,0,0],fn,ff,fl}){const H=tab().hold[kind],c=Math.cos(a*D),s=Math.sin(a*D),R=(u,v)=>[u*c-v*s,u*s+v*c],o=R(...H.o),N=R(n[0],n[1]),F=R(f[0],f[1]);
  return{N:{v:H.N,w:[x+N[0],y+N[1]],h:a+H.aN+(n[2]||0),fx:fn},F:{v:H.F,w:[x+o[0]+F[0],y+o[1]+F[1]],h:a+H.aF+(f[2]||0),fx:ff,fl}};}
// one rub in a hold: where each hand slides, how the wrists turn and what the fingers do. ph counts rubs, m = how big (0..1.3). use as hold(kind,{x,y,a,...scrub(kind,ph,m)})
function scrub(kind,ph,m=1){const A=ph*2*Math.PI,s=Math.sin(A)*m,c=Math.cos(A)*m,d=i=>Math.sin(A-.55-i*.38)*m;
  if(kind==='palm')return{n:[17*s,3*c,3.5*c],f:[-14*s,-2*c,-4*c],fn:[0,1,2,3].map(i=>[1+3.5*d(i),.07+.07*d(i),5+8*d(i)]).concat([[-5+8*c,.05,6*s]]),ff:[0,1,2,3].map(i=>[-2.5*d(i),.05-.05*d(i),-6*d(i)]).concat([null])};
  if(kind==='over')return{n:[19*s,7*c,5*s],f:[-9*s,-4*c,-4*c],fn:[0,1,2,3].map(i=>[3+4.5*d(i),.24+.22*d(i),12+15*d(i)]).concat([[-2+6*c,0,0]]),ff:[0,1,2,3].map(i=>[2*d(i+1),.04,3*d(i)]).concat([[-4+7*c,.05,8*s]])};
  if(kind==='lace')return{n:[-5*s,-3*s,2.6*c],f:[-9+8*s,-7+7*s,2.6*c],fn:[0,1,2,3].map(i=>[(1.5-i)*-1.6*c,.03,4*d(i)]).concat([[8*c,0,6*s]]),ff:[[6*s,.05,0],[5*c,0,0]],fl:[0,1,2].map(i=>[2.5*d(i),.04+.08*d(i),7*d(i)])};
  const T=13*s*D,cx=116,cy=-47,ct=Math.cos(T),st_=Math.sin(T);      // the fist turns round the thumb that is in it, not round its own wrist
  return{n:[cx-(cx*ct-cy*st_)+2*c,cy-(cx*st_+cy*ct)+5*c,13*s],f:[-9,-13-2*c,31-4*s],fn:[[25+5*c,0,18+8*s]],ff:[0,1,2,3].map(i=>[5*d(i),.08+.08*d(i),8*d(i)])};}
// under the water the far hand slips down beside the near one, to the same place whatever the hold was, so the hold can change there. d = how deep 0..1
const slip=(kind,d,sw=0)=>{const o=tab().hold[kind].o,k=kind==='lace'?stp(d,.45,.95):d;return[(30-o[0])*k-9*sw,(40-o[1])*k+5*sw,-6*k-4*sw];};
const off=(B,k)=>B.cfg.art==='student'?(k[0]==='n'?[55,40]:[-28,45]):[0,0],stp=(x,a,b)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x);};
// bends the fingers of one drawn hand, in the drawing itself, before the arm moves it
function bender(B,part,fx){const T=tab().fingers[part];if(!T||!fx)return null;const [ox,oy]=off(B,part),G=T.map(([k,t,w],i)=>{const q=fx[i];if(!q)return null;const dx=t[0]-k[0],dy=t[1]-k[1],L=Math.hypot(dx,dy);return{k:[k[0]+ox,k[1]+oy],d:[dx/L,dy/L],L,w,q};});
  return(x,y)=>{let b=null,m=1.75,S=0,V=0;for(const g of G){if(!g)continue;const X=x-g.k[0],Y=y-g.k[1],s=X*g.d[0]+Y*g.d[1],v=-X*g.d[1]+Y*g.d[0],r=Math.abs(v)/g.w;if(s>0&&s<g.L*1.25&&r<m){m=r;b=g;S=s;V=v;}}
    if(!b)return[x,y];const [tu,cu=0,be=0]=b.q,L=b.L,k=stp(S,0,L*.34),h=L*.5,s1=S-cu*L*.34*stp(S,L*.18,L);let u=s1,v=V*(1-.0*cu);if(be&&S>h*.7){const j=be*D*stp(S,h*.7,h*1.5),e=s1-h*(1-cu*.12);const c=Math.cos(j),z=Math.sin(j);u=h*(1-cu*.12)+e*c-v*z;v=e*z+v*c;}
    const A=tu*D*k,c=Math.cos(A),z=Math.sin(A),U=u*c-v*z,W=u*z+v*c;return[b.k[0]+U*b.d[0]-W*b.d[1],b.k[1]+U*b.d[1]+W*b.d[0]];};}
// where the tip of finger i of a drawn hand is, in the figure's own coordinates (call after pose() and flex())
function tip(B,k,i){const q=((B.p||{})['arm'+k]||{}).v,T=tab().fingers[q],o=off(B,q);return T?B.arm[k].fn(T[i][1][0]+o[0],T[i][1][1]+o[1]):null;}
// call after pose(): the arms then draw with bent fingers
// long straight edges get points in between, so a bent finger bends its outline too (in memory only; looks the same unbent)
function dense(B,n){const q=B.D.parts[n];if(!q||q.dense)return;const f=Q=>Q.map(P=>{const o=[];P.forEach((a,i)=>{const b=P[(i+1)%P.length],m=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/7));for(let j=0;j<m;j++)o.push([a[0]+(b[0]-a[0])*j/m,a[1]+(b[1]-a[1])*j/m]);});return o;});q.sil=f(q.sil);q.cols=q.cols.map(([c,Q])=>[c,f(Q)]);q.dense=1;}
function flex(B,p){for(const k of['N','F']){const A=B.arm[k],q=p['arm'+k]||{};A.fn0=A.fn;if(!q.fx)continue;dense(B,q.v);const w=bender(B,q.v,q.fx);if(w){const f=A.fn0;A.fn=(x,y)=>f(...w(x,y));}}}
// laced: the far hand's fingers come up through the gaps, each one tucked under the near finger above it. call after the near arm is drawn
function laced(B,p){const q=p.armF||{};if(q.v!=='fLace'||(p.armN||{}).v!=='nLace'||q.apart)return;const c=B.c,[ox,oy]=off(B,'nLace');['fLaceA','fLaceB','fLaceC'].forEach((k,i)=>{const Q=tab().clip[k].map(([x,y])=>[x+ox,y+oy]),w=(dense(B,k),q.fl)?bender(B,k,[q.fl[i]]):null,f=B.arm.F.fn0||B.arm.F.fn;c.save();B.trace([Q],B.arm.N.fn);c.clip();B.part(k,w?(x,y)=>f(...w(x,y)):f);c.restore();});}
// soap foam on skin or water: flat white bubbles with one thin line round the lot. P: [x,y,r] in world pixels
function foam(c,P,t,lw=1.1,o={}){P=P.filter(q=>q[2]>.6);if(!P.length)return;const b=i=>1+.05*Math.sin(t*3.1+i*2.4);c.fillStyle=o.line||'#7f9aa0';for(const [i,q]of P.entries()){c.beginPath();c.arc(q[0],q[1],q[2]*b(i)+lw,0,7);c.fill();}c.fillStyle=o.fill||'#f1f6f4';for(const [i,q]of P.entries()){c.beginPath();c.arc(q[0],q[1],q[2]*b(i),0,7);c.fill();}
  c.strokeStyle=o.shade||'#b9cfd1';c.lineWidth=lw*.9;c.lineCap='round';for(const [i,q]of P.entries()){if(q[2]<lw*2.2)continue;c.beginPath();c.arc(q[0],q[1],q[2]*b(i)*.66,.25+i%3*.25,1.5+i%3*.25);c.stroke();}}
module.exports={wash,hand,reach,hold,scrub,flex,laced,foam,bender,tip,slip,stp};
