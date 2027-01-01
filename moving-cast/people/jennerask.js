// Doctor Jenner under the apple tree, his three-cornered hat in both hands, looking up to the right at James (Episode 4, scene 9: "May I?"). parts: build_jennerask.py
// one pose: ask. look: up. head 0 = as drawn, up; head 6..14 = he looks down at his hat (give gaze [.2,.9]). p.arm.N.x/y moves hat and both hands together
// soles y 1482 (near), 1466 (far), middle x 470. mu 865 (1.69 m). hips, knees, feet, coat as in jenner2; steps as in jennercarry (stand N 165)
const {Plus,sm}=require('../twinplus'),K=require('./r2kit'),{skirts}=require('./jenner2');const LID='#e0a06d',LN='#a2643c';
const LEG={N:{S:[430,870],E:[369,1080],W:[290,1330]},F:{S:[540,870],E:[547,1090],W:[545,1318]}},J=K.joints(LEG,{N:[416,1470],F:[690,1450]},{N:[236,1448],F:[466,1440]},{N:165,F:0});
const N={k:'N',S:[290,450],E:[250,645],W:[425,660],plant:true};
const head={part:'head',neck:[440,290],neckTo:50,neckPart:'neck',back:'bow',backTo:[250,370],under:[[[396,262],[496,275],[494,306],[440,302],[396,290]],'#cd8655'],lidCol:LID,
 eyes:{N:{k:'N',pc:[454,156],pr:[9.5,12.5],pk:[9,10],lw:5.6,rim:2.4,hi:1,flick:[0,2,0,2]},F:{k:'F',pc:[506.5,131],pr:[6.8,10.5],pk:[4.5,6],lw:5,rim:2.2,hi:1,flick:[0,1,0,1]}},
 mouth:{L:[477,220],R:[537,211],h:32,lw:5,bow:14,sag:9,lip:'#cd8655'},brows:[['browN',[431,112],-1],['browF',[486,92],1]],
 lines:[[[[434,128],[443,122],[453,122],[461,127]],2.8,LN],[[[493,110],[500,105],[508,107]],2.4,LN],[[[440,178],[453,184],[465,180]],2.4,'#cd8655'],[[[484,200],[474,212],[470,222],[471,231]],3.2,LN],[[[512,235],[524,236],[534,229]],2.4,'#cd8655']]};
const SK=skirts({LEG,hem:1090,top:750});
class JennerAsk extends Plus{constructor(){super({art:'jennerask',mid:470,sole:1482,hip:[480,880],top:420,breath:4,lowTo:160,
 legs(S,p){const L=S.lg=K.legs(LEG)(S,p),c=SK(S,p,S.body);S.part('tailB',c.B);S.part('legF',L.F);S.part('brF',L.F);S.part('legN',L.N);S.part('brN',L.N);},
 cloth:SK,heads:{up:head},body:['vest',{cloth:'coatF'},{cloth:'coatN'},'crav'],poses:{ask:{back:[],front:[{...N,part:'hat',w:1},{...N,part:'armN'}]}}});this.mu=865;this.J=J;}
 part(n,W){if(W&&W===this.cloth&&W.N)W=n==='coatF'?W.F:W.N;super.part(n,W);}
}
const jennerAsk=()=>new JennerAsk();
module.exports={jennerAsk,JennerAsk};
