// The main street, the yard behind the tank, the lit window (Episode 3). Built by build_outside.py.   const K=require('./places/outside');  K.street() K.kerb() K.tank() K.tankClose() K.window()
//   A.back(c,t,o) -> people -> A.front(c,t,o)
//   street    morning. shops' step y 652..678, footpath y 680..775, kerb top y 776..811, kerb face to y 880, road below. A.front(c,t,{posts:true}) draws the verandah posts and the taps again, for somebody walking on the shops' step behind them (feet y 672, 300 tall). On the footpath feet at y 700..770, on the road from y 890: size(y). Doors' middles x 348 704 908 1392 1746. taps x 199 559 1015 1254 1604 (no handles, o.drip:true lets them drip)
//   kerb      the same, close: footpath y 598..785, kerb top y 786..836, kerb face to y 949, road below. Somebody sitting on the kerb: seat y 800, feet on the road y 1010..1050. Standing on the footpath: feet y 700..780, size(y). posts x 25..76, 902..952, 970..1021, 1849..1899; taps: stem top (325,338) and (1564,338), mouth (398,444) and (1637,444). {posts:true} as above
//   tank      night. tank x 1125..1885, y 45..785, on a stand to y 1008; ground line y 615; people behind the tank: feet y 960..1040 left of x 1090, size(y); they look left, at the window of the house (152..255, 382..492). A.front draws the tank over them. o.inside(c) draws in the lit window
//   tankClose night. tank from x 1318 to the right edge; room for four crouching in a row from x 560 to 1350, feet y 960..1060; ground line y 515; lit window (191..238, 397..446)
//   window    night, straight on: opening x 191..1729, y 94..942; behind the sill the sink (x 392..1102, y 912), tap mouth (735,790). A.back -> the two inside (cut by the sill at y 942; 1000 tall, feet y 1330) -> A.front (sink, tap, curtains, frame) . o.steam 0..1 from a bucket, set o.steamAt [x,y]
//   light: street from high on the left, warm white. tank: moon from the upper left, cool; the window warm yellow
const S=require('../set3'),{Art3,sm,cl,mix,sin,cos,R,poly}=S;
// a cloud like the drawn ones: heap, flat foot, pale blue belly
function bigcloud(c,x,y,w){const k=w/360,A=[[-112,-14,30],[-76,-26,40],[-28,-52,46],[2,-58,52],[42,-46,44],[82,-26,38],[118,-12,24]];c.fillStyle='#ffffff';c.beginPath();for(const [a,b,r]of A){c.moveTo(x+(a+r)*k,y+b*k);c.arc(x+a*k,y+b*k,r*k,0,7);}c.fill();c.beginPath();c.moveTo(x-180*k,y+12*k);c.quadraticCurveTo(x-120*k,y-6*k,x-80*k,y-2*k);c.lineTo(x+90*k,y-2*k);c.quadraticCurveTo(x+130*k,y-4*k,x+180*k,y+12*k);c.quadraticCurveTo(x+90*k,y+24*k,x,y+24*k);c.quadraticCurveTo(x-100*k,y+24*k,x-180*k,y+12*k);c.fill();
  c.fillStyle='#c9e8fb';c.beginPath();c.moveTo(x-104*k,y+15*k);c.quadraticCurveTo(x-60*k,y-2*k,x-30*k,y+5*k);c.quadraticCurveTo(x,y-9*k,x+40*k,y+2*k);c.quadraticCurveTo(x+76*k,y-2*k,x+122*k,y+14*k);c.quadraticCurveTo(x+60*k,y+24*k,x,y+24*k);c.quadraticCurveTo(x-60*k,y+24*k,x-104*k,y+15*k);c.fill();}
// thin red dust that runs along the road when the wind comes
function dust(c,t,y0,y1,n=7){for(let i=0;i<n;i++){const T=9+i*1.3,u=((t+i*4.7)%T)/T,x=mix(-300,2200,u),y=mix(y0,y1,(i*.618)%1)+8*sin(u*20+i),a=.22*sin(u*Math.PI)*(.5+.5*S.gust(t+i));c.fillStyle=`rgba(250,206,160,${Math.max(0,a).toFixed(3)})`;c.beginPath();c.ellipse(x,y,120+40*sin(i),7+3*sin(i*2),0,0,7);c.fill();c.beginPath();c.ellipse(x-70,y-8,60,5,0,0,7);c.fill();}}
// shadows of leaves on the ground
function dapple(c,t,L,col){c.fillStyle=col;for(const [x,y,n,w]of L)for(let i=0;i<n;i++){const X=x+(S.rnd(i,73)*w)-w/2+10*sin(t*1.05+i*1.3)+4*sin(t*2.2+i),Y=y+(S.rnd(i,37)*46)-23+3*sin(t*1.4+i);c.beginPath();c.ellipse(X,Y,26,7,-.2+.12*sin(t*1.2+i),0,7);c.fill();}}
function fly(c,t,x,y,s=1){const a=t*2.1,X=x+90*sin(a*.7)+40*sin(a*1.9),Y=y+36*sin(a*1.3)+14*sin(a*3.1);c.fillStyle='#241c18';c.beginPath();c.ellipse(X,Y,3*s,2.2*s,0,0,7);c.fill();c.fillStyle='rgba(255,255,255,.5)';c.beginPath();c.ellipse(X,Y-3*s,3.4*s,1.4*s,.4*sin(t*60),0,7);c.fill();}
class Street{constructor(){this.A=new Art3('street3');}
  size(y){return 300+(y-672)*.92;}
  back(c,t,o={}){const A=this.A;S.sky(c,A.Y.sky,[-20,0,1940,312]);c.fillStyle=A.Y.sky[A.Y.sky.length-1][1];c.fillRect(-20,311,1960,60);const D=(x,v,w)=>-w*.6+((x+w*.6+t*v)%(1920+w*1.2));bigcloud(c,D(628,5,415),150,415);bigcloud(c,D(1354,4,392),156,392);bigcloud(c,D(1890,3,250),84,250);
    A.still(c,'land');A.leaves(c,'leaf',t,{x:90,y:180,r:360,k:1.05});A.leaves(c,'leaf2',t,{x:1840,y:180,r:360,k:1.05,ph:3});dapple(c,t,[[90,716,9,260],[1830,716,9,260]],'rgba(150,92,44,.16)');if(o.drip)[236,597,1051,1290,1641].forEach((x,i)=>S.drip(c,t+i*.7,x,630,676,{s:.45,every:2.2+i*.3}));dust(c,t,900,1060);}
  front(c,t,o={}){if(o.posts)this.A.put(c,'posts');}}
class Kerb{constructor(){this.A=new Art3('street3c');}
  size(y){return 720+(y-700)*.9;}
  back(c,t,o={}){const A=this.A;A.still(c,'room');S.inside(c,A.Y.panes,x=>{for(const [y,w,v,s]of[[60,190,9,20],[190,150,7,300],[90,170,8,1240],[215,180,6,1500]]){const X=((s+t*v+200)%2300)-200;x.fillStyle='rgba(214,236,248,.20)';x.beginPath();x.ellipse(X,y,w/2,13,0,0,7);x.ellipse(X-20,y-14,w/4,16,0,0,7);x.fill();}});
    dapple(c,t,[[640,690,12,460],[1180,650,8,300]],'rgba(170,108,52,.15)');if(o.drip){S.drip(c,t,398,448,597,{s:.9});S.drip(c,t+1.1,1637,448,597,{s:.9,every:3.1});}dust(c,t,980,1070,4);if(o.fly!==false)fly(c,t,1180,560);}
  front(c,t,o={}){if(o.posts)this.A.put(c,'posts');}}
// night over the yard: stars, moon, thin clouds
function night(c,t,A,m,y1){S.sky(c,A.Y.sky,[-20,0,1940,y1]);c.fillStyle=A.Y.sky[A.Y.sky.length-1][1];c.fillRect(-20,y1-1,1960,120);S.stars(c,t,A.Y.stars);S.moon(c,...m,'#ffe9c4','#f3d9ac');S.nightcloud(c,-300+(t*11+520)%2300,m[1]+34,1.25,'rgba(12,48,116,.72)');S.nightcloud(c,-300+(t*8+1500)%2400,m[1]+190,1.0,'rgba(10,42,104,.6)');}
class Tank{constructor(){this.A=new Art3('tank3');}
  size(y){return 330+(y-700)*1.02;}
  back(c,t,o={}){const A=this.A;night(c,t,A,[325,107,42],500);A.still(c,'land');A.leaves(c,'leaf',t,{x:806,y:400,r:190,k:.7});const f=.10+.03*sin(t*6.3)+.02*sin(t*11);S.glow(c,203,437,150,f+.08,'255,205,90');S.moth(c,262,360,t+2,1.6,.34);if(o.inside)S.inside(c,[S.box(151,382,201,434),S.box(207,382,256,434),S.box(151,440,201,492),S.box(207,440,256,492)],x=>o.inside(x));}
  front(c,t,o={}){if(o.tank!==false)this.A.put(c,'tank');if(o.drip!==false)S.drip(c,t,1046,696,1002,{s:.75,every:3.4});}}
class TankClose{constructor(){this.A=new Art3('tank3c');}
  size(y){return 620+(y-960)*.8;}
  back(c,t,o={}){const A=this.A;night(c,t,A,[325,107,42],412);A.still(c,'land');A.leaves(c,'leaf',t,{x:490,y:400,r:110,k:.36});S.glow(c,214,421,80,.17+.03*sin(t*6.3),'255,205,90');if(o.inside)S.inside(c,[S.box(191,397,212,419),S.box(216,397,238,419),S.box(191,424,212,446),S.box(216,424,238,446)],x=>o.inside(x));}
  front(c,t,o={}){if(o.tank!==false)this.A.put(c,'tank');}}
class Win{constructor(){this.A=new Art3('winnight');}
  size(){return 1000;}
  back(c,t,o={}){const A=this.A;A.still(c,'in');const a=.6*sin(t*.92)+(o.lampA||0);S.inside(c,A.Y.hole,x=>{S.glow(x,960,250,520,.26+.012*sin(t*7),'255,240,170');A.turn(x,'lamp',[960,-60],a);},3);}
  front(c,t,o={}){const A=this.A;S.inside(c,A.Y.hole,x=>{if(o.steam){const [X,Y]=o.steamAt||[1000,900];S.steam(x,X,Y,t,2.2,o.steam,{w:40,n:6});}if(o.sink!==false)A.put(x,'sink');for(const [k,s,e]of[['curL',1,191],['curR',-1,1729]])A.warp(x,k,([X,Y])=>{const u=cl(Math.abs(X-e)/110,0,1.2),v=cl((Y-94)/300),w=Y>537?cl((Y-537)/300):0,g=S.gust(t*.8+(s<0?2:0));return[X+s*u*(v*3*sin(t*1.1+Y*.006)+w*(7*g+5*sin(t*1.35-Y*.01))),Y];});});A.still(c,'frame');S.moth(c,1480,240,t+1,1.5,1.5);S.moth(c,620,180,t+6,1.25,1.2);}}
module.exports={street:()=>new Street(),kerb:()=>new Kerb(),tank:()=>new Tank(),tankClose:()=>new TankClose(),window:()=>new Win()};
