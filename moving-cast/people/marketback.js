// Two people from the market, seen from behind, walking away up the lane (Episode 4). parts: build_marketback.py (marketback.png). marketBack('man') (hat, basket in the hand on the left of the picture) | marketBack('woman') (cap, apron bow, basket on the right)
// soles y 1385 (the foot that stands), middle x 270 (man), 707 (woman). mu 707 (1.72 m and 1.64 m). no faces. dir stays 1: an arm is never mirrored
// walking: put(c,P,{...walkBack(w)},{x,y,m}); w in steps (0,1,2 ...), one step about .5 s; the scene lets m get smaller and moves y up as they go: .62 m of road per step. standing still: w undefined, both feet down
// each leg is drawn twice, standing and lifted with its sole to us; seen from behind left and right legs are each other's mirror, so both sides have both
const {Plus,rot,sm,cl,mix,limb}=require('../twinplus');
const M=270.5,W_=707;
const MAN={mid:270,hip:[270,800],top:450,body:'mvest',N:{k:'N',part:'marmL',S:[140,470],E:[112,650],W:[85,850]},F:{k:'F',part:'marmR',S:[402,470],E:[430,650],W:[448,850]},bask:['mbask','N',[90,898]],head:{part:'mhead',neckPart:'mneck',neck:[274,392],neckTo:20,under:[[[240,345],[308,345],[308,400],[240,400]],'#dd9c6f']}},
 WOM={mid:707,hip:[722,690],top:500,body:'wbody',N:{k:'N',part:'warmL',S:[600,530],E:[584,690],W:[550,850]},F:{k:'F',part:'warmR',S:[848,530],E:[864,690],W:[920,850]},bask:['wbask','F',[926,898]],head:{part:'whead',neckPart:'wneck',neck:[722,452],neckTo:20}};
// one leg at phase q (0..1): 0 just put down in front (further up the road), till .46 standing, then the heel comes up, the foot leaves the ground and goes forward
const leg=q=>{q=((q%1)+1)%1;if(q<.46)return{up:false,dy:mix(-3,11,q/.46),k:0};if(q<.58)return{up:true,dy:mix(4,-3,(q-.46)/.12),k:sm(q,.44,.56)};if(q<.82)return{up:true,dy:mix(-3,-34,sm(q,.56,.74)),k:1};return{up:false,dy:mix(-28,-3,sm(q,.82,1)),k:1-sm(q,.82,.97)};};
class MarketBack extends Plus{constructor(who){const g=who==='woman'?WOM:MAN,wo=who==='woman';super({art:'marketback',mid:g.mid,sole:1385,hip:g.hip,top:g.top,breath:4,lowTo:60,body:g.body,
 legs(S,p,lo){const w=p.w,L=w===undefined?{up:false,dy:-2,k:0}:leg(w/2+(wo?0:.5)),R=w===undefined?{up:false,dy:3,k:0}:leg(w/2+(wo?.5:0)),X=p.x||0,Y=p.y||0;
  const mir=(mid,f)=>(x,y)=>f(2*mid-x,y);
  if(!wo){const one=(s,side)=>{const f=(x,y)=>{const b=lo(x,y),v=sm(y,900,1210);return[b[0]-X*v+(side==='L'?5:-5)*s.k*v,b[1]-Y*v+s.dy*v];};const drawn=side==='L'?'mlegL':'mlegP',n=s.up?'mlegL':'mlegP';S.part(n,n===drawn?f:mir(M,f));};one(L,'L');one(R,'R');S.part('mseat',lo);return;}
  const one=(s,side)=>{const f=(x,y)=>[x+(side==='L'?5:-5)*s.k,y+s.dy],drawn=side==='L'?'wfootP':'wfootL',n=s.up?'wfootL':'wfootP';S.part(n,n===drawn?f:mir(W_,f));};one(L,'L');one(R,'R');
  const G=(x,m,r)=>Math.exp(-Math.pow((x-m)/r,2)),sw=p.sway||0;
  S.part('wskirt',(x,y)=>{const b=lo(x,y),v=sm(y,760,1260),h=sm(y,1120,1285);return[b[0]-X*v+sw*16*v+sw*5*v*Math.sin((x-500)/90),b[1]-Y*v+h*(34*(1-R.k)*G(x,768,44)-26*L.k*G(x,648,44))];});},
 heads:{back:g.head},poses:{walk:{headLate:true,back:wo?[]:[g.F,g.N],mid:wo?[g.N,g.F]:[]}},
 ...(wo?{front(S,p,bd){S.part('wshawl',bd);}}:{})});this.q=g;this.wo=wo;this.mu=707;}
 draw(c,p,T,s){return super.draw(c,{pose:'walk',...p},T,s);}
 armDraw(a,cur,p,bd,e,sw){const [n,k,g]=this.q.bask;if(a.k===k){const fn=limb(a,this.now(k,p,bd,e),bd,a),o=fn(...g);this.part(n,(x,y)=>{const q=rot([x,y],g,p.hang||0);return[q[0]+o[0]-g[0],q[1]+o[1]-g[1]];});}super.armDraw(a,cur,p,bd,e,sw);}
 // the woman's head and neck lie over her bodice, the shawl over the neck
}
// the whole body while walking: dips as a foot comes down, leans over the foot that stands, the free arm swings, the basket less
function walkBack(w,k=1){const a=Math.PI*w,s=Math.sin(a),co=Math.cos(a);return{w,y:k*(3-5*Math.abs(Math.sin(a+.35))),x:k*4*co,chest:k*.9*co,head:-k*.7*co,sway:k*.7*Math.sin(a+.5),hang:k*2.4*Math.sin(a+.9),arm:{N:{u:k*2.2*s},F:{u:k*2.2*s}}};}
const marketBack=who=>new MarketBack(who);
module.exports={marketBack,MarketBack,walkBack};
