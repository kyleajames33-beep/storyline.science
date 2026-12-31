// Doctor Moala crouching behind the tank, facing right, the far arm pointing, the near hand on her knee (Episode 3). parts: build_moalacrouch.py
// pose: point. arm.F.u turns the pointing arm at the shoulder (-12 up .. 24 down), arm.F.f bends the elbow (0..30). near hand stays on the knee. soles y 1195
const {Plus}=require('../twinplus');
const N={S:[270,500],E:[165,740],W:[330,825]},F={S:[560,500],E:[790,500],W:[1000,485]};
class MoalaCrouch extends Plus{constructor(){super({art:'moalacrouch',mid:380,sole:1195,hip:[230,880],top:470,breath:6,waist:[680,840],body:'torso',lowTo:60,
 legs(S,p){const W=S.still;S.part('shoeF',W);S.part('legF',W);S.part('shoeN',W);S.part('legN',W);},
 heads:{front:{part:'head',back:'pony',backTo:[360,460],neck:[480,400],neckTo:130,neckPart:'neck',under:[[[455,350],[520,380],[512,440],[486,470],[468,540],[440,470],[428,410]],'#aa6542'],
  eyes:{N:{k:'N',pc:[551,292],pr:[8,10.8],pk:[11,6],iris:'#48271b',lw:6.4,rim:3.6,flick:[-5,1,2,2]},F:{k:'F',pc:[635,301],pr:[6.2,9.4],pk:[6,5],iris:'#48271b',lw:5.8,rim:3.4,flick:[-1,2,2,2]}},
  brows:[['browN',[550,224],-1],['browF',[646,232],1]],mouth:{L:[540,381],R:[604,385],h:32,bow:20,lw:5,pk:.7,lips:{up:'#9c573b',low:'#bb6e50',hu:10,hl:14}},
  lines:[[[[522,272],[534,259],[552,255],[567,259],[576,274]],2.8,'#8a4d30'],[[[625,274],[634,267],[645,267],[652,277]],2.6,'#8a4d30'],[[[521,313],[532,321],[545,323.5],[560,319],[568,312]],2.4,'#aa6542'],[[[622,322],[632,327],[642,323]],2.4,'#aa6542'],[[[506,280],[513,284],[520,286]],2.6,'#5b2f1e'],[[[507,289],[518,287]],2.2,'#aa6542'],[[[560,348],[543,362],[529,372],[522,387]],2.4,'#aa6542']]}},
 poses:{point:{back:[{k:'F',part:'pointF',...F}],front:[{k:'N',part:'kneeN',...N,plant:true}]}}});}
 armDraw(a,...r){if(a.part==='pointF'){const b=this.hb;for(const q of[[[334,262],[318,253],[300,254],[287,266]],[[290,291],[270,287],[252,295],[243,315]]])this.line(this.sp(q),b,4,'#1a1512');}super.armDraw(a,...r);}
}
MoalaCrouch.prototype.sp=require('../twinplus').sp;
const moalaCrouch=()=>new MoalaCrouch();
module.exports={moalaCrouch,MoalaCrouch};
