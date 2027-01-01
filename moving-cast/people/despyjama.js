// Des in striped pyjamas and slippers, with a torch, facing RIGHT, leaning back a little (Episode 4, scene 16). parts: build_despyjama.py. head: the standing Des's
// poses: torch (the torch pointed ahead, near hand spread; p.arm.F={u -4..10, f -8..14} swings the beam) | sorry (the torch hangs down). torch <-> sorry good at every u, 0.5 s
// M.beam() after draw: {at:[x,y], dir: degrees} on the screen, the middle of the lens and where the light goes
// looks: hat (talks; shocked: face.open 1, brow .8), down, bare, blow. soles y 1520 (near), 1490 (far), middle x 480. hips, knees: p.x, p.y up to 22, p.foot:{N:[dx,dy,turn],F:[..]} up to 50 along, 40 up
const {Crew,legs2,ang}=require('./crewplus'),{headOn}=require('./desup');
const LEG={N:{S:[478,905],E:[436,1108],W:[290,1372]},F:{S:[655,905],E:[762,1072],W:[690,1372]}};
const N={k:'N',part:'armN',S:[322,560],E:[222,688],W:[202,846],ew:50},U={k:'F',S:[566,540],E:[646,690],W:[724,606],stiff:['torchU','fingU'],hw:[0,20]},D={k:'F',S:[586,540],E:[672,668],W:[756,814],stiff:['torchD','fingD']};
class DesPyjama extends Crew{constructor(){super({art:'despyjama',mid:480,sole:1520,hip:[540,870],top:500,breath:8,lowTo:60,mu:885,body:'torso',...headOn([[1.017,.306,-184.2],[-.306,1.017,148.72]]),
 legs(S,p){const q=legs2(S,p,LEG,{bendAll:1,ew:70,sew:[-20,60]});for(const k of['F','N']){S.part('foot'+k,q[k]);S.part('leg'+k,q[k]);}},
 poses:{torch:{sw:.5,back:[{...U,part:['torchU','upF','fingU']}],front:[N]},sorry:{sw:.5,back:[{...D,part:['torchD','dnF','fingD']}],front:[N]}}});}
 beam(){const up=this.cur==='torch',f=this.hand.F,a=this.T(f(...(up?[820,545]:[806,960]))),b=this.T(f(...(up?[929,484]:[816,1097])));return{at:b,dir:ang(a,b)};}}
const desPyjama=()=>new DesPyjama();
module.exports={desPyjama,DesPyjama};
