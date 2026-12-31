// Mary leaning in with the carving fork (Episode 3, Soper scene). parts: build_maryfork.py. poses: down (both arms hang, fork in the near hand), up (fork up, far hand flat on the table), lean (fork down, hand on the table)
const {Twin,sp}=require('../twin');
const TB={k:'F',part:'tableF',S:[690,470],E:[740,690],W:[790,900]},DF={k:'F',part:'downF',S:[690,470],E:[710,710],W:[740,900]};
const maryFork=()=>new Twin({art:'maryfork',mid:480,sole:1500,hip:[500,740],top:450,low:['low'],body:'torso',
 legs(S,p,W){S.part('bootN',W);S.part('bootF',W);},
 heads:{side:{part:'head',neck:[560,420],neckPart:'neck',under:[[[528,410],[560,420],[640,460],[648,470],[616,484],[600,526],[560,482]],'#e8a37c'],eyes:{N:{k:'N',pc:[640,340],pr:[9,11],pk:[9,8],lw:6.4,rim:4,flick:[-6,1,1,3]},F:{k:'F',pc:[694,340],pr:[8,10],pk:[6,7],lw:6,rim:4}},brows:[['browN',[628,302],-1],['browF',[696,300],1]],mouth:{L:[644,420],R:[684,414],h:30,bow:14,lw:5,lip:'#d98f6c'},
  before(S,W,f){S.line(sp([[608,318],[628,308],[650,320]]),W,3,'#d98f6c');S.line(sp([[684,352],[692,362],[697,374],[695,386],[684,392]]),W,5);}}},
 poses:{down:{back:[DF],front:[{k:'N',part:'downN',S:[395,475],E:[345,690],W:[300,930]}]},
  up:{back:[TB],front:[{k:'N',part:'forkH',S:[390,470],E:[320,675],W:[470,688],w:1},{k:'N',part:'forkS',with:true,S:[390,470],E:[320,675],W:[470,688],w:0}]},
  lean:{back:[TB],front:[{k:'N',part:'downN',S:[395,475],E:[345,690],W:[300,930]}]}}});
module.exports={maryFork};
