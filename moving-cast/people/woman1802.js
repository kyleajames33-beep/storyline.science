// The woman in front of the print shop, London 1802, straw bonnet, grey shawl, basket with bread on her near arm, facing right (Episode 4, scene 11). parts: build_woman1802.py. (woman.js is somebody else)
// poses: rest (far arm hangs) | point (finger up: "and it grows") | pat (far hand out over somebody's arm). looks: front. soles y 1505 (near), 1487 (far), middle x 500. mu 925 (1.59 m with her bonnet)
// patting: pose 'pat', add pat(t-t0) from this file (three small pats in 1.1 s); the palm is at x 960, y 548, so the arm under it should be at y 552. p.arm.F.x/y moves that hand -40..40. rest > point .4 s, rest > pat .45 s
// p.sway -1..1 the hem, p.basket degrees -3..3 swings the basket (it also swings a little by itself against the chest). p.x, p.y -20..20; steps: she only shifts her weight (p.foot:{N:[dx,dy],F:[...]} moves a shoe under the hem, up to 60 units)
const {Plus,sm,sp,rot,cl,mix,limb}=require('../twinplus');const LID='#e5a684',LN='#b5674a';
const N={k:'N',part:'armN',S:[345,480],E:[325,665],W:[495,685],plant:true};
const FR={k:'F',part:'armR',S:[628,500],E:[652,690],W:[694,850]},FP={k:'F',part:'armP',S:[628,500],E:[692,628],W:[757,428]},FT={k:'F',part:'armT',S:[622,505],E:[735,535],W:[848,530]};
const BN=[[508,188],[512,181],[522,173],[534,168],[545,167.5],[552,171],[553,176],[545,175.5],[534,174.5],[522,178.5],[514,184]],BF=[[582,175],[584,169],[592,165.5],[600,167],[607,173],[607,178],[599,173.5],[591,172.5],[585,176]];
const front={part:'head',neck:[500,325],neckTo:90,neckPart:'neck',under:[[[470,300],[538,328],[538,348],[500,352],[462,340]],'#e4966f'],lidCol:LID,
 eyes:{N:{k:'N',pc:[539,215],pr:[6.6,11.6],pk:[11,7],lw:6.4,rim:1.6,hi:0,flick:[-1,2,0,2]},F:{k:'F',pc:[594.5,212],pr:[5.6,10.8],pk:[8,6],lw:5.8,rim:1.6,hi:0,flick:[0,2,0,1]}},
 mouth:{L:[551,279],R:[593,279],h:32,lw:5.6,bow:13,sag:9},lines:[[[[568,295],[576,297],[585,294]],3.2,LN]],
 // brows are two strokes, moved like everybody's (up with face.brow, tilted with face.worry)
 after(S,W,f){for(const [B,o,d]of[[BN,[532,176],-1],[BF,[595,172],1]])S.poly(sp(B.concat([B[0]]),4),(x,y)=>{const q=rot([x,y],o,d*(f.worry||0)*12);return W(q[0],q[1]-(f.brow||0)*12);},'#1a1512');}};
class Woman1802 extends Plus{constructor(){super({art:'woman1802',mid:500,sole:1505,hip:[490,760],top:420,breath:5,waist:[480,660],lowTo:80,
 legs(S,p){const q=p.foot||{};for(const k of['F','N']){const [dx,dy]=q[k]||[0,0];S.part('shoe'+k,(x,y)=>[x+dx,y+dy]);}
  S.part('skirt',(x,y)=>{const b=S.body(x,y),w=sm(y,640,1420),u=sm(x,300,650),m=((q.N||[0])[0]*(1-u)+(q.F||[0])[0]*u)*.4;return[mix(b[0],x,w)+((p.sway||0)*28+m)*w,mix(b[1],y,w)];});},
 heads:{front},body:[],
 overBody(S,p,bd,nk){const P=S.arms(S.cur),a=P.back[0],{e,sw}=S.poseAt(p),ch=(p.chest||0)*1.2+(p.basket||0),o=bd(385,622),B=(x,y)=>{const r=rot([x,y],[385,622],-ch);return[r[0]+o[0]-385,r[1]+o[1]-622];};S.hang=B;
  // the near side: basket strand, shawl, arm, basket; the far shawl lies over the top of the far sleeve
  S.part(S.cur==='pat'?'shawlP':'shawlF',bd);S.part('baskB',B);S.part('armU',limb(N,S.now('N',p,bd,e),bd,{w:0}));S.part('shawl',bd);S.part('bow',(x,y)=>{const n=nk(x,y),h=S.head(x,y),w=1-sm(y,335,430)*.7;return[mix(n[0],h[0],w),mix(n[1],h[1],w)];});},
 front(S){},last(S){S.part('bask',S.hang);},
 poses:{rest:{back:[FR],front:[N]},point:{sw:.5,way:{F:-1},back:[FP],front:[N]},pat:{sw:.45,way:{F:-1},back:[FT],front:[N]}}});this.mu=925;}}
// three small pats, the hand comes down and lifts a little: E.add(p,pat(t-t0))
function pat(t){const u=cl(t/1.1),k=u<=0||u>=1?0:Math.pow(Math.abs(Math.sin(u*Math.PI*3)),.9)*(1-.25*u);return{arm:{F:{y:-26*k,x:-3*k,h:-5*k}}};}
const woman1802=()=>new Woman1802();
module.exports={woman1802,Woman1802,pat};
