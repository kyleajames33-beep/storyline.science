// Places that stay pictures (built by lay12.py). A place is a pile of picture layers; same calls as Art3 in set3.js.
//   const A=new ArtP('v12hut');  A.still(c,'room')  A.put(c,'table')  A.turn(c,'herbs',[x,y],deg)  A.warp(c,'leaf',([x,y])=>[x,y])  A.sway(c,'hedge',t,{yb,h,k})  A.leaves(c,'crown',t,{x,y,r,k})
// Everything in units of the picture 1920x1080. A.mul=[r,g,b] changes the light of the whole place (1 = as drawn).
const S=require('./set3'),{createCanvas,cl,sin,cos,gust}=S,fs=require('fs'),{loadImage,Image}=require('@napi-rs/canvas');
const D=__dirname+'/art12/',I=new Map();
function img(f){if(!I.has(f)){const b=fs.readFileSync(f),i=new Image();i.src=b;I.set(f,i);}return I.get(f);}
class ArtP{constructor(n){this.n=n;this.Y=JSON.parse(fs.readFileSync(D+n+'.json'));this.mul=null;this.S=new Map();this.B=new Map();this.tint=x=>x;for(const k of this.names)img(D+n+'/'+k+'.webp');}
  has(k){return !!this.Y.layers[k];}
  get names(){return Object.keys(this.Y.layers);}
  // the layer as a canvas in the light of now
  pic(k){const q=this.Y.layers[k];if(!q)throw Error('no layer '+k+' in '+this.n);const key=k+'|'+(this.mul||''),w=Math.round(q[2]*2),h=Math.round(q[3]*2);let cv=this.B.get(key);if(!cv){if(this.B.size>160)this.B.clear();cv=createCanvas(w,h);const x=cv.getContext('2d');x.drawImage(img(D+this.n+'/'+k+'.webp'),0,0);if(this.mul){x.globalCompositeOperation='multiply';x.fillStyle=`rgb(${this.mul.map(v=>Math.round(255*Math.min(1,v))).join()})`;x.fillRect(0,0,w,h);x.globalCompositeOperation='destination-in';x.drawImage(img(D+this.n+'/'+k+'.webp'),0,0);}this.B.set(key,cv);}return cv;}
  put(c,...K){c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';for(const k of K){const [x,y,w,h]=this.Y.layers[k]||[];c.drawImage(this.pic(k),x,y,w,h);}}
  still(c,...K){const m=c.getTransform(),key=K.join(),k=[m.a,m.b,m.c,m.d,m.e,m.f].map(v=>v.toFixed(3)).join()+'|'+(this.mul||'')+c.canvas.width;let q=this.S.get(key);if(!q||q.k!==k){if(!q||q.cv.width!==c.canvas.width||q.cv.height!==c.canvas.height){const cv=createCanvas(c.canvas.width,c.canvas.height);q={cv,x:cv.getContext('2d')};this.S.set(key,q);}q.k=k;const x=q.x;x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,q.cv.width,q.cv.height);x.setTransform(m);this.put(x,...K);}c.save();c.setTransform(1,0,0,1,0,0);c.drawImage(q.cv,0,0);c.restore();}
  turn(c,k,o,a,sx=1,sy=1){c.save();c.translate(...o);c.rotate(a*Math.PI/180);c.scale(sx,sy);c.translate(-o[0],-o[1]);this.put(c,k);c.restore();}
  // every point through f([x,y]) -> [x,y], drawn in small squares (n across, m down): doors, cloth
  warp(c,k,f,n=8,m=10){const [x0,y0,w,h]=this.Y.layers[k],P=this.pic(k),G=[];for(let j=0;j<=m;j++){G.push([]);for(let i=0;i<=n;i++)G[j].push(f([x0+w*i/n,y0+h*j/m]));}
    const tri=(a,b,d,A,B,E)=>{const det=(b[0]-a[0])*(d[1]-a[1])-(d[0]-a[0])*(b[1]-a[1]);if(Math.abs(det)<1e-6)return;const m11=((B[0]-A[0])*(d[1]-a[1])-(E[0]-A[0])*(b[1]-a[1]))/det,m12=((B[1]-A[1])*(d[1]-a[1])-(E[1]-A[1])*(b[1]-a[1]))/det,m21=((E[0]-A[0])*(b[0]-a[0])-(B[0]-A[0])*(d[0]-a[0]))/det,m22=((E[1]-A[1])*(b[0]-a[0])-(B[1]-A[1])*(d[0]-a[0]))/det;
      const X=(A[0]+B[0]+E[0])/3,Y=(A[1]+B[1]+E[1])/3,g=p=>{const u=p[0]-X,v=p[1]-Y,l=Math.hypot(u,v)||1;return[p[0]+u/l*.9,p[1]+v/l*.9];};c.save();c.beginPath();c.moveTo(...g(A));c.lineTo(...g(B));c.lineTo(...g(E));c.closePath();c.clip();c.transform(m11,m12,m21,m22,A[0]-m11*a[0]-m21*a[1],A[1]-m12*a[0]-m22*a[1]);c.drawImage(P,0,0);c.restore();};
    c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';const W=P.width/n,H=P.height/m;for(let j=0;j<m;j++)for(let i=0;i<n;i++){const a=[i*W,j*H],b=[(i+1)*W,j*H],d=[i*W,(j+1)*H],e=[(i+1)*W,(j+1)*H],A=G[j][i],B=G[j][i+1],E=G[j+1][i],F=G[j+1][i+1];tri(a,b,d,A,B,E);tri(b,e,d,B,F,E);}}
  // small movements (leaves, grass, cloth): d(x,y) -> [dx,dy] in units; pixel by pixel, never a seam. st: how fine it is worked out
  move(c,k,d,st=10){const [x0,y0,w,h]=this.Y.layers[k],q=this.src(k),W=q.W,H=q.H,nx=Math.ceil(w/st)+2,ny=Math.ceil(h/st)+2,GX=new Float32Array(nx*ny),GY=new Float32Array(nx*ny);for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const v=d(x0+i*st,y0+j*st);GX[j*nx+i]=v[0]*q.z;GY[j*nx+i]=v[1]*q.z;}
    const o=q.out,A=q.a32,B=q.o32,sz=st*q.z;for(let y=0;y<H;y++){const gy=y/sz,j=gy|0,fy=gy-j,r=j*nx;for(let x=0;x<W;x++){const gx=x/sz,i=gx|0,fx=gx-i,p=r+i,a=(1-fx)*(1-fy),b=fx*(1-fy),e=(1-fx)*fy,f=fx*fy;const sx=x-(GX[p]*a+GX[p+1]*b+GX[p+nx]*e+GX[p+nx+1]*f),sy=y-(GY[p]*a+GY[p+1]*b+GY[p+nx]*e+GY[p+nx+1]*f),ix=Math.round(sx),iy=Math.round(sy);B[y*W+x]=ix<0||iy<0||ix>=W||iy>=H?0:A[iy*W+ix];}}
    q.x.putImageData(o,0,0);c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.drawImage(q.cv,x0,y0,w,h);}
  // pixels of a layer, twice as fine as the picture, with a rim so that nothing is cut off when it moves
  src(k){const key='~'+k+'|'+(this.mul||'');let q=this.B.get(key);if(!q){const p=this.pic(k),z=2,W=p.width,H=p.height,d=p.getContext('2d').getImageData(0,0,W,H),cv=createCanvas(W,H),x=cv.getContext('2d'),out=x.createImageData(W,H);q={z,W,H,a32:new Uint32Array(d.data.buffer.slice(0)),out,o32:new Uint32Array(out.data.buffer),cv,x};this.B.set(key,q);}return q;}
  leaves(c,k,t,o={}){const g=gust(t+(o.ph||0)),{x:ox=0,y:oy=0,r=480,k:z=1}=o;this.move(c,k,(x,y)=>{const d=Math.hypot(x-ox,y-oy)/r,a=cl(d,0,1.3),b=a*a*(4.2*g+4*sin(t*1.25-1)),u=(x*.021+y*.006)*(480/r),h=2+4*a;return[z*h*(g*.7+sin(t*2.4-u*5)+.3*sin(t*4.7-u*11)),z*(b+h*.35*sin(t*2.9+u*6))];});}
  // what stands on the ground and gives at the top: yb the line that stays put, h how high above it it moves fully, k how many units
  sway(c,k,t,o={}){const {yb=600,h=120,k:z=2.2,w=.018}=o,g=gust(t*.8+(o.ph||0));this.move(c,k,(x,y)=>{const a=Math.pow(cl((yb-y)/h,0,1.2),1.4)*z;return[a*(g*.7+.6*sin(t*1.7-x*w)+.25*sin(t*3.1-x*w*2.3)),a*.18*sin(t*2.2-x*w)];});}
}
module.exports={...S,ArtP,img};
