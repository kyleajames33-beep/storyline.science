// Des in pyjamas, both hands over Blossom's ears, one drawing of two (Episode 4, scene 16, the last picture). parts: build_ears.py. he looks to the RIGHT at us, she looks at us, her body to the RIGHT
// p for him: face {gaze, lid, open, smile, brow, worry}, head -3..3, breath. p.cow for her: {...alive(t)} of blossom.js (breath, tail, curl, head), face {gaze, lid, brow}, chew:[open 0..1, side -1..1] ({...chew(t)}). when her head moves (3 degrees, 6 units at most) his hands and sleeves go with it
// soles y 1000, middle x 800. mu 525 after his head: in this drawing her back stands at 1.6 m, LOWER than his hat, and she is smaller than everywhere else. so keep the picture close: both heads and a piece of her neck (x 90..860, y 0..480), her whole body not in the shot
const {sp,...C}=require('./crewplus'),desface=require('./desface');const {cl,mix,sm,rot}=C;const BR='#48271b',LID='#90390f';
const face=desface({eyes:{N:{k:'N',pc:[299,184],pr:[5.6,7.2],pk:[10,8],lw:5,rim:4,flick:[0,1,0,1],under:0},F:{k:'F',pc:[350,184],pr:[4.8,7],pk:[7,7],lw:4.8,rim:3.8,flick:[0,1,0,1],under:0}},thin:[[[284,208],[299,212],[316,205]]],
 bridge:[[336,147],[339,160],[335,176],[338,192],[347,203],[372,215]],m:{L:[298,285],R:[348,279],h:30,jaw:10,lw:5,w:3.4,line:[[306,292],[318,287],[330,284],[344,284]]},tash:{n:'tash',c:[322,246],w:62},nose:'nose',brows:[['browN',[304,158],-1],['browF',[357,150],1]]});
const lash=[[[486,246],[478,246],[472,240]],[[484,252],[476,253],[470,249]],[[490,239],[483,236],[479,229]]],mi=q=>q.map(([x,y])=>[1122-x,y]);
class Ears extends C.Fig{constructor(){super('ears');this.g={art:'ears',mid:800,sole:1000};this.mu=525;}
 draw(c,p,T,s){const S=this;S.set(c,T,s);S.p=p;const w=p.cow||{},f=p.face||{},fc=w.face||{},bc=w.breath||0,bd_=p.breath||0,ha=w.head||0,hx=w.hx||0,hy=w.hy||0,ch=w.chew||[0,0],jw=(f.jaw??cl(f.open||0));S.jw=jw;
  const st=(x,y)=>[x,y],H=(x,y)=>{const q=rot([x,y],[600,380],ha);return[q[0]+hx,q[1]+hy-bc*2];},by=(x,y,k)=>{const q=H(x,y);return[mix(x,q[0],k),mix(y,q[1],k)];};
  const cow=(x,y)=>{const k=(1-sm(Math.hypot(x-570,(y-290)*1.1),150,330)),b=by(x,y,k),g=Math.exp(-Math.pow((x-980)/190,2)),u=y>450?sm(y,450,700)*(1-.75*sm(y,780,860)):-.5*sm(y,390,180);return[b[0],b[1]+bc*9*g*u];};
  S.part('legsF',cow);S.part('udder',cow);S.part('cow',cow);{const a=w.tail||0,b=w.curl||0,o1=[1370,300],o2=[1410,660];S.part('tail',(x,y)=>{const r=rot([x,y],o1,a*sm(y,270,560)),m=rot(o2,o1,a);return rot(r,m,b*sm(y,570,800));});}
  // him, standing: breath and a small lean
  const D=(x,y)=>{const u=sm(y,600,300);return[x+(p.x||0)*u,y-bd_*4*u];},o=[290,318],hd=(x,y)=>{const q=rot([x,y],o,p.head||0),z=D(...o);return[q[0]+z[0]-o[0],q[1]+z[1]-o[1]];};
  S.part('horns',H);S.part('slF',(x,y)=>{const k=sm(x,372,500),a=D(x,y),b=H(x,y);return[mix(a[0],b[0],k),mix(a[1],b[1],k)];});
  for(const n of['footF','legF','footN','legN'])S.part(n,st);S.part('neck',D);S.part('jacket',D);
  S.part('headD',(x,y)=>{const j=jw*9*sm(y,290,322)*sm(x,246,300);return hd(x,y+j);});
  S.part('earL',H);S.part('earR',H);S.part('headB',H);
  // her face: nose chews from side to side, eyes, brows
  const J=(x,y)=>{const k=sm(y,310,372);return H(x+ch[1]*6*k,y+ch[0]*4*k);};S.part('headB',J);S.line(sp([[522,395],[548,392],[574,392],[598,395]]),J,5.4);
  const l=cl(fc.lid||0),z=fc.gaze||[0,0];for(const [k,x]of[['BL',514],['BR',606]]){const E=S.D.eyes[k];if(l>.03)S.poly(E,H,LID);S.eye(E,H,l,z,{pc:[x,258],pr:[8.4,11.6],pk:[11,10],lw:6,rim:4.8,hi:1,white:'#fdf3e2',iris:BR,flick:[0,1,0,1]});if(l<.97)S.line(E.concat([E[0]]),H,4.8);}for(const q of[...lash,...lash.map(mi)])S.line(sp(q),H,4);
  for(const n of['browBL','browBR'])S.part(n,(x,y)=>H(x,y-(fc.brow||0)*8));
  S.part('handF',H);face(S,{},hd,{worry:-.15,...f});
  S.part('foreN',(x,y)=>{const k=sm((x-300)*.8-(y-430)*.6,0,110),a=D(x,y),b=H(x,y);return[mix(a[0],b[0],k),mix(a[1],b[1],k)];});S.part('handN',H);if(S.onTop)S.onTop(S,p);return S;}
}
const ears=()=>new Ears();
module.exports={ears,Ears};
