// James on the three-legged stool from the other side of the hut, facing LEFT at dir 1, looking up, one sleeve rolled right up, the biscuit in that hand, the other hand on his knee, feet hanging (Episode 4, batch 2). parts: build_jamesfront.py
// everything as in jamesstool.js: same size at the same m, x of gaze, p.x, p.chest, p.head plus = forward (here: to the left). one pose: lap. p.leg:{N,F} swings a hanging leg from the knee (degrees)
// the parts are traced mirrored (they then lie on jamesstool's) and turned back in draw(). stool legs stand at y 1632, middle x 478, seat top y 1000
const {Plus,rot,sm}=require('../twinplus'),{faceAt}=require('./james');
const N={k:'N',part:'armN',S:[345,500],E:[330,735],W:[440,880],plant:true},J={S:[588,520],E:[634,695],W:[704,794],plant:true},F=(part,o)=>({k:'F',part,...J,...o}),R={rigid:true};
const UP=faceAt([[1,0,0],[0,1,0]],{neck:[478,383],neckTo:100,neckPart:'neck',under:[[[441,360],[523,370],[516,438],[482,460],[437,430]],'#c5794d'],
 eyes:{N:{k:'N',pc:[511,253],pr:[12,18],pk:[14,10],lw:6.6,rim:4.2,hi:1,flick:[0,2,0,2]},F:{k:'F',pc:[592,239],pr:[9,18],pk:[8,9],lw:6,rim:4,hi:1,flick:[0,2,0,2]}},mouth:{L:[545,337],R:[598,331],h:36,lw:5.4,bow:14,sag:9,lip:'#d98f5f'},brows:[['browN',[501,200],-1],['browF',[588,194],1]]});
const MID=478;
class JamesFront extends Plus{constructor(){super({art:'jamesfront',mid:MID,sole:1632,hip:[420,900],top:480,breath:6,waist:[640,840],lowTo:40,body:'torso',
 legs(S,p){const q=p.leg||{};if(p.stool!==false)S.part('stool',S.still);S.part('legF',(x,y)=>{const r=rot([x,y],[687,1078],(q.F||0)*sm(y,1048,1138));return S.still(r[0],r[1]);});},
 heads:{up:UP},
 // both thighs lie over the hem of the shirt
 overBody(S,p){const q=p.leg||{};S.part('brF',S.still);S.part('legN',(x,y)=>{const r=rot([x,y],[513,1085],(q.N||0)*sm(y,1055,1145));return S.still(r[0],r[1]);});S.part('brN',S.still);},
 poses:{lap:{back:[F('armF')],mid:[F('thumb',R),F('bisc',R),F('fing',R)],front:[N]}}});this.mu=1280;}
 // the hand with the biscuit lies on his thigh: it goes with the seat (p.arm.F.x/.y moves it, the arm follows), never with the chest
 armDraw(a,cur,p,...r){if(!a.rigid)return super.armDraw(a,cur,p,...r);const m=(p.arm||{}).F||{};this.part(a.part,(x,y)=>this.still(x+(m.x||0),y+(m.y||0)));}
 // p.arched: the round friendly brows of his other drawings instead of the straight ones of this one
 faceDraw(H,W,f){return super.faceDraw(this.p.arched?{...H,brows:[['browNa',[500,197],-1],['browFa',[583,189],1]]}:H,W,f);}
 draw(c,p,T,s){return super.draw(c,p,q=>T([2*MID-q[0],q[1]]),s);}
}
const jamesFront=()=>new JamesFront();
module.exports={jamesFront,JamesFront};
