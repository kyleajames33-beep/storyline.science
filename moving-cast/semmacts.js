// Semmelweis's drawn arm poses and the way from one to the next. nobody is bent into a pose here: every pose is a whole drawing, and the change happens while the arm is moving.
//   const A=acts([[0,'hang'],[3.2,'palms',.6],[5.5,'fold',.7]]);   ... A(p,t,{b:breath,tr:tremble})   sets p.armN and p.armF. times are when the change starts, the last number how long it takes
const {cl,mix}=require('./core'),AR=JSON.parse(require('fs').readFileSync(__dirname+'/art/semm-arms.json'));
const SN=[301,664],SF=[652,669],G={hangN:[[238,949],[274,1179]],hangF:[[682,948],[719,1186]],openN:[[261,943],[407,970]],openF:[[679,922],[725,948]],washN:[[372,888],[690,955]],washF:[[668,880],[780,940]],...Object.fromEntries(Object.entries(AR).map(([k,q])=>[k,[q.E,q.W]]))};
const POSE={hang:[],palms:['openN','openF'],palmN:['openN'],palmF:[,'openF'],fold:['foldN','foldF'],show:['showN','showF'],point:['showN'],away:['awayN','awayF'],rub:['rubN','rubF'],chalk:['bookN','chalkF'],chalk1:[,'chalkF'],book:['bookN'],pencil:[,'pencilF'],neck:[,'neckF'],ring:[,'pinchF']};
const out=q=>1-(1-q)**2.6;
function one(side,from,to,k){const S=side==='N'?SN:SF,A=from||'hang'+side,B=to||'hang'+side;if(A===B||k>=1)return{v:to,u:0,f:0,h:0};if(k<=0)return{v:from,u:0,f:0,h:0};
  const {a,b}=meet(side,A,B);      // where the two drawings come closest to each other
  const c=.42;if(k<c){const r=(k/c)**1.8;return{v:from,u:a[0]*r,f:a[1]*r,h:a[1]*1.15*r};}
  const q=1-out((k-c)/(1-c));return{v:to,u:b[0]*q,f:b[1]*q,h:b[1]*.75*q};}
const RT=(v,d)=>{const c=Math.cos(d*Math.PI/180),s=Math.sin(d*Math.PI/180);return[v[0]*c-v[1]*s,v[0]*s+v[1]*c];},at=(S,g,u,f)=>{const e=RT([g[0][0]-S[0],g[0][1]-S[1]],u),w=RT([g[1][0]-g[0][0],g[1][1]-g[0][1]],f);return[S[0]+e[0]+w[0],S[1]+e[1]+w[1]];},MEET={};
const CAP={neckF:[12,20],awayN:[30,28],awayF:[24,30]},cap=(v,u,f)=>CAP[v]?[Math.min(u,CAP[v][0]),Math.min(f,CAP[v][1])]:[u,f];      // these are drawn half behind something, or would turn the hand into the chest: they turn less
function meet(side,A,B){const id=side+A+B;if(MEET[id])return MEET[id];const S=side==='N'?SN:SF;let r=null;
  // near poses change close to how they were drawn; far ones (hand up in the air, hand hanging) may use the whole of what a drawn arm can do, for the few frames of the change
  for(const [ua0,fa0,ub0,fb0]of[[9,24,10,54],[24,40,24,54],[36,48,36,60]]){const [ua,fa]=cap(A,ua0,fa0),[ub,fb]=cap(B,ub0,fb0);let m=1e9;const hF=v=>v==='hangF';      // the far arm hanging only swings forward: backwards it would slip out of its sleeve behind the coat
    for(let u=-ua;u<=ua;u+=3)for(let f=-fa;f<=fa;f+=4){if(hF(A)&&(u>0||f>8))continue;const p=at(S,G[A],u,f);for(let u2=-ub;u2<=ub;u2+=3)for(let f2=-fb;f2<=fb;f2+=4){if(hF(B)&&(u2>0||f2>8))continue;const q=at(S,G[B],u2,f2),g=Math.hypot(p[0]-q[0],p[1]-q[1]),d=g+Math.abs(u)*1.2+Math.abs(f)*.5+Math.abs(u2)*1.2+Math.abs(f2)*.45;if(d<m){m=d;r={a:[u,f],b:[u2,f2],gap:g};}}}if(r.gap<(/^wash/.test(A+'|'+B)||/\|wash/.test(A+'|'+B)?60:150))break;}return MEET[id]=r;}
const V={hang:undefined};
const acts=L=>(p,t,o={})=>{let i=L.length-1;while(i>0&&t<L[i][0])i--;const a=POSE[(L[i-1]||L[0])[1]],z=POSE[L[i][1]],k=i?cl((t-L[i][0])/(L[i][2]||.55)):1,b=o.b||0,tr=o.tr||0;
  for(const [n,j]of[['N',0],['F',1]]){const q=one(n,a[j],z[j],k),s=n==='N'?1:-1,m=q.v?1.1:.5,old=p['arm'+n]||{};p['arm'+n]={...(q.v?{v:q.v}:{}),u:(q.v?0:(o.keep?old.u||0:0))+q.u+s*b*.25,f:(q.v?0:(o.keep?old.f||0:0))+q.f+s*b*m+tr,h:(q.v?0:(o.keep?old.h||0:0))+q.h+s*b*m+tr,...(!q.v&&old.behind?{behind:true}:{})};}
  if(/^fold/.test((p.armN||{}).v||'')&&/^fold/.test((p.armF||{}).v||'')){p.armF.u=-p.armN.u*0;p.armF.f=p.armN.f*.0;p.armF.h=0;p.armN.u=p.armN.f=p.armN.h=0;}
  return p;};
const palms=(p,k,b=0,tr=0)=>{const q=n=>one(n,undefined,n==='N'?'openN':'openF',k);if(k<=0)return p;for(const n of['N','F']){const a=q(n),s=n==='N'?1:-1;p['arm'+n]={...(a.v?{v:a.v}:{}),u:a.u,f:a.f+s*b*1.2+tr,h:a.h+s*b*1.2+tr};}return p;};
// put the point of what he holds (pencil, chalk) exactly on a spot, with the drawn arm kept whole: only shoulder and elbow turn. w in his own coordinates. returns the arm
const TIPS={chalkF:[1168,541],pencilF:[1168,541],showN:[832,752]};
const reach=(B,p,k,v,w,tip)=>{B.pose(p);const s=B.arm[k].S,q=B.cfg.arms[v],r=B.J['S'+k],T0=tip||TIPS[v],l1=Math.hypot(q.E[0]-r[0],q.E[1]-r[1]),l2=Math.hypot(T0[0]-q.E[0],T0[1]-q.E[1]),dx=w[0]-s[0],dy=w[1]-s[1],d=cl(Math.hypot(dx,dy),Math.abs(l1-l2)+4,(l1+l2)*.999),side=((T0[0]-r[0])*(q.E[1]-r[1])-(T0[1]-r[1])*(q.E[0]-r[0]))>0?1:-1,b=Math.acos(cl((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1))*side,a=Math.atan2(dy,dx),A=a+b,E=[s[0]+Math.cos(A)*l1,s[1]+Math.sin(A)*l1],W=[s[0]+Math.cos(a)*d,s[1]+Math.sin(a)*d],D=180/Math.PI,wr=x=>{while(x>180)x-=360;while(x<-180)x+=360;return x;};
  const u=wr((A-Math.atan2(q.E[1]-r[1],q.E[0]-r[0]))*D),f=wr((Math.atan2(W[1]-E[1],W[0]-E[0])-Math.atan2(T0[1]-q.E[1],T0[0]-q.E[0]))*D);return{v,u,f,h:f};};
module.exports={reach,TIPS,acts,palms,one,POSE,meet};
