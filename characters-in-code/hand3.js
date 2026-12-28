const R=require('./rig3');const {add,sub,mul,dot,nor,crs,lerp,mix,ball,cl}=R;
// finger bends (deg) for index..little: [knuckle, middle, tip], spread, thumb [out from palm side, across the palm, bend]
const HP={
 rest:{c:[[12,20,12],[17,24,14],[22,28,16],[28,32,18]],sp:2,t:[17,16,8]},
 open:{c:[[2,5,3],[0,4,3],[2,5,3],[5,8,4]],sp:9,t:[50,8,8]},
 flat:{c:[[4,5,3],[4,5,3],[5,6,3],[6,7,4]],sp:1,t:[34,10,8]},
 cup:{c:[[24,24,14],[26,26,14],[28,28,14],[32,30,16]],sp:0,t:[30,34,18]},
 grip:{c:[[62,68,36],[66,70,38],[70,72,38],[74,74,38]],sp:0,t:[34,62,34]},
 pinch:{c:[[42,26,12],[46,28,12],[50,30,14],[56,34,16]],sp:3,t:[24,74,10]},
 tap:{c:[[34,48,24],[40,52,26],[62,66,34],[70,70,36]],sp:3,t:[30,50,26]},
};
const blendHP=(a,b,t)=>({c:a.c.map((f,i)=>f.map((v,j)=>mix(v,b.c[i][j],t))),sp:mix(a.sp,b.sp,t),t:a.t.map((v,i)=>mix(v,b.t[i],t))});
const rotv=(v,ax,a)=>{const c=Math.cos(a),s=Math.sin(a),k=dot(ax,v)*(1-c),x=crs(ax,v);return[v[0]*c+x[0]*s+ax[0]*k,v[1]*c+x[1]*s+ax[1]*k,v[2]*c+x[2]*s+ax[2]*k];};
const DEG=Math.PI/180;
// W wrist, d the way the fingers point, n the way the palm faces, side: 'L' or 'R'
function hand(pen,W,d,n,side,p,z=1){d=nor(d);n=nor(sub(n,mul(d,dot(n,d))));const s=side==='R'?crs(n,d):crs(d,n);    // s: toward the thumb
  const at=(x,y,q=0)=>add(W,add(mul(d,x*z),add(mul(s,y*z),mul(n,q*z))));
  const slab=(x,w0,w1,h,q=0)=>{const o=[];for(let i=0;i<12;i++){const t=i/12*2*Math.PI;const c=Math.cos(t),u=Math.sin(t);o.push(at(x,(c>0?w0:w1)*Math.sign(c)*Math.abs(c)**.8,q+h*u));}return o;};
  const palm=pen.loft([slab(-7,10.5,10.5,9),slab(4,14,13,9),slab(18,19.5,17.5,9.5,.5),slab(32,19.5,19,8.5),slab(41,18,18,7.5)]);
  // a finger that curls: axis turns the finger from d toward n
  const F=[];const base=[[39,13.4],[42,4.6],[41,-4.6],[37,-13]],L=[[17,13,10],[19,14.5,11],[17.5,13,10],[13.5,10,9]],r=[6.9,7.1,6.8,6];
  base.forEach((b,i)=>{let c=at(b[0]-3,b[1]),dir=rotv(d,n,(side==='R'?1:-1)*p.sp*(1.4-i)*DEG*(1)),ax=nor(crs(dir,n));const C=[c];p.c[i].forEach((a,j)=>{dir=rotv(dir,ax,a*DEG);c=add(c,mul(dir,L[i][j]*z));C.push(c);});
    const fine=[];for(let j=0;j<3;j++)fine.push([C[j],(r[i]-.35*j)*z],[lerp(C[j],C[j+1],.5),(r[i]-.35*j-.2)*z]);fine.push([C[3],(r[i]-1.2)*z]);F.push({H:pen.loft(fine.map(q=>ball(...q))),C,z:(C[0][2]+C[1][2]+C[3][2])/3,tip:C[3],nail:dir,r:r[i]*z});});
  let td=nor(add(mul(d,Math.cos(p.t[0]*DEG)),mul(s,Math.sin(p.t[0]*DEG))));const ta=nor(crs(td,n));td=rotv(td,ta,p.t[1]*DEG*.75);let c=at(5,11,2);const T=[[c,8.6*z]];c=add(c,mul(td,15*z));T.push([c,7.9*z]);let t2=rotv(td,ta,p.t[2]*DEG*.6);t2=rotv(t2,n,(side==='R'?1:-1)*p.t[2]*DEG);c=add(c,mul(t2,14*z));T.push([c,7.1*z]);const t3=rotv(t2,ta,p.t[2]*DEG*.4);c=add(c,mul(t3,12*z));T.push([c,5.9*z]);
  const thumb={H:pen.loft(T.map(q=>ball(...q))),C:T.map(q=>q[0]),z:(T[1][0][2]+T[3][0][2])/2,thumb:true};
  return{palm,F,thumb,at,s,d,n,palmUp:n[2]>0};}
const SK='#f7a774',SS='#dd8656';
// ink for the outside, then the fills, then thin lines only where one finger crosses another
function inkHand(pen,h,o={}){pen.ink(h.palm);for(const f of h.F)pen.ink(f.H);if(!o.noThumb)pen.ink(h.thumb.H);}
function fillHand(pen,h,o={}){pen.fill(h.palm,SK,SS,7);const A=h.F.slice().sort((a,b)=>a.z-b.z);
  const pm=()=>{pen.within(h.palm,()=>{for(const f of h.F)pen.fill(pen.loft([ball(add(f.C[0],mul(h.d,-11)),f.r+2.4),ball(add(f.C[0],mul(h.d,-1)),f.r+1.2)]),SK);});for(const f of h.F){const q=pen.loft([ball(f.C[0],f.r*.93),ball(lerp(f.C[0],f.C[1],.28),f.r*.9)]);pen.fill(q,SK);}};
  const palmFirst=h.palmUp;                       // palm toward us: fingers curl over it; back of the hand toward us: the palm covers the fingers' roots
  const th=()=>{if(o.noThumb)return;pen.ink(h.thumb.H,.62);pen.fill(h.thumb.H,SK,SS,5);pen.within(h.palm,()=>pen.fill(pen.loft([ball(add(h.thumb.C[0],mul(h.d,-3)),11),ball(lerp(h.thumb.C[0],h.thumb.C[1],.25),9)]),SK));pen.fill(pen.loft([ball(h.thumb.C[0],7.9),ball(lerp(h.thumb.C[0],h.thumb.C[1],.6),7.2)]),SK);};
  if(h.thumb.z<h.at(20,0)[2])th();
  for(const f of A){pen.ink(f.H,.6);pen.fill(f.H,SK,SS,5);}
  if(palmFirst)pm();else{pen.within(h.palm,()=>pen.fill(h.palm,SK,SS,7));pm();}
  if(h.thumb.z>=h.at(20,0)[2])th();
  if(h.dust>0){const e=h.palmUp?1:-1,c=pen.c;pen.within([...h.palm,...h.F.flatMap(f=>f.H)],()=>{for(const [x,y,r,k]of[[24,3,11,1.1],[40,-7,8,.9],[60,6,7,.9]]){const m=h.at(x,y,e*9),P=[];for(let i=0;i<12;i++){const a=i/12*2*Math.PI,q=r*h.dust*(1+.22*Math.sin(3*a+x));P.push(add(m,add(mul(h.d,q*1.2*Math.cos(a)),mul(h.s,q*k*Math.sin(a)))));}pen.fill([pen.P(P)],'rgba(178,98,52,.42)');}});}}
module.exports={HP,blendHP,hand,inkHand,fillHand,SK,SS,rotv};
