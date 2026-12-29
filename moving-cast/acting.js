// how each of the four stands, breathes, blinks, chews and moves their mouth when they talk. scenes add gestures on top
module.exports=(S,V,o={})=>{const {trk,blink,stand,cl,sm,mix,sin,cos,dirs,gest}=S;const T=trk,des=o.des||S.make('des'),jay=S.make('jayden'),semm=S.make('semm'),mate=S.make('mate');S.SOLE.semm=1945;S.MID.semm=470;S.SOLE.desback=1690;S.MID.desback=585;
const {sand:SAND,crew}=require('./crewacts');
const TI=S.tinter(o.light||[.93,.93,.90]);for(const f of[des,jay,semm,mate])f.tint=TI;
const br=(t,p=0,k=1)=>sin(t*1.6+p)*k,nod=(w,t)=>{const a=V.lip(w,t),b=V.lip(w,t-.12);return a[0]*.6+b[0]*.4;};
// blinks for a whole scene, never two people at once
const BL=(seed,END)=>{const a=[];let x=.9+seed*.83;while(x<END){a.push(x);x+=2.3+1.5*Math.abs(Math.sin(x*3.7+seed));}return a;};const E=V.END||60,bD=BL(1,E),bS=BL(2.3,E),bJ=BL(3.4,E),bM=BL(4.6,E);
const BITES=o.bites||[],biteT=t=>BITES.reduce((m,b)=>Math.max(m,sm(t,b-.55,b-.05)*(1-sm(t,b+.12,b+.6))),0),chew=t=>BITES.reduce((m,b)=>Math.max(m,sm(t,b+.2,b+.45)*(1-sm(t,b+1.9,b+2.4))),0)*(1-V.on('des',t));
const A={des,jay,semm,mate,TI,br,T,V,crew,
 // g.near: the sandwich hangs in his near hand and the far one is free
 desP(t,g={}){const q=V.lip('des',t),up=biteT(t),ch=chew(t),a=t*2*Math.PI*1.7;const p={x:0,y:0,hip:-1,chest:2+br(t,1,.5),sh:br(t,1,2),head:1-nod('des',t)*3,legs:stand(des,{f:14,n:-10}),armN:{u:-2,f:-8,h:-6},armF:g.empty?{u:16,f:88,h:92}:g.near?{v:'hang',u:br(t,1,.25),f:br(t,1,.6),h:br(t,1,.6)}:SAND(des,up,g.low?g.low(t):0,t)};if(g.near)p.armN={v:'sandLow',u:br(t,1,.3),f:br(t,1,.7),h:br(t,1,.7)};   // g.low(t) 1 = the sandwich sinks, he has lost his appetite

   p.face={open:Math.max(q[0]*30,up>.5?26*sm(up,.5,.9):0),wide:q[1],jaw:q[0]*16+(up>.5?24*sm(up,.5,.9):0)+ch*(4-4*cos(a)),chew:ch*sin(a),bulge:ch*.8,tash:ch*1.4*sin(a+.6),smile:.45,brow:.2,worry:0,lid:Math.max(.04,blink(t,bD)),gaze:[.8,.05]};return p;},
 semmP(t){const q=V.lip('semm',t);return{x:0,y:0,hip:0,chest:2+br(t,2,.5),sh:br(t,2,2),head:-nod('semm',t)*3,legs:stand(semm,{f:8,n:-4}),armN:{u:br(t,2,.5),f:0},armF:{u:0,f:0},face:{open:q[0],wide:q[1],smile:-.1,lid:Math.max(.02,blink(t,bS)),gaze:[.8,.05],brow:.1,worry:.2},coat:0};},
 jayP(t){const q=V.lip('jay',t);return{x:0,y:0,hip:0,chest:2+br(t,.4,.6),sh:br(t,.4,2),head:-nod('jay',t)*3,legs:stand(jay,{f:6,n:-6}),armN:{u:4+br(t,.5,.6),f:-6,h:-4},armF:{u:40,f:94,h:98},face:{open:q[0],wide:q[1],smile:.02,lid:Math.max(.02,blink(t,bJ)),gaze:[.8,0],brow:.15},hair:0};},
 mateP(t,g={}){const k=V.on('mate',t),w=V.lip('mate',t)[0];return{x:0,y:0,chest:2+br(t,3,.6),head:3+2.2*w*sin(t*7.5)-k*2,legs:stand(mate),armN:{v:g.shut?'shut':'book',u:-3,f:-14},armF:{u:6,f:16},lv:{t:t*.8,wind:.7,bloom:.2+.5*k*w,droop:0},face:{gaze:[.8,-.1],lid:Math.max(.05,blink(t,bM)),low:.25*w,big:1}};},
 // a person standing on the floor with a soft flat shadow
 person(c,B,n,p,at){const w=at.s*170,x=at.x+(at.dir||1)*(p.x||0)*at.s;c.fillStyle=o.shade||'rgba(40,30,34,.30)';c.beginPath();c.ellipse(x+14,at.y+2,w*1.15,w*.17,0,0,7);c.fill();c.beginPath();c.ellipse(x+w,at.y-6,w*1.2,w*.11,-.05,0,7);c.fill();S.put(c,B,n,p,at);},
 // move the head, chest, brows, eyes over a scene: K={head:trk,...}
 add(p,t,K){if(K.head)p.head+=K.head(t);if(K.chest)p.chest+=K.chest(t);if(K.hip)p.hip+=K.hip(t);if(K.x)p.x+=K.x(t);if(K.brow)p.face.brow=K.brow(t);if(K.worry)p.face.worry=K.worry(t);if(K.smile)p.face.smile=K.smile(t);if(K.lid)p.face.lid=Math.max(p.face.lid,K.lid(t));if(K.gx)p.face.gaze=[K.gx(t),K.gy?K.gy(t):p.face.gaze[1]];return p;}};
return A;};
