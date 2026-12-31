// Mate crouching behind the tank, both hands on her knees (Episode 3). parts: build_matestand.py (matecrouch). head and leaves: the earlier Mate's. sole y 1190, middle x 400. p.lv, p.face: see matehead.js. only small moves: p.chest, p.head, p.breath
const {Twin3,mix,sm}=require('./ep3twin'),C=require('../core'),head=require('./matehead');
const Mh=[[.87,0,326],[0,.87,28]];
class M extends Twin3{constructor(g){super(g);const m=C.art('mate'),u=C.art('matestand');for(const n of[...head.PARTS,...head.UP])this.D.parts[n]=(m.parts[n]||u.parts[n]);this.D.parts.leafE=this.D.parts.leafEc;this.D.eyes=m.eyes;this.D.parts.none={sil:[],cols:[]};this.hM=Mh;this.hN=new Set([...head.PARTS,...head.UP]);}
 part(n,W){if(n==='trunk'){const b=this.body,h=this.head;W=(x,y)=>{const w=sm(x,560,760),a=b(x,y),q=h(x,y);return[mix(a[0],q[0],w),mix(a[1],q[1],w)];};}return super.part(n,W);}}
const mateCrouch=()=>new M({art:'matecrouch',mid:400,sole:1190,hip:[300,850],top:590,breath:7,low:[],body:'trunk',legs(S,p){S.part('low',(x,y)=>[x+(p.x||0),y+(p.y||0)]);},
 heads:{front:{part:'none',neck:[740,560],face:head({leafD:30,leafC:11,leafB:-7})}},
 poses:{crouch:{plant:{N:1,F:1},back:[{k:'F',part:'armF',S:[515,640],E:[498,775],W:[600,800],ew:22,sew:[-20,40]}],mid:[{k:'N',part:'armN',S:[440,612],E:[210,830],W:[310,845],ew:22,sew:[-20,40]}]}}});
module.exports={mateCrouch};
