// Doctor Moala seen from behind, three-quarters, her head turned back to us over her right shoulder (Episode 3: "Where is she now?"). parts: build_moalaturn.py
// pose: stand. looks: back. to make her turn slowly: start with head -6, gaze [1,0], come to head 0 and gaze [-1,0]. arms hang (arm.N/.F u, f a few degrees). soles y 1785 (far), 1890 (near)
const {Plus,sp}=require('../twinplus');
const N={S:[490,520],E:[530,780],W:[615,1030]},F={S:[190,540],E:[170,790],W:[115,1030]};
class MoalaTurn extends Plus{constructor(){super({art:'moalaturn',mid:350,sole:1890,hip:[370,1000],top:470,breath:7,body:'torso',
 legs(S,p){const W=S.still;S.part('shoeF',W);S.part('shoeN',W);S.part('legs',W);},
 heads:{back:{part:'head',neck:[395,385],neckTo:60,neckFrom:-60,neckPart:'neck',
  eyes:{N:{k:'N',pc:[458,261],pr:[8,10.8],pk:[10,6],iris:'#48271b',lw:6,rim:3.4,flick:[-8,0,2,2]},F:{k:'F',pc:[520,258],pr:[4.6,9.4],pk:[2.5,5],iris:'#48271b',lw:5,rim:3}},
  brows:[['browN',[448,202],-1],['browF',[522,196],1]],mouth:{L:[477,357],R:[519,337],h:28,bow:9,lw:4.8,pk:.72,lips:{up:'#9c573b',low:'#bb6e50',hu:9,hl:13}},
  lines:[[[[430,254],[440,238],[455,229],[466,229],[476,240]],2.8,'#8a4d30'],[[[511.5,236],[516,229],[521,229],[526,236]],2.2,'#8a4d30'],[[[431,284],[442,293],[456,296],[470,290],[479,276]],2.4,'#aa6542'],[[[484,303],[470,322],[461,342],[459,360]],2.6,'#aa6542'],[[[455,164],[470,159],[485,158],[499,159]],2.2,'#b3703f'],[[[445,178],[465,170],[482,167],[506,168]],2.2,'#b3703f']]}},
 // her hair hangs down her back, in front of the shirt: the top goes with the head, the rest stays behind a little
 overHead(S,p,hd,bd){const o=hd(300,340),q=bd(300,340),dx=o[0]-q[0],dy=o[1]-q[1],W=S.hang=(x,y)=>{const b=bd(x,y),w=1-.55*S.sm(y,340,560);return[b[0]+dx*w+(p.sway||0)*S.sm(y,340,560)*10,b[1]+dy*w];};for(const c of[[[232,334],[212,332],[196,344],[191,369]],[[196,378],[179,380],[167,397],[170,419]]])S.line(sp(c),W,3.6,'#1a1512');S.part('pony',W);},
 poses:{stand:{back:[{k:'F',part:'armF',...F}],front:[{k:'N',part:'armN',...N}]}}});}
}
MoalaTurn.prototype.sm=require('../twinplus').sm;
const moalaTurn=()=>new MoalaTurn();
module.exports={moalaTurn,MoalaTurn};
