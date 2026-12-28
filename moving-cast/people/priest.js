// the priest, traced from depth/priestwalk.png; his bell is gone but his hand still holds it
module.exports=K=>{const {Fig,rot,sm,mix,cl,sin,cos}=K;const F=new Fig('priest');F.draw=true;
F.walkBy=(c,t)=>{const T0=31.15,T1=34.7,u=(t-T0)/(T1-T0);if(u<0||u>1)return;const s=.292,x=mix(96,474,u),h=(t-T0)*2*Math.PI/.92,bob=5*Math.abs(sin(h));const G=914,T=q=>[x+(q[0]-690)*s,G+(q[1]-2058)*s-bob*s*2];F.tint=K.tinter([.62,.64,.68]);F.set(c,T,s);
  const st=(ph)=>{const a=h+ph;return[cos(a)*170,-Math.max(0,sin(a))*70,sin(a)*18-6*cos(a)];};
  for(const [n,ox,oy,ph]of[['bootB',300,1960,Math.PI],['bootF',980,1960,0]]){const [dx,dy,r]=st(ph);F.part(n,(a,b)=>{const q=rot([a,b],[ox,oy-140],r);return[q[0]-ox+640+dx,q[1]+dy+(n==='bootF'?40:0)];});}
  const sw=(a,b)=>{const w=sm(b,1150,1800);return[a+w*(26*sin(h*1+.6)),b];};F.part('robe',sw);
  const d=t-32.70,ring=d>-.15&&d<.75?sin((d+.15)/.9*Math.PI)*9*(1+.5*sin(d*26)):0;F.part('fist',(a,b)=>rot([a,b],[880,760],-ring*1.6));
  const q=K.TALK?K.TALK.lip('priest',t):[0,0],op=q[0];const hd=(a,b)=>rot([a,b],[740,560],1.5*sin(h*2)-ring*.4);F.part('head',(a,b)=>{const w=sm(b,540,610);return hd(a,b+w*op*20);});if(op>.08){F.poly([[812,508],[905,508],[905,560],[812,560]],hd,'#f3c39e');K.mouth(F,hd,[828,532],[892,530],{open:op,wide:q[1],smile:-.2},{h:44,lw:8,tick:0});}};
return Object.assign(F,{set:F.set.bind(F)});};
