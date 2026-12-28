// a seated body with the standing figure's head on it
module.exports=(K,who,o)=>{const {rot,sm}=K,base=require('./'+who+'.js')(K),BODY=/^(coat|boot|leg|band|vest|arm|scarf$)/;
 return{...base,art:o.art,J:{...base.J,...o.J},arms:{armN:{...o.N,sew:[-40,110],parts:[['sArmN']]},armF:{...o.F,sew:[-40,90],parts:[['sArmF']]}},
  draw(S,p){if(!S.sitP){S.sitP=1;const part=S.part,arms=S.arms;S.part=function(n,W){if(this.headOnly&&BODY.test(n))return;return part.call(this,n,W);};S.arms=function(k,f){if(this.headOnly)return;return arms.call(this,k,f);};}
   const I=(x,y)=>[x,y];S.part('sTail',(x,y)=>{const b=S.body(x,y),w=1-sm(y,1100,1300);return[x+(b[0]-x)*w,y+(b[1]-y)*w];});S.part('sBoot',I);S.part('sLeg',I);S.part('sBody',S.body);if(!(p.armF||{}).late)S.arms('F');
   if(p.scarf&&o.scarfOver)S.part('scarf',(x,y)=>{const a=S.neck(x,y),u=sm(y,700,1000);return[a[0]+u*(p.scarfx||0),a[1]];});const late=(p.armN||{}).late;if(!late)S.arms('N');
   S.headOnly=1;base.draw(S,p);S.headOnly=0;
   if(p.scarf&&!o.scarfOver)S.part('scarf',(x,y)=>{const a=S.neck(x,y),u=sm(y,600,860);return[a[0]+u*(p.scarfx||0),a[1]];});
   if(late)S.arms('N');if((p.armF||{}).late)S.arms('F');}};};
