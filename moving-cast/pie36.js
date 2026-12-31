// Mary's big peach pie in its white dish (Episode 3, scenes 3 and 6; drawn in code, same crust and filling as the slice on Des's plate).
//   pie(c,{x,y,w,lw,shadow,holes},tint)   x,y the middle of the dish's rim, w its width in the picture, lw the thickness of the outline there, shadow colour under it, holes [[x,y,r],..] fork marks (in 1/400 of the width)
const INK='#1a1512',{sin,cos}=Math;
function pie(c,o,tint=v=>v){const k=o.w/400,L=(o.lw||4.6)/k,I=tint(INK);c.save();c.translate(o.x,o.y);c.scale(k,k);c.lineJoin=c.lineCap='round';
 const fs=(f,w=L)=>{if(f){c.fillStyle=tint(f);c.fill();}if(w){c.strokeStyle=I;c.lineWidth=w;c.stroke();}};
 c.fillStyle=o.shadow||'rgba(120,60,20,.26)';c.beginPath();c.ellipse(14,68,196,34,0,0,7);c.fill();
 // the dish
 const dish=()=>{c.beginPath();c.moveTo(-200,0);c.bezierCurveTo(-196,40,-172,66,-148,78);c.quadraticCurveTo(0,104,148,78);c.bezierCurveTo(172,66,196,40,200,0);c.ellipse(0,0,200,64,0,0,Math.PI,true);c.closePath();};
 dish();fs('#f6f1e6',0);c.save();dish();c.clip();c.fillStyle=tint('#d9cfbf');c.beginPath();c.moveTo(60,110);c.bezierCurveTo(110,90,150,60,164,20);c.lineTo(220,0);c.lineTo(220,120);c.closePath();c.fill();c.fillStyle=tint('#5b84a6');for(const y of[28]){c.beginPath();c.moveTo(-210,y-28);c.quadraticCurveTo(0,y+78,210,y-28);c.lineTo(210,y-17);c.quadraticCurveTo(0,y+91,-210,y-17);c.closePath();c.fill();}c.restore();dish();fs(null);
 // the pressed edge: round lobes all the way round, the back ones first
 const n=30,lobe=i=>{const a=i/n*2*Math.PI+.1,x=186*cos(a),y=-3+57*sin(a),r=23+4*sin(a),q=.56+.24*sin(a);c.beginPath();c.ellipse(x,y,r,r*q+3,0,0,7);};const A=[...Array(n).keys()].sort((p,q)=>sin(p/n*2*Math.PI+.1)-sin(q/n*2*Math.PI+.1));
 for(const i of A){lobe(i);fs('#d8984f',L*2*.8);}for(const i of A){lobe(i);fs('#d8984f',0);}
 for(const i of A){const a=i/n*2*Math.PI+.1,s=sin(a);if(s<-.2)continue;const x=186*cos(a),y=-3+57*s;c.strokeStyle=tint('#a8672c');c.lineWidth=L*.62;c.beginPath();c.moveTo(x+12*cos(a)-10,y+4);c.quadraticCurveTo(x+16*cos(a),y+14,x+14+8*cos(a),y+2);c.stroke();}
 // the lid
 const lid=()=>{c.beginPath();c.moveTo(-168,2);c.bezierCurveTo(-172,-58,-96,-100,0,-100);c.bezierCurveTo(96,-100,172,-58,168,2);c.bezierCurveTo(158,36,78,48,0,48);c.bezierCurveTo(-78,48,-158,36,-168,2);c.closePath();};
 lid();fs('#e3a55c',0);c.save();lid();c.clip();c.fillStyle=tint('#cc8842');c.beginPath();c.moveTo(-172,2);c.bezierCurveTo(-130,24,-60,32,6,30);c.bezierCurveTo(92,26,138,-8,146,-60);c.lineTo(190,-20);c.lineTo(180,60);c.lineTo(-180,60);c.closePath();c.fill();c.fillStyle=tint('#f2c280');c.beginPath();c.moveTo(-140,-30);c.bezierCurveTo(-116,-68,-62,-88,-14,-90);c.bezierCurveTo(-56,-78,-100,-56,-120,-24);c.quadraticCurveTo(-130,-18,-140,-30);c.closePath();c.fill();c.restore();lid();c.strokeStyle=tint('#7a4418');c.lineWidth=L*.72;c.stroke();
 // slits in the lid, with the peaches showing
 for(const [x,y,a,l]of[[0,-60,90,19],[-56,-42,24,25],[56,-42,-24,25],[-38,0,-32,24],[38,0,32,24]]){c.save();c.translate(x,y);c.rotate(a*Math.PI/180);c.beginPath();c.moveTo(-l,0);c.quadraticCurveTo(0,-9,l,0);c.quadraticCurveTo(0,10,-l,0);c.closePath();c.fillStyle=tint('#f28a1c');c.fill();c.strokeStyle=tint('#7a4418');c.lineWidth=L*.66;c.stroke();c.restore();}
 for(const [x,y,r=5]of o.holes||[]){c.fillStyle=tint('#8a4b17');c.beginPath();c.ellipse(x,y,r,r*.6,0,0,7);c.fill();}
 c.restore();}
module.exports={pie};
