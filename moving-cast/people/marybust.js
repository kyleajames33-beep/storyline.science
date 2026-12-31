// Mary at a table, from the hips up (Episode 3, scene 10). one body, three pairs of arms: hands (open hands in front of her), count (one finger points at the fingers of the other hand), box (the white box in both hands). parts: build_marybust.py
// the drawing ends at y 1384: a table has to stand in front of it. count(i): arms for pointing at finger i (0 little finger .. 4 thumb, also in between): p.arm=count(i). p.box false: the hands without the box
const {Person,sp,eyes,fold}=require('../rgtwin');
const A='marybust',EE=eyes(A,{N:'N',F:'F'},{rest:.45,lw:10,rim:4.4,N:{flick:[-9,-4,0,0]},F:{flick:[0,0,9,-6]}});
const SN=[215,640],SF=[810,660];
class Bust extends Person{armDraw(a,cur,p,bd,e,sw){const S=this;if(cur==='box'&&a.k==='N'&&p.box!==false){const J=S.now('N',p,bd,e),b=bd(...a.W),d=[J.W[0]-b[0],J.W[1]-b[1]],W=(x,y)=>{const q=bd(x,y);return[q[0]+d[0],q[1]+d[1]];};S.part('thumbs',W);S.part('thumbs2',W);const q=[[426,808],[626,808],[626,953],[426,953]];S.poly(q,W,'#fdfbf4');S.poly([[426,808],[626,808],[626,822],[426,822]],W,'#e2ddd3');S.line(q.concat([q[0],q[1]]),W,10);S.held.box=W;}super.armDraw(a,cur,p,bd,e,sw);}}
// from the little finger to the thumb: the pointing hand goes most of the way, the other one comes to meet it
const TIP=[[0,0],[56,-28],[108,-50],[176,-14],[262,112]];
const count=i=>{const k=Math.max(0,Math.min(3.999,i)),n=Math.floor(k),u=k-n,s=u*u*(3-2*u),x=TIP[n][0]+(TIP[n+1][0]-TIP[n][0])*s,y=TIP[n][1]+(TIP[n+1][1]-TIP[n][1])*s-Math.sin(Math.PI*s)*16;return{N:{x:x*.55,y:y*.6},F:{x:-x*.45,y:-y*.4}};};
const maryBust=()=>new Bust({art:A,mid:490,sole:1384,hip:[490,1150],top:620,breath:9,low:['low'],body:'torso',
 heads:{down:{part:'head',neck:[550,690],neckTo:130,neckPart:'neck',under:[[[410,600],[600,700],[606,716],[545,808],[470,730]],'#e8a37c'],eyes:EE,brows:[['browN',[540,440],-1],['browF',[680,440],1]],mouth:{L:[534,662],R:[620,660],h:54,bow:24,lw:9,lip:'#d98f6c'},
  before(S,W,f){fold(S,W,'N',{up:26,lw:4.4});fold(S,W,'F',{up:24,lw:4.4});S.line(sp([[644,468],[628,494],[617,524],[617,550],[624,572],[633,582]]),W,4.6,'#7a4433');}}},
 poses:{hands:{headLate:true,front:[{k:'N',part:'handsN',S:SN,E:[110,1040],W:[330,1010],ew:60,sew:[-80,110]},{k:'F',part:'handsF',S:SF,E:[910,1040],W:[790,1010],ew:60,sew:[-80,110]}]},
  count:{headLate:true,front:[{k:'F',part:'countFs',with:true,S:SF,E:[890,1130],W:[690,960],w:0,sew:[-80,110]},{k:'F',part:'countF',S:SF,E:[890,1130],W:[690,960],w:1},{k:'N',part:'countN',S:SN,E:[110,1060],W:[350,900],ew:60,sew:[-80,110]}]},
  box:{headLate:true,front:[{k:'N',part:'boxN',S:SN,E:[160,1100],W:[360,960],ew:60,sew:[-80,110]},{k:'F',part:'boxF',S:SF,E:[860,1110],W:[670,960],ew:60,sew:[-80,110]}]}}});
module.exports={maryBust,count};
