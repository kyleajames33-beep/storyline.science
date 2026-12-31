// Mary tucks Jayden's blanket in (Episode 3, scene 11), both of them from one drawing. parts: build_marytuck.py. pose tuck
// p.tug {x,y}: where her two hands pull the blanket (about -10..10), the blanket goes with them. p.jay {head (degrees, - is up), hx, hy, face:{...}}. everything else in p is Mary. feet at y 1235 both
const {Person,sp,eyes,fold,rot}=require('../rgtwin'),{boots,rot2}=require('./maryhat');
const A='marytuck',EE=eyes(A,{N:'N',F:'F'},{rest:.35,lw:6,F:{lw:5,flick:[0,0,7,2]}}),EJ=eyes(A,{N:'JN',F:'JF'},{rest:.35,lw:5.6,rim:2.6,N:{flick:[-5,-4,2,1],shutBow:.05},F:{flick:[-4,-1,1,0]}});
const JH={part:'jhead',eyes:EJ,brows:[['browJN',[778,305],1],['browJF',[731,290],-1]],mouth:{L:[718,362],R:[749,365],h:26,bow:10,lw:4.6,lip:'#c2764a'},before(S,W){S.line(sp([[755,314],[764,309],[776,314],[785,324]]),W,3,'#a45f38');S.line(sp([[715,306],[724,302],[735,307]]),W,3,'#a45f38');}};
class Tuck extends Person{draw(c,p,T,s){const S=this,j=p.jay||{},t=p.tug||{},tx=t.x||0,ty=t.y||0;S.set(c,T,s);const pull=(x,y)=>{const g=Math.exp(-((x-745)**2+(y-488)**2)/(2*78*78));return[x+tx*g,y+ty*g];},pv=[792,396],hd=(x,y)=>{const q=rot([x,y],pv,j.head||0);return[q[0]+(j.hx||0),q[1]+(j.hy||0)];};
  S.jhead=hd;S.part('jlow',(x,y)=>[x,y]);S.part('jneck',(x,y)=>{const a=pull(x,y),b=hd(x,y),w=y<405?.6:y>440?0:.6*(440-y)/35;return[a[0]+(b[0]-a[0])*w,a[1]+(b[1]-a[1])*w];});S.part('blanket',pull);S.part('jhead',hd);S.faceDraw(JH,hd,j.face||{});
  const m=p.arm||{},add=k=>({...(m[k]||{}),x:((m[k]||{}).x||0)+tx,y:((m[k]||{}).y||0)+ty});return super.draw(c,{...p,arm:{N:add('N'),F:add('F')}},T,s);}}
const maryTuck=()=>new Tuck({art:A,also:{rot2},mid:340,sole:1238,hip:[390,500],top:320,breath:5,body:'torso',low:['low'],legs:boots({bootN:['bootN',[268,1104]],bootF:['bootF',[404,1100]]}),
 heads:{hat:{part:'head',neck:[512,280],neckTo:50,neckPart:'neck',under:[[[476,274],[506,244],[546,298],[522,310],[506,324],[490,302]],'#e8a37c'],eyes:EE,brows:[['browN',[598,180],-1]],mouth:{L:[580,264],R:[609,279],h:28,bow:9,lw:5,lip:'#d98f6c'},before(S,W,f){fold(S,W,'N',{up:11});S.line(sp([[634,190],[628,202],[622,212],[619,226],[624,238],[630,246]]),W,4);}}},
 poses:{tuck:{back:[{k:'F',part:'armF',S:[556,390],E:[560,480],W:[665,475],lim:{u:[-4,4],f:[-5,5]}}],front:[{k:'N',part:'armN',S:[430,350],E:[495,530],W:[700,515],lim:{u:[-4,4],f:[-5,5]}}]}}});
module.exports={maryTuck};
