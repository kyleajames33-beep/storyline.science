// George Soper, investigator, in coat and bowler (Episode 3, scene 11). parts: build_soper.py. poses: read (notebook in both hands), write (pencil in the hand on our left). he stays upright: chest at most 2 degrees
// scribble(t): p.arm for writing at time t (seconds). p.step {A:[x,y,turn],B:[...]}: small moves of each leg
const {Person,sp,eyes,rot}=require('../rgtwin');
const A='soper',EE=eyes(A,{N:'N',F:'F'},{rest:.45,lw:5.4,rim:3.2,N:{flick:[0,0,1,0],shutBow:.12},F:{flick:[0,0,1,0],shutBow:.12}});
const HF={k:'F',part:'holdF',S:[680,470],E:[700,650],W:[560,680],w:1,lim:{u:[-2,2],f:[-3,3]}};
const SR=[345,470],ER=[300,640],WR=[370,690];
const scribble=t=>{const a=t*2*Math.PI;return{N:{x:4*Math.sin(a*2.1)+5*Math.sin(a*.23),y:3*Math.sin(a*2.7+.6)-1,u:0,f:1.4*Math.sin(a*2.1+.4)}};};
// his thumb behind the book is only there while the hand holds it
class Soper extends Person{armDraw(a,cur,p,bd,e,sw){if(a.part==='thumbN'&&(e>.04||((p.arm||{}).N||{}).y<-12))return;super.armDraw(a,cur,p,bd,e,sw);}}
const soper=()=>new Soper({art:A,mid:480,sole:1515,hip:[500,800],top:420,breath:6,low:[],body:'coat',
 legs(S,p,W){for(const [k,l,s,o] of[['A','legA','shoeA',[430,1160]],['B','legB','shoeB',[585,1160]]]){const [x,y,a]=(p.step||{})[k]||[0,0,0],T=(u,v)=>{const r=rot([u,v],o,a);return[r[0]+x+(p.x||0),r[1]+y+(p.y||0)];};S.part(s,T);S.part(l,T);}},
 heads:{side:{part:'head',neck:[510,340],neckTo:40,neckPart:'neck',under:[[[468,336],[545,290],[560,300],[560,332],[520,350],[490,362],[474,354]],'#e8a37c'],eyes:EE,brows:[['browN',[450,175],1],['browF',[398,177],-1]],mouth:{L:[407,307],R:[438,308],h:30,bow:5,lw:4,sag:4},top:['mous'],
  before(S,W,f){const c='#d79270';S.line(sp([[441,196],[450,191],[461,191],[468,195]]),W,2.8,c);S.line(sp([[443,240],[453,245],[463,244],[469,239]]),W,2.8,c);S.line(sp([[404,193],[409,197],[413,206]]),W,2.8,c);S.line(sp([[428,250],[432,257],[429,264]]),W,3.2,c);}}},
 poses:{read:{back:[{k:'N',part:'armNs',with:true,S:SR,E:ER,W:WR,w:0},{k:'N',part:'thumbN',with:true,S:SR,E:ER,W:WR,w:1}],front:[HF,{k:'N',part:'armNh',S:SR,E:ER,W:WR,w:1}]},
  write:{sw:.5,back:[{k:'N',part:'writeNs',with:true,S:SR,E:[272,630],W:[345,545],w:0}],front:[HF,{k:'N',part:'writeNh',S:SR,E:[272,630],W:[345,545],w:1,lim:{u:[-6,6],f:[-12,8]}}]}}});
module.exports={soper,scribble};
