// The dessert of Episode 3: an enormous glass bowl of ice cream with fresh peaches, one spoon standing up in it (scenes 6, 1, 2, 5 ...). Drawn in code, always the same one.
//   const {dessert,spoon,spoonAt}=require('./dessert');
//   dessert(c,{x,y,w,lw,spoon,wob,sa,shadow},tint)   x,y the middle of its foot on the table, w the width of the rim in the picture (it is 1.35 times as tall as wide without the spoon, 1.75 with it), lw thickness of the outlines there (about 4.6), spoon:false leaves the spoon out, wob -1..1 the ice cream wobbles (after it has been put down), sa turns the spoon (degrees), shadow its colour
//   spoonAt(o) -> [x,y,k,a]  where the spoon stands: the middle of its handle, size and angle, so that a hand can take it.   spoon(c,{x,y,k,a,lw,food},tint) the spoon alone: x,y the middle of the handle, a 0 = bowl of the spoon down. food:true with some ice cream on it
const INK='#1a1512',{sin,cos,PI}=Math,CR='#fff5de',CRS='#ecdab4',CRD='#d9c194',PE='#f8992b',PEL='#ffc266',PER='#e2601f',SI='#c9ccd2',SIL='#f1f3f6',SID='#8f949e';
const SP=[74,-436,9];      // the handle's middle in the bowl's own units, and its angle
function spoonAt(o){const k=o.w/380;return[o.x+SP[0]*k,o.y+SP[1]*k,k,SP[2]+(o.sa||0)];}
function spoon(c,o,tint=v=>v){const k=o.k,L=(o.lw||4.6)/k,I=tint(INK);c.save();c.translate(o.x,o.y);c.rotate((o.a||0)*PI/180);c.scale(k,k);c.lineJoin=c.lineCap='round';
 const h=()=>{c.beginPath();c.moveTo(-6,96);c.quadraticCurveTo(-6,10,-10,-64);c.bezierCurveTo(-13,-92,13,-92,10,-64);c.quadraticCurveTo(6,10,6,96);c.closePath();},b=()=>{c.beginPath();c.ellipse(0,132,27,42,0,0,7);};
 for(const f of[h,b]){f();c.strokeStyle=I;c.lineWidth=L*2;c.stroke();}for(const f of[h,b]){f();c.fillStyle=tint(SI);c.fill();}
 c.fillStyle=tint(SID);c.beginPath();c.ellipse(5,136,17,30,0,0,7);c.fill();c.fillStyle=tint(SI);c.beginPath();c.ellipse(-1,134,17,31,0,0,7);c.fill();c.strokeStyle=tint(SIL);c.lineWidth=4;c.beginPath();c.moveTo(-4,-62);c.quadraticCurveTo(-1,10,-1,82);c.stroke();
 if(o.food){c.beginPath();c.moveTo(-25,130);c.bezierCurveTo(-34,98,-12,86,2,92);c.bezierCurveTo(28,86,34,112,25,134);c.quadraticCurveTo(0,156,-25,130);c.closePath();c.fillStyle=tint(CR);c.fill();c.strokeStyle=I;c.lineWidth=L;c.stroke();}
 c.restore();}
function slice(c,x,y,r,a,s,tint,I,L){c.save();c.translate(x,y);c.rotate(a*PI/180);c.scale(s,s);const P=()=>{c.beginPath();c.moveTo(-48,12);c.bezierCurveTo(-42,-40,42,-40,48,12);c.quadraticCurveTo(46,17,38,14);c.bezierCurveTo(20,3,-20,3,-38,14);c.quadraticCurveTo(-46,17,-48,12);c.closePath();};void r;P();c.fillStyle=tint(PE);c.fill();c.save();P();c.clip();c.strokeStyle=tint(PER);c.lineWidth=9;c.beginPath();c.moveTo(-46,18);c.bezierCurveTo(-24,3,24,3,46,18);c.stroke();c.strokeStyle=tint(PEL);c.lineWidth=6;c.beginPath();c.moveTo(-30,-8);c.quadraticCurveTo(-10,-21,14,-18);c.stroke();c.restore();P();c.strokeStyle=I;c.lineWidth=L/s;c.stroke();c.restore();}
function scoop(c,x,y,r,tint,I,L,sd,dp=0){const n=9,edge=()=>{c.beginPath();c.moveTo(x-r*1.02,y+r*(.34+dp));c.bezierCurveTo(x-r*1.1,y-r*.62,x-r*.55,y-r*1.02,x,y-r);c.bezierCurveTo(x+r*.55,y-r*1.02,x+r*1.1,y-r*.62,x+r*1.02,y+r*(.34+dp));for(let i=0;i<n;i++){const u=(i+1)/n,X=x+r*1.02-2.04*r*u,m=X+r*1.02/n;c.quadraticCurveTo(m,y+r*(.60+dp+.10*sin(sd+i*2.3)),X,y+r*(.40+dp+.06*sin(sd*2+i*1.7)));}c.closePath();};
 edge();c.fillStyle=tint(CR);c.fill();c.save();edge();c.clip();c.fillStyle=tint(CRS);c.beginPath();c.moveTo(x+r*1.2,y-r*.7);c.bezierCurveTo(x+r*.86,y+r*.1,x+r*.1,y+r*.34,x-r*1.1,y+r*.22);c.lineTo(x-r*1.1,y+r);c.lineTo(x+r*1.2,y+r);c.closePath();c.fill();c.strokeStyle=tint(CRD);c.lineWidth=L*.7;c.beginPath();c.moveTo(x-r*.62,y-r*.22);c.quadraticCurveTo(x-r*.36,y-r*.44,x-r*.06,y-r*.42);c.moveTo(x+r*.2,y+r*.04);c.quadraticCurveTo(x+r*.42,y-r*.02,x+r*.58,y-r*.2);c.stroke();c.restore();edge();c.strokeStyle=I;c.lineWidth=L;c.stroke();}
function dessert(c,o,tint=v=>v){const k=o.w/380,L=(o.lw||4.6)/k,I=tint(INK),wb=o.wob||0;c.save();c.translate(o.x,o.y);c.scale(k,k);c.lineJoin=c.lineCap='round';
 c.fillStyle=o.shadow||'rgba(120,60,10,.30)';c.beginPath();c.ellipse(18,2,150,22,0,0,7);c.fill();
 const wall=()=>{c.beginPath();c.moveTo(-190,-250);c.bezierCurveTo(-186,-140,-120,-64,-40,-52);c.lineTo(40,-52);c.bezierCurveTo(120,-64,186,-140,190,-250);},in_=()=>{wall();c.ellipse(0,-250,190,34,0,0,PI);c.closePath();};
 // foot and stem of clear glass
 const foot=()=>{c.beginPath();c.moveTo(-26,-56);c.quadraticCurveTo(-20,-34,-40,-24);c.bezierCurveTo(-92,-20,-112,-10,-112,-2);c.bezierCurveTo(-112,12,-56,18,0,18);c.bezierCurveTo(56,18,112,12,112,-2);c.bezierCurveTo(112,-10,92,-20,40,-24);c.quadraticCurveTo(20,-34,26,-56);c.closePath();};
 foot();c.fillStyle='rgba(214,238,246,.62)';c.fill();c.save();foot();c.clip();c.fillStyle='rgba(120,176,200,.42)';c.beginPath();c.ellipse(16,10,104,13,0,0,7);c.fill();c.fillStyle='rgba(255,255,255,.85)';c.beginPath();c.ellipse(-52,-9,26,4.5,-.08,0,7);c.fill();c.restore();foot();c.strokeStyle=I;c.lineWidth=L;c.stroke();
 // the bowl, its far edge first
 c.beginPath();c.ellipse(0,-250,190,34,0,0,7);c.fillStyle='rgba(206,234,244,.55)';c.fill();c.strokeStyle=I;c.lineWidth=L*.8;c.stroke();
 // the hill of ice cream: it gives a little when the bowl has been put down hard
 const wx=(x,y)=>x+wb*7*Math.min(1,Math.max(0,(-y-200)/180)),wy=y=>y+Math.abs(wb)*2.5*Math.min(1,Math.max(0,(-y-200)/180)),Q=(x,y,r,s,dp)=>scoop(c,wx(x,y),wy(y),r,tint,I,L,s,dp),Z=(x,y,a,s)=>slice(c,wx(x,y),wy(y),0,a+wb*3,s,tint,I,L);
 Q(-86,-288,62,1);Q(92,-286,62,2);Q(4,-336,66,3);Z(-62,-344,-40,.95);
 if(o.spoon!==false){const s=spoonAt({x:0,y:0,w:380,sa:(o.sa||0)});spoon(c,{x:wx(s[0],-436),y:wy(s[1]),k:1,a:s[3]+wb*4,lw:L},tint);}
 c.fillStyle=tint(CRS);c.beginPath();c.ellipse(0,-248,182,32,0,0,7);c.fill();c.fillRect(-120,-296,240,60);
 Q(-46,-292,60,4);Q(58,-296,60,5);Z(26,-346,14,1.02);Z(-116,-302,-34,1);Z(128,-298,36,1);Q(-124,-248,52,6,.5);Q(126,-246,52,7,.5);Q(-40,-244,54,9,.7);Q(48,-242,54,8,.7);Z(-88,-262,-14,1.02);Z(4,-262,6,1.1);Z(92,-258,18,1.02);
 // behind the glass: ice cream pressed against it, peaches in it
 c.save();in_();c.clip();c.fillStyle=tint('#fbeccb');c.fillRect(-200,-262,400,230);c.fillStyle=tint('#f0dfb8');c.beginPath();c.moveTo(200,-262);c.bezierCurveTo(150,-120,60,-76,-90,-78);c.lineTo(-60,-30);c.lineTo(200,-30);c.closePath();c.fill();
 for(const [x,y,a,s]of[[-118,-196,-24,1.05],[-22,-172,10,1.15],[92,-184,164,1.1],[-62,-118,196,.95],[44,-104,-10,.95],[150,-222,30,.8]]){c.save();c.globalAlpha=.9;slice(c,x,y,0,a,s,tint,tint('#b8763a'),L*.7);c.restore();}
 c.strokeStyle=tint('#dcc394');c.lineWidth=L*.7;for(const P of[[[-160,-222],[-128,-236],[-92,-226]],[[-60,-216],[-20,-230],[24,-220]],[[8,-134],[40,-146],[76,-136]],[[-108,-148],[-84,-158],[-60,-150]]]){c.beginPath();c.moveTo(...P[0]);c.quadraticCurveTo(...P[1],...P[2]);c.stroke();}
 // the glass itself: a cool veil at the sides, a hard light on the left, a soft one on the right
 c.fillStyle='rgba(190,226,240,.15)';c.fillRect(-200,-262,400,230);c.fillStyle='rgba(255,255,255,.80)';c.beginPath();c.moveTo(-172,-232);c.bezierCurveTo(-166,-164,-138,-118,-104,-92);c.bezierCurveTo(-124,-124,-146,-166,-150,-234);c.closePath();c.fill();c.fillStyle='rgba(255,255,255,.55)';c.beginPath();c.ellipse(-86,-80,13,6,.5,0,7);c.fill();c.fillStyle='rgba(255,255,255,.42)';c.beginPath();c.moveTo(168,-226);c.bezierCurveTo(160,-160,132,-116,100,-92);c.bezierCurveTo(128,-128,148,-168,156,-226);c.closePath();c.fill();c.restore();
 // the front edge
 const rim=()=>{c.beginPath();c.ellipse(0,-250,190,34,0,.02,PI-.02);};
 wall();c.strokeStyle=I;c.lineWidth=L;c.stroke();rim();c.strokeStyle='rgba(255,255,255,.92)';c.lineWidth=L*2.1;c.stroke();for(const [d,w]of[[-L*1.05,.55],[L*1.05,.8]]){c.save();c.translate(0,d);rim();c.strokeStyle=I;c.lineWidth=L*w;c.stroke();c.restore();}
 c.restore();}
module.exports={dessert,spoon,spoonAt,slice};
if(require.main===module){const K=require('./core'),cv=K.createCanvas(1700,900),c=cv.getContext('2d');c.fillStyle='#e8a94e';c.fillRect(0,0,1700,900);c.fillStyle='#fdc650';c.fillRect(0,560,1700,340);dessert(c,{x:470,y:800,w:520,lw:6.5});dessert(c,{x:1050,y:760,w:300,lw:4.6,wob:1});dessert(c,{x:1400,y:760,w:150,lw:3.4,spoon:false});spoon(c,{x:1560,y:560,k:1,a:-60,food:true,lw:4.6});K.fs.writeFileSync(process.argv[2]||'/tmp/scene3/dessert.jpg',cv.toBuffer('image/jpeg',92));}
