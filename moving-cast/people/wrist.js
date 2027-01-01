// James on the stool, facing right, Doctor Jenner leaning down to him, facing left, has him gently by the wrist (Episode 4, scene 1). parts: build_wrist.py
// p={james:{...},jenner:{...},grip:{x,y,turn}}: blocks as for the single people (head, chest, breath, hx, hy, face, x, y). grip = James's hand and wrist with both of Jenner's hands, all arms follow. james.leg:{N,F} swings a leg from the knee. jenner.sway -1..1 the skirts of his coat
// the stool stands where jamesstool.js has it: same x, y, m. soles y 957
const {Group,sp,rot,sm,cl}=require('./r1group');const JL='#e8975f',DL='#e0a06d',LN='#a2643c';
const dots=(L,c)=>(S,W)=>{for(const [x,y,r]of L){const o=[];for(let i=0;i<14;i++){const a=i/14*6.2832;o.push([x+r*Math.cos(a),y+r*.9*Math.sin(a)]);}S.poly(o,W,c);}};
const jface={part:'head',neckPart:'neck',neck:[508,346],nk:[[518,392],[508,346]],lidCol:JL,under:[[[488,336],[534,352],[528,392],[512,394],[488,366]],'#c5794d'],before:dots([[507,300,2.5],[518,299,2.2],[527.5,297.5,1.7],[536,295.5,1.4],[512.5,308,2.1],[524,306,1.5],[533,302.5,1.4],[579,287,1.1],[581,294,1.1],[585,290,1.1],[583,282,1]],'#cb8050'),
 eyes:{N:{k:'jN',pc:[523,271],pr:[7.4,10.4],pk:[10,6],lw:4,ring:2.6,rim:2,hi:1,flick:[1,1,-1,1]},F:{k:'jF',pc:[566,262],pr:[5.8,9.6],pk:[6,5],lw:3.6,ring:2.4,rim:2,hi:1,flick:[1,1,-1,1]}},
 mouth:{L:[541,317],R:[574,312],h:21,lw:3.1,bow:7,sag:5,lip:'#d98f5f'},brows:[['jbN',[514,240],-1],['jbF',[559,230],1]]};
const dface={tilt:20,part:'dhead',neckPart:'dneck',neck:[846,222],nk:[[872,250],[846,222]],back:'dtail',lidCol:DL,
 eyes:{N:{k:'dN',pc:[773,173],pr:[7.6,8.6],pk:[8,7],lw:4,ring:2.4,rim:2,hi:1,flick:[1,1,-1,1]},F:{k:'dF',pc:[730,189],pr:[6.4,7.6],pk:[5,6],lw:3.6,ring:2.4,rim:2,hi:1,flick:[1,1,-1,1]}},
 mouth:{L:[768,235],R:[799,212],h:20,lw:3.6,bow:9,sag:6},brows:[['dbN',[764,136],1],['dbF',[710,152],-1]],lines:[[[[757,160],[760,153],[771,150],[781,154]],2,LN],[[[716,178],[719,169],[728,166],[735,169]],2,LN],[[[794,208.5],[802,207.5],[809,209]],2.6]]};
const A={james:{N:{part:'armN',S:[464,432],E:[566,468],W:[700,452],grip:true,ew:26,sew:[-20,30]},F:{part:'armF',S:[572,440],E:[586,520],W:[628,585],plant:true,ew:20,sew:[-20,40]}},
 jenner:{F:{part:'dslF',S:[800,300],E:[752,395],W:[640,455],plant:true,on:(x,y,m,S)=>S.held.jamesN(x,y),ew:26,sew:[-40,40]},N:{part:'darmN',S:[985,262],E:[1000,425],W:[822,488],grip:true,ew:34,sew:[-30,50]}}};
class Wrist extends Group{constructor(){super({art:'wrist',mid:526,sole:957,mu:650,grip:{o:[700,460]},
 who:{james:{u:.566,hip:[480,640],top:420,breath:3,low:[660,700],heads:{front:jface},arms:A.james,headK:.92},jenner:{u:.82,hip:[1000,540],top:240,breath:3,low:[560,900],heads:{front:dface},arms:A.jenner,headK:.92}},
 order(S,{james:a,jenner:d},p){const q=(p.james||{}).leg||{},sw=(p.jenner||{}).sway||0,leg=(k,o)=>(x,y)=>rot([x,y],o,(q[k]||0)*sm(y,o[1]-14,o[1]+26)),coat=(x,y)=>{const b=d.low(x,y),w=sm(y,520,700);return[b[0]+sw*14*w,b[1]];};
  a.calc('N');S.part('tails',coat);S.part('dlegF',d.low);S.part('dlegN',d.low);S.part('dbr',d.low);d.arm('F');S.part('dvest',d.body);S.part('dfront',coat);d.neckOn();S.part('dcrav',d.body);S.part('dcoat',coat);d.backOn();d.headOn();
  S.part('stool',a.still);S.part('legF',leg('F',[630,695]));S.part('brF',a.still);S.part('legN',leg('N',[526,695]));a.neckOn();S.part('torso',a.low);S.part('brN',a.still);a.arm('F');a.headOn();
  a.arm('N');S.part('dfinF',S.held.jamesN);d.arm('N');}});}}
const wrist=()=>new Wrist();
module.exports={wrist,Wrist};
