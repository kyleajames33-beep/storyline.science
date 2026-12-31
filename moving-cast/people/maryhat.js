// Mary with her straw hat (Episode 3). maryHat: the standing Mary of marystand.js wearing the hat, all her poses. maryLeave: stepping off to the right with her bag, looking back over her shoulder. parts: build_marystand.py, build_maryhat.py
const {Person,sp,sm,limb,eyes,fold,crease}=require('../rgtwin');const {mary}=require('./marystand');
const maryHat=()=>{const m=mary(),d=m.draw.bind(m);m.draw=(c,p,T,s)=>d(c,{look:'hat',...p},T,s);return m;};
// p.step {L:[x,y,turn],R:[...]}: small moves of each boot (they turn at the top of the boot)
const boots=o=>(S,p,W)=>{for(const k in o){const [x,y,a]=(p.step||{})[k]||[0,0,0],[n,v]=o[k];S.part(n,(u,w)=>{const r=S.rot2([u,w],v,a);return[r[0]+x+(p.x||0),r[1]+y+(p.y||0)];});}};
const rot2=(p,o,a)=>{const c=Math.cos(a*Math.PI/180),s=Math.sin(a*Math.PI/180),x=p[0]-o[0],y=p[1]-o[1];return[o[0]+x*c-y*s,o[1]+x*s+y*c];};
const L='maryleave',EL=eyes(L,{N:'N',F:'F'},{N:{flick:[0,0,5,-2]},F:{flick:[-5,-2,0,0]}});
const maryLeave=()=>new Person({art:L,also:{rot2},mid:480,sole:1490,hip:[510,640],top:400,body:['torso','bow'],low:['low'],legs:boots({bootL:['bootL',[215,1290]],bootR:['bootR',[690,1290]]}),
 heads:{back:{part:'head',neck:[530,366],neckTo:70,neckPart:'neck',under:[[[480,350],[556,350],[548,400],[556,436],[536,420],[500,384]],'#e8a37c'],eyes:EL,brows:[['browN',[534,198],1],['browF',[450,198],-1]],mouth:{L:[466,312],R:[528,308],h:34,bow:14,lw:5,lip:'#d98f6c'},
  before(S,W,f){fold(S,W,'N',{at:.42});fold(S,W,'F',{at:.42});crease(S,W,[[471,212],[478,228],[481,246],[476,262],[472,270]]);S.line(sp([[480,268],[470,274],[466,284],[471,293],[482,298]]),W,5);}}},
 poses:{walk:{back:[{k:'F',part:'armF',S:[600,440],E:[625,640],W:[715,810],lim:{u:[-3,5],f:[-10,12]}}],front:[{k:'N',part:'armN',S:[415,440],E:[350,640],W:[302,820],hang:{part:'bag',at:[300,884]}}]}}});
// maryPocket: head down, bag in the near hand, the other hand with the white box at her apron pocket. p.box: 'hand' (goes with the hand, default) | 'pocket' (has been let go, sticks out a little: p.deep 0..1 pushes it in) | 'none'. put(u): the far arm's way from holding the box out (0) over the pocket (.6) into it (1), put it in p.arm.F
const Q='marypocket',EQ=eyes(Q,{N:'N',F:'F'},{pr:[10.4,11.4],rest:.45});
class Pocket extends Person{box(W,dy=0){const S=this,w=[[592,727],[668,725],[671,838],[595,840]].map(([x,y])=>[x,y+dy]);const cut=y=>dy?Math.min(y,880):y;w.forEach(q=>q[1]=cut(q[1]));S.poly(w,W,'#fdfbf4');S.poly([w[0],[601,727+dy],[604,840+dy],w[3]],W,'#d9d6cf');S.line(w.concat([w[0]]),W,7);S.line([[602,729+dy],[604,cut(838+dy)]],W,3.4);S.line([[659,727+dy],[662,cut(836+dy)]],W,3.4);}
 armDraw(a,cur,p,bd,e,sw){const S=this;if(a.k!=='F')return super.armDraw(a,cur,p,bd,e,sw);const J=S.now('F',p,bd,e),fn=limb(a,J,bd,a),b=p.box||'hand';if(b==='pocket')S.box(S.low,8+62*(p.deep||0));if(b==='hand')S.box(fn);super.armDraw(a,cur,p,bd,e,sw);S.part('pocket',S.low);}}
const put=u=>{const k=(a,b)=>sm(u,a,b),o=1-k(0,.62);return{u:-10*o,f:-46*o,x:12*(1-k(.62,1)),y:-104*k(.1,.6)*(1-k(.62,1)),h:0};};
const maryPocket=()=>new Pocket({art:Q,also:{rot2},mid:480,sole:1500,hip:[500,650],top:410,body:'torso',low:['low'],legs:boots({bootN:['bootN',[340,1350]],bootF:['bootF',[600,1350]]}),
 heads:{down:{part:'head',neck:[500,380],neckTo:80,neckPart:'neck',under:[[[444,300],[540,372],[528,400],[536,434],[526,448],[508,420],[480,398],[440,364]],'#e8a37c'],eyes:EQ,brows:[['browN',[548,218],-1],['browF',[622,234],1]],mouth:{L:[526,326],R:[570,346],h:30,bow:12,lw:5,lip:'#d98f6c'},
  before(S,W,f){fold(S,W,'N');fold(S,W,'F',{w:.3,tilt:-3});crease(S,W,[[590,262],[582,276],[581,292],[588,304],[594,312]]);}}},
 poses:{pocket:{back:[{k:'F',part:'armF',S:[610,440],E:[742,560],W:[652,680]}],front:[{k:'N',part:'armN',S:[385,440],E:[330,640],W:[290,820],hang:{part:'bag',at:[291,890]}}]}}});
module.exports={maryHat,maryPocket,put,maryLeave,boots,rot2};
