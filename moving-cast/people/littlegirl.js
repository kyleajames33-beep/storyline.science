// The little girl on the step, James's daughter (Episode 4, scene 13). parts: build_littlegirl.py (littlegirl.png). front view, looks up to the LEFT
// p as for a single person: head -7..7 (plus = to the right shoulder), hx, hy, chest -3..3, breath, face:{gaze,lid,smile,open,worry,brow}, arm:{N,F} x,y ±8: both hands lie on her knees
// p.hair -5..5: her hair swings at the bottom (give it a little after the head). p.foot:{N,F} 0..1: taps with the tip of the shoe, the heel stays
// soles y 1500, she sits at about y 1090 on the step (x 300..690). middle x 490
const {Group,rot,sm,mix}=require('./r3group');
const face={gaze:[-.6,-.55],tilt:-13,part:'head',neckPart:'neck',neck:[486,492],nk:[[490,570],[486,498]],under:[[[440,470],[545,462],[544,530],[520,560],[450,560],[432,510]],'#df8c5c'],lidCol:'#e9a173',
 warp:(x,y,p)=>{const h=p.hair||0,w=sm(y,300,540)*(x<330?1:x>560?1:0)*(x>=560?sm(x,560,690):1-sm(x,230,330));return[x+h*3.2*w,y];},
 eyes:{N:{k:'N',pc:[513,317],pr:[17,24],pk:[28,26],lw:9,ring:4,rim:3.4,hi:1},F:{k:'F',pc:[382,287],pr:[15,22.5],pk:[18,24],lw:8.4,ring:4,rim:3.4,hi:1}},mouth:{L:[384,405],R:[463,413],h:50,lw:7,bow:17,sag:13},brows:[['browN',[545,226],1],['browF',[388,192],-1]]};
const A={N:{part:'armN',S:[330,600],E:[306,800],W:[372,920],plant:true,ew:50,sew:[-60,60]},F:{part:'armF',S:[628,600],E:[632,800],W:[610,920],plant:true,ew:50,sew:[-60,60]}};
class LittleGirl extends Group{constructor(){super({art:'littlegirl',mid:490,sole:1500,mu:1740,grip:{o:[0,0]},who:{girl:{u:1.5,hip:[475,830],top:590,breath:9,headWith:.5,heads:{front:face},arms:A}},
 order(S,{girl:g},P){const p=P.girl||{},f=p.foot||{},tap=(o,k)=>(x,y)=>{const w=sm(y,1370,1420),q=rot([x,y],o,(k||0)*7*w);return q;};
  S.part('skirtB',g.still);S.part('legN',tap([478,1496],f.N));S.part('legF',tap([655,1470],f.F));S.part('skirt',(x,y)=>{const w=1-sm(y,810,960),b=g.body(x,y);return[mix(x,b[0],w),mix(y,b[1],w)];});
  g.neckOn();S.part('torso',g.body);g.headOn();g.arm('N');g.arm('F');}});}
 draw(c,p,T,s){return super.draw(c,{...p,face:{smile:.7,...(p.face||{})}},T,s);}}
const littleGirl=()=>new LittleGirl();
module.exports={littleGirl,LittleGirl};
