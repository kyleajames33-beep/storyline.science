// The garden of Doctor Jenner's hut (Episode 4). Built by build_garden4.py.   const K=require('./places/garden');  K.wide('day'|'dusk') K.close() K.tree() K.hutDoor() K.duskDoor() K.nightStep()
//   A.back(c,t,o) -> people -> A.front(c,t,o)      o.far(c) in all of them: drawn beyond the hedge, in front of the hills (Blossom's head, the neighbour with his shears)
//   wide     hedge foot y 689, hedge top y 535..550; lawn from y 689 down; path y 712..775 from the door (530,760) to the right; hut door x 303..548, y 296..715, its step y 720..755, x 288..524; bench x 23..269, seat y 650; tree: branch (James sits on its upper edge): (1000,245) (1100,240) (1200,258) (1300,290) (1400,287) (1500,273) (1600,276) (1700,298); its lower edge y 313..395; trunk x 1700..1920, roots from x 1355, y 945
//            order: back (sky, hills, hedge, lawn, hut, tree) -> people -> front (flowers in the corners). Somebody behind the trunk: o.tree:false, draw them, then A.tree(c,t). A.branch(c): only the branch again, over the seat of somebody who sits on it
//   close    hut door x 48..252, y 97..575, step y 575..625; hedge foot y 546, top y 352..370; path y 565..655; people on the lawn y 640..1060. Leaves and the apple top right hang in front of people, the flowers on the right stand behind them (y 563)
//   tree     under the branch: its upper edge (300,318) (500,296) (700,306) (900,325) (1100,328) (1300,310) (1500,292) (1700,304) (1800,320); lower edge (400,394) (700,404) (1000,425) (1300,412) (1500,398); roots to y 1060; hedge foot y 681, top y 560
//   hutDoor  the door stands open, flat against the wall. opening x 745..1183, y 104..933, middle 964, black inside: o.out(c) draws who stands in it (soles y 930, size(930)); step y 933..1010, x 717..1217: somebody on the step soles y 960..975, in front of it y 1030..1075
//   duskDoor o.door 0 shut .. 1 open (into the hut, hinge on the left). o.out(c) somebody inside, behind the edge of the leaf; o.inside 0..1 candle light in there. opening x 676..1229, y 94..939, middle 952, ring of the door (1160,518); step top y 939..980, x 340..1565, its front to y 1052. soles on the step y 958..975; sitting on it: seat y 955..970, feet y 1060..1078
//   nightStep the same at night. o.moon 0..1 the moon goes its way once across the piece of sky on the right (left out: as drawn); o.marks 0..15 chalk marks on the door, 4.5 = four are there and the fifth is half drawn
//   light    A.light for lit(): day soft from above; dusk orange from the right; night blue
const S=require('../set3'),{Art3,sm,cl,mix,sin,cos,R,poly}=S,Q=require('./r6');
const sky3=(c,C,y0,y1)=>{const g=c.createLinearGradient(0,y0,0,y1);C.forEach((k,i)=>g.addColorStop(i/(C.length-1),k));c.fillStyle=g;c.fillRect(-20,-20,1960,y1+260);};
const bands=(c,C,Y)=>{c.fillStyle=C[2];c.fillRect(-20,Y[1]-2,1960,700);c.fillStyle=C[1];c.fillRect(-20,Y[0]-2,1960,Y[1]-Y[0]+2);c.fillStyle=C[0];c.fillRect(-20,-20,1960,Y[0]+20);};
// flowers: everything above y0 gives, the higher the more
const sway=(A,c,k,t,y0,h,z,ph=0)=>{const g=S.gust(t*.9+ph);A.warp(c,k,([x,y])=>{const u=cl((y0-y)/h,0,1.2);return[x+z*u*u*(g*.9+.8*sin(t*1.6+ph+y*.01)),y+z*.18*u*sin(t*1.9+x*.02+ph)];});};
const top=(A,c,t,yb,h,k)=>A.bush(c,'hedge',t,{yb,h,k});
const DAYL=[[[300,0,'rgba(255,250,200,.12)'],[1500,1080,'rgba(20,80,50,.07)']]],DUSKL=[[[1700,420,'rgba(255,140,70,.22)'],[200,900,'rgba(50,20,90,.34)']]],NIGHTL=[[[1750,160,'rgba(70,90,160,.36)'],[300,900,'rgba(8,10,44,.56)']]];
class Wide{constructor(n='day'){this.d=n==='dusk';this.A=new Art3(this.d?'e4gardend':'e4garden');this.light=this.d?DUSKL:DAYL;}
  size(y){return 406+(y-752)*.95;}
  back(c,t,o={}){const A=this.A,Y=A.Y;if(this.d){bands(c,Y.sky,[213,358]);S.clouds(c,t,[[594,100,300,3]],-60,1980,'#b894bd');S.clouds(c,t,[[1622,224,170,2]],-60,1980,'#d8869a');}else{sky3(c,Y.sky,0,430);S.clouds(c,t,[[594,98,300,4],[1622,222,172,2.6],[1060,330,120,1.8]],-60,1980,'#fbf7f2');}
    A.still(c,'far');if(o.far)o.far(c);top(A,c,t,690,150,2.4);A.still(c,'land');sway(A,c,'ger',t,590,116,3.4);Q.leafy(c,A,'leafL',t,{x:0,y:-40,r:260,k:.8});if(o.tree!==false)this.tree(c,t);}
  branch(c){S.inside(c,S.box(820,180,1680,560),x=>this.A.still(x,'tree'));}
  tree(c,t){const A=this.A;A.still(c,'tree');Q.leafy(c,A,'leafB',t,{x:960,y:230,r:330,k:1.05,ph:1});Q.leafy(c,A,'leafT',t,{x:1860,y:80,r:520,k:1.05,ph:2.4});}
  front(c,t,o={}){const A=this.A;sway(A,c,'flowL',t,890,190,5);sway(A,c,'flowR',t,1010,230,6,1.4);S.motes(c,t,this.d?{n:9,x0:600,x1:1800,y0:600,y1:1000,a:.5,col:'255,226,150'}:{n:9,x0:500,x1:1700,y0:420,y1:1000,a:.5,col:'255,255,235'});}}
class Close{constructor(){this.A=new Art3('e4gardenc');this.light=DAYL;}
  size(y){return 462+(y-610)*.95;}
  back(c,t,o={}){const A=this.A;sky3(c,A.Y.sky,0,250);S.clouds(c,t,[[736,120,330,4.4],[1522,162,206,2.8]],-60,1980,'#fbf7f2');A.still(c,'far');if(o.far)o.far(c);top(A,c,t,546,190,2.8);A.still(c,'land');sway(A,c,'flowR',t,562,200,5.4);}
  front(c,t,o={}){Q.leafy(c,this.A,'leafT',t,{x:1900,y:-60,r:420,k:1.25});S.motes(c,t,{n:9,x0:400,x1:1700,y0:320,y1:1000,a:.5,col:'255,255,235'});}}
class Tree{constructor(){this.A=new Art3('e4gardent');this.light=DAYL;}
  size(y){return 620+(y-1040)*.95;}
  back(c,t,o={}){const A=this.A;sky3(c,A.Y.sky,0,460);S.clouds(c,t,[[620,190,330,4.4],[1330,120,220,3]],-60,1980,'#fbf7f2');A.still(c,'far');if(o.far)o.far(c);top(A,c,t,682,120,2.4);A.still(c,'land');this.shade(c,t);if(o.tree!==false)this.tree(c,t);}
  // the shadow of the leaves on the grass
  shade(c,t){c.fillStyle='rgba(84,140,30,.26)';c.beginPath();for(let i=0;i<15;i++){const x=1120+S.rnd(i,73)*560+12*sin(t*.9+i*1.3)+5*sin(t*2.1+i),y=890+S.rnd(i,59)*150+3*sin(t*1.3+i),a=-.2+.12*sin(t*1.1+i);c.moveTo(x+46,y);c.ellipse(x,y,46,9,a,0,7);c.moveTo(x+66,y+8);c.ellipse(x+40,y+8,26,7,.3,0,7);}c.fill('nonzero');}
  branch(c){S.inside(c,S.box(260,260,1740,470),x=>this.A.still(x,'tree'));}
  tree(c,t){const A=this.A;A.still(c,'tree');Q.leafy(c,A,'leafB',t,{x:300,y:330,r:330,k:1.2,ph:1});Q.leafy(c,A,'leafT',t,{x:1900,y:100,r:330,k:1.2,ph:2.4});}
  front(c,t){S.motes(c,t,{n:9,x0:200,x1:1700,y0:420,y1:1000,a:.5,col:'255,255,235'});}}
class HutDoor{constructor(){this.A=new Art3('e4gardenh');this.light=DAYL;}
  size(y){return 800+(y-933)*.9;}
  back(c,t,o={}){const A=this.A;S.inside(c,S.box(1600,-20,1940,830),x=>{sky3(x,A.Y.sky,0,320);S.clouds(x,t,[[1808,186,190,3]],1500,2000,'#fbf7f2');A.still(x,'far');if(o.far)o.far(x);top(A,x,t,804,290,3);});S.inside(c,A.Y.hole,x=>{x.fillStyle='#150a06';x.fillRect(700,80,520,900);if(o.out)o.out(x);},2);A.still(c,'land');Q.tufts(c,t,[[1800,905,.9],[140,1040,1.2],[560,1052,1]],['#8fbf2c','#79a822'],2);A.put(c,'step');}
  front(c,t){S.motes(c,t,{n:8,x0:200,x1:1800,y0:200,y1:1000,a:.45,col:'255,255,235'});}}
class Door4{constructor(night){this.n=night;this.A=new Art3(night?'e4nightstep':'e4duskdoor');this.light=night?NIGHTL:DUSKL;if(night)this.A.tint=x=>x==='#1a1512'?'#06060d':x;}
  size(y){return 815+(y-939)*.9;}
  sky(c,t,o){const A=this.A,Y=A.Y;S.inside(c,S.box(1518,-20,1940,870),x=>{if(!this.n){bands(x,Y.sky,[247,384]);S.clouds(x,t,[[1700,150,200,3]],1480,1960,'#a793d6');S.clouds(x,t+40,[[1800,330,150,2]],1480,1960,'#e59ab0');}
      else{const g=x.createLinearGradient(0,0,0,440);g.addColorStop(0,Y.sky[0]);g.addColorStop(1,Y.sky[1]);x.fillStyle=g;x.fillRect(1500,-20,460,620);S.stars(x,t,Y.stars);let mx=1729.5,my=174.5;if(o.moon!==undefined){const u=o.moon;mx=mix(2010,1440,u);my=452-318*Math.sin(Math.PI*(.06+.82*u));}x.fillStyle='rgba(255,236,160,.10)';x.beginPath();x.arc(mx,my,98,0,7);x.fill();x.fillStyle='#ffe78c';x.beginPath();x.arc(mx,my,65,0,7);x.fill();x.fillStyle='#f4d677';for(const [a,b,r]of[[-22,-18,12],[20,14,15],[-10,26,8]]){x.beginPath();x.arc(mx+a,my+b,r,0,7);x.fill();}S.nightcloud(x,1560+(t*7+80)%620,250,.55,'rgba(10,26,66,.75)');}
      A.still(x,'far');if(o.far)o.far(x);top(A,x,t,858,300,2.8);});}
  // the leaf goes into the hut: hinge x 676 on the left
  leaf(c,d){const A=this.A;if(d<.004){A.put(c,'leaf');return;}const a=d*78*R,W=553,hy=560,at=(x,y)=>{const u=(x-676)/W,q=1/(1+.30*u*sin(a));return[676+u*W*cos(a)*q,hy+(y-hy)*q];};const p=at(1229,180),b=at(1229,939),w=16*sin(a);poly(c,[[p[0]-2,p[1]],[p[0]+w,p[1]+4],[b[0]+w,b[1]-4],[b[0]-2,b[1]]],this.n?'#2a2029':'#4b2d30',S.INK,4);A.warp(c,'leaf',([x,y])=>at(x,y));}
  back(c,t,o={}){const A=this.A,d=cl(o.door||0);this.sky(c,t,o);S.inside(c,A.Y.hole,x=>{if(d>.003){x.fillStyle='#1c0c0e';x.fillRect(640,70,640,900);const k=o.inside??(this.n?0:1);if(k>0){x.fillStyle=`rgba(190,104,36,${.34*k+.03*sin(t*6.3)*k})`;x.beginPath();x.ellipse(1150,700,330,420,0,0,7);x.fill();}if(o.out)o.out(x);}this.leaf(x,d);},2);A.still(c,'land');A.put(c,'step');if(o.marks&&d<.02)this.chalk(c,o.marks);}
  // tallies on the door, as somebody scratches them with a lump of chalk: four and one across
  chalk(c,n){const L=(x0,y0,x1,y1,u,j)=>{c.strokeStyle=this.n?'#d9d6e2':'#f3e9e2';c.lineCap='round';c.lineWidth=8;c.beginPath();c.moveTo(x0,y0);const m=10;for(let i=1;i<=m;i++){const v=u*i/m;c.lineTo(mix(x0,x1,v)+2.2*sin(v*5+j*2),mix(y0,y1,v)+1.2*sin(v*9+j));}c.stroke();};
    for(let i=0;i<Math.min(15,Math.ceil(n));i++){const u=cl(n-i),g=Math.floor(i/5),k=i%5,x=716,y=[372,496,620][g];if(k<4)L(x+k*34+3*sin(i*3),y+5*sin(i*5),x+k*34+4*sin(i*7)-5,y+84+4*sin(i*2),u,i);else L(x-22,y+70,x+128,y+14,u,i);}}
  front(c,t){if(!this.n)S.motes(c,t,{n:7,x0:300,x1:1850,y0:300,y1:1000,a:.35,col:'255,210,160'});}}
module.exports={wide:n=>new Wide(n),close:()=>new Close(),tree:()=>new Tree(),hutDoor:()=>new HutDoor(),duskDoor:()=>new Door4(false),nightStep:()=>new Door4(true)};
