// Jayden standing, turned to the LEFT (dir 1 = left), spitting in his right hand (Episode 4, the deal). parts: build_jayspit.py
// pose: spit. cheeks full, mouth as drawn. p.drops 0..1 the spit on its way. p.arm.F.u/.f moves the hand a little. soles y 1612 (near), 1560 (far), middle x 500
const {Plus,sp,rot,sm,cl,mix}=require('../twinplus');const LID='#c77c4e',LN='#8a4a2c';
const A={k:'F',part:'armS',S:[440,590],E:[300,720],W:[322,540],sew:[-40,10]},L={k:'N',part:'armL',S:[640,540],E:[676,745],W:[712,920]};
const front={part:'head',neck:[560,420],neckTo:90,neckPart:'neck',under:[[[512,440],[560,380],[578,362],[588,408],[560,450],[516,480]],'#ac603e'],lidCol:LID,
 eyes:{N:{k:'N',pc:[480,322],pr:[11,11.5],pk:[13,11],lw:7,rim:4,hi:0,flick:[-1,3,2,2]},F:{k:'F',pc:[402,334],pr:[9.5,11],pk:[8,11],lw:6.6,rim:4,hi:0,flick:[-2,2,0,3]}},
 brows:[['browN',[470,293],1],['browF',[390,302],-1]],mouth:null};
class JaySpit extends Plus{constructor(){super({art:'jayspit',mu:985,mid:500,sole:1612,hip:[540,880],top:500,breath:7,lowTo:160,body:'torso',
 legs(S,p,lo){S.part('legR',S.still);S.part('legL',S.still);S.part('shorts',lo);},
 heads:{front},poses:{spit:{back:[],front:[A,L]}}});
 this.onTop=(S,p)=>{const d=p.drops||0;if(d<=0||d>=1)return;const hd=S.head,h=S.held.F;if(!h)return;const a=hd(412,436),b=h(408,496);for(const [o,k]of[[0,1],[.22,.8]]){const u=d*1.25-o;if(u<=0||u>=1)continue;const x=mix(a[0],b[0],u),y=mix(a[1],b[1],u*u*.6+u*.4),g=7.5*k,Q=[[x,y-g*1.9],[x+g*.75,y-g*.2],[x+g*.8,y+g*.5],[x,y+g*1.1],[x-g*.8,y+g*.5],[x-g*.75,y-g*.2]],I=(x,y)=>[x,y];S.poly(sp(Q.concat([Q[0]])),I,'#f4f3ee');S.line(sp(Q.concat([Q[0]])),I,4.5,'#1a1512');}};}}
const jaySpit=()=>new JaySpit();
module.exports={jaySpit,JaySpit};
