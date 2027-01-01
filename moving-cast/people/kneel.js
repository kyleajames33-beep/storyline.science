// James flat on his back, head to the left, feet to the right, hair straight up, and behind him Doctor Jenner on his knees, facing left, who turns James's far arm to the light and looks (Episode 4, scene 10). parts: build_kneel.py
// kneel(): both. p={james:{...},jenner:{...},grip:{x,y,turn}}. grip = James's raised arm with both of Jenner's hands. jamesLie(): James alone, both arms down, the same page, so a cut or a change between the two doesn't move him; p as for a single person ({head,face,breath,...}) or {james:{...}}
// James's eyes: face.lid 1 = shut, as in james-lie.png. he lies on y 965, middle x 768. mu 1075
const {Group,sp,rot,sm,cl}=require('./r1group');const JL='#f2a673',DL='#e0a06d',LN='#a2643c';
const dots=(L,c)=>(S,W)=>{for(const [x,y,r]of L){const o=[];for(let i=0;i<14;i++){const a=i/14*6.2832;o.push([x+r*Math.cos(a),y+r*Math.sin(a)]);}S.poly(o,W,c);}};
const jface={tilt:42,gaze:[.7,-.8],part:'head',neckPart:'neck',neck:[362,800],nk:[[440,812],[372,784]],lidCol:JL,before:dots([[364,688,2],[361,701,2.2],[347,708,2.6],[341,722,2.8],[324,724,2.6],[332,711,1.7]],'#cb8050'),
 eyes:{N:{shut:[[304,701],[318,699],[332,689],[342,677],[345,668]],k:'jN',pc:[320,674],pr:[10.4,16],pk:[15,8],lw:5.4,ring:3.6,rim:3,hi:1},F:{shut:[[371,650],[381,648],[388,642],[391,632]],k:'jF',pc:[368,628],pr:[7.6,15],pk:[9,6],lw:5,ring:3.2,rim:2.6,hi:1}},
 mouth:{L:[394,713],R:[423,690],h:28,lw:4.4,bow:10,sag:8},brows:[['jbN',[272,640],-1],['jbF',[328,580],1]]};
const dface={tilt:25,gaze:[.1,.95],part:'dhead',neckPart:'dneck',neck:[712,262],nk:[[745,300],[712,262]],back:'dtail',lidCol:DL,
 eyes:{N:{k:'dN',pc:[606,285],pr:[11,11],pk:[11,13],lw:6,ring:4,rim:3,hi:1},F:{k:'dF',pc:[544,310],pr:[9,9],pk:[7,9],lw:4.4,ring:0,rim:2.6,hi:1}},
 mouth:{L:[613,369],R:[648,352],h:30,lw:4.6,bow:10,sag:8},brows:[['dbN',[590,260],1],['dbF',[514,287],-1]]};
// lying: only his chest goes up and down, the sleeve of the near arm a little
const lie=(S,p)=>{const b=(p.breath||0)*7;return(x,y)=>{const w=sm(x,380,520)*(1-sm(x,690,900))*sm(y,960,790);return[x,y-b*w];};};
const A={james:{F:{part:'armF',S:[535,745],E:[612,622],W:[800,510],grip:true,ew:40,sew:[-10,40]},N:{part:'armN',S:[470,900],E:[600,930],W:[720,945],plant:true,ew:30,sew:[-30,60]}},
 jenner:{F:{part:'dslF',S:[585,370],E:[510,530],W:[565,615],plant:true,on:(x,y,m,S)=>S.held.jamesF(x,y),ew:36,sew:[-50,60]},N:{part:'darmN',S:[955,285],E:[1075,500],W:[915,530],grip:true,ew:50,sew:[-40,70]}}};
const both={james:{u:.85,hip:[850,860],top:0,headWith:0,body:lie,heads:{front:jface},arms:A.james},jenner:{u:1.23,hip:[860,650],top:260,breath:5,heads:{front:dface},arms:A.jenner}};
class Kneel extends Group{constructor(alone){super({art:'kneel',mid:768,sole:965,mu:1075,grip:{o:[830,490]},who:alone?{james:both.james}:both,
 order(S,{james:a,jenner:d},p){if(d){a.calc('F');S.part('dtailF',d.body);S.part('dtailN',d.body);d.arm('F');S.part('dbr',d.still);S.part('dvest',d.body);S.part('dcoatF',d.body);d.neckOn();S.part('dcrav',d.body);S.part('dcoatN',d.body);d.backOn();d.headOn();const n=d.arm('N');a.arm('F');S.part('dhandF',S.held.jamesF);S.part('dhandN',n);}
  S.part('legF',a.still);S.part('legN',a.still);S.part('br',a.body);a.neckOn();S.part('torso',a.body);a.headOn();a.arm('N');}});}
 draw(c,p,T,s){if(!this.g.who.jenner&&!p.james)p={james:p};return super.draw(c,p,T,s);}}
const kneel=()=>new Kneel(false),jamesLie=()=>new Kneel(true);
module.exports={kneel,jamesLie,Kneel};
