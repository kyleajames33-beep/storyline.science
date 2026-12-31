// Jayden standing, facing right (Episode 3). parts: build_jaystand.py (drawings jay-blanket, jay-box, jay-stop on one page)
// poses: wrap (blanket round him, far fist holds it shut, near arm hangs) | box (the same, near arm holds the white box out; arm.N.{x,y,u} moves it, p.box:false = box gone, hand still open) | stop (no blanket, far palm out, near arm hangs)
// looks: tired (default in wrap and box), awake (default in stop). soles y 1650 (near), 1590 (far), middle x 440
// p.sway -1..1 swings the blanket; hang(f,t) works it out from how he moves (f(t) = his x). p.leg:{N,F} turns a leg at the hip (degrees) for small steps
const {Plus,sm,rot,cl}=require('../twinplus'),{looks,LN}=require('./jayface');
const W={S:[292,640],E:[262,800],W:[272,965]},B={S:[400,560],E:[610,568],W:[815,540]},N={S:[318,560],E:[262,790],W:[262,965]},F={S:[560,552],E:[712,552],W:[868,556]};
const face=looks({neck:[425,398],neckTo:90,neckPart:'neck',under:[[[402,380],[450,395],[500,440],[500,490],[487,572],[430,520],[396,470]],'#ac603e'],
 eyes:{N:{k:'N',pc:[478,306],pr:[11,13.4],pk:[12,8]},F:{k:'F',pc:[557,304],pr:[8.4,12],pk:[6,7],lw:6}},mouth:{L:[500,393],R:[546,389]},
 browsT:[['browNT',[470,262],-1],['browFT',[562,258],1]],browsA:[['browNA',[470,248],-1],['browFA',[560,247],1]],
 linesT:[[[[449,297],[455,286],[466,279],[482,276],[494,282],[502,294]],3,'#1a1512'],[[[546,281],[555,275],[566,279],[573,290]],2.8,'#1a1512'],[[[541,270],[537,281],[536,294],[537,305]],4,'#1a1512'],[[[463,337],[478,340],[490,336],[498,330]],2.6,'#5b2a1a']],
 linesA:[[[[460,272],[467,268],[478,266],[489,269]],3,'#1a1512'],[[[546,271],[551,268],[557,267],[563,269]],2.8,'#1a1512'],[[[541,266],[537,278],[536,294]],3.4,'#1a1512']]});
class JayStand extends Plus{constructor(){super({art:'jaystand',mid:440,sole:1650,hip:[440,960],top:520,breath:7,lowTo:200,
 cloth:(S,p,bd)=>{const k=cl(p.sway||0,-1.4,1.4),br=p.breath||0;return(x,y)=>{const b=bd(x,y),w=sm(y,540,1120),e=(x-440)/300;return[b[0]+k*30*w*(.75+.25*Math.abs(e))+br*2.5*e*sm(y,560,800),b[1]-Math.abs(k)*6*w-k*e*7*w];};},
 legs(S,p,lo){const q=p.leg||{},L=(k,o)=>{const a=q[k]||0,l=S.still;return(x,y)=>{const r=rot([x,y],o,a);return l(r[0],r[1]);};},f=L('F',[525,1080]),n=L('N',[370,1080]);S.part('legF',f);S.part('shoeF',f);S.part('legN',n);S.part('shoeN',n);S.part('shorts',lo);},
 heads:face,
 poses:{wrap:{look:'tired',headLate:true,body:['torso',{cloth:'wrapR'},{cloth:'wrapL'},{cloth:'wrapM'}],front:[{k:'N',part:'armW',...W},{cloth:'wrapT'},{fixed:'fist'}]},
  box:{look:'tired',headLate:true,body:['torso',{cloth:'boxR'},{cloth:'boxL'}],front:[{cloth:'boxT'},{fixed:'fistB'},{k:'N',part:'armB',...B,level:true},{k:'N',part:'box',with:true,w:1,...B},{k:'N',part:'thumbB',with:true,w:1,...B}]},
  stop:{look:'awake',body:'torso',back:[{k:'F',part:'armP',...F}],front:[{k:'N',part:'armS',...N}]},
  // rest: both arms hang. the far one is the near arm's drawing, moved to the far shoulder, behind the body
  rest:{look:'awake',body:'torso',back:[{k:'F',part:'armS',...N}],front:[{k:'N',part:'armS',...N}]}}});}
 joints(pose,k){const j=super.joints(pose,k);if(!j||pose!=='rest'||k!=='F')return j;const m=q=>[q[0]+232,q[1]-10];return{...j,S:m(j.S),E:m(j.E),W:m(j.W)};}
 // p.tin: he still has the box while he holds the blanket shut: in the hanging hand, behind the fingers
 armDraw(a,cur,p,...r){if(a.part==='box'&&p.box===false)return;if(a.part==='armW'&&p.tin){super.armDraw({...a,part:[]},cur,p,...r);const W=this.held.N,A=82*Math.PI/180,co=Math.cos(A),si=Math.sin(A),f=(x,y)=>{const dx=x-953,dy=y-512;return W(312+dx*co-dy*si,1080+dx*si+dy*co);};this.part('box',f);this.poly([[868,486],[1040,486],[1040,502],[868,502]],f,'#3f8f6a');}super.armDraw(a,cur,p,...r);}
}
// how far a blanket lags behind somebody who moves: f(t) = how far they are to the right at time t
const hang=(f,t,k=26)=>cl((f(t-.24)-f(t-.04))/k,-1.2,1.2);
const jayStand=()=>new JayStand();
module.exports={jayStand,JayStand,hang};
