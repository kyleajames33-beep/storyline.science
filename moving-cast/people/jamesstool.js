// James on the three-legged stool, facing right, one sleeve rolled right up, a biscuit in the near hand, the far hand on his knee, feet hanging (Episode 4). parts: build_jamesstool.py
// poses: lap (biscuit in his lap) | eat (biscuit at his mouth; p.chew 0..1 moves the jaw) | knee (biscuit on his knee) | point (far arm points to the right). looks: up (at somebody taller), down (at the biscuit)
// p.leg:{N,F} swings a hanging leg from the knee (degrees). p.biscuit:false = all gone. p.stool:false leaves the stool out. stool legs stand at y 1630, the far one at 1590, middle x 470, seat top y 1000
const {Plus,sp,rot,sm,cl}=require('../twinplus'),{faceAt}=require('./james');const LN='#9c5a34';
const NL={S:[300,540],E:[218,752],W:[345,858]},NE={S:[320,555],E:[335,690],W:[490,480]},NK={S:[300,540],E:[268,742],W:[362,905]};
const F={k:'F',part:'armF',S:[572,540],E:[598,725],W:[640,850],plant:true};
const near=(b,a,J)=>[{k:'N',part:b,...J,bis:true},{k:'N',part:a,...J}];
const UP=faceAt([[1,0,0],[0,1,0]],{neck:[460,385],neckTo:100,neckPart:'neck',under:[[[424,360],[506,372],[500,440],[464,462],[420,430]],'#c5794d'],
 eyes:{N:{k:'N',pc:[487,257],pr:[12,18],pk:[14,8],lw:6.6,rim:4.2,hi:1,flick:[0,2,0,2]},F:{k:'F',pc:[568,241],pr:[9,18],pk:[8,7],lw:6,rim:4,hi:1,flick:[0,2,0,2]}},mouth:{L:[520,335],R:[575,332],h:36,lw:5.4,bow:14,sag:9,lip:'#d98f5f'},brows:[['browN',[478,195],-1],['browF',[560,186],1]]});
const DN=faceAt([[1,0,0],[0,1,0]],{part:'headD',neck:[425,420],neckTo:90,neckPart:'neckD',under:[[[386,392],[500,440],[500,470],[460,480],[392,430]],'#c5794d'],
 eyes:{N:{k:'ND',pc:[484,352],pr:[12,13],pk:[10,8],lw:6.2,rim:4.2,hi:1,flick:[0,2,0,2]},F:{k:'FD',pc:[556,373],pr:[10,12],pk:[6,6],lw:5.8,rim:4,hi:1,flick:[0,2,0,2]}},mouth:{L:[462,414],R:[494,428],h:26,lw:5,bow:8,sag:8,lip:'#d98f5f'},brows:[['browND',[515,304],1],['browFD',[585,328],-1]],lines:[[[[561,301],[561,310],[552,318]],3,LN]]});
class JamesStool extends Plus{constructor(){super({art:'jamesstool',mid:470,sole:1630,hip:[390,900],top:480,breath:6,waist:[640,840],lowTo:40,body:'torso',
 legs(S,p){const q=p.leg||{},L=(k,o)=>(x,y)=>{const r=rot([x,y],o,(q[k]||0)*sm(y,o[1]-30,o[1]+60));return S.still(r[0],r[1]);};if(p.stool!==false)S.part('stool',S.still);S.part('legF',L('F',[664,1085]));S.part('brF',S.still);},
 heads:{up:UP,down:DN},turn:{'up>down':[22,34,10]},
 // the near thigh lies over the hem of the shirt
 overBody(S,p){const q=p.leg||{};S.part('legN',(x,y)=>{const r=rot([x,y],[472,1085],(q.N||0)*sm(y,1055,1145));return S.still(r[0],r[1]);});S.part('brN',S.still);},
 poses:{lap:{sw:.84,back:[F],front:near('biscN','armN',NL)},eat:{sw:.16,back:[F],front:near('biscE','armE',NE)},point:{sw:.5,way:{F:-1},back:[{k:'F',part:'armP',S:[560,515],E:[725,505],W:[945,490]}],front:near('biscN','armN',NL)},knee:{sw:.5,back:[F],front:near('biscT','armT',NK)}}});}
 // p.bit: he has bitten a piece off (the same piece in both drawings of the biscuit)
 armDraw(a,cur,p,...r){const B={biscE:[552,338,29],biscN:[406,776,29]}[a.part];if(!a.bis||!p.bit||!B)return this.armDraw1(a,cur,p,...r);
  const ring=[...Array(25)].map((_,i)=>{const q=i/24*2*Math.PI,k=B[2]+3*Math.sin(i*2.1);return[B[0]+k*Math.cos(q),B[1]+k*Math.sin(q)];}),f0=this.part;
  this.part=function(n,W){if(n!==a.part)return f0.call(this,n,W);const c=this.c,T=ring.map(q=>this.T(W(...q)));c.save();c.beginPath();c.rect(-9999,-9999,29999,29999);T.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.closePath();c.clip('evenodd');f0.call(this,n,W);c.restore();this.within(this.D.parts[n].sil[0],W,()=>this.line(ring,W,7,'#1a1512'));};
  try{this.armDraw1(a,cur,p,...r);}finally{this.part=f0;}}
 armDraw1(a,cur,p,...r){if(a.bis&&p.biscuit===false)return;
  // on the way between lap and mouth the biscuit turns in his fingers a little at a time (it used to flip in one frame: ChatGPT, 2 Jan)
  const b={biscN:[[392,872],24,0],biscE:[[528,452],-44,1]}[a.part],L=p.to==='eat'?(p.pose==='lap'||!p.pose?p.u||0:1):p.pose==='eat'?(p.to==='lap'?1-(p.u||0):1):0;
  const w=b?(b[2]?1-sm(L,.16,.8):sm(L,0,.16)):0;if(!b||w<.002)return super.armDraw(a,cur,p,...r);const f0=this.part,A=b[1]*w;this.part=function(n,W){return f0.call(this,n,n===a.part?(x,y)=>W(...rot([x,y],b[0],A)):W);};try{super.armDraw(a,cur,p,...r);}finally{this.part=f0;}}
}
const jamesStool=()=>new JamesStool();
module.exports={jamesStool,JamesStool};
