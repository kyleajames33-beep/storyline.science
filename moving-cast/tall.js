// tall films (1080x1920) out of finished scenes. The scene is drawn by its own code; only the camera is new, shot by shot, so nothing is a blown-up crop.
//   node tall.js look s1 out.jpg "t,X,Y,Z;t,X,Y,Z" cols w      try a camera: X,Y = the point of the set in the middle of the phone screen, Z = size
//   node tall.js sheet KEY out.jpg t,t,.. cols w               a Short from shorts.js, times on its own clock
//   node tall.js render KEY out.mp4
global.TALL=1;const ST=require('./stage'),FX=require('./biped').FIX,fs=require('fs'),path=require('path');const {createCanvas}=ST;
const W=+(process.env.TW||1080),H=+(process.env.TH||1920);let tick=0;
const cv=createCanvas(W,H),c=cv.getContext('2d'),raw=c.setTransform.bind(c);
let MAP=null;   // (first camera of this frame) -> [k,ox,oy]
let cur=[1,0,0];
c.setTransform=(...a)=>{const m=typeof a[0]==='number'?a:[a[0].a,a[0].b,a[0].c,a[0].d,a[0].e,a[0].f];if(MAP&&!(m[0]===1&&m[4]===0&&m[5]===0)){cur=MAP(m);MAP=null;}const [k,ox,oy]=cur;raw(m[0]*k,m[1]*k,m[2]*k,m[3]*k,m[4]*k+ox,m[5]*k+oy);};
// a flash, a fade or a dimming laid over the whole wide picture covers the whole tall picture. A background kept as a finished picture (still(), room_c, open.js) is made at the phone's size and laid down as it is
const isID=m=>m[0]===1&&m[1]===0&&m[4]===0&&m[5]===0,arr=a=>typeof a[0]==='number'?a:[a[0].a,a[0].b,a[0].c,a[0].d,a[0].e,a[0].f];
function dress(x,set,rw){let ID=true;const f=x.fillRect.bind(x),cr=x.clearRect.bind(x),di=x.drawImage.bind(x);x.setTransform=(...a)=>{ID=isID(arr(a));return set(...a);};
  x.fillRect=(X,Y,w,h)=>ID&&X<=0&&Y<=0&&w>=1920&&h>=1080?f(-6000,-6000,14000,14000):f(X,Y,w,h);x.clearRect=(X,Y,w,h)=>{if(ID&&X<=0&&Y<=0&&w>=1920&&h>=1080){x.save();rw(1,0,0,1,0,0);cr(0,0,W,H);x.restore();}else cr(X,Y,w,h);};
  x.drawImage=(im,...a)=>{if(ID&&a.length===2&&a[0]===0&&a[1]===0&&im.width===W&&im.height===H){x.save();rw(1,0,0,1,0,0);di(im,0,0);x.restore();}else di(im,...a);};}
dress(c,c.setTransform,raw);
// a sheet of the same shape for scenes that draw on one of their own first
global.TALLW={make(){const cv=createCanvas(W,H),x=cv.getContext('2d'),rw=x.setTransform.bind(x);dress(x,(...a)=>{const m=arr(a),[k,ox,oy]=cur;rw(m[0]*k,m[1]*k,m[2]*k,m[3]*k,m[4]*k+ox,m[5]*k+oy);},rw);return{cv,x};},id:()=>cur.map(v=>v.toFixed(3)).join()};
// where = {w:[X,Y,Z]} a point of the set, or {f:[cx,cy,k]} a point of the wide picture
function frame(S,t,where){c.beginPath();raw(1,0,0,1,0,0);c.fillStyle='#0d0a09';c.fillRect(0,0,W,H);tick++;
  if(where.f){const [cx,cy,k]=where.f;cur=[k,W/2-cx*k,H/2-cy*k];MAP=null;}
  else{const [X,Y,Z]=where.w;cur=[Z/1.5,W/2-960*Z/1.5,H/2-540*Z/1.5];MAP=m=>{const k=Z/m[0];return[k,W/2-(X*m[0]+m[4])*k,H/2-(Y*m[0]+m[5])*k];};}
  if(where.fill){c.fillStyle=where.fill[0];c.fillRect(0,0,W,H/2);c.fillStyle=where.fill[1];c.fillRect(0,H/2,W,H/2);}      // sky above, ground below, where the wide picture ends
  FX.frame=Math.round(t*24);FX.cnt=new Map();c.save();c.setTransform(1,0,0,1,0,0);S.frame(c,t);c.restore();raw(1,0,0,1,0,0);c.globalAlpha=1;c.setLineDash([]);c.filter='none';c.globalCompositeOperation='source-over';c.textAlign='left';}
const SC={};async function scene(k){if(!SC[k]){const S=require('./'+k+'.js');if(S.init)await S.init();let tab=null;/* Episode 3 (sM..) is drawn without the smoothing table */const o=k.startsWith('sM')?{status:1}:require('child_process').spawnSync(process.execPath,[__dirname+'/smooth.js',__dirname+'/'+k+'.js'],{encoding:'utf8',maxBuffer:1<<28,env:{...process.env,FIX:''}});if(o.status===0)tab=new Map(JSON.parse(o.stdout.slice(o.stdout.indexOf('\n@@')+3)));SC[k]={S,tab};}FX.tab=SC[k].tab;return SC[k].S;}
const FILL={sM12:['#93a3c7','#ecf0ff'],sM7:['#012a61','#9e3e38']};
module.exports={cv,c,raw,frame,scene,W,H,FILL};if(require.main===module)require.cache[require.resolve('./tall')]=module;
if(require.main===module)(async()=>{const [,,mode,key,...a]=process.argv;
  if(mode==='look'){const [out,list,cols=6,w=300]=a,S=await scene(key),L=list.split(';').map(q=>q.split(',').map(Number)),h=Math.round(w*H/W),o=createCanvas(w*cols,h*Math.ceil(L.length/cols)),x=o.getContext('2d');
    L.forEach(([t,X,Y,Z,f],i)=>{frame(S,t,{...(f?{f:[X,Y,Z]}:{w:[X,Y,Z]}),fill:FILL[key]});x.drawImage(cv,(i%cols)*w,Math.floor(i/cols)*h,w,h);x.fillStyle='#fff';x.fillRect((i%cols)*w,Math.floor(i/cols)*h,150,20);x.fillStyle='#c00';x.font='16px sans-serif';x.fillText(t+' '+X+','+Y+' '+Z,(i%cols)*w+4,Math.floor(i/cols)*h+15);});fs.writeFileSync(out,o.toBuffer('image/jpeg',88));process.exit(0);}
  require('./shorts').go(mode,key,a);
})();
