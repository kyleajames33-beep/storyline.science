// the armchair by Snow's fire, the blanket, and how Des sits in it. const Q=require('./roomsit')(R); Q.back(c,x,y) -> Des -> Q.blanket(c,des,T,s,u) -> Q.front(c,x,y)
const S=require('./stage'),RM=require('./room');const {cl,mix,sm,sin,cos,rot}=S,INK=RM.INK;
module.exports=R=>{const T=R.PT,RED=T('#93403a'),RD=T('#722f2d'),RL=T('#b05a4e'),WD=T('#754a2f'),WD2=T('#553420'),WL=T('#93643f');
 const q=(x,y)=>P=>P.map(([a,b])=>[x+a,y+b]);
 // x: the middle of the seat, y: the floor. what is behind him: back rest, far arm, far legs, seat
 const back=(c,x,y)=>{const p=q(x,y);c.fillStyle='rgba(24,14,12,.36)';c.beginPath();c.ellipse(x+34,y+4,176,20,0,0,7);c.fill();
   for(const [a,b,h]of[[-66,-16,150],[104,-16,150]])RM.poly(c,p([[a-9,b-h],[a+9,b-h],[a+6,b],[a-6,b]]),WD2,INK,4);
   // the back, leaning a little
   RM.curve(c,p([[-116,-176],[-128,-300],[-140,-420],[-134,-452],[-84,-474],[-20,-468],[24,-446],[30,-410],[30,-300],[34,-176],[-40,-168]]));c.fillStyle=WD;c.fill();c.strokeStyle=INK;c.lineWidth=5;c.stroke();
   RM.curve(c,p([[-98,-186],[-108,-300],[-118,-410],[-112,-432],[-76,-450],[-24,-446],[6,-428],[12,-400],[12,-300],[14,-186],[-40,-180]]));c.fillStyle=RED;c.fill();c.strokeStyle=INK;c.lineWidth=3.6;c.stroke();
   RM.curve(c,p([[-108,-392],[-104,-420],[-74,-436],[-46,-434],[-74,-420],[-92,-400],[-98,-360]]));c.fillStyle=RL;c.fill();RM.curve(c,p([[-6,-430],[6,-404],[6,-300],[8,-200],[-6,-196],[-8,-300],[-8,-396]]));c.fillStyle=RD;c.fill();
   for(const [a,b]of[[-66,-380],[-30,-376],[-62,-316],[-28,-312]]){c.fillStyle=RD;c.beginPath();c.arc(x+a,y+b,5,0,7);c.fill();c.strokeStyle=INK;c.lineWidth=2;c.stroke();}
   // far arm
   RM.poly(c,p([[14,-262],[118,-258],[124,-244],[14,-246]]),WD2,INK,4);RM.poly(c,p([[104,-246],[118,-246],[116,-176],[102,-176]]),WD2,INK,4);
   // seat
   RM.curve(c,p([[-108,-196],[0,-204],[110,-200],[134,-188],[132,-166],[60,-158],[-60,-156],[-114,-162],[-118,-180]]));c.fillStyle=RED;c.fill();c.strokeStyle=INK;c.lineWidth=5;c.stroke();RM.line(c,p([[-104,-176],[0,-172],[126,-180]]),RD,4,true);};
 // what is in front of him: the frame under the seat, near legs, near arm
 const front=(c,x,y)=>{const p=q(x,y);for(const [a,h]of[[-100,150],[70,150]]){RM.poly(c,p([[a-11,-h],[a+11,-h],[a+8,-100],[a+12,-88],[a+7,-76],[a+8,-14],[a+11,0],[a-11,0],[a-8,-14],[a-7,-76],[a-12,-88],[a-8,-100]]),WD,INK,4.5);RM.line(c,p([[a-3,-70],[a-3,-20]]),WL,3);}
   RM.poly(c,p([[-114,-164],[86,-160],[132,-168],[130,-146],[84,-136],[-112,-140]]),WD,INK,4.5);RM.line(c,p([[-104,-155],[78,-151]]),WL,3);};
 const arm=(c,x,y)=>{const p=q(x,y);RM.poly(c,p([[52,-250],[68,-250],[72,-160],[54,-160]]),WD,INK,4.5);RM.line(c,p([[58,-240],[60,-176]]),WL,3);RM.curve(c,p([[-122,-270],[-40,-266],[40,-262],[78,-262],[88,-250],[78,-238],[40,-240],[-60,-244],[-120,-246],[-128,-258]]));c.fillStyle=WD;c.fill();c.strokeStyle=INK;c.lineWidth=4.5;c.stroke();RM.line(c,p([[-108,-261],[-30,-257],[60,-255]]),WL,3,true);};
 // ---- the blanket. B: Des's rig after pose, sp: drawing -> world. u: 0 on his lap, 1 in a heap on the seat. at = chair
 const COL=T('#7d8a5c'),CD=T('#5f6b45'),CS=T('#c9b98a');
 function lap(B,t){const h=B.leg.N.h,a=B.leg.N.kn,b=B.leg.F.kn,w=(i)=>3*sin(t*1.1+i);return[[h[0]-118,h[1]-128],[h[0]-20,h[1]-150],[h[0]+110,h[1]-128],[mix(h[0],b[0],.62)+10,b[1]-88],[b[0]-10,b[1]-82],[b[0]+58,b[1]-50],[b[0]+80,b[1]+24],[b[0]+70+w(1),b[1]+120],[b[0]+80+w(2),b[1]+205],[b[0]+36+w(3),b[1]+226],[b[0]-14+w(4),b[1]+204],[a[0]+20+w(5),a[1]+232],[a[0]-50+w(6),a[1]+214],[a[0]-110+w(7),a[1]+236],[h[0]+20+w(8),h[1]+214],[h[0]-60+w(9),h[1]+190],[h[0]-122,h[1]+120],[h[0]-140,h[1]-10]];}
 const HEAP=[[-104,-262],[-80,-276],[-40,-268],[-6,-250],[24,-232],[62,-222],[104,-206],[124,-176],[128,-128],[104,-112],[70,-126],[40,-104],[6,-122],[-26,-98],[-62,-120],[-92,-104],[-114,-150],[-118,-220]];
 function blanket(c,B,sp,t,u,x,y,s,o={}){const hs=o.hs||1,P=(u<1?(o.lap?o.lap(t):lap(B,t)).map(p=>sp(p)):HEAP.map(([a,b])=>[x+a,y+b*hs])).map((p,i)=>{const h=[x+HEAP[i][0],y+HEAP[i][1]*hs],k=sm(u,0,1);return[mix(p[0],h[0],k),mix(p[1],h[1],k)+ -18*sin(Math.PI*k)];});
   RM.curve(c,P);c.fillStyle=COL;c.fill();c.save();c.clip();
   const L=(i,j,v)=>[mix(P[i][0],P[j][0],v),mix(P[i][1],P[j][1],v)],band=(v,w,col)=>{RM.line(c,[L(17,6,.5*0+v*.0),L(16,7,0)],col,0);};void band;
   // stripes run along the cloth, over the knee and down
   for(const [v,w,col]of[[.16,9,CS],[.24,4,CD],[.78,9,CS],[.86,4,CD]]){const A=[L(17,0,1-v),L(14,2,1-v),L(12,3,1-v),L(10,5,1-v),L(9,6,1-v),L(8,7,1-v)];RM.line(c,A,col,w,true);}
   for(const [i,j]of[[1,15],[3,12],[5,10]])for(const [d,w,col]of[[0,7,CS],[13,3.4,CD]])RM.line(c,[[P[i][0]+d,P[i][1]],[mix(P[i][0],P[j][0],.5)+d+6,mix(P[i][1],P[j][1],.5)],[P[j][0]+d,P[j][1]]],col,w,true);
   // the shaded side that hangs
   c.fillStyle='rgba(30,34,20,.22)';RM.curve(c,[P[17],[mix(P[17][0],P[6][0],.45),mix(P[17][1],P[6][1],.4)+46],[P[6][0]-6,P[6][1]+10],P[7],P[8],P[9],P[10],P[11],P[12],P[13],P[14],P[15],P[16]]);c.fill();c.restore();
   RM.curve(c,P);c.strokeStyle=INK;c.lineWidth=4.6;c.stroke();
   for(const [i,k]of[[10,.34],[12,.30],[14,.32]])RM.line(c,[P[i],[mix(P[i][0],P[3][0],k*.5)+5,mix(P[i][1],P[3][1],k*.6)],[mix(P[i][0],P[3][0],k),mix(P[i][1],P[3][1],k)]],INK,3,true);}
 // Des sitting. k 1 = in the chair, 0 = on his feet. feet stay where they are
 const SIT={y:436,x:-190};
 function sit(B,p,k){const L=S.stand(B,{f:14,n:-10});p.legs={F:{...L.F},N:{...L.N}};p.x=(p.x||0)+SIT.x*k;p.y=(p.y||0)+SIT.y*k;p.hip=(p.hip||0)-4*k+30*sin(Math.PI*k)*.55;p.chest=(p.chest||0)-1*k+44*sin(Math.PI*k)*.6;return p;}
 return{back,front,arm,blanket,sit,SIT};};
