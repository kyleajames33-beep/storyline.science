// Jayden on a step, chin in his hand, the other hand hanging over his knee (Episode 4, scene 10 at night, "...Cool."). parts: build_jaystepchin.py (jay-stepchin.png). looks to the LEFT
// one pose: chin. the elbow stands on the knee, the hand is glued to the cheek: when the head turns or nods (p.head -5..6, p.hx, p.hy -8..8) the forearm goes with it. chest -2..2, breath
// the lids hang half as drawn (p.wake 0..1 opens them). soles y 1492 (right foot), 1438 (left). he sits at y 1040 (seat, x 560..850). middle x 480
const {Plus,limb,rot,ang}=require('../twinplus');const LID='#c77c4e',LN='#8a4a2c';
const F={k:'F',part:'armF',S:[376,560],E:[236,770],W:[420,870],plant:true},N={k:'N',part:'armN',S:[690,520],E:[632,800],W:[500,548],nk:true,ew:50,sew:[-70,40]};
const front={part:'head',neck:[560,470],neckTo:80,neckPart:'neck',lid0:.5,lidCol:LID,
 eyes:{N:{k:'N',pc:[461,360],pr:[12.4,17],pk:[18,8],lw:6.6,rim:4,hi:0,flick:[-4,1,5,0]},F:{k:'F',pc:[361,358],pr:[10.4,16.5],pk:[11,8],lw:6.4,rim:3.8,hi:0,flick:[-5,1,2,0]}},
 brows:[['browN',[458,296],1],['browF',[345,302],-1]],mouth:{L:[389,464],R:[426,467],h:38,lw:6,bow:13,sag:10,lip:LN},lines:[]};
class JayStepChin extends Plus{constructor(){super({art:'jaystepchin',mid:480,sole:1492,hip:[690,920],top:520,breath:6,lowTo:40,waist:[760,900],body:'torso',
 legs(S){S.part('legF',S.still);S.part('shorts',S.still);},heads:{front},poses:{chin:{back:[F],mid:[{stat:'legN'}],front:[N],headLate:false}}});this.mu=1275;}
 draw(c,p,T,s){front.lid0=.5*(1-(p.wake||0));return super.draw(c,{...p,pose:'chin'},T,s);}
 now(k,p,bd,e){if(k!=='N')return super.now(k,p,bd,e);const S=this,m=(p.arm||{}).N||{},X=p.x||0,Y=p.y||0,Sh=S.body(...N.S),E=[N.E[0]+X,N.E[1]+Y],W=S.head(...N.W),d=S.head(N.W[0]+100,N.W[1]),hr=ang(W,d);return{S:Sh,E,W:[W[0]+(m.x||0),W[1]+(m.y||0)],h:hr-(ang(E,W)-ang(N.E,N.W))+(m.h||0)};}
 armDraw(a,cur,p,bd,e,sw){if(a.stat){this.part(a.stat,this.still);return;}super.armDraw(a,cur,p,bd,e,sw);}}
const jayStepChin=()=>new JayStepChin();
module.exports={jayStepChin,JayStepChin};
