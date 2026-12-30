// Mary standing (Episode 3). parts: build_marystand.py. poses: hang, folded, hips (more to come). looks: front
const {Twin,sp,sin,cos}=require('../twin');
const N={S:[330,440],E:[296,660],W:[300,845]},F={S:[662,440],E:[730,640],W:[784,830]};
const eyes={N:{k:'N',pc:[520,235],pr:[9,11],pk:[10,8],lw:6.4,rim:4,flick:[-4,1,1,3]},F:{k:'F',pc:[591,235],pr:[8.4,10.6],pk:[8,8],lw:6,rim:4,flick:[-1,3,3,1]}};
const mary=()=>new Twin({art:'marystand',mid:500,sole:1500,hip:[520,690],top:420,low:['low'],body:'torso',
 legs(S,p,W){S.part('bootN',W);S.part('bootF',W);},
 heads:{front:{part:'head',neck:[500,356],neckPart:'neck',under:[[[452,350],[500,372],[560,372],[558,410],[553,452],[520,418],[480,392]],'#e8a37c'],eyes,brows:[['browN',[515,186],-1],['browF',[600,192],1]],mouth:{L:[521,298],R:[588,302],h:32,bow:15,lw:5,lip:'#d98f6c'},
  before(S,W,f){S.line(sp([[508,207],[520,203],[532,207]]),W,3,'#d98f6c');S.line(sp([[584,208],[592,205],[600,208]]),W,3,'#d98f6c');S.line(sp([[577,202],[571,220],[573,238],[582,251]]),W,4.6);}}},
 poses:{hang:{front:[{k:'N',part:'armN',...N}],back:[{k:'F',part:'armF',...F}]},
  folded:{front:[{k:'N',part:'folded',both:{N:{S:[340,440],E:[400,610],W:[640,510]},F:{S:[655,440],E:[730,600],W:[450,530]}}}]},
  hips:{front:[{k:'N',part:'hipN',S:[345,450],E:[190,560],W:[330,700]},{k:'F',part:'hipF',S:[650,450],E:[810,570],W:[690,710]}]}}});
module.exports={mary};
