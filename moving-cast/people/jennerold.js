// Doctor Jenner, old, fast asleep in a wooden armchair on the grass, his hat on his face (Episode 4, scene 13). parts: build_jennerold.py
// one pose: sleep. nothing moves but his breath: chest, belly and the hands on it go up (p.breath 0..1), the hat goes up when he breathes out (p.hat 0..1). Object.assign(p,sleep(t)) gives both in the right order (one breath 4.6 s), with a small puff at the lips (p.puff)
// his feet are on our left, his head on the right. front leg of the chair stands at y 1440, his shoes at 1490, back legs 1350, seat 1040, middle x 500. mu 960 (the chair is 1.22 m high). p.chair:false leaves the chair out (not meant to be seen)
const {Plus,sm,rot,cl,mix}=require('../twinplus');
const near=(x,y,cx,cy,r)=>1-Math.exp(-((x-cx)**2+(y-cy)**2)/(r*r));
class JennerOld extends Plus{constructor(){super({art:'jennerold',mid:500,sole:1440,hip:[500,900],top:420,breath:0,heads:{x:{part:'head',neck:[660,380]}},poses:{sleep:{}}});this.mu=960;}
 draw(c,p,T,s){const S=this;S.set(c,T,s);S.p=p;S.cur='sleep';const b=p.breath||0,hat=p.hat??1-b,st=(x,y)=>[x,y];
  // how much a point goes up and out: most at the belly, little at the shoulders, nothing where the elbows lie on the chair
  const W=S.body=(x,y)=>{const w=sm(y,880,660)*(1-.5*sm(y,600,400)),e=near(x,y,870,775,110)*near(x,y,300,735,100);return[x+(x-570)*.016*b*w*e,y-11*b*w*e];},hd=S.head=(x,y)=>{const q=rot([x,y],[700,370],-.8*b);return[q[0],q[1]-4.5*b];};
  if(p.chair!==false)S.part('chairB',st);S.part('low',st);S.part('top',W);S.part('head',hd);
  // lips: a line, and a small round hole when the air goes out
  const k=cl(p.puff||0);if(k<.15)S.line([[571,268],[579,269],[588,272],[596,278]],hd,5);else{const o=[];for(let i=0;i<20;i++){const a=i/10*Math.PI;o.push([582+(11-3*k)*Math.cos(a)-2*Math.sin(a),271+(2+4.5*k)*Math.sin(a)+2*Math.cos(a)]);}S.poly(o,hd,'#4a1a1a');S.line(o.concat([o[0]]),hd,4.5);}
  const a=hat*3.1+(p.flutter||0);S.part('hat',(x,y)=>{const r=rot([x,y],[868,238],a);return hd(r[0],r[1]-hat*2);});
  if(p.chair!==false)S.part('chairF',st);return S;}}
// one breath: in 1.7 s, a stop, out 1.9 s (the hat rises at once and trembles), a stop
function sleep(t){const L=4.6,u=((t%L)+L)%L,br=sm(u,0,1.7)*(1-sm(u,1.95,3.85)),out=sm(u,1.95,2.5)*(1-sm(u,3.7,4.5));return{breath:br,hat:out,puff:sm(u,1.95,2.2)*(1-sm(u,3.4,3.8)),flutter:.35*Math.sin(u*34)*sm(u,2.1,2.5)*(1-sm(u,3.0,3.6))};}
const jennerOld=()=>new JennerOld();
module.exports={jennerOld,JennerOld,sleep};
