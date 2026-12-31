// 1906 and 1907 (Episode 3), and Des's stove top. Built by build_1906.py.   const K=require('./places/old');  K.verandah() K.verandahClose() K.window() K.hall() K.stove()
//   A.back(c,t,o) -> people -> A.front(c,t,o)
//   verandah       table with a white cloth: top y 705..755, x 50..1870, hangs to y 955; five chairs, middles x 300 634 962 1294 1630, chair tops y 572; sitting: heads about y 390..470; floor in front of the table from y 980 (size(y)). o.chairs:false. The table can't be left out here.
//   verandahClose  table: back edge y 782, front edge y 911; five people behind it at x 300 630 960 1290 1620 (posts at x 175 and 1745 are behind them); sitting: head top about y 230. rail y 580..614, sea line y 438
//   window         evening, straight on: opening x 300..1619, y 120..875; workbench behind the sill, top y 775..829: things lie on it at y 800. people behind the bench: 1010 tall, feet y 1290. lantern (1455,395) o.lamp:false; the shelf with plates is on the left
//   hall           o.door true: the copper door stands open where the pantry was (shed behind it, o.out(c) draws somebody in the shed, seen through the ring); false: the pantry. ring opening x 905..1140, y 265..801, middle 1022; step over y 835. Floor: wall line y 830, size(y). front: table on the left (o.table:false), o.rail:true the banister, for somebody on the stairs.
//                  stairs: treads' front edges y 989 890 794 704 617 540 470 412 356 304 256, x from 1415 1425 1460 1490 1520 1552 1575 1592 1610 1630 1645 to the right edge; sitting on the 4th or 5th step: seat y 690 or 605, x 1700. stove top y 620, kettle (668,580)
//   stove          top y 650..1015; lit ring middle (514,820), rx 355 ry 125 (inside); o.fire 0..1; A.front draws the flames in front of a saucepan standing on it (its foot at y 860). second ring (1395,818)
//   light: verandah warm, low, from the sea side. window: yellow from the lantern, blue outside. hall: grey blue from the window on the left, a little orange from the stove
const S=require('../set3'),{Art3,sm,cl,mix,sin,cos,R,poly}=S;
// the drawn evening clouds: round humps on a flat foot, no line
function hump(c,x,y,w,col){const k=w/340;c.fillStyle=col;c.beginPath();for(const [a,b,rx,ry]of[[-110,-8,60,14],[-62,-20,46,30],[4,-34,58,50],[72,-20,42,28],[118,-8,52,14]]){c.moveTo(x+(a+rx)*k,y+b*k);c.ellipse(x+a*k,y+b*k,rx*k,ry*k,0,0,7);}c.fill();c.fillRect(x-150*k,y-14*k,300*k,10*k);c.save();c.beginPath();c.moveTo(x-170*k,y);c.quadraticCurveTo(x-160*k,y-16*k,x-110*k,y-18*k);c.lineTo(x+110*k,y-18*k);c.quadraticCurveTo(x+160*k,y-16*k,x+170*k,y);c.closePath();c.fill();c.restore();}
// cut flat at the foot
const flatcloud=(c,x,y,w,col)=>{c.save();c.beginPath();c.rect(x-w,y-w,2*w,w);c.clip();hump(c,x,y,w,col);c.restore();};
function outdoors(c,t,A,L,y1,g){const Y=A.Y;S.sky(c,Y.sky,[-20,0,1940,Y.hor]);for(const [x,y,w,v]of L)flatcloud(c,-w+((x+w+t*v)%(1920+2*w)),y,w,Y.cloud);c.fillStyle=Y.sea;c.fillRect(-20,Y.hor,1960,y1-Y.hor);S.glints(c,t,g,'#9cc4d6',3.2);}
function gull(c,t,x,y,s,ph){const u=((t*26+ph*300)%2600)-300,X=x+u,Y=y+26*sin(t*.5+ph)+14*sin(t*.23),f=sin(t*5.2+ph)*(.5+.5*Math.max(0,sin(t*.6+ph)));c.strokeStyle='#6b5a55';c.lineWidth=2.6*s;c.lineCap=c.lineJoin='round';c.beginPath();c.moveTo(X-20*s,Y-(6+9*f)*s);c.quadraticCurveTo(X-9*s,Y-(9+6*f)*s,X,Y);c.quadraticCurveTo(X+9*s,Y-(9+6*f)*s,X+20*s,Y-(6+9*f)*s);c.stroke();}
class Ver{constructor(){this.A=new Art3('verw');this.G=[];for(let i=0;i<15;i++)this.G.push([470+((i*.618)%1)*1330,486+((i*.7549)%1)*54,46+44*((i*.77)%1)]);}
  size(y){return 640+(y-980)*.9;}
  back(c,t,o={}){const A=this.A;outdoors(c,t,A,[[814,292,390,5],[1250,356,266,4],[200,210,240,3.4]],560,this.G);gull(c,t,300,190,.9,0);gull(c,t,-300,240,.7,2);A.bush(c,'bush',t,{yb:548,h:130,k:2.6});A.still(c,'room');const g=S.gust(t);for(const [k,x,p]of[['plantL',343,0],['plantR',1712,1.7]])A.turn(c,k,[x,92],.9*sin(t*1.15+p)*(.5+.6*g)+.25*sin(t*2.6+p));if(o.chairs!==false)A.still(c,'chairs');}
  table(c){this.A.still(c,'table');}
  front(c,t){this.table(c);S.motes(c,t,{n:12,x0:240,x1:1800,y0:150,y1:700,a:.42,col:'255,244,206'});}}
class VerC{constructor(){this.A=new Art3('verc');this.G=[];for(let i=0;i<16;i++)this.G.push([250+((i*.618)%1)*1440,462+((i*.7549)%1)*92,70+90*((i*.77)%1)]);}
  size(){return 1080;}
  back(c,t){const A=this.A;outdoors(c,t,A,[[970,248,560,6],[300,130,360,4.5]],590,this.G);gull(c,t,200,110,1.3,1);A.bush(c,'bush',t,{yb:578,h:150,k:3.4});A.still(c,'room');}
  table(c){this.A.put(c,'table');}
  front(c,t){this.table(c);S.motes(c,t,{n:12,x0:120,x1:1800,y0:60,y1:760,a:.45,col:'255,244,206'});}}
class Win{constructor(){this.A=new Art3('win1906');}
  size(){return 1010;}
  back(c,t){const A=this.A;S.inside(c,A.Y.hole,x=>{A.still(x,'in');S.glow(x,1455,390,520,.30+.02*sin(t*7.3)+.015*sin(t*12.1),'255,240,170');});}
  bench(c){this.A.put(c,'bench');}
  front(c,t,o={}){const A=this.A;S.inside(c,A.Y.hole,x=>{A.put(x,'bench');if(o.steam)S.steam(x,(o.steamAt||[700,770])[0],(o.steamAt||[700,770])[1],t,1.8,o.steam,{w:30});if(o.lamp!==false){const a=.8*sin(t*1.05)+.2*sin(t*2.3);x.save();x.translate(1455,100);x.rotate(a*R);x.translate(-1455,-100);A.put(x,'lamp');S.flame(x,1457,415,52,t,['#f59a1c','#ffd21f','#fff0a8'],0,.30);x.restore();}});A.still(c,'frame');A.bush(c,'bushes',t,{yb:1085,h:130,k:3.2});S.moth(c,1300,230,t+3,1.6,1.3);S.moth(c,1560,620,t+8,1.3,1.1);}}
class HallK{constructor(){this.A=new Art3('hall1907');}
  size(y){return 560+(y-850)*1.25;}
  back(c,t,o={}){const A=this.A,Y=A.Y;if(o.door){S.inside(c,Y.hole,x=>{A.still(x,'shed');x.fillStyle='rgba(255,226,150,.11)';poly(x,[[905,265],[1010,265],[1140,560],[1140,700],[905,420]],x.fillStyle);S.motes(x,t,{n:9,x0:905,x1:1140,y0:290,y1:780,a:.8,col:'255,246,200'});if(o.out)o.out(x);},3);A.still(c,'roomD');const k=.20+.015*sin(t*.7);c.fillStyle=`rgba(255,232,160,${k})`;poly(c,[[905,842],[1145,842],[1240,1010],[850,1010]],c.fillStyle);}else{A.still(c,'pantry');A.still(c,'room');}
    S.inside(c,Y.panes,x=>S.snow(x,t,[116,128,298,616],64,{v:34,r:3.4,wind:7}));const f=.5+.3*sin(t*8.1)+.2*sin(t*13.7+1);for(const [x,y]of[[576.5,823],[594,820.6],[610,818.4]]){c.fillStyle=`rgba(255,${Math.round(196+40*f)},92,${(.35+.4*f).toFixed(3)})`;c.beginPath();c.ellipse(x,y,3.6,15,0,0,7);c.fill();}S.glow(c,594,822,120,.16+.07*f,'255,150,50');S.steam(c,614,556,t,.8,o.steam??.75,{lean:-20,w:6});}
  rail(c){this.A.put(c,'rail');}
  front(c,t,o={}){if(o.rail)this.rail(c);if(o.table!==false)this.A.put(c,'table');S.motes(c,t,{n:8,x0:320,x1:1300,y0:200,y1:760,a:.22,col:'226,236,250'});}}
class Stove{constructor(){this.A=new Art3('stovec');const F=[];const n=32;for(let i=0;i<n;i++){const a=i/n*2*Math.PI+.02;F.push([516+346*cos(a),822+118*sin(a),sin(a),i]);}this.F=F;}
  flames(c,t,back,k){for(const [x,y,s,i]of this.F){if((s<.12)!==back)continue;const j=.5*sin(t*8.3+i*2.1)+.3*sin(t*13.1+i*1.3),h=(38+5*s+4*j)*k,w=11.5*Math.min(1,k*1.2),l=2.4*sin(t*4.7+i);if(h<3)continue;const P=()=>{c.beginPath();c.moveTo(x+l,y-h);c.bezierCurveTo(x+w*.45,y-h*.66,x+w,y-h*.45,x+w,y-w*.9);c.bezierCurveTo(x+w,y+w*.35,x-w,y+w*.35,x-w,y-w*.9);c.bezierCurveTo(x-w,y-h*.45,x-w*.45,y-h*.66,x+l,y-h);c.closePath();};const g=c.createLinearGradient(0,y-h,0,y);g.addColorStop(0,'#ff8c1a');g.addColorStop(.42,'#ffa92e');g.addColorStop(.58,'#58c4f2');g.addColorStop(1,'#3fb0ea');P();c.fillStyle=g;c.fill();c.strokeStyle=S.INK;c.lineWidth=2.6;c.lineJoin='round';c.stroke();}}
  back(c,t,o={}){this.A.still(c,'room');const k=o.fire??1;if(k>0){S.glow(c,516,800,420,.10*k,'120,190,240');this.flames(c,t,true,k);}}
  front(c,t,o={}){const k=o.fire??1;if(k>0)this.flames(c,t,false,k);if(o.steam)S.steam(c,(o.steamAt||[516,560])[0],(o.steamAt||[516,560])[1],t,2.4,o.steam,{w:70,n:6});}}
module.exports={verandah:()=>new Ver(),verandahClose:()=>new VerC(),window:()=>new Win(),hall:()=>new HallK(),stove:()=>new Stove()};
