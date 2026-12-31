// Des's shed with the copper door (Episode 3). Built by build_shed3.py.   const A=require('./places/shed').shed('eve'|'dawn')
//   A.back(c,t,{door:0..1, behind:'rake'|'snow', out(c), light:0..1, flurry:0..1, hammer/saw/spanner/rope:false}) -> people -> A.front(c,t,{bench:true})
//   door 0 shut .. 1 as drawn wide open (it swings towards us, to the left, on its two hinges). What is behind it: 'rake' tin wall and rake (rake:false takes it away), 'snow' the dark kitchen of 1907, snow falling at its window, a few flakes come out. out(c) draws somebody on the other side, behind the copper ring.
//   Good to know (1920x1080): floor meets wall y 888; opening x 815..1103, y 241..849, middle 959; the ring outside x 769..1152, y 190..898; step over y 850..896. In the opening (other side) feet at y 846, 560 tall; in front of it feet at y 915..960, size(y).
//   handle shut (1040,575), porthole middle (959,378) r 62; Mate's spot: the rivet of the handle plate (1082,542): light 0..1 makes a small light come on there and in the porthole
//   bench top y 645..700, x 17..584; tools hang on pegs at x 1322 1423 1518 1621, y 378
//   light: 'eve' orange from the window on the left, 'dawn' pale and cool
const S=require('../set3'),{Art3,sm,cl,mix,sin,cos,R,poly}=S;
class Shed{constructor(n='eve'){this.n=n;this.A=new Art3('shed3');if(n==='dawn')this.A.tint=S.tinter([.90,.95,1.08],[0,2,6]);}
  size(y){return 600+(y-890)*.9;}
  window(c,t){const w=this.A.Y.win,d=this.n==='dawn';S.inside(c,w,x=>{S.sky(x,d?['#cfd6ea','#f3cdbb','#ffdcb0']:['#ff9d4d','#ffa652','#ffbd6a'],[50,288,230,526]);const col=d?'rgba(255,240,226,.6)':'rgba(255,206,132,.62)';for(const [y,l,h,v]of[[342,150,13,2.2],[396,100,9,1.6],[468,170,12,2.8]]){const X=40+((t*v+y*1.3)%(190+l))-l*.6;x.fillStyle=col;x.beginPath();x.ellipse(X+l/2,y,l/2,h/2,0,0,7);x.fill();x.beginPath();x.ellipse(X+l*.62,y-h*.5,l*.26,h*.55,0,0,7);x.fill();}});}
  beam(c,t){const d=this.n==='dawn',k=.92+.08*sin(t*.4);c.fillStyle=`rgba(${d?'226,232,255':'255,170,84'},${((d?.12:.20)*k).toFixed(3)})`;poly(c,[[612,900],[905,894],[1230,1080],[800,1080]],c.fillStyle);poly(c,[[596,900],[602,900],[782,1080],[766,1080]],c.fillStyle);}
  behind(c,t,o){const A=this.A,b=o.behind||'rake';S.inside(c,A.Y.hole,x=>{if(b==='snow'){A.still(x,'ny');S.inside(x,A.Y.panes,q=>{S.snow(q,t,[806,318,896,556],34,{v:30,r:3,wind:4});S.shade(q,850,560,50,9,.55,'214,226,240');});}else{A.still(x,'tin');if(o.rake!==false)A.put(x,'rake');}if(o.out)o.out(x);},3);}
  // the leaf: the shut drawing up to a right angle, the open drawing from there on
  leaf(c,d){const A=this.A,W=288.7,TO=130.9,a=d*TO,r=a*R,hx=mix(814.8,771.7,sm(a,45,112)),hy=545;if(d<.004){S.inside(c,A.Y.hole,x=>A.put(x,'leafC'));A.put(c,'hingeC');return;}if(d>.996){A.put(c,'leafO');return;}
    if(a<90){A.put(c,'hingeC');A.warp(c,'leafC',([x,y])=>{const u=(x-814.8)/W,q=1+.13*u*sin(r);return[hx+u*W*cos(r)*q,hy+(y-hy)*q];});}
    if(Math.abs(a-90)<9){const f=1-Math.abs(a-90)/9,q=1.13,w=4+5*f;poly(c,[[hx-w,hy-262*q],[hx+w*.6,hy-262*q],[hx+w*.6,hy+262*q],[hx-w,hy+262*q]],A.tint('#b9603c'),S.INK,4);}
    if(a>=90)A.warp(c,'leafO',([x,y])=>{const v=(771.7-x)/189.5,u=cl(v,-1,1.05),q=1+.13*Math.max(0,u)*(sin(r)-sin(TO*R)*(a-90)/(TO-90));if(v<0)return[x,y];return[hx-u*W*-cos(r)*q,hy+(y-hy)*q];});}
  back(c,t,o={}){const A=this.A,d=cl(o.door||0);if(d>.004)this.behind(c,t,o);A.still(c,'room');this.window(c,t);this.beam(c,t);const P={hammer:1322,saw:1423,spanner:1518,rope:1621};let i=0;for(const k in P){const a=(k==='rope'?.9:.55)*sin(t*(1.05+.13*i)+i*1.9)*(.6+.4*sin(t*.31+i));i++;if(o[k]!==false)A.turn(c,k,[P[k],378],a);}
    this.leaf(c,d);if(o.light)this.lamp(c,o.light,d);if(d>.3&&o.behind==='snow')this.flurry(c,t,(o.flurry??1)*sm(d,.3,.8));}
  lamp(c,k,d=0){if(d>.02)return;S.glow(c,1082,542,90,.75*k,'150,240,220');S.glow(c,959,378,120,.35*k,'150,240,220');c.fillStyle=`rgba(236,255,248,${k})`;c.beginPath();c.arc(1082,542,7,0,7);c.fill();c.fillStyle=`rgba(190,250,232,${.45*k})`;c.beginPath();c.arc(959,378,47,0,7);c.fill();}
  flurry(c,t,k){for(let i=0;i<16;i++){const s=(i*.618)%1,T=3.6+1.6*s,u=((t+i*1.37)%T)/T,x=mix(870+190*((i*.7549)%1),700+360*((i*.7549)%1),u)+16*sin(t*1.3+i*2),y=mix(520+210*((i*.29)%1),905+60*s,Math.pow(u,1.25)),a=Math.min(1,u*6,(1-u)*4)*k;c.fillStyle=`rgba(255,255,255,${(a*.9).toFixed(3)})`;c.beginPath();c.arc(x,y,2.2+1.8*s,0,7);c.fill();}}
  bench(c){this.A.put(c,'bench');}
  front(c,t,o={}){if(o.bench)this.bench(c);S.motes(c,t,this.n==='dawn'?{n:14,x0:180,x1:1100,y0:260,y1:1000,a:.3,col:'235,238,255'}:{n:20,x0:180,x1:1100,y0:260,y1:1000,a:.42,col:'255,206,140'});}}
module.exports={shed:n=>new Shed(n)};
