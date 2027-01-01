// The hold of the ship, the Atlantic 1803 (Episode 4, scene 12). Built by build_rest4.py.   const K=require('./places/ship');  K.wide() K.close()
//   EVERYTHING LEANS: back() and front() lean by themselves. For the people: cam(c,...CM); A.lean(c,t,o); draw them (inside lit() too). o.roll 0..1.5 how much she rolls (1 is usual: about 2.5 degrees to each side, 10 s there and back), 0 = still
//   A.back(c,t,o) -> hammocks, people -> A.front(c,t,o)
//   wide     floor y 575 (far) .. 1080; wall line left y 780 (x 88) to 575, right y 990 (x 1900) to 600; lantern hangs at (806,0), flame (805,200): its light lies on the floor, middle (819,828), 490 x 114, and wanders with it. posts x 15..108 and 1585..1755 (feet y 885, 945). people soles y 640..1060, size(y)
//            A.hooks = [[top],[tip]] of the 11 hooks: left 0 (337,112) 1 (480,200) 2 (551,252) 3 (597,272) 4 (643,304) 5 (668,320), right 6 (1584,240) 7 (1478,285) 8 (1375,326) 9 (1287,360) 10 (1252,370). A.hook(i,t,o) = its tip right now, for the rope of a hammock
//   close    wall, lantern (962,20), flame (962,250), its light on the wall round (963,245) r 162. floor line y 679; the box with the boys: soles y 820..1040, size(y). porthole middle (366,286), beam y 463..505
//   light    lantern, warm, the corners dark: A.light
const S=require('../set3'),{Art3,sm,cl,mix,sin,cos,R,poly}=S,K=1920/1672;
const roll=(t,o={})=>(o.roll??1)*(2.3*sin(t*.62)+.45*sin(t*1.13+1));
const swing=(t,o,i=0)=>-1.55*roll(t-.28-.05*(i%4),o)+(o&&o.roll===0?.3:.5)*sin(t*1.9+i*1.3);
class Base{lean(c,t,o={}){const k=o.roll??1,z=1+.088*Math.min(1.5,k);c.translate(960,720);c.rotate(roll(t,o)*R);c.scale(z,z);c.translate(-960,-720);}
  ports(c,t,o){const A=this.A;A.Y.holes.forEach((P,i)=>S.inside(c,P,x=>{const X=P.map(p=>p[0]),Y=P.map(p=>p[1]),x0=Math.min(...X),x1=Math.max(...X),y0=Math.min(...Y),y1=Math.max(...Y),h=y1-y0,m=(y0+y1)/2,r=roll(t,o)*(x0<960?1:-1),s=m+h*(.34-.13*r)+h*.03*sin(t*1.7+i);x.fillStyle='#062350';x.fillRect(x0-3,y0-3,x1-x0+6,h+6);for(let j=0;j<4;j++){const k=.6+.4*sin(t*1.5+i*2+j*3);x.fillStyle=`rgba(226,232,255,${k.toFixed(3)})`;x.beginPath();x.arc(mix(x0,x1,.2+.62*S.rnd(i*5+j,3)),mix(y0,y1,.10+.48*S.rnd(i*5+j,7))-h*.13*r,Math.max(1.3,h*.012),0,7);x.fill();}x.fillStyle='#03142f';x.beginPath();x.moveTo(x0-4,s);for(let q=0;q<=8;q++)x.lineTo(mix(x0,x1,q/8),s+h*.022*sin(q*1.7+t*2.1+i));x.lineTo(x1+4,y1+4);x.lineTo(x0-4,y1+4);x.closePath();x.fill();},1.5));}
  disc(c,t,o,dx,dy){const Y=this.A.Y,[x,y,rx,ry,a]=Y.disc,f=.5+.25*sin(t*5.1)+.25*sin(t*8.7+1);c.fillStyle=Y.lit;c.beginPath();c.ellipse(x+dx,y+dy,rx*(.985+.02*f),ry*(.985+.02*f),a,0,7);c.fill();this.A.put(c,'lines');}
  lamp(c,t,o){const A=this.LA||this.A,Y=A.Y,a=swing(t,o),[x,y]=Y.lamptop,[[fx,fy],[,f1]]=Y.flame,h=fy-f1,j=.06*sin(t*9.3)+.05*sin(t*14.1+1);c.save();c.translate(x,y);c.rotate(a*R);c.translate(-x,-y);S.glow(c,fx,fy-h*.4,h*3.2,.20+.03*sin(t*7.3),'255,190,80');A.put(c,'lantern');const H=h*(1.02+j),w=h*.36,l=h*.06*sin(t*5.7);c.fillStyle='#ffc21f';c.beginPath();c.moveTo(fx+l,fy-H);c.bezierCurveTo(fx+w*.4+l*.5,fy-H*.66,fx+w,fy-H*.46,fx+w,fy-w*.82);c.bezierCurveTo(fx+w,fy+w*.20,fx-w,fy+w*.20,fx-w,fy-w*.82);c.bezierCurveTo(fx-w,fy-H*.46,fx-w*.4+l*.5,fy-H*.66,fx+l,fy-H);c.fill();c.fillStyle='#ffe88a';c.beginPath();c.ellipse(fx,fy-w*.72,w*.46,w*.62*(1+j),0,0,7);c.fill();c.restore();}}
class Wide extends Base{constructor(){super();this.A=new Art3('e4ship');this.LA=new Art3('e4shipc');this.hooks=this.A.Y.hooks;this.light=[[[800,420,'rgba(255,180,90,.20)'],[1700,980,'rgba(30,6,20,.40)']]];}
  size(y){return 1.476*(y-460);}
  hook(i,t,o={}){const [a,b]=this.hooks[i];return S.rot(b,a,swing(t,o,i));}
  back(c,t,o={}){const A=this.A;c.save();this.lean(c,t,o);this.ports(c,t,o);A.still(c,'room');const a=swing(t,o);this.disc(c,t,o,-520*sin(a*R),0);this.hooks.forEach(([p],i)=>A.turn(c,'h'+i,p,swing(t,o,i)));if(!o.lampFront)this.oil(c,t,o);c.restore();}
  // the same lantern as in the close drawing
  oil(c,t,o){c.save();c.translate(806,2);c.scale(.95,.95);c.translate(-962,-20);this.lamp(c,t,o);c.restore();}
  front(c,t,o={}){c.save();this.lean(c,t,o);if(o.lampFront)this.oil(c,t,o);S.motes(c,t,{n:12,x0:420,x1:1250,y0:200,y1:860,a:.45,col:'255,206,130'});c.restore();}}
class Close extends Base{constructor(){super();this.A=new Art3('e4shipc');this.light=[[[962,250,'rgba(255,180,90,.20)'],[1860,1040,'rgba(30,6,20,.42)']]];}
  size(y){return 640+(y-679)*.95;}
  back(c,t,o={}){const A=this.A;c.save();this.lean(c,t,o);this.ports(c,t,o);A.still(c,'room');const a=swing(t,o);this.disc(c,t,o,-230*sin(a*R),0);A.turn(c,'rope',A.Y.rope,swing(t,o,2)*.8);this.lamp(c,t,o);c.restore();}
  front(c,t,o={}){c.save();this.lean(c,t,o);S.motes(c,t,{n:12,x0:560,x1:1400,y0:100,y1:900,a:.45,col:'255,206,130'});c.restore();}}
module.exports={wide:()=>new Wide(),close:()=>new Close(),roll};
