// node fixlog.js KEY...: every place where the render's smoothing moves a hand (time, how far on screen, where): the test pictures don't show these unless FIX=1
const F=require('./biped').FIX,{createCanvas}=require('@napi-rs/canvas');
(async()=>{const key=process.argv[2],f=__dirname+'/s'+key+'.js',X=require(f),S=X.S||X;if(S.init)await S.init();require('./smooth').table(f);F.log=[];F.gs=[];const cv=createCanvas(1920,1080),c=cv.getContext('2d');
const fr=[...new Set([...F.tab.keys()].map(k=>+k.split('|')[0]))].sort((a,b)=>a-b);for(const i of fr){F.frame=i;F.cnt=new Map();c.setTransform(1,0,0,1,0,0);S.frame(c,i/24);}
const ev=[];for(const r of F.log){const [i,id,n,d,x,y]=r;const e=ev.find(e=>e.id===id&&e.n===n&&i-e.last<=1);if(e){e.last=i;if(d>e.d){e.d=d;e.i=i;e.x=x;e.y=y;}}else ev.push({id,n,last:i,i,d,x,y});}
console.log('##'+key+' '+[...new Set(F.gs.filter(g=>g[2]<.6).map(g=>(g[0]/24).toFixed(2)+':'+g[1]+':'+g[2]))].join(' '));console.log('@@'+JSON.stringify(ev.filter(e=>e.d>12&&e.x>-60&&e.x<1980&&e.y<1140).map(e=>[key,e.i,Math.round(e.d),Math.round(e.x),Math.round(e.y),e.id+e.n])));})();
