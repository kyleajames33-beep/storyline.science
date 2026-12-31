// old Mary at the cottage window, one hand on the glass (Episode 3, scene 12). big drawing that ends at y 1330: the window sill or wall has to stand in front of that edge. palm at (1000,720). parts: build_maryold.py. pose glass
const {Person,sp,eyes}=require('../rgtwin');
const A='maryold',EE=eyes(A,{N:'N',F:'F'},{rest:.5,lw:8,rim:4,N:{pr:[10,15],flick:[-5,4,5,-5],shutBow:.12},F:{pr:[7.6,13],flick:[-3,2,7,-6],shutBow:.16}});
const maryOld=()=>new Person({art:A,mid:480,sole:1330,hip:[480,1240],top:740,breath:9,body:'torso',low:['low'],
 heads:{side:{part:'head',neck:[440,620],neckTo:90,neckPart:'neck',under:[[[366,540],[410,520],[560,600],[530,640],[512,684],[440,668],[356,630]],'#e8a37c'],eyes:EE,brows:[['browN',[540,306],-1],['browF',[632,274],1]],mouth:{L:[574,494],R:[664,489],h:42,bow:13,lw:7,lip:'#cf8a64'},
  before(S,W,f){const c='#c98460';S.line(sp([[514,340],[526,322],[546,310],[562,310],[570,326]]),W,3.4,c);S.line(sp([[522,392],[540,406],[560,408],[578,398],[584,378]]),W,3.4,c);S.line(sp([[614,322],[622,308],[636,304],[646,314]]),W,3,c);S.line(sp([[616,300],[614,322],[618,346],[630,364],[648,378],[668,384]]),W,5.4);}}},
 poses:{glass:{back:[{k:'F',part:'armF',S:[640,820],E:[785,1110],W:[975,810],ew:60,sew:[-40,90],lim:{u:[-5,5],f:[-8,8]}}],front:[{k:'N',part:'armN',S:[215,820],E:[200,1080],W:[200,1300],lim:{u:[-3,3],f:[-3,3]}}]}}});
module.exports={maryOld};
