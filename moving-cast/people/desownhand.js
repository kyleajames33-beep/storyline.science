// Des looks at his own hand, three small round scars on it, facing RIGHT (Episode 4, scene 11). parts: build_desfour.py. head: the standing Des's
// poses: own (far hand up before his face, the scars to us; p.arm={F:{u,f,h}}: u -4..20, f -8..20, turn the hand with h -12..12) | hang (both arms hang). hang <-> own good at every u (0.4 s). looks: hat (talks; to look at the hand face.gaze [1,.35]), down, bare
// soles y 1650 (near), 1635 (far), middle x 430. hips and knees: people/desup.js
const {DesUp,headOn}=require('./desup');
const N={k:'N',part:'armN',S:[300,560],E:[256,790],W:[252,940]},F={k:'F',part:'armF',S:[548,560],E:[640,668],W:[688,470],hw:[20,50]};
const M=[[.9977,-.0146,.45],[.0146,.9977,-1.12]],Mh=[[.9977,-.0146,4],[.0146,.9977,-8]],HO=headOn(M),m=([x,y])=>[Mh[0][0]*x+Mh[0][1]*y+Mh[0][2],Mh[1][0]*x+Mh[1][1]*y+Mh[1][2]];
class DesOwnHand extends DesUp{constructor(){super({art:'desownhand',mid:430,sole:1650,hip:[440,830],top:500,mu:833,...HO,borrow:[...HO.borrow,{from:'desstand',M:Mh,parts:{hangF:'hangF'}}],
 poses:{own:{look:'hat',sw:.45,way:{F:-1},back:[F],front:[N]},hang:{look:'hat',sw:.55,way:{F:1},back:[{k:'F',part:'hangF',S:m([552,560]),E:m([582,765]),W:m([606,915])}],front:[N]}}},
 {LEG:{N:{S:[368,880],E:[345,1215],W:[336,1430]},F:{S:[504,880],E:[522,1205],W:[524,1420]}},bend:1,split:[420,465],seat:[920,1060]});}}
const desOwnHand=()=>new DesOwnHand();
module.exports={desOwnHand,DesOwnHand};
