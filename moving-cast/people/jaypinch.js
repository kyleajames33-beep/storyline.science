// Jayden shows with finger and thumb how big the needle is (Episode 4, scene 7). parts: build_jaypinch.py (jay-pinch.png). looks to the LEFT
// poses: pinch (the only drawn one). p.gap -1..1: the space between finger and thumb. 0 as drawn (34 units, about 4 cm), -1 the tips touch, 1 twice as far. finger and thumb bend, the hand stays
// arm F (left) is the one that shows: u -30..15, f -35..25 (plus = the hand comes down to the left). arm N (right) hangs: u -12..20, f -20..12
// stands: p.x -35..35, p.y 0..25, the feet stay, the knees give; p.foot as in jayrest. soles y 1600 (right foot), 1582 (left). middle x 440
const {Plus,limb,rot,sm}=require('../twinplus'),{standLegs}=require('./r3legs');const LID='#c77c4e',LN='#8a4a2c';
const F={k:'F',part:'armF',S:[408,600],E:[256,686],W:[206,552],ew:34},N={k:'N',part:'armN',S:[618,590],E:[686,790],W:[700,956]};
const LEG={F:{part:'legF',S:[398,950],E:[358,1196],W:[320,1432],fd:[-.3,1],fz:[-50,5]},N:{part:'legN',S:[592,950],E:[620,1196],W:[648,1434],fd:[0,1],fz:[-50,5]}};
// finger and thumb
const pinch=g=>(x,y)=>{if(x<172&&y<462){const w=sm(x,168,112)*(x>132?1-sm(y,447,461):1);return w?rot([x,y],[162,430],g*12.5*w):[x,y];}if(x<172&&y>474){const w=sm(x,168,112)*(x>136?sm(y,488,500):1);return w?rot([x,y],[166,524],-g*12*w):[x,y];}return[x,y];};
const front={part:'head',neck:[524,478],neckTo:90,neckPart:'neck',under:[[[556,430],[520,458],[470,482],[474,505],[500,520],[552,480]],'#ac603e'],lidCol:LID,
 eyes:{N:{k:'N',pc:[479,338],pr:[11.6,18.5],pk:[15,9],lw:6.4,rim:3.8,hi:0,flick:[0,2,0,2]},F:{k:'F',pc:[397,326],pr:[7.6,17],pk:[6,7],lw:6,rim:3.4,hi:0,flick:[0,2,0,2]}},
 brows:[['browN',[484,294],1],['browF',[402,258],-1]],mouth:{L:[398,425],R:[443,431],h:36,lw:5.4,bow:13,sag:9,lip:LN},lines:[]};
class JayPinch extends Plus{constructor(){super({art:'jaypinch',mid:440,sole:1600,hip:[494,950],top:590,breath:7,lowTo:130,body:'torso',
 legs:standLegs(LEG,{shorts:'shorts',sy:[930,1050],sx:[530,470]}),heads:{front},poses:{pinch:{back:[F],front:[N],headLate:true}}});this.mu=1056;}
 armDraw(a,cur,p,bd,e,sw){if(a.k!=='F'||!p.gap)return super.armDraw(a,cur,p,bd,e,sw);const S=this,J=S.now('F',p,bd,e),fn=limb(a,J,bd,a),g=pinch(p.gap);S.held.F=fn;S.part(a.part,(x,y)=>fn(...g(x,y)));}}
const jayPinch=()=>new JayPinch();
module.exports={jayPinch,JayPinch};
