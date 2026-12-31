// The box of tablets (Episode 3): one drawing for every scene, so the viewer knows it again. new in scenes 3, 10, 11, old in scene 13. The paper seal across the flap on the back is what the ending hangs on: a round sticker with a gum leaf.
// pbox(c,{x,y,w,a,flip,old,seal,tear}, tint)   x,y middle, w width in pixels, a degrees, flip 0 front .. 1 back (turns over like a page, axis:'x' rolls over its long side), old 0..1, seal true|false (whole), tear 0..1 (how far a thumb has torn it)
const K=require('./core');const {mix,cl,R}=K;require('@napi-rs/canvas').GlobalFonts.registerFromPath(__dirname+'/art/poppins-label.ttf','LABEL');const INK='#17110e';
const hex=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),mx=(a,b,k)=>{const p=hex(a),q=hex(b);return'#'+p.map((v,i)=>Math.round(mix(v,q[i],k)).toString(16).padStart(2,'0')).join('');};
function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.lineTo(x+w-r,y);c.quadraticCurveTo(x+w,y,x+w,y+r);c.lineTo(x+w,y+h-r);c.quadraticCurveTo(x+w,y+h,x+w-r,y+h);c.lineTo(x+r,y+h);c.quadraticCurveTo(x,y+h,x,y+h-r);c.lineTo(x,y+r);c.quadraticCurveTo(x,y,x+r,y);c.closePath();}
// a soft old card: the outline sags and bulges a little, corners worn round
function card(c,W,H,o){const r=mix(7,30,o),b=o*4;c.beginPath();c.moveTo(-W/2+r,-H/2);c.quadraticCurveTo(0,-H/2+b,W/2-r*1.1,-H/2+b*.3);c.quadraticCurveTo(W/2,-H/2,W/2-b*.3,-H/2+r);c.quadraticCurveTo(W/2-b,0,W/2,H/2-r*.9);c.quadraticCurveTo(W/2,H/2,W/2-r,H/2-b*.2);c.quadraticCurveTo(0,H/2-b,-W/2+r*1.2,H/2);c.quadraticCurveTo(-W/2,H/2,-W/2+b*.4,H/2-r);c.quadraticCurveTo(-W/2+b,0,-W/2,-H/2+r*1.1);c.quadraticCurveTo(-W/2,-H/2,-W/2+r,-H/2);c.closePath();}
// a word in the label's letters, made a little fatter, never wider than max
function word(c,s,x,y,max,fat){const w=c.measureText(s).width,k=Math.min(1,max/w);c.save();c.translate(x,y);c.scale(k,1);c.lineWidth=fat;c.strokeStyle=c.fillStyle;c.strokeText(s,0,0);c.fillText(s,0,0);c.restore();}
function leaf(c,x,y,k,a,col){c.save();c.translate(x,y);c.rotate(a*R);c.scale(k,k);c.beginPath();c.moveTo(-26,3);c.quadraticCurveTo(-4,-15,27,-4);c.quadraticCurveTo(4,13,-26,3);c.fillStyle=col;c.fill();c.restore();}
function pbox(c,o,tint=v=>v){const W=400,H=230,old=o.old||0,f=cl(o.flip||0),k=o.w/W,cs=Math.cos(f*Math.PI),back=cs<0,sx=Math.max(.02,Math.abs(cs)),D=46,side=Math.sin(f*Math.PI)*D;
 const P=(a,b)=>tint(mx(a,b,old)),white=P('#fbfaf4','#e6d6b2'),shade=P('#dcdcd6','#c4ae84'),green=P('#2f7d5b','#86967a'),text=P('#23483a','#75735c'),grey=P('#a9b3ae','#bfae8c'),seal=P('#e2582f','#bf7c5c'),sealL=P('#ffd9a0','#e3cda2'),lw=7;
 c.save();c.translate(o.x,o.y);c.rotate((o.a||0)*R);c.scale(k,k);c.lineJoin=c.lineCap='round';
 // the edge we see while it turns
 const roll=o.axis==='x';      // roll: over its long side, between two hands
 if(side>2&&roll){c.fillStyle=shade;c.strokeStyle=INK;c.lineWidth=lw;const e=(back?1:-1)*H/2*sx;rr(c,-W/2+4,back?e:e-side,W-8,side,6);c.fill();c.stroke();}
 if(side>2&&!roll){c.fillStyle=shade;c.strokeStyle=INK;c.lineWidth=lw;const e=(back?-1:1)*W/2*sx;rr(c,Math.min(e,e+(back?-side:side)),-H/2+4,side,H-8,6);c.fill();c.stroke();}
 if(roll)c.scale(1,sx);else c.scale(sx,1);card(c,W,H,old);c.fillStyle=white;c.fill();c.save();card(c,W,H,old);c.clip();
 if(!back){c.fillStyle=green;c.fillRect(-W/2,-H/2,W,58);c.fillRect(-W/2,H/2-16,W,16);c.fillStyle=white;c.font='31px LABEL';c.textAlign='center';c.textBaseline='middle';word(c,'GUMBOWIE PHARMACY',0,-H/2+32,340,1.6);
  c.fillStyle=text;c.font='47px LABEL';word(c,'TWO A DAY',8,-22,232,2.6);c.strokeStyle=grey;c.lineWidth=6;for(const [a,b,y]of[[-106,118,22],[-106,70,42],[-106,96,62]]){c.beginPath();c.moveTo(a,y);c.lineTo(b,y);c.stroke();}
  c.fillStyle=green;c.fillRect(-W/2+22,-29,40,13);c.fillRect(-W/2+35.5,-42.5,13,40);}
 else{c.fillStyle=shade;c.fillRect(W/2-120,-H/2,120,H);c.strokeStyle=INK;c.lineWidth=5;c.beginPath();c.moveTo(W/2-120,-H/2);c.quadraticCurveTo(W/2-120+old*5,0,W/2-120,H/2);c.stroke();c.strokeStyle=grey;c.lineWidth=6;for(const [a,b,y]of[[-160,30,-64],[-160,10,-40],[-160,34,-16],[-160,-10,8],[-160,20,32],[-160,-40,56]]){c.beginPath();c.moveTo(a,y);c.lineTo(b,y);c.stroke();}}
 // years of being picked up and put down again
 if(old>.05){c.globalAlpha=old*.38;c.fillStyle=tint('#a98a58');for(const [x,y,a,b,r]of[[-W/2,-H/2,58,34,.4],[W/2,-H/2,50,36,-.5],[W/2,H/2,66,36,.5],[-W/2,H/2,54,40,-.4]]){c.beginPath();c.ellipse(x,y,a,b,r,0,7);c.fill();}c.globalAlpha=old*.8;c.strokeStyle=tint('#a08455');c.lineWidth=4;for(const L of[[[-150,-106],[-128,-70],[-134,-40]],[[120,112],[104,80],[112,58]],[[-60,112],[-66,96]],[[60,-112],[72,-88]]]){c.beginPath();L.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke();}c.globalAlpha=1;}
 c.restore();card(c,W,H,old);c.strokeStyle=INK;c.lineWidth=lw/Math.max(.35,sx);c.stroke();
 if(back&&o.seal!==null){const x=W/2-120,r=42,t=cl(o.tear||0),half=(s,dx,a)=>{c.save();c.translate(x+dx,0);c.rotate(a*R);c.beginPath();if(t<=0){c.arc(0,0,r,0,7);}else{c.moveTo(0,-r);const j=[4,-5,6,-3,5,0];for(let i=0;i<6;i++)c.lineTo(j[i],-r+(i+.5)*r/3);c.lineTo(0,r);c.arc(0,0,r,Math.PI/2,-Math.PI/2,s>0);}c.closePath();c.fillStyle=seal;c.fill();c.strokeStyle=INK;c.lineWidth=5;c.stroke();c.save();c.clip();c.beginPath();c.arc(0,0,r-9,0,7);c.strokeStyle=sealL;c.lineWidth=3.5;c.stroke();leaf(c,0,-3,1,-24,sealL);leaf(c,4,12,.66,20,sealL);c.restore();c.restore();};
  if(t<=0)half(1,0,0);else{half(-1,-5*t,-4*t);half(1,9*t,8*t);}}
 c.restore();}
module.exports={pbox};
if(require.main===module){const cv=K.createCanvas(2400,1300),c=cv.getContext('2d');c.fillStyle='#c9a57c';c.fillRect(0,0,2400,1300);const Q=[{},{flip:.28},{flip:.72},{flip:1},{flip:1,tear:1},{old:1},{old:1,flip:.3},{old:1,flip:.75},{old:1,flip:1},{old:.5}];Q.forEach((q,i)=>pbox(c,{x:240+(i%5)*480,y:330+Math.floor(i/5)*560,w:420,a:i%2?3:-3,...q}));K.fs.writeFileSync('/tmp/box.jpg',cv.toBuffer('image/jpeg',92));}
