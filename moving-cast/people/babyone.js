// Anna's little one, about a year old: sits up on her arm in a smock, legs hanging, red hair like hers, one arm out.
// Same units and place as people/annab.js. The face is the one from the first drawing (art/smellwrap.json, head), bigger, with live eyes and more hair.
// body(F,W,p), then Anna's arm, then front(F,W,p) and head(F,W,p); W takes the drawing's points to where Anna's body is. p:{head,hx,hy: how the head is turned, gaze:[x,y], lid, arm: 0 out in front .. 1 up behind to the left, wag}
module.exports=K=>{const {cl,mix,sm,rot,sin,cos,INK}=K;
const SK='#fbc39c',SKS='#e2946f',OR='#cf6a33',ORS='#9f4720',ORH='#e9934f',SM='#efd79a',SMS='#cfab62',SMH='#fbecc0',CU='#fdf6e4';
// a smooth closed or open line through points; a point with a third value is a corner
const spl=(Q,closed=true,m=6)=>{const n=Q.length,o=[],P=i=>closed?Q[(i+n)%n]:Q[cl(i,0,n-1)];for(let i=0;i<(closed?n:n-1);i++){const b=P(i),c=P(i+1),a=b[2]?b:P(i-1),d=c[2]?c:P(i+2);for(let j=0;j<m;j++){const u=j/m,u2=u*u,u3=u2*u;o.push([0,1].map(k=>.5*(2*b[k]+(c[k]-a[k])*u+(2*a[k]-5*b[k]+4*c[k]-d[k])*u2+(3*b[k]-a[k]-3*c[k]+d[k])*u3)));}}if(!closed)o.push(Q[n-1].slice(0,2));return o;};
const shape=(F,W,Q,col,lw)=>{const q=spl(Q);F.poly(q,W,col);if(lw)F.line(q.concat([q[0]]),W,lw);return q;};
// a fold: thick in the middle, thin at the ends
const fold=(F,W,Q,w,col=INK)=>{const q=spl(Q,false,5),n=q.length,a=[],b=[];for(let i=0;i<n;i++){const p=q[Math.max(0,i-1)],r=q[Math.min(n-1,i+1)],l=Math.hypot(r[0]-p[0],r[1]-p[1])||1,h=w/2*Math.pow(sin(Math.PI*(i+.35)/(n-.3)),.7),nx=-(r[1]-p[1])/l*h,ny=(r[0]-p[0])/l*h;a.push([q[i][0]+nx,q[i][1]+ny]);b.push([q[i][0]-nx,q[i][1]-ny]);}F.poly(a.concat(b.reverse()),W,col);};
// round limbs: all the ink first, then all the skin, so that they join up without a line between
const limbs=(F,W,L,ink=7.5)=>{for(const [q,w]of L)F.line(q,W,w+2*ink);for(const [q,w,c]of L)F.line(q,W,w,c||SK);};
// one arm: shoulder, angle of the upper arm and of the forearm, angle of the hand
function arm(F,W,S,ua,fa,ha,far){const D=Math.PI/180,E=[S[0]+cos(ua*D)*54,S[1]+sin(ua*D)*54],R=[E[0]+cos(fa*D)*56,E[1]+sin(fa*D)*56],H=(x,y)=>rot([R[0]+x,R[1]+y],R,ha),up=cos(ha*D)<0?-1:1,h=(x,y)=>H(x,y*up);
  const L=[[[E,R],44],[[R,h(17,0)],39]];const FG=[[34,-19,53,-25],[40,-7,62,-9],[39,6,60,7],[33,16,50,21]];for(const [a,b,c,d]of FG)L.push([[h(a-14,b*.6),h(a,b),h(c,d)],11.5]);L.push([[h(8,-12),h(18,-28),h(27,-35)],12]);limbs(F,W,L,6.5);
  F.line([rot([E[0],E[1]+11],E,fa*1),rot([R[0],R[1]+11],R,fa*1)].map((q,i)=>{const o=i?R:E;return[o[0]-sin(fa*D)*11*up,o[1]+cos(fa*D)*11*up];}),W,15,SKS);F.line([h(2,13),h(20,12)],W,9,SKS);
  for(const [a,b,c,d]of[[31,-13,45,-17],[34,-1,49,-1],[32,10,45,13]])F.line([h(a,b),h(c,d)],W,3.6);fold(F,W,[h(1,-17),h(4,-6),h(2,4)],5,'#c4744f');
  // the sleeve, gathered at a little cuff
  const A=(x,y)=>rot([S[0]+x,S[1]+y],S,ua),q=[A(-22,-34),A(10,-37),A(40,-34),A(52,-28),A(58,-10),A(58,12),A(52,29),A(36,36),A(8,38),A(-24,34)];
  shape(F,W,q,far?SMS:SM,8);F.within(spl(q),W,()=>{F.poly(spl([A(-26,8),A(10,16),A(44,14),A(70,8),A(74,44),A(0,50),A(-30,44)]),W,up>0?SMS:SM);});
  const cq=[A(45,-28),A(59,-29),A(66,-10),A(66,12),A(59,30),A(45,29),A(50,10),A(50,-10)];shape(F,W,cq,CU,6);fold(F,W,[A(42,-14),A(30,-12),A(20,-14)],4.5);fold(F,W,[A(42,8),A(28,10),A(16,8)],4.5);return{E,R};}
function leg(F,W,A,B,toe,far){const L=[[[A,[mix(A[0],B[0],.5)+5,mix(A[1],B[1],.5)],B],far?42:46]];limbs(F,W,L,7);F.line([[A[0]-13,A[1]],[mix(A[0],B[0],.5)-9,mix(A[1],B[1],.5)],[B[0]-13,B[1]]],W,14,SKS);
  // a knitted boot
  const b=(x,y)=>rot([B[0]+x,B[1]+y],B,toe),q=[b(-27,-14),b(0,-18),b(26,-13),b(33,6),b(58,14),b(70,28),b(62,42),b(30,47),b(-10,46),b(-29,36),b(-31,12)];shape(F,W,q,far?'#d8cbb0':CU,7.5);F.within(spl(q),W,()=>F.poly(spl([b(-40,30),b(0,33),b(40,36),b(72,26),b(80,60),b(-40,60)]),W,'#cdbb98'));fold(F,W,[b(-28,-1),b(0,4),b(29,-1)],5);}
return{
 body(F,W,p={}){const w=p.wag||0,a=cl(p.arm||0,-.2,1.1),k=p.kick||0;
  leg(F,W,[545,1070],[552+4*k,1146],-6-5*k,1);leg(F,W,[452,1085],[452-3*k,1172],3+7*k);
  // his far hand has hold of her shawl
  arm(F,W,[404,884],18,-34,-20+3*w,1);
  // the smock: chest, lap over her hand, hem
  const Q=[[262,838],[238,858],[226,905],[222,960],[240,1000],[330,1030],[410,1066],[424,1086],[430,1122,1],[448,1130],[480,1128],[520,1132],[560,1118],[598,1106,1],[606,1062],[596,1016],[566,984],[516,968],[470,952],[452,914],[438,872],[418,838],[340,826]];
  shape(F,W,Q,SM,8.5);const q=spl(Q);F.within(q,W,()=>{F.poly(spl([[214,850],[262,880],[276,950],[310,1000],[400,1050],[400,1140],[200,1140]]),W,SMS);F.poly(spl([[404,1098],[470,1104],[540,1098],[612,1076],[620,1150],[396,1150]]),W,SMS);F.poly(spl([[300,830],[420,834],[442,874],[400,882],[340,872],[290,850]]),W,SMS);F.poly(spl([[352,900],[400,896],[430,922],[446,962],[420,972],[380,950]]),W,SMH);F.poly(spl([[520,984],[560,996],[580,1030],[560,1040],[530,1010]]),W,SMH);});F.line(q.concat([q[0]]),W,8.5);
  fold(F,W,[[372,892],[380,930],[372,972]],6);fold(F,W,[[414,890],[424,924],[422,958]],5.5);fold(F,W,[[470,956],[452,972],[426,980]],6.5);fold(F,W,[[588,1010],[562,1022],[540,1044]],6);fold(F,W,[[456,1131],[462,1114],[460,1098]],5.5);fold(F,W,[[500,1129],[508,1108],[506,1090]],5.5);fold(F,W,[[560,1118],[562,1098],[570,1078]],5.5);
  },
 front(F,W,p={}){const w=p.wag||0,a=cl(p.arm||0,-.2,1.1);
  // the arm on our side: out in front, or up and back to the leaf
  const m=sm(a,0,1);arm(F,W,[mix(306,272,m),mix(900,890,m)],mix(38,171,a)+2*w,mix(-24,206,a)+5*w,mix(-30,214,a)+9*w);
  // a small collar
  const c=[[286,842],[330,836],[400,838],[420,848],[410,872],[380,882],[350,874],[322,884],[290,872]];shape(F,W,c,CU,6.5);fold(F,W,[[350,874],[348,860],[352,848]],4.5);},
 head(F,W,p={}){const S=1.27,at=(x,y)=>[316+(p.hx||0)+(x-344)*S,844+(p.hy||0)+(y-832)*S],piv=[318,836],H=(x,y)=>W(...rot(at(x,y),piv,p.head||0)),n=v=>v*S;
  F.part(p.part||'babyhead',H);
  // eyes, wide open. the drawn ones go under skin first
  const el=(x,y,a,b,k=20)=>{const o=[];for(let i=0;i<k;i++)o.push([x+a*cos(i/k*2*Math.PI),y+b*sin(i/k*2*Math.PI)]);return o;};
  F.poly(el(348,748,20.5,21),H,SK);F.poly(el(417,726,16.5,19.5),H,SK);const lid=cl(p.lid||0),g=p.gaze||[.5,0];
  F.eye(el(347,744,20,22.5),H,lid,g,{pc:[347,745],pr:[11.5,14.5],pk:[8,7],lw:n(4.4),rim:n(2.6),flick:[-3,2,1,0],hi:1,white:'#fffdf8'});F.eye(el(417,725,14.5,20),H,lid,g,{pc:[417,726],pr:[9.5,13.5],pk:[5,6],lw:n(4),rim:n(2.4),flick:[-1,1,2,1],hi:1,white:'#fffdf8'});
  // two new teeth
  F.poly([[390,783.6],[397.6,780.6],[398.4,787],[391.6,789]],H,'#fffdf8');F.poly([[399,780],[406.4,777],[406.8,783.6],[399.8,786.6]],H,'#fffdf8');
  // hair
  F.poly([[293,722],[290,690],[308,660],[345,638],[385,636],[418,650],[426,681],[396,682],[352,694],[322,703],[308,722]],H,SK);
  const Q=[[247,784,1],[234,762],[226,734],[223,706],[227,684],[219,670,1],[235,664],[246,644],[268,626],[300,612],[326,605],[334,590],[352,580,1],[350,594],[358,603],[386,608],[410,624],[430,648],[436,664,1],[418,652],[400,642],[384,644],[376,660,1],[362,648],[346,650],[330,674,1],[326,660],[312,668],[302,686],[297,706,1],[290,712],[286,736],[291,764,1],[278,762],[264,768]];
  const q=spl(Q);F.poly(q,H,OR);F.within(q,H,()=>{F.poly(spl([[205,690],[234,700],[240,740],[262,760],[256,800],[200,800]]),H,ORS);F.poly(spl([[284,706],[298,692],[293,740],[296,776],[282,770],[277,740]]),H,ORS);F.poly(spl([[326,668],[344,646],[384,636],[424,644],[430,690],[330,700]]),H,ORS);
    F.poly(spl([[266,652],[292,630],[326,621],[322,630],[296,643],[276,664]]),H,ORH);F.poly(spl([[350,617],[384,619],[406,633],[380,628],[354,626]]),H,ORH);F.poly(spl([[244,692],[256,676],[258,694],[251,722]]),H,ORH);});
  F.line(q.concat([q[0]]),H,n(4.4));
  for(const [L,w]of[[[[326,606],[342,618],[350,646]],3.8],[[[290,630],[302,644],[308,664]],3.8],[[[262,654],[270,682],[272,706]],3.6],[[[242,706],[250,734],[264,752]],3.6]])fold(F,H,L,n(w));}};};
