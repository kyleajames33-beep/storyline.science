// Doctor Jenner's garden hut at other hours, and close (Episode 4). Built by build_hut4.py; same room, same numbers as places/hut.js.   const K=require('./places/hut4');  K.eve() K.morning() K.winter() K.close() K.closeEve() K.copper()
//   eve, morning, winter   A.back(c,t,{door:0..1, behind:'shed'|'rake'|'dark', out(c), rack:true}) -> people -> A.table(c) -> A.front(c,t)       as in hut.js: no copper door with rack:true (not in winter: there the copper door is always there)
//            floor meets wall y 862; copper opening x 831..1084, y 249..830, middle 957; wooden door shut x 1414..1700, y 255..862; table top y 655..690, x 0..262, legs to y 938; small shelf x 332..585, y 480. soles y 900..1060, size(y)
//   eve      candle on the table: flame foot (211,621); o.candle:0 blown out. Light: A.light; the lit disc on the wall is middle (302,614), radius 250
//   morning  the window stands open (glass right as in the drawing), sun on the floor from x 0 to 880, y 890..1080. o.wood 0..1: the wooden door swings into the room (hinge right); o.garden(c) draws somebody outside in it
//   winter   snow falls outside; snow on the window bars. Copper door as above
//   close    the table under the window, straight on: table top y 473..505, x 433..1123 (things lie at y 480); floor meets wall y 716; soles y 800..1060, size(y). Small shelf y 261, x 1169..1504
//   closeEve the same in the evening, seen from further right: table top y 491..513, x 42..679; flame foot (601,440); floor meets wall y 737
//   copper   the copper door close: o.door 0..1 (1 = the crack as drawn, 2 = half open), o.out(c) whoever looks through the crack (behind the leaf, in the dark): the crack is x 1096..1143 at door 1; whoever stands in there: soles y 973, 825 tall (as in the wide hut: y 848, .885 of size(932)), so his eyes are at about y 250. opening x 776..1143, y 76..946, middle 959; floor line y 999
const S=require('../set3'),{Art3,sm,cl,mix,sin,cos,R,poly}=S,Q=require('./r6'),K=1920/1672,Hut=require('./hut').hut().constructor;
// the geranium: pot stands, flowers and leaves give a little
const ger=(c,A,t,y0,h)=>{const g=.6+.4*sin(t*.6);A.warp(c,'ger',([x,y])=>{const k=cl((y0-y)/h);return[x+k*k*(3.2*g+1.4*sin(t*1.7+y*.03)),y+k*.8*sin(t*1.3+x*.05)];});};
// how much a candle gives just now: never a beat, only air
const wick=t=>.5+.22*sin(t*3.1)+.16*sin(t*7.3+1)+.12*sin(t*11.9+2);
class Room extends Hut{constructor(n){super('e4hut'+n);this.n=n;if(n==='morning'){this.G=new Art3('hut');this.G.tint=S.tinter([1.04,1.02,.93],[6,4,0]);}
   this.light={eve:[[[200,620,'rgba(255,176,60,.20)'],[1100,620,'rgba(40,8,30,.44)']]],morning:[[[0,400,'rgba(255,226,130,.26)'],[1500,800,'rgba(150,60,40,.10)']]],winter:[[[0,300,'rgba(226,236,255,.20)'],[1700,900,'rgba(50,40,70,.26)']]]}[n];}
  views(c,t,o={}){const A=this.A,Y=A.Y,n=this.n;S.inside(c,Y.panes,x=>{x.fillStyle=Y.sky[0];x.fillRect(0,180,320,420);
    if(n==='eve'){S.stars(x,t,[[168,344,1.5],[226,300,1.3],[112,330,1.1],[204,352,1.2],[60,392,1.2],[92,380,1.4],[180,384,1.2],[236,392,1.4]]);A.still(x,'viewW');Q.leafy(x,A,'leafW',t,{x:30,y:240,r:260,k:.7});}
    if(n==='morning'){x.fillStyle=Y.gold[0];x.fillRect(0,Y.gold[1],320,140);S.clouds(x,t,[[90,352,86,2.2],[220,330,64,1.5]],40,300,'#f4fbff');A.still(x,'viewW');Q.leafy(x,A,'leafW',t,{x:40,y:250,r:260,k:.8});}
    if(n==='winter'){x.fillStyle=Y.sky[2];x.fillRect(0,400,320,200);A.still(x,'viewW');Q.leafy(x,A,'branch',t,{x:30,y:320,r:330,k:.28});S.snow(x,t,[36,200,250,566],54,{v:30,r:3.1,wind:5});}},1.4);}
  // the copper leaf where it belongs, all from this drawing's own colours
  copper(c,t,d,o){const A=this.A;if(d>.004)this.behind(c,t,o);else S.inside(c,A.Y.hole,x=>A.put(x,'leafC'));}
  back(c,t,o={}){const A=this.A,Y=A.Y,n=this.n,d=n==='winter'||!o.rack?cl(o.door||0):0,cu=n==='winter'||!o.rack;this.views(c,t,o);const w=cl(o.wood||0);
    if(n==='morning'){if(w>.004)this.garden(c,t,o);else S.inside(c,Y.whole,x=>A.put(x,'wleaf'),2);}
    if(cu&&d>.004)this.behind(c,t,o);
    if(cu){if(d>.004){this.holed(c);}else{A.still(c,'room');S.inside(c,Y.hole,x=>A.put(x,'leafC'),2);A.put(c,'ring','hingeC');}}
    else{A.still(c,'room','rackroom');const P={rake1:770,spade1:896,rake2:1021,spade2:1146};let i=0;for(const k in P){const a=.45*sin(t*(1.05+.13*i)+i*1.9)*(.6+.4*sin(t*.31+i));i++;A.turn(c,k,[P[k],334],a);}}
    if(n==='winter')A.put(c,'snowbar');if(n==='morning'){this.sun(c,t);if(w>.004){if(cu)0;A.put(c,'wsill');this.wood(c,w);}}
    if(n==='eve')this.lit(c,t,o);if(cu&&d>.004){A.put(c,'ring');this.leaf(c,d);}
    if(n==='winter')A.put(c,'ger');else ger(c,A,t,n==='eve'?540:545,128);if(n==='eve'&&(o.candle??1)>0)this.flame(c,t,o.candle??1);}
  // the wall with the round hole in it
  holed(c){const P=this.A.Y.hole;c.save();c.beginPath();c.rect(-200,-200,2400,1500);P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();c.clip('evenodd');this.A.still(c,'room');c.restore();}
  lit(c,t,o){const k=o.candle??1,[x,y,r,r2]=this.A.Y.disc;if(k<=0)return;const f=wick(t);c.save();c.beginPath();const q=(.985+.022*f)*Math.min(1,.3+.7*k);c.ellipse(x+1.5*sin(t*2.3),y,r*q,r2*q,0,0,7);c.clip();this.A.still(c,'lit');c.restore();}
  flame(c,t,k){const [[x,y],[,y1]]=this.A.Y.flame,f=wick(t);S.glow(c,x,y-16,150,(.16+.07*f)*k,'255,190,80');S.flame(c,x,y+2,(y-y1)*1.16*k,t,['#f6a21e','#ffd94a','#fff6cc'],0,.34);}
  table(c,t){this.A.put(c,'table');}
  front(c,t,o={}){if(this.n==='eve'){if(t!==undefined&&(o.candle??1)>0)this.flame(c,t,o.candle??1);S.motes(c,t,{n:8,x0:60,x1:760,y0:380,y1:900,a:.34,col:'255,200,110'});}
    if(this.n==='morning')S.motes(c,t,{n:20,x0:60,x1:1100,y0:260,y1:1020,a:.5,col:'255,244,190'});if(this.n==='winter')S.motes(c,t,{n:7,x0:100,x1:1500,y0:300,y1:960,a:.22,col:'236,240,255'});}
  // morning: the sun through the window on the boards
  sun(c,t){const P=[[0,894],[168,890],[878,965],[729,1084],[560,1060],[0,958]];Q.sun(c,this.A,t,[P],'#ffe173',{n:8,s:1.3,dk:'rgba(226,150,70,.42)',clip:P});this.A.put(c,'table');}
  garden(c,t,o){const G=this.G,Y=G.Y;S.inside(c,Y.door,x=>{S.sky(x,['#9be0ff','#b9e8f6','#ffe98e','#ffe98e'],[1400,256,1700,470]);S.clouds(x,t,[[1470,372,104,2.4],[1640,336,80,1.7]],1410,1700,'#f6fbff');G.still(x,'viewD');if(o.garden)o.garden(x);Q.leafy(x,G,'leafD',t,{x:1700,y:330,r:300,k:.9});},3);}
  wood(c,d){const A=this.A,W=287,a=d*117,r=a*R,hx=mix(1700,1719,sm(a,40,117)),hy=587;if(d>.996){A.put(c,'wleafO');return;}const at=(u,y)=>{const q=1+.247*u*sin(r);return[hx-u*W*cos(r)*q,hy+(y-hy)*q];};
    if(a<90)A.warp(c,'wleaf',([x,y])=>at(cl((1700-x)/286,-.01,1.01),y));else A.warp(c,'wleafO',([x,y])=>{const u=(x-1719)/(133*K),v=cl(u,0,1.2),q=1+.22*v;return at(v,hy+(y-hy)/q);});
    if(Math.abs(a-90)<40){const w=5+5*sin(r),p=at(1,256),b=at(1,862);poly(c,[[p[0]-w*.5,p[1]],[p[0]+w*.5,p[1]],[b[0]+w*.5,b[1]],[b[0]-w*.5,b[1]]],A.tint('#a5683f'),S.INK,3.4);}}}
class Close{constructor(n){this.n=n;this.A=new Art3('e4hut'+n);this.light=n==='c'?[[[820,260,'rgba(255,250,220,.14)'],[820,1080,'rgba(90,30,40,.10)']]]:[[[600,440,'rgba(255,176,60,.20)'],[1700,640,'rgba(40,8,30,.44)']]];}
  size(y){return this.n==='c'?650+(y-716)*.9:665+(y-737)*.9;}
  back(c,t,o={}){const A=this.A,Y=A.Y,e=this.n!=='c';S.inside(c,Y.panes,x=>{x.fillStyle=Y.sky[0];x.fillRect(0,90,1100,400);if(e){S.stars(x,t,[[300,300,1.8],[420,180,1.7],[500,210,1.4],[458,150,1.3],[532,140,1.9],[380,290,1.3],[240,296,1.4],[520,292,1.5]]);A.still(x,'viewW');Q.leafy(x,A,'leafW',t,{x:120,y:210,r:430,k:1.05});}else{const g=x.createLinearGradient(0,100,0,300);g.addColorStop(0,Y.sky[0]);g.addColorStop(1,Y.sky[2]);x.fillStyle=g;x.fillRect(540,90,460,330);S.clouds(x,t,[[910,186,150,3.4],[640,300,90,2.2]],545,990,'#e9f6fd');A.still(x,'viewW');Q.leafy(x,A,'leafW',t,{x:545,y:200,r:430,k:1.05});}},1.4);
    A.still(c,'room');const k=o.candle??1;if(e&&k>0){const [x,y,r,r2]=Y.disc,f=wick(t),q=(.985+.022*f)*Math.min(1,.3+.7*k);c.save();c.beginPath();c.ellipse(x+1.2*sin(t*2.3),y,r*q,r2*q,0,0,7);c.clip();A.still(c,'lit');c.restore();A.put(c,'candle');}ger(c,A,t,e?418:391,e?126:118);if(e&&k>0)this.flame(c,t,k);}
  flame(c,t,k=1){const [[x,y],[,y1]]=this.A.Y.flame,f=wick(t);S.glow(c,x,y-16,150,(.16+.07*f)*k,'255,190,80');S.flame(c,x,y+2,(y-y1)*1.2*k,t,['#f6a21e','#ffd94a','#fff6cc'],0,.36);}
  front(c,t){S.motes(c,t,this.n==='c'?{n:14,x0:300,x1:1500,y0:140,y1:980,a:.36,col:'255,246,210'}:{n:8,x0:200,x1:1100,y0:140,y1:900,a:.34,col:'255,200,110'});}}
class Copper{constructor(){this.A=new Art3('e4hutdoorc');this.light=[[[1700,300,'rgba(255,236,170,.14)'],[300,800,'rgba(70,24,40,.13)']]];}
  size(y){return 838+(y-999)*.9;}
  back(c,t,o={}){const A=this.A,d=Math.max(0,o.door||0);S.inside(c,A.Y.hole,x=>{x.fillStyle='#000';x.fillRect(740,60,440,920);if(d>.01&&o.out)o.out(x);this.leaf(x,d);},2);A.still(c,'room');A.put(c,'hingeC');
    // the sun and the shadows of leaves come and go on the wall, from the garden door on the right
    c.save();poly(c,[[1420,90],[1800,40],[1800,820],[1420,930]],null);c.clip();c.fillStyle='rgba(255,226,150,.13)';c.fillRect(1400,0,420,960);for(let i=0;i<12;i++){const X=1440+S.rnd(i,73)*340+12*sin(t*.9+i*1.3)+6*sin(t*2+i),Y=100+S.rnd(i,59)*740+5*sin(t*1.3+i*2);c.fillStyle='rgba(70,26,24,.16)';c.beginPath();c.ellipse(X,Y,20,46,.5+.14*sin(t*1.2+i),0,7);c.fill();}c.restore();}
  // hinge x 776: at door 1 the free edge stands at x 1096 as drawn
  leaf(c,d){const A=this.A,W=367.5,ca=1-.128*d,r=Math.acos(cl(ca,-1,1)),hx=775.6,hy=511;if(d<.004){A.put(c,'leafC');return;}const at=(x,y)=>{const u=(x-hx)/W,q=1+.05*u*sin(r);return[hx+u*W*cos(r),hy+(y-hy)*(1+(q-1)*.4)];};
    poly(c,[at(1136,150),at(1143,250),at(1143,800),at(1136,890)].map(([x,y],i)=>[x+(i===1||i===2?7:4)*sin(r)*2.2,y]).concat([at(1100,930),at(1100,90)]),'#4f6f55',S.INK,4);A.warp(c,'leafC',([x,y])=>at(x,y));}
  front(c,t){S.motes(c,t,{n:10,x0:200,x1:1800,y0:80,y1:960,a:.3,col:'255,240,200'});}}
module.exports={eve:()=>new Room('eve'),morning:()=>new Room('morning'),winter:()=>new Room('winter'),close:()=>new Close('c'),closeEve:()=>new Close('evec'),copper:()=>new Copper()};
