// James (left, facing right, serious) and Doctor Jenner (right, facing left, bent down to him) shake hands (Episode 4, scene 9). parts: build_shake.py
// p={james:{...},jenner:{...},grip:{x,y,turn}}. grip = both hands, they go up and down together (y ±16). james.arm.F.u swings his hanging arm. jenner's near hand lies on his knee. soles y 993, middle x 780, mu 730
const {Group,dots,sp,rot,sm,cl,mix}=require('./r1group');const JL='#ee9f68',DL='#e0a06d';
const jface={gaze:[.9,-.3],part:'head',neckPart:'neck',neck:[436,322],nk:[[448,368],[440,326]],lidCol:JL,under:[[[432,312],[480,330],[470,360],[450,376],[418,342]],'#c5794d'],before:dots([[469,265.5,1.9],[483,266,2.3],[495,266,1.6],[462,272,2.4],[475,275,2.3],[498,258,1.2]]),
 eyes:{N:{k:'jN',pc:[476,239],pr:[7.2,12],pk:[9,7],lw:4.4,ring:2.8,rim:2.6,hi:1}},mouth:{L:[506,289],R:[528,279],h:21,lw:3.4,bow:7,sag:5},brows:[['jbN',[464,216],1]],
 // his far eye shows only as a sliver at the edge of the face: it shuts with the other one
 after(S,W,f){if((f.lid||0)<.45)return;S.poly([[500,203],[508,207],[514,222],[521,234],[512,234],[503,222]],W,'#f2a673');S.line([[503,226],[510,233],[517,234]],W,3.4);}};
const dface={gaze:[-.9,.2],tilt:5,part:'dhead',neckPart:'dneck',neck:[806,232],nk:[[832,262],[806,232]],back:'dtail',lidCol:DL,
 eyes:{N:{k:'dN',pc:[709,191],pr:[7,10.4],pk:[7,6],lw:4.6,ring:2.8,rim:2.6,hi:1}},mouth:{L:[705,254],R:[731,252],h:21,lw:3.6,bow:8,sag:6},brows:[['dbN',[700,162],1]]};
const A={james:{N:{part:'armN',S:[428,440],E:[510,448],W:[592,456],grip:true,ew:24,sew:[-6,30]},F:{part:'armF',S:[488,530],E:[496,600],W:[508,640],ew:16,sew:[-10,30]}},
 jenner:{F:{part:'dslF',S:[806,300],E:[838,440],W:[700,466],grip:true,ew:36,sew:[-20,50]},N:{part:'darmN',S:[985,265],E:[1070,410],W:[1038,555],plant:true,ew:40,sew:[-20,60]}}};
class Shake extends Group{constructor(){super({art:'shake',mid:780,sole:993,mu:730,grip:{o:[620,460]},
 who:{james:{u:.58,hip:[415,570],top:390,breath:3,low:[590,760],heads:{front:jface},arms:A.james},jenner:{u:.86,hip:[1085,460],up:[-.74,-.67],lift:[0,-1],top:270,breath:3.5,heads:{front:dface},arms:A.jenner}},
 order(S,{james:a,jenner:d},p){const sw=(p.jenner||{}).sway||0,coat=(x,y)=>{const b=d.body(x,y),w=sm(y,460,720)*sm(x,1090,1180);return[b[0]+sw*14*w,b[1]];};
  S.part('dinn',coat);S.part('dlegF',d.still);S.part('dlegN',d.still);S.part('dbrF',d.still);S.part('dbrN',d.still);d.arm('F');S.part('dfront',d.body);S.part('dvest',d.body);d.neckOn();S.part('dcrav',d.body);S.line([[893,318],[925,350],[960,378],[1004,404]],d.body,9);S.line([[1174,530],[1180,560],[1185,600]],coat,7);S.part('dcoat',coat);d.backOn();d.headOn();d.arm('N');
  a.arm('F');S.part('legF',a.low);S.part('legN',a.low);S.part('br',a.low);a.neckOn();S.part('torso',a.low);a.headOn();a.arm('N');S.part('dhandF',S.gripFn(p));}});}}
const shake=()=>new Shake();
module.exports={shake,Shake};
