// the boy on the bentwood chair in his sailor suit, pointing his spoon at somebody's bowl (Episode 3, scene 1). parts: build_boy.py. pose point
// the chair is a piece of its own: p.chair:false leaves it out. chair feet at y 1450..1500, his feet hang in the air (y 1290 and 1350). he wags the spoon with p.arm.F {u,f}; p.swing {A,B}: his legs swing (degrees, -5..5)
const {Person,sp,eyes,rot}=require('../rgtwin');
const A='boy',EE=eyes(A,{N:'N',F:'F'},{rest:.4,lw:6.4,rim:5,N:{flick:[0,1,0,1],shutBow:.12},F:{flick:[0,1,0,1],shutBow:.12}});
const boy=()=>new Person({art:A,mid:640,sole:1500,hip:[640,850],top:470,breath:7,low:[],body:'torso',
 legs(S,p,W){const st=(x,y)=>[x+(p.x||0),y+(p.y||0)],q=p.swing||{};if(p.chair!==false)S.part('chair',st);for(const [k,n,o] of[['A','legA',[330,880]],['B','legB',[440,930]]])S.part(n,(u,v)=>st(...rot([u,v],o,(q[k]||0))));S.part('low',st);},
 heads:{side:{part:'head',neck:[600,430],neckTo:50,neckPart:'neck',under:[[[540,426],[600,406],[630,372],[652,410],[656,440],[620,480],[600,488],[532,484],[556,468]],'#e8a37c'],eyes:EE,brows:[['browN',[542,190],1],['browF',[462,192],-1]],mouth:{L:[443,331],R:[526,326],h:62,bow:17,lw:5.4,lip:'#d9916b'},
  before(S,W,f){if((f.smile??0)>.2)S.line(sp([[515,322],[526,326],[534,340]]),W,3,'#cf8560');}}},
 poses:{point:{back:[{k:'F',part:'armF',S:[480,510],E:[330,470],W:[210,410],ew:40,sew:[-20,70],lim:{u:[-8,8],f:[-14,14]}}],front:[{k:'N',part:'armN',S:[724,570],E:[750,770],W:[610,810],lim:{u:[-2,2],f:[-3,3]}}]}}});
module.exports={boy};
