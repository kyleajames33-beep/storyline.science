// takes the one-frame snaps out of a finished scene. Every scene is a pure function of time, so before a render we run through it once
// without drawing, note where every hip and wrist is, and where one frame jumps away from its neighbours (an arm changing to another
// drawing, hips popping up as a foot lifts) we spread that jump over the frames around it. Hands that are on something (p.armX.w) are never moved.
const {createCanvas}=require('@napi-rs/canvas');const B=require('./biped');const F=B.FIX;const hyp=Math.hypot;
const N=3;   // frames each side
function events(rows,get,lim,max){   // rows: per frame record or null; returns [[frame, dev]]
  const ev=[];for(let i=2;i<rows.length-1;i++){const r=[rows[i-2],rows[i-1],rows[i],rows[i+1]];if(r.some(x=>!x)||r[1].cut||r[2].cut||r[3].cut)continue;const q=r.map(get);if(q.some(x=>!x))continue;
    const d=q[2].map((v,k)=>v-q[1][k]),u=q[1].map((v,k)=>v-q[0][k]),n=q[3].map((v,k)=>v-q[2][k]);const du=d.map((v,k)=>v-u[k]),dn=d.map((v,k)=>v-n[k]);if(Math.min(hyp(...du),hyp(...dn))<lim)continue;
    const dev=d.map((v,k)=>v-(u[k]+n[k])/2),m=hyp(...dev);if(m<lim||m>max)continue;ev.push([i,dev]);}
  // one jump can trip two neighbouring frames: keep the bigger
  return ev.filter((e,i)=>!ev.some((o,j)=>j!==i&&Math.abs(o[0]-e[0])<=1&&(hyp(...o[1])>hyp(...e[1])||(hyp(...o[1])===hyp(...e[1])&&j<i))));}
async function prepare(S,quiet){const n=Math.round(S.END*24),cv=createCanvas(96,54),c=cv.getContext('2d'),all=[];F.rec=null;F.tab=null;
  let prev=null,pd=null;for(let i=0;i<=n;i++){const R={};F.rec=R;F.cnt=new Map();c.setTransform(1,0,0,1,0,0);try{S.frame(c,i/24);}catch(e){if(!i)throw e;}all.push(R);}
  F.rec=null;const ids=[...new Set(all.flatMap(r=>Object.keys(r)))],tab=new Map();let ha=0,bo=0,an=0;const flips=[];const put=(i,id,k,v)=>{const key=i+'|'+id;let o=tab.get(key);if(!o)tab.set(key,o={});o[k]=o[k]?o[k].map((x,j)=>x+v[j]):v;};
  for(const id of ids){const rows=all.map(r=>r[id]||null);
    for(let i=1;i<rows.length;i++){const a=rows[i-1],b=rows[i],z=rows[i-2];if(!a||!b)continue;const m=(k)=>b.m[k]-a.m[k]-((z&&!a.cut)?a.m[k]-z.m[k]:0);const cc=Math.abs(b.sc/a.sc-1)>.03||/* the person is suddenly another size: that is a cut, whoever moved the camera */Math.abs(m(0))>.02||Math.abs(m(4))>30||Math.abs(m(5))>30;b.cut=cc||a.dir!==b.dir;if(!cc&&a.dir!==b.dir)flips.push(id+' '+(i/24).toFixed(2));}
    for(const k of['N','F'])for(const [i,dev]of events(rows,r=>[r['w'+k][0]-r['s'+k][0],r['w'+k][1]-r['s'+k][1]],38,520)){
      const A=rows[i-1]['on'+k],Z=rows[i]['on'+k];if(A&&Z)continue;ha++;const f0=A?0:Z?1:.5,f1=Z?0:A?1:.5;
      for(let j=0;j<N;j++){const w=1-(j+.5)/N;const a=i-1-j,b=i+j;if(f0&&rows[a]&&!rows[a]['on'+k]&&!cutBetween(rows,a,i-1))put(a,id,'w'+k,dev.map(v=>v*f0*w));if(f1&&rows[b]&&!rows[b]['on'+k]&&!cutBetween(rows,i,b))put(b,id,'w'+k,dev.map(v=>-v*f1*w));}}
    for(const [i,dev]of events(rows,r=>[r.hip[1]],16,170)){bo++;const up=dev[0]<0,M=5;for(let j=0;j<M;j++){const w=(1-(j+.5)/M),u=w*w*(3-2*w);if(up){const b=i+j;if(rows[b]&&!cutBetween(rows,i,b))put(b,id,'y',[-dev[0]*u]);}else{const a=i-1-j;if(rows[a]&&!cutBetween(rows,a,i-1))put(a,id,'y',[dev[0]*u]);}}}
    for(const [k,l,x]of[['chest',5,60],['head',7,70],['hipa',5,40]])for(const [i,dev]of events(rows,r=>[r[k]],l,x)){an++;for(let j=0;j<N;j++){const w=.5*(1-(j+.5)/N),a=i-1-j,b=i+j;if(rows[a]&&!cutBetween(rows,a,i-1))put(a,id,k,[dev[0]*w]);if(rows[b]&&!cutBetween(rows,i,b))put(b,id,k,[-dev[0]*w]);}}}
  F.tab=tab;F.cnt=new Map();if(!quiet)console.log('smoothed',ha,'hand snaps,',bo,'body pops,',an,'head or back snaps in',n,'frames',flips.length?'| MIRROR FLIPS in shot: '+flips.join(', '):'');return tab;}
function cutBetween(rows,a,b){for(let i=a+1;i<=b;i++)if(!rows[i]||rows[i].cut)return true;return false;}
// the walk-through runs in its own process: scenes keep background layers they have drawn, and ours would be drawn on a tiny canvas
function table(file){const o=require('child_process').spawnSync(process.execPath,[__filename,file],{encoding:'utf8',maxBuffer:1<<28,env:{...process.env,FIX:''}});if(o.status!==0)throw new Error('smooth: '+o.stderr);const i=o.stdout.indexOf('\n@@');console.log(o.stdout.slice(0,i));F.tab=new Map(JSON.parse(o.stdout.slice(i+3)));F.cnt=new Map();}
module.exports={prepare,table};
if(require.main===module){const S=require(require('path').resolve(process.argv[2]));(async()=>{if(S.init)await S.init();const t=await prepare(S);process.stdout.write('\n@@'+JSON.stringify([...t]));})();}
