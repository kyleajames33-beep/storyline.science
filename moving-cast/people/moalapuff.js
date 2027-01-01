// Doctor Moala out of breath, near hand on her knee, far thumb up with a round bandaid on it, facing LEFT (Episode 4, scene 3). parts: build_moalapuff.py
// pose: puff. {...puff(t)} gives p for the breathing (chest, breath, head, sway of the stethoscope, lips); add face and eyes. looks: front, the lips stand a little open as she breathes, she can talk too
// soles y 1505 (near), 1490 (far), middle x 530. feet and the hand on the knee never move. p.sway: degrees of the hanging stethoscope. p.arm.F:{u -12..8, f -15..15}
const {Crew,sp,rot,sin,sm}=require('./crewplus');const {LN}=require('./moaladesk');const LIP={up:'#aa6542',low:'#bb6e50',hu:8,hl:14};
const N={k:'N',part:'armN',S:[612,462],E:[634,676],W:[688,886],plant:true},F={k:'F',part:'armF',S:[338,458],E:[272,652],W:[212,556],hw:[-2,-1],tr:[.05,.45],pw:220},FS={...F,part:'slF',with:true,w:0};
const front={part:'head',back:'pony',backTo:[300,410],neck:[470,345],neckTo:90,neckPart:'neck',under:[[[392,398],[470,325],[484,335],[486,390],[450,470],[420,430]],'#aa6542'],lidCol:'#bd7a50',
 eyes:{N:{k:'N',pc:[392,238],pr:[8.6,12.4],pk:[14,8],iris:'#48271b',lw:7.4,rim:3.6,flick:[-1,2,8,-3]},F:{k:'F',pc:[313,225],pr:[7.2,12],pk:[9,7],iris:'#48271b',lw:6.8,rim:3.6,flick:[-3,0,0,2]}},brows:[['browN',[410,178],1],['browF',[322,160],-1]],
 mouth:{L:[317,334],R:[355,336],h:30,bow:9,lw:5,pk:.4,lips:LIP},
 lines:[[[[383,215],[391,205],[402,202],[417,208],[428,221]],2.8,LN],[[[308,200],[321,193],[334,203]],2.8,LN],[[[382,259],[398,271],[420,269]],2.4,LN],[[[303,247],[316,254],[329,251]],2.4,LN]]};
const puff=(t,v=1.25)=>{const a=t*v*2*Math.PI,q=.5+.5*sin(a),b=sin(a-.5);return{breath:1.1*q,chest:1.5*b,head:-1.2*sin(a-.9),sway:2.6*sin(a-1.5),face:{open:.16+.24*(1-q),wide:-.4}};};
class MoalaPuff extends Crew{constructor(){super({art:'moalapuff',mid:530,sole:1505,hip:[700,720],top:420,breath:12,mu:1065,body:'torso',
 // the body leans forward from the hip: what is near the neck moves most
 bodyFn(S,p){const X=p.x||0,Y=p.y||0,br=p.breath||0,ch=p.chest||0;return(x,y)=>{const t=(-(x-700)*.64-(y-700)*.77)/400,w=sm(t,.02,.95),q=rot([x,y],[700,720],ch*w);return[q[0]+X*w-br*3*w,q[1]+Y*w-br*12*w];};},
 legs(S){for(const n of['shoeF','legF','shoeN','legN'])S.part(n,S.still);},
 overBody(S,p,bd){const a=p.sway||0;S.part('steth',(x,y)=>{const q=rot([x,y],[392,402],a*sm(y,400,560));return bd(...q);});},
 heads:{front},poses:{puff:{mid:[F,FS],front:[N]}}});}}
const moalaPuff=()=>new MoalaPuff();
module.exports={moalaPuff,MoalaPuff,puff};
