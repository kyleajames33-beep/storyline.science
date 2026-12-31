// Mary from the front, washing her hands (Episode 3, scene 10). parts: build_marywash.py. pose wash. the foam and the bubbles are drawn here. the drawing ends at y 1440: a sink or bench has to stand in front of it
// rub(t): p.arm for time t in seconds (the hands go over each other); p.t the same time (makes the foam live and bubbles rise); p.foam 0..1 how much foam (0 before the soap, or rinsed)
const {Person,sp,eyes,fold,cl}=require('../rgtwin');const sin=Math.sin,PI=Math.PI;
const A='marywash',EE=eyes(A,{N:'N',F:'F'},{rest:.3,lw:9.6,rim:4.4,N:{flick:[-9,-3,0,0]},F:{flick:[0,0,9,-3]}});
const FN=[[462,880,26],[430,906,21],[388,934,26],[352,975,23],[340,1014,27],[346,1046,21],[380,1052,20],[372,992,20],[402,960,17],[440,926,13],[444,1019,15],[470,902,11]],FF=[[672,944,26],[690,972,20],[690,1005,22],[676,1032,18],[652,1074,22],[672,1056,17],[606,1056,16],[582,1076,20],[564,1106,24],[540,1111,13]];
class Wash extends Person{
 blobs(L,W,t,am,seed){const S=this,c=(x,y,r)=>{const o=[];for(let i=0;i<20;i++){const a=i/20*2*PI;o.push([x+r*Math.cos(a),y+r*sin(a)]);}return o;},B=L.map(([x,y,r],i)=>[x+2.4*sin(t*2.1+i*1.7+seed),y+2*sin(t*1.7+i*2.3+seed),r*cl(am*1.25-.25*((i*7)%5)/5)*(1+.07*sin(t*2.6+i*2.9+seed))]).filter(b=>b[2]>2);
  for(const b of B)S.poly(c(b[0],b[1],b[2]+3.6),W,'#6f93b5');for(const b of B)S.poly(c(...b),W,'#dbe7f2');for(const b of B)S.poly(c(b[0]-b[2]*.12,b[1]-b[2]*.16,b[2]*.8),W,'#ffffff');}
 armDraw(a,cur,p,bd,e,sw){super.armDraw(a,cur,p,bd,e,sw);const am=p.foam??1;if(am>0)this.blobs(a.k==='N'?FN:FF,this.held[a.k],p.t||0,am,a.k==='N'?0:9);}
 onTop(S,p){const am=p.foam??1,t=p.t||0;if(am<.3)return;for(let i=0;i<5;i++){const T=2.6+i*.37,k=((t+i*1.13)/T)%1,n=Math.floor((t+i*1.13)/T),x=470+((i*67+n*41)%170)+12*sin(t*2+i*2),y=880-150*k,r=(6+(i*5+n*3)%8)*sin(PI*Math.min(1,k*1.25)),o=[],h=[];if(r<1.5||k>.96)continue;for(let j=0;j<20;j++){const a=j/20*2*PI;o.push([x+r*Math.cos(a),y+r*sin(a)]);h.push([x-r*.3+r*.32*Math.cos(a),y-r*.32+r*.3*sin(a)]);}S.poly(o,S.body,'rgba(224,238,248,.62)');S.poly(h,S.body,'#ffffff');S.line(o.concat([o[0]]),S.body,2.6,'#7fa3c4');}}}
const rub=t=>{const a=sin(t*2*PI*1.15),b=sin(t*2*PI*1.15+.5);return{N:{x:26*a,y:-7*b,u:1.2*a,f:0},F:{x:-20*a,y:8*b,u:-1.2*a}};};
const maryWash=()=>new Wash({art:A,mid:510,sole:1440,hip:[510,1130],top:620,breath:9,low:['low'],body:'torso',
 heads:{front:{part:'head',neck:[516,578],neckTo:120,neckPart:'neck',under:[[[434,560],[590,560],[596,600],[523,704],[440,620]],'#e8a37c'],eyes:EE,brows:[['browN',[450,326],-1],['browF',[584,326],1]],mouth:{L:[484,516],R:[560,516],h:50,bow:18,lw:8,lip:'#d98f6c'},
  before(S,W,f){S.line(sp([[543,372],[536,388],[535,404],[541,420],[548,430]]),W,4.4,'#8a5a45');S.line(sp([[498,444],[492,452],[492,464],[499,470]]),W,.01);}}},
 poses:{wash:{front:[{k:'F',part:'armF',S:[775,660],E:[950,930],W:[690,1010],ew:60,sew:[-70,90]},{k:'N',part:'armN',S:[245,660],E:[75,920],W:[350,1000],ew:60,sew:[-70,90]}]}}});
module.exports={maryWash,rub};
