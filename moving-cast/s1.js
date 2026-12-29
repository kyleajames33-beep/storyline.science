// Scenes 1 and 2. Twenty to four, and the good one. The corridor, the copper door, the crew, Semmelweis.
const FL=require('./floor1');const {arm:acts}=require('./armacts'),gait=require('./gait').walk;const {S,A,H,TI,mk,annaT,nurseT,annaShade,nurseShade,flat,SH,pod,outline,poly,em,breath,looks,POD}=FL;const {cam,put,inv,lerp,stand,dirs,gest,trk,blink,cl,mix,sm,rot,sin,cos}=S;const {live,weight,oval}=A;
const {GlobalFonts}=require('@napi-rs/canvas');GlobalFonts.registerFromPath(__dirname+'/art/im-fell-double-pica.ttf','Fell');const {caption,motes}=require('./office');
const X6=require('./six');X6.setTint(TI);
const V=S.talk('1'),END=84.1,Y=new H.Hall(),LW=new H.Flat('longwall'),ST=new H.Flat('stairs');LW.tint=x=>x==='#aca694'?'#a8a393':x;
const old=require('/home/claude/w/desflat/scene.js');
const des=mk('des'),jay=mk('jayden'),mate=mk('mate'),anna=mk('annas'),nurse=mk('nursek'),semm=mk('semmk'),semf=mk('semmf');
// getting up off her knees: her hips and back come up by p.up (art px), the skirt stretches after them and the hem and shoes stay on the floor. scene 6 uses this too
const riser=n=>{const p0=n.part,d0=n.draw;n.part=function(k,f,...a){const u=this.up||0;return p0.call(this,k,k==='low'&&u>0?(x,y)=>{const q=f(x,y),w=(1-sm(y,690,975))*sm(x,350,480);return[mix(x,q[0],w),mix(y,q[1],w)];}:f,...a);};n.draw=function(c,p,...r){this.up=p.up||0;return d0.call(this,c,p.up?{...p,y:(p.y||0)-p.up}:p,...r);};return n;};riser(nurse);
des.D.parts.armNsp=S.art('desx').parts.armNsp;des.cfg.arms.spanner={E:[312,905],W:[304,1120],hand:85,parts:[['armNsp']]};
//        A  B    C    D     E     G     H     I     K1    K2    L     M     N0    N
const C=[0,3.5,11.5,14.85,20.35,28.75,34.7,37.9,43.02,45.68,52.8,57.45,62.0,64.95];
const shot=t=>{let i=0;while(i+1<C.length&&t>=C[i+1])i++;return i;};
const sleepB=(t,a)=>blink(t,a);
// ------------------------------------------------------------------ Anna on the floor
function annaP(t){const [o,w]=V.lip('anna',t),e=em(V,'anna',t),b=sin(t*1.45),b1=sin(t*1.45-.5);
  const p={x:0,y:0,hip:0,chest:.6*b+e*1.4,sh:2.6*b+3*e,head:1.1*sin(t*.63+1)-e*2.4,belly:.5+.5*b1,plait:.8*sin(t*1.45-.9),fold:{up:1.6*b,a:.4*b1},footF:0,footN:0,face:{open:o,wide:w,smile:-.55,brow:.05,worry:.45,lid:.06,gaze:[-.5,0]}};
  p.head+=trk(0,[[1.5,.5,2],[3.6,.5,-3],[4.85,.35,-8],[6.4,.5,-1],[8.95,.6,7],[9.45,.4,-3],[11.6,.4,1],[12.0,.45,6],[13.9,.6,10],[52.6,.4,-3],[54.6,.5,1],[57.0,.6,4],[62.2,.5,-5],[64.3,.5,-1],[67.8,.35,-8],[69.7,.5,-1],[71.1,.4,3],[72.2,.35,-6],[74.2,.6,0],[79.75,.5,2],[81.2,.6,-2]])(t);
  p.chest+=trk(0,[[4.8,.45,4.5],[6.7,.7,2.5],[8.9,.6,1],[9.45,.5,-4],[11.5,.45,3],[12.05,.4,1.5],[13.6,.8,3.5],[52.7,.4,-3.5],[54.8,.6,1],[57.0,.7,3],[62.2,.5,3.5],[64.4,.5,1],[67.85,.4,5],[70.2,.8,1.5],[71.1,.4,-1],[72.15,.45,-4.5],[74.3,.8,-1],[76.6,.6,-3],[79.7,.4,1],[81.2,.7,0]])(t);p.fold.up+=trk(0,[[4.85,.32,17],[6.6,.7,5],[9.5,.5,0],[11.6,.4,9],[14.0,.8,2],[56.3,.7,-6],[62.2,.5,6],[67.85,.32,17],[70.3,.8,2],[72.2,.5,-2]])(t);p.sh+=trk(0,[[4.8,.3,7],[6.6,.8,0],[9.0,.5,6],[9.6,.7,-4],[13.4,.7,8],[14.2,.5,-3],[67.85,.3,8],[70.3,.9,-3],[74.4,.8,0]])(t);p.footF=trk(0,[[8.6,.5,-6],[9.6,.7,0],[56.2,.6,-5],[57.2,.8,0],[75.2,.6,-5],[76.4,.7,0]])(t);
  p.face.gaze=looks([[0,-.9,-.1],[1.3,-.7,.05],[2.6,-1,-.15],[3.7,-.75,0],[6.5,-.8,.05],[8.8,-.4,.6],[9.45,-1,-.2],[11.4,-1,-.15],[13.6,-.95,-.1],[14.3,-.5,.7],[52,-1,-.15],[54.8,-.9,-.1],[55.5,-1,-.2],[56.9,-.6,.5],[62.0,-1,-.2],[63.1,-.8,.05],[64.4,-1,-.15],[65,-1,0],[67.2,-.7,.45],[67.9,-1,-.05],[72.0,-.7,.3],[72.3,-1,0],[79.7,-.9,-.8],[81.0,-1,0]])(t);
  p.face.worry=trk(.45,[[4.9,.3,.05],[6.6,.5,.4],[8.9,.5,.9],[14,.5,1],[52.6,.3,.2],[56.2,.4,.7],[67.8,.3,.35],[69.9,.4,.75],[72.1,.3,.25],[75,.6,.7]])(t);p.face.brow=trk(.05,[[4.9,.3,-.35],[6.6,.5,.1],[9.4,.4,.35],[52.5,.25,.9],[54.8,.6,.35],[67.8,.3,-.3],[69.9,.4,.4],[71.0,.3,.7],[72.1,.3,0],[74.4,.6,.35]])(t);
  p.face.lid=Math.max(trk(.08,[[8.9,.5,.2],[9.5,.3,.04],[14.2,.5,.3],[52.5,.2,0],[56.5,.6,.3],[62,.3,.06]])(t),blink(t,[1.7,4.7,7.9,11.1,13.7,53.9,56.0,62.9,66.3,69.6,71.9,75.6,78.4,79.68,82.9]));return p;}
// ------------------------------------------------------------------ the nurse on her knees
function nurseP(t){const [o,w]=V.lip('nurse',t),e=em(V,'nurse',t),b=sin(t*1.6+1);
  const p={x:0,y:0,hip:0,chest:1+.5*b+e*2,sh:1.6*b+3*e,head:1.2*sin(t*.71)-e*3,cap:.6*b,armN:{u:1*b,f:-1.5*b,h:0},armF:{u:.4*b-2*e,f:-2*e,h:0},face:{open:o,wide:w,smile:.8,brow:.2,worry:.25,lid:.04,gaze:[.8,.05]}};
  const pat=x=>{const u=t-x;return u>0&&u<.9?sin(u/.45*Math.PI*2-Math.PI/2)*.5+.5:0;};const pt=pat(7.55)+pat(56.15)+pat(63.2);p.armF.f-=pt*7;p.armF.u-=pt*2;p.armF.h=-pt*4;
  p.head+=trk(0,[[1.7,.4,-7],[2.7,.4,2],[5.0,.3,-4],[6.45,.4,6],[8.9,.5,1],[9.9,.5,5],[12.0,.45,-9],[13.6,.6,9],[54.5,.4,4],[57.0,.5,-3],[62.0,.4,2],[64.2,.4,-6]])(t);p.chest+=trk(0,[[1.7,.45,-2.5],[2.7,.5,1],[5.2,.4,-2],[6.4,.45,5],[8.6,.6,3],[9.9,.7,-3],[12.2,.6,-5],[13.7,.7,3],[52.9,.4,-3],[54.5,.5,3],[56.0,.5,6],[57.1,.6,2],[62.1,.5,5],[64.2,.5,-3]])(t);p.sh+=trk(0,[[5.1,.3,9],[6.3,.6,0],[9.9,.7,-7],[12.4,.5,5],[13.7,.8,-12],[52.9,.25,8],[54.3,.6,0]])(t);p.y+=trk(0,[[13.7,.7,9]])(t);{const g=trk(0,[[6.55,.35,1,.85],[7.35,.35,.7],[7.75,.3,1.1],[8.75,.7,0]])(t);p.armN.u-=9*g;p.armN.f-=30*g;p.armN.h=-12*g;}
  // he is here. she looks up at him, takes her hand off Anna's lap, puts the other on her knee, and starts to get up and out of his way
  if(t>64.2){const g=trk(0,[[64.34,.34,1,.9]])(t),up=sm(t,64.46,65.10);p.up=150*up;p.x-=26*up;p.chest+=9*sm(t,64.40,64.66)-13*sm(t,64.66,65.05);p.head+=3*up;p.sh+=8*g*(1-up);p.armF.u+=24*g;p.armF.f+=52*g;p.armF.h=(p.armF.h||0)+34*g;p.armN.u+=-6*g+8*up;p.armN.f+=-10*g+26*up;p.armN.h=10*g;}
  p.face.gaze=looks([[0,.8,.1],[1.75,-.8,-.15],[2.75,.8,.05],[3.8,-.8,-.1],[4.75,.85,.05],[9.85,.95,.05],[10.5,.3,.8],[11.7,.9,.05],[12.45,-1,-.1],[13.7,.3,.9],[52,.9,.05],[55.0,.95,.1],[62,.9,.0],[64.25,-.8,-.5]])(t);
  p.face.smile=trk(.8,[[4.9,.3,.3],[6.4,.4,.7],[8.8,.4,.35],[9.75,.35,-.45],[12.2,.5,-.95],[52,.1,.4],[54.6,.4,.6],[62,.3,1]])(t);p.face.brow=trk(.2,[[4.9,.3,.9],[6.5,.4,.35],[9.75,.3,.85],[12.3,.4,.4],[54.5,.3,.5],[62,.3,.75]])(t);p.face.worry=trk(.2,[[9.75,.4,1],[52,.1,.5],[56,.5,.7],[62,.3,.15]])(t);
  p.face.lid=Math.max(trk(.04,[[12.6,.6,.18]])(t),blink(t,[.9,2.65,5.4,8.3,10.35,12.35,14.15,53.4,55.9,57.2,63.4]));return p;}
// the two of them. at.x Anna's back, at.y her soles
function pair(c,t,at){annaShade(c,at);nurseShade(c,at,-14);const q=nurseP(t);nurse.draw(c,{...q,only:'low'},nurseT(at),at.s*1.26);anna.draw(c,annaP(t),annaT(at),at.s);nurse.draw(c,{...q,only:'top'},nurseT(at),at.s*1.26);}
// ------------------------------------------------------------------ the crew
const PA={x:705,y:882,s:.72};                    // the copper door on the long wall
const FINX=(()=>{const p=old.P(9);return p.legs.F.x-626;})();
const chewing=(t,a)=>A.chew(t,a);
function desP(t){const n=shot(t),[o,w]=V.lip('des',t),e=em(V,'des',t);
  const p={x:0,y:4,hip:0,chest:2,sh:0,head:0,legs:stand(des,{f:12,n:-10}),armN:{v:'spanner',u:-6,f:-22,h:-20},armF:{v:'sand',u:0,f:2,h:2},face:{open:o*34,wide:w,jaw:o*16,smile:.45,brow:.35+e*.3,worry:.35,lid:.06,gaze:[.8,.05]}};live(V,'des',p,t,.7);p.armF.f+=1.2*sin(t*1.5);p.armF.h=p.armF.f;
  if(n===3){p.x+=trk(-26,[[16.15,.6,10],[18.9,.8,0]])(t);p.chest+=trk(-2,[[16.2,.5,6],[19.2,.6,1]])(t);p.head+=trk(-4,[[15.95,.4,3],[17.0,.4,-5],[18.25,.4,4],[19.3,.5,-1]])(t);p.face.gaze=looks([[14,.3,.1],[15.95,1,.05],[17.35,.1,-.3],[17.95,1,.1],[19.2,.6,-.2],[19.8,1,.1]])(t);p.face.brow=trk(.2,[[15.95,.25,.9],[17.3,.4,.6],[18.2,.3,1],[19.4,.5,.6]])(t);p.face.worry=.7;p.face.smile=trk(.3,[[18.9,.5,.55]])(t);p.face.lid=Math.max(.04,blink(t,[16.1,17.9,19.75]));p.armN.f+=trk(0,[[16.4,.35,-20],[17.6,.5,0]])(t);const dn=trk(0,[[17.1,.42,30]])(t);p.armF.f+=dn;p.armF.h+=dn*.5;p.hatx=0;}
  if(n===5){const c0=chewing(t,trk(.9,[[33.6,.5,.25]])(t));Object.assign(p.face,c0);p.face.gaze=looks([[28,.9,.1],[30.3,.2,-.3],[31.4,1,.05],[33.2,.2,.65],[34.2,.9,.1]])(t);p.face.brow=trk(.3,[[30.9,.3,.75],[33.0,.4,.35]])(t);p.face.worry=.3;p.face.smile=.6;p.head+=trk(0,[[30.2,.4,-3],[31.3,.4,2],[33.1,.5,5]])(t);p.face.lid=Math.max(.06,blink(t,[29.6,31.35,33.15,34.4]));}
  if(n>=7){const c0=chewing(t,trk(.8,[[40.9,.4,0]])(t));if(n===7&&t<41.6)Object.assign(p.face,c0);p.face.gaze=looks([[37,.9,.05],[39.0,1,.1],[41.75,.95,-.05],[43.0,1,-.1],[43.7,.95,.15],[44.3,1,-.1],[45.8,.9,0]])(t);p.face.brow=trk(.35,[[41.95,.2,1.2],[43.3,.4,.8]])(t);p.face.worry=trk(.2,[[41.98,.25,.8]])(t);p.face.smile=trk(.5,[[42,.3,-.2]])(t);p.head+=trk(0,[[38.9,.4,3],[41.95,.25,-5],[43.2,.4,2]])(t);p.chest+=trk(0,[[41.95,.25,-5],[43.2,.4,1],[43.5,.4,4]])(t);p.sh+=trk(0,[[41.93,.16,16],[42.4,.5,0]])(t);p.haty=trk(0,[[41.95,.14,-9],[42.12,.3,0]])(t);p.face.lid=Math.max(.05,blink(t,[38.4,40.7,41.9,43.15,44.8]));p.armN.f+=trk(0,[[44.1,.35,-24],[45.3,.5,-4]])(t);p.armN.u+=trk(0,[[44.1,.4,-4],[45.3,.5,0]])(t);}
  p.armN.h=p.armN.f;return p;}
// Mate. she writes; the pencil hand is armF
const write=(t,k=1)=>{const ww=sin(t*9)+.5*sin(t*14.3);return{w:[863+9*ww*k+(k?((t*22)%46)-23:0),891+4*sin(t*18)*k],h:ww*2.5*k};};
const BLM=[16.9,19.2,21.6,24.3,27.0,30.2,33.0,38.9,42.05,44.9,46.7,49.4,51.0,52.4];
const wallF=acts(mate,'F',[[42.0,'pencil'],[42.05,'out',.42,[-4,-8,-12]],[44.2,'pencil',.5]]);
function mateP(t){const n=shot(t),e=em(V,'mate',t),k=V.on('mate',t),l=V.lip('mate',t)[0];const p={x:0,y:5,chest:3+e*2,head:3-e*4+1.6*l*sin(t*7.5),legs:stand(mate),armN:{v:'book',u:-3,f:-12},armF:write(t),lv:{t,wind:.6,bloom:.15+.45*k*l,droop:.05,kick:0},face:{gaze:[.8,.6],lid:.08,low:.2*l,worry:0,big:1}};p.x+=5*sin(t*.9);p.head+=1.5*sin(t*.77+1);
  if(n===3){const u=sm(t,17.25,18.05);p.x=8*sin(t*.9);p.chest=mix(14,4,u);p.head=mix(10,2,u)+trk(0,[[18.6,.4,-6],[19.7,.4,4]])(t);p.face.gaze=looks([[17,1,0],[18.75,-.8,-.5],[19.15,.8,-.05],[19.9,.75,.85]])(t);p.lv.kick=(sm(t,17.25,17.6)-sm(t,17.95,18.5))*8;}
  if(n===4){p.face.gaze=looks([[20,.75,-.45],[21.7,.9,-.35],[23.05,.75,.75],[24.05,.95,-.4],[25.5,1,-.35],[26.05,.75,.75],[26.75,.55,-.5],[27.6,1,-.4]])(t);p.head+=trk(-7,[[21.2,.5,-4],[22.95,.35,6],[24.0,.35,-8],[25.4,.5,-5],[25.95,.35,6],[26.7,.35,-9],[27.6,.4,-6]])(t);p.chest+=trk(0,[[21.0,.7,3],[22.95,.4,-1],[24.0,.6,6],[25.95,.4,1],[26.7,.6,5]])(t);p.lv.bloom=trk(.1,[[25.0,.7,.9]])(t);const wr=trk(0,[[23.05,.3,1],[24.0,.25,0],[26.05,.25,1],[26.72,.25,0]])(t),a=write(t),b=write(t,0);p.armF={w:[mix(b.w[0]+14,a.w[0],cl(wr)),mix(b.w[1]-24,a.w[1],cl(wr))],h:a.h*cl(wr)-5*(1-cl(wr))};}
  if(n===5){p.face.gaze=looks([[28,-.5,-.55],[29.45,.7,.8],[30.7,-.5,-.5],[31.5,.7,.8],[32.9,-.5,-.45],[34.0,.7,.75]])(t);p.head+=trk(0,[[28.8,.4,-4],[29.5,.35,4],[30.7,.35,-4],[31.5,.35,4],[32.9,.4,-3]])(t);const g=p.face.gaze[1];p.armF=write(t,cl((g-.2)*2));}
  if(n>=7){ // her hand is on the wall before anyone has said a word
    p.armN={v:t>42.226&&t<44.4?'shut':'book',u:-3,f:mix(-12,-20,sm(t,42.0,42.5)*(1-sm(t,44.2,44.8)))};
    // she shuts the book on the pencil, and the empty hand goes to the wall. afterwards the book is opened again, and there is the pencil
    if(t>42.12)p.armF=wallF(t);
    p.x+=trk(0,[[42.2,.4,16],[44.2,.5,0],[48.2,.5,-8]])(t);p.chest+=trk(0,[[42.2,.4,6],[44.2,.5,1],[48.15,.4,-5],[49.9,.5,0]])(t);
    p.face.gaze=looks([[37,.9,-.05],[41.75,.6,-.1],[42.2,.7,-.1],[43.4,.9,-.1],[45.9,1,-.1],[48.1,.45,.2],[48.5,1,-.1],[49.75,.3,-.5],[50.2,1,-.05],[51.15,-.4,.1],[51.6,1,-.1],[52.3,.5,.6]])(t);p.face.big=trk(1,[[47.6,.25,1.12],[49.2,.6,1]])(t);p.lv.droop=trk(.05,[[41.95,.3,-.3],[43,.6,.05],[48.1,.4,.45],[50.9,.6,.1]])(t);p.lv.bloom=trk(.1,[[49.8,.5,.8],[51.0,.5,.15]])(t);p.head+=trk(0,[[42.2,.4,-3],[48.1,.35,7],[48.7,.35,-4],[49.95,.4,-8],[51.15,.4,4],[52.35,.5,8]])(t);p.face.worry=trk(0,[[48.0,.3,.6],[50.0,.5,.15],[51.2,.4,.5]])(t);}
  p.face.lid=Math.max(p.face.lid,blink(t,BLM));return p;}
// Jayden: he looks up the corridor, then down it, climbs out, and the door goes
const RJ=(()=>{const g=jay.cfg.arms.armF,s=jay.J.SF,a=(p,q)=>Math.atan2(q[1]-p[1],q[0]-p[0])/S.R;return[a(s,g.E)+40,a(g.E,g.W)+96,(g.hand??a(g.E,g.W))+100];})();
const JS=[{x:700,y:818,s:.236},{x:880,y:930,s:.262}],JX=[41.0,41.72],JP=u=>({x:mix(JS[0].x,JS[1].x,u),y:mix(JS[0].y,JS[1].y,u),s:mix(JS[0].s,JS[1].s,u),dir:1}),JT=723,JF=[[41.34,.5],[41.94,1]],JN=[[41.64,1]],JAIR=.29,JG=gait(jay,0,[['F',41.34,JT*.5],['N',41.64,JT],['F',41.94,JT]],JAIR);
// how far along the way one foot is
const jfoot=(L,t)=>{let a=0;for(const [q,to]of L){const u=cl((t-q+JAIR)/JAIR),e=u*u*(3-2*u)*.8+u*.2;a=mix(a,to,e);}return a;};
const jayF=acts(jay,'F',[[45,'hang'],[45.72,'point',.5,[2,12,12]],[46.95,'point',.3,[-2,4,4]],[48.1,'hang',.55]]);
function jayP(t){const n=shot(t),[o,w]=V.lip('jay',t),e=em(V,'jay',t);const u=n===7?JG.root(t)/JT:1,at=JP(u);
  const p={x:0,y:4,hip:0,chest:2,sh:0,head:0,hair:0,legs:stand(jay,{f:6,n:-6}),armN:{u:4,f:-8,h:-4},armF:{u:40,f:96,h:100},face:{open:o,wide:w,smile:0,brow:.35+e*.3,worry:.2,lid:.03,gaze:[.8,0]}};live(V,'jayden',p,t,.7);
  if(n===7){p.face.gaze=looks([[37,1,-.1],[38.05,-1,-.15],[38.75,.95,.05],[40.9,.7,.9],[41.6,.95,-.05],[41.98,-1,-.1]])(t);p.head+=trk(3,[[37.95,.35,-5],[38.65,.35,2],[40.85,.35,8],[41.6,.35,-1],[41.98,.2,-6]])(t);p.chest+=trk(0,[[37.95,.4,-3],[38.65,.4,3],[40.95,.4,9],[41.75,.45,1]])(t);p.face.brow=trk(.3,[[38.0,.3,.8],[41.98,.15,1.3]])(t);p.face.worry=trk(.3,[[41.98,.2,.8]])(t);p.sh+=trk(0,[[41.95,.16,16],[42.5,.5,2]])(t);p.hair+=trk(0,[[41.9,.1,8],[42.1,.4,0]])(t);p.face.lid=Math.max(.02,blink(t,[38.0,38.68,40.85,42.0,42.8]));
    // over the sill: one foot, then the other, each flat on the floor before the next one leaves
    if(t>40.7&&t<42.1){const g=JG(t),q={x:0,y:0};JG.dress(q,t);p.y+=q.y;p.chest+=q.chest;p.head+=q.head;p.armN=q.armN;p.armF={...q.armF,v:'hang'};
      for(const [k,L]of[['F',JF],['N',JN]]){const f=g.legs[k],v=jfoot(L,t),a=JP(v),w=inv('jayden',at,a.x+(f.x-v*JT-S.MID.jayden)*a.s,a.y+(f.y-S.SOLE.jayden)*a.s);p.legs[k]={...f,x:w[0],y:w[1]};}}}
  else if(n===8){at.x=930;at.dir=-1;p.face.gaze=looks([[43,1,-.75],[43.75,1,-.1],[44.15,1,.6],[44.95,-.9,-.35],[45.45,1,-.1]])(t);p.face.brow=trk(.9,[[43.9,.4,.5],[44.9,.25,1.1]])(t);p.face.worry=.7;p.head+=trk(-9,[[43.65,.4,-1],[44.1,.35,6],[44.9,.35,-6],[45.4,.35,0]])(t);p.chest+=trk(0,[[43.3,.6,4],[44.9,.4,-3]])(t);p.sh+=trk(6,[[43.2,.6,0],[44.9,.3,7],[45.4,.4,2]])(t);p.face.lid=Math.max(.0,blink(t,[43.62,44.88]));p.face.smile=-.35;}
  else if(n===9){Object.assign(at,{x:985,y:940,s:.262,dir:-1});p.face.gaze=looks([[45,1,0],[47.5,.9,.5],[48.2,1,-.05],[50.4,1,-.1],[51.7,.6,-.6],[52.3,1,0]])(t);p.face.brow=trk(.6,[[45.7,.3,.9],[48.4,.4,.35],[51.4,.35,-.2]])(t);p.face.worry=trk(.6,[[48.4,.4,.2],[51.5,.4,.3]])(t);p.face.smile=trk(-.1,[[48.6,.5,-.3]])(t);p.head+=trk(0,[[45.75,.4,-3],[47.5,.35,4],[48.3,.4,-2],[51.6,.4,-6]])(t);p.chest+=trk(0,[[45.75,.45,4],[48.2,.5,-1]])(t);p.face.lid=Math.max(.03,blink(t,[46.4,48.25,50.35,51.65]));p.armF=jayF(t);const g=trk(0,[[45.95,.3,1],[48.1,.3,0]])(t);p.armF.f+=(-4*e+3*sin(t*5)*e)*g;p.armF.h+=(-5*e+3*sin(t*5)*e)*g;}
  return[p,at];}
const MS=.243,MWK=gait(mate,0,[['F',17.32,400],['N',17.59,760],['F',17.86,1218],['N',18.13,1218]],.26),podIn=(c,t)=>{oval(c,662,814,62,8,'rgba(120,80,40,.5)');mateIn(c,t);put(c,des,'des',desP(t),{x:632,y:814,s:.27,dir:1});},podOut=(c,t)=>{c.save();c.beginPath();c.rect(806,340,300,400);c.clip();mateIn(c,t);c.restore();},mateIn=(c,t)=>{if(t<17.05)return;const p=mateP(t),r=MWK.root(t);if(t<20){MWK.dress(p,t,{N:false,F:false});p.x-=r;for(const k of['N','F'])p.legs[k]={...p.legs[k],x:p.legs[k].x-r};}put(c,mate,'mate',p,{x:488+r*MS,y:808,s:MS,dir:1});};
const shade=(c,x,y,s,n=1)=>oval(c,x+12*n,y+2,185*s,30*s,SH);
const DO=t=>t<20?trk(0,[[15.62,.95,1,.9]])(t):1-sm(t,41.36,41.98)**1.6;     // the leaf: 0 shut, 1 open
function wallScene(c,t,n){LW.layer(c);LW.sun(c,t,.9);if(n>=7){c.fillStyle='#76856a';c.fillRect(418,608,40,42);}
  if(n===3){const u=cl((t-14.92)/.34),a=1-sm(t,15.36,15.62),f=sm(t,15.22,15.46);
    pod(c,PA,{open:cl(DO(t),0,1.05),fade:f,in:c=>podIn(c,t),over:t>17.2?c=>podOut(c,t):null});outline(c,PA,u,a);return;}
  if(n===5){pod(c,PA,{open:1,in:c=>podIn(c,t),over:c=>podOut(c,t)});return;}
  const fa=1-sm(t,42.12,42.75),[jp,ja]=jayP(t),J=()=>{const o=t<41.05;shade(c,ja.x,ja.y,ja.s);put(c,jay,'jayden',jp,ja);};
  if(fa>0){pod(c,PA,{open:DO(t),fade:fa,in:t<41.02?c=>{oval(c,ja.x+10,ja.y,50,7,'rgba(120,80,40,.5)');put(c,jay,'jayden',jp,ja);}:null});const g=sm(t,42.05,42.3)*(1-sm(t,42.45,42.9));outline(c,PA,1,g);}
  const MA=n===9?{x:395,y:930,s:.255,dir:1}:{x:395,y:930,s:.255,dir:1},DA={x:n===8?1175:1165,y:938,s:.295,dir:-1};
  if(n!==8)shade(c,MA.x,MA.y,MA.s);if(n!==8)put(c,mate,'mate',mateP(t),MA);if(n!==9){shade(c,DA.x,DA.y,DA.s,-1);}if(t>=41.02)J();if(n!==9)put(c,des,'des',desP(t),DA);else{shade(c,1290,945,.295,-1);}}
// ------------------------------------------------------------------ up the stairs, two at a time, drying his hands
const CLB=[56.7,60.75],STEPS=9;                 // he is on the top step at 61.15
const CY=c=>{const k=c/STEPS;return{s:mix(.17,.50,Math.pow(Math.max(0,k),1.25)),x:mix(1232,1190,k),y:mix(792,962,Math.pow(Math.max(0,k),1.15))};};
function semF(t,ph0){const [o,w]=ph0===undefined?V.lip('semm',t):[0,0];const N=STEPS,ph=ph0??cl((t-CLB[0])/(CLB[1]-CLB[0])*N,0,N+1),i=Math.min(N,Math.floor(ph)),u=ph-i,done=ph>=N+1,left=i%2===0;
  // where each foot is: it stays on its step until it goes up two, past the other one
  const lev=k=>Math.max(0,Math.min(N,k)),sw=cl(u/.86),e=sw*sw*(3-2*sw),fm=done?N:mix(lev(i-1),lev(i+1),e),fs=lev(i),bodyC=Math.min(N,Math.max(0,ph-.5+.12*sin((ph)*2*Math.PI)/6)),c0=ph>N-.5?mix(N-1,N,sm(ph,N-.6,N+.8)):bodyC,a=CY(ph<=N-.5?bodyC:N-Math.pow(1-cl((ph-N+.5)/1.5),1.5));
  const hop=done?0:sin(Math.PI*sw)*.55,li=(f,h)=>(a.y-CY(f).y)/a.s/162+h,lift={};lift[left?'L':'R']=li(fm,hop);lift[left?'R':'L']=li(fs,0);
  const amp=1-sm(ph,N+.2,N+1),b=sin(t*2.6),rub=sin(t*8.6),bob=done?0:cos(ph*2*Math.PI);
  const p={x:(left?1:-1)*amp*9*sin(Math.PI*u),y:amp*(5+7*bob),hip:0,chest:(left?1.6:-1.6)*amp*sin(Math.PI*u)+.4*b,sh:amp*3*(1-bob)+1.5*b,head:trk(4,[[60.9,.4,0],[62,.5,2]])(t)+(left?-1:1)*amp*1.2*sin(Math.PI*u),hair:amp*2.5*sin(ph*2*Math.PI-1),coat:(left?1:-1)*amp*.5*sin(2*Math.PI*u),coaty:amp*.9*sin(2*Math.PI*u-.8),lift,cloth:rub,armN:{u:2.4*rub,f:6.5*rub,h:5*sin(t*8.6-1)},armF:{u:-2*sin(t*8.6+.5),f:-6*sin(t*8.6+.5),h:-9*sin(t*8.6-.7)},face:{open:o,wide:w,smile:-.1,brow:trk(.1,[[61.0,.4,.55]])(t),worry:.35,lid:Math.max(.12,blink(t,[58.3,59.9,61.6])),gaze:looks([[57,0,.9],[58.2,.3,.1],[59.0,0,.9],[60.6,.55,.1],[61.5,.5,.35]])(t)}};return[p,a,mix(CY(fs).y,CY(fm).y,done?1:sm(u,.7,1)),left];}
function flame(c,t,x,y,s,k=1){const f=.5+.3*sin(t*9.1)+.2*sin(t*14.7+1);c.fillStyle=`rgba(255,220,140,${(.10+.07*f)*k})`;c.beginPath();c.ellipse(x-20*s,y,(150+8*f)*s,(200+9*f)*s,0,0,7);c.fill();const dx=3*sin(t*7.3)*s,h=(42+9*f)*s;c.fillStyle='#ffd873';c.beginPath();c.moveTo(x-11*s,y+14*s);c.bezierCurveTo(x-18*s,y-10*s,x-4*s+dx,y-14*s,x+dx,y+14*s-h);c.bezierCurveTo(x+7*s+dx,y-14*s,x+18*s,y-10*s,x+11*s,y+14*s);c.fill();c.fillStyle='#fff6d8';c.beginPath();c.moveTo(x-5*s,y+14*s);c.bezierCurveTo(x-9*s,y,x-1*s+dx*.6,y,x+dx*.6,y+14*s-h*.55);c.bezierCurveTo(x+3*s+dx*.6,y,x+9*s,y,x+5*s,y+14*s);c.fill();}
const DIM=(k)=>{const f=(1-k);const T=S.tinter([mix(.955,.56,f),mix(.945,.62,f),mix(.925,.76,f)]);return T;};const DM=[];for(let i=0;i<=12;i++)DM.push(DIM(i/12));
function stairs(c,t,o={}){cam(c,...(o.v||[1098,585,1.19]));ST.layer(c);flame(c,t,425,272,1);const [p,a,sy]=semF(o.t??t,o.ph);if(o.face)Object.assign(p.face,o.face);
  const k=sm(a.s,.17,.42);oval(c,a.x+22*a.s,sy-4*a.s,235*a.s,34*a.s,SH);semf.tint=DM[Math.round(k*12)];semf.draw(c,p,q=>[a.x+(q[0]-990)*a.s,a.y+(q[1]-1395)*a.s],a.s);motes(c,t,10,300,1700,200,900);if(o.ph===undefined)caption(c,'Doctor Ignaz Semmelweis','',sm(t,59.6,60.0));}
// ------------------------------------------------------------------ down on the floor with them
function semP(t){const [o,w]=V.lip('semm',t),e=em(V,'semm',t),b=sin(t*1.5+2);
  const p={x:0,y:0,hip:0,chest:.5*b+e*1.6+trk(0,[[65.2,.6,4.5],[67.7,.6,2],[69.35,.6,-3],[70.9,.4,1],[72.1,.5,-1.5],[73.5,.7,3],[75.0,.5,.5],[76.45,.55,5],[78.7,.6,2],[79.7,.4,-5],[81.0,.5,-3],[82.3,.8,2]])(t),sh:2*b+3*e+trk(0,[[65.2,.4,4],[68.2,.5,9],[69.3,.6,-6],[70.7,.3,10],[71.3,.6,0],[72.9,.5,10],[73.7,.7,-7],[76.4,.4,5],[78.6,.7,-4],[79.7,.3,7],[81.0,.6,0],[82.6,.8,-9]])(t),head:1.2*sin(t*.7)-e*2.6+trk(-1,[[65.2,.4,5],[67.6,.4,-1],[69.35,.45,8],[70.75,.32,-4],[72.0,.45,2],[73.4,.5,11],[74.6,.4,2],[75.9,.4,7],[76.55,.35,-2],[78.8,.5,6],[79.72,.3,-12],[82.0,.5,-7],[82.8,.5,3]])(t),hair:.8*b,armN:{u:.8*b,f:-1.2*b},armF:{v:'c',u:.8*b+trk(0,[[70.7,.35,-4],[71.6,.6,0],[76.4,.5,-7],[78.7,.8,0],[81.0,.5,-4],[82.6,.8,0]])(t),f:-1*b+trk(0,[[70.7,.35,-9],[71.6,.6,0],[76.4,.5,-16],[78.7,.8,0],[81.0,.5,-9],[82.6,.8,0]])(t),h:trk(0,[[76.4,.6,-8],[78.7,.8,0]])(t)},face:{open:o,wide:w,smile:-.1,brow:.2+e*.3,worry:.45,lid:.04,gaze:[.8,.05]}};
  const rb=trk(0,[[73.7,.5,1],[75.4,.6,0]])(t)*sin(t*7);p.armF.f+=rb*2.4;p.armF.u+=rb*1;
  p.face.gaze=looks([[64,.95,0],[67.7,1,-.05],[69.35,.5,.8],[70.7,1,-.05],[73.35,.3,.95],[74.6,1,0],[75.85,.3,.9],[76.55,1,-.05],[78.6,.5,.8],[79.78,.2,-1],[80.9,.25,-1],[82.4,.5,.5],[83.2,.25,-.9]])(t);
  p.face.brow+=trk(0,[[65.4,.3,.35],[69.7,.4,.1],[70.9,.3,.5],[73.8,.5,0],[76.6,.4,.4],[79.78,.25,.8],[82.3,.4,.35]])(t);p.face.worry=trk(.4,[[69.6,.4,.8],[76.5,.5,.6],[79.8,.3,.3],[82.4,.4,.9]])(t);p.face.smile=trk(-.1,[[70.6,.5,.1],[73.6,.5,-.2],[82.9,.5,.35]])(t);p.face.lid=Math.max(trk(.05,[[73.7,.4,.2],[76.5,.3,.05],[79.75,.2,0]])(t),blink(t,[65.2,67.65,69.5,72.9,74.85,77.7,79.74,82.35]));return p;}
// the old nurse has made room for him: she stands back by the doors, behind his shoulder, with her hands together. small, and quiet
function standBy(c,t){const y=775,s=.42*1.39*(y-646)/382.25,b=sin(t*1.3),st=1-sm(t,64.95,65.75),j=trk(0,[[65.02,.6,1,.95]])(t),x=968+17*st;oval(c,x,y-5,34,5,SH);
  X6.nurseStand(c,{x,y:y+3*sin(Math.PI*cl((t-64.95)/.5))*.6,s,dir:1},{loose:1,lean:1.5+.35*b-2*st+trk(0,[[74.4,.9,1.2],[79.9,.6,-.6]])(t),sh:4*b,x:4*sin(t*.6),sway:.25*sin(t*.8)-1.2*st,head:trk(5,[[65.7,.6,2],[68.1,.6,5],[72.3,.6,1],[74.6,.7,6],[79.95,.4,-5],[82.2,.8,4]])(t)+.6*sin(t*.55),arm:mix(-40,-74,j)+.6*b,fore:mix(-34,-66,j)+.8*b,hand:mix(-14,-30,j),cheek:mix(0,9,j)+.8*b,
    face:{smile:trk(-.1,[[66,.8,.15],[76.6,.8,-.25],[82.5,.8,.2]])(t),brow:.45,worry:trk(.5,[[75.5,.8,.8],[82.5,.8,.5]])(t),lid:Math.max(.08,blink(t,[66.1,69.0,71.6,74.9,78.0,80.1,82.7])),gaze:looks([[64,.7,.5],[65.6,.9,.15],[68.1,1,.05],[69.9,.8,.3],[72.3,1,.05],[74.3,.75,.35],[79.95,.5,-.75],[81.1,.8,.25]])(t)}});}
function floor2(c,t){const V_=t<73.9?0:t<79.45?1:2;const Z=[[.86,196],[1.0,20],[.86,196]][V_],s=Z[0],ox=[150,-90,150][V_],oy=1080-1068*s;
  cam(c,...[[1236,668,2.05],[1262,676,2.5],[1236,668,2.05]][V_]);Y.draw(c,t,{mins:223+(t-60)/60});standBy(c,t);c.setTransform(1,0,0,1,0,0);
  const at={x:ox+(1720-35)*s,y:oy+1330*s,s};flat(c,[[200,1010],[500,960],[1080,985],[1120,1050],[900,1090],[300,1090]].map(q=>[ox+q[0]*s,oy+q[1]*s]),SH);annaShade(c,at);anna.draw(c,annaP(t),annaT(at),s);semm.draw(c,semP(t),q=>[ox+q[0]*s,oy+q[1]*s],s);}
// looking out of the copper door from the inside: its rim around the picture
const {Path2D}=require('@napi-rs/canvas');function rim(c,dx){const R=(x0,y0,x1,y1,r)=>{c.moveTo(x0+r,y0);c.lineTo(x1-r,y0);c.quadraticCurveTo(x1,y0,x1,y0+r);c.lineTo(x1,y1);c.lineTo(x0,y1);c.lineTo(x0,y0+r);c.quadraticCurveTo(x0,y0,x0+r,y0);c.closePath();};c.save();c.translate(dx,0);
  const ring=(q,col)=>{c.fillStyle=col;c.beginPath();c.rect(-200,-200,2500,1500);R(q[0],q[1],q[2],1500,q[3]);c.fill('evenodd');};ring([150,74,1852,330],'#1a1512');ring([143,67,1859,334],'#8f4f33');ring([118,44,1884,346],'#1a1512');ring([114,40,1888,348],'#b3683f');ring([60,-14,1942,372],'#7a412b');
  const riv=(x,y)=>{c.fillStyle='#1a1512';c.beginPath();c.arc(x,y,15,0,7);c.fill();c.fillStyle='#c98256';c.beginPath();c.arc(x,y,11.5,0,7);c.fill();c.fillStyle='#e7ab78';c.beginPath();c.arc(x-3.5,y-3.5,4.5,0,7);c.fill();};for(let y=420;y<1100;y+=205){riv(86,y);riv(1916,y);}for(let x=520;x<1600;x+=235)riv(x,13);riv(190,130);riv(1812,130);c.restore();}
// ------------------------------------------------------------------ title
function title(c,t){cam(c,1182,648,2.55);Y.draw(c,t,{mins:220+(t-10)/60});c.setTransform(1,0,0,1,0,0);c.fillStyle=`rgba(18,14,16,${.18+.50*sm(t,34.9,35.8)})`;c.fillRect(0,0,1920,1080);const T=(s,y,z,col,a)=>{if(a<=0)return;c.globalAlpha=a;c.font=`${z}px Fell`;c.textAlign='center';c.textBaseline='alphabetic';c.fillStyle='rgba(12,9,10,.55)';c.fillText(s,964,y+5);c.fillStyle=col;c.fillText(s,960,y);c.globalAlpha=1;c.textAlign='left';};
  T('Des & Mate',500,60,'#f0be6e',sm(t,35.3,35.65));T('THE BEST DOCTOR',650,140,'#f3ead6',sm(t,35.72,36.0));T('IN VIENNA',800,140,'#f3ead6',sm(t,36.3,36.6));}
// ------------------------------------------------------------------ the picture
const CLK=t=>220+t/60;
function frame(c,t){const n=shot(t);c.setTransform(1,0,0,1,0,0);
  if(n===0){cam(c,960,540,1);Y.draw(c,t,{mins:CLK(t)});pair(c,t,{x:1812,y:1016,s:.262});motes(c,t,22,300,1500,250,900);const k=1-sm(t,.25,1.25);if(k>0){c.setTransform(1,0,0,1,0,0);c.fillStyle=`rgba(8,6,6,${k})`;c.fillRect(0,0,1920,1080);}return;}
  if(n===1||n===10||n===12){const L=n!==1;cam(c,L?1100:1068,L?668:672,L?1.75:1.62);Y.draw(c,t,{mins:CLK(t)});c.setTransform(1,0,0,1,0,0);pair(c,t,{x:1846,y:1118,s:.75});return;}
  if(n===2){const u=sm(t,11.5,12.6);cam(c,mix(1010,962,u),mix(690,694,u),mix(2.2,2.75,u));Y.draw(c,t,{mins:CLK(t)});c.setTransform(1,0,0,1,0,0);pair(c,t,{x:mix(1880,1960,u),y:mix(1200,1262,u),s:mix(.80,.90,u)});return;}
  if(n===3){const u=sm(t,16.9,18.1);cam(c,mix(760,725,u),mix(560,520,u),mix(1.35,1.62,u));wallScene(c,t,n);return;}
  if(n===4){const u=sm(t,24.15,24.95);cam(c,mix(1012,1052,u),668,2.3);Y.draw(c,t,{mins:CLK(t)});c.setTransform(1,0,0,1,0,0);rim(c,mix(0,-46,u));put(c,mate,'mate',mateP(t),{x:mix(488,424,u),y:1690,s:.78,dir:1});return;}
  if(n===5){cam(c,708,478,2.2);wallScene(c,t,n);return;}
  if(n===6)return title(c,t);
  if(n===7){cam(c,800,600,1.36);return wallScene(c,t,n);}
  if(n===8){cam(c,1010,640,2.05);return wallScene(c,t,n);}
  if(n===9){cam(c,690,650,1.95);return wallScene(c,t,n);}
  if(n===11)return stairs(c,t);
  return floor2(c,t);}
module.exports={END,frame,C,stairs,riser};
if(require.main===module)S.run(module.exports);
