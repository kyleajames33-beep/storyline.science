// Jayden (right) and the smallest boy (left, looks up at him) side by side on the big box, hand in hand (Episode 4, scene 12). parts: build_jayboy.py (jay-boy.png)
// p={boy:{...},jay:{...},hand:{x,y,turn}}   blocks as in r3group.js ({head,hx,hy,chest,breath,face,arm}); hand = the two hands in each other (x -10..10, y -14..4, turn -6..6: he squeezes). their shadow on the box goes with them
// boy.legs:{N,F} -7..7 degrees: his feet swing in front of the box (N the left one). boy.head -6..6, jay.head -6..6, chest -3..3
// the box is whole behind them (p.box:false leaves it out, the front of the box is y 815..1157, x 130..1135). Jayden's soles y 1224, the box stands on y 1160. middle x 640
// boys4.js has the same boy and the same box (longer): see there for the cut between the two pictures
const {Group,rot,sm,ang}=require('./r3group');
const bface={gaze:[.75,-.7],tilt:-20,part:'bhead',neckPart:'bneck',neck:[410,560],nk:[[418,620],[410,566]],lidCol:'#dd9560',
 eyes:{N:{k:'bN',pc:[414,449],pr:[10.5,15],pk:[14,13],lw:6.6,ring:3.2,rim:2.6,hi:0},F:{k:'bF',pc:[471,421],pr:[7,13],pk:[6,8],lw:5.6,ring:3,rim:2.4,hi:0}},mouth:{L:[451,493],R:[497,474],h:36,lw:4.8,bow:12,sag:9},brows:[['bbrN',[378,408],-1],['bbrF',[451,370],1]]};
const jface={gaze:[-.35,.75],tilt:22,part:'jhead',neckPart:'jneck',neck:[796,330],nk:[[806,410],[796,340]],under:[[[800,280],[826,310],[838,350],[800,398],[768,388],[768,360]],'#ac603e'],lidCol:'#c77c4e',
 eyes:{N:{k:'jN',pc:[712,263],pr:[9.4,13],pk:[13,13],lw:6.4,ring:3.2,rim:2.6,hi:0},F:{k:'jF',pc:[643,293],pr:[8.4,12],pk:[11,11],lw:5.8,ring:3,rim:2.4,hi:0}},mouth:{L:[706,354],R:[749,319],h:32,lw:4.8,bow:12,sag:9},brows:[['jbrN',[684,200],1],['jbrF',[607,240],-1]]};
const A={boy:{N:{part:'barmN',S:[312,656],E:[306,714],W:[312,790],plant:true,ew:30,sew:[-30,20]},F:{part:'barmF',S:[488,662],E:[512,712],W:[575,770],grip:'hand',ew:24,sew:[-30,20]}},
 jay:{N:{part:'jarmN',S:[700,425],E:[668,606],W:[620,750],grip:'hand',ew:38,sew:[-40,50]},F:{part:'jarmF',S:[962,420],E:[1030,610],W:[968,720],plant:true,ew:38,sew:[-40,50]}}};
class JayBoy extends Group{constructor(){super({art:'jayboy',mid:640,sole:1224,mu:978,grips:{hand:{o:[575,780]}},grip:{o:[575,780]},
 who:{boy:{u:.9,hip:[390,750],top:600,breath:4,heads:{front:bface},arms:A.boy},jay:{u:.95,hip:[850,700],top:420,breath:5,heads:{front:jface},arms:A.jay}},
 order(S,{boy:b,jay:j},p){if(p.box!==false)S.part('box',b.still);const h=p.hand||{},up=Math.max(0,-(h.y||0)),sh=[];for(let i=0;i<30;i++){const a=i/30*6.2832;sh.push([588+(h.x||0)+(60-up*.6)*Math.cos(a),833+10*Math.sin(a)]);}S.poly(sh,b.still,'#a95f30');
  const L=(p.boy||{}).legs||{};S.part('blegN',(x,y)=>rot([x,y],[324,880],L.N||0));S.part('blegF',(x,y)=>rot([x,y],[434,880],L.F||0));S.part('bshorts',b.still);b.neckOn();S.part('btorso',b.body);b.headOn();
  S.part('jstat',j.still);j.neckOn();S.part('jtorso',j.body);j.headOn();
  b.arm('N');b.arm('F');j.arm('N');S.part('jfing',S.gripFn(p,'hand'));j.arm('F');}});}
 draw(c,p,T,s){const f=q=>({smile:.8,...((p[q]||{}).face||{})});return super.draw(c,{...p,boy:{...(p.boy||{}),face:f('boy')},jay:{...(p.jay||{}),face:f('jay')}},T,s);}}
const jayBoy=()=>new JayBoy();
module.exports={jayBoy,JayBoy};
