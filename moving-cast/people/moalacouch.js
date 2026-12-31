// Doctor Moala on the edge of the couch, facing right, a glass of water in her far hand, the near hand flat in the air (Episode 3). parts: build_moalacouch.py
// pose: glass. p.glass:false = empty hand is NOT drawn (the fingers go round it), so leave it out only when the hand is hidden. arm.F.{x,y,h}: hand and glass together, h tilts the glass; arm.N: the flat hand
// she sits on y 1050 (under her thigh), soles y 1450 (far) and 1505 (near)
const {Plus,sp}=require('../twinplus');
const N={S:[262,520],E:[300,760],W:[615,815]},F={S:[520,500],E:[556,700],W:[700,600]};
class MoalaCouch extends Plus{constructor(){super({art:'moalacouch',mid:450,sole:1505,hip:[215,880],top:470,breath:7,waist:[660,840],body:'torso',
 legs(S,p){const W=S.still;S.part('shoeF',W);S.part('legF',W);S.part('shoeN',W);S.part('legN',W);},
 heads:{front:{part:'head',back:'pony',backTo:[330,440],neck:[405,375],neckTo:130,neckPart:'neck',under:[[[378,330],[440,350],[454,405],[442,470],[440,530],[400,470],[372,400],[374,360]],'#aa6542'],
  eyes:{N:{k:'N',pc:[468,263],pr:[9,11],pk:[10,6],iris:'#48271b',lw:6,rim:3.4,flick:[-5,1,2,2]},F:{k:'F',pc:[555,269],pr:[7,9.6],pk:[6,5],iris:'#48271b',lw:5.4,rim:3.2,flick:[-1,2,2,2]}},
  brows:[['browN',[470,205],-1],['browF',[566,212],1]],mouth:{L:[459,342],R:[537,350],h:32,bow:24,lw:4.8,pk:.66,lips:{up:'#9c573b',low:'#bb6e50',hu:11,hl:15}},
  lines:[[[[440,246],[452,234],[472,228.5],[486,232],[494,243]],2.8,'#8a4d30'],[[[544,247],[553,238.5],[565,238],[573,248]],2.6,'#8a4d30'],[[[439,284],[452,293],[467,294],[486,284]],2.4,'#aa6542'],[[[541,292],[552,298],[564,293]],2.4,'#aa6542'],[[[478,320],[462,331],[451,340],[447,350]],2.4,'#aa6542'],[[[423,250],[430,255],[437,256]],2.4,'#5b2f1e'],[[[423,260],[436,261]],2.2,'#aa6542']]}},
 poses:{glass:{back:[{k:'F',part:'armF',...F,level:true},{k:'F',part:'glass',with:true,w:1,...F},{k:'F',part:'grip',with:true,w:1,...F}],front:[{k:'N',part:'calmN',...N}]}}});}
 armDraw(a,cur,p,...r){if(a.part==='armF'){const b=this.hb;for(const q of[[[262,247],[242,243],[224,252],[217,268]],[[231,285],[208,292],[195,308],[193,320]]])this.line(sp(q),b,3.4,'#1a1512');}if(a.part==='glass'&&p.glass===false)return;super.armDraw(a,cur,p,...r);}
}
const moalaCouch=()=>new MoalaCouch();
module.exports={moalaCouch,MoalaCouch};
