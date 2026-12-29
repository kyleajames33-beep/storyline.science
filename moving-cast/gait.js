// a walk with weight, after the drawn cycle in motion-ib/semmelweis/walk: heel lands, the body sinks on it, rises over the straight leg, the other foot passes high with a bent knee, the heel peels off before the toe leaves. arms swing against the legs.
// same call as before: walk(B, start, [[foot, time it lands, where],...], air, back) -> at(t) = {x, y, legs}; also at.dress(p,t,o) for lean, arms and coat, and at.root(t)
const {cl,mix,sm,rot}=require('./core');const {sin,cos,sqrt,abs,max,min,PI}=Math;
function walk(B,start,steps,air=.36,back=false,o={}){const J=B.J,D=J.legs?0:J.hipN[0]-J.hipF[0],LG=J.legs||{F:{hip:J.hipF,knee:J.knee,ank:J.ank},N:{hip:J.hipN,knee:[J.knee[0]+D,J.knee[1]+17],ank:[J.ank[0]+D,J.ank[1]+17]}},F={F:[[-9,start]],N:[[-9,start]]},K=[[steps[0][1]-air,start]];
  for(const [k,t,x]of steps){F[k].push([t,x]);K.push([t+.04,(F.F[F.F.length-1][1]+F.N[F.N.length-1][1])/2]);}
  const LEN=k=>{const q=LG[k];return Math.hypot(q.knee[0]-q.hip[0],q.knee[1]-q.hip[1])+Math.hypot(q.ank[0]-q.knee[0],q.ank[1]-q.knee[1]);},L={F:LEN('F'),N:LEN('N')},off=(p,a,b)=>[b[0]+p[0]-a[0],b[1]+p[1]-a[1]],
    toe={F:J.toe,N:LG.N.toe||off(J.toe,J.ank,LG.N.ank)},heel={F:J.heel,N:LG.N.heel||off(J.heel,J.ank,LG.N.ank)};
  const root=t=>{const n=K.length;if(t<=K[0][0])return K[0][1];if(t>=K[n-1][0])return K[n-1][1];let i=0;while(t>K[i+1][0])i++;const a=K[max(0,i-1)],b=K[i],d=K[i+1],e=K[min(n-1,i+2)],h=d[0]-b[0],u=(t-b[0])/h,m0=i?(d[1]-a[1])/(d[0]-a[0])*h:0,m1=i+2<n?(e[1]-b[1])/(e[0]-b[0])*h:0;return(2*u**3-3*u*u+1)*b[1]+(u**3-2*u*u+u)*m0+(-2*u**3+3*u*u)*d[1]+(u**3-u*u)*m1;};
  const span=(a,b,k)=>cl(abs(b-a)/(L[k]*.62));
  // one foot: where its ankle is, how it is tilted, 1 = in the air
  const ft=(k,t)=>{const q=F[k],an=LG[k].ank,T=toe[k],H=heel[k],pl=(x,a,pv)=>{const r=rot(an,pv,a);return[r[0]+x,r[1],a];};let i=0;while(i+1<q.length&&t>=q[i+1][0]-air)i++;const [t1,x1]=q[i],x0=i?q[i-1][1]:x1,g=span(x0,x1,k),up=back?14:33,dn=back?6:-20;
    if(i&&t<t1){const u=cl((t-t1+air)/air),e=back?u*u*(3-2*u):u*u*(3-2*u)*.8+u*.2,p0=pl(x0,up*g,back?H:T),p1=pl(x1,dn*g,back?T:H),a=g*(back?mix(up,dn,u):u<.22?mix(up,up+13,sm(u,0,.22)):mix(up+13,dn,sm(u,.22,.86))),lift=(L[k]*(back?.05:.105)*g+5)*sin(PI*Math.pow(u,back?1:.78));return{x:mix(p0[0],p1[0],e),y:mix(p0[1],p1[1],e)-lift,a,air:1,g,u,first:i===1,last:i===q.length-1};}
    const ld=i?cl((t-t1)/.11):1,nx=q[i+1];let a=dn*g*(1-ld)*(1-ld),pv=back?T:H;if(nx){const gn=span(x1,nx[1],k),w=min(.30,air*.95),h=cl((t-(nx[0]-air-w))/w);if(h>0){a=up*gn*h*h*(3-2*h);pv=back?H:T;}}const r=pl(x1,a,pv);return{x:r[0],y:r[1],a,air:0,g,nx:!!nx,x1,u:0,first:i===0,last:i===q.length-1};};
  const mv=t=>sm(abs((root(t+.06)-root(t-.06))/.12/L.F),.05,.8);
  const need=(t,x)=>{let m=0;for(const k of['F','N']){let f=ft(k,t);if(f.air)continue;const Q=LG[k],R=L[k]*(.9992-.007*mv(t));
    // the leg behind can always peel its heel a little more, so it never pulls the body down
    if(!back&&f.nx&&f.x-Q.hip[0]-x<-L[k]*.12){const r=rot(Q.ank,toe[k],min(36,f.a+15));f={x:r[0]+f.x1,y:r[1]};}const d=min(abs(f.x-Q.hip[0]-x),R*.72);m=max(m,f.y-sqrt(R*R-d*d)-Q.hip[1]);}return m;};
  const dip=t=>steps.reduce((m,[k,q],i)=>{const g=i?span(F[k][F[k].findIndex(z=>z[0]===q)-1][1],F[k].find(z=>z[0]===q)[1],k):.4,u=(t-q-.075)/.062;return m+L.F*.02*g*Math.exp(-u*u);},0);
  const at=t=>{const legs={F:ft('F',t),N:ft('N',t)},x=root(t);let n=0,w=0;for(let i=-4;i<=4;i++){const g=Math.exp(-i*i/5),q=t+i/96;n+=g*need(q,root(q));w+=g;}return{x,y:max(n/w,need(t,x)-3)+3*mv(t)+dip(t),legs};};
  // how fast he goes, in leg lengths a second; +1 = near leg in front, -1 = far leg in front
  const speed=t=>(root(t+.06)-root(t-.06))/.12/L.F*(back?-1:1),lead=t=>{const n=ft('N',t),f=ft('F',t);return cl(((n.x-LG.N.ank[0])-(f.x-LG.F.ank[0]))/(L.F*.62),-1,1);};
  // lean, swing of both arms, the coat. o.N / o.F = false leaves that arm alone; o.k = how much
  at.dress=(p,t,o={})=>{const v=speed(t),go=sm(abs(v),.15,1.1),s=lead(t),l=lead(t-.05),k=o.k??1,b=at(t);p.x=(p.x||0)+b.x;p.y=(p.y||0)+b.y;p.legs=b.legs;const d=sin((root(t)/L.F)*PI*2);p.chest=(p.chest||0)+go*(back?-3:3.2)+go*.9*abs(s);p.hip=(p.hip||0)+go*(back?-1:1.4);p.head=(p.head||0)-go*2.2*(back?-1:1);p.coat=(p.coat||0)-cl(v*.55,-1.5,1.5)-.25*go*l;p.coaty=(p.coaty||0)+.5*go*abs(l);
    const sw=(q)=>{const f=max(0,q),r=max(0,-q);const u=-17*f+18*r-2,e=u-9-15*f+3*r;return{u:k*go*u,f:k*go*e,h:k*go*(e+7+6*f)};};
    if(o.N!==false){const a=sw(-l);p.armN={...(p.armN||{}),u:((p.armN||{}).u||0)*(1-go)+a.u,f:((p.armN||{}).f||0)*(1-go)+a.f,h:(((p.armN||{}).h??(p.armN||{}).f)||0)*(1-go)+a.h};}
    if(o.F!==false){const a=sw(l);p.armF={...(p.armF||{}),behind:go>.05&&a.u>1,u:((p.armF||{}).u||0)*(1-go)+a.u,f:((p.armF||{}).f||0)*(1-go)+a.f,h:(((p.armF||{}).h??(p.armF||{}).f)||0)*(1-go)+a.h};}return p;};
  return Object.assign(at,{root,speed,lead,ft});}
module.exports={walk};
