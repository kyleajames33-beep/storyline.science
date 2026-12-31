// Mary standing (Episode 3). parts: build_marystand.py. poses: hang, folded, hips (more to come). looks: front
const {Twin,sp,sin,cos}=require('../twin');
const N={S:[330,440],E:[296,660],W:[300,845]},F={S:[662,440],E:[730,640],W:[784,830]};
const eyes={N:{k:'N',pc:[520,235],pr:[9,11],pk:[10,8],lw:6.4,rim:4,flick:[-4,1,1,3]},F:{k:'F',pc:[591,235],pr:[8.4,10.6],pk:[8,8],lw:6,rim:4,flick:[-1,3,3,1]}};
const mary=()=>new Twin({art:'marystand',mid:500,sole:1500,hip:[520,690],top:420,low:['low'],body:'torso',
 legs(S,p,W){S.part('bootN',W);S.part('bootF',W);},
 heads:{front:{part:'head',neck:[500,356],neckPart:'neck',under:[[[452,350],[500,372],[560,372],[558,410],[553,452],[520,418],[480,392]],'#e8a37c'],eyes,brows:[['browN',[515,186],-1],['browF',[600,192],1]],mouth:{L:[521,298],R:[588,302],h:32,bow:15,lw:5,lip:'#d98f6c'},
  before(S,W,f){S.line(sp([[508,207],[520,203],[532,207]]),W,3,'#d98f6c');S.line(sp([[584,208],[592,205],[600,208]]),W,3,'#d98f6c');S.line(sp([[577,202],[571,220],[573,238],[582,251]]),W,4.6);}},
  down:{part:'headD',neck:[536,370],neckPart:'neck',under:[[[452,350],[500,372],[560,372],[558,410],[553,452],[520,418],[480,392]],'#e8a37c'],eyes:{N:{k:'ND',pc:[564,274],pr:[10,11],pk:[9,8],lw:6.4,rim:4,flick:[-4,-2,4,2]},F:{k:'FD',pc:[631,288],pr:[9,10],pk:[7,7],lw:6,rim:4,flick:[-1,3,3,0]}},brows:[['browND',[570,222],-1],['browFD',[650,248],1]],mouth:{L:[545,330],R:[602,352],h:32,bow:14,lw:5,lip:'#d98f6c'},
   before(S,W,f){S.line(sp([[548,247],[566,241],[586,247]]),W,3,'#d98f6c');S.line(sp([[620,270],[632,262],[646,264]]),W,3,'#d98f6c');S.line(sp([[618,262],[612,280],[614,296],[622,310]]),W,4.4);}},
  smell:{part:'headK',neck:[506,376],neckPart:'neck',under:[[[452,350],[500,372],[560,372],[558,410],[553,452],[520,418],[480,392]],'#e8a37c'],eyes:{},brows:[['browNK',[536,216],-1],['browFK',[616,238],1]],mouth:{L:[518,328],R:[570,346],h:24,bow:16,lw:5,lip:'#d98f6c'},
   before(S,W,f){S.line(sp([[504,262],[512,250],[530,243],[546,250],[548,270]]),W,3,'#d98f6c');S.line(sp([[584,272],[592,260],[606,256],[612,272]]),W,3,'#d98f6c');S.line(sp([[497,267],[508,278],[524,284],[540,285],[550,283]]),W,6.4);S.line(sp([[584,291],[596,297],[608,299],[620,297]]),W,6);}}},
 turn:{'front>down':[8,16,9],'front>smell':[-14,18,11],'down>smell':[-22,2,2]},
 poses:{hang:{front:[{k:'N',part:'armN',...N}],back:[{k:'F',part:'armF',...F}]},
  folded:{front:[{k:'N',part:'folded',both:{N:{S:[340,440],E:[400,610],W:[640,510]},F:{S:[655,440],E:[730,600],W:[450,530]}}}]},
  hips:{front:[{k:'N',part:'hipN',S:[345,450],E:[190,560],W:[330,700]},{k:'F',part:'hipF',S:[650,450],E:[810,570],W:[690,710]}]},
  peel:{back:[{k:'F',part:'sleeveF',with:true,S:[662,440],E:[730,640],W:[784,830],w:0},{k:'F',part:'peelFh',S:[658,440],E:[700,668],W:[720,620],w:1}],front:[{k:'N',part:['peelN','knife','knifeH'],S:[345,450],E:[320,620],W:[540,565]}]},
  smell:{back:[{k:'F',part:'armF',...F}],front:[{k:'N',part:'smellN',S:[345,450],E:[420,600],W:[620,460]}],headFirst:true},
  serve:{back:[{k:'F',part:'serveF',S:[645,460],E:[715,590],W:[755,440]}],front:[{k:'N',part:'serveN',S:[345,450],E:[270,600],W:[420,645]}]}}});
module.exports={mary};
