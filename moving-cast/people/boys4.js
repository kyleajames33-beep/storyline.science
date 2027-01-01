// Four boys in a row on the long box (Episode 4, scene 12). from left to right a, b (each with a blister on his arm), c, d (the smallest, looks up to the right). parts: build_boys4.py (boys4.png, boys4-hand.png)
// p={a:{...},b:{...},c:{...},d:{...}}   blocks as in r3group.js ({head,hx,hy,chest,breath,face,arm:{N,F}}); legs:{N,F} -8..8 degrees in each block: bare feet swing in front of the box
// d.give 0..1: the smallest one's hand goes from his knee to held out (twin boys4-hand; give it .45 s). then d.reach:{u,f} moves the held-out arm: u -10..10, f -12..12
// heads -5..5 (a and b touch if they lean towards each other more), chests -3..3. all sit on the box: y 700; the box stands on y 990, x 12..1518 (p.box:false leaves it out, it is whole behind them). middle x 768
// same boy d and same colours as in jayboy.js; at the same m he has the same size there
const {Group,limb,between,rot,sm,cl,mix}=require('./r3group');
const LC='#dd9560',eye=(k,pc,pr,pk,lw)=>({k,pc,pr,pk,lw,ring:3,rim:2.4,hi:0});
const nk=(y0,y1,x)=>[[x,y0],[x,y1]];
const H={
 a:{gaze:[.55,.6],part:'ahead',neckPart:'aneck',neck:[268,340],nk:nk(395,345,268),lidCol:LC,eyes:{N:eye('aN',[250,258],[10.5,13.6],[15,14],6),F:eye('aF',[326,238],[8.6,12],[11,13],5.4)},mouth:{L:[275,312],R:[327,303],h:36,lw:4.6,bow:12,sag:9},brows:[['abrN',[222,202],-1],['abrF',[320,174],1]]},
 b:{gaze:[.6,.55],part:'bhead',neckPart:'bneck',neck:[582,388],nk:nk(440,393,582),lidCol:LC,eyes:{N:eye('bN',[565,305],[10.5,13.6],[15,14],6),F:eye('bF',[634,284],[9,12.5],[10,13],5.4)},mouth:{L:[592,355],R:[641,345],h:36,lw:4.6,bow:12,sag:9},brows:[['bbrN',[537,255],-1],['bbrF',[626,221],1]]},
 c:{gaze:[0,.85],part:'chead',neckPart:'cneck',neck:[882,450],nk:nk(488,454,882),lidCol:LC,eyes:{N:eye('cN',[843,382],[11.6,10.4],[10,18],6),F:eye('cF',[920,381],[11.4,10.4],[10,18],6)},mouth:{L:[859,433],R:[904,432],h:34,lw:4.6,bow:11,sag:9},brows:[['cbrN',[832,327],-1],['cbrF',[932,326],1]]},
 d:{gaze:[.75,-.7],tilt:-20,part:'dhead',neckPart:'dneck',neck:[1202,468],nk:nk(515,472,1206),lidCol:LC,eyes:{N:eye('dN',[1204,370],[9.4,13.4],[12,11],5.6),F:eye('dF',[1257,343],[6.4,11.4],[6,7],5)},mouth:{L:[1237,408],R:[1279,393],h:32,lw:4.4,bow:11,sag:8},brows:[['dbrN',[1174,333],-1],['dbrF',[1238,299],1]]}};
const pl={plant:true,ew:28,sew:[-26,24]};
const A={a:{N:{part:'aarmN',S:[165,462],E:[164,535],W:[178,650],...pl},F:{part:'aarmF',S:[362,425],E:[352,530],W:[328,650],...pl}},
 b:{N:{part:'barmN',S:[500,505],E:[500,570],W:[514,655],...pl},F:{part:'barmF',S:[668,462],E:[660,555],W:[640,655],...pl}},
 c:{N:{part:'carmN',S:[800,525],E:[800,585],W:[818,660],...pl},F:{part:'carmF',S:[964,525],E:[964,585],W:[944,660],...pl}},
 d:{N:{part:'darmN',S:[1118,558],E:[1120,608],W:[1136,662],...pl},F:{part:'darmF',S:[1268,500],E:[1276,592],W:[1252,662],plant:true,ew:28,sew:[-20,40]}}};
const RA={part:'dhandF',S:[1262,508],E:[1322,492],W:[1385,448],ew:26,sew:[-16,30]};
const LEG={a:[[200,742],[314,742]],b:[[528,742],[630,742]],c:[[833,742],[934,742]],d:[[1142,742],[1236,742]]};
class Boys4 extends Group{constructor(){const who={},hp={a:[256,690],b:[580,690],c:[882,690],d:[1200,690]},tp={a:430,b:470,c:510,d:540};for(const n of'abcd')who[n]={u:.85,hip:hp[n],top:tp[n],breath:3.5,heads:{front:H[n]},arms:A[n]};
 super({art:'boys4',mid:768,sole:990,mu:857,grip:{o:[0,0]},who,order(S,m,p){if(p.box!==false)S.part('box',(x,y)=>[x,y]);
  for(const n of'abcd'){const b=m[n],q=p[n]||{},L=q.legs||{};S.part(n+'legN',(x,y)=>rot([x,y],LEG[n][0],L.N||0));S.part(n+'legF',(x,y)=>rot([x,y],LEG[n][1],L.F||0));S.part(n+'shorts',b.still);b.neckOn();S.part(n+'torso',b.body);
   if(n==='d'&&q.give>0)S.give(b,q);b.headOn();b.arm('N');if(n!=='d'||!(q.give>0))b.arm('F');}}});}
 // his arm between knee and held out: by angle, out to the side; the drawn arm changes in the middle, where both are bent alike
 give(b,q){const S=this,u=cl(q.give),e=u*u*(3-2*u),R0=A.d.F,J0=b.joint('F'),S1=b.body(...RA.S),d=[S1[0]-RA.S[0],S1[1]-RA.S[1]],r=q.reach||{},E1=rot(RA.E,RA.S,r.u||0),W1=rot(rot(RA.W,RA.S,r.u||0),E1,r.f||0),mv=v=>[v[0]+d[0],v[1]+d[1]],B={S:mv(RA.S),E:mv(E1),W:mv(W1)},J=between(J0,B,e,-1),late=e>=.45,D=late?RA:R0;J.h=late?-14*(1-e):(J0.h||0)*(1-e);S.part(D.part,S.held.dF=limb(D,J,b.body,D));}
 draw(c,p,T,s){const q={...p};for(const n of'abcd')q[n]={...(p[n]||{}),face:{smile:n==='d'?.8:.7,...((p[n]||{}).face||{})}};return super.draw(c,q,T,s);}}
const boys4=()=>new Boys4();
module.exports={boys4,Boys4};
