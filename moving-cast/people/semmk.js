// Semmelweis crouched on the floor, facing right. The drawing stops at y 1080: keep the bottom of the frame above that
module.exports=K=>{const {cl,mix,sm,rot}=K;const H=require('../semmhead')(K);const F=new K.Fig('semm'),z=.935;
return {art:'semmk',J:{hip:[560,980],top:520,neck:[600,500],neckY:[500,440],hipN:[430,1000],hipF:[700,900],knee:[900,860],ank:[900,1100],legs:{N:{hip:[430,1000],knee:[430,1050],ank:[430,1100]},F:{hip:[700,900],knee:[700,1000],ank:[700,1100]}},SN:[345,590],SF:[735,590]},
  arms:{armN:{E:[335,880],W:[560,955],hand:55,ew:36,sew:[-40,110],parts:[['armN']]},armF:{E:[842,765],W:[1040,612],hand:-20,ew:34,sew:[-30,80],parts:[['armFl']]},g:{E:[848,765],W:[1078,612],hand:-20,ew:34,sew:[-30,80],parts:[['armFg']]},c:{E:[868,715],W:[742,905],hand:95,ew:30,sew:[-30,80],parts:[['armFc']]}},
  draw(S,p){F.tint=S.tint;F.set(S.c,S.T,S.s*z);const b=S.body,aF=p.armF||{},aN=p.armN||{},low=(x,y)=>{const q=b(x,y),u=sm(y,840,960);return[mix(q[0],x+(p.x||0),u),mix(q[1],y+(p.y||0),u)];};
    const ov=aF.over||aF.v==='c';if(!ov)S.arms('F');S.part('neck',S.neck);S.part('vest',low);S.part('legs',(x,y)=>[x+(p.x||0),y+(p.y||0)]);S.part('coatF',low);S.part('coatN',low);if(ov)S.arms('F');if(!aN.late)S.arms('N');
    H(F,(x,y)=>S.head(703+z*(x-615),401+z*(y-446)),p);if(aN.late)S.arms('N');if(S.onTop)S.onTop(S,p);}};};
