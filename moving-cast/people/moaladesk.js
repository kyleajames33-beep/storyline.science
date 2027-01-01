// Doctor Moala on a wooden chair, facing LEFT, as in her hall (Episode 4). parts: build_moaladesk.py (moala-desk.png and its twin moala-wave.png)
// poses: desk (both hands flat on the table; a table in front belongs at y 838 of the drawing, and is drawn BEFORE her arms: M.draw(...), then the table, then M.over(c,p,T,s)) | wave (far hand up; wave with p.arm={F:{f:10*sin(t*9)}})
// looks: front (eyes: face.gaze). seat y 1000, soles y 1505, middle x 480, chair legs to y 1470. p.chair:false leaves the chair out
const {Crew,sp,rot}=require('./crewplus');const LN='#aa6542',LN2='#8a4d30',LIP={up:'#9c573b',low:'#bb6e50'};
// what all her seated drawings of this episode share
class MoalaSeat extends Crew{constructor(g){super({breath:7,lowTo:40,low:[],body:'torso',legs(){},...g,
  behind(S,p,bd,lo){if(p.chair!==false){S.part('chairB',S.still);S.part('chairS',S.still);}if(g.behind)g.behind(S,p,bd,lo);},
  // her thighs lie over the hem of the shirt
  overBody(S,p,bd,nk){const W=S.still;S.part('shoeF',W);S.part('legF',W);S.part('shoeN',W);S.part('legN',W);if(g.overBody)g.overBody(S,p,bd,nk);}});this.mu=g.mu;}
 // her arms once more, over a table that was drawn after her
 over(c,p,T,s,which=['F','N']){const S=this;S.set(c,T,s);const {e,sw}=S.poseAt(p),P=S.arms(S.cur);for(const a of[...(P.back||[]),...(P.mid||[]),...(P.front||[])])if(a.k&&which.includes(a.k))S.armDraw(a,S.cur,p,S.body,e,sw);}
}
const F={k:'F',part:'armF',S:[338,505],E:[325,728],W:[262,786],plant:true},N={k:'N',part:'armN',S:[706,520],E:[712,770],W:[548,785],plant:true},WV={k:'F',part:'waveF',S:[338,505],E:[300,715],W:[232,540],hw:[-2,-1],tr:[.1,.45],pw:200},WS={...WV,part:'waveS',with:true,w:0};
const front={part:'head',back:'pony',backTo:[330,440],neck:[540,360],neckTo:110,neckPart:'neck',under:[[[472,350],[560,300],[574,330],[580,400],[520,470],[480,440]],'#aa6542'],lidCol:'#bd7a50',
 eyes:{N:{k:'N',pc:[488,227],pr:[8.2,11.2],pk:[10,6],iris:'#48271b',lw:7,rim:3.4,flick:[0,2,5,-3]},F:{k:'F',pc:[409,229],pr:[7.2,10.8],pk:[7,6],iris:'#48271b',lw:6.4,rim:3.2,flick:[-2,1,0,1]}},
 brows:[['browN',[503,178],1],['browF',[412,178],-1]],mouth:{L:[419,312],R:[497,308],h:34,bow:20,lw:5,pk:.34,bend:4,lips:{up:'#aa6542',low:'#bb6e50',hu:10,hl:17}},
 lines:[[[[403,206],[413,200],[427,206]],2.8,LN],[[[474,208],[487,198],[502,196],[516,201],[524,209]],2.8,LN],[[[401,251],[411,256],[423,252]],2.4,LN],[[[480,250],[495,257],[518,254]],2.4,LN],[[[492,295],[502,301],[507,313]],2.8,LN]]};
class MoalaDesk extends MoalaSeat{constructor(){super({art:'moaladesk',mid:480,sole:1505,hip:[560,900],top:480,waist:[640,860],mu:1030,heads:{front},poses:{desk:{mid:[F],front:[N]},wave:{sw:.4,mid:[WV,WS],front:[N]}}});}}
const moalaDesk=()=>new MoalaDesk();
module.exports={moalaDesk,MoalaDesk,MoalaSeat,LN,LN2,LIP};
