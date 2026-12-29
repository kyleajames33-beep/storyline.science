// the test every character has to pass first: walk in, stop, stand, look at his hands, turn to us with them. node test-semm.js sheet|render ...
const S=require('./stage'),H=require('./hall'),{walk}=require('./gait'),{palms}=require('./semmacts'),{cam,put,trk,blink,cl,mix,sm,sin,cos}=S;const LW=new H.Flat('longwall'),B=S.make('semm');S.SOLE.semm=1945;S.MID.semm=470;const TI=S.tinter([.95,.94,.90]);B.tint=TI;
const END=9.5,at={x:1010,y:985,s:.42,dir:1};
const W=walk(B,-2380,[["F",.46,-2180],['N',.92,-1800],['F',1.38,-1370],['N',1.84,-940],['F',2.30,-510],['N',2.76,-90],['F',3.24,0],['N',3.62,0]],.38);
const g=trk(0,[[4.55,.55,1]]),lk=trk(0,[[4.35,.5,1],[6.9,.45,.2]]);
function frame(c,t){cam(c,960,556,1.08);LW.layer(c);LW.sun&&0;const b=sin(t*1.7),k=g(t),p={x:0,y:0,sh:3*b*sm(t,3.3,4),chest:b*.6,head:0,armN:{},armF:{},face:{gaze:[.8,.05],lid:Math.max(.03,blink(t,[1.1,3.5,6.75,8.6])),brow:.1,worry:.3}};W.dress(p,t);
  const st=sm(t,3.1,3.7);p.armN.u=(p.armN.u||0)*(1-st)+b*.6*st;
  // the arms come up: first as they hang, then, while they are moving, the drawing with the open palms takes over
  palms(p,k,b,1.6*sin(t*9)*sm(t,5.4,6)*(1-sm(t,7,7.6)));
  const l=lk(t);p.head+=9*l;p.chest+=2.5*l;p.face.gaze=[mix(.8,.35,l),mix(.05,.95,l)];p.face.worry=mix(.3,.9,l);p.face.lid=Math.max(p.face.lid,.14*l);
  const x=at.x+p.x*at.s;c.fillStyle='rgba(40,30,34,.26)';c.beginPath();c.ellipse(x+14,at.y+4,96,13,0,0,7);c.fill();put(c,B,'semm',p,at);}
module.exports={END,frame};if(require.main===module)S.run(module.exports);
