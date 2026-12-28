// The carter pulling his handcart. Traced from masters/ep2/people/carter.png; wheels turn with the distance. draw(c,t,{x:where his middle is on the ground,y:ground,s,walk:{x,y,legs},roll:px})
module.exports=K=>{const {rot,mix,sm,cl,sin,cos,R}=K,INK='#1a1512',HUB=[565,787];
const J={hip:[1350,620],top:330,neck:[1462,330],neckY:[360,320],hipN:[1338,620],hipF:[1420,620],knee:[1462,770],ank:[1482,905],toe:[1596,915],heel:[1456,955],SN:[1300,400],SF:[1476,400],
  legs:{N:{hip:[1338,620],knee:[1290,780],ank:[1232,890]},F:{hip:[1420,620],knee:[1462,770],ank:[1482,900]}}};
const B=new K.Biped({art:'carter',J,arms:{armN:{E:[1290,500],W:[1305,600],parts:[]},armF:{E:[1484,520],W:[1500,620],ew:30,sew:[-20,60],parts:[['armF']]}}});
B.toeN=[1302,950];B.heelN=[1176,905];
const el=(c,T,x,y,a,b,col,lw)=>{c.beginPath();for(let i=0;i<=96;i++){const q=T(x+a*cos(i/48*Math.PI),y+b*sin(i/48*Math.PI));i?c.lineTo(...q):c.moveTo(...q);}c.closePath();if(col){c.fillStyle=col;c.fill();}if(lw){c.strokeStyle=INK;c.lineWidth=lw;c.stroke();}};
function wheel(c,T,k,x,y,a,b,roll,far,tn){const co=far?['#5f4a3b','#4d3b2f','#3c3a38','#6d5544']:['#93745a','#765a44','#4b4844','#a78769'],w=a*.150,L=7*k,ri=[a-w,b-w*1.02];
  // tread, face, then the hole
  c.beginPath();const P=(cx,cy,A,D,rev)=>{for(let i=0;i<=96;i++){const q=T(cx+A*cos((rev?-1:1)*i/48*Math.PI),cy+D*sin((rev?-1:1)*i/48*Math.PI));i?c.lineTo(...q):c.moveTo(...q);}c.closePath();};
  P(x+a*.105,y+1,a,b*.985);P(x+7,y+2,ri[0],ri[1],true);c.fillStyle=tn(co[2]);c.fill('evenodd');c.strokeStyle=INK;c.lineWidth=L;c.beginPath();P(x+a*.105,y+1,a,b*.985);c.stroke();
  // spokes turn
  for(let i=0;i<12;i++){const g=roll+i*Math.PI/6,u=[cos(g),sin(g)],n=[-u[1],u[0]],r0=a*.17,r1=a*.90,h0=a*.042,h1=a*.036,Q=[[r0,h0],[r1,h1],[r1,-h1],[r0,-h0]].map(([r,h])=>T(x+4+(u[0]*r+n[0]*h)*(a/b)**0,y+(u[1]*r*b/a+n[1]*h)));c.beginPath();Q.forEach((q,j)=>j?c.lineTo(...q):c.moveTo(...q));c.closePath();c.fillStyle=tn(co[0]);c.fill();const sh=[[r0,h0],[r1,h1],[r1,h1*.1],[r0,h0*.1]].map(([r,h])=>T(x+4+u[0]*r+n[0]*h,y+u[1]*r*b/a+n[1]*h));c.beginPath();sh.forEach((q,j)=>j?c.lineTo(...q):c.moveTo(...q));c.closePath();c.fillStyle=tn(co[1]);c.fill();c.beginPath();Q.forEach((q,j)=>j?c.lineTo(...q):c.moveTo(...q));c.closePath();c.strokeStyle=INK;c.lineWidth=L*.7;c.stroke();}
  c.beginPath();P(x,y,a,b);P(x+5,y,ri[0],ri[1],true);c.fillStyle=tn(co[0]);c.fill('evenodd');c.strokeStyle=INK;c.lineWidth=L;c.beginPath();P(x,y,a,b);c.stroke();c.lineWidth=L*.85;c.beginPath();P(x+5,y,ri[0],ri[1]);c.stroke();
  // joints and grain in the rim go round too
  for(let i=0;i<6;i++){const g=roll+.26+i*Math.PI/3,q0=T(x+cos(g)*(a-3),y+sin(g)*(b-3)),q1=T(x+5+cos(g)*(ri[0]+2),y+sin(g)*(ri[1]+2));c.lineWidth=L*.5;c.beginPath();c.moveTo(...q0);c.lineTo(...q1);c.stroke();c.lineWidth=L*.36;c.beginPath();for(let j=0;j<=8;j++){const h=g+.18+j*.055,q=T(x+3+cos(h)*(a-w*.55+3*sin(j+i)),y+sin(h)*(b-w*.55+3*sin(j+i)));j?c.lineTo(...q):c.moveTo(...q);}c.stroke();}
  el(c,T,x+3,y,a*.215,b*.215,tn(co[0]),L*.9);el(c,T,x-3,y,a*.14,b*.145,tn(co[3]),L*.7);el(c,T,x-5,y,a*.068,b*.07,tn(far?'#474443':'#6d6761'),L*.7);}
B.wheel=wheel;
// p from the walk; at {x,y,s}; roll in radians
B.go=function(c,p,at,roll,o={}){const s=at.s,G=958,T=(x,y)=>[at.x+(x-1350)*s,at.y+(y-G)*s],tn=this.tint||(x=>x);const by=(p.y||0),x0=p.x||0;const TW=(x,y)=>T(x+x0,y);
  // the cart rocks about its axle as his hands go up and down, and shakes a little on the stones
  const sk=o.shake||0,tilt=Math.atan2(by*.8,770)/R+sk*.12,ct=(x,y)=>{const q=rot([x,y],HUB,tilt);return[q[0]+x0,q[1]+sk*1.2];};
  wheel(c,TW,s,676,764,160,157,roll*1.18+.2,true,tn);this.set(c,q=>T(q[0],q[1]),s);this.part('cart',ct);wheel(c,TW,s,567,784,178,190,roll,false,tn);
  this.set(c,q=>T(q[0],q[1]),s);this.pose(p);const S=this,cw=(x,y)=>{const b=S.body(x,y),u=sm(y,640,810);return[b[0]+u*(p.coat||0)*16,b[1]-u*Math.abs(p.coat||0)*4];};
  S.arms('F');S.part('back',cw);S.part('bootN',S.leg.N.boot2);S.part('legN',S.leg.N.fn);S.part('bootF',S.leg.F.boot2);S.part('legF',S.leg.F.fn);S.part('front',cw);S.part('coat',cw);S.part('head',S.head);if((p.lid||0)<.5)S.poly([[1546,281],[1550,284],[1550,290],[1546,292],[1543,289],[1543,284]],S.head,INK);else S.poly([[1532,280],[1556,280],[1556,293],[1532,293]],S.head,'#d08f6d');S.part('hat',S.head);
  S.within([[1030,560],[1500,560],[1500,760],[1030,760]],ct,()=>S.part('shaft',ct));S.part('hand',ct);return S;};
return B;};
