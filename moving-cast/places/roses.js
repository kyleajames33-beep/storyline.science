// James's cottage with the roses, years later (Episode 4, scene 13). Built by build_rest4.py.   const K=require('./places/roses');  K.wide() K.close()
//   A.back(c,t,o) -> people -> A.front(c,t,o)
//   wide     lawn y 740..1080; the low wall x 505..1172: seat (top) y 608..655, foot y 747: somebody sits on it with his soles at y 780..830. flowers stand behind the wall, x 530..935, up to y 360. cottage door x 1300..1555, y 207..668, step y 668..740, x 1235..1610 (the little girl sits there: seat y 690, feet y 755..775). roses x 1100..1285 and 1572..1765, over the door y 75..180. gate (open) x 27..268, y 437..828. room for the old man's chair x 300..900, y 860..1040
//   close    the wall: seat y 558..605, x 30..1322, foot y 824; roses x 1180..1496; door from x 1520; step y 690..824, x 1325..; flowers x 85..840. soles of somebody who sits on the wall y 860..900
//   o.wall:true in front() draws the wall once more: for somebody who stands behind it. o.gate:true the gate (wide)
//   light    sunshine from the upper left
const S=require('../set3'),{Art3,sm,cl,mix,sin,cos,R,poly}=S,Q=require('./r6'),L=[[[400,0,'rgba(255,248,190,.14)'],[1500,1080,'rgba(30,90,40,.08)']]];
const sky=(c,C,y)=>{const g=c.createLinearGradient(0,0,0,y);C.forEach((k,i)=>g.addColorStop(i/(C.length-1),k));c.fillStyle=g;c.fillRect(-20,-20,1200,y+260);};
const sway=(A,c,k,t,y0,h,z,ph=0)=>{const g=S.gust(t*.9+ph);A.warp(c,k,([x,y])=>{const u=cl((y0-y)/h,0,1.2);return[x+z*u*u*(g*.9+.8*sin(t*1.6+ph+x*.008)),y+z*.18*u*sin(t*1.9+x*.02+ph)];});};
// roses on a wall: they are tied up, so every bit moves only a little, each by itself
const climb=(A,c,t,k)=>A.warp(c,'rose',([x,y])=>{const g=.6+.4*S.gust(t*.8+y*.002);return[x+k*(1.5*sin(t*1.3+y*.021+x*.006)+.8*sin(t*2.7+x*.05))*g,y+k*(1.2*sin(t*1.1+x*.027)+.6*sin(t*2.3+y*.04))*g];});
class Wide{constructor(){this.A=new Art3('e4roses');this.light=L;}
  size(y){return 430+(y-745)*1.03;}
  back(c,t,o={}){const A=this.A;sky(c,A.Y.sky,400);S.clouds(c,t,[[338,216,180,3.4],[672,122,146,2.6]],-60,1000,'#ffffff');A.still(c,'far');A.bush(c,'hedge',t,{yb:628,h:180,k:2.2});A.still(c,'land');climb(A,c,t,1);sway(A,c,'flow',t,608,230,5);A.still(c,'wall','gate','branch');Q.leafy(c,A,'leafL',t,{x:60,y:120,r:420,k:1.05});Q.butterfly(c,t,760,420,560,180,1.05);}
  front(c,t,o={}){const A=this.A;if(o.wall)A.still(c,'wall');if(o.gate)A.put(c,'gate');S.motes(c,t,{n:10,x0:200,x1:1800,y0:320,y1:1000,a:.5,col:'255,252,226'});}}
class Close{constructor(){this.A=new Art3('e4rosesc');this.light=L;}
  size(y){return 840+(y-824)*1.05;}
  back(c,t,o={}){const A=this.A;sky(c,A.Y.sky,230);S.clouds(c,t,[[300,150,260,4]],-60,760,'#ffffff');A.bush(c,'hedge',t,{yb:790,h:560,k:3});A.still(c,'land');climb(A,c,t,1.5);sway(A,c,'flow',t,558,480,8);A.still(c,'wall');Q.butterfly(c,t+3,760,250,640,260,1.8);}
  front(c,t,o={}){if(o.wall)this.A.still(c,'wall');S.motes(c,t,{n:10,x0:100,x1:1800,y0:100,y1:1000,a:.5,col:'255,252,226'});}}
module.exports={wide:()=>new Wide(),close:()=>new Close()};
