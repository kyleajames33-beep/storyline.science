// Hammocks on the ship (Episode 4, scene 12). hammock(): a boy asleep, one arm on the blanket (hammock.png). hammock2(): a boy who lies on his belly and looks over the edge, awake (hammock2.png). parts: build_hammock.py
// SWING: p.swing degrees, -9..9: to the side, the rings stay where they are, everything else hangs (plus = to the right). when the whole ship is drawn turned by a (canvas rotate, plus = clockwise), give swing:a, then the hammocks hang straight down
//        p.away degrees, -14..14: it swings towards us (plus) and away from us, across the picture. ship roll in a side view: away = 8*sin(t*1.1), each hammock a little later than the one before
// p.breath 0..1 (slow: one breath in 3.5 s): blanket, arm and shirt go up and down, the sleeper's head a hair. p.head -4..4, only hammock2 has a face that moves: face.lid, gaze, smile, open, worry
// other colours, so that a row of them isn't one boy many times: p.blanket:'#4f6b57', p.hair:[middle, dark, light], p.skin:[light, shade]. mirror with dir:-1
// rings at 62,187 and 1474,187 (hang them on a beam: the middle of a ring is at y 187), lowest point y 922. middle x 768, mu 960, so a hammock is 1.47 m wide. "sole" is the line of the rings: E.put(c,P,p,{x,y,m}) puts the rings at height y
const {Group,rot,sm,cl,mix,sin,cos,R}=require('./r3group');
const Y0=187;
class Ham extends Group{constructor(art,who,order,map){super({art,mid:768,sole:Y0,mu:960,grip:{o:[0,0]},who:{boy:who},order});this.map=map;}
 sw(p){const a=(p.swing||0)*R,f=(p.away||0)*R,sa=sin(a),ca=cos(f),z=sin(f)*.16;return q=>{const d=q[1]-Y0;if(!(a||f)||d<=0)return q;const w=sm(d,0,520);let x=q[0],y=Y0+d*ca;const k=1+z*w;x=768+(x-768)*k;y+=d*z*.45*w;const r=(x-768)*sa*.16*w;return[x+sa*(y-Y0),y+r];};}
 draw(c,p,T,s){const g=this.sw(p),t0=this.tint,M={};for(const k of['blanket','hair','skin'])if(p[k]){const to=[].concat(p[k]);this.map[k].forEach((h,i)=>M[h]=to[i]||to[0]);}
  if(Object.keys(M).length)this.tint=k=>t0(M[k]||k);try{return super.draw(c,{boy:p},q=>T(g(q)),s);}finally{this.tint=t0;}}}
// the chest under the blanket: up and down, nothing at the edge of the cloth
const bre=(b,x0,w,h)=>(x,y)=>[x,y-h*b*Math.exp(-(((x-x0)/w)**2))*(1-sm(y,560,672))];
class Hammock extends Ham{constructor(){super('hammock',{hip:[620,660],top:500,breath:0,u:1,heads:{front:{part:'head',neck:[420,530],nk:[[420,560],[420,530]]}},arms:{}},(S,{boy:b},P)=>{const p=P.boy||{},k=p.breath||0,f=bre(k,620,210,11),st=(x,y)=>[x,y],hd=(x,y)=>{const q=rot([x,y],[380,540],(p.head||0)*(.6)-.9*k);return[q[0],q[1]-1.5*k];};
  S.part('back',st);S.part('rig',st);S.part('shirt',f);S.part('head',hd);S.part('blanket',f);S.part('arm',f);S.part('front',st);},{blanket:['#a34231','#85332a'],hair:['#45291f','#2f1c15','#623b2e'],skin:['#eba26c','#cf7f4b']});}}
const face={gaze:[.55,.55],tilt:-14,part:'head',neck:[470,620],nk:[[470,660],[470,620]],lidCol:'#e0a071',
 eyes:{N:{k:'N',pc:[432,533],pr:[12,15.4],pk:[15,18],lw:6.6,ring:5.4,rim:4,hi:0},F:{k:'F',pc:[520,503],pr:[10,14],pk:[11,18],lw:6.4,ring:5.2,rim:4,hi:0}},mouth:{L:[478,602],R:[519,593],h:34,lw:5.4,bow:11,sag:9},brows:[['brN',[405,474],-1],['brF',[512,425],1]]};
class Hammock2 extends Ham{constructor(){super('hammock2',{hip:[700,660],top:500,breath:0,u:1,heads:{front:face},arms:{}},(S,{boy:b},P)=>{const p=P.boy||{},k=p.breath||0,f=bre(k,760,200,9),st=(x,y)=>[x,y];
  S.part('rig',st);S.part('back',st);S.part('blanket',f);S.part('shirt',st);b.headOn();S.part('front',st);S.part('hands',st);},{blanket:['#5f7286','#4a5b6d'],hair:['#2c2b2e'],skin:['#efb080','#d48d5b']});}
 draw(c,p,T,s){return super.draw(c,{...p,hy:(p.hy||0)-2*(p.breath||0),face:{smile:.6,...(p.face||{})}},T,s);}}
const hammock=()=>new Hammock(),hammock2=()=>new Hammock2();
module.exports={hammock,hammock2,Hammock,Hammock2};
