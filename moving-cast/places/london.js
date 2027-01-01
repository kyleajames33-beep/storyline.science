// London, 1802: the print-shop window (Episode 4, scene 11). Built by build_rest4.py.   const K=require('./places/london');  K.wide() K.close()
//   A.back(c,t,{out(c), copper:0..1}) -> people (backs of the crowd) -> A.front(c,t)      the print (cows coming out of people) hangs in the window of both. out(c): somebody in the dark doorway. copper: the copper door stands in the doorway, 0 shut .. 1 open (left out: only the dark)
//   wide     window glass x 60..915, y 60..640; the print x 205..652, y 166..548; sill y 640..690; pavement y 830..900 (x 0) .. 800..880 (x 1300), kerb to y 1000 (x 0) .. 895 (x 1300); street below. crowd before the window soles y 880..1000, size(y). doorway x 1088..1253, y 140..820, its step y 820..860. sky free top right
//   close    print x 410..1035, y 48..478; window sill y 562..605; pavement y 812..985, kerb to y 1010; crowd soles y 900..1060, size(y). doorway x 1512..1801, y 26..770; step y 770..812: who stands in it soles y 785
//   light    white daylight from the upper left
const S=require('../set3'),{Art3,sm,cl,mix,sin,cos,R,poly}=S,Q=require('./r6'),Hut=require('./hut').hut().constructor;let PR=null,HC=null;
// the print hangs in the frame: q = the four corners of the sheet, keeps its own shape
function print(c,q,cream,h=.95){PR=PR||new Art3('e4print');const {w,h:H}=PR.Y,len=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),W=(len(q[0],q[1])+len(q[3],q[2]))/2,V=(len(q[0],q[3])+len(q[1],q[2]))/2,uw=V*h*w/H/W,u0=(1-uw)/2,v0=(1-h)/2;poly(c,S.widen(q,2),cream);PR.warp(c,'print',([x,y])=>{const u=u0+uw*x/w,v=v0+h*y/H,a=[mix(q[0][0],q[1][0],u),mix(q[0][1],q[1][1],u)],b=[mix(q[3][0],q[2][0],u),mix(q[3][1],q[2][1],u)];return[mix(a[0],b[0],v),mix(a[1],b[1],v)];});}
// the glass before it: a broad light that wanders over it, and now and then the shadow of somebody who walks past behind us
function pane(c,t,P){S.inside(c,P,x=>{for(const [v,w,a,o]of[[62,120,.10,0],[62,34,.12,190],[-38,70,.06,700]]){const X=((t*v+o)%2600+2600)%2600-500;poly(x,[[X,-20],[X+w,-20],[X+w-330,760],[X-330,760]],`rgba(255,255,255,${a})`);}});}
function copper(c,t,d,x,y,sx,sy){HC=HC||new Hut('e4hutwinter');const A=HC.A;c.save();c.translate(x,y);c.scale(sx,sy);c.translate(-957,-870);if(d>.004)HC.behind(c,t,{behind:'shed',dim:.18});else S.inside(c,A.Y.hole,q=>A.put(q,'leafC'),2);A.put(c,'ring');if(d<=.004)A.put(c,'hingeC');else HC.leaf(c,d);c.restore();}
const L=[[[300,0,'rgba(255,250,230,.12)'],[1500,1080,'rgba(60,40,70,.14)']]];
class Wide{constructor(){this.A=new Art3('e4london');this.light=L;}
  size(y){return 1.48*(y-470);}
  back(c,t,o={}){const A=this.A,Y=A.Y;S.inside(c,S.box(1470,-20,1940,420),x=>{const g=x.createLinearGradient(0,0,0,400);g.addColorStop(0,Y.sky[0]);g.addColorStop(1,Y.sky[1]);x.fillStyle=g;x.fillRect(1470,-20,480,450);S.clouds(x,t,[[1742,96,164,3],[1880,136,80,2.2],[1560,190,120,2]],1440,1980,'#ffffff');for(const [a,b,i]of[[1548,24,0],[1618,90,.3],[1686,156,.55]])Q.smoke(x,t,a,b,.95,'240,244,250',.62,i);});
    S.inside(c,Y.door,x=>{x.fillStyle='#2f1d12';x.fillRect(1060,100,240,780);if(o.out)o.out(x);if(o.copper!==undefined)copper(x,t,o.copper,1172,824,.46,.80);},2);print(c,Y.paper,Y.cream);A.still(c,'room');pane(c,t,S.box(62,60,914,640));}
  front(c,t){S.motes(c,t,{n:8,x0:900,x1:1850,y0:300,y1:900,a:.3,col:'255,250,235'});}}
class Close{constructor(){this.A=new Art3('e4londonc');this.light=L;}
  size(y){return 600+(y-812)*1.05;}
  back(c,t,o={}){const A=this.A,Y=A.Y;S.inside(c,Y.door,x=>{x.fillStyle='#2f1d12';x.fillRect(1480,0,360,820);if(o.out)o.out(x);if(o.copper!==undefined)copper(x,t,o.copper,1656,776,.845,.90);},2);if(o.copper>.3){}print(c,Y.paper,Y.cream,.97);A.still(c,'room');pane(c,t,S.box(104,0,1334,562));
    // a cloud passes before the sun now and then
    const k=.045*(1+sin(t*.33));c.fillStyle=`rgba(40,30,80,${k.toFixed(3)})`;c.fillRect(-20,-20,1960,1120);}
  front(c,t){S.motes(c,t,{n:8,x0:200,x1:1800,y0:100,y1:900,a:.3,col:'255,250,235'});}}
module.exports={wide:()=>new Wide(),close:()=>new Close()};
