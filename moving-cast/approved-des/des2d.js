// Des: his approved drawing as separate flat shapes on joints. Points move, pictures never bend.
const {createCanvas}=require('/home/claude/w/des-and-mate/node_modules/@napi-rs/canvas');const D=require('./des.json');
const INK='#1a1512',R=Math.PI/180,sin=Math.sin,cos=Math.cos,cl=(x,a=0,b=1)=>x<a?a:x>b?b:x,mix=(a,b,t)=>a+(b-a)*t,sm=(x,a,b)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x);};
const rot=(p,o,a,to=o)=>{const c=cos(a*R),s=sin(a*R),x=p[0]-o[0],y=p[1]-o[1];return[to[0]+x*c-y*s,to[1]+x*s+y*c];};
const J={hip:[530,1010],hipN:[458,1120],hipF:[625,1120],knee:[628,1470],ank:[626,1735],neck:[538,560],SN:[392,664],EN:[312,905],WN:[304,1120],SF:[664,700],EF:[722,918],WF:[868,812]};
const L1=J.knee[1]-J.hipF[1],L2=J.ank[1]-J.knee[1];
// p: {x,y (hip shift), hip, chest (turns), head,hx,hy, hat, legs:{N,F:{x,y,a}}, armN:{u,f,h}, armF:{w:[x,y],h}, face...}   all in drawing units and degrees
class Des{constructor(){this.D=D;}
  pose(p){const S=this;S.p=p;const H=[J.hip[0]+p.x,J.hip[1]+p.y];
    // the back bends as a curve from the belt to the collar
    const N=24,C=[H],A=[p.hip];for(let i=1;i<=N;i++){const s=i/N,a=mix(p.hip,p.chest,sm(s,0,.85));const q=C[i-1],l=410/N;C.push([q[0]+sin(a*R)*l,q[1]-cos(a*R)*l]);A.push(a);}
    S.body=(x,y)=>{const s=(J.hip[1]-y)/410*N;let c,a;if(s<=0){a=p.hip;c=[H[0]-sin(a*R)*(-s/N*-410)*-1*-1,H[1]];return rot([x,y],J.hip,p.hip,H);}if(s>=N){a=A[N];c=C[N];const e=(s-N)/N*410;c=[c[0]+sin(a*R)*e,c[1]-cos(a*R)*e];}else{const i=Math.floor(s),u=s-i;c=[mix(C[i][0],C[i+1][0],u),mix(C[i][1],C[i+1][1],u)];a=mix(A[i],A[i+1],u);}
      // breath and shoulders lift the top of the shirt only
      const up=(p.sh||0)*sm(y,860,640);return[c[0]+(x-J.hip[0])*cos(a*R),c[1]+(x-J.hip[0])*sin(a*R)-up];};
    const nk=S.body(...J.neck);S.nk=[nk[0]+(p.hx||0),nk[1]+(p.hy||0)];S.head=(x,y)=>rot([x,y],J.neck,p.head,S.nk);
    S.neck=(x,y)=>{const w=sm(y,640,500),a=S.body(x,y),b=S.head(x,y);return[mix(a[0],b[0],w),mix(a[1],b[1],w)];};
    // legs
    S.leg={};for(const k of['N','F']){const f=p.legs[k],h=S.body(...J['hip'+k]),dx=k==='N'?J.hipN[0]-J.hipF[0]:0,g=[f.x,f.y];            // g: where the ankle is
      let vx=g[0]-h[0],vy=g[1]-h[1],d=Math.hypot(vx,vy);const mx=(L1+L2)*.9995;if(d>mx){vx*=mx/d;vy*=mx/d;d=mx;}const b=Math.acos(cl((L1*L1+d*d-L2*L2)/(2*L1*d),-1,1)),t=Math.atan2(vy,vx)-b;const kn=[h[0]+cos(t)*L1,h[1]+sin(t)*L1],an=[h[0]+vx,h[1]+vy];
      const a1=(t/R-90),a2=Math.atan2(an[1]-kn[1],an[0]-kn[0])/R-90-(-.43);S.leg[k]={h,kn,an,a1,a2,f,fn:(x,y)=>{const w=sm(y,J.knee[1]-52,J.knee[1]+48),p1=rot([x,y],J.hipF,a1,h),p2=rot([x,y],J.knee,a2,kn);return[mix(p1[0],p2[0],w),mix(p1[1],p2[1],w)];},boot:(x,y)=>rot([x,y],J.ank,f.a,an)};}
    const sho=far=>(x,y)=>{const b=S.body(x,y),w=sm(y,1060,1250)*.92;if(w<=0)return b;const n=rot([x,y],J.hipN,S.leg.N.a1,S.leg.N.h),f=rot([x,y],J.hipF,S.leg.F.a1,S.leg.F.h),q=far?Math.max(sm(x,500,585),sm(y,1090,1190)):sm(x,500,585)*(1-sm(y,1130,1230));const l=[mix(n[0],f[0],q),mix(n[1],f[1],q)];return[mix(b[0],l[0],w),mix(b[1],l[1],w)];};
    S.shorts=sho(false);S.shortsF=sho(true);
    // arms
    const arm=(s,e,w,a,sx,sy)=>{const s2=S.body(...s),S2=[s2[0]+(sx||0),s2[1]+(sy||0)],E2=rot(e,s,a.u,S2),W2=rot(w,e,a.f,E2);const du=[e[0]-s[0],e[1]-s[1]],df=[w[0]-e[0],w[1]-e[1]],n1=Math.hypot(...du),n2=Math.hypot(...df),bx=du[0]/n1+df[0]/n2,by=du[1]/n1+df[1]/n2,bn=Math.hypot(bx,by);
      return{S:S2,E:E2,W:W2,up:(x,y)=>rot([x,y],s,a.u,S2),fn:(x,y)=>{const p1=rot([x,y],s,a.u,S2),p2=rot([x,y],e,a.f,E2),p3=rot([x,y],w,a.h,W2);const we=sm(((x-e[0])*bx+(y-e[1])*by)/bn,-30,30),ww=a.hand?a.hand(x,y):sm(((x-w[0])*df[0]+(y-w[1])*df[1])/n2,-22,22);const q=[mix(p1[0],p2[0],we),mix(p1[1],p2[1],we)];return[mix(q[0],p3[0],ww*we),mix(q[1],p3[1],ww*we)];}};};
    S.aN=arm(J.SN,J.EN,J.WN,p.armN,0,0);
    // far arm reaches for a place
    {const s2=S.body(...J.SF),t=p.armF.w,l1=Math.hypot(J.EF[0]-J.SF[0],J.EF[1]-J.SF[1]),l2=Math.hypot(J.WF[0]-J.EF[0],J.WF[1]-J.EF[1]);let vx=t[0]-s2[0],vy=t[1]-s2[1],d=cl(Math.hypot(vx,vy),40,(l1+l2)*.995);const b=Math.acos(cl((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1)),q=Math.atan2(vy,vx)+b;const e=[s2[0]+cos(q)*l1,s2[1]+sin(q)*l1],v=Math.hypot(vx,vy),w=[s2[0]+vx/v*d,s2[1]+vy/v*d];
      const u=q/R-Math.atan2(J.EF[1]-J.SF[1],J.EF[0]-J.SF[0])/R,f=Math.atan2(w[1]-e[1],w[0]-e[0])/R-Math.atan2(J.WF[1]-J.EF[1],J.WF[0]-J.EF[0])/R;
      const hand=(x,y)=>sm((x-J.WF[0])*.76+(y-J.WF[1])*-.65,-26,20);S.aF=arm(J.SF,J.EF,J.WF,{u,f,h:p.armF.h,hand});}
    S.slN=(x,y)=>{const a=S.body(x,y),b=S.aN.up(x,y),dx=J.EN[0]-J.SN[0],dy=J.EN[1]-J.SN[1],n=Math.hypot(dx,dy),w=sm(((x-J.SN[0])*dx+(y-J.SN[1])*dy)/n,-40,70);return[mix(a[0],b[0],w),mix(a[1],b[1],w)];};
    S.slF=(x,y)=>{const a=S.body(x,y),b=S.aF.up(x,y),w=sm(y,650,770);return[mix(a[0],b[0],w),mix(a[1],b[1],w)];};S.hF=(x,y)=>rot([x,y],J.WF,p.armF.h,S.aF.W);return S;}
  part(c,n,W){const t=this.tint||(x=>x),d=D.parts[n],P=Q=>{c.beginPath();for(const q of Q){for(let i=0;i<q.length;i++){const v=this.T(W(q[i][0],q[i][1]));i?c.lineTo(v[0],v[1]):c.moveTo(v[0],v[1]);}c.closePath();}c.fill('evenodd');};c.fillStyle=INK;P(d.sil);for(const [k,q]of d.cols){c.fillStyle=t(k);P(q);}}
  poly(c,Q,W,col){c.fillStyle=(this.tint||(x=>x))(col);c.beginPath();Q.forEach((q,i)=>{const v=this.T(W(...q));i?c.lineTo(...v):c.moveTo(...v);});c.closePath();c.fill();}
  line(c,Q,W,w,col=INK){c.strokeStyle=col;c.lineWidth=w*this.s;c.lineCap=c.lineJoin='round';c.beginPath();Q.forEach((q,i)=>{const v=this.T(W(...q));i?c.lineTo(...v):c.moveTo(...v);});c.stroke();}
  // T: drawing space to the screen
  draw(c,p,T,s){const S=this;S.T=T;S.s=s;S.pose(p);const f=p.face;
    S.part(c,'leg',S.leg.F.fn);S.part(c,'boot',S.leg.F.boot);S.part(c,'leg',S.leg.N.fn);S.part(c,'boot',S.leg.N.boot);
    const hand=p.bitten?'handS':'handW';S.part(c,'limbF',S.aF.fn);S.part(c,'sleeveF',S.slF);S.part(c,'shortsF',S.shortsF);S.part(c,'shorts',S.shorts);S.part(c,'neck',S.neck);S.part(c,'shirt',S.body);
    S.part(c,'armN',S.aN.fn);S.part(c,'sleeveN',S.slN);
    // head. each loose thing has its own small turn, a beat behind the skull
    const head=S.head,hat=(x,y)=>{const q=rot([x,y],[600,232],p.hat||0);return head(q[0]+(p.hatx||0),q[1]+(p.haty||0));},hb=(x,y)=>{const w=sm(x,500,390),q=rot([x,y],[500,400],(p.hair||0)*(.4+.6*w));return head(...q);};
    S.part(c,'hatU',hat);S.part(c,'hairB',hb);
    const jw=f.jaw||0,ch=f.chew||0,bu=f.bulge||0;const face=(x,y)=>{const w=sm(y,470,545)*sm(x,520,590);const g=Math.exp(-(((x-706)/34)**2)-(((y-466)/34)**2))*sm(x,640,690);return head(x+w*(ch*5-jw*.12)+g*bu*20,y+w*jw+g*bu*3);};
    S.part(c,'face',face);S.eyes(c,f,head);
    // the mouth opens under the moustache
    if((f.open||0)>7){const o=jw-4,Q=[],B=[];for(let i=0;i<=12;i++){const u=i/12*2-1;Q.push([646+u*37,470]);B.push([646+u*(37-6*u*u),474+o*Math.sqrt(1-u*u*.96)*.98]);}const M=Q.concat(B.reverse());const id=(x,y)=>head(x+ch*3,y);S.line(c,M.concat([M[0]]),id,8);S.poly(c,M,id,'#54201d');c.save();c.beginPath();M.forEach((q,i)=>{const v=T(id(...q));i?c.lineTo(...v):c.moveTo(...v);});c.closePath();c.clip();S.poly(c,[[600,460],[692,460],[690,482+o*.10],[604,482+o*.10]],id,'#f7f1e4');const t=[];for(let i=0;i<20;i++){const a=i/20*2*Math.PI;t.push([642+22*cos(a),476+o*1.02+o*.34*sin(a)]);}S.poly(c,t,id,'#d5705f');c.restore();}
    else S.line(c,[[628,491],[640,494.5],[654,493.5],[664,488.5]].map(([x,y],i)=>[x,y+(1-(f.smile??.5))*[-3,1,1,-1][i]*-1]),face,4,'#a8552f');
    const ts=(x,y)=>{const w=Math.abs(x-650)/110,q=rot([x,y],[655,425],(f.tash||0));return head(q[0]+ch*2.4+bu*4*sm(x,650,740),q[1]+jw*.10*w+(f.tashy||0)*w-(f.smile||0)*5*w*w);};S.part(c,'tash',ts);S.part(c,'nose',head);
    S.part(c,'hairF',(x,y)=>{const w=sm(x,520,410),q=rot([x,y],[540,270],(p.hair||0)*.5*w);return head(...q);});
    const br=f.brow||0,wr=f.worry||0;S.part(c,'browN',(x,y)=>{const q=rot([x,y],[608,272],-wr*7);return head(q[0],q[1]-br*13);});S.part(c,'browF',(x,y)=>{const q=rot([x,y],[704,270],wr*7);return head(q[0],q[1]-br*12);});
    S.part(c,'hat',hat);
    // the forearm and the sandwich come across in front of him
    S.part(c,'foreF',S.aF.fn);S.part(c,hand,S.hF);}
  eyes(c,f,W){const S=this,lidN=cl(f.lid??0),E=D.eyes;for(const k of['N','F']){const Q=E[k];let x0=1e9,x1=0;for(const q of Q){x0=Math.min(x0,q[0]);x1=Math.max(x1,q[0]);}const lo=x=>{let a=1e9,b=-1e9;for(let i=0;i<Q.length;i++){const p=Q[i],q=Q[(i+1)%Q.length];if((p[0]-x)*(q[0]-x)<=0&&p[0]!==q[0]){const y=mix(p[1],q[1],(x-p[0])/(q[0]-p[0]));a=Math.min(a,y);b=Math.max(b,y);}}return[a,b];};
      const L=[],B=[];for(let i=0;i<=16;i++){const x=mix(x0+.4,x1-.4,i/16),[a,b]=lo(x);L.push([x,mix(a,b,lidN)]);B.push([x,b]);}
      if(lidN<.93){const W_=L.concat(B.reverse());S.poly(c,W_,W,'#fdf9f1');const g=f.gaze||[0,0],px=(k==='N'?624:690)+g[0]*(k==='N'?11:6),py=(k==='N'?339:341)+g[1]*10;c.save();c.beginPath();W_.forEach((q,i)=>{const v=S.T(W(...q));i?c.lineTo(...v):c.moveTo(...v);});c.closePath();c.clip();const pu=[];for(let i=0;i<26;i++){const a=i/26*2*Math.PI;pu.push([px+(k==='N'?9.6:7.2)*cos(a),py+13*sin(a)]);}S.poly(c,pu,W,'#17110f');c.restore();}
      const Lx=lidN<.9?[[x0-3,L[1][1]+1]].concat(L.slice(1,-1),[[x1+(k==='N'?5:3),L[15][1]-1]]):L.map(([x,y])=>[x,y-1]);S.line(c,Lx,W,k==='N'?6.4:5.6);
      if(lidN<.9&&k==='N')S.line(c,[[x1+1.5,L[15][1]+2],[x1+2,344],[x1-3,352]],W,3);}
    S.line(c,[[674,304],[672,316],[673,332],[679,349],[690,364],[704,378]],W,6.4);}
}
module.exports={Des,D,J,L1,L2,cl,mix,sm,rot,createCanvas,R};
