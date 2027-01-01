// Craig lying asleep, chin on his paw, a round bandaid on his side, facing RIGHT (Episode 4, scene 15). parts: build_craigbandaid.py
// p: {...doze(t)} = he breathes deep and slow, an ear twitches now and then. p.face:{lid: 1 shut .. 0 open (as drawn: half open), gaze:[x,y]} only the near eye opens; brow 0..1 lifts that brow. p.head degrees -2..2, p.puff 0..1 the muzzle swells a little, p.ear (near), p.earF degrees -14..10
// lies on y 800 (body), paws to y 828; x 115..1555, middle x 800. 1 m long
const C=require('../core'),{sp}=require('../twin');const {cl,mix,sm,rot,sin}=C;
const SH=[[1079,521],[1096,531],[1126,537],[1158,532],[1188,516]],UP=[[1079,518],[1100,512],[1130,508],[1160,506],[1190,508]],LO=[[1082,519],[1098,536],[1134,548],[1166,539],[1186,512]];
const at=(P,u)=>{const q=sp(P,8),i=cl(u)*(q.length-1),a=Math.floor(i),b=Math.min(a+1,q.length-1),k=i-a;return[mix(q[a][0],q[b][0],k),mix(q[a][1],q[b][1],k)];};
class CraigBandaid extends C.Fig{constructor(){super('craigbandaid');this.g={art:'craigbandaid',mid:800,sole:812};this.mu=1470;}
 draw(c,p,T,s){const S=this;S.set(c,T,s);S.p=p;const br=p.breath||0,f=p.face||{},hb=p.headBreath??br,pf=p.puff||0,ha=p.head||0;
  const W=S.body=(x,y)=>{let X=x,Y=y;
   for(const [o,a,x0,x1]of[[[985,380],p.ear||0,905,1068],[[1345,385],-(p.earF||0),1284,1392]])if(a&&x>x0&&x<x1&&y<392&&y>255){const w=sm(y,384,300)*sm(x,x0,x0+18)*(1-sm(x,x1-18,x1));const q=rot([X,Y],o,a*w);X=q[0];Y=q[1];}
   if(f.brow&&x>965&&x<1232&&y<508&&y>380)Y-=f.brow*9*Math.sin(Math.PI*cl((x-965)/262))*(1-sm(y,470,508))*sm(y,380,394);
   if(pf){const d=Math.hypot((x-1275)/170,(y-720)/110),w=1-sm(d,.35,1);X+=(x-1275)*.05*pf*w;Y+=(y-700)*.035*pf*w;}
   const h=sm(x,900,1120)*(1-sm(x,1440,1480)*sm(y,640,700));if(ha&&h){const q=rot([X,Y],[1180,790],ha);X=mix(X,q[0],h);Y=mix(Y,q[1],h);}
   const g=Math.exp(-Math.pow((x-560)/330,2)),u=sm(y,790,230);return[X-br*3*Math.exp(-Math.pow((x-260)/120,2))*sm(y,780,500),Y-br*13*g*u-hb*3.4*h*sm(y,800,700)];};
  for(const q of[[[1404,644],[1446,640],[1512,652]],[[1404,664],[1464,677],[1520,704]]])S.line(sp(q),W,3.4);S.part('all',W);S.part('band',W);
  const l=cl(f.lid??1),gz=f.gaze||[.2,0],N=18,top=[],bot=[];for(let i=0;i<=N;i++){const u=i/N,a=at(UP,u),b=at(SH,u),z=at(LO,u);top.push([mix(a[0],b[0],l),mix(a[1],b[1],l)]);bot.push([mix(z[0],b[0],l),mix(z[1],b[1],l)]);}
  if(l<.9){const Q=top.concat(bot.slice().reverse());S.poly(Q,W,'#fbf3ea');S.within(Q,W,()=>{const o=[],px=1136+gz[0]*26,py=514+gz[1]*12;for(let i=0;i<26;i++){const a=i/26*2*Math.PI;o.push([px+19*C.cos(a),py+18*sin(a)]);}S.poly(o,W,'#17110f');S.poly(o.map(([x,y])=>[px-6+(x-px)*.26,py-3+(y-py)*.26]),W,'#ffffff');});S.line(bot,W,5.6);}
  S.line(l<.9?[[1072,521],...top,[1194,511]]:top,W,l<.9?mix(9.5,7,l):7);if(S.onTop)S.onTop(S,p,W);return S;}
}
const pulse=(t,T,o,d)=>{const x=((t+o)%T+T)%T;return x<d?Math.sin(Math.PI*x/d):0;};
const doze=t=>{const a=t*1.35,b=.5-.5*C.cos(a);return{breath:b,headBreath:.5-.5*C.cos(a-.7),puff:.5+.5*sin(a+.9),ear:-11*pulse(t,6.3,1.1,.28)-7*pulse(t,6.3,.75,.24),earF:-9*pulse(t,9.1,4,.3)};};
const craigBandaid=()=>new CraigBandaid();
module.exports={craigBandaid,CraigBandaid,doze};
