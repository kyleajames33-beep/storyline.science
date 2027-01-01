// Jayden laughs with a hand on his belly, and stops (Episode 4, end of scene 10: "Your turn." Jayden's laughing. Then he isn't.). parts: build_jaylaugh.py (jay-laugh.png). faces LEFT, chin up
// one pose: belly. p.face.laugh 0..1: 1 = eyes squeezed shut, mouth wide open as drawn (face.open 0..1 = how wide the laugh is, 1 as drawn), 0 = ordinary face (open, smile, lid, gaze, worry work as always). in between the lids come down and the mouth spreads
// jayLaughAt(t,a) gives {breath,hy,chest,open,arm} for a laugh of strength a (0..1) that shakes him: put them into p. to stop: a and laugh go to 0 in about .35 s, head -12 (the chin comes down), worry 1
// arm N holds the belly (it goes with the body; u -6..8, f -8..10; to let go f down to -40 = the hand sinks). arm F hangs: u -15..20, f -25..15
// stands: p.x -35..35, p.y 0..25, p.foot as in jayrest. soles y 1496 (right foot), 1478 (left). middle x 470
const {Plus,sp,sm,cl,mix,mouth}=require('../twinplus'),{standLegs}=require('./r3legs');const LID='#c77c4e',LN='#8a4a2c';
const F={k:'F',part:'armF',S:[392,520],E:[322,690],W:[272,842]},N={k:'N',part:'armN',S:[610,500],E:[712,670],W:[570,705]};
const LEG={F:{part:'legF',S:[402,840],E:[378,1092],W:[368,1320],fd:[-.3,1],fz:[-50,5]},N:{part:'legN',S:[556,840],E:[594,1092],W:[640,1322],fd:[0,1],fz:[-50,5]}};
const front={part:'head',neck:[544,412],neckTo:80,neckPart:'neck',under:[[[590,384],[540,380],[490,394],[489,440],[520,452],[570,436]],'#ac603e'],lidCol:LID,
 eyes:{N:{k:'N',pc:[555,263],pr:[11.6,17.5],pk:[14,9],lw:6.6,rim:3.8,hi:0,flick:[0,2,0,2]},F:{k:'F',pc:[467,239],pr:[7.4,15],pk:[6,7],lw:5.8,rim:3.4,hi:0,flick:[0,2,0,2]}},
 brows:[['browN',[580,220],1],['browF',[492,188],-1]],mouth:{L:[460,321],R:[506,329],h:36,lw:5.6,bow:13,sag:9,lip:LN},lines:[]};
const arcN=[[526,269],[535,260],[550,255],[566,256],[580,267],[588,285],[575,276],[562,268],[548,265],[534,268]],arcF=[[450,247],[456,236],[467,231],[478,235],[487,247],[490,258],[483,252],[474,244],[464,242],[455,246]];
const jaw=j=>(x,y)=>{const w=sm(y,296,425)*(1-sm(x,545,612));return[x+4*(1-j)*w,y-27*(1-j)*w];};
function bigMouth(S,W,f,l){const o=cl(f.open??1),L=[mix(460,447,l),mix(322,299,l)],Q=[mix(507,553,l),mix(330,318,l)],D=o*mix(36,86,l),n=22,top=[],bot=[];
 for(let i=0;i<=n;i++){const u=i/n,k=4*u*(1-u),x=mix(L[0],Q[0],u),y=mix(L[1],Q[1],u),a=Math.pow(k,.5),sag=mix(9,4,l)*k*(1-o*.4);top.push([x,y+sag]);bot.push([x-8*a*o*l*(1-u),y+sag+D*a*(1.06-.22*u)]);}
 if(D<5){S.line(top,W,6);return;}const M=top.concat(bot.slice().reverse());S.poly(M,W,'#3c1414');S.within(M,W,()=>{const th=Math.min(20,D*.3);S.poly(top.concat(top.map(([x,y],i)=>[x,y+th*Math.pow(cl(4*(i/n)*(1-i/n)*1.6),.35)]).reverse()),W,'#f8f0e0');S.line(top.map(([x,y],i)=>[x,y+th*Math.pow(cl(4*(i/n)*(1-i/n)*1.6),.35)]),W,3);if(o>.4){const g=[];for(let i=0;i<24;i++){const a=i/24*2*Math.PI;g.push([mix(L[0],Q[0],.44)+(Q[0]-L[0])*.38*Math.cos(a),mix(L[1],Q[1],.44)+D*1.0+D*.38*Math.sin(a)]);}S.poly(g,W,'#cd6552');S.line(g.slice(12).concat([g[0]]),W,3);}});S.line(M.concat([M[0]]),W,6.4);}
class JayLaugh extends Plus{constructor(){super({art:'jaylaugh',mid:470,sole:1496,hip:[476,840],top:520,breath:7,lowTo:130,body:'torso',
 legs:standLegs(LEG,{shorts:'shorts',sy:[820,950],sx:[500,440]}),heads:{front},poses:{belly:{back:[F],front:[N],headLate:true}}});this.mu=1088;}
 part(n,W){if(n==='neck'&&this.J<1)this.line([[491,398+27*this.J],[489,440]],W,8);if(n!=='head'||this.J>=1)return super.part(n,W);const g=jaw(this.J);super.part(n,(x,y)=>W(...g(x,y)));}
 draw(c,p,T,s){const f=p.face||{};this.J=cl(f.laugh||0)*cl(f.open??1);return super.draw(c,p,T,s);}
 faceDraw(H,W,f){const l=cl(f.laugh||0);if(!l)return super.faceDraw(H,W,f);const S=this,g=jaw(S.J),sh=sm(l,0,.55),e={};for(const k of['N','F'])e[k]={...H.eyes[k],low:1.1*sh};
  super.faceDraw({...H,eyes:l>.55?{}:e,mouth:null},W,{...f,lid:Math.max(f.lid||0,.74*sh),brow:mix(f.brow||0,0,l),worry:mix(f.worry||0,0,l)});
  if(l>.55){const k=sm(l,.55,.9);for(const A of[arcN,arcF]){const m=A.length/2,y0=A.reduce((a,q)=>a+q[1],0)/A.length;S.poly(sp(A.concat([A[0]]),4).map(([x,y])=>[x,mix(y0+8,y,.35+.65*k)]),W,'#1a1512');}}
  bigMouth(S,(x,y)=>W(...g(x,y)),f,sm(l,0,1));}}
const jayLaugh=()=>new JayLaugh();
// he shakes: five short ones a second, now and then a breath in
const jayLaughAt=(t,a=1)=>{const w=t*2*Math.PI*4.6,c=Math.sin(w),b=.5+.5*Math.sin(t*2*Math.PI/1.7);return{breath:a*(.5+.5*c),hy:a*-5*c,chest:a*(-1.2+1.3*b+.5*c),head:a*(2.4*b-1.2+.6*c),open:.72+.28*b*a+.06*c,arm:{N:{u:a*1.4*c,f:a*-1.6*c},F:{u:a*2.2*Math.sin(w*.5),f:a*2*Math.sin(w*.5+1)}}};};
module.exports={jayLaugh,jayLaughAt,JayLaugh};
