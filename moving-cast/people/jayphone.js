// Jayden sitting on the ground (or a step), knees up, phone in his near hand, the far finger types behind it, facing right (Episode 3). parts: build_jayphone.py
// pose: phone. looks: tired (as drawn, lids down on the phone), awake (lids up). gaze [.5,1] = at the phone. p.blanket:false = without the blanket (scene 14). typeAt(t) = far finger and near thumb typing
// both hands and the phone move together with p.phone:{x,y}; p.screen=(S,W)=>draw something on the side of the phone we see, W maps [0..1,0..1]; seat y 1130, soles y 1215 (near) 1170 (far)
const {Plus,sm,rot,cl,sin}=require('../twinplus'),{looks}=require('./jayface');
const N={S:[380,620],E:[395,805],W:[590,690]},F={S:[650,650],E:[728,775],W:[826,680]};
const f=looks({neck:[525,440],neckTo:90,neckPart:'neck',under:[[[486,392],[540,420],[576,492],[572,515],[546,556],[510,520],[474,460]],'#ac603e'],lid0:.47,eyes:{N:{k:'N',pc:[597,353],pr:[13.4,13.4],pk:[18,15],lw:7.6,rim:4.6},F:{k:'F',pc:[682,353],pr:[11.4,12.4],pk:[8,15],lw:7.4,rim:4.4}},
 mouth:{L:[606,451],R:[650,449],h:32,lw:5.6,bow:17},browsT:[['browN',[600,303],-1],['browF',[705,304],1]],browsA:[['browNA',[600,288],-1],['browFA',[705,291],1]],
 linesT:[[[[557,338],[568,322],[584,315],[600,312]],2.6,'#5b2a1a'],[[[622,319],[629,330],[632,345]],3.4,'#1a1512'],[[[707,319],[713,328],[715,338]],3,'#1a1512'],[[[589,393],[602,391],[614,384]],2.6,'#8a4a2c']],
 linesA:[[[[566,312],[584,306],[604,306],[618,312]],2.8,'#1a1512'],[[[682,314],[692,311],[703,314]],2.6,'#1a1512']]});
f.awake.lid0=.14;
class JayPhone extends Plus{constructor(){super({art:'jayphone',mid:560,sole:1215,hip:[420,1090],top:600,breath:6,waist:[790,980],body:['torso',{cloth:'wrapU'}],
 cloth:(S,p,bd)=>{const k=cl(p.sway||0,-1.4,1.4);return(x,y)=>{const b=bd(x,y),w=sm(y,640,900)*(1-sm(y,960,1060));return[b[0]+k*10*w,b[1]];};},
 behind(S,p,bd){if(p.blanket!==false)S.part('wrapB',S.g.cloth(S,p,bd));},heads:f,
 last(S){},
 poses:{phone:{headLate:true,mid:[{k:'F',part:'farA',...F},{k:'N',part:'thumb',with:true,w:1,...N},{k:'N',part:'phone',with:true,w:1,...N},{k:'N',part:'nearA',...N,sew:[-400,-390]},{legs:true},{cloth:'wrapS'},{cloth:'wrapT'}]}}});}
 draw(c,p,T,s){const b=p.phone||{},m=k=>{const o=(p.arm||{})[k]||{};return{...o,x:(o.x||0)+(b.x||0),y:(o.y||0)+(b.y||0),ik:true};};return super.draw(c,{...p,arm:{N:m('N'),F:m('F')}},T,s);}
 part(n,W){if(/^wrap/.test(n)&&this.p&&this.p.blanket===false)return;super.part(n,W);}
 joints(q,k){const j=super.joints(q,k);return j&&{...j,level:true};}
 armDraw(a,cur,p,...r){const S=this;if(a.cloth==='wrapS'&&p.blanket!==false)S.poly([[330,505],[395,462],[450,480],[470,530],[440,560],[350,570]],S.cloth,'#682a25');if(a.legs){for(const n of['shorts','legF','legN'])S.part(n,S.still);return;}if(a.part==='thumb'){const u=cl(p.thumb||0,-1,1);a={...a,part:[]};super.armDraw(a,cur,p,...r);const W=S.held.N;S.part('thumb',(x,y)=>{const q=rot([x,y],[622,612],u*7);return W(q[0],q[1]);});return;}
  super.armDraw(a,cur,p,...r);if(a.part==='phone'&&p.screen){const W=S.held.N;p.screen(S,(u,v)=>W(704+(784-704)*u+(646-704)*v,484+(654-484)*v));}}
}
// typing: the far finger taps three to four times a second, with small rests; the near thumb scrolls now and then
const typeAt=t=>{const k=Math.floor(t/1.7),u=t/1.7-k,on=u<.72?1:0,a=on*Math.max(0,sin(t*Math.PI*2*3.6));return{arm:{F:{x:-9*a+4*sin(t*2.1)*on,y:5*sin(t*3.3)*on+2*a}},thumb:on?0:sin((u-.72)/.28*Math.PI)*.9};};
const jayPhone=()=>new JayPhone();
module.exports={jayPhone,JayPhone,typeAt};
