// Doctor Jenner in shirt and waistcoat, his blue coat over his far arm, standing, facing us and a little to the right (Episode 4, scene 6). parts: build_jennersleeve.py
// poses: up (near sleeve rolled right up, the old round scar on his arm; the far hand hangs in front of the coat) | down (he rolls the sleeve down again: the far hand holds the roll). p.roll (only in down): 0 = at the elbow as drawn .. 150 = still high on the arm; hand, roll and sleeve go together. from up to down: give roll 150 from the start, so his hand takes the roll at the shoulder (the sleeve changes at u .8), then let roll sink
// looks: front (to the right, a little bowed; level with head -6) | self (at his own shoulder, to the left). face.lid .32 = half shut as drawn, 0 = open. turn front > self: on a blink, about .45 s
// soles y 1510 (near), 1480 (far), middle x 470. mu 865 (1.69 m). p.foot, p.x, p.y, p.sway (the coat on his arm hangs after him) as in jenner2
const {Plus,sm,sp,cos,sin,limb,ang,len}=require('../twinplus'),K=require('./r2kit');const LID='#e0a06d',LN='#a2643c';
const LEG={N:{S:[430,880],E:[421,1112],W:[405,1338]},F:{S:[545,880],E:[551,1108],W:[554,1335]}},J=K.joints(LEG,{N:[405,1500],F:[690,1470]},{N:[375,1490],F:[525,1455]});
const NU={k:'N',S:[345,400],E:[275,615],W:[290,805]},ND={k:'N',S:[350,400],E:[288,620],W:[302,810]};
const FU={k:'F',S:[622,390],E:[685,575],W:[628,650]},FD={k:'F',S:[626,385],E:[650,606],W:[420,606]};
const mouth=(L,R,h)=>({L,R,h,lw:5,bow:10,sag:8,lip:'#cd8655'});
const self={lid0:.2,part:'headS',neck:[478,290],neckTo:40,neckPart:'neckS',back:'bowS',backTo:[250,340],under:[[[440,230],[500,230],[500,290],[440,310]],'#cd8655'],lidCol:LID,
 eyes:{N:{k:'SN',pc:[404,202],pr:[9,11],pk:[10,12],lw:5.2,rim:2.6,hi:1,flick:[0,1,0,1]},F:{k:'SF',pc:[345,221],pr:[8,10.5],pk:[7,11],lw:5,rim:2.6,hi:1,flick:[0,1,0,1]}},mouth:mouth([392,292],[431,281],28),brows:[['browSN',[394,158],1],['browSF',[324,182],-1]],
 lines:[[[[379,192],[387,178],[402,173],[417,179],[428,192]],3,LN],[[[326,210],[332,201],[342,197],[354,203],[361,214]],3,LN],[[[404,302],[412,305],[420,302]],2.4,'#cd8655']]};
const front={lid0:.2,part:'headD',neck:[448,296],neckTo:40,neckPart:'neckD',back:'bowD',backTo:[260,350],under:[[[424,250],[500,300],[500,316],[440,300]],'#cd8655'],lidCol:LID,
 eyes:{N:{k:'DN',pc:[513,199],pr:[9,11],pk:[9,11],lw:5.2,rim:2.6,hi:1,flick:[0,1,0,1]},F:{k:'DF',pc:[572.5,186],pr:[7,10.5],pk:[5,10],lw:5,rim:2.6,hi:1,flick:[0,1,0,1]}},mouth:mouth([516,284],[558,275],30),brows:[['browDN',[508,156],-1],['browDF',[566,143],1]],
 lines:[[[[489,192],[496,176],[509,170],[523,174],[533,187]],3,LN],[[[559,176],[565,163],[573,160],[581,167]],3,LN],[[[533,293],[541,295],[550,291]],2.4,'#cd8655']]};
const SCAR=(x,y)=>[[11,'#dba582'],[9.4,'#f9d6c0']].map(([r,c])=>[Array.from({length:22},(_,i)=>[x+r*cos(i/11*Math.PI),y+r*1.05*sin(i/11*Math.PI)]),c]);
class JennerSleeve extends Plus{constructor(){super({art:'jennersleeve',mid:470,sole:1510,hip:[480,880],top:400,breath:5,lowTo:160,
 legs(S,p){const L=S.lg=K.legs(LEG)(S,p);S.part('legF',L.F);S.part('brF',L.F);S.part('legN',L.N);S.part('brN',L.N);},
 heads:{front,self},turn:{'front>self':[-58,10,0]},body:'vest',
 poses:{up:{look:'self',front:[{...NU,part:'armU'},{...FU,part:'slF',w:0},{coat:'coatU',...FU},{...FU,part:'handF',w:1}]},
  down:{sw:.8,front:[{...ND,part:'armD'},{...ND,part:'slD',w:0,cut:true},{...ND,part:'rollD',w:0,slide:true},{...FD,part:'armX'},{coat:'coatD',...FD}]}}});this.mu=865;this.J=J;}
 now(k,p,bd,e){const r=this.ro(p);if(k==='F'&&r){const q=(p.arm||{}).F||{};return super.now('F',{...p,arm:{...p.arm,F:{...q,x:(q.x||0)+r[0],y:(q.y||0)+r[1]}}},bd,e);}return super.now(k,p,bd,e);}
 ro(p){const k=this.cur==='down'?(p.roll||0)*(p.to==='down'&&p.pose!=='down'?sm(this.poseAt(p).e,.5,1):1):0;if(!k)return null;const d=[ND.S[0]-ND.E[0],ND.S[1]-ND.E[1]],l=len(ND.S,ND.E);return[d[0]/l*k,d[1]/l*k];}
 armDraw(a,cur,p,bd,e,sw){const S=this;
  // the coat hangs from the bend of his arm: it goes where the elbow goes and its hem comes after
  if(a.coat){const j=S.now('F',p,bd,e),d=[j.E[0]-a.E[0],j.E[1]-a.E[1]],r=ang(j.S,j.E)-ang(a.S,a.E);S.part(a.coat,(x,y)=>{const w=sm(y,600,1130);return[x+d[0]+((p.sway||0)*30-(p.x||0)*.3)*w,y+d[1]];});return;}
  if(a.cut||a.slide){const r=S.ro(p)||[0,0],fn=limb(a,S.now('N',p,bd,e),bd,a);if(a.slide){S.part(a.part,(x,y)=>fn(x+r[0],y+r[1]));return;}if(r[1])S.within([[150,300],[480,300],[480,540+r[1]],[150,600+r[1]]],fn,()=>S.part(a.part,fn));else S.part(a.part,fn);return;}
  super.armDraw(a,cur,p,bd,e,sw);if(a.part==='armU')for(const [q,c]of SCAR(320,428))S.poly(q,S.held.N,c);if(a.part==='armD'&&(p.roll||0)>90)for(const [q,c]of SCAR(332,428))S.poly(q,S.held.N,c);}
}
const jennerSleeve=()=>new JennerSleeve();
module.exports={jennerSleeve,JennerSleeve};
