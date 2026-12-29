// Semmelweis washes his hands with his two DRAWN arms (vienna/semm-wash.png: washN over washF, elbows out, both sleeves clear of his chest). nothing is bent into place: he leans over the bowl, and only small turns of shoulder and elbow slide one hand along the other
//   const W=require('./semmwash');  W.wash(semm,p,{r:-1..1 rub, r2: the same a little later, d:0..1 how deep, o:0..1 hands apart, f: shake}) sets p.armN and p.armF. call it when the body (x,y,hip,chest,sh) is final
//   W.mid(semm,p) -> where the middle of his hands is, in his own coordinates, with the body as it is now
const {cl,mix}=require('./core'),{reach}=require('./semmacts');
const WN=[690,955],WF=[780,940],HM=[800,985];
const place=(B,p,k,v,w,dx,dy)=>{p['arm'+k]={v};B.pose(p);const s=B.body(...w);return reach(B,p,k,v,[s[0]+dx,s[1]+dy],w);};
function wash(B,p,{r=0,r2=0,d=0,o=0,f=0}={}){
  // along the hands (they point a little down): one goes out while the other comes back. deep in the water they go down together; to shake them off they part a little
  const N=place(B,p,'N','washN',WN,13*r-8*o,5*r+2.5*r2+20*d-16*o+7*f),h=N.h;N.h=h+2.5*r2+4*f;
  const F=place(B,p,'F','washF',WF,-10*r+14*o,-3*r-1.5*r2+20*d-4*o+6*f);F.h+=-2*r2+3*f;F.over=true;p.armN=N;p.armF=F;return p;}
const mid=(B,p)=>{B.pose(p);return B.arm.N.fn(...HM);};
// from the arms hanging (N, F: how they swing just then) up to washing, k 0..1. o: what wash() is given. going down again: down=true, k still 0 = washing .. 1 = hanging
const {one}=require('./semmacts');
function change(B,p,k,o={},N={},F={},down=false){k=cl(k);const w=down?1-k:k;wash(B,p,o);const W={N:p.armN,F:p.armF},H={N,F};
  for(const n of['N','F']){const v='wash'+n,q=down?one(n,v,undefined,k):one(n,undefined,v,k),z=q.v===v?cl(down?1-k/.42:(k-.42)/.58):cl(down?(k-.42)/.58:1-k/.42),b=q.v===v?W[n]:H[n];
    p['arm'+n]={...(q.v?{v:q.v}:{}),u:q.u+(b.u||0)*z,f:q.f+(b.f||0)*z,h:q.h+(b.h||0)*z,...(n==='F'&&q.v?{over:true}:{})};}return w;}
// put his body so that the middle of his resting hands is on a spot (his own coordinates before the move). x and y of the body only
function over(B,p,w,d=0){const q={...p};wash(B,q,{d});const m=mid(B,q);p.x=(p.x||0)+w[0]-m[0];p.y=(p.y||0)+w[1]-m[1];return p;}
const TIP={N:[[897,982],[904,1012],[890,1024],[862,1028]],F:[[905,905],[836,1055],[802,1052],[772,1047]]},tip=(B,k,i)=>B.arm[k].fn(...TIP[k][i]);
module.exports={wash,mid,change,over,tip,TIP,WN,WF,HM};
