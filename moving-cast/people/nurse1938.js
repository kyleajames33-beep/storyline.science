// the young nurse of 1938, bending over a cardboard box with Mary's old hat in her hands (Episode 3, scene 13). parts: build_nurse1938.py. pose pack. the box has to be drawn by the scene, under the hat: hat middle (265,800), its brim x 52..478, y 760..880
// p.hat: 'hold' (default, goes with her hands) | 'none' (empty hands) | {x,y,a} it has left her hands and lies or falls there (0,0,0 = where she held it), drawn behind her hands. lower(u): 0 as drawn .. 1 both hands and the hat go down into the box; put its chest, head and arm in p
const {Person,sp,eyes,rot}=require('../rgtwin');
const A='nurse1938',EE=eyes(A,{N:'N',F:'F'},{rest:.45,lw:6,rim:3.4,N:{flick:[-10,3,2,1],shutBow:.08},F:{lw:5,flick:[-12,5,1,2],shut:[[363,292],[372,290],[380,297],[388,305],[396,309]]}});
class Nurse extends Person{armDraw(a,cur,p,bd,e,sw){const S=this,h=p.hat||'hold';if(a.k==='F'&&typeof h==='object')S.part('hatFull',(x,y)=>{const r=rot([x,y],[265,820],h.a||0);return[r[0]+(h.x||0)+(p.x||0),r[1]+(h.y||0)+(p.y||0)];});super.armDraw(a,cur,p,bd,e,sw);
  if(a.k==='N'&&h==='hold'){const f=S.held.F,n=S.held.N,l=f(110,835),r=n(440,835),d=Math.atan2(r[1]-l[1],r[0]-l[0])*180/Math.PI,m=[(l[0]+r[0])/2,(l[1]+r[1])/2];S.part('hat',(x,y)=>{const q=rot([x,y],[275,835],d);return[q[0]-275+m[0],q[1]-835+m[1]];});}}}
const lower=u=>{const k=u*u*(3-2*u);return{chest:-5*k,head:-3*k,arm:{F:{x:6*k,y:62*k},N:{x:6*k,y:62*k}}};};
const nurse1938=()=>new Nurse({art:A,mid:650,sole:1512,hip:[720,620],top:360,breath:6,body:'torso',low:['low'],legs(S,p){S.part('legs',(x,y)=>[x+(p.x||0),y+(p.y||0)]);},
 heads:{down:{part:'head',neck:[550,340],neckTo:60,neckPart:'neck',under:[[[516,364],[546,294],[572,296],[594,318],[588,360],[545,408],[524,376]],'#e8a37c'],eyes:EE,brows:[['browN',[420,241],1]],mouth:{L:[426,354],R:[453,350],h:24,bow:8,lw:4.2,lip:'#d9916b'},
  before(S,W,f){const c='#d28f6a';S.line(sp([[413,270],[418,262],[432,257],[446,260],[454,266]]),W,2.8,c);}}},
 poses:{pack:{back:[{k:'F',part:'armF',S:[480,440],E:[330,580],W:[190,680],ew:50,sew:[-30,80],lim:{u:[-6,6],f:[-10,10],y:[-40,70]}}],front:[{k:'N',part:'armN',S:[680,430],E:[650,650],W:[530,760],ew:50,sew:[-40,80],lim:{u:[-6,6],f:[-10,10],y:[-40,70]}}]}}});
module.exports={nurse1938,lower};
