// James sitting in the wheelbarrow, facing right, a biscuit in the near hand, feet over the front corner (Episode 4, scenes 6 and 7). parts: build_jamesbarrow.py
// poses: knee (far hand on his knee) | point (far arm points to the right) | hand (far hand held out to shake, palm to us). look: front. p.biscuit:false = it is gone. p.leg:{N,F} moves a foot a little (degrees, ±5)
// legs of the barrow on y 965 (near), 900 (far), wheel on y 1015; middle x 745; mu 966. barrowAlone(c,T,s): the barrow without him. p.barrow:false leaves it out
const {Solo,dots,sp,rot,sm,cl}=require('./r1group');
const H={tilt:3,gaze:[.9,-.05],part:'head',neckPart:'neck',neck:[628,278],neckTo:70,lidCol:'#ee9f68',before:dots([[627,222,2.8],[640,221,2.9],[653,220,2.7],[663,216,1.7],[634,232,2.8],[649,229,2.2],[662,225,1.7],[719,207,1.3],[722,202,1.3],[723,215,1.1],[728,210,1.1]]),
 under:[[[604,262],[664,284],[660,310],[640,330],[606,300]],'#c5794d'],eyes:{N:{k:'N',pc:[649,187],pr:[9,13.4],pk:[11,7],lw:5,ring:3.2,rim:3,hi:1},F:{k:'F',pc:[702,176],pr:[7.2,13],pk:[8,6],lw:4.6,ring:2.8,rim:2.8,hi:1}},
 mouth:{L:[671,242],R:[712,238],h:27,lw:4.2,bow:10,sag:7,lip:'#d98f5f'},brows:[['bN',[636,146],-1],['bF',[694,130],1]]};
const N={k:'N',part:'armN',S:[545,352],E:[545,530],W:[662,410]},BI={...N,part:'bisc',bis:true};
const KN={k:'F',part:'armF',S:[706,362],E:[800,412],W:[905,402],plant:true},PO={k:'F',part:'armP',S:[700,346],E:[845,343],W:[1005,338]},HA={k:'F',part:'armH',S:[700,346],E:[845,343],W:[995,338]};
class JamesBarrow extends Solo{constructor(){super({art:'jamesbarrow',mid:745,sole:965,mu:966,u:.755,hip:[610,560],top:340,breath:4,waist:[420,540],lowTo:60,body:'torso',
 legs(S,p){const q=p.leg||{};if(p.barrow!==false)S.part('barrow',S.still);S.part('legF',(x,y)=>rot([x,y],[980,545],(q.F||0)*sm(y,560,640)));S.part('brF',S.still);},
 heads:{front:H},
 overBody(S,p){const q=p.leg||{};S.part('legN',(x,y)=>rot([x,y],[862,575],(q.N||0)*sm(y,590,670)));S.part('brN',S.still);if(p.barrow!==false)S.part('rim',S.still);},
 poses:{knee:{sw:.5,back:[KN],front:[BI,N]},point:{sw:.45,back:[PO],front:[BI,N]},hand:{sw:.45,back:[HA],front:[BI,N]}}});}
 armDraw(a,cur,p,...r){if(a.bis&&p.biscuit===false)return;super.armDraw(a,cur,p,...r);}
 barrowAlone(c,T,s){this.set(c,T,s);this.part('barrow',(x,y)=>[x,y]);}}
const jamesBarrow=()=>new JamesBarrow();
module.exports={jamesBarrow,JamesBarrow};
