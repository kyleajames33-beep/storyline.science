// Mary standing (Episode 3). parts: build_marystand.py. poses: hang, folded, hips, peel (knife and peach), smell (peach at her nose), serve (big spoon, two fingers up), wipe and wipe2 (hands down her apron). looks: front, down, smell, hat (straw hat; goes with every pose)
const {Person,sp,eyes:EY,fold}=require('../rgtwin');
const N={S:[330,440],E:[296,660],W:[300,845]},F={S:[662,440],E:[730,640],W:[784,830]};
const F_='marystand',EF=EY(F_,{N:'N',F:'F'},{pr:[9,11.4]}),ED=EY(F_,{N:'ND',F:'FD'},{pr:[9.4,11.4],rest:.45}),EH=EY(F_,{N:'NH',F:'FH'},{pr:[8.6,11.2]}),U=[[[452,350],[500,372],[560,372],[558,410],[553,452],[520,418],[480,392]],'#e8a37c'];
const mary=()=>new Person({art:'marystand',mid:500,sole:1500,hip:[520,690],top:420,low:['low'],body:'torso',
 legs(S,p,W){S.part('bootN',W);S.part('bootF',W);},
 heads:{front:{part:'head',neck:[500,356],neckPart:'neck',under:U,eyes:EF,brows:[['browN',[515,186],-1],['browF',[600,192],1]],mouth:{L:[521,298],R:[588,302],h:32,bow:15,lw:5,lip:'#d98f6c'},
  before(S,W,f){fold(S,W,'N');fold(S,W,'F',{w:.3,at:.4});S.line(sp([[576,202],[570,218],[571,236],[582,250],[592,258],[597,266]]),W,4.4);}},
  // the straw hat (mary-hat.png): the same body, so it goes with every pose
  hat:{part:'headH',neck:[498,352],neckPart:'neck',under:U,eyes:EH,brows:[['browNH',[514,186],-1],['browFH',[590,182],1]],mouth:{L:[534,304],R:[587,300],h:32,bow:13,lw:5,lip:'#d98f6c'},
  before(S,W,f){fold(S,W,'NH');fold(S,W,'FH',{w:.3,at:.4});S.line(sp([[573,196],[568,212],[570,230],[580,243],[590,250],[595,258]]),W,4.4);}},
  down:{part:'headD',neck:[536,370],neckPart:'neck',under:[[[452,350],[500,372],[560,372],[558,410],[553,452],[520,418],[480,392]],'#e8a37c'],eyes:ED,brows:[['browND',[570,222],-1],['browFD',[650,248],1]],mouth:{L:[545,330],R:[602,352],h:32,bow:14,lw:5,lip:'#d98f6c'},
   before(S,W,f){fold(S,W,'ND');fold(S,W,'FD',{w:.3,tilt:-3});S.line(sp([[622,258],[613,276],[613,294],[622,306],[628,314]]),W,4.4);}},
  smell:{part:'headK',neck:[506,376],neckPart:'neck',under:[[[452,350],[500,372],[560,372],[558,410],[553,452],[520,418],[480,392]],'#e8a37c'],eyes:{},brows:[['browNK',[536,216],-1],['browFK',[616,238],1]],mouth:{L:[518,328],R:[570,346],h:24,bow:16,lw:5,lip:'#d98f6c'},
   before(S,W,f){S.line(sp([[504,262],[512,250],[530,243],[546,250],[548,270]]),W,3,'#d98f6c');S.line(sp([[584,272],[592,260],[606,256],[612,272]]),W,3,'#d98f6c');S.line(sp([[497,267],[508,278],[524,284],[540,285],[550,283]]),W,6.4);S.line(sp([[584,291],[596,297],[608,299],[620,297]]),W,6);}}},
 turn:{'front>down':[8,16,9],'front>smell':[-14,18,11],'down>smell':[-22,2,2]},
 poses:{hang:{front:[{k:'N',part:'armN',...N}],back:[{k:'F',part:'armF',...F}]},
  folded:{front:[{k:'N',bothBack:'foldSh',part:'folded',both:{N:{S:[340,440],E:[400,610],W:[640,510]},F:{S:[655,440],E:[730,600],W:[450,530]}}}]},
  hips:{body:'torsoH',low:['lowH'],front:[{k:'N',part:'hipN',S:[340,440],E:[205,560],W:[345,700]},{k:'F',part:'hipF',S:[655,440],E:[775,560],W:[690,690]}]},
  // both hands down her apron: wipe (high) and wipe2 (low). wipe her hands: pose:'wipe', to:'wipe2', u going 0 1 0 1
  wipe:{front:[{k:'N',part:'wipeN',S:[340,440],E:[272,600],W:[446,830]},{k:'F',part:'wipeF',S:[655,440],E:[790,592],W:[704,800]}]},
  wipe2:{front:[{k:'N',part:'wip2N',S:[340,440],E:[320,690],W:[432,930]},{k:'F',part:'wip2F',S:[655,440],E:[718,690],W:[690,925]}]},
  peel:{back:[{k:'F',part:'sleeveF',with:true,S:[662,440],E:[730,640],W:[784,830],w:0},{k:'F',part:'peelFh',S:[658,440],E:[700,668],W:[720,620],w:1}],front:[{k:'N',part:['peelN','knife','knifeH'],S:[345,450],E:[320,620],W:[540,565]}]},
  smell:{back:[{k:'F',part:'armF',...F}],front:[{k:'N',part:'smellN',S:[345,450],E:[420,600],W:[620,460]}],headFirst:true},
  serve:{back:[{k:'F',part:'serveF',S:[645,460],E:[715,590],W:[755,440]}],front:[{k:'N',part:'serveN',S:[345,450],E:[270,600],W:[420,645]}]}}});
module.exports={mary};
