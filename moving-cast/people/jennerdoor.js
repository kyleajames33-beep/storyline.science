// Doctor Jenner at the door of the hut: his right hand flat on the door (which is at his back, on our left), he looks at Jayden on the right (Episode 4, scene 10). parts: build_jennerdoor.py, pieces 1.5 times the drawing
// poses: door (hand on the door) | hang (the hand has come off the latch and hangs). door > hang: .7 to .9 s; the hand turns at the wrist by itself. look: front. the surface of the door is at x 608
// soles y 1515 (near), 1495 (far), middle x 1310. mu 865 (1.69 m). hips, knees, feet, p.sway as in jenner2. steps from r2kit.js (stand N 165)
const {Plus,sm,rot,limb}=require('../twinplus'),K=require('./r2kit'),{skirts}=require('./jenner2');const LID='#e0a06d',LN='#a2643c',q=([x,y])=>[x*1.5,y*1.5];
const LEG={N:{S:q([862,590]),E:q([826,725]),W:q([774,900])},F:{S:q([934,590]),E:q([943,735]),W:q([950,894])}},J=K.joints(LEG,{N:q([856,1000]),F:q([1086,990])},{N:q([722,985]),F:q([920,980])},{N:165,F:0});
const AD={S:q([785,300]),E:q([620,304]),W:q([456,304])},HA={S:q([785,302]),E:q([772,466]),W:q([782,629])},FF={k:'F',S:q([985,300]),E:q([1000,440]),W:q([1020,562])};
const head={part:'head',neck:q([868,214]),neckTo:50,neckPart:'neck',back:'bow',backTo:[240,350],under:[[[856,184],[926,226],[924,236],[880,216]].map(q),'#cd8655'],lidCol:LID,
 eyes:{N:{k:'N',pc:q([934,128.5]),pr:[6.4,11.5],pk:[10,8],lw:5.4,rim:2.4,hi:1,flick:[0,2,0,2]},F:{k:'F',pc:q([968,121]),pr:[4.6,8.5],pk:[2.6,4],lw:5,rim:2.2,hi:1,flick:[0,1,0,1]}},
 mouth:{L:q([938,187.5]),R:q([965,185]),h:28,lw:5,bow:10,sag:8,lip:'#cd8655'},brows:[['browN',q([932,104]),-1],['browF',q([968,101]),1]],
 lines:[[[[922,117],[930,111],[938,111],[944,115]].map(q),2.8,LN],[[[926,146],[933,149],[941,146]].map(q),2.4,'#cd8655'],[[[951,196],[956,197],[962,195]].map(q),2.4,'#cd8655']]};
const SK=skirts({LEG,hem:1120,top:780}),P0=q([452,304]);
class JennerDoor extends Plus{constructor(){super({art:'jennerdoor',mid:1310,sole:1515,hip:[1345,890],top:430,breath:4,lowTo:160,
 legs(S,p){const L=S.lg=K.legs(LEG)(S,p),c=SK(S,p,S.body);S.part('tailB',c.B);S.part('legF',L.F);S.part('brF',L.F);S.part('legN',L.N);S.part('brN',L.N);},
 cloth:SK,heads:{front:head},body:['vest',{cloth:'coatF'},{cloth:'coatN'},'crav'],
 poses:{door:{front:[{...FF,part:'armF'},{k:'N',part:'armN',...AD}]},hang:{front:[{...FF,part:'armF'},{k:'N',part:'armN',...AD,tj:HA}]}}});this.mu=865;this.J=J;}
 joints(pose,k){const j=super.joints(pose,k);return j&&j.tj?{...j,...j.tj}:j;}
 // the hand is its own piece: flat on the door its fingers point up, hanging they point down the arm
 armDraw(a,cur,p,bd,e,sw){const S=this;if(a.k==='N'){const on=p.to?(p.to==='hang'&&p.pose!=='hang'?e:p.to==='door'&&p.pose!=='door'?1-e:p.pose==='hang'?1:0):p.pose==='hang'?1:0,h=-88*sm(on,.02,.7)+(((p.arm||{}).N||{}).hand||0),J=S.now('N',p,bd,e),fn=limb(a,J,bd,a),d=34*Math.sin(-h*Math.PI/180);S.poly(Array.from({length:24},(_,i)=>[P0[0]+4+24*Math.cos(i/12*Math.PI),P0[1]+24*Math.sin(i/12*Math.PI)]),fn,'#f2b380');S.part('handN',(x,y)=>{const r=rot([x,y],P0,h);return fn(r[0]+8*Math.abs(h)/88,r[1]-d);});}super.armDraw(a,cur,p,bd,e,sw);}
 part(n,W){if(W&&W===this.cloth&&W.N)W=n==='coatF'?W.F:W.N;super.part(n,W);}
}
const jennerDoor=()=>new JennerDoor();
module.exports={jennerDoor,JennerDoor};
