// Episode 3, scene 9: The back step. Late. Mary shells peas for nobody; Craig has sat with her all night. Everybody here is traced from one drawing each (people/marysit.js, people/craigsit.js)
const S=require('./stage'),{Place}=require('./place'),{MarySit}=require('./people/marysit'),{CraigSit}=require('./people/craigsit');const {cam,trk,blink,cl,mix,sm,rot,sin,cos}=S;
const V=S.talk('M9'),END=24.5,C1=2.35,C2=8.66,C3=17.75,C4=21.3,NEAR=new Place('bstepc'),FAR=new Place('bstepw'),mary=new MarySit(),craig=new CraigSit(),T=trk;
mary.tint=craig.tint=S.tinter([.95,.925,.94]);
// where they sit. close set: her boots on the second step, both of them on the edge of the top one
const M1={x:790,y:1045,s:.57},K1={x:1389,y:836,s:.443},M2={x:905,y:802,s:.24},K2={x:1158,y:712,s:.1865};
const mT=a=>q=>[a.x+(q[0]-500)*a.s,a.y+(q[1]-1500)*a.s],kT=a=>q=>[a.x+(q[0]-760)*a.s,a.y+(q[1]-1160)*a.s];
// ------------------------------------------------------------- the night: stars, a thin cloud over the moon, leaves, moths at the window
const STARS=P=>(P.Y.stars||[]).map(([x,y,r],i)=>[x,y,r,i*2.399]);NEAR.st=STARS(NEAR);FAR.st=STARS(FAR);
function cloud(c,x,y,k,col){c.fillStyle=col;c.beginPath();c.moveTo(x-190*k,y+14*k);c.bezierCurveTo(x-150*k,y-16*k,x-90*k,y-10*k,x-60*k,y-20*k);c.bezierCurveTo(x-20*k,y-40*k,x+40*k,y-30*k,x+62*k,y-14*k);c.bezierCurveTo(x+110*k,y-24*k,x+150*k,y-4*k,x+215*k,y+10*k);c.bezierCurveTo(x+120*k,y+22*k,x-90*k,y+24*k,x-190*k,y+14*k);c.fill();}
function night(c,P,t,mo,tree){P.sky(c,t);for(const [x,y,r,a]of P.st){const k=.62+.38*sin(t*1.7+a*3);c.fillStyle=`rgba(246,244,232,${k.toFixed(3)})`;c.beginPath();c.arc(x,y,Math.max(1.1,r*(.86+.2*k)),0,7);c.fill();}
  const [x0,y0,r]=P.Y.moon,x=x0+mo[0],y=y0+mo[1];for(const [q,a]of[[2.5,.07],[1.85,.09],[1.4,.12]]){c.fillStyle=`rgba(250,236,190,${a})`;c.beginPath();c.arc(x,y,r*q,0,7);c.fill();}c.fillStyle='#fae7bd';c.beginPath();c.arc(x,y,r,0,7);c.fill();c.fillStyle='#eed8a8';for(const [a,b,q]of[[-.35,-.25,.2],[.28,-.42,.13],[.36,.22,.24],[-.2,.42,.15]]){c.beginPath();c.arc(x+a*r,y+b*r,q*r,0,7);c.fill();}
  cloud(c,x0-330+(t*13+90)%900,y0+22,r/36,'rgba(38,66,128,.82)');cloud(c,x0-520+(t*9+40)%1100,y0+120*r/36,r/30,'rgba(24,52,112,.75)');P.layer(c,'land',t);P.leaves(c,t,tree);}
function moth(c,x,y,t,k,s){const a=t*k,X=x+70*s*sin(a*1.1)+34*s*sin(a*2.7+1),Y=y+44*s*sin(a*1.7+.6)+16*s*sin(a*4.1),f=Math.abs(sin(t*21+k)),d=cos(a*1.1)>0?1:-1;c.save();c.translate(X,Y);c.rotate(.5*sin(a*2.3));c.fillStyle='#e9d9b4';c.strokeStyle='#1a1512';c.lineWidth=1.8*s;for(const z of[-1,1]){c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(z*13*s*(.3+.7*f),-12*s,z*15*s*(.3+.7*f),-1*s);c.quadraticCurveTo(z*9*s*(.3+.7*f),7*s,0,2*s);c.fill();c.stroke();}c.fillStyle='#8d7650';c.beginPath();c.ellipse(0,0,2.2*s,6*s,.2*d,0,7);c.fill();c.restore();}
const glow=(c,x,y,r,a)=>{const g=c.createRadialGradient(x,y,r*.15,x,y,r);g.addColorStop(0,`rgba(255,196,84,${a})`);g.addColorStop(1,'rgba(255,196,84,0)');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);};
const dark=(c,x,y,rx,ry,a=.42)=>{c.fillStyle=`rgba(58,18,26,${a})`;c.beginPath();c.ellipse(x,y,rx,ry,0,0,7);c.fill();};
// empty pods beside her: the later it gets, the more there are
const HEAP=[[-144,988,62],[-96,996,108],[-188,998,84],[-122,968,40],[-168,974,118],[-104,952,84],[-144,946,20],[-182,954,66],[-126,928,100],[-156,924,52]];
function heap(c,a,n){const Tm=mT(a);mary.set(c,Tm,a.s);for(let i=0;i<n;i++){const [x,y,r]=HEAP[i];mary.part('pod',(u,v)=>{const q=rot([u,v],[534,742],r,[x+180,y+112]);return q;});}}
// ------------------------------------------------------------- the peas. [when it leaves the pod, does it get away]
const POPS=[[.55],[1.35],[2.72],[3.18,1],[6.15],[7.25],[9.05],[9.5],[11.35],[12.72,1],[13.55]];
const pods=t=>{const a=t<C1?-1:t<C2?C1-.4:C2-.1,b=t<C1?C1-.4:t<C2?C2-.1:99;return 5-POPS.filter(([p])=>p>=a&&p<b&&p<=t).length;};
const push=t=>POPS.reduce((m,[p])=>Math.max(m,sm(t,p-.36,p+.02)*(1-sm(t,p+.10,p+.46))),0);      // 0 the hand at the top of the pod .. 1 her thumb has pushed one out
// one that gets away: off the rim of the bowl, over her knee, down on the step, and it rolls along to Craig. world points of the close set, seconds after it left the pod
const WAY=[[0,794,636],[.13,868,650],[.52,1034,806],[.70,1064,806],[.82,1080,806],[1.0,1094,797],[1.08,1131,781]],HOP=[0,96,34,12,0,9];
function way(u){if(u<=0)return WAY[0].slice(1);for(let i=0;i+1<WAY.length;i++){const [a,x,y]=WAY[i],[b,X,Y]=WAY[i+1];if(u<b){const k=(u-a)/(b-a);return[mix(x,X,k),mix(y,Y,k)-4*HOP[i]*k*(1-k)*(i===1?1:1)];}}return null;}
function strays(c,t){for(const [p,g]of POPS){if(!g||t<p)continue;const u=t-p,q=way(u);mary.set(c,z=>z,1);if(q)mary.pea(q[0],q[1],7,z=>z);}}
const HAVE=(t,p)=>t>=p+1.08&&t<p+2.2;
mary.falling=function(W){const t=this.t;for(const [p,g]of POPS){const u=(t-p)/.17;if(g||u<0||u>1)continue;this.pea(mix(512,500+((p*97)%1)*46,u),mix(786,838,u*u),9.2,W);}};
// ------------------------------------------------------------- Mary
const BLM=[1.5,4.35,6.62,9.75,12.1,14.98,16.35,18.6,22.86],TALK=t=>V.on('mary',t);
const LIFT=T(0,[[14.72,.62,1,.92],[20.28,.95,0,.9],[22.78,.75,1,.92]]),HEAD=T(0,[[2.6,.4,-2,.8],[3.5,.5,1.2,.8],[5.5,.35,-2.4,.8],[6.3,.5,.6,.8],[7.0,.4,2.6,.8],[8.3,.7,.4],[10.0,.4,-2.2,.8],[10.9,.4,1.4,.8],[11.7,.5,-1.6],[12.9,.5,2.2,.8],[13.9,.6,.4],[15.3,.4,-2],[16.2,.5,2.4],[17.0,.6,.6],[21.3,.01,1.4]]),SIGH=T(0,[[4.4,.8,1],[5.3,.7,-.5],[8.2,.6,0],[8.7,.9,.8],[9.9,.7,0],[13.9,.6,.8],[15.0,.5,0],[22.7,.5,.9]]);
const CHEST=T(0,[[5.4,.8,1.4],[8.4,1,.2],[10,.7,1],[13.8,.8,0],[14.8,.8,-1.6],[21.2,.01,.8],[22.9,.9,-1]]);
// after the last pod her hands sink to the bowl (17.9 to 18.6, in the wide shot). her eyes go down a moment before her head does
const DN=C3,GZX=T(.92,[[20.12,.25,.1],[22.70,.2,.92]]),GZY=T(.62,[[20.12,.25,1],[22.70,.2,.62]]);
function maryP(t){const l=V.lip('mary',t),k=push(t),up=LIFT(t),bowl=t>=DN,h=HEAD(t)+.5*sin(t*.83),dn=bowl?0:38*sm(t,17.2,17.74);return{breath:.5+.5*sin(t*1.25-.6)+.6*SIGH(t),chest:CHEST(t)+.25*sin(t*.7),head:h*(up>.5?.7:1),up,arms:bowl?'bowl':'pod',pod:{n:pods(t)},push:k,
  n:bowl?{a:.5*sin(t*.6),y:dn}:{x:1.2*sin(t*1.9),y:dn+1.2*sin(t*1.5),a:.5*sin(t*1.1)},f:bowl?{a:-.4*sin(t*.6+1),y:dn}:{x:-1.5*k,y:dn-2.5*k+1.1*sin(t*1.4+1),a:-1.6*k+.5*sin(t*.9)},
  face:{open:l[0]*.95,wide:cl(l[1]*1.25,-1,1),smile:-.4,lid:Math.max(blink(t,BLM),up>.12&&up<.88?.94*Math.sin(Math.PI*(up-.12)/.76):0),gaze:up>.5?[GZX(t),GZY(t)]:[.1*sin(t*.5),.05+.1*sin(t*.37)],worry:.55+.25*TALK(t),brow:.12*TALK(t)+(up>.5?.2:0)}};}
// ------------------------------------------------------------- Craig. twice, one rolls into his paw. he looks at the first one. he doesn't need to look at the second one
const PAW=T(0,[[4.28,1.15,1,.96],[5.95,1.6,0,.96],[13.80,1.12,1,.96],[15.42,1.6,0,.96]]),CHEW=[[5.62,8.0],[15.12,17.1]],DIP=T(0,[[4.9,.5,1],[5.95,.7,0],[14.36,.5,1],[15.42,.7,0]]),GX=T(0,[[3.75,.22,-.95],[5.05,.5,.05],[16.75,.35,-.9],[C3,.01,0],[23.25,.35,-.95]]),GY=T(-.1,[[3.75,.22,.75],[5.05,.5,-.1],[16.75,.35,-.35],[C3,.01,-.1],[23.25,.35,-.45]]);
const BLC=[1.0,3.7,5.95,8.0,10.7,13.2,15.6,16.72,19.4,21.42,23.2];
function craigP(t){const l=V.lip('craig',t),w=CHEW.find(([a,b])=>t>=a&&t<b),ck=w?sm(t,w[0],w[0]+.15)*(1-sm(t,w[1]-.35,w[1])):0,on=V.on('craig',t);return{breath:.5+.5*sin(t*1.02-1),chest:.35*sin(t*.51),head:.7*sin(t*.51-.8)+T(0,[[3.8,.35,-1.8],[5.0,.6,0],[21.45,.3,1.2],[22.8,.6,0]])(t),hy:9*DIP(t),paw:cl(PAW(t)),cheek:ck,chew:ck*sin(t*11.5),
  face:{lid:Math.max(blink(t,BLC)*1,t>4.9&&t<7.2?.18:0),gaze:[GX(t),GY(t)],brow:T(0,[[3.75,.3,.5],[5.0,.6,0],[21.4,.3,.35],[22.9,.6,0]])(t),open:Math.max(l[0]*.85,...[[5.06,5.66],[14.56,15.16]].map(([a,b])=>.55*sm(t,a,a+.16)*(1-sm(t,b-.14,b)))),wide:l[1]*.9}};}
let KA=K1;craig.onTop=function(S_,p,bd){const t=this.t;for(const [q,g]of POPS)if(g&&HAVE(t,q)){const w=this.palm(cl(p.paw||0),bd);mary.set(this.c,this.T,this.s);if((p.paw||0)<.67)mary.pea(w[0],w[1]-6,15,z=>z.length?z:z);}};
// peas are drawn by Mary's hand: her own tint, the plain page
const W0=(x,y)=>[x,y];const pea0=mary.pea.bind(mary);mary.pea=(x,y,r,W)=>pea0(x,y,r,W.length===2?W:W0);
const {lit}=require('./light');
function close(c,t,n,mo=[22,104],cm){night(c,NEAR,t,mo,{x:130,y:40});glow(c,1330,120,620,.20);moth(c,1010,150,t+3,1.7,1);moth(c,1640,250,t+9,1.35,.85);
  heap(c,M1,n);dark(c,820,812,240,22,.40);dark(c,1395,828,205,15,.42);dark(c,1150,815,72,8,.36*(1-sm(PAW(t),.05,.4)));dark(c,770,1046,190,13,.40);
  craig.t=mary.t=t;lit(c,[[[150,0,'rgba(30,34,96,.15)'],[1500,0,'rgba(30,34,96,.03)']],[[0,120,'rgba(20,26,84,0)'],[0,1080,'rgba(24,24,78,.15)']],[[1500,0,'rgba(255,186,84,.20)'],[760,640,'rgba(255,186,84,0)']]],x=>{cam(x,...cm);craig.draw(x,craigP(t),kT(K1),K1.s);mary.draw(x,maryP(t),mT(M1),M1.s);strays(x,t);});}
function wide(c,t,n,mo){night(c,FAR,t,mo,{x:150,y:50});glow(c,1186,254,330,.24);moth(c,1080,250,t+2,1.6,.62);moth(c,1330,300,t+7,1.3,.55);
  heap(c,M2,n);dark(c,915,699,104,9,.40);dark(c,1160,707,88,7,.42);dark(c,896,802,82,6,.40);
  craig.t=mary.t=t;lit(c,[[[700,0,'rgba(30,34,96,.17)'],[1240,0,'rgba(30,34,96,.05)']],[[0,440,'rgba(20,26,84,0)'],[0,820,'rgba(24,24,78,.14)']],[[1230,300,'rgba(255,186,84,.20)'],[960,720,'rgba(255,186,84,0)']]],x=>{x.setTransform(1,0,0,1,0,0);craig.draw(x,craigP(t),kT(K2),K2.s);mary.draw(x,maryP(t),mT(M2),M2.s);});
  // in the long silence one more gets away, and goes down all three steps by itself
  const D=[[19.15,985,700,0],[19.45,1004,799,26],[19.78,1022,905,22],[20.12,1040,1020,18],[20.34,1054,1023,8],[20.9,1080,1027,0]];if(t>=D[0][0]&&t<C4+1){let q=[1080,1027];for(let i=0;i+1<D.length;i++)if(t<D[i+1][0]){const k=(t-D[i][0])/(D[i+1][0]-D[i][0]),fall=i<3;q=[mix(D[i][1],D[i+1][1],k),mix(D[i][2],D[i+1][2],fall?k*k:k)-(fall?0:4*D[i][3]*k*(1-k))-(fall?4*D[i+1][3]*k*(1-k)*.5:0)];break;}mary.set(c,z=>z,1);mary.pea(q[0],q[1]-1,5.6,W0);}}
// on a phone the whole scene plays in the far set, close up: it has the roof, the steps and the ground, so both of them fit in a tall picture. the peas that get away take the same way, made as small as the people
function tall(c,t){wide(c,t,t<C1?2:t<C2?3:t<C3?4:t<C4?9:10,[120,96]);const q=M2.s/M1.s;c.save();c.transform(q,0,0,q,M2.x-M1.x*q,M2.y-M1.y*q);strays(c,t);c.restore();c.fillStyle='#a84a38';c.fillRect(-400,1078.5,2800,500);}
function frame(c,t){if(global.TALL)return tall(c,t);if(t<C1){wide(c,t,2,[0,0]);return;}if(t<C2){cam(c,1050,622,1.2);close(c,t,3,[22,104],[1050,622,1.2]);return;}if(t<C3){cam(c,1062,528,1.52);close(c,t,4,[22,104],[1062,528,1.52]);return;}if(t<C4){wide(c,t,9,[120,96]);return;}cam(c,1080,505,1.62);close(c,t,10,[56,150],[1080,505,1.62]);}
module.exports={frame,END,wav:V.wav};if(require.main===module)S.run(module.exports);
