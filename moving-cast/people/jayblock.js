// Jayden in a doorway, legs apart, arms folded, angry (Episode 4, scene 9). body, legs and head: jayguard.js. the folded arms and both sleeves are traced by hand from the approved rough picture storyboard/hut-block.jpg (the same jersey in the same view)
// one pose. looks to the RIGHT. soles y 1230, middle x 640, mu 823. everything else as in jayguard.js (p.x, p.y, p.foot, head, chest, breath, face; worry 1 = level brows). p.fold: {y, turn} the folded arms hitch up (y -14..6) or tip (turn -3..3); the shoulders stay
const {JayGuard}=require('./jayguard'),{sp,sm,rot}=require('../twinplus');
const INK='#1a1512',SK='#d08352',SKS='#ac603e',SH='#7c838f',SHS='#585c6c',NV='#41475e',CR='#f7e9cc',LW=8.4;
// points were read off the picture at 6 times its size; here they go onto the page of jayguard
const at=([a,b])=>{const X=580+(370+a/6-431)*2.5,Y=400+(205+b/6-248)*2.4;return[X,Y-15*(1-sm(Y,345,430))];};
const P=(...L)=>L.map(at),C=(...L)=>sp(L.map(at));
// a closed outline made of smooth runs with corners between them
const runs=(...R)=>R.flatMap(r=>r.length>2?sp(r.map(at)):r.map(at));
const B={a:[[85,240],[120,203],[180,194],[240,207],[290,248],[327,318]],b:[[66,366],[86,322],[130,286],[190,266],[250,273],[300,300],[334,332]],c:[[90,446],[110,402],[150,366],[215,338],[280,336],[346,356]]};
const N={out:[[277,140],[232,148],[180,160],[128,188],[88,232],[66,296],[64,368],[82,450],[100,530],[118,590],[140,612],[196,622]],cuff:[[196,622],[210,560],[250,470]],seam:[[250,470],[330,430],[348,350],[330,290],[304,222],[277,140]]};
const F={out:[[603,158],[668,166],[738,204],[792,282],[832,362],[882,432],[912,492],[906,528]],cuff:[[906,528],[888,494],[856,472],[800,468],[746,494]],seam:[[746,494],[708,470],[700,400],[690,330],[672,250],[603,158]],a:[[738,204],[712,232],[696,262],[689,306]],b:[[792,284],[764,290],[730,312],[700,352]],c:[[830,354],[782,357],[742,380],[706,416]]};
const ARMF=[[744,494],[800,470],[862,478],[896,560],[916,640],[906,700],[862,736],[780,746],[680,726],[600,706],[540,690]],ARMFi=[[540,690],[620,610],[700,540],[744,494]];
const ARMN=[[250,462],[206,500],[178,542],[204,602],[250,672],[310,730],[370,746],[440,732],[520,702],[600,646],[700,562],[745,546],[772,545],[756,508],[720,474],[660,460],[580,474],[470,500],[400,520],[356,548]];
const HAND=[[[472,501],[440,434],[404,386],[360,369],[306,372],[264,386],[249,404],[256,420],[272,428]],[[272,428],[254,438],[248,458],[260,476],[282,482]],[[282,482],[278,502],[296,520],[326,524],[362,510],[384,514],[400,521]]];
class JayBlock extends JayGuard{constructor(){super();const g=this.g;g.poses={wide:{back:[],front:[],headLate:true}};g.front=(S,p,bd)=>{const q=p.fold||{},c=at([450,560]),W=(x,y)=>{const w=sm(y,372,470),r=rot([x,y],c,(q.turn||0)*w);return bd(r[0],r[1]+(q.y||0)*w);},I=(L,w=LW)=>S.line(L,W,w,INK),shut=L=>L.concat([L[0]]);
  // the shadow of the arms on the jersey
  S.poly(runs([[200,630],[216,700],[258,742],[318,784],[392,798],[470,768],[556,722],[640,748],[690,772],[722,778]],[[722,736],[560,640],[210,600]]),W,SHS);
  // the far sleeve, the far arm under the near one
  const fs=runs(F.out,F.cuff,F.seam),band=(k,l,col)=>S.poly(runs(k,l.slice().reverse()),W,col);S.poly(fs,W,SH);S.within(fs,W,()=>{S.poly(runs([[600,150],[690,150],[738,204]],F.a,[[684,306],[668,180]]),W,NV);S.poly(runs([[738,204],[810,270]],F.b,F.a.slice().reverse()),W,CR);S.poly(runs([[792,284],[850,340]],F.c,F.b.slice().reverse()),W,NV);});S.poly(P([603,158],[668,166],[665,186],[672,250],[640,240]),W,SH);
  for(const l of[F.a,F.b,F.c])I(C(...l),5);I(C([722,452],[750,436],[786,428]),3.4);I(shut(fs));
  const af=runs(ARMF,ARMFi);S.poly(af,W,SK);S.within(af,W,()=>{S.poly(C([744,494],[800,470],[866,478],[872,500],[820,488],[776,498],[752,520]),W,SKS);S.poly(C([540,692],[610,700],[650,670],[700,590],[690,555],[600,640]),W,SKS);});I(C(...ARMF));
  // the near sleeve
  const ns=runs(N.out,N.cuff,N.seam);S.poly(ns,W,SH);S.within(ns,W,()=>{S.poly(runs([[170,140],[260,130],[330,318]],B.a.slice().reverse(),[[60,240]]),W,NV);S.poly(P([262,120],[300,120],[345,330],[327,318],[300,232]),W,SH);S.poly(runs(B.a,B.b.slice().reverse()),W,CR);S.poly(runs(B.b,B.c.slice().reverse(),[[50,446],[50,366]]),W,NV);S.poly(C([140,612],[152,566],[190,520],[206,560],[196,622]),W,SHS);});
  for(const l of[B.a,B.b,B.c])I(C(...l),5);I(C([133,508],[160,462],[196,430],[246,412]),3.4);I(C([184,162],[240,170],[284,206],[318,290]),4.4);I(shut(ns));I(C([140,600],[166,548],[206,500],[250,464]),7);
  // the near forearm over it all, its hand goes in behind the other arm
  const an=C(...ARMN,ARMN[0]);S.poly(an,W,SK);S.within(an,W,()=>S.poly(C([250,462],[206,500],[176,542],[206,596],[224,560],[250,520],[268,490]),W,SKS));I(C(...ARMN.slice(1,14)));I(C([756,508],[720,474],[660,460],[580,474],[470,500],[400,520],[356,548]));I(C([772,545],[756,508],[738,486]));I(C([700,562],[745,546],[790,545],[838,556]),6.4);
  // the other hand on his arm
  const h=runs(...HAND);S.poly(P([310,505],[362,498],[402,512],[384,530],[356,552],[322,548]),W,SK);S.poly(h,W,SK);I(C([470,500],[400,520],[356,548]));I(C(...HAND[0]));I(C(...HAND[1]));I(C(...HAND[2]));I(C([272,428],[296,412],[332,406],[370,414]),5);I(C([282,482],[304,458],[340,449],[368,456],[390,474]),5);I(C([300,492],[310,486],[320,484]),3.6);};}
 // the cut ends of the shoulder seams in the other drawing go under the sleeves
 part(n,W){super.part(n,n==='torso'?(x,y)=>W(x,y<356&&(x<541||x>689)?356:y):W);}}
const jayBlock=()=>new JayBlock();
module.exports={jayBlock,JayBlock};
