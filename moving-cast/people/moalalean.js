// Doctor Moala bent over a table, both hands flat on it, facing right (Episode 3: she reads Mate's notebook). parts: build_moalalean.py
// pose: read. both hands stay on the table (y 1060..1075 under the near hand, 1040..1060 under the far one) when she breathes or leans; arm.N/.F.{x,y} moves a hand. soles y 1760 (far), 1800 (near)
const {Plus,sp}=require('../twinplus');
// her head in this drawing; m moves it to another drawing's page
const headOf=(m=q=>q,k=1)=>{const M=P=>P.map(m),ps=p=>[p[0]*k,p[1]*k];return{part:'head',back:'pony',neck:m([402,452]),neckTo:120,neckPart:'neck',
  eyes:{N:{k:'N',pc:m([483,355]),pr:ps([7.6,9.8]),pk:[10,6],iris:'#48271b',lw:5.8*k,rim:3.4,flick:[-5,1,2,2]},F:{k:'F',pc:m([562,366]),pr:ps([6,8.8]),pk:[6,6],iris:'#48271b',lw:5.2*k,rim:3.2,flick:[-1,2,2,2]}},
  brows:[['browN',m([490,284]),-1],['browF',m([580,298]),1]],mouth:{L:m([472,443]),R:m([526,441]),h:36*k,bow:17,lw:4.6,pk:.7,lips:{up:'#9c573b',low:'#bb6e50',hu:9,hl:13}},
  lines:[[M([[457,333],[470,321],[487,318],[500,321],[508,336]]),2.6,'#8a4d30'],[M([[555,342],[563,334],[572,333],[580,344]]),2.4,'#8a4d30'],[M([[456,372],[466,379],[480,381.5],[492,378],[501,371]]),2.2,'#aa6542'],[M([[551,386],[560,390],[570,386]]),2.2,'#aa6542'],[M([[442,340],[449,345],[456,346]]),2.4,'#5b2f1e'],[M([[442,349],[454,349]]),2,'#aa6542'],[M([[492,404],[474,418],[459,432],[453,445]]),2.4,'#aa6542']],
  wisps:[M([[298,316],[285,312],[270,314],[258,327]]),M([[260,346],[240,344],[226,350],[219,366]])]};};
const N={S:[232,545],E:[225,775],W:[325,1040]},F={S:[492,545],E:[510,770],W:[595,1035]};
class MoalaLean extends Plus{constructor(){super({art:'moalalean',mid:260,sole:1800,hip:[190,960],top:500,breath:7,waist:[760,930],body:'torso',
 legs(S,p){const W=S.still;S.part('shoeF',W);S.part('shoeN',W);S.part('legs',W);},
 heads:{front:{...headOf(),under:[[[395,410],[440,430],[450,480],[430,520],[416,588],[385,520],[365,460]],'#aa6542']}},
 poses:{read:{back:[{k:'F',part:'flatF',...F,plant:true}],front:[{k:'N',part:'flatN',...N,plant:true}]}}});}
 armDraw(a,cur,p,...r){if(this.g.poses[cur].back[0]===a)for(const q of this.g.heads.front.wisps)this.line(sp(q),this.hb,3.4,'#1a1512');super.armDraw(a,cur,p,...r);}
}
const moalaLean=()=>new MoalaLean();
module.exports={moalaLean,MoalaLean,headOf};
