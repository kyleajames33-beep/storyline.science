// Jayden crouching behind the tank in his blanket, facing right, near hand on his knee, far fist holds the blanket shut (Episode 3). parts: build_jaycrouch.py
// pose: crouch. looks: awake (as drawn), tired. p.sway: the blanket. the near hand stays on the knee; arm.N.{x,y} lifts it a little. soles y 1375 (near) 1335 (far), middle x 460
const {Plus,sm,cl}=require('../twinplus'),{faceAt}=require('./jayface');
const M=[[1.3145,.0167,112.6],[-.0167,1.3145,-10.4]],N={S:[370,680],E:[225,820],W:[455,850]};
const f=faceAt(M,{neckPart:'neck',neckTo:90,under:[[[598,480],[650,500],[730,556],[690,585],[640,640],[600,540]],'#ac603e']});
class JayCrouch extends Plus{constructor(){super({art:'jaycrouch',mid:460,sole:1375,hip:[440,1000],top:600,breath:6,waist:[760,930],body:['torso',{cloth:'fold'},{cloth:'wrapT'}],
 cloth:(S,p,bd)=>{const k=cl(p.sway||0,-1.4,1.4);return(x,y)=>{const b=bd(x,y),w=sm(y,720,1200)*sm(x,420,200);return[b[0]+k*24*w,b[1]-Math.abs(k)*4*w];};},
 behind(S,p,bd){S.part('wrapB',S.g.cloth(S,p,bd));},
 front(S){for(const n of['shorts','legF','legN'])S.part(n,S.still);},
 heads:{awake:f.awake,tired:f.tired},
 poses:{crouch:{headLate:true,mid:[{fixed:'armF'}],front:[{k:'N',part:'armN',...N,plant:true},{cloth:'wrapS'}]}}});}
}
const jayCrouch=()=>new JayCrouch();
module.exports={jayCrouch,JayCrouch};
