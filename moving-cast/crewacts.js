// Jayden, Des and Mate: whole drawn arms, and the way from one to the next (armacts.js does the change, where the two hands meet).
//   const J=crew(jay,{N:[[0,'armN'],[3,'spreadN',.5]],F:[[0,'hang'],[3,'spread',.5],[5,'hang',.6]]});   ... J(p,t,breath)   sets p.armN and p.armF
// each entry: [when it starts, drawing, how long it takes, [shoulder, forearm, hand] away from the drawing]. a side that isn't given is left alone
const {arm,meet}=require('./armacts'),{cl,mix}=require('./core');const D=180/Math.PI,wr=x=>{while(x>180)x-=360;while(x<-180)x+=360;return x;};
const PAIR=/^(fold|eat|wash)/;      // two hands on each other or on one thing: they only move together
const crew=(B,L,o={})=>{const f={};for(const k of['N','F'])if(L[k]){let gap={u:14,e:42};f[k]=t=>{let i=L[k].length-1;while(i>0&&t<L[k][i][0])i--;const a=L[k][i-1],z=L[k][i];if(!a||a[1]===z[1]||t>=z[0]+(z[2]||.55))return arm(B,k,L[k],gap)(t);for(const g of[{u:14,e:42},{u:24,e:46},{u:36,e:47}]){gap=g;if(meet(B,k,a[1],z[1],g).gap<30)break;}return arm(B,k,L[k],gap)(t);};}
  return(p,t,b=0)=>{for(const k of['N','F'])if(f[k]){const q=f[k](t),s=k==='N'?1:-1,m=PAIR.test(q.v)?0:/^(armN|hang|rest)$/.test(q.v)?.6:1;p['arm'+k]={v:q.v,u:q.u+s*b*.25*m,f:q.f+s*b*m,h:q.h+s*b*m};}return p;};};
// a drawn hand put on a place (his own points): only shoulder and elbow turn; the hand is turned as asked, but never more than lim from the forearm
const at=(B,k,v,w,h,lim=26)=>{const g=B.cfg.arms[v],r=B.J['S'+k],s=r,l1=Math.hypot(g.E[0]-r[0],g.E[1]-r[1]),l2=Math.hypot(g.W[0]-g.E[0],g.W[1]-g.E[1]),dx=w[0]-s[0],dy=w[1]-s[1],d=cl(Math.hypot(dx,dy),Math.abs(l1-l2)+6,(l1+l2)*.995),side=((g.W[0]-r[0])*(g.E[1]-r[1])-(g.W[1]-r[1])*(g.E[0]-r[0]))>0?1:-1,b=Math.acos(cl((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1))*side,a=Math.atan2(dy,dx),A=a+b,E=[s[0]+Math.cos(A)*l1,s[1]+Math.sin(A)*l1],W=[s[0]+Math.cos(a)*d,s[1]+Math.sin(a)*d],u=wr((A-Math.atan2(g.E[1]-r[1],g.E[0]-r[0]))*D),f=wr((Math.atan2(W[1]-E[1],W[0]-E[0])-Math.atan2(g.W[1]-g.E[1],g.W[0]-g.E[0]))*D);return{v,u,f,h:h===undefined?f:f+cl(h-f,-lim,lim)};};
// Des and the sandwich in his far hand: up 0..1 to his mouth, lo 0..1 let sink (he has lost his appetite)
const sand=(B,up,lo,t,v='sand')=>{const w=[mix(mix(868,778,up),884,lo),mix(mix(806,694,up),905,lo)],q=at(B,'F',v,[w[0]+3*Math.sin(t*1.1),w[1]],mix(mix(0,-14,up),20,lo));return q;};
// an arm that a scene sends to a place (p.armF.w): the same place with the drawn arm kept whole. elbow and wrist stop at what a drawn arm can do
const fit=(B,p,k='F',lim=26,el=45)=>{const a=p['arm'+k];if(!a||!a.w)return p;B.pose({...p,['arm'+k]:{v:a.v}});const s=B.arm[k].S,r=B.J['S'+k],q=at(B,k,a.v,[a.w[0]-s[0]+r[0],a.w[1]-s[1]+r[1]],a.h,lim),e=wr(q.f-q.u),e2=cl(e,-el,el),u=cl(q.u,-37,37),f=u+e2;p['arm'+k]={v:a.v,u,f,h:f+cl(wr(q.h-f),-lim,lim)};return p;};
// a walk (gait.js) under somebody who stands with his feet a little apart (o.f, o.n, as in stand())
const go=(p,W,t,o={})=>{W.dress(p,t,o);p.legs={F:{...p.legs.F,x:p.legs.F.x+(o.f||0)},N:{...p.legs.N,x:p.legs.N.x+(o.n||0)}};return p;};
module.exports={crew,at,sand,fit,go};
