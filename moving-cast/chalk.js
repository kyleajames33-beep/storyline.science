// The scoreboard at the bowls club (Episode 3, scene 5): chalk that is written letter by letter and rubbed out again. Coordinates = the drawing scoreboard.png made 1920 wide (black part x 96..1826, y 74..966, header line y 216, middle x 961)
// board(c,t): everything that stands on it at scene time t. tip(t): where the chalk or the sponge is right now, {x,y,rub:true|false} or null, so a hand can hold it
const K=require('./core');const {cl,sm,mix,sin}=K;require('@napi-rs/canvas').GlobalFonts.registerFromPath(__dirname+'/art/kalam-latin-700-normal.ttf','CHALK');
const COL='#f4f0e4';
// [text, x (left), y (middle), size, written from, seconds, rubbed out from, seconds]   from -1: it was there before
const W=[['HOME',300,146,104,-1,0,16.72,.42],['VISITORS',1160,146,104,-1,0,17.12,.42],['21',360,520,330,-1,0,16.80,.40],['17',1250,520,330,-1,0,17.20,.40],
 ['ATE IT',330,146,104,17.62,.70],["DIDN'T",1180,146,104,18.42,.70],
 ['ROAST',150,360,120,19.22,.72,21.95,.55],['10 sick',560,362,96,20.05,.50,22.10,.50],['1 sick',1010,362,96,20.80,.42,22.50,.45],['KEV',1330,366,84,21.28,.40,22.62,.40],
 ['ICE CREAM',150,360,112,23.25,.95],['11',420,560,250,25.80,.62,29.22,.30],['12',420,560,250,29.60,.42],['sick',430,760,112,26.50,.50],
 ['0',1320,560,250,30.08,.34],['sick',1300,760,112,30.46,.34],['BEV: scone',1010,900,72,30.84,.42],['DES: tooth',1430,900,72,31.30,.42]];
const wide=(c,s,z)=>{c.font=`${z}px CHALK`;return c.measureText(s).width;};
function board(c,t,list=W){c.save();c.fillStyle=COL;c.textBaseline='middle';c.textAlign='left';
 for(const [s,x,y,z,a,d,ra,rd]of list){if(a>=0&&t<a)continue;const w=wide(c,s,z),u=a<0?1:cl((t-a)/d),r=ra===undefined||t<ra?0:cl((t-ra)/rd);if(r>=1){smudge(c,x,y,w,z,t-ra-rd);continue;}
  c.save();c.beginPath();const l=x-10+(w+20)*r,e=x-10+(w+20)*u;c.moveTo(l,y-z);c.lineTo(e+z*.12,y-z);c.lineTo(e-z*.12,y+z);c.lineTo(l,y+z);c.closePath();c.clip();c.font=`${z}px CHALK`;c.fillText(s,x,y+z*.08);c.restore();if(r>0)smudge(c,x,y,w*r,z,0);}
 c.restore();}
// where it was rubbed out the black stays a little grey, for a while
function smudge(c,x,y,w,z,age){const a=.11*(1-sm(age,1.5,5));if(a<=.004)return;c.save();c.strokeStyle=`rgba(244,240,228,${a.toFixed(3)})`;c.lineCap='round';c.lineWidth=z*.34;for(const [k,dy]of[[1,-.22],[.96,.14]]){c.beginPath();c.moveTo(x+z*.1,y+z*dy);c.quadraticCurveTo(x+w*.5,y+z*(dy+.12),x+Math.max(z*.1,w*k-z*.1),y+z*dy);c.stroke();}c.restore();}
function tip(t,list=W){for(const [s,x,y,z,a,d,ra,rd]of list){const cv=tip.c||(tip.c=K.createCanvas(8,8).getContext('2d')),w=wide(cv,s,z);if(a>=0&&t>=a&&t<a+d){const u=(t-a)/d,n=s.length;return{x:x+w*u,y:y+z*.30*sin(u*n*Math.PI*2),rub:false};}if(ra!==undefined&&t>=ra&&t<ra+rd){const u=(t-ra)/rd;return{x:x+w*u,y:y+z*.26*sin(u*Math.PI*5),rub:true};}}return null;}
module.exports={board,tip,W};
if(require.main===module){const im=process.argv[2];(async()=>{const g=await K.loadImage('/home/claude/w/masters/ep3/sets/scoreboard.png');const cv=K.createCanvas(2880,1620),c=cv.getContext('2d');[16.5,17.3,18.9,20.5,21.8,22.4,24,27.1,31.8].forEach((t,i)=>{c.save();c.translate((i%3)*960,Math.floor(i/3)*540);c.scale(.5,.5);c.drawImage(g,0,0,1920,1080);board(c,t);const q=tip(t);if(q){c.fillStyle=q.rub?'#e8a050':'#fff';c.beginPath();c.arc(q.x,q.y,18,0,7);c.fill();}c.restore();});K.fs.writeFileSync('/tmp/box.jpg',cv.toBuffer('image/jpeg',90));})();}
