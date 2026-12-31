// Doctor Moala stops a fork with one finger, her bag in the other hand, facing right (Episode 3). parts: build_moalafinger.py
// pose: finger. fingertip at (725,900): arm.F.y presses it down, arm.F.{x,y,u} takes it away; arm.N.{x,y,h} swings the bag (stiff with the hand). p.bag:false leaves the bag out. soles y 1800 (far), 1835 (near)
const {Plus,sp}=require('../twinplus'),{headOf}=require('./moalalean');
const m=([x,y])=>[.976006*x-.0294716*y+54.5637,.0294716*x+.976006*y-3.56985];
const N={S:[230,545],E:[150,775],W:[115,1010]},F={S:[520,540],E:[620,690],W:[735,760]};
class MoalaFinger extends Plus{constructor(){super({art:'moalafinger',mid:330,sole:1835,hip:[300,960],top:500,breath:7,waist:[760,930],body:'torso',
 legs(S,p){const W=S.still;S.part('shoeF',W);S.part('shoeN',W);S.part('legs',W);},
 heads:{front:{...headOf(m,.976),under:[[[425,420],[470,430],[484,480],[460,520],[438,592],[410,520],[396,460]],'#aa6542']}},
 poses:{finger:{back:[{k:'F',part:'fingerF',...F}],front:[{k:'N',part:'bagN',with:true,w:1,...N},{k:'N',part:'bagarm',...N}]}}});}
 armDraw(a,cur,p,...r){if(this.g.poses[cur].back[0]===a)for(const q of this.g.heads.front.wisps)this.line(sp(q),this.hb,3.4,'#1a1512');if(a.part==='bagN'&&p.bag===false)return;super.armDraw(a,cur,p,...r);}
}
const moalaFinger=()=>new MoalaFinger();
module.exports={moalaFinger,MoalaFinger};
