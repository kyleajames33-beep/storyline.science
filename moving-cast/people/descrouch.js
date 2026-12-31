// Des crouching behind the tank, eyes wide (Episode 3). parts: build_descrouch.py. sole y 1442 (near), 1402 (far), middle x 460
// pose: crouch (one hand on his knee, the other hanging between his knees). look: wide (face.gaze [1,0] = as drawn)
const {Twin3,sp,rot}=require('./ep3twin'),desface=require('./desface');
const FC={eyes:{N:{k:'N',pc:[765,410],pr:[11.5,16.5],pk:[19,16],lw:7,rim:7,ring:7,under:0,flick:[0,3,0,3],shut:[[729,412],[744,426],[764,430],[784,424],[797,409]]},F:{k:'F',pc:[846,402],pr:[9,15],pk:[11,14],lw:7,rim:7,ring:7,under:0,flick:[0,3,0,3],shut:[[828,408],[836,418],[847,420],[858,410]]}},thin:[[[697,418],[706,418],[715,422]],[[698,430],[707,427],[717,427]],[[724,447],[740,460],[760,464],[778,456],[787,447]],[[782,475],[784,464],[794,458],[806,462]],[[686,524],[682,508],[688,492],[702,478]],[[594,436],[597,422],[610,418],[622,426],[631,440],[620,444],[622,452],[627,458]]],
 m:{L:[768,548],R:[828,540],h:36,jaw:14,w:5.5,col:'#1a1512',line:[[784,558],[798,553],[813,551],[828,551]]},tash:{n:'tash',c:[800,520],w:110},brows:[['browN',[742,328],-1],['browF',[850,310],1]]};
const f0=desface(FC),face=(S,H,W,f)=>{f0(S,H,W,{smile:.2,...f});const l=f.lid||0;};
const desCrouch=()=>new Twin3({art:'descrouch',mid:460,sole:1442,hip:[300,850],top:560,breath:8,low:['low'],body:'torso',jaw:{head:{y0:556,y1:612,x0:690,x1:760,h:14}},
 legs(S,p,W){const I=(x,y)=>[x+(p.x||0),y+(p.y||0)];S.part('bootF',I);S.part('bootN',I);},
 heads:{wide:{part:'head',neck:[640,540],neckTo:120,neckPart:'neck',under:[[[528,540],[600,530],[640,500],[720,570],[690,584],[620,600],[540,650]],'#fbad79'],face}},
 poses:{crouch:{plant:{N:1},back:[{k:'F',part:'armFs',S:[612,650],E:[698,845],W:[600,945]},{k:'F',part:'armF',with:true,S:[612,650],E:[698,845],W:[600,945]}],front:[{k:'N',part:['armN','armNs'],S:[380,565],E:[80,695],W:[205,865]}]}}});
module.exports={desCrouch};
