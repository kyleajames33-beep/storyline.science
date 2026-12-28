// old doctors from behind, drawn flat. make('oldback').draw(c,p,T,s): origin = back of the neck. p: {hair:'bald'|'full'|'crown', col, hs (hair shade), coat, cs, turn -1..1, tilt, lean, w}
module.exports=K=>{const {rot,mix,sin,cos}=K;const INK='#1a1512',SK='#efc09b',SKS='#d5946f';const F=new K.Fig('phone');
F.draw=(c,p,T,s)=>{F.set(c,T,s);const w=p.w||1,tn=p.turn||0,B=(x,y)=>rot([x*w,y],[0,420],p.lean||0),N=B(0,40),H=(x,y)=>rot([x,y+(p.nod||0)],[0,30],(p.tilt||0)+(p.lean||0),[N[0],N[1]-10]);
  const sp=(Q,W,f,lw=9,closed=true)=>{const o=[],n=Q.length;for(let i=0;i<(closed?n:n-1);i++){const q=k=>closed?Q[(i+k+n)%n]:Q[Math.min(Math.max(i+k,0),n-1)],[a,b,d,e]=[-1,0,1,2].map(q);for(let j=0;j<8;j++){const t=j/8,h=k=>.5*(2*b[k]+(d[k]-a[k])*t+(2*a[k]-5*b[k]+4*d[k]-e[k])*t*t+(3*b[k]-a[k]-3*d[k]+e[k])*t*t*t);o.push([h(0),h(1)]);}}if(!closed)o.push(Q[n-1]);if(f)F.poly(o,W,f);if(lw)F.line(closed?o.concat([o[0]]):o,W,lw,INK);return o;};
  // coat
  const body=sp([[-262,620],[-258,400],[-236,235],[-190,140],[-110,92],[-52,62],[52,62],[110,92],[190,140],[236,235],[258,400],[262,620]],B,p.coat,9);
  F.within(body,B,()=>{sp([[-300,640],[-290,200],[-206,130],[-176,260],[-190,430],[-170,640]],B,p.cs,0);});sp([[0,96],[2,260],[0,620]],B,null,5,false);sp([[-168,196],[-186,320],[-196,460]],B,null,5,false);sp([[168,196],[186,320],[196,460]],B,null,5,false);
  // neck, shirt collar, coat collar
  F.poly([[-46,-40],[46,-40],[52,70],[-52,70]],H,SKS);F.line([[-46,-40],[-50,60]],H,8);F.line([[46,-40],[50,60]],H,8);
  sp([[-62,48],[0,60],[62,48],[66,78],[0,92],[-66,78]],B,'#ece7da',7);sp([[-92,66],[0,84],[92,66],[106,104],[0,134],[-106,104]],B,p.cs,8);
  // ears, then the head over them
  for(const d of[-1,1]){const x=d*(94-6*d*tn*d)+tn*16,k=1-.35*d*tn;const e=[];for(let i=0;i<14;i++){const a=i/14*2*Math.PI;e.push([x+(22*k)*cos(a),-72+32*sin(a)]);}F.poly(e,H,SK);F.line(e.concat([e[0]]),H,8);}
  const head=sp([[-60,24],[-90,-30],[-100,-96],[-88,-160],[-48,-200],[0,-211],[48,-200],[88,-160],[100,-96],[90,-30],[60,24],[0,40]],H,p.hair==='full'?p.col:SK,0);
  const X=x=>x+tn*34*(1-(x/110)**2);F.within(head,H,()=>{
    if(p.hair!=='full'){sp([[-120,-190],[-70,-190],[-86,-120],[-70,-40],[-110,60],[-150,0]],H,SKS,0);
      const t=p.hair==='crown'?-168:-104;sp([[-130,t+6],[X(-84),t-6],[X(-60),t+18],[X(-30),t+6],[X(0),t+24],[X(32),t+4],[X(62),t+18],[X(88),t-8],[130,t+4],[130,60],[-130,60]],H,p.col,6);}
    sp([[-130,-60],[X(-78),-52],[X(-56),-6],[X(-20),12],[X(30),14],[X(60),0],[130,70],[-130,70]],H,p.hs,0);
    if(p.hair==='full')sp([[-130,-200],[-60,-196],[-84,-120],[-78,-40],[-130,0]],H,p.hs,0);
    for(const [a,b,d]of[[-52,-88,20],[-18,-76,24],[20,-80,22],[54,-92,20]])sp([[X(a),b],[X(a-4),b+d],[X(a-1),b+2*d]],H,null,4,false);
    if(p.hair==='full')for(const [a,b]of[[-40,-160],[4,-172],[46,-156]])sp([[X(a),b],[X(a*1.2),b+24],[X(a*1.3),b+44]],H,null,4,false);});
  F.line(head.concat([head[0]]),H,9);
  // when he turns, a bit of whisker shows past his cheek
  if(p.beard&&Math.abs(tn)>.25){const d=Math.sign(tn),k=Math.abs(tn);sp([[d*82,-34],[d*(96+16*k),-14],[d*(92+18*k),26],[d*66,40],[d*58,16]],H,p.beard,7);}
  return F;};return F;};
