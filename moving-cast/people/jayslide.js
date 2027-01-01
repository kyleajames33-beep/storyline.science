// Jayden on the ground with his back against the door, knees up, arms on his knees (Episode 4, scene 10). parts: build_jayslide.py (jay-slide.png). looks to the RIGHT, his back is at x 185 on the left: put a wall or door there (S.back in metres: 0.31 left of the middle)
// one pose: sit. both hands stay on the knees (plant), elbows give when he breathes or leans
// p.slide 0..1: the last bit of sliding down the door: 1 = his back and seat are 130 units (12 cm) higher, feet already out, knees lower. 0 = sitting
// the lids hang a little, as drawn (p.wake 0..1 opens them fully: night talk .3, fright 1)
// soles y 1234 (near), 1195 (far), seat y 1188, x 220..530. middle x 480
const {Plus,limb,rot,sm,cl,mix,ang,len,cos,sin,R}=require('../twinplus'),{legLimb}=require('./r3legs');const LID='#c77c4e',LN='#8a4a2c';
const N={k:'N',part:'armN',S:[262,560],E:[330,672],W:[590,690],plant:true,flat:1},F={k:'F',part:'armF',S:[510,548],E:[730,606],W:[884,650],plant:true,flat:1};
const LEG={N:{S:[330,1060],E:[505,760],W:[640,1060]},F:{S:[520,1060],E:[765,700],W:[860,1030]}};
const kn=(A,Y)=>{const H=[A.S[0],A.S[1]+Y],l1=len(A.S,A.E),l2=len(A.E,A.W),D=len(H,A.W),sg=-1,a=ang(H,A.W)*R+sg*Math.acos(cl((l1*l1+D*D-l2*l2)/(2*l1*D),-1,1));return{S:H,E:[H[0]+cos(a)*l1,H[1]+sin(a)*l1],W:A.W,h:-(ang([H[0]+cos(a)*l1,H[1]+sin(a)*l1],A.W)-ang(A.E,A.W))};};
const front={part:'head',neck:[372,440],neckTo:100,neckPart:'neck',lid0:.36,under:[[[338,380],[400,410],[444,440],[440,480],[432,530],[360,470]],'#ac603e'],lidCol:LID,
 eyes:{N:{k:'N',pc:[430,288],pr:[12,17],pk:[15,9],lw:6.6,rim:3.8,hi:0,flick:[-4,3,3,0]},F:{k:'F',pc:[521,277],pr:[9,15],pk:[9,7],lw:6,rim:3.4,hi:0,flick:[0,2,2,0]}},
 brows:[['browN',[416,224],-1],['browF',[518,208],1]],mouth:{L:[484,387],R:[517,381],h:36,lw:5.4,bow:12,sag:9,lip:LN},lines:[]};
class JaySlide extends Plus{constructor(){super({art:'jayslide',mid:480,sole:1234,hip:[300,1060],top:560,breath:6,lowTo:60,waist:[820,1020],body:'torso',
 legs(S,p){S.part('legF',S.lf);},heads:{front},poses:{sit:{back:[F],mid:[{stat:'shorts'},{stat:'legN'}],front:[N],headLate:false}}});this.mu=1149;this.back=.257;}
 draw(c,p,T,s){const S=this,q=p.slide||0,Y=-130*q;front.lid0=.36*(1-(p.wake||0));const st=(x,y)=>[x,y];if(!q){S.lf=S.ln_=S.sh=st;return super.draw(c,{...p,pose:'sit'},T,s);}
  const n=kn(LEG.N,Y),f=kn(LEG.F,Y),up=(x,y)=>[x,y+Y],a=p.arm||{},kN=[n.E[0]-LEG.N.E[0],n.E[1]-LEG.N.E[1]],kF=[f.E[0]-LEG.F.E[0],f.E[1]-LEG.F.E[1]];
  const o={ew:80,sew:[-90,-20],fd:[.3,1],fz:[-60,10]};S.ln_=legLimb(LEG.N,n,up,o);S.lf=legLimb(LEG.F,f,up,o);S.sh=(x,y)=>{const u=up(x,y),l=S.ln_(x,y),d=[(LEG.N.E[0]-LEG.N.S[0])/347,(LEG.N.E[1]-LEG.N.S[1])/347],w=sm((x-300)*d[0]+(y-1060)*d[1],0,170);return[mix(u[0],l[0],w),mix(u[1],l[1],w)];};
  return super.draw(c,{...p,pose:'sit',y:(p.y||0)+Y,arm:{N:{...(a.N||{}),x:((a.N||{}).x||0)+kN[0],y:((a.N||{}).y||0)+kN[1]-Y},F:{...(a.F||{}),x:((a.F||{}).x||0)+kF[0],y:((a.F||{}).y||0)+kF[1]-Y}}},T,s);}
 armDraw(a,cur,p,bd,e,sw){if(a.stat){this.part(a.stat,a.stat==='legN'?this.ln_:this.sh);return;}super.armDraw(a,cur,p,bd,e,sw);}}
const jaySlide=()=>new JaySlide();
module.exports={jaySlide,JaySlide};
