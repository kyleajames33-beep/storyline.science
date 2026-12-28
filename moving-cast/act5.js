// acting helpers for scenes 5 and 7
const S=require('./stage');const {cl,mix,sm,sin,cos,trk,blink}=S;
S.SOLE.semm=1960;S.MID.semm=480;
// how hard someone is speaking right now, smoothed, so heads and chests move with the sentence and not with each sound
const em=(V,w,t)=>{let a=0,n=0;for(let i=-6;i<=4;i++){const g=Math.exp(-i*i/14);a+=g*V.lip(w,t+i/30)[0];n+=g;}return a/n;};
const breath=(t,p=0)=>sin(t*1.5+p);
// chewing with the mouth shut
const chew=(t,a)=>{const u=t*1.75*2*Math.PI;return{jaw:a*(4.5-4.5*cos(u)),chew:a*sin(u),bulge:a*(.85+.13*sin(u+1)),tash:a*1.5*sin(u+.6)};};
// a glance: where the eyes go, quickly, with nothing in between
const looks=(K)=>{const x=trk(K[0][1],K.slice(1).map(k=>[k[0],k[3]||.14,k[1],.95])),y=trk(K[0][2],K.slice(1).map(k=>[k[0],k[3]||.14,k[2],.95]));return t=>[x(t),y(t)];};
// feet for someone standing: weight moves from one side to the other now and then
const weight=(K)=>{const x=trk(0,K);return t=>({x:x(t),y:5+Math.abs(x(t))*.32,hip:-x(t)*.09});};
const oval=(c,x,y,a,b,col)=>{c.fillStyle=col;c.beginPath();c.ellipse(x,y,a,b,0,0,7);c.fill();};
// move a hand from where it hangs to somewhere, along one arc. at `swap` the drawn hand changes shape, at the same place and angle
const D2R=Math.PI/180,near_=(a,b)=>{while(a-b>180)a-=360;while(a-b<-180)a+=360;return a;};
const arc=(B,k,u,from,to,v0,v1,swap=.4)=>S.dirs(B,k,u<swap?v0:v1,...from.map((a,i)=>mix(a,near_(to[i],a),u)));
const ikd=(B,p,k,v,w,bend=1)=>{B.pose(p);const s=B.arm[k].S,q=B.cfg.arms[v],r=B.J['S'+k],l1=Math.hypot(q.E[0]-r[0],q.E[1]-r[1]),l2=Math.hypot(q.W[0]-q.E[0],q.W[1]-q.E[1]),dx=w[0]-s[0],dy=w[1]-s[1],d=cl(Math.hypot(dx,dy),Math.abs(l1-l2)+6,(l1+l2)*.995),b=Math.acos(cl((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1))*bend,a=Math.atan2(dy,dx),A=a+b,E=[s[0]+cos(A)*l1,s[1]+sin(A)*l1],W=[s[0]+cos(a)*d,s[1]+sin(a)*d];return[A/D2R,Math.atan2(W[1]-E[1],W[0]-E[0])/D2R];};
// nobody stands like a post: weight wanders from foot to foot, chest, head and arms follow a little later, and whoever is talking uses their whole body
const wan=(t,s)=>.58*sin(t*.93+s*2.1)+.42*sin(t*1.47+s*5.3),SEED={des:1,jayden:2.3,mate:3.1,semm:4.7,student:5.9};
const live=(V,n,p,t,k=1)=>{const s=SEED[n]||1,w={jayden:'jay',student:'stu'}[n]||n,e=em(V,w,t),e1=em(V,w,t-.10),a=wan(t,s)*k,b=wan(t-.32,s)*k,c=wan(t-.62,s)*k;p.x=(p.x||0)+11*a;p.y=(p.y||0)+4+2.5*Math.abs(a);p.hip=(p.hip||0)-1.0*a;p.chest=(p.chest||0)+1.5*b+2.4*e;p.sh=(p.sh||0)+2*sin(t*1.7+s)+5*e1;p.head=(p.head||0)+1.9*wan(t*1.13,s+2)*k-3*e1;p.hair=(p.hair||0)+1.2*(b-c);if(p.coat!==undefined)p.coat+=.45*(a-c)*2;
  for(const q of['armN','armF']){const m=p[q];if(!m||m.w)continue;m.u=(m.u||0)+(q==='armN'?1.8:-1.5)*c-3.5*e1;m.f=(m.f||0)+(q==='armN'?2.6:-2.2)*c-8*e;if(m.h!==undefined)m.h+=2*c-9*e;}return p;};
module.exports={live,arc,ikd,em,breath,chew,looks,weight,oval};
