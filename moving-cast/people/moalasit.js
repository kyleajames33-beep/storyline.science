// Doctor Moala on the plain wooden chair, facing left (Episode 3). parts: build_moalasit.py (drawings moala-sit-open, moala-sit, moala-slide on one page)
// poses: listen (hands together on her knee) | open (both hands open) | slide (far hand flat on the small white box; arm.F.x pushes box and hand along; on the way there the box already lies in its place; p.box:false = no box). looks: front (eyes: face.gaze [-1..1,-1..1], nodding: head)
// seat y 900, soles y 1290..1340, chair legs down to y 1335. p.chair:false leaves the chair out. M.chair(c,T,s,'back'|'seat') draws it alone
// a table in front: M.draw(...), then the table, then M.over(...) = her far arm (and the box) once more, over the table
const {Plus,sp,rot,within}=require('../twinplus');
const ON={k:'N',part:'openN',S:[760,440],E:[752,640],W:[505,722]},OF={k:'F',part:'openF',S:[505,430],E:[445,630],W:[335,530],level:true,flat:.75};
const RN={k:'N',part:'restN',S:[742,440],E:[745,640],W:[500,765],plant:true},RF={k:'F',part:'restF',S:[478,440],E:[438,650],W:[440,745],plant:true};
const SN={k:'N',part:'slideN',S:[714,460],E:[780,650],W:[640,750],plant:true,atS:[0,-6]},SF={k:'F',part:'slideF',S:[455,462],E:[270,562],W:[45,650],plant:true};
const NK=[[[570,320],[650,290],[668,330],[660,360],[640,400],[598,455],[572,400],[570,350]],'#aa6542'];
class MoalaSit extends Plus{constructor(){super({art:'moalasit',mid:560,sole:1335,hip:[779,711],top:440,breath:7,waist:[600,750],low:[],body:'torso',
 behind(S,p,bd){if(p.chair!==false){S.part('chairB',S.still);S.part('chairS',S.still);}},
 legs(S,p,lo){const W=S.still;S.part('shoeF',W);S.part('legF',W);S.part('shoeN',W);S.part('legN',W);S.boxUnder(p);},
 heads:{front:{part:'head',back:'pony',backTo:[330,430],neck:[635,325],neckTo:120,neckPart:'neck',under:NK,
  eyes:{N:{k:'N',pc:[587,219],pr:[6.4,8.4],pk:[10,5],iris:'#48271b',lw:5,rim:3.2,flick:[-1,2,6,0]},F:{k:'F',pc:[520,199],pr:[6,8],pk:[5,5],iris:'#48271b',lw:4.6,rim:3,flick:[-1,2,1,2]}},
  brows:[['browN',[606,182],1],['browF',[528,154],-1]],mouth:{L:[510,277],R:[573,291],h:29,bow:17,lw:4.6,pk:.3,lips:{up:'#9c573b',low:'#bb6e50',hu:11,hl:14}},
  lines:[[[[513,180],[525,174],[537,184]],2.6,'#8a4d30'],[[[574,203],[588,194],[604,200],[615,216]],2.6,'#8a4d30'],[[[507,214],[517,223],[529,221]],2.4,'#aa6542'],[[[572,233],[583,245],[597,249],[609,248],[620,255]],2.4,'#aa6542'],[[[623,231],[638,232]],2.2,'#aa6542'],[[[621,236],[635,243]],2.2,'#aa6542'],[[[548,124],[572,130],[598,138]],2.2,'#b3703f'],[[[549,134],[570,140],[592,146]],2.2,'#b3703f']]}},
 poses:{listen:{lean:-5.2,sw:.5,back:[RF],front:[RN]},open:{sw:.5,back:[OF],front:[ON]},slide:{lean:-14.5,sw:.36,back:[SF],front:[SN]}}});}
 chair(c,T,s,w){this.set(c,T,s);if(w!=='seat')this.part('chairB',(x,y)=>[x,y]);if(w!=='back')this.part('chairS',(x,y)=>[x,y]);}
 boxAt(c,T,s,x,y){this.set(c,T,s);this.part('box',(a,b)=>[a+x,b+y]);}      // the box alone, moved by x,y from where she holds it
 armDraw(a,...r){if(a===this.g.poses[this.cur].back[0])this.wisps();super.armDraw(a,...r);}
 wisps(){const S=this,b=S.hb;for(const q of[[[776,256],[794,247],[810,254],[821,272]],[[834,288],[845,298],[850,317]]])S.line(sp(q),b,3.4,'#1a1512');}
 boxUnder(p){const S=this;if(p.box===false||(p.pose!=='slide'&&p.to!=='slide'))return;const q=(p.arm||{}).F||{};if(p.to&&p.to!==p.pose){S.part('box',(x,y)=>[x+(p.x||0)+(p.boxX??q.x??0),y+(p.y||0)]);return;}const J=S.now('F',p,S.body,S.poseAt(p).e);S.part('box',(x,y)=>[x+J.W[0]-SF.W[0],y+J.W[1]-SF.W[1]]);}
 over(c,p,T,s){const S=this;S.set(c,T,s);const {e,sw}=S.poseAt(p);S.boxUnder(p);const P=S.arms(S.cur),a=P.back[0];const J=S.now('F',p,S.body,e),x=J.E[0]+(p.overX??30),Q=[[x-900,-200],[x,-200],[x,1500],[x-900,1500]];S.within(Q,(u,v)=>[u,v],()=>S.armDraw(a,S.cur,p,S.body,e,sw));}
}
const moalaSit=()=>new MoalaSit();
module.exports={moalaSit,MoalaSit};
