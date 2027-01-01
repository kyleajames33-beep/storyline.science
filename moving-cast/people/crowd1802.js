// Seven people from behind, in front of the print shop, London 1802 (Episode 4, scene 11). parts: build_crowd1802.py, pieces 1.7 times the drawing
// 0 tall man, top hat | 1 straw hat, red dress | 2 big man, brown hat | 3 boy, grey cap | 4 frilly cap, blue dress | 5 white-haired man with a stick | 6 black bonnet, yellow dress
// person(i) is one of them alone (stand them as you like, overlap them, mirror them with dir -1): E.put(c,person(2),p,{x,y,m}). crowd1802() is the whole row as drawn. soles y 1595, middle per person in g.mid. mu 850: the tall man 1.68 m without, 1.89 with his hat, the boy 1.17 m
// p (one person): lean -4..4 (from the ankles, to the side), head -6..6 (tilts to the side), nod 0..1 (head down a little), peer 0..1 (up on his toes, neck long, to see over somebody), step -40..40 (weight on one leg), breath 0..1
// life(i,t,{look:t0,side:1}) gives one person's small life, each at its own pace; at t0 the head turns to the side (everybody looks at Des: they can only tilt and lean, nobody has a second drawing with a face). row: p.all=[7 p's] or p.t for life of all
const {Fig,sm,cl,rot,sin}=require('../core');const k=1.7;
const NECK=[[130,292],[331,362],[558,328],[771,462],[950,356],[1166,326],[1412,345]],MID=[130,331,558,773,953,1164,1411];
let F=null;const fig=()=>F||(F=new Fig('crowd1802'));
function drawOne(S,c,i,p,T,s){S.set(c,T,s);const n=[NECK[i][0]*k,NECK[i][1]*k],mx=MID[i]*k,a=Math.tan((p.lean||0)*Math.PI/180),h=p.head||0,br=p.breath||0,pe=p.peer||0;
 // the feet stay, everything above goes along more and more. on his toes: heels up, all of him a little longer
 const W=(x,y)=>{const u=sm(y,1560,1000),H=1560-y,hip=Math.exp(-(((y-1120)/300)**2)),b=sm(y,1100,760);return[x+a*Math.max(0,H)*u*.9+(p.step||0)*hip*.6+(x-mx)*.012*br*b,y-4*br*b-pe*(26*sm(y,1596,1500)+10*b)];};
 S.part('b'+(i+1),W);const o=W(...n);S.part('h'+(i+1),(x,y)=>{const q=rot([x,y],n,h+(p.lean||0)*.6);return[q[0]+o[0]-n[0],q[1]+o[1]-n[1]-pe*8+(p.nod||0)*9];});}
class One{constructor(i){this.i=i;this.g={art:'crowd1802',mid:MID[i]*k,sole:1595};this.mu=850;}draw(c,p,T,s){drawOne(fig(),c,this.i,p,T,s);return this;}}
class Crowd{constructor(){this.g={art:'crowd1802',mid:770*k,sole:1595};this.mu=850;}draw(c,p,T,s){for(let i=0;i<7;i++)drawOne(fig(),c,i,(p.all||[])[i]||(p.t!==undefined?life(i,p.t,p):p),T,s);return this;}}
function life(i,t,o={}){const w=.55+.07*((i*3)%5),f=i*1.9,sl=sin(t*w+f),tr=x=>Math.tanh(2.2*x)/Math.tanh(2.2);      // weight from one leg to the other, with a rest on each
 const p={lean:1.1*tr(sl),step:16*tr(sl),head:-.8*tr(sl)+1.6*sin(t*(.41+.05*i)+f*2),nod:.5+.5*sin(t*.37+f*3),breath:.5+.5*sin(t*(1.2+.06*i)+f),peer:0};
 if(i===3)p.peer=sm(sin(t*.8+1),.2,.75);if(i===1)p.peer=.7*sm(sin(t*.52+4),.55,.9);
 if(o.look!==undefined){const d=o.look+.05*((i*4)%7),u=sm(t,d,d+.32),s=o.side||1;p.head+=6.5*s*u;p.lean+=2.2*s*u;p.nod*=1-u;p.peer*=1-u;}return p;}
const P_={},person=i=>P_[i]||(P_[i]=new One(i)),crowd1802=()=>new Crowd();
module.exports={crowd1802,person,life,Crowd};
