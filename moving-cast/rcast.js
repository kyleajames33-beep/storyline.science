// the London cast on their feet: how each one stands, breathes, blinks, talks and walks. const L=require('./lcast')(V,{light,shade})
// L.p(name,t) -> a pose; L.go(name,p,t,{t0,from,dt,step}) walks them in to where they stand (from = how far back, in world pixels); L.person(c,name,p,at)
const S=require('./stage');const {cl,mix,sm,rot,sin,cos,trk,blink,stand,foot,dirs,gest}=S;
const CAST={snow:{sole:1932,mid:660,ny:30,s:.365,f:4,n:0,step:330},white:{sole:1738,mid:700,ny:34,s:.39,f:4,n:0,step:310},eley:{sole:1694,mid:705,ny:30,s:.40,f:0,n:0,step:280},liz:{sole:1712,mid:690,ny:44,s:.285,f:0,n:0,step:230},
 cop:{s:.36},widow:{s:.36},oldman:{s:.36},woman:{s:.36},desl:{sole:1948,mid:545,s:.372,f:14,n:-10,who:'des',step:310},jayden:{sole:1912,mid:560,s:.322,f:6,n:-6,who:'jay',step:300},mate:{sole:1955,mid:570,s:.325,step:250}};
module.exports=(V,o={})=>{const TI=S.tinter(o.light||[1,.985,.96]),F={},L={CAST,F,TI,V};let seed=1;
 const get=n=>{if(F[n])return F[n];const B=F[n]=S.make(n),q=CAST[n];B.tint=TI;S.SOLE[n]=q.sole;S.MID[n]=q.mid;const b=[];let x=.8+(seed*1.37)%2.6;while(x<(V.END||60)+2){b.push(x);x+=2.4+1.6*Math.abs(sin(x*3.7+seed*2));}B.bl=b;B.ph=seed*1.9;seed++;solid(B);if(n==='desl')bare(B);return B;};
 // where a sleeve or trouser leg folds over itself at a sharp bend, never let what is behind show through
 const solid=B=>{const part=B.part;B.part=function(n,W){if(/^(leg|sleeve|arm|thumb)/.test(n)){const d=B.D.parts[n];B.c.fillStyle=B.tint(d.cols[0][0]);B.trace(d.sil,W);B.c.fill('nonzero');}return part.call(B,n,W);};};
 const br=(t,p=0,k=1)=>sin(t*1.6+p)*k,nod=(w,t)=>V.lip(w,t)[0]*.6+V.lip(w,t-.12)[0]*.4;
 L.p=(n,t)=>{const B=get(n),q=CAST[n],w=q.who||n,l=V.lip(w,t),lid=Math.max(.02,blink(t,B.bl)),h=B.ph;
   const p={x:0,y:0,hip:0,chest:1.4+br(t,h,.55),sh:br(t,h,2),head:-nod(w,t)*3+.7*sin(t*.7+h),legs:q.sole&&n!=='mate'?stand(B,{f:q.f,n:q.n,...(q.ny?{ny:q.ny}:{})}):stand(B),armN:{u:br(t,h,.6),f:br(t,h-.5,.8)},armF:{u:br(t,h+1,.5),f:0},face:{open:l[0],wide:l[1],smile:0,lid,gaze:[.8,.05],brow:.1,worry:.1},coat:.12*br(t,h)};
   if(n==='desl'){p.face.open=l[0]*30;p.face.jaw=l[0]*16;p.face.smile=.45;p.armN={u:-2+br(t,h,.5),f:-8,h:-6};p.armF={u:16+br(t,h+1,.5),f:88,h:92};}
   if(n==='jayden'){p.armN={u:4+br(t,h,.6),f:-6,h:-4};p.armF={u:40,f:94,h:98};p.hair=0;p.face.smile=-.14;}
   if(n==='mate'){const k=V.on('mate',t);p.head=3+2.2*l[0]*sin(t*7.5)-k*2;p.armN={v:'book',u:-3+br(t,h,.5),f:-14};p.armF={u:6,f:16};p.lv={t:t*.8,wind:.8,bloom:.15+.5*k*l[0],droop:0};p.face={gaze:[.8,-.1],lid:Math.max(.05,lid),low:.2*l[0],big:1};}
   return p;};
 // walking in: heel, sole, toe, one planted foot after the other, coming to rest at x = 0
 L.go=(n,p,t,w)=>{const B=get(n),q=CAST[n],J=B.J,step=w.step||q.step,dt=w.dt||.40,x0=-w.from/(w.s||q.s),N=Math.max(2,Math.round(-x0/step)),fl=[w.t0-2*dt,w.t0-dt],at=[x0,x0];for(let i=0;i<N;i++){fl.push(w.t0+dt*(i+1));at.push(x0*(1-(i+1)/N));}fl.push(w.t0+dt*(N+1));at.push(0);const t1=w.t0+dt*(N+1);
   if(t>t1+.4)return{on:0,h:0};const f={F:[[],[]],N:[[],[]]},R={F:p.legs.F,N:p.legs.N};fl.forEach((T,i)=>{const k=(i+(w.first||0))%2?'N':'F';f[k][0].push(T);f[k][1].push(at[i]);});const legs={},Q=J.legs;
   for(const k of['F','N']){const d=Q?[Q[k].ank[0]-J.ank[0],Q[k].ank[1]-J.ank[1]]:[k==='N'?J.hipN[0]-J.hipF[0]:0,0],a0=Q?Q[k].ank:[J.ank[0]+d[0],J.ank[1]],jj={ank:a0,toe:[J.toe[0]+d[0],J.toe[1]+d[1]],heel:[J.heel[0]+d[0],J.heel[1]+d[1]]},z=foot(jj,f[k][0],f[k][1],t,{air:dt*.86}),e=1-sm(-z.x,-80,300)*0;legs[k]={x:z.x+(R[k].x-a0[0]),y:z.y+(R[k].y-a0[1]),a:z.a,air:z.air};}
   const u=cl((t-w.t0+dt*.4)/(t1-w.t0)),r=mix(x0,0,cl(u<.12?u*u/.24:u>.88?1-(1-u)*(1-u)/.24:(u-.06)/.88)),on=sm(t,w.t0-.1,w.t0+.25)*(1-sm(t,t1-.35,t1+.05)),h=(t-w.t0)/(2*dt)*2*Math.PI;
   p.x=r;p.legs=legs;let y=on*12*(1-cos(2*h-.9))/2,need=0;for(const k of['F','N']){if(legs[k].air)continue;const hk=Q?Q[k].hip:J['hip'+k],ln=Q?Math.hypot(Q[k].knee[0]-Q[k].hip[0],Q[k].knee[1]-Q[k].hip[1])+Math.hypot(Q[k].ank[0]-Q[k].knee[0],Q[k].ank[1]-Q[k].knee[1]):B.L1+B.L2,d=Math.min(Math.abs(legs[k].x-hk[0]-r),ln*.7);need=Math.max(need,legs[k].y-Math.sqrt(ln*ln-d*d)*.999-hk[1]);}p.y=Math.max(y,need)*(1-sm(t,t1-.05,t1+.38));
   p.chest+=on*((w.lean??4)+1.5*sin(2*h));p.hip+=on*1.5*sin(h);p.head+=on*(-2+1.4*sin(2*h+.6));p.coat=(p.coat||0)*(1-on)+on*(-1+.5*sin(2*h));p.skirt=on*(.5*sin(h)-.3);p.braid=on*(6*sin(2*h)-6);
   if(!p.armN.v)p.armN={u:mix(p.armN.u||0,-20*cos(h),on),f:mix(p.armN.f||0,-22*cos(h-.4)-14,on),...(p.armN.h!==undefined?{h:mix(p.armN.h,-22*cos(h-.4)-14,on)}:{})};if(!p.armF.v&&!w.keepF)p.armF={u:mix(p.armF.u||0,n==='jayden'?30+20*cos(h):20*cos(h),on),f:mix(p.armF.f||0,n==='jayden'?60+18*cos(h-.4):n==='desl'?80+12*cos(h-.4):18*cos(h-.4)-10,on),...(p.armF.h!==undefined?{h:mix(p.armF.h,(n==='desl'?84:64)+14*cos(h-.4),on)}:{})};
   return{on,h};};
 L.shade=o.shade||'rgba(48,44,60,.34)';L.at=(n,x,y,dir=1,s)=>({x,y,dir,s:s||CAST[n].s});
 L.person=(c,n,p,at)=>{const B=get(n),w=at.s*170,x=at.x+at.dir*(p.x||0)*at.s;c.fillStyle=L.shade;c.beginPath();c.ellipse(x+14,at.y+2,w*1.15,w*.17,0,0,7);c.fill();c.beginPath();c.ellipse(x+w,at.y-6,w*1.2,w*.11,-.05,0,7);c.fill();S.put(c,B,n,p,at);};
 L.get=get;
 // Des without his hat: B.hatOff = false | (x,y)=>place (where the hat is now). the top of his head is drawn in
 function bare(B){const part=B.part.bind(B);B.part=function(n,W){if(!B.hatOff)return part(n,W);if(n==='hat'||n==='hatU')return;
   if(n==='hairF'){const D=[[468,300],[456,250],[474,205],[512,168],[566,146],[624,146],[672,170],[700,205],[714,246],[712,262],[680,262],[640,258],[560,262],[520,300]];const Z=[];for(let i=0;i<D.length;i++){const g=k=>D[(i+k+D.length)%D.length],[a,b,c,d]=[g(-1),g(0),g(1),g(2)];for(let j=0;j<6;j++){const t=j/6;Z.push([0,1].map(e=>.5*(2*b[e]+(c[e]-a[e])*t+(2*a[e]-5*b[e]+4*c[e]-d[e])*t*t+(3*b[e]-a[e]-3*c[e]+d[e])*t*t*t)));}}
     B.poly(Z,W,'#f3a56e');B.poly([[566,160],[612,156],[650,168],[640,182],[600,172],[566,178]],W,'#fbc394');B.line(Z.slice(6,48),W,9);B.line([[600,206],[630,202],[664,208]],W,4,'#a8552f');B.line([[592,228],[628,222],[676,228]],W,4,'#a8552f');
     part(n,W);const H=[[430,312],[424,270],[440,236],[474,214],[512,212],[536,232],[540,262],[520,286],[486,292]];B.poly(H,W,'#98918c');B.poly([[430,312],[424,270],[440,236],[452,250],[446,284],[462,304]],W,'#6e6a74');B.line([[430,312],[423,270],[440,235],[474,212],[512,211],[537,231],[541,262]],W,8);B.line([[470,240],[496,236],[518,246]],W,4,'#6e6a74');return;}
   return part(n,W);};
   const dr=B.draw.bind(B);B.draw=function(c,p,T,s){const r=dr(c,p,T,s);if(B.hatOff){part('hatU',B.hatOff);part('hat',B.hatOff);if((p.armN||{}).late){B.arms('N');part('sleeveN',B.arm.N.sl);}}return r;};}
 return L;};
