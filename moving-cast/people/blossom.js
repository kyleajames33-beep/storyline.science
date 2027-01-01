// Blossom, an enormous cow (Episode 4). parts: build_blossom.py. ONE size everywhere: mu 425 makes her back (at its lowest) higher than Des's hat when both stand on the same line
// blossom()  from the side, facing RIGHT. looks: side | look (head to us; side <-> look with lookTo/lu, with a blink in the middle, 0.5 s) | lick (head down at a face on the grass; only by a cut, the neck is another one). soles y 1000 (far legs 985), middle x 600, udder's teats x 345..455 y 770, tongue's reach (1230..1415, 905..990)
// blossomHedge()  head and neck over a hedge, facing LEFT. the hedge has to hide everything below y 1250 (the neck ends in a straight cut at 1370). middle x 560, sole = y 1370 (not her feet). to stand right behind a hedge: her eyes are 1.9 m above the ground
// blossomLettuce()  in the veggie patch, head to us, body to the RIGHT, a lettuce in her mouth. soles y 1000, middle x 720. p.lettuce:false leaves it out (then the mouth is not drawn: only in the dark)
// p: {...alive(t, n)} breath, tail, ears by themselves. breath 0..1, tail degrees -14..14, curl (the tuft) -25..25, ears:{N,F} degrees -18..12 (+ = up), head -6..6, hx, hy, x (sway, 12 at most), face:{gaze,lid,brow}, chew 0..1 turning round and round: {...chew(t)}; lick: {...lick(t)}; milk 0..1: {N,F} how hard each teat is pulled
const {sp,...C}=require('./crewplus');const {cl,mix,sm,rot,sin,cos}=C;const INK='#1a1512',BR='#48271b',LID='#90390f';
const mi=(q,c)=>q.map(p=>[2*c-p[0],p[1]]);
const lashS=[[[1283,213],[1273,213],[1266,207]],[[1280,221],[1271,222],[1264,218]],[[1321,200],[1326,196],[1327,187]]],lashL=[[[1170,216],[1158,217],[1149,212]],[[1167,223],[1156,225],[1148,221]],[[1175,208],[1166,205],[1161,198]]],lashT=[[[370,224],[360,224],[352,218]],[[366,231],[356,233],[348,229]],[[376,216],[367,213],[362,206]]];
// one head: eyes, brows, ears, mouth
const HEAD={
 side:{part:'headS',part2:'headC',pv:[1205,265],ears:[['earS',[1212,196],'N']],eyes:[{k:'S',pc:[1310,230],pr:[7.6,12.6],pk:[14,9],lw:7.4,rim:5,hi:1,lash:lashS}],brows:[['browS',[1290,166]]],lines:[[[1282,203],[1290,191],[1304,185],[1317,189]]],
  jaw:(x,y,k)=>{const m=y-(x<1385?330-(1385-x)*.0:mix(330,357,sm(x,1385,1425))),w=sm(m,x<1385?-10:0,x<1385?60:7)*sm(x,1200,1385);return w*k;},sq:1232},
 look:{part:'headL',pv:[1240,300],ears:[['earLL',[1150,196],'N'],['earLR',[1347,196],'F']],eyes:[{k:'LL',pc:[1196,238],pr:[8.8,12.6],pk:[12,11],lw:7,rim:5.4,hi:1,lash:lashL},{k:'LR',pc:[1299,238],pr:[8.8,12.6],pk:[12,11],lw:7,rim:5.4,hi:1,lash:lashL.map(q=>mi(q,1248.5))}],brows:[['browLL',[1190,168]],['browLR',[1307,168]]],
  mouth:[[1208,383],[1236,380],[1262,380],[1289,383]],jaw:(x,y,k)=>sm(y,335,395)*k,side:1,sq:1262},
 lick:{part:'headK',pv:[1120,640],ears:[['earKF',[1340,710],'F',1],['earKN',[1192,616],'N']],eyes:[{k:'KN',pc:[1226,742],pr:[11,13],pk:[10,8],lw:7.4,rim:5,hi:1,lid0:.44,lash:[[[1196,702],[1188,700],[1180,692]],[[1194,710],[1186,709],[1178,703]],[[1257,722],[1266,723],[1271,716]]]},{k:'KF',pc:[1302,770],pr:[9,11],pk:[7,8],lw:6.4,rim:4.6,hi:1,lid0:.42,lash:[[[1326,748],[1336,752],[1344,752]]]}],brows:[['browKN',[1246,640]],['browKF',[1320,680]]],tongue:1}};
class Cow extends C.Fig{constructor(g){super(g.art);this.g=g;this.mu=g.mu;this.held={};}
 eyes(H,W,f){const S=this,lid=cl(f.lid||0),z=f.gaze||[0,0];for(const e of H.eyes){const E=S.D.eyes[e.k],l=(e.lid0||0)+(1-(e.lid0||0))*lid;if(l>.03)S.poly(E,W,LID);S.eye(E,W,l,z,{white:'#fdf3e2',iris:BR,flick:[0,1,0,1],...e});if(l>.03&&l<.97)S.line(E.concat([E[0]]),W,e.rim);for(const q of e.lash||[])S.line(sp(q),W,(e.lw||7)*.72);}
  for(const q of H.lines||[])S.line(sp(q),W,3.6,'#6a260c');for(const [n]of H.brows)S.part(n,(x,y)=>W(x,y-(f.brow||0)*9));}
 headDraw(L,W0,p,k){const S=this,H=HEAD_(S,L),f=p.face||{},ch=p.chew||[0,0],op=ch[0],sd=ch[1];
  // squeeze: a turning head gets narrower
  const W=k?(x,y)=>W0(H.sq+(x-H.sq)*(1-.26*k),y):W0,a=p.ears||{};
  for(const [n,o,w,back]of H.ears)if(back)S.part(n,(x,y)=>{const q=rot([x,y],o,(w==='N'?1:-1)*(a[w]||0));return W(...q);});
  let J=W;if(H.jaw&&(op||sd)){const d=H.part2&&op>.5;J=(x,y)=>{const w=H.jaw(x,y,1);return W(x+w*sd*(H.side?7:4),y+w*(H.side?4.5*op:d?-11*(1-op):11*op));};S.part(d?H.part2:H.part,J);}else S.part(H.part,W);
  if(H.mouth)S.line(sp(H.mouth.map(([x,y])=>[x,y+(f.smile||0)*Math.abs(x-H.sq+13)*.16])),J,6.4);if(H.smile)S.line(sp(H.smile),J,H.smw||12);
  S.eyes(H,W,f);if(H.tongue&&p.tongue!==false){const b=p.tongue||0;S.part('tongue',(x,y)=>{const u=sm(y+(x-1210)*.3,890,1010),q=rot([x,y],[1222,905],b*.35*u),r=rot(q,rot([1290,985],[1222,905],b*.35),b*sm(x,1270,1400));return W(...r);});}
  for(const [n,o,w,back]of H.ears)if(!back)S.part(n,(x,y)=>{const q=rot([x,y],o,(w==='N'?1:-1)*(a[w]||0));return W(...q);});if(S.g.after)S.g.after(S,W,p,J);}
 draw(c,p,T,s){const S=this,g=S.g;S.set(c,T,s);S.p=p;const br=p.breath||0,X=p.x||0,[cx,cy]=g.belly||[600,430];
  const bd=S.body=(x,y)=>{const w=Math.exp(-Math.pow((x-cx)/190,2)),d=y>cy?sm(y,cy,cy+260)*(1-.75*sm(y,cy+330,cy+420)):-.5*sm(y,cy-60,cy-300);return[x+X*sm(y,970,560),y+br*9*w*d];};
  const L0=p.look||g.look,v=cl(p.lookTo?p.lu||0:0),e=v*v*(3-2*v),sec=!!p.lookTo&&p.lookTo!==L0&&e>=.5,L=sec?p.lookTo:L0,H=HEAD_(S,L),k=p.lookTo&&p.lookTo!==L0?1-Math.abs(2*e-1):0,o=bd(...H.pv),ha=p.head||0,mv=p.lookTo&&p.lookTo!==L0?(g.meet||{})[L]||[0,0]:[0,0];
  const W=S.head=(x,y)=>{const q=rot([x,y],H.pv,ha);return[q[0]+o[0]-H.pv[0]+(p.hx||0)+mv[0]*k,q[1]+o[1]-H.pv[1]+(p.hy||0)+mv[1]*k-br*2];};
  // the neck goes with the head, less and less towards the shoulder
  const nk=g.neck[L]||g.neck.side,B=(x,y)=>{const b=bd(x,y),w=nk(x,y);if(!w)return b;const q=W(x,y);return[mix(b[0],q[0],w),mix(b[1],q[1],w)];};S.neckW=B;
  if(g.legs)S.part('legsF',bd);if(g.udder){const m=p.milk||{};S.part('udder',(x,y)=>{let d=0;for(const [k_,tx]of g.udder){d+=(m[k_]||0)*Math.exp(-Math.pow((x-tx)/26,2))*sm(y,700,775)*16;}const q=bd(x,y);return[q[0],q[1]+d];});}
  const bp=g.bodies[L]||g.bodies.side;S.part(bp,B);
  if(g.tail){const a=p.tail||0,b=p.curl||0,[o1,o2]=g.tail;S.part('tail',(x,y)=>{const q=bd(x,y),r=rot(q,o1,a*sm(y,o1[1]-30,o1[1]+260)),m=rot(o2,o1,a);return rot(r,m,b*sm(y,o2[1]-90,o2[1]+150));});}
  const q=k?{...p,face:{...p.face,lid:Math.max((p.face||{}).lid||0,sm(k,.45,.9))}}:p;if(g.before)g.before(S,W,p);S.headDraw(L,W,q,k);if(S.onTop)S.onTop(S,p);return S;}
}
const HEAD_=(S,L)=>(S.g.heads||HEAD)[L];
// moves by themselves. n: another number = another rhythm
const pulse=(t,T,o,d)=>{const x=((t+o)%T+T)%T;return x<d?Math.sin(Math.PI*x/d):0;};
const alive=(t,n=0)=>{const f=pulse(t,4.7,n*1.3,.9);return{breath:.5+.5*sin(t*1.5+n),tail:3.4*sin(t*1.1+n)+13*f*sin((t+n)*7.5),curl:5*sin(t*1.1+n-.9)+20*f*sin((t+n)*7.5-1),ears:{N:-3*sin(t*.8+n)-15*pulse(t,3.9,n+.7,.32)-11*pulse(t,3.9,n+.28,.28),F:-3*sin(t*.7+n)-15*pulse(t,5.3,n+2,.34)},head:.7*sin(t*.63+n),face:{lid:pulse(t,3.3,n*.7+.5,.24)}};};
// she chews: round and round, never just up and down
const chew=(t,v=1.35)=>{const a=t*v*2*Math.PI;return{chew:[.5-.5*cos(a),sin(a)],hy:1.4*sin(a+.6)};};
// one long lick after the other: down and across with the tongue out, up again
const lick=(t,v=.8)=>{const u=((t*v)%1+1)%1,a=u<.62?sm(u,0,.62):1-sm(u,.62,1),b=Math.sin(Math.PI*2*u);return{head:mix(3.5,-5.5,a),hx:mix(-4,10,a),hy:mix(6,-10,a),tongue:mix(16,-20,a)+5*b};};
const blossom=()=>new Cow({art:'blossom',mid:600,sole:1000,mu:425,look:'side',legs:1,udder:[['F',349],['N',398],['N2',456]],tail:[[196,225],[140,620]],belly:[600,430],bodies:{side:'body',lick:'bodyL'},meet:{side:[10,2],look:[24,-2]},
 neck:{side:(x,y)=>sm(x+(y-250)*.35,1060,1250)*(1-sm(y,430,620))*.85,lick:(x,y)=>sm(x+(y-700)*.5,1000,1180)*sm(x,1010,1060)*.85}});
const HN={hedge:{part:'head',pv:[560,620],ears:[['earF',[226,400],'F',1],['earN',[590,440],'N']],eyes:[{k:'N',pc:[428,563],pr:[18,24],pk:[30,22],lw:13,rim:10,hi:1,lash:[[[500,520],[522,517],[542,501]],[[504,538],[528,541],[549,532]]]},{k:'F',pc:[258,518],pr:[15,23],pk:[20,20],lw:12,rim:9,hi:1,lash:[[[226,470],[210,466],[198,449]],[[232,455],[221,443],[214,427]]]}],brows:[['browN',[470,420]],['browF',[300,378]]],smile:[[186,786],[216,802],[264,811],[316,803],[356,784],[379,766]],jaw:(x,y)=>sm(y,700,820)*sm(x,520,400),side:1,sq:400}};
const blossomHedge=()=>new Cow({art:'blossomhedge',mid:560,sole:1370,mu:780,look:'hedge',heads:HN,belly:[700,5000],bodies:{side:'neck'},neck:{side:(x,y)=>sm(y,1150,700)*.9}});
const HT={us:{part:'head',pv:[447,330],ears:[['earL',[347,206],'N'],['earR',[548,206],'F']],eyes:[{k:'L',pc:[397,246],pr:[9.6,13.6],pk:[13,12],lw:7.4,rim:6,hi:1,lash:lashT},{k:'R',pc:[499,246],pr:[9.6,13.6],pk:[13,12],lw:7.4,rim:6,hi:1,lash:lashT.map(q=>mi(q,447.5))}],brows:[['browL',[390,172]],['browR',[505,172]]],jaw:(x,y)=>sm(y,350,420)*.5,side:1,sq:447}};
const blossomLettuce=()=>new Cow({art:'blossomlettuce',mid:720,sole:1000,mu:450,look:'us',heads:HT,legs:1,udder:[['N',982],['F',1046]],tail:[[1232,235],[1290,600]],belly:[860,430],bodies:{side:'body'},neck:{side:(x,y)=>sm(x-(y-300)*.2,660,500)*sm(y,620,420)*.8},
 // lip and lettuce go with the jaw, under the big soft nose
 before(S,W,p){const ch=p.chew||[0,0],a=ch[0],d=ch[1];S.part('lip',(x,y)=>W(x+d*7,y-3+6*a));if(p.lettuce!==false)S.part('lettuce',(x,y)=>{const q=rot([x,y],[440,425],d*4+a*3);return W(q[0]+d*6,q[1]+5*a-2);});}});
module.exports={blossom,blossomHedge,blossomLettuce,Cow,alive,chew,lick};
