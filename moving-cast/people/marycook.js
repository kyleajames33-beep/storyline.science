// Mary, older, from behind, in the hospital kitchen of 1915 (Episode 3, scene 12): looks back over her shoulder, wooden spoon in the raised hand. parts: build_marycook.py. pose stir. a pot has to stand on her right: rim at about y 640, middle x 830
// stir(t,k): p.arm for time t in seconds, k 1 stirring .. 0 stopped
const {Person,sp,eyes,crease,fold}=require('../rgtwin'),{boots,rot2}=require('./maryhat');
const A='marycook',EE=eyes(A,{N:'N',F:'F'},{rest:.4,N:{pr:[8,11],flick:[0,0,5,-3]},F:{pr:[7.4,11],flick:[-5,-2,0,0]}});
const stir=(t,k=1)=>{const a=t*2*Math.PI*.8;return{F:{x:15*k*Math.sin(a),y:9*k*Math.cos(a),u:0,f:2*k*Math.sin(a+.6)}};};
const maryCook=()=>new Person({art:A,also:{rot2},mid:490,sole:1498,hip:[480,630],top:400,body:[],low:['low'],legs:boots({bootN:['bootN',[364,1348]],bootF:['bootF',[572,1348]]}),
 heads:{back:{part:'head',neck:[480,350],eyes:EE,brows:[['browN',[478,190],1],['browF',[392,176],-1]],mouth:{L:[394,300],R:[446,306],h:32,bow:13,lw:5,lip:'#d98f6c'},
  before(S,W,f){fold(S,W,'N');fold(S,W,'F',{w:.3});const c='#d98f6c';S.line(sp([[418,143],[436,146],[454,143],[470,148]]),W,2.8,c);S.line(sp([[412,151],[432,153],[450,158],[468,159]]),W,2.8,c);S.line(sp([[398,254],[406,250],[411,240]]),W,4.6);}}},
 poses:{stir:{front:[{k:'N',part:'armN',S:[350,430],E:[290,640],W:[205,830],lim:{u:[-6,6],f:[-10,10]}},{k:'F',part:'armF',S:[620,440],E:[650,650],W:[745,540],lim:{u:[-5,5],f:[-8,8]}},{k:'T',both:{},part:'torso'}]}}});
module.exports={maryCook,stir};
