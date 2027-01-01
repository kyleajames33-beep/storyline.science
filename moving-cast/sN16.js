// Episode 4, scene 16: After the cards. Something chews in the dark. A torch: Blossom is in the veggie patch. Mate says what became of her, and Des puts his hands over her ears
const E=require('./ep3'),{cam,cl,mix,sm,sin,cos,K:T,put}=E,S=require('./stage'),S3=require('./set3'),{lit}=require('./light');
const PV=require('./places/yard4').veggie(),{blossomLettuce,alive,chew}=require('./people/blossom'),{desPyjama}=require('./people/despyjama'),{mateBranch}=require('./people/matebranch'),{ears}=require('./people/ears');
const bl=blossomLettuce(),dp=desPyjama(),mb=mateBranch(),er=ears();
const END=10.42,X=E.cast('J16',{des:dp,mate:mb},{lipk:1.45,gz:{des:{mate:[-.9,.15],cow:[1,-.15],rest:[1,-.15]},mate:{des:[.95,.2],cow:[1,-.1],rest:[1,-.1]}}}),V=X.V;
//          1 in the dark, and then a torch 2 she followed me 3 she looks at them 4 his hands over her ears
const CUT=[0,2.00,6.96,8.46],shot=t=>{let i=0;while(i+1<CUT.length&&t>=CUT[i+1]-1e-6)i++;return i;};
const m=y=>PV.size(y)/1.75,sh=(c,x,y,rx,ry=rx*.16,a=.40)=>S3.shade(c,x,y,rx,ry,a,'6,4,26');
const BO={x:1336,y:842,m:m(842)},DE={x:566,y:948,m:m(948)},MA={x:284,y:902,m:m(902)},FACE=[BO.x+(447-720)*BO.m/450,BO.y+(330-1000)*BO.m/450];
// she eats. she stops when the light finds her, and goes on
const eat=t=>1-sm(t,1.30,1.42)*(1-sm(t,2.55,2.8))-sm(t,6.3,6.5)*(1-sm(t,7.72,7.9));
const cowP=(t,f={})=>{const a=alive(t,2),k=Math.max(0,eat(t)),q=chew(t);return{...a,chew:[q.chew[0]*k,q.chew[1]*k],hy:q.hy*k,...f,face:{...a.face,...(f.face||{})}};};
const NIGHT=[[[300,0,'rgba(60,90,170,.26)'],[1500,1080,'rgba(10,12,56,.42)']]],MEN=[[[300,0,'rgba(70,100,180,.20)'],[1100,1080,'rgba(10,12,56,.30)']]];
// the yard at night, darker by d. L = the light of the torch {on,x,y,r,from}: in its round patch she and the lettuces have their real colours. from = the lens: then the beam is seen too
function patch(c,t,CM,o,d,L){const bed=()=>PV.A.still(c,'bedF');cam(c,...CM);PV.back(c,t,{});sh(c,BO.x+30,BO.y-6,330,22,.5);if(o.sh)o.sh(c);lit(c,NIGHT,x=>{cam(x,...CM);put(x,bl,o.cow,BO);});cam(c,...CM);bed();if(o.men)lit(c,MEN,x=>{cam(x,...CM);o.men(x);});cam(c,...CM);
 c.fillStyle=`rgba(3,5,26,${d})`;c.fillRect(-400,-400,2800,2000);if(o.men&&d>.1){c.save();c.globalAlpha=.55;lit(c,MEN,x=>{cam(x,...CM);o.men(x);});c.restore();cam(c,...CM);}
 L=typeof L==='function'?L():L;if(!L||L.on<=0)return;const r=L.r*L.on,ring=k=>{c.beginPath();c.ellipse(L.x,L.y,r*k,r*k*.94,0,0,7);};
 c.save();ring(1);c.clip();PV.back(c,t,{});c.fillStyle=`rgba(3,5,26,${d*.55})`;c.fillRect(-400,-400,2800,2000);sh(c,BO.x+30,BO.y-6,330,22,.5);put(c,bl,o.cow,BO);bed();c.fillStyle='rgba(255,232,150,.13)';c.fillRect(-400,-400,2800,2000);c.restore();c.strokeStyle='rgba(255,236,170,.10)';c.lineWidth=r*.10;ring(1.05);c.stroke();
 if(L.from){const [x0,y0]=L.from,a=Math.atan2(L.y-y0,L.x-x0),D=Math.hypot(L.x-x0,L.y-y0),b=Math.acos(cl(r/D,0,.99)),q=u=>[L.x+r*Math.cos(u),L.y+r*.94*Math.sin(u)],g=c.createLinearGradient(x0,y0,L.x,L.y);g.addColorStop(0,'rgba(255,240,180,.62)');g.addColorStop(.35,'rgba(255,236,165,.26)');g.addColorStop(1,'rgba(255,236,165,.10)');c.fillStyle=g;c.beginPath();c.moveTo(x0-Math.sin(a)*7,y0+Math.cos(a)*7);c.lineTo(x0+Math.sin(a)*7,y0-Math.cos(a)*7);for(let i=0;i<=30;i++){const p=q(a+Math.PI+b-2*b*i/30);c.lineTo(...p);}c.closePath();c.fill();}}
// ------------------------------------------------ 1. dark. chewing. a torch: lettuces, a leg, and then her
const ON=T(0,[[1.02,.07,1]]),TX=T(1010,[[1.12,.42,FACE[0]+6,.9]]),TY=T(860,[[1.12,.46,FACE[1]-18,.9]]);
function s1(c,t){patch(c,t,[1130,560,1.92],{cow:cowP(t,{face:{gaze:[mix(.1,-.75,sm(t,1.42,1.52)),mix(.6,.15,sm(t,1.42,1.52))],lid:t<1.25?.25:t<1.5?.55*(1-sm(t,1.34,1.5)):0,brow:.7*sm(t,1.42,1.55)}})},t<1.02?.965:.80,{on:ON(t),x:TX(t)+4*sin(t*3.1),y:TY(t)+3*sin(t*2.3),r:205});}
// ------------------------------------------------ 2. she followed me
function s2(c,t){const CM=[968,590,1.13],tr=T(0,[[5.75,.7,1]])(t),des=X.p('des',t,{pose:'torch',foot:{},x:3*sin(t*.7),y:4,eyes:[[0,'cow'],[2.15,'mate'],[3.3,'cow'],[4.35,'mate'],[5.85,'cow']],head:-1+2*sm(t,3.2,3.5)*(1-sm(t,4.3,4.6))-2*tr,chest:-1.2*tr,arm:{F:{u:1.2*sin(t*1.1),f:1.4*sin(t*.8)-4*tr},N:{u:3*X.on('des',t)}},face:{brow:.2+.6*tr,worry:.25+.55*tr,smile:.1*(1-tr),wide:0,open:.16*tr*(1-sm(t,6.5,6.8))}});
 let B=null;patch(c,t,CM,{cow:cowP(t,{face:{gaze:[-.9,.1],brow:.35}}),sh:x=>{sh(x,DE.x-52,DE.y-2,46,7);sh(x,DE.x+76,DE.y-10,46,7);sh(x,MA.x-28,MA.y-3,32,5);sh(x,MA.x+34,MA.y-7,32,5);},men:x=>{
  put(x,mb,X.p('mate',t,{pose:'hang',foot:{},x:2.5*sin(t*.6),eyes:[[0,'cow'],[2.3,'des'],[3.45,'cow'],[5.5,'des'],[6.45,'cow']],head:-1+1.5*sm(t,5.5,5.75)*(1-sm(t,6.4,6.65)),lv:{t,droop:.25+.25*sm(t,3.6,4.2)}}),MA);put(x,dp,des,DE);B=dp.beam().at;}},
  .46,()=>({on:1,from:B,x:FACE[0]+8+5*sin(t*1.1),y:FACE[1]-10+5*sin(t*.8)+46*tr,r:150}));}
// ------------------------------------------------ 3. they look at the cow. the cow looks at them
function s3(c,t){patch(c,t,[FACE[0]+52,FACE[1]+34,3.05],{cow:cowP(t,{head:1.2*sm(t,7.3,7.7),face:{gaze:[-.8,.1],brow:.35,lid:Math.exp(-Math.pow((t-7.55)/.075,2))}})},.74,{on:1,x:FACE[0]+10+3*sin(t*1.1),y:FACE[1]+26+3*sin(t*.8),r:182});}
// ------------------------------------------------ 4. he puts his hands over her ears. not angry: sorry. he looks at Mate, and then at her
// (in this drawing his brows were drawn in a frown: worry 3.9 is what makes them slope the soft way, smile .6 a straight mouth). the same night light as on him in 2
const PRS=T(1,[[8.46,.34,0,.6]]),DK='rgba(3,5,26,.20)';
function s4(c,t){const CM=[1000,452,2.5],k=PRS(t),s=2.47/2.5,mm=s*er.mu,at={x:1000+(800-478)*s,y:452+(1000-238)*s,m:mm},mo=sm(t,8.95,9.3)*(1-sm(t,9.86,10.0)),z=sm(t,9.22,9.34);cam(c,...CM);PV.back(c,t,{});c.fillStyle='rgba(3,5,26,.46)';c.fillRect(-400,-400,2800,2000);
 lit(c,[...MEN,[[0,0,DK],[1,1,DK]]],x=>{cam(x,...CM);put(x,er,{breath:.5+.5*sin(t*1.5),x:-3*k,head:-1+2*k+1.6*sm(t,9.24,9.6),face:{gaze:[mix(-.7,.85,z),mix(-.05,.25,z)],lid:Math.exp(-Math.pow((t-9.27)/.07,2)),worry:3.9,smile:.6,brow:.65+.25*sm(t,8.6,8.85)},cow:{...alive(t,1),head:-1.5*k+1.2*sin(t*1.2),hy:5*k-1.5*mo,chew:[2.2*mo,0],face:{gaze:t<9.0?[0,.05]:[mix(0,-.85,sm(t,9.55,9.67)),.05],lid:Math.exp(-Math.pow((t-8.78)/.07,2)),brow:.4*k+.3*mo}}},at);});}
const SH=[s1,s2,s3,s4];
function frame(c,t){SH[shot(t)](c,t);}
module.exports={frame,END,wav:V.wav,CUT};if(require.main===module)S.run(module.exports);
