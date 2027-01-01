// Des bending down, facing RIGHT, a bucket of water in his near hand, the far hand on his knee (Episode 4, scene 7: he puts it down without a word). parts: build_despail.py. head: the standing Des's
// pose: pail. {...down(u)}: u 0 = the bucket hangs 70 above the ground, u 1 = it stands. p.lift: how far it hangs above the ground (0..90). p.go 0..1: once it stands, the hand leaves the handle and he comes up a little (then cut, or cut to standing Des)
// looks: hat, down (at the bucket), bare. soles y 1355 (near), 1322 (far), bucket bottom y 1350, its middle x 790, middle x 390
const {Crew,legs2,sm,mix,rot,ang}=require('./crewplus'),{HEADP,heads,G}=require('./desstand');
const M=[[.9246,-.2575,284.05],[.2575,.9246,-115.95]],m=([x,y])=>[M[0][0]*x+M[0][1]*y+M[0][2],M[1][0]*x+M[1][1]*y+M[1][2]];
const UN=[[[404,440],[412,404],[424,360],[500,440],[498,466],[482,468],[478,530],[472,552],[448,512]].map(m),'#cd7955'],H=[250,620];
const LEG={N:{S:[232,650],E:[276,905],W:[226,1100]},F:{S:[368,690],E:[472,892],W:[450,1080]}};
const N={k:'N',part:'armN',S:[480,450],E:[632,668],W:[772,838],plant:true},F={k:'F',part:'armF',S:[556,560],E:[522,640],W:[482,780],plant:true};
const down=u=>{const e=sm(u,0,.92),s=Math.sin(Math.PI*sm(u,.8,1));return{lift:70*(1-e),y:-16*(1-e)+3*s,chest:-7*(1-e)+.8*s,head:-3*(1-e)};};
class DesPail extends Crew{constructor(){super({art:'despail',mid:390,sole:1355,hip:H,top:420,breath:6,mu:803,body:'torso',jaw:G.jaw,puff:G.puff,turn:G.turn,borrow:[{from:'desstand',M,head:HEADP}],
 bodyFn(S,p){const X=p.x||0,Y=p.y||0,br=p.breath||0,ch=p.chest||0,g=p.go||0;return(x,y)=>{const t=((x-H[0])*.83-(y-H[1])*.55)/360,w=sm(t,.05,.95),q=rot([x,y],H,(ch-9*g)*w);return[q[0]+X,q[1]+Y-br*7*w];};},
 legs(S,p){const q=S.q=legs2(S,p,LEG,{bendAll:1}),L=S.leg;S.part('legF',q.F);S.part('bootF',q.F);S.part('legN',q.N);S.part('bootN',q.N);const X=p.x||0,Y=p.y||0;
  S.part('shorts',(x,y)=>{const w=sm(y,640,770),b=S.body(x,y),c=[x+X,y+Y],a=sm(y,600,660),k=[b[0]+(c[0]-b[0])*a,b[1]+(c[1]-b[1])*a];if(!w)return k;const u=sm(x+(y-700)*-.1,290,350),n=rot([x,y],LEG.N.S,q.th.N),f=rot([x,y],LEG.F.S,q.th.F);return[mix(k[0],mix(n[0],f[0],u)+X,w),mix(k[1],mix(n[1],f[1],u)+Y,w)];});},
 heads:heads(m([440,440]),{neckPart:'neck',neckTo:110,under:UN}),
 poses:{pail:{back:[F],front:[{fn:(S,p)=>S.part('pail',(x,y)=>[x,y-(p.lift||0)])},N,{...N,part:'slN',with:true,w:0}]}}});}
 now(k,p,bd,e){const a=p.arm||{},m=a[k]||{};if(k==='N'){const g=p.go||0;return super.now(k,{...p,x:0,y:0,arm:{N:{...m,x:(m.x||0)-26*g,y:(m.y||0)-(p.lift||0)-95*g,h:(m.h||0)}}},bd,e);}
  // the far hand lies on his knee and goes with it
  const w=this.q?this.q.F(...F.W):F.W;return super.now(k,{...p,x:0,y:0,arm:{F:{...m,x:(m.x||0)+w[0]-F.W[0],y:(m.y||0)+w[1]-F.W[1]}}},bd,e);}
 pailAt(c,T,s,x=0,y=0){this.set(c,T,s);this.part('pail',(a,b)=>[a+x,b+y]);}}
const desPail=()=>new DesPail();
module.exports={desPail,DesPail,down};
