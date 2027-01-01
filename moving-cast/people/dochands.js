// The ship's doctor: only his two hands, both sleeves run off to the left (Episode 4, scene 12: "two hands go from the second arm to the third"). parts: build_dochands.py
// open hand (palm up, asks for the next arm) and the hand with the lancet, each goes where you want: p.open:{x,y,r,w}, p.lance:{x,y,r,w}: x,y moves it (units), r turns the whole arm (degrees), w turns only the hand at the wrist (-10..10). p.open:false or p.lance:false leaves one out
// as drawn (0,0): open hand, middle of the palm x 1040, y 300; tip of the lancet x 1416, y 846. tip(p) gives where the lancet's point is now (units). the sleeves are continued to the left for 1400 units more than drawn, so they always reach the edge
// draw(c,p,T,s) or E.put(c,hands,p,{x,y,m}): g.mid 1040, g.sole 300 = the middle of the open palm. mu 3260 units per metre (the hand is 19 cm)
const {Fig,rot,sm,mix}=require('../core');
const A={S:'sleeveA',H:'handA',wr:[772,332],top:[0,168],bot:[0,471],d:[-.16,.01]},B={S:'sleeveB',H:'handB',wr:[764,812],top:[0,653],bot:[0,958],d:[-.16,.01]};
class DocHands extends Fig{constructor(){super('dochands');this.g={art:'dochands',mid:1040,sole:300};this.mu=3260;}
 fn(q,a){const r=q.r||0,o=[a.wr[0]-1100,a.wr[1]];return(x,y)=>{const v=r?rot([x,y],o,r):[x,y];return[v[0]+(q.x||0),v[1]+(q.y||0)];};}
 one(q,a){const S=this,W=S.fn(q,a),[tx,ty]=a.top,[bx,by]=a.bot,L=1400;S.part(a.H,(x,y)=>{const v=rot([x,y],a.wr,q.w||0);return W(v[0],v[1]);});
  S.part(a.S,W);S.poly([[tx+7,ty+4],[tx,ty+2],[tx-L*.4,ty+L*a.d[0]*.32],[tx-L,ty+L*a.d[0]*.5],[bx-L,by+L*a.d[1]],[bx,by],[bx+7,by-3]],W,'#2b2b4b');S.line([[tx+6,ty+2],[tx-L*.4,ty+L*a.d[0]*.32],[tx-L,ty+L*a.d[0]*.5]],W,11);S.line([[bx+6,by],[bx-L,by+L*a.d[1]]],W,11);}
 draw(c,p,T,s){const S=this;S.set(c,T,s);S.p=p;if(p.open!==false)S.one(p.open||{},A);if(p.lance!==false)S.one(p.lance||{},B);return S;}
 tip(p){const q=p.lance||{},v=rot([1416,846],B.wr,q.w||0);return this.fn(q,B)(v[0],v[1]);}}
const docHands=()=>new DocHands();
module.exports={docHands,DocHands};
