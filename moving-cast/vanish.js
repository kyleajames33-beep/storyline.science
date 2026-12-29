// node vanish.js KEY: at every cut, who is gone from a spot the new shot still shows, who has turned up in a spot the last shot showed empty, and who has moved. World positions, so the camera doesn't matter
process.chdir('/home/claude/w/kit');const K='/home/claude/w/kit/',B=require(K+'biped.js'),{createCanvas}=require('@napi-rs/canvas');const key=process.argv[2];
const fs=require('fs'),SRC=[];const rd=fs.readFileSync;const jp=JSON.parse;let last='';fs.readFileSync=function(f,...a){last=String(f);return rd.call(this,f,...a);};JSON.parse=function(t,...a){const o=jp.call(this,t,...a);if(o&&typeof o==='object')SRC.push([last.split('/').pop().replace('.json',''),o]);return o;};
const nameOf=D=>{for(const[n,o]of SRC)if(o===D||o.parts&&o.parts===D.parts)return n;for(const[n,o]of SRC)for(const k in o)if(o[k]===D||o[k]&&o[k].parts&&o[k].parts===D.parts)return n+':'+k;for(const k in require.cache){const o=require.cache[k].exports;if(o&&(o===D||o.D===D||o.parts&&o.parts===D.parts))return k.split('/').pop().replace(/\.js(on)?$/,'');}return null;};
let rec=null,cam=null;const names=new Map(),P=B.Biped.prototype;
P.draw=function(c,p,T,s){this.set(c,T,s);this.pose(p);if(rec){const m=c.getTransform(),a=T([this.J.hip[0]+(p.x||0),this.J.hip[1]+(p.y||0)]),n=T([...this.nk]);cam=cam||[m.a,m.e,m.f];
  let id=this.cfg.name||this.cfg.id;if(!id){if(!names.has(this.D))names.set(this.D,nameOf(this.D)||'p'+names.size);id=names.get(this.D);}while(rec[id])id+='+';rec[id]={x:a[0],y:a[1],ny:n[1],h:Math.abs(a[1]-n[1]),cam:[m.a,m.e,m.f]};}return this;};
B.Fig.prototype.part=function(){};
process.argv=[process.argv[0],K+'s'+key+'.js'];const S=require(K+'s'+key+'.js');
(async()=>{const X=S.S||S;if(X.init)await X.init();const c=createCanvas(96,54).getContext('2d'),N=Math.round(X.END*24),F=[];
 for(let i=0;i<N;i++){rec={};cam=null;c.setTransform(1,0,0,1,0,0);try{X.frame(c,i/24);}catch(e){if(!i)console.log(e.message);}F.push({r:rec,cam});}
 const inside=(o,q)=>{const z=q[0],x=o.x*z+q[1],y=o.ny*z+q[2],w=o.h*z*.55;return x>w*.5&&x<1920-w*.5&&y>40&&y<1000;};
 const f0=v=>Math.round(v);console.log('==',key,'people',[...new Set(F.flatMap(f=>Object.keys(f.r)))].join(' '));
 for(let i=1;i<N;i++){const a=F[i-1],b=F[i];if(!a.cam||!b.cam)continue;const dz=Math.abs(a.cam[0]-b.cam[0]),dx=Math.abs((960-a.cam[1])/a.cam[0]-(960-b.cam[1])/b.cam[0]);const ka=Object.keys(a.r),kb=Object.keys(b.r),diff=ka.some(k=>!b.r[k])||kb.some(k=>!a.r[k])||ka.some(k=>b.r[k]&&Math.abs(a.r[k].x-b.r[k].x)>70);
  if(dz<.03&&dx<30&&!diff)continue;const out=[];
  const same=ka.filter(k=>b.r[k]&&Math.abs(a.r[k].x-b.r[k].x)<90).length,both=ka.filter(k=>b.r[k]).length;
  for(const k of ka)if(!b.r[k]&&inside(a.r[k],b.cam))out.push(k+' GONE from x'+f0(a.r[k].x)+' (screen '+f0(a.r[k].x*b.cam[0]+b.cam[1])+')');
  for(const k of kb)if(!a.r[k]&&inside(b.r[k],a.cam))out.push(k+' TURNS UP at x'+f0(b.r[k].x)+' (screen before '+f0(b.r[k].x*a.cam[0]+a.cam[1])+')');
  for(const k of ka)if(b.r[k]&&Math.abs(a.r[k].x-b.r[k].x)>60)out.push(k+' moves '+f0(a.r[k].x)+'>'+f0(b.r[k].x));
  if(ka.length>1&&kb.length>1){const o=q=>k=>q[k].x,c2=ka.filter(k=>b.r[k]);for(let u=0;u<c2.length;u++)for(let v=u+1;v<c2.length;v++)if((a.r[c2[u]].x-a.r[c2[v]].x)*(b.r[c2[u]].x-b.r[c2[v]].x)<0)out.push(c2[u]+'/'+c2[v]+' SWAP sides');}
  if(out.length)console.log((i/24).toFixed(2),same?'':'(new place?)',out.join(' | '));}})();
