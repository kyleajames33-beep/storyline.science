// the stage: camera, people standing on the ground, shadows, preview sheets and rendering
const K=require('./cast');const {createCanvas,cl,mix,sm,rot}=K;const fs=require('fs');
const W=1920,H=1080;
const cam=(c,x,y,z)=>c.setTransform(z,0,0,z,W/2-x*z,H/2-y*z);
// a person: at = {x: where the middle of the feet is, y: ground, s: size, dir: 1 faces right, -1 faces left}
const SOLE={des:1948,jayden:1912,mate:1955,craig:1005},MID={des:545,jayden:560,mate:570,craig:880};
const spot=(n,at)=>q=>[at.x+(at.dir||1)*(q[0]-MID[n])*at.s,at.y+(q[1]-SOLE[n])*at.s];
const put=(c,B,n,p,at)=>B.draw(c,p,spot(n,at),at.s);
// where in the drawing a point of the world is (for hands that must land on something)
const inv=(n,at,wx,wy)=>[MID[n]+(wx-at.x)/(at.s*(at.dir||1)),SOLE[n]+(wy-at.y)/at.s];
// evening sun low on the left: a long flat shadow to the right, fixed to the feet
function shadow(c,x,y,w,len,col='rgba(110,34,16,.36)',lift=0){c.fillStyle=col;c.beginPath();c.moveTo(x-w,y-w*.05);c.bezierCurveTo(x-w*.4,y-w*.2,x+len*.55,y-len*.10,x+len*.8,y-len*.125);c.bezierCurveTo(x+len*1.05,y-len*.15,x+len*1.05,y-len*.085,x+len*.8,y-len*.07);c.bezierCurveTo(x+len*.5,y-len*.03,x+w*.9,y+w*.16,x-w*.3,y+w*.16);c.bezierCurveTo(x-w*.9,y+w*.15,x-w*1.1,y+w*.05,x-w,y-w*.05);c.fill();}
// blend two poses
const lerp=(a,b,u)=>{if(typeof a==='number'&&typeof b==='number')return mix(a,b,u);if(Array.isArray(a)&&Array.isArray(b))return a.map((v,i)=>lerp(v,b[i],u));if(a&&b&&typeof a==='object'&&typeof b==='object'){const o={};for(const k of new Set([...Object.keys(a),...Object.keys(b)]))o[k]=(k in a)&&(k in b)?lerp(a[k],b[k],u):typeof(a[k]??b[k])==='number'&&k!=='late'?mix(a[k]||0,b[k]||0,u):(u<.5?(a[k]??b[k]):(b[k]??a[k]));return o;}return u<.5?a:b;};
const stand=(B,o={})=>{const J=B.J,D=J.legs?J.legs.N.ank[0]-J.legs.F.ank[0]:J.hipN[0]-J.hipF[0],F=(J.legs||{}).F||J;return{F:{x:F.ank[0]+(o.f||0),y:F.ank[1]+(o.fy||0),a:o.fa||0},N:{x:F.ank[0]+D+(o.n||0),y:F.ank[1]+(o.ny??J.ny??(J.legs?0:17)),a:o.na||0}};};
// an arm by real directions on the page (0 = forward, 90 = straight down): upper arm, forearm, hand. Lets one drawn hand hand over to another without a jump
const HD={};const dirs=(B,k,v,ua,fa,ha)=>{const g=B.cfg,q=g.arms[v||'arm'+k],s=B.J['S'+k],a=(p,o)=>Math.atan2(o[1]-p[1],o[0]-p[0])/K.R,w=x=>{while(x>180)x-=360;while(x<-180)x+=360;return x;};return{v,u:w(ua-a(s,q.E)),f:fa-a(q.E,q.W),h:ha-(q.hand??a(q.E,q.W))};};
// a gesture: g 0 = arm hanging, 1 = the target [upper arm, forearm, hand] directions; the drawn hand changes over halfway, while everything is moving
const gest=(B,k,g,v,T,b,at=.5)=>{b=b||(k==='N'?[102,81,80]:[85,84,85]);return dirs(B,k,g>at?v:'arm'+k,mix(b[0],T[0],g),mix(b[1],T[1],g),mix(b[2],T[2],g));};
const wrist=(B,p,k)=>{B.pose(p);return B.arm[k].W.slice();};
// who is talking: const V=talk(4); V.lip('des',t) -> [open,wide]; V.on('des',t) 0..1 while they speak; V.lines
function talk(n){const T=JSON.parse(fs.readFileSync(__dirname+'/lips/talk.json'))[n];T.lip=(w,t)=>{for(const q of T.lines){if(q.who!==w||t<q.t||t>=q.t+q.d)continue;const i=(t-q.t)*48,j=Math.floor(i),a=q.lip[Math.min(j,q.lip.length-1)],b=q.lip[Math.min(j+1,q.lip.length-1)];return[mix(a[0],b[0],i-j),mix(a[1],b[1],i-j)];}return[0,0];};T.on=(w,t)=>T.lines.reduce((m,q)=>q.who!==w?m:Math.max(m,cl((t-q.t+.15)/.3)*(1-cl((t-q.t-q.d-.05)/.35))),0);return T;}
async function run(S){const [,,mode,...a]=process.argv,CAP=require('./captions'),FX=require('./biped').FIX;if(S.init)await S.init();if(mode==='render'||process.env.FIX)require('./smooth').table(process.argv[1]);const step=t=>{FX.frame=Math.round(t*24);FX.cnt=new Map();};const cv=createCanvas(W,H),c=cv.getContext('2d');
  if(mode==='sheet'){const [out,ts,cols=4,w=640,cr='0:0:1920:1080']=a,F=ts.split(',').map(Number),R=cr.split(':').map(Number),h=Math.round(w*R[3]/R[2]),o=createCanvas(w*cols,h*Math.ceil(F.length/cols)),x=o.getContext('2d');F.forEach((t,i)=>{c.setTransform(1,0,0,1,0,0);step(t);S.frame(c,t);CAP.draw(c,t,S.END);x.drawImage(cv,R[0],R[1],R[2],R[3],(i%cols)*w,Math.floor(i/cols)*h,w,h);x.fillStyle='#fff';x.fillRect((i%cols)*w,Math.floor(i/cols)*h,64,24);x.fillStyle='#c00';x.font='20px sans-serif';x.fillText(t.toFixed(2),(i%cols)*w+6,Math.floor(i/cols)*h+19);});fs.writeFileSync(out,o.toBuffer('image/jpeg',90));}
  else{const [out,f0=0,f1=Math.round(S.END*24)]=a,{spawn}=require('child_process'),ff=spawn('ffmpeg',['-v','error','-y','-f','rawvideo','-pix_fmt','rgba','-s','1920x1080','-r','24','-i','-','-c:v','libx264','-crf','15','-preset','veryfast','-pix_fmt','yuv420p',out],{stdio:['pipe','inherit','inherit']});const done=new Promise(r=>ff.on('close',r));for(let i=+f0;i<+f1;i++){c.setTransform(1,0,0,1,0,0);step(i/24);S.frame(c,i/24);CAP.draw(c,i/24,S.END);if(!ff.stdin.write(Buffer.from(cv.data())))await new Promise(r=>ff.stdin.once('drain',r));}ff.stdin.end();process.exit(await done);}}
module.exports={W,H,cam,spot,put,inv,shadow,lerp,stand,dirs,gest,wrist,talk,run,SOLE,MID,...K};
