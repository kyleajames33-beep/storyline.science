// Somebody in one whole new drawing (30 Dec, build_30d.py, posewarp.py): body, legs and arms come from that drawing, the head is the person's own rig, so face and voice work as always.
// o: {who, art, turn: how far the head is turned in the drawing, hip:[x,y] the point the body sways about, top: y of the shoulders, order:[...]}
// order: 'name' stays put | {n:'name',m:'body'} goes with the body | {n:'name',m:'arm',a:[shoulder],b:[wrist]} shoulder goes with the body, hand stays (or goes by p.hands[name]=[dx,dy]) | {n,m:'legN'|'legF'|'bootN'|'bootF'...} the rig's own legs | 'HEAD' | {f:(S,p,maps)=>..}
// p: chest, sh (breath), head, face ..., as always. p.only / p.skip: lists of names
const C=require('../core'),{sm,mix,rot,R}=C;
// what of each rig is head
const HEAD={des:/^(hat|hatU|hairB|hairF|face|nose|tash|browN|browF|bald)$/,snow:/^(hairF|ear|face|hair|browN|browF)$/,white:/^(face|hair|ear|browN|browF)$/,cop:/^(burnF|ear|face|hair|browN|browF|hat)$/,eley:/^(hairF|burnF|ear|face|hair|browN|browF)$/,brewer:/^(ear|face|hair|beard|burnF|browN|browF|bald|head)/,liz:/^(ear|face|hair|browN|browF|braidN|braidF|neck)$/,copback:/^(head|hat)$/,lizback:/^(head|hair|face|ear)/,offa:/^(head|hair|face|ear|brow)/,offb:/^(head|hair|face|ear|brow)/};
module.exports=(make,o)=>{const B=make(o.who),Q=require('../art/'+o.art+'.json').parts;B.D={...B.D,parts:{...B.D.parts,...Q}};const part=B.part,J0=B.J,hd=o.head||HEAD[o.who],I=(x,y)=>[x,y];let mode=0;
  B.J={...J0,hip:o.hip,top:o.top};B.posed=o;
  B.part=function(n,W){if(mode&&!hd.test(n))return this;return part.call(this,n,W);};const arms=B.arms;B.arms=function(...a){return mode?this:arms.apply(this,a);};
  const poly=B.poly,line=B.line;
  const g=B.cfg.draw;B.cfg={...B.cfg,draw:null};
  B.draw=function(c,p,T,s){const S=this;S.set(c,T,s);const L=J0.legs;p={...p,armN:p.armN||{},armF:p.armF||{},face:p.face||{},legs:p.legs||(L?{N:{x:L.N.ank[0],y:L.N.ank[1]},F:{x:L.F.ank[0],y:L.F.ank[1]}}:{N:{x:0,y:0},F:{x:0,y:0}}),head:(p.head||0)+(o.turn||0)};S.pose(p);
    const body=o.sway===0?I:(x,y)=>S.body(x,y),M={still:I,body,arm:q=>{const [a,b]=[q.a,q.b],d=[b[0]-a[0],b[1]-a[1]],L2=d[0]*d[0]+d[1]*d[1],h=(p.hands||{})[q.n]||[0,0];return(x,y)=>{const u=((x-a[0])*d[0]+(y-a[1])*d[1])/L2,w=1-sm(u,q.u0??.12,q.u1??.9),e=body(x,y);return[mix(x+h[0],e[0],w),mix(y+h[1],e[1],w)];};}};S.maps=M;
    for(const q of o.order){const n=typeof q==='string'?q:q.n;if(p.only&&!p.only.includes(n))continue;if(p.skip&&p.skip.includes(n))continue;
      if(n==='HEAD'){mode=1;if(o.beforeHead)o.beforeHead(S,p,part);g(S,p);mode=0;continue;}
      if(q.f){q.f(S,p,M);continue;}
      part.call(S,n,typeof q==='string'?I:q.m==='body'?M.body:q.m==='arm'?M.arm(q):I);}
    return S;};
  return B;};
