// Mary in the laundry (Episode 3, scene 12): near arm hangs down into the tub (a tub has to stand in front of her fist: fist at 280,900..970), far hand held out, palm up, for the coins. parts: build_marylaundry.py. pose pay
// a coin lies on the palm at about (845,590): S.held.F(845,590) gives where that is now
const {Person,sp,eyes,fold,crease}=require('../rgtwin'),{boots,rot2}=require('./maryhat');
const A='marylaundry',EE=eyes(A,{N:'N',F:'F'},{rest:.5,lw:7,N:{pr:[7.4,8],flick:[-6,-4,8,2],shutBow:.1},F:{pr:[6.8,7.6],flick:[-2,-2,16,2],shutBow:.1}});
const maryLaundry=()=>new Person({art:A,also:{rot2},mid:370,sole:1505,hip:[390,670],top:400,body:'torso',low:['back','low'],legs:boots({bootN:['bootN',[244,1350]],bootF:['bootF',[436,1350]]}),
 heads:{down:{part:'head',neck:[400,366],neckTo:70,neckPart:'neck',under:[[[350,300],[438,374],[426,398],[432,440],[426,456],[402,432],[356,374],[340,346]],'#e8a37c'],eyes:EE,brows:[['browN',[456,218],-1],['browF',[528,228],1]],mouth:{L:[444,341],R:[484,340],h:30,bow:12,lw:5,lip:'#d98f6c'},
  before(S,W,f){S.line(sp([[434,243],[442,235],[453,233],[467,237],[472,252]]),W,3,'#d98f6c');S.line(sp([[493,258],[498,248],[508,239],[519,237]]),W,3,'#d98f6c');}}},
 poses:{pay:{back:[{k:'F',part:'armF',S:[520,430],E:[570,620],W:[740,610],ew:30,lim:{u:[-7,5],f:[-10,12]}}],front:[{k:'N',part:'armN',S:[230,430],E:[222,660],W:[268,860]}]}}});
module.exports={maryLaundry};
