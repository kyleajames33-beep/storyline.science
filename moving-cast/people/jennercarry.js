// Doctor Jenner walks to the right with the small knife lying across both open hands, held like a full cup (Episode 4, scene 9). parts: build_jennercarry.py
// one pose: carry. look: down (at the knife; head -12 and gaze [.7,-.3] = he looks up at somebody). the hands and the knife stay level and bob much less than he does. p.arm.N.x/y moves both hands together
// soles y 1478 (near), 1463 (far), middle x 470. mu 865 (1.69 m). as drawn he is in the middle of a step: near foot behind
// steps: w=walker(p,0,paces('N',0,1200,190,.5,.62),.5) from r2kit.js, w.dress2(p,t) (no arms). small slow steps: 150 to 200 units, .55 to .7 s each. standing still without p.foot = as drawn
const {Plus,sm}=require('../twinplus'),{faceAt}=require('./jenner'),K=require('./r2kit'),{skirts}=require('./jenner2');const LID='#e0a06d',LN='#a2643c';
const LEG={N:{S:[420,870],E:[359,1075],W:[272,1325]},F:{S:[530,870],E:[537,1088],W:[534,1320]}},J=K.joints(LEG,{N:[392,1465],F:[712,1450]},{N:[215,1445],F:[485,1440]},{N:165,F:0});
const N={k:'N',part:'armN',S:[345,440],E:[338,645],W:[545,655],plant:true},F={k:'F',part:['armF'],S:[580,425],E:[580,600],W:[650,595],plant:true};
const head={part:'head',neck:[450,300],neckTo:50,neckPart:'neck',back:'bow',backTo:[220,340],under:[[[432,250],[500,310],[500,326],[450,310]],'#cd8655'],lidCol:LID,
 eyes:{N:{k:'N',pc:[545,216],pr:[9,12],pk:[9,10],lw:5.4,rim:2.6,hi:1,flick:[0,2,0,2]},F:{k:'F',pc:[599,218],pr:[6.6,11],pk:[4,8],lw:5,rim:2.2,hi:1,flick:[0,2,0,2]}},
 mouth:{L:[524,294],R:[564,300],h:28,lw:5,bow:10,sag:8,lip:'#cd8655'},brows:[['browN',[545,184],-1],['browF',[610,191],1]],
 lines:[[[[530,202],[538,197],[548,195],[561,199]],3,LN],[[[529,242],[540,246],[552,242]],2.4,'#cd8655'],[[[538,311],[548,313],[557,310]],2.4,'#cd8655']]};
const BL=[[723,623.5],[750,622.8],[772,627],[752,632.8],[723,634]];
const SK=skirts({LEG,hem:1080,top:740});
class JennerCarry extends Plus{constructor(){super({art:'jennercarry',mid:470,sole:1478,hip:[475,880],top:420,breath:3,lowTo:160,
 legs(S,p){const L=S.lg=K.legs(LEG)(S,p),c=SK(S,p,S.body);S.part('tailB',c.B);S.part('legF',L.F);S.part('brF',L.F);S.part('legN',L.N);S.part('brN',L.N);},
 cloth:SK,heads:{down:head},body:['vest',{cloth:'coatF'},{cloth:'coatN'},'crav'],poses:{carry:{back:[F],front:[N]}}});this.mu=865;this.J=J;}
 // hands: go along with him, take only a third of his ups and downs
 now(k,p,bd,e){const q=(p.arm||{}).N||{};return super.now(k,{...p,arm:{[k]:{x:q.x||0,y:(q.y||0)-(p.y||0)*.66}}},bd,e);}
 armDraw(a,...r){super.armDraw(a,...r);if(a.k!=='N')return;const S=this,W=S.held.N;S.part('knife',W);S.poly(BL,W,'#c6c9cc');S.line([[727,628],[764,627.5]],W,1.6,'#eef0f1');S.line(BL,W,2.8);}
 part(n,W){if(W&&W===this.cloth&&W.N)W=n==='coatF'?W.F:W.N;super.part(n,W);}
}
const jennerCarry=()=>new JennerCarry();
module.exports={jennerCarry,JennerCarry};
