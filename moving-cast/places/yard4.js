// Gumbowie: the veggie patch in the dark, and the yard in the evening with table and step (Episode 4, scenes 15 and 16). Built by build_rest4.py.   const K=require('./places/yard4');  K.veggie() K.yard()
//   A.back(c,t,o) -> people and the cow -> A.front(c,t,o)
//   veggie   night. the bed x 645..1920: its far board y 600..760, earth y 710..845, front row of lettuces y 838..960, front board y 925..1068. Blossom stands IN the bed: hooves y 790..850, front() draws the front row and the front board before her (o.bed:false not). red ground y 458..1080; people left of the bed or before it soles y 640..1060 (x 200..900), size(y). horizon y 457
//            o.torch:{x,y,r} 0..1 in .on: the light of a torch on the picture, the rest stays dark (front draws it, over everybody): {on:1,x:1200,y:640,r:420}; o.dark 0..1 how dark it is without the torch (default 0 = as drawn)
//   yard     evening. table x 1183..1608, top y 594..652, legs to y 922: front() draws it (o.table:false not), things on it y 615..640; who sits behind it soles y 860..900. chair x 1617..1882, seat y 703..752 (o.chair:false if somebody brings his own). the step: two steps on the left, upper top y 775..850 (x 0..830), lower top y 923..1003 (x 0..930). sitting on the upper one: seat y 800..830, feet on the lower one y 950..990. standing on the red ground: soles y 700..1060, size(y)
//   light    veggie: blue moonlight; yard: orange from the left
const S=require('../set3'),{Art3,sm,cl,mix,sin,cos,R,poly}=S,Q=require('./r6');
const streak=(c,t,L,col)=>{c.fillStyle=col;for(const [x,y,w,v]of L){const X=-w+((x+w+t*v)%(1920+2*w));c.beginPath();c.ellipse(X,y,w/2,w*.035,0,0,7);c.ellipse(X+w*.16,y-w*.03,w*.24,w*.04,0,0,7);c.ellipse(X-w*.2,y+w*.03,w*.2,w*.026,0,0,7);c.fill();}};
class Veggie{constructor(){this.A=new Art3('e4veggie');this.light=[[[300,0,'rgba(60,90,170,.30)'],[1500,1080,'rgba(10,12,56,.50)']]];}
  size(y){return .884*(y-299);}
  back(c,t,o={}){const A=this.A,Y=A.Y;S.sky(c,[[0,Y.sky[0]],[.5,Y.sky[1]],[1,Y.sky[2]]],[-20,-20,1940,400]);c.fillStyle=Y.sky[2];c.fillRect(-20,399,1960,80);S.stars(c,t,Y.stars);S.nightcloud(c,-320+(t*9+900)%2500,210,1.1,'rgba(8,32,88,.55)');A.still(c,'land');Q.leafy(c,A,'leafL',t,{x:170,y:60,r:420,k:1});S.drip(c,t,130,420,452,{s:.5,every:3.1});}
  front(c,t,o={}){const A=this.A;if(o.bed!==false)A.still(c,'bedF');S.moth(c,900,520,t+2,1.1,1);if(o.dark||o.torch){const d=o.dark??.55,T=o.torch;c.save();c.beginPath();c.rect(-200,-200,2400,1500);if(T&&T.on>0){const w=3*sin(t*1.7),r=T.r*T.on;c.moveTo(T.x+w+r,T.y);c.ellipse(T.x+w,T.y+2*sin(t*1.3),r,r*(T.sq??.92),0,0,7,true);}c.clip('evenodd');c.fillStyle=`rgba(3,5,26,${d})`;c.fillRect(-200,-200,2400,1500);c.restore();if(T&&T.on>0){c.fillStyle=`rgba(255,238,170,${.15*T.on})`;c.beginPath();c.ellipse(T.x+3*sin(t*1.7),T.y+2*sin(t*1.3),T.r*T.on,T.r*T.on*(T.sq??.92),0,0,7);c.fill();}}}}
class Yard{constructor(){this.A=new Art3('e4yard');this.light=[[[0,200,'rgba(255,170,90,.22)'],[1900,1000,'rgba(90,20,60,.24)']]];}
  size(y){return 1.18*(y-378);}
  back(c,t,o={}){const A=this.A,Y=A.Y;c.fillStyle=Y.sky[2];c.fillRect(-20,-20,1960,520);c.fillStyle=Y.sky[1];c.fillRect(-20,-20,1960,274);c.fillStyle=Y.sky[0];c.fillRect(-20,-20,1960,145);streak(c,t,[[900,90,460,3],[1600,170,380,2.4],[420,214,300,2]],'rgba(255,226,190,.45)');A.still(c,'land');
    // the grass at the edge of the red ground and the tuft at the tree
    const g=S.gust(t*.9);A.warp(c,'tuft',([x,y])=>{const u=cl((676-y)/110,0,1.1);return[x+u*u*5*(g+.8*sin(t*1.6+x*.02)),y];});for(const [x,y,s]of[[860,770,.8],[1700,560,.6],[1010,596,.55],[1820,1040,1.5]])Q.tufts(c,t,[[x,y,s]],['#d8a93c','#c08f2e'],2);
    c.fillStyle=Y.shade;if(o.table!==false)poly(c,[[1170,919],[1216,856],[1516,856],[1576,919]],Y.shade);if(o.chair!==false){poly(c,[[1656,902],[1722,864],[1860,876],[1776,920]],Y.shade);A.put(c,'chair');}A.still(c,'steps');Q.leafy(c,A,'leafL',t,{x:200,y:60,r:480,k:1.1});}
  table(c){this.A.put(c,'table');}
  front(c,t,o={}){if(o.table!==false)this.table(c);S.motes(c,t,{n:9,x0:200,x1:1800,y0:420,y1:1000,a:.5,col:'255,226,170'});S.moth(c,1380,440,t+1,1.2,.9);}}
module.exports={veggie:()=>new Veggie(),yard:()=>new Yard()};
