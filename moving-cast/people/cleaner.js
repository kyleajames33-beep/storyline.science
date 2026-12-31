// the hospital cleaner leaning on her mop (Episode 3, scene 12). parts: build_cleaner.py. pose lean. her usual look is half-lidded: face.lid .42; lid 0 = wide-open eyes
// both hands stay on the mop, the mop stands on the floor at (590,1490): p.mop turns it there (degrees, -3..3) and her hands go with it. p.arm.N {x,y} moves the hands a little. laugh(t): chest, head and mouth for laughing at time t
const {Person,sp,eyes,rot}=require('../rgtwin'),{boots,rot2}=require('./maryhat');
const A='cleaner',EE=eyes(A,{N:'N',F:'F'},{rest:.35,lw:5.6,rim:4.2,N:{flick:[-5,2,3,-1],shutBow:.14},F:{flick:[0,1,8,-1],shutBow:.14}});
class Cleaner extends Person{armDraw(a,cur,p,bd,e,sw){const S=this,m=(p.arm||{}).N||{},M=(x,y)=>{const r=rot([x,y],[590,1490],p.mop||0);return[r[0]+(p.x||0),r[1]+(p.y||0)];},W=(x,y)=>{const b=bd(x,y),h=M(x,y),g=Math.min(1,1.25*Math.exp(-((x-585)**2/(2*120**2)+(y-520)**2/(2*120**2))));return[b[0]+(h[0]+(m.x||0)-b[0])*g,b[1]+(h[1]+(m.y||0)-b[1])*g];};S.part('mop',M);S.part('arms',W);S.held.N=S.held.F=W;}}
const laugh=(t,k=1)=>{const a=t*2*Math.PI*3.4;return{chest:-1.2*k+.5*k*Math.sin(a),breath:.6*k*Math.sin(a+.6),head:-3*k+1.1*k*Math.sin(a+1),open:k*(.62+.22*Math.sin(a))};};
const cleaner=()=>new Cleaner({art:A,also:{rot2},mid:310,sole:1505,hip:[480,680],top:380,breath:7,body:'torso',low:['low'],legs:boots({bootA:['bootA',[206,1370]],bootB:['bootB',[362,1380]]}),
 heads:{side:{part:'head',neck:[530,320],neckTo:80,neckPart:'neck',under:[[[472,308],[506,270],[590,326],[578,352],[566,396],[546,410],[496,364]],'#e8a37c'],eyes:EE,brows:[['browN',[590,112],-1],['browF',[650,110],1]],mouth:{L:[590,240],R:[666,247],h:48,bow:15,lw:4.8,lip:'#d9916b'},
  before(S,W,f){const c='#cf8560';S.line(sp([[575,158],[582,142],[597,133],[612,137],[622,150]]),W,2.8,c);S.line(sp([[642,150],[647,137],[656,134],[664,144]]),W,2.8,c);S.line(sp([[598,206],[608,205],[617,199]]),W,2.6,c);S.line([[556,185],[573,182]],W,2.4,c);S.line(sp([[556,202],[564,195],[573,193]]),W,2.4,c);if((f.smile??0)>.2)S.line(sp([[580,247],[588,237],[602,230]]),W,2.8,c);}}},
 poses:{lean:{front:[{k:'N',part:'arms',S:[330,430],E:[390,660],W:[570,470]},{k:'F',S:[700,430],E:[720,670],W:[570,540]}]}}});
const base=Cleaner.prototype.armDraw;Cleaner.prototype.armDraw=function(a,...r){if(a.part)base.call(this,a,...r);};
module.exports={cleaner,laugh};
