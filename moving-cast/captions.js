// words laid over a finished scene (dates, names, map key), same look as "London, 1854" in sL1. Drawn by stage.js after each frame, so scene files don't need to know.
const path=require('path');const {GlobalFonts}=require('@napi-rs/canvas');GlobalFonts.registerFromPath(__dirname+'/art/im-fell-double-pica.ttf','CAPF');
const cl=x=>x<0?0:x>1?1:x;
// [from, to, words, {side:'l'|'r'|'c', y, size}]
const T={
sL2:[[.35,3.5,'Sunday, 3 September'],[6.6,10.2,'Reverend Henry Whitehead',{y:1010}],[52.75,57.2,'Doctor John Snow',{side:'r',y:1010}]],
sL3:[[5.35,8.7,'Each black line is one death']],
sL7:[[.3,3.1,'Thursday, 7 September']],
sL8:[[.3,3.2,'Friday, 8 September']],
sL14:[[25.9,99,'The real Snow and Whitehead worked apart at first.',{side:'c',y:880,size:64}],[25.9,99,'We put them together.',{side:'c',y:962,size:64}]]};
const L=T[path.basename(process.argv[1]||'','.js')]||[];
function draw(c,t,END){for(const [a,b,s,o={}]of L){const e=Math.min(b,(END||1e9)-.05),k=cl((t-a)/.35)*cl((e-t)/.35);if(k<=0)continue;const z=o.size||74,x=o.side==='r'?1845:o.side==='c'?960:75,y=o.y||1005;
  c.save();c.setTransform(1,0,0,1,0,0);c.globalAlpha=k;c.font=z+'px CAPF';c.textBaseline='alphabetic';c.textAlign=o.side==='r'?'right':o.side==='c'?'center':'left';c.lineJoin='round';c.strokeStyle='rgba(16,12,10,.88)';c.lineWidth=z*.2;c.strokeText(s,x,y);c.fillStyle='#f6ecd6';c.fillText(s,x,y);c.restore();}}
module.exports={draw,T};
