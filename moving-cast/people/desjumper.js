// Des with a folded jumper on his arms, facing LEFT (Episode 4, scene 5: he comes out of the copper door with it). parts: build_desfour.py, his own face for this side
// pose: jumper (both hands under it; p.hold={x,y,a} moves jumper and hands, x -30..30, y -40..12. p.jumper:false = given away, then cut). look: front (talks)
// soles y 1560 (near), 1545 (far), middle x 480. hips and knees: people/desup.js
const {DesUp,desface}=require('./desup');
const face=desface({eyes:{N:{k:'N',pc:[503.5,239],pr:[8.4,12],pk:[13,9],lw:6.4,flick:[-2,2,3,3],under:0,rim:3.6},F:{k:'F',pc:[449.5,229],pr:[6.8,11.4],pk:[7,8],lw:5.8,flick:[-2,3,2,1],under:0,rim:3.6}},
 thin:[[[495,254],[501,264],[517,270]],[[531,264],[539,260]],[[533,290],[539,299],[538,308]],[[449,192],[456,189],[463,191]],[[499,200],[515,193],[533,198]]],
 bridge:[[476,191],[475,208],[470,225],[461,240],[448,248],[428,253]],m:{L:[414,332],R:[474,340],h:38,jaw:14,line:[[424,343],[433,347],[442,347],[450,345]]},tash:{n:'tash',c:[448,312],w:88},nose:'nose',brows:[['browN',[534,186],1],['browF',[462,170],-1]]});
const N={k:'N',part:'armN',S:[636,500],E:[640,706],W:[440,752],plant:true,grip:true},F={k:'F',part:'handF',S:[370,500],E:[330,680],W:[250,744],plant:true,grip:true};
class DesJumper extends DesUp{constructor(){super({art:'desjumper',mid:480,sole:1560,hip:[490,790],top:470,mu:858,jaw:{head:{y0:344,y1:392,x0:540,x1:470,h:14}},
 heads:{front:{part:'head',neck:[520,395],neckTo:110,neckPart:'neck',under:[[[470,386],[540,320],[546,372],[530,410],[490,480],[478,430]],'#cd7955'],face}},
 poses:{jumper:{hold:{c:[340,660],k:.6},back:[{fixed:'slF'}],mid:[{obj:'jumper',hide:(n,p)=>p.jumper===false},{...F,w:1}],front:[N]}}},
 {LEG:{F:{S:[430,840],E:[425,1120],W:[420,1340]},N:{S:[548,840],E:[578,1130],W:[590,1345]}},bend:-1,order:['N','F'],split:[470,510],seat:[880,1000]});}}
const desJumper=()=>new DesJumper();
module.exports={desJumper,DesJumper};
