// Jayden on a chair, writing his name with his right hand, the other arm bare on the table (Episode 4, scene 14: he signs). parts: build_jaysign.py (jay-sign.png). looks down to the RIGHT
// THE TABLE AND THE PAPER ARE NOT IN THE DRAWING: both hands lie at y 800 (drawing units), that is the table top = .61 m over the floor (sole 1508, mu 1149). draw the table after the legs: p.table=(S,W)=>{...} is called after legs and chair, before arms and body (W = drawing units)
// one pose: sign. arm N holds the pencil (plant): p.arm.N.{x,y} writes, x -40..60, y -40..15; the point of the pencil as drawn is at 553,799: S.tip gives where it is now (drawing units). p.pencil:false = without. arm F lies on the table (plant)
// p.chair:false leaves the chair out. soles y 1508 (near), 1478 (far), seat y 1000. middle x 470. chest -2..1.5
const {Plus,limb,rot,ang}=require('../twinplus'),{pencil}=require('./r3legs');const LID='#c77c4e',LN='#8a4a2c';
const N={k:'N',part:'armN',S:[290,510],E:[236,770],W:[420,764],plant:true},F={k:'F',part:'armF',S:[548,530],E:[600,736],W:[742,746],plant:true},TIP=[553,799],END=[403,640];
const front={part:'head',neck:[440,410],neckTo:90,neckPart:'neck',under:[[[402,352],[424,390],[470,436],[468,470],[440,460],[396,410]],'#ac603e'],lidCol:LID,
 eyes:{N:{k:'N',pc:[509,331],pr:[13,15],pk:[12,12],lw:7,rim:3.8,hi:0,flick:[0,3,0,3]},F:{k:'F',pc:[586,337],pr:[9,13],pk:[6,11],lw:6,rim:3.6,hi:0,flick:[0,2,0,2]}},
 brows:[['browN',[518,268],-1],['browF',[609,278],1]],mouth:{L:[500,397],R:[546,410],h:38,lw:5.4,bow:15,sag:10,lip:LN},lines:[]};
class JaySign extends Plus{constructor(){super({art:'jaysign',mid:470,sole:1508,hip:[330,900],top:540,breath:6,lowTo:60,waist:[780,900],body:'torso',
 legs(S,p){if(p.chair!==false)S.part('chair',S.still);S.part('shorts',S.still);S.part('legF',S.still);S.part('legN',S.still);if(p.table)p.table(S,S.still);},heads:{front},poses:{sign:{back:[F],front:[N],headLate:false}}});this.mu=1149;}
 draw(c,p,T,s){return super.draw(c,{...p,pose:'sign'},T,s);}
 armDraw(a,cur,p,bd,e,sw){if(a.k==='N'){const fn=limb(a,this.now('N',p,bd,e),bd,a);const q0=fn(470,742),q1=fn(506,742),h=ang(q0,q1),R0=(x,y)=>rot([x,y],[470,742],h,q0);this.tip=R0(...TIP);if(p.pencil!==false)pencil(this,R0,TIP,END,1.22);}super.armDraw(a,cur,p,bd,e,sw);}}
const jaySign=()=>new JaySign();
module.exports={jaySign,JaySign};
