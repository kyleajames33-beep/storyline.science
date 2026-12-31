// the sick girl on the stairs in her nightgown (Episode 3, scene 1). parts: build_girl.py. pose sit. she sits: seat at y 1155 (x 690..850), feet flat at y 1500 (x 170..585)
// the blue cloth on her forehead is a piece of its own: p.cloth {turn 0..1 (turned over to the cold side, 1 = lies there with the lighter side up), x, y, off:true (not there)}. while somebody turns it, take her hand away a little: p.arm.F {f:-14,u:-4}
const {Person,sp,eyes,cl,rot,dots}=require('../rgtwin');
const A='girl',EE=eyes(A,{N:'N',F:'F'},{rest:.4,lw:9.6,rim:4.6,N:{flick:[-9,-6,6,-6],shutBow:.1},F:{flick:[-14,-4,2,-3],shutBow:.1}});
const COLD={'#7cabd0':'#a3cbe6','#5283ae':'#7ba9cd','#40698a':'#5c89ab'};
class Girl extends Person{cloth(){const S=this,q=S.p.cloth||{},H=S.head;if(q.off)return;const u=cl(q.turn||0),k=Math.max(.06,Math.abs(Math.cos(Math.PI*u))),up=Math.sin(Math.PI*u),ax=[372,250],W=(x,y)=>{const r=rot([x,y],ax,-18),s=rot([ax[0]+(r[0]-ax[0])*k,r[1]],ax,18);return H(s[0]+(q.x||0)-6*up,s[1]+(q.y||0)-26*up);},t=S.tint;if(u>.5)S.tint=c=>t(COLD[c]||c);S.part('cloth',W);S.tint=t;S.clothAt=W;}
 armDraw(a,cur,p,bd,e,sw){if(a.part==='armFh')this.cloth();super.armDraw(a,cur,p,bd,e,sw);}}
const SF=[430,590],EF=[215,650],WF=[262,450];
const girl=()=>new Girl({art:A,mid:530,sole:1505,hip:[640,1000],top:560,breath:7,body:['gown'],low:['feet','feet2'],
 heads:{down:{part:'head',back:['hairB','hairL'],neck:[570,510],neckTo:50,neckPart:'neck',eyes:EE,brows:[['browN',[516,296],1],['browF',[394,314],-1]],mouth:{L:[461,471],R:[518,468],h:42,bow:20,lw:8,lip:'#d98f6c'},
  before(S,W,f){dots(S,W,[[470,392],[484,382],[493,397],[506,390],[523,395],[542,394],[566,389],[578,393],[518,405],[534,406],[553,406],[427,405],[397,412],[409,416],[400,426],[387,408]]);const c='#c08a68';S.line(sp([[497,346],[499,328],[510,316],[535,311],[558,316],[569,330]]),W,3.6,c);S.line(sp([[373,358],[378,342],[392,333],[410,331],[426,341],[438,358],[444,380],[440,398]]),W,3.6,c);}}},
 poses:{sit:{back:[{k:'F',part:'armFs',S:SF,E:EF,W:WF,ew:50,sew:[-40,80],lim:{u:[-7,5],f:[-20,8]}}],front:[{k:'F',part:'armFh',with:true,S:SF,E:EF,W:WF,w:1},{k:'N',part:'armN',S:[770,560],E:[770,840],W:[545,825],ew:50,sew:[-60,80],lim:{u:[-3,3],f:[-4,4],x:[-10,10],y:[-10,10]}}]}}});
module.exports={girl};
