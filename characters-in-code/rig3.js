// Flat drawn characters built from joints and 3D curves. Everything is a shape in code: no pictures.
// World: X right, Y down (0 = floor, up is negative), Z toward the viewer.
// Body space: a = his left, y = down, b = forward. yaw 0 faces us, +90deg faces screen right.
const {createCanvas}=require('@napi-rs/canvas');
const D=Math.PI/180,sin=Math.sin,cos=Math.cos;
const cl=(x,a=0,b=1)=>x<a?a:x>b?b:x,mix=(a,b,t)=>a+(b-a)*t,sm=(x,a=0,b=1)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x);};
const add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],mul=(a,k)=>[a[0]*k,a[1]*k,a[2]*k],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],len=a=>Math.hypot(a[0],a[1],a[2]),nor=a=>mul(a,1/(len(a)||1)),crs=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],lerp=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t),mix(a[2],b[2],t)];
const mm=(A,B)=>{const o=[];for(let i=0;i<3;i++)for(let j=0;j<3;j++)o.push(A[i*3]*B[j]+A[i*3+1]*B[3+j]+A[i*3+2]*B[6+j]);return o;};
const mv=(A,v)=>[A[0]*v[0]+A[1]*v[1]+A[2]*v[2],A[3]*v[0]+A[4]*v[1]+A[5]*v[2],A[6]*v[0]+A[7]*v[1]+A[8]*v[2]];
const RY=t=>[cos(t),0,sin(t),0,1,0,-sin(t),0,cos(t)],RX=p=>[1,0,0,0,cos(p),sin(p),0,-sin(p),cos(p)],RZ=r=>[cos(r),-sin(r),0,sin(r),cos(r),0,0,0,1];
// a frame: turn (yaw), nod (pitch, + is down/forward), tip sideways (roll), about a point
const frame=(p,yaw=0,pitch=0,roll=0)=>{const R=mm(RY(yaw*D),mm(RX(pitch*D),RZ(roll*D)));return{p,R,at:v=>add(p,mv(R,v)),dir:v=>mv(R,v)};};
function hull(P){P=P.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const h=[],c=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]);for(const p of P){while(h.length>1&&c(h[h.length-2],h[h.length-1],p)<=0)h.pop();h.push(p);}const t=h.length+1;for(let i=P.length-2;i>=0;i--){const p=P[i];while(h.length>=t&&c(h[h.length-2],h[h.length-1],p)<=0)h.pop();h.push(p);}h.pop();return h;}
// one level of a body part: an oval w wide each side, reaching f forward and b back
const ring=(y,w,f,b,e=2.3,n=22)=>{const o=[],c=(f+b)/2,d=(f-b)/2,q=2/e;for(let i=0;i<n;i++){const t=i/n*2*Math.PI,s=sin(t),k=cos(t);o.push([w*Math.sign(s)*Math.abs(s)**q,y,c+d*Math.sign(k)*Math.abs(k)**q]);}return o;};
// smooth values between rows of a table [t, v1, v2...]
function table(T){return t=>{const n=T.length;if(t<=T[0][0])return T[0].slice(1);if(t>=T[n-1][0])return T[n-1].slice(1);let i=0;while(T[i+1][0]<t)i++;const a=T[i],b=T[i+1],h=b[0]-a[0],u=(t-a[0])/h,z=T[i-1]||a,q=T[i+2]||b;return a.slice(1).map((v,k)=>{k++;const m0=i?(b[k]-z[k])/(b[0]-z[0]):(b[k]-a[k])/h,m1=T[i+2]?(q[k]-a[k])/(q[0]-a[0]):(b[k]-a[k])/h,u2=u*u,u3=u2*u;return(2*u3-3*u2+1)*a[k]+(u3-2*u2+u)*m0*h+(3*u2-2*u3)*b[k]+(u3-u2)*m1*h;});};}
const disc=(c,d,r,n=12,r2)=>{d=nor(d);const u=nor(Math.abs(d[1])<.9?crs(d,[0,1,0]):crs(d,[1,0,0])),v=crs(d,u),o=[];for(let i=0;i<n;i++){const t=i/n*2*Math.PI;o.push(add(c,add(mul(u,r*cos(t)),mul(v,(r2??r)*sin(t)))));}return o;};
const ball=(c,r)=>{const o=[];for(const y of[-.98,-.8,-.45,0,.45,.8,.98]){const q=Math.sqrt(1-y*y)*r;for(let i=0;i<14;i++){const t=(i+.5*(y>0))/14*2*Math.PI;o.push([c[0]+q*cos(t),c[1]+y*r,c[2]+q*sin(t)]);}}return o;};
// smooth curve through 3D (or any size) points
function curve(P,n=8){const o=[],g=i=>P[cl(i,0,P.length-1)];for(let i=0;i<P.length-1;i++){const a=g(i),b=g(i+1),z=g(i-1),q=g(i+2);for(let j=0;j<n;j++){const u=j/n,u2=u*u,u3=u2*u;o.push(a.map((v,k)=>(2*u3-3*u2+1)*v+(u3-2*u2+u)*(b[k]-z[k])/2+(3*u2-2*u3)*b[k]+(u3-u2)*(q[k]-v)/2));}}o.push(P[P.length-1].slice());return o;}
class Cam{constructor(o){Object.assign(this,{x:0,y:-520,z:0,d:2600,s:1,cx:960,cy:540},o);}k(Z){return this.s*this.d/(this.d-(Z-this.z));}pt(v){const k=this.k(v[2]);return[this.cx+(v[0]-this.x)*k,this.cy+(v[1]-this.y)*k];}}
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),css=(c,a=1)=>typeof c==='string'&&a===1?c:`rgba(${(typeof c==='string'?hex(c):c).map(v=>Math.round(cl(v,0,255))).join(',')},${a})`;
const INK='#1f1612';
class Pen{constructor(ctx,cam,o={}){this.c=ctx;this.cam=cam;this.L=o.L||[-.75,-.66];this.w=o.w||3;}
  P(A){return A.map(v=>this.cam.pt(v));}
  loft(R){const Q=R.map(r=>this.P(r)),o=[];if(Q.length===1)return[hull(Q[0])];for(let i=0;i<Q.length-1;i++)o.push(hull(Q[i].concat(Q[i+1])));return o;}
  tube(C,r){return this.loft(C.map((c,i)=>ball(c,typeof r==='function'?r(i/(C.length-1)):r)));}
  path(H,dx=0,dy=0){const c=this.c;c.beginPath();for(const p of H){if(!p.length)continue;c.moveTo(p[0][0]+dx,p[0][1]+dy);for(let i=1;i<p.length;i++)c.lineTo(p[i][0]+dx,p[i][1]+dy);c.closePath();}}
  ink(H,w=1,col=INK){const c=this.c;c.strokeStyle=c.fillStyle=col;c.lineJoin='round';c.lineWidth=2*this.w*w*this.cam.s;this.path(H);c.stroke();c.fill();}
  fill(H,col,sh,k=9){const c=this.c;c.fillStyle=sh||col;this.path(H);c.fill();if(sh){c.save();this.path(H);c.clip();c.fillStyle=col;this.path(H,this.L[0]*k*this.cam.s,this.L[1]*k*this.cam.s);c.fill();c.restore();}}
  shape(H,col,sh,k,w=1){this.ink(H,w);this.fill(H,col,sh,k);}
  within(H,f){const c=this.c;c.save();this.path(H);c.clip();f();c.restore();}
  // a pen line through 2D or 3D points, thin at the ends
  line(P,w=1,o={}){if(P[0].length===3)P=this.P(P);if(P.length<2)return;const c=this.c,W=this.w*w*this.cam.s,N=P.length;c.fillStyle=o.c||INK;c.beginPath();const A=[],B=[];for(let i=0;i<N;i++){const a=P[Math.max(0,i-1)],b=P[Math.min(N-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/l,ny=(b[0]-a[0])/l,t=i/(N-1),q=W*(o.even?1:Math.max(.25,Math.min(1,Math.min(t/(o.t??.3),(1-t)/(o.t??.3)))));A.push([P[i][0]+nx*q,P[i][1]+ny*q]);B.push([P[i][0]-nx*q,P[i][1]-ny*q]);}const L=A.concat(B.reverse());c.moveTo(...L[0]);for(const p of L)c.lineTo(...p);c.closePath();c.fill();}
}
// two bones from S to W; the joint pops out toward pole
function ik(S,W,l1,l2,pole){let v=sub(W,S),d=len(v);const m=(l1+l2)*.997;if(d>m){v=mul(v,m/d);d=m;W=add(S,v);}const u=nor(v),c=cl((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1),h=sub(pole,mul(u,dot(pole,u))),q=nor(h);return[add(S,add(mul(u,l1*c),mul(q,l1*Math.sqrt(1-c*c)))),W];}
module.exports={createCanvas,D,cl,mix,sm,add,sub,mul,dot,len,nor,crs,lerp,mm,mv,RY,RX,RZ,frame,hull,ring,table,disc,ball,curve,Cam,Pen,ik,hex,css,INK};
