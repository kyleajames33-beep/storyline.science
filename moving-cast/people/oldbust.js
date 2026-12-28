// an old doctor on a bench, head and shoulders. p: {lean, head, sh, face:{lid,gaze,brow,smile}}
module.exports=(K,g)=>{const {Fig,rot,sm,mix,cl}=K;const F=new Fig(g.art);F.draw=(c,p,T,s)=>{F.set(c,T,s);const H=g.hip,nk=g.neck,L=p.lean||0,f=p.face||{},body=(x,y)=>{const w=sm(y,H[1],nk[1]),q=rot([x,y],H,L*w);return[q[0]+(p.x||0)*w,q[1]-(p.sh||0)*sm(y,H[1]-300,nk[1]+80)];},hd=(x,y)=>rot([x,y],nk,(p.head||0)+L,body(...nk));
  F.part('body',body);F.part('head',hd);for(const k of['N','F'])F.eye(F.D.eyes[k],hd,cl((f.lid||0)+g.lid),f.gaze||[0,0],{...g.eyes[k],lw:6,rim:3.6,white:'#fffdf8'});
  for(const q of g.nose)F.line(q,hd,6);const br=f.brow||0,wr=f.worry||0;for(const [Q,o,d]of g.brow){const W=(x,y)=>{const q=rot([x,y],o,-d*wr*9);return hd(q[0],q[1]-br*13);};F.poly(Q,W,g.hair);F.line(Q.concat([Q[0]]),W,5);}
  if(g.over)g.over(F,hd);return F;};return F;};
