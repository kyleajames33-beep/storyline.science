// Jayden sitting on the upside-down flowerpot, facing LEFT, the form on his knee (Episode 4). parts: build_jaypot.py (jay-pot.png and its twins)
// poses: write (near hand holds the paper, far hand the pencil; arm.F.{x,y} writes). looks: down (reads), ...  soles y 1490 (near), 1415 (far), middle x 560, pot top y 1000
// J.pot(c,T,s) the pot alone, before he sits down. p.pot:false leaves it out
const {Plus,sp,rot,sm,cl}=require('../twinplus');const LID='#c77c4e',LN='#8a4a2c';
const WF={k:'F',part:'armF',S:[448,530],E:[452,742],W:[335,695]},WN={k:'N',part:'armN',S:[735,505],E:[748,800],W:[470,815],plant:true};
const OF={k:'F',part:'openF',S:[448,530],E:[440,742],W:[275,715]},ON={k:'N',part:'openN',S:[735,505],E:[752,790],W:[545,790]};
const PC=[[262,718],[281,531]];
const down={part:'head',neck:[566,425],neckTo:110,neckPart:'neck',under:[[[508,470],[560,410],[606,405],[575,480],[537,548],[515,520]],'#ac603e'],lidCol:LID,
 eyes:{N:{k:'N',pc:[452,343],pr:[12,13.6],pk:[9,7],lw:6.2,rim:3.6,hi:0,flick:[0,2,0,2]},F:{k:'F',pc:[375,349],pr:[10,12],pk:[5,6],lw:5.6,rim:3.2,hi:0,flick:[0,2,0,2]}},
 brows:[['browN',[450,290],1],['browF',[356,300],-1]],mouth:{L:[414,433],R:[456,433],h:30,lw:5,bow:13,sag:9,lip:LN},lines:[]};
const up={part:'headU',neck:[572,428],neckTo:110,neckPart:'neckU',under:[[[480,452],[520,418],[560,380],[606,405],[575,480],[537,548],[515,520]],'#ac603e'],lidCol:LID,
 eyes:{N:{k:'NU',pc:[456,310],pr:[11,15.5],pk:[13,6],lw:6.2,rim:3.6,hi:0,flick:[0,2,0,2]},F:{k:'FU',pc:[372,312],pr:[8.4,14.5],pk:[7,6],lw:5.6,rim:3.2,hi:0,flick:[0,2,0,2]}},
 brows:[['browNU',[456,271],1],['browFU',[366,270],-1]],mouth:{L:[398,406],R:[441,409],h:30,lw:5,bow:13,sag:9,lip:LN},lines:[]};
class JayPot extends Plus{constructor(){super({art:'jaypot',mid:560,sole:1490,hip:[720,900],top:480,breath:6,waist:[640,830],lowTo:40,body:'torso',
 legs(S,p){const W=S.still;/* between his far arm and his shirt one sees shirt, not the wall */if(p.pose==='write')S.poly([[462,660],[520,690],[540,790],[500,806],[430,800],[440,740]],S.body,'#585c6c');if(p.pot!==false)S.part('pot',W);S.part('shoeF',W);S.part('legF',W);S.part('shorts',S.low);S.part('shoeN',W);S.part('legN',W);},
 turn:{'down>up':[26,-22,8]},heads:{down,up},
 poses:{open:{sw:.4,headLate:true,back:[OF],front:[ON]},write:{back:[WF],mid:[{fixed:'paper'}],front:[WN],headLate:true}}});}
 armDraw(a,cur,p,bd,e,sw){if(a.fixed==='paper'){const k=p.paper;if(k===false)return;this.part('paper',(x,y)=>[x+(p.x||0),y+(p.y||0)]);return;}super.armDraw(a,cur,p,bd,e,sw);if(a.part==='armF'&&p.pencil!==false)this.pencil(this.held.F);}
 pencil(W,[a,b]=PC){const S=this,L=Math.hypot(b[0]-a[0],b[1]-a[1]),u=[(b[0]-a[0])/L,(b[1]-a[1])/L],n=[-u[1],u[0]],q=(d,o)=>[a[0]+u[0]*d+n[0]*o,a[1]+u[1]*d+n[1]*o],P=(...l)=>l.map(v=>q(...v));
  S.poly(P([-3,0],[32,-13],[L,-13.5],[L+9,-8],[L+11,0],[L+9,8],[L,13.5],[32,13]),W,'#1a1512');S.poly(P([30,-8],[L-38,-8.5],[L-38,8.5],[30,8]),W,'#eda23f');S.poly(P([30,3],[L-38,3],[L-38,8.5],[30,8]),W,'#cf8430');S.poly(P([5,0],[28,-7.5],[28,7.5]),W,'#e0ab78');S.poly(P([-1,0],[11,-3.6],[11,3.6]),W,'#2b211c');S.poly(P([L-34,-8.5],[L-16,-8.5],[L-16,8.5],[L-34,8.5]),W,'#d8d3cc');S.line(P([L-25,-8],[L-25,8]),W,2.6,'#6d6763');S.poly(P([L-12,-8.5],[L,-8.5],[L+6,-4],[L+6,4],[L,8.5],[L-12,8.5]),W,'#dd7c6c');}
 potAlone(c,T,s){this.set(c,T,s);this.part('pot',(x,y)=>[x,y]);}
}
const jayPot=()=>new JayPot();
module.exports={jayPot,JayPot};
