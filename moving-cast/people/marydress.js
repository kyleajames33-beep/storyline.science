// Mary in the black dress, hands folded in front of her (Episode 3). parts: build_marydress.py. pose fold
const {Person,sp,eyes,fold,crease}=require('../rgtwin'),{boots,rot2}=require('./maryhat');
const A='marydress',EE=eyes(A,{N:'N',F:'F'},{pr:[9,11.4],rest:.4});
const maryDress=()=>new Person({art:A,also:{rot2},mid:480,sole:1505,hip:[530,665],top:410,body:'torso',low:['low'],legs:boots({bootN:['bootN',[390,1350]],bootF:['bootF',[585,1350]]}),
 heads:{side:{part:'head',neck:[500,356],neckTo:50,neckPart:'neck',under:[[[438,300],[550,354],[540,380],[532,388],[500,378],[460,360],[438,342]],'#e8a37c'],eyes:EE,brows:[['browN',[522,190],-1],['browF',[594,190],1]],mouth:{L:[530,310],R:[578,308],h:32,bow:13,lw:5,lip:'#d98f6c'},
  before(S,W,f){fold(S,W,'N');fold(S,W,'F',{w:.3});crease(S,W,[[574,202],[568,218],[568,234],[576,248],[586,256],[591,264]]);}}},
 poses:{fold:{front:[{k:'N',bothBack:'armF',part:'armN',both:{N:{S:[380,450],E:[380,660],W:[540,800]},F:{S:[640,470],E:[690,640],W:[630,800]}},lim:{x:[-8,8],y:[-12,12]}}]}}});
module.exports={maryDress};
