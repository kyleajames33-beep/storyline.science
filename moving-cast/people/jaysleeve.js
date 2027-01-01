// Jayden standing with his left sleeve rolled up, looks to the RIGHT, and walks (Episode 4, scene 14). parts: build_jaysleeve.py (jay-sleeve.png)
// one pose: stand. arm N = sleeve down (left in the picture), arm F = bare arm (right, the one for the needle). arms hang: N u -20..14, f -45..8; F u -18..20, f -50..10 (minus f = the hand comes up in front)
// stands: p.x -40..40, p.y 0..25, p.foot as in jayrest. soles y 1508 (near), 1487 (far). middle x 500
// WALK: const w=jaySleeveWalk({t0,x0,m,dir:1,n:5,rate:2.1,step:.27}); const a=w(t); put(c,jay,{pose:'stand',...a.p,face},{x:a.x,y,m,dir}); w.t1, w.x1 = when and where he stands again. from standing to standing, the feet stay where they are put
const {Plus}=require('../twinplus'),{standLegs,walker}=require('./r3legs');const LID='#c77c4e',LN='#8a4a2c';
const N={k:'N',part:'armN',S:[382,470],E:[324,690],W:[304,870]},F={k:'F',part:'armF',S:[612,480],E:[640,690],W:[690,858]};
const LEG={N:{part:'legN',S:[412,880],E:[402,1128],W:[380,1372],fd:[0,1],fz:[-50,0]},F:{part:'legF',S:[566,880],E:[562,1122],W:[566,1368],fd:[.3,1],fz:[-50,0]}};
const front={part:'head',neck:[482,376],neckTo:80,neckPart:'neck',under:[[[444,332],[490,360],[526,384],[522,430],[480,420],[446,390]],'#ac603e'],lidCol:LID,
 eyes:{N:{k:'N',pc:[517,258],pr:[10.6,15],pk:[14,8],lw:5.8,rim:3.4,hi:0,flick:[0,2,0,2]},F:{k:'F',pc:[592,255],pr:[7.4,14],pk:[6,7],lw:5,rim:3.2,hi:0,flick:[0,2,0,2]}},
 brows:[['browN',[514,210],-1],['browF',[596,203],1]],mouth:{L:[548,337],R:[587,334],h:34,lw:5,bow:13,sag:9,lip:LN},lines:[]};
class JaySleeve extends Plus{constructor(){super({art:'jaysleeve',mid:500,sole:1508,hip:[496,870],top:480,breath:7,lowTo:130,body:'torso',
 legs:standLegs(LEG,{shorts:[{n:'shortsF',k:'F'},{n:'shortsN',k:'N'}],sy:[860,990],sx:[470,530],order:['F','N']}),heads:{front},poses:{stand:{back:[F],front:[N],headLate:true}}});this.mu=970;}}
const jaySleeve=()=>new JaySleeve();
const jaySleeveWalk=walker({mu:970,toe:{N:[10,125],F:[150,90]},turn:{N:.3,F:1}});
module.exports={jaySleeve,jaySleeveWalk,JaySleeve};
