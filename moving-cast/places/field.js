// The field with Blossom, the lane, the stable of 1757 (Episode 4). Built by build_field4.py.   const K=require('./places/field');  K.wide('eve'|'morning') K.close() K.lane() K.stable()
//   A.back(c,t,o) -> people and the cow -> A.front(c,t,o)        o.far(c): beyond the hedge, in front of the hills
//   wide     evening (low sun) or morning. hedge foot y 626, top y 453..470; field y 630..1080; gate in the hedge x 1236..1521, y 441..632 (o.far people look over it); trunk x 0..150, roots to y 670, x 290. front: the daisies in both corners (x 5..200 and 1735..1920, y 940..1064)
//            morning: the milking stool lies at x 1055..1242, y 723..893 (o.stool:false takes it away; A.stool(c,dx,dy) draws it elsewhere)
//   close    evening. hedge foot y 595, top y 296..328; field y 600..1080; o.morning:true the same place in the light of the morning
//   lane     back (road, hedge) -> people on the road -> front (gate and grass). road between y 545 (x 620) .. 700 (x 1920) and the lower edge; it comes from far away on the left, bends behind the hedge at x 30..320, y 470..560. passers-by soles y 700..800; at the gate, behind it, soles y 880..960 (they can lean on the top bar, y 608..658, x 90..628); right of the gate free from x 720. gate posts x 0..94 and 626..708
//   stable   1757, night. back -> the five children in the straw -> front (straw before them, the partition on the right, the half door on the left). straw floor y 790..1040, x 250..1420; children sit between x 400 and 1400, seats y 850..960, size(y). wall line y 769..775. window x 1101..1349, y 184..357: moon behind the bars, its light on the wall x 830..1330. o.front:false = without the straw before them
//            A.breath(c,x,y,t,dir,ph) breath in the cold: x,y at the mouth, dir 1 to the right, ph: every child another number. straw in front starts at about y 940
//   light    A.light for lit(): evening orange from the right, morning yellow-white, lane noon, stable blue
const S=require('../set3'),{Art3,sm,cl,mix,sin,cos,R,poly,INK}=S,Q=require('./r6');
const sway=(A,c,k,t,y0,h,z,ph=0)=>{const g=S.gust(t*.9+ph);A.warp(c,k,([x,y])=>{const u=cl((y0-y)/h,0,1.2);return[x+z*u*u*(g*.9+.8*sin(t*1.6+ph+y*.01)),y+z*.18*u*sin(t*1.9+x*.02+ph)];});};
const EVE=[[[1560,300,'rgba(255,170,70,.26)'],[300,900,'rgba(120,50,70,.20)']]],MOR=[[[1700,100,'rgba(255,246,190,.16)'],[300,1000,'rgba(20,80,60,.08)']]];
// bands of the evening sky, and the sun that goes down very slowly behind the hills
function evening(c,C,Y,sun,t){const [a,b,d]=C;c.fillStyle=d;c.fillRect(-20,Y[1]-2,1960,420);poly(c,[[-20,-20],[1940,-20],[1940,Y[1]],[-20,Y[1]]],b);poly(c,[[-20,-20],[1940,-20],[1940,Y[0]-12],[-20,Y[0]+12]],a);const [x,y,r]=sun;c.fillStyle='rgba(255,250,170,.16)';c.beginPath();c.arc(x,y+t*.25,r*(1.5+.03*sin(t*.7)),0,7);c.fill();c.fillStyle='#fffa8c';c.beginPath();c.arc(x,y+t*.25,r,0,7);c.fill();}
const streak=(c,t,L,col)=>{c.fillStyle=col;for(const [x,y,w,v]of L){const X=-w+((x+w+t*v)%(1920+2*w));c.beginPath();c.ellipse(X,y,w/2,w*.035,0,0,7);c.ellipse(X+w*.16,y-w*.03,w*.24,w*.04,0,0,7);c.ellipse(X-w*.2,y+w*.03,w*.2,w*.026,0,0,7);c.fill();}};
class Wide{constructor(n='eve'){this.m=n==='morning';this.A=new Art3(this.m?'e4fieldm':'e4field');this.light=this.m?MOR:EVE;}
  size(y){return 255+(y-629)*1.02;}
  back(c,t,o={}){const A=this.A,Y=A.Y;if(this.m){c.fillStyle=Y.sky[0];c.fillRect(-20,-20,1960,345);c.fillStyle=Y.sky[2];c.fillRect(-20,318.6,1960,240);S.clouds(c,t,[[900,170,260,3.4],[1500,110,210,2.6],[1750,262,130,1.6]],-60,1980,'#f4fbff');}else{evening(c,Y.sky,[164,273],Y.sun,t);streak(c,t,[[900,226,420,3],[1700,120,360,2.2],[200,70,300,2.6]],'rgba(255,206,150,.55)');}
    A.still(c,'far');if(o.far)o.far(c);A.bush(c,'hedge',t,{yb:628,h:170,k:2.2});A.still(c,'gate','land');this.grass(c,t);A.still(c,'tree');Q.leafy(c,A,'leafL',t,{x:150,y:120,r:520,k:1.05});if(this.m&&o.stool!==false)this.stool(c);}
  grass(c,t){Q.tufts(c,t,[[420,700,.55],[860,664,.45],[1180,720,.6],[1640,700,.55],[560,860,.9],[1500,940,1.05],[1020,1040,1.25]],this.m?['#86cf33','#74ba28']:['#8db52a','#7ba322'],0);}
  stool(c,dx=0,dy=0){c.save();c.translate(dx,dy);S.shade(c,1146,886,104,8,.9,this.m?'110,180,50':'120,150,36');this.A.put(c,'stoolL');c.restore();}
  front(c,t){const A=this.A;sway(A,c,'flowL',t,1064,130,5);sway(A,c,'flowR',t,1064,130,5,1.3);S.motes(c,t,{n:10,x0:200,x1:1800,y0:420,y1:1000,a:.55,col:this.m?'255,255,235':'255,236,160'});}}
class Close{constructor(){this.A=new Art3('e4fieldc');this.light=EVE;}
  size(y){return 447+(y-595)*1.05;}
  back(c,t,o={}){const A=this.A,Y=A.Y;if(o.morning){c.fillStyle='#7bcffe';c.fillRect(-20,-20,1960,200);c.fillStyle='#fdef8d';c.fillRect(-20,150,1960,260);S.clouds(c,t,[[900,110,240,3]],-60,1980,'#f4fbff');}else{evening(c,Y.sky,[78,136.5],Y.sun,t);streak(c,t,[[1000,104,460,3.4],[300,44,330,2.6]],'rgba(255,206,150,.55)');}
    A.still(c,'far');if(o.far)o.far(c);A.bush(c,'hedge',t,{yb:594,h:300,k:2.8});A.still(c,'land');Q.tufts(c,t,[[240,650,.9],[760,628,.7],[1380,660,.95],[1740,760,1.3],[90,900,1.7],[1180,1060,2]],['#84c52e','#74b326'],0);}
  front(c,t){Q.leafy(c,this.A,'leafL',t,{x:-40,y:-60,r:300,k:1.3});S.motes(c,t,{n:10,x0:200,x1:1800,y0:320,y1:1000,a:.55,col:'255,236,160'});}}
class Lane{constructor(){this.A=new Art3('e4lane');this.light=[[[400,0,'rgba(255,250,200,.12)'],[1500,1080,'rgba(140,90,40,.08)']]];}
  size(y){return 1.25*(y-449);}
  back(c,t,o={}){const A=this.A,Y=A.Y;const g=c.createLinearGradient(0,0,0,360);Y.sky.forEach((k,i)=>g.addColorStop(i/(Y.sky.length-1),k));c.fillStyle=g;c.fillRect(-20,-20,1960,480);S.clouds(c,t,[[474,176,470,4.6],[1790,178,300,3],[1120,250,170,2]],-80,2000,'#fff8ec');A.still(c,'far');A.bush(c,'hedge',t,{yb:600,h:210,k:2.4});
    // dust that the wind takes along the road
    for(let i=0;i<5;i++){const T=10+i*1.7,u=((t+i*4.1)%T)/T,x=mix(500,2200,u),y=700+((i*.618)%1)*260,a=.20*sin(u*Math.PI);c.fillStyle=`rgba(255,240,214,${Math.max(0,a).toFixed(3)})`;c.beginPath();c.ellipse(x,y,110,7,0,0,7);c.ellipse(x-60,y-8,56,5,0,0,7);c.fill();}}
  front(c,t,o={}){const A=this.A;if(o.gate!==false)A.still(c,'gate');A.warp(c,'grassF',([x,y])=>{const u=cl((1040-y)/46,0,1);return[x+u*2.6*(S.gust(t)*.8+sin(t*1.7+x*.03)),y];});S.motes(c,t,{n:8,x0:400,x1:1800,y0:420,y1:1000,a:.5,col:'255,255,235'});}}
class Stable{constructor(){this.A=new Art3('e4stable');this.A.tint=x=>x==='#1a1512'?'#070a12':x;this.light=[[[1250,260,'rgba(150,196,255,.16)'],[500,1000,'rgba(14,28,84,.52)']]];}
  size(y){return 560+(y-775)*1.15;}
  // a thin cloud before the moon now and then: the light on the wall grows less and comes back
  veil(t){return .5+.5*sin(t*.32-1.2);}
  back(c,t,o={}){const A=this.A,Y=A.Y;S.inside(c,Y.win,x=>{x.fillStyle=Y.sky;x.fillRect(1080,160,290,220);S.stars(x,t,[[1124,214,1.6],[1160,300,1.4],[1216,230,1.5],[1236,330,1.5],[1330,320,1.4]]);const [mx,my,r]=Y.moon;x.fillStyle='rgba(200,224,255,.16)';x.beginPath();x.arc(mx,my,r*1.5,0,7);x.fill();x.fillStyle='#eef4fb';x.beginPath();x.arc(mx,my,r,0,7);x.fill();const v=this.veil(t);S.nightcloud(x,mx+150-300*((t*.051+.19)%1),my+12,.5,`rgba(34,74,142,${(.35+.5*v).toFixed(3)})`);},2);
    A.still(c,'room');const k=.5*this.veil(t);if(k>.01){c.save();c.globalAlpha=k;poly(c,Y.beam,Y.wall);c.restore();}
    S.inside(c,Y.beam,x=>S.motes(x,t,{n:16,x0:830,x1:1340,y0:270,y1:768,a:.55*(1-k),col:'214,232,255'}));}
  // the straw before the children: the drawn front edge, and clumps along its upper edge that give a little
  straw(c,t){const s0=this.A.Y.straw[0],C=[s0,s0,'#94acbd'],a=(x)=>946+10*sin(x*.0183)+6*sin(x*.0496);this.A.still(c,'strawF');
    const clump=(x,y,s,ph)=>{const B=[];for(let i=0;i<7;i++){const u=i/6*2-1,w=.05*sin(t*.9+ph+i*.7),h=(40-15*u*u)*s*(1+.25*S.rnd(i+ph*9,5)),an=u*1.12+w+(S.rnd(i+ph*5,8)-.5)*.3;B.push([x+u*26*s,y+4*Math.abs(u),an,h,Math.abs(u)]);}B.sort((p,q)=>q[4]-p[4]);const P=([X,Y,an,h])=>{const ex=X+Math.sin(an)*h*1.25,ey=Y-Math.cos(an)*h;c.beginPath();c.moveTo(X-8*s,Y);c.quadraticCurveTo(X+Math.sin(an)*h*.4-6*s,Y-h*.62,ex,ey);c.quadraticCurveTo(X+Math.sin(an)*h*.55+5*s,Y-h*.42,X+8*s,Y);};c.lineJoin='round';for(const b of B){P(b);c.closePath();c.fillStyle=C[Math.round(b[3])%3];c.fill();P(b);c.strokeStyle='#10131c';c.lineWidth=3;c.stroke();}c.fillStyle=C[0];c.beginPath();c.ellipse(x,y+9*s,40*s,11*s,0,0,7);c.fill();};
    for(let i=0;i<14;i++){const x=352+i*79+22*sin(i*2.3);if(x<1400)clump(x,a(x)+8,.8+.45*S.rnd(i,41),i);}}
  breath(c,x,y,t,dir=1,ph=0){Q.breath(c,x,y,t,dir,ph,'206,226,250');}
  front(c,t,o={}){const A=this.A;if(o.front!==false)this.straw(c,t);A.still(c,'post','gate');S.motes(c,t,{n:6,x0:300,x1:1400,y0:500,y1:1000,a:.3,col:'206,226,255'});}}
module.exports={wide:n=>new Wide(n),close:()=>new Close(),lane:()=>new Lane(),stable:()=>new Stable()};
