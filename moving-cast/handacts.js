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
module.exports={wash,hand,reach};
