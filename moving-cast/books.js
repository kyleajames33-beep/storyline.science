// thick old notebooks and registers, seen from a little above. closed ones can be turned in the hand and dropped; open ones turn their pages
const S=require('./stage'),RM=require('./room');const {cl,mix,sm,sin,cos,R}=S,INK=RM.INK;
// closed book as a box. o:{x,y middle, w,h,d size in px, lie 0 cover toward us..1 flat on the table, roll degrees, cover,side,page, el how far above we look}
function closed(c,o){const e=(o.el??17)*R,f=o.lie*Math.PI/2,r=(o.roll||0)*R,{w,h,d}=o,P=(u,v,n)=>{const X=u*w/2,Y=v*h/2*cos(f)+n*d/2*sin(f),Z=-v*h/2*sin(f)+n*d/2*cos(f),x=X,y=-Y*cos(e)+Z*sin(e);return[o.x+x*cos(r)-y*sin(r),o.y+x*sin(r)+y*cos(r)];};const T=o.tint||(z=>z),q=(L,col,lw=4)=>RM.poly(c,L.map(a=>P(...a)),T(col),INK,lw);
  const under=cos(f)*sin(e)-sin(f)*cos(e);if(under<-.02){q([[-1,-1,-1],[1,-1,-1],[1,-1,1],[-1,-1,1]],o.page||'#e9dcba');RM.line(c,[P(-.98,-1,-.72),P(.98,-1,-.72)],T(o.cover),5);RM.line(c,[P(-.98,-1,.78),P(.98,-1,.78)],T(o.cover),5);for(const n of[-.35,-.05,.25,.5])RM.line(c,[P(-.94,-1,n),P(.94,-1,n)],T('#b9a67c'),1.6);RM.poly(c,[[-1,-1,-1],[1,-1,-1],[1,-1,1],[-1,-1,1]].map(a=>P(...a)),null,INK,4);}
  else if(under>.02&&f<.2)q([[-1,1,-1],[1,1,-1],[1,1,1],[-1,1,1]],o.page||'#e9dcba',3);
  q([[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]],o.cover);RM.poly(c,[[-1,-1,1],[-.8,-1,1],[-.8,1,1],[-1,1,1]].map(a=>P(...a)),T(o.side));RM.line(c,[P(-.8,-1,1),P(-.8,1,1)],INK,2.4);if(o.label)RM.poly(c,[[-.25,.1,1],[.62,.1,1],[.62,.62,1],[-.25,.62,1]].map(a=>P(...a)),T('#e6d6ae'),INK,2.2);for(const [a,b]of[[1,1],[1,-1]])RM.poly(c,[[a,b,1],[a-.24,b,1],[a,b-.26*b*2*.6,1]].map(z=>P(...z)),T(o.side),INK,2);
  RM.poly(c,[[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]].map(a=>P(...a)),null,INK,4);return P;}
// open on the table. x: the fold, y: its near edge on the table. o:{w one page, d depth on screen, tl,tr thickness of the piles, turn: 0..1 a page going over from right to left (or null), rise 0..1 the book still opening}
function open(c,o){const {x,y,w,d}=o,T=o.tint||(z=>z),sl=o.slant??9,tl=o.tl??14,tr=o.tr??14,o1=o.open??1,a=o1<1?(1-o1)*Math.PI*.98:0;
  const half=(s,t)=>{const n=7,U=[],L=[],B=[];const k=s<0?a:0;for(let i=0;i<=n;i++){const u=i/n,bump=sin(u*Math.PI)*5+t*(1-Math.pow(1-Math.min(1,u*5),2)),X=x+s*w*u*cos(k)+(k?-s*0:0),Y=y-(k?w*u*sin(k):0)-bump*cos(k);U.push([X,Y]);B.push([X+sl*.0+sl*(u*.0+1),Y-d]);L.push([X,y-(k?w*u*sin(k):0)]);}
    // cover showing under the pile, then the pile's edge, then the page
    RM.poly(c,[[x,y+4],[x+s*(w+7)*cos(k),y+4-(w+7)*sin(k)],[x+s*(w+7)*cos(k)+sl,y+4-(w+7)*sin(k)-d-3],[x+sl,y-d]],T(o.cover),INK,3.6);
    RM.poly(c,U.concat(L.slice().reverse()),T('#d9c79c'),INK,3);RM.poly(c,U.concat(B.slice().reverse()),T('#efe4c6'),INK,3.4);
    if(t>4)for(const v of[.35,.68])RM.line(c,U.map((p,i)=>[p[0],mix(p[1],L[i][1],v)]),T('#b39f74'),1.4);
    // writing, too small to read
    c.lineCap='round';for(let j=1;j<5;j++){const v=j/5;c.strokeStyle=T('#6d5a48');c.lineWidth=1.7;c.beginPath();for(let i=0;i<=n-2;i++){const p=U[i+1],q=B[i+1],X=mix(p[0],q[0],v),Y=mix(p[1],q[1],v);i?c.lineTo(X,Y+.7*sin(i*3+j)):c.moveTo(X,Y);}c.stroke();}};
  half(1,tr);half(-1,tl);
  if(o.turn!=null&&o.turn>0&&o.turn<1){const th=o.turn*Math.PI,n=8,U=[];for(let i=0;i<=n;i++){const u=i/n,b=th-.55*sin(th)*(1-u)*(o.turn<.5?-1:1)*.9;U.push([x+w*u*cos(b),y-w*u*sin(b)*.92-mix(tr,tl,o.turn)*(1-Math.pow(1-Math.min(1,u*5),2))]);}const B=U.map(p=>[p[0]+sl,p[1]-d]);RM.poly(c,U.concat(B.slice().reverse()),T(o.turn<.5?'#e6d9b6':'#f4ead0'),INK,3.2);}}
module.exports={closed,open};
