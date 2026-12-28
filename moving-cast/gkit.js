// shared by Episode 2 scenes 11 to 14: Mate's hand round a glass, a glass with real water in it, the kettle, steam, cards
const S=require('./stage');const {cl,mix,sm,rot,sin,cos,R}=S;const {GlobalFonts}=require('@napi-rs/canvas');GlobalFonts.registerFromPath(__dirname+'/art/kalam-latin-400-normal.ttf','S12');GlobalFonts.registerFromPath(__dirname+'/art/kalam-latin-700-normal.ttf','S12');
const GL={x:914,top:719,bot:899,r0:50,r1:38};      // the glass in Mate's hand, in her drawing's points
// keep the part of a polygon that is under a level line (y grows downwards)
const under=(Q,y)=>{const o=[];Q.forEach((p,i)=>{const q=Q[(i+1)%Q.length],a=p[1]>=y,b=q[1]>=y;if(a)o.push(p);if(a!==b){const u=(y-p[1])/(q[1]-p[1]);o.push([mix(p[0],q[0],u),y]);}});return o;};
const area=Q=>Math.abs(Q.reduce((s,p,i)=>{const q=Q[(i+1)%Q.length];return s+p[0]*q[1]-q[0]*p[1];},0))/2;
// W: the glass's own points (as GL) to the page. full 0..1. extra(level y on the page) draws something inside
function glass(c,W,s,full,o={}){const g=GL,E=(y,r,ry,a0=0,a1=360,n=22)=>{const e=[];for(let i=0;i<=n;i++){const a=(a0+(a1-a0)*i/n)*R;e.push(W(g.x+r*cos(a),y+ry*sin(a)));}return e;};
  const P=(Q,f)=>{c.fillStyle=f;c.beginPath();Q.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.closePath();c.fill();},L=(Q,w,col)=>{c.strokeStyle=col;c.lineWidth=w*s;c.lineCap=c.lineJoin='round';c.beginPath();Q.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.stroke();};
  const body=[W(g.x-g.r0,g.top),...E(g.bot-4,g.r1,13,180,0),W(g.x+g.r0,g.top)],inn=[W(g.x-g.r0+6,g.top+4),...E(g.bot-18,g.r1-5,10,180,0),W(g.x+g.r0-6,g.top+4)];
  P(body.concat(E(g.top,g.r0,17,0,-180)),'rgba(214,236,244,.38)');
  if(full>.01){const A=area(inn)*full*.86;let a=Math.min(...inn.map(q=>q[1])),b=Math.max(...inn.map(q=>q[1]));for(let i=0;i<22;i++){const m=(a+b)/2;area(under(inn,m))>A?a=m:b=m;}const w=under(inn,(a+b)/2);if(w.length>2){P(w,'rgba(132,200,222,.78)');const xs=w.filter(q=>Math.abs(q[1]-(a+b)/2)<.6).map(q=>q[0]);if(xs.length>1){const x0=Math.min(...xs),x1=Math.max(...xs);c.fillStyle='rgba(190,230,240,.95)';c.beginPath();c.ellipse((x0+x1)/2,(a+b)/2,(x1-x0)/2,Math.max(1,(x1-x0)*.13),0,0,7);c.fill();c.lineWidth=2*s;c.strokeStyle='#4d8296';c.stroke();}}if(o.extra)o.extra((a+b)/2);}
  L([W(g.x-g.r0+16,g.top+26),W(g.x-g.r1+12,g.bot-34)],7,'rgba(255,255,255,.75)');
  L(E(g.top,g.r0,17),4.4,'#38596a');L([W(g.x-g.r0,g.top),...E(g.bot-4,g.r1,13,180,0),W(g.x+g.r0,g.top)],5.4,'#2b4653');L(E(g.bot-20,g.r1-4,10,180,0),2.6,'#5f8fa3');}
// Mate with the glass: armF v:'glass', w: where her wrist is, h: tilt. p.glass={full}
function mateG(){const d=S.CAST.mate,B=new S.Biped({...d,art:'mateglass',arms:{...d.arms,glass:{E:[715,985],W:[852,895],ew:22,parts:[['armGl']]}}});
  B.arms=function(k,front){S.Biped.prototype.arms.call(this,k,front);if(k==='F'&&!front&&(this.p.armF||{}).v==='glass'){const H=this.arm.F.hand,g=this.p.glass||{};if(g.full!==undefined)glass(this.c,(x,y)=>this.T(H(x,y)),this.s,g.full,g);this.part('fingGl',H);this.part('thumbGl',H);}return this;};return B;}
// the kettle standing at (x,y). open: no lid. lid: how far the lid lifts
const KF=new S.Fig('desl'),KB=[876,1366],LID=[[786,1086],[962,1086],[964,1150],[948,1160],[912,1167],[840,1167],[802,1160],[784,1150]];
function kettle(c,x,y,s,o={}){const a=o.a||0,T=q=>{const r=rot(q,KB,a);return[x+(r[0]-KB[0])*s,y+(r[1]-KB[1])*s];},I=(x,y)=>[x,y];KF.set(c,T,s);
  const lidOut=f=>{c.save();c.beginPath();c.rect(-9999,-9999,29999,29999);LID.forEach((q,i)=>{const v=T(q);i?c.lineTo(...v):c.moveTo(...v);});c.closePath();c.clip('evenodd');f();c.restore();};
  if(!o.open&&!o.lid)KF.part('kettle',I);else{lidOut(()=>KF.part('kettle',I));const E=[];for(let i=0;i<30;i++){const u=i/30*2*Math.PI;E.push([875+84*cos(u),1152+17*sin(u)]);}KF.poly(E,I,'#0f2f36');if(o.level){KF.within(E,I,()=>{const w=E.map(([x,y])=>[875+(x-875)*.86,1156+(y-1152)*.7]);KF.poly(w,I,'#4f97a8');});}KF.line(E.concat([E[0]]),I,7);if(!o.open)lid(c,x,y,s,a,o.lid);}
  return{T,spout:T([1080,1150]),mouth:T([875,1150])};}
function lid(c,x,y,s,a=0,up=0){const T=q=>{const r=rot([q[0],q[1]-up],KB,a);return[x+(r[0]-KB[0])*s,y+(r[1]-KB[1])*s];},I=(x,y)=>[x,y];KF.set(c,T,s);KF.within(LID,I,()=>KF.part('kettle',I));KF.line([[792,1150],[806,1158],[842,1164],[910,1164],[944,1157],[956,1149]],I,7);}
// steam: one flat cloud made of puffs that grow, drift and shrink away. k 0..1 how hard it comes
function steam(c,t,x,y,k,o={}){if(k<=.01)return;const n=o.n||15,L=o.life||2.4,s=o.s||1,vx=o.vx??46,vy=o.vy??-88,Q=[];for(let i=0;i<n;i++){const ph=i/n*L,j=Math.floor((t+ph)/L),u=((t+ph)%L)/L,r=Math.sin(j*37.7+i*91.3)*.5+.5,on=cl((k-.15*r)*1.4);if(on<=0)continue;const g=sm(u,0,.42)*(1-sm(u,.55,1)),q=(3+30*g*(.45+.9*r))*s*(.5+.6*k)*(.4+.6*on);Q.push([x+(vx*L*u*(.6+.4*(1-u))+sin(i*2.4+t*.5)*34*u)*s*(.6+.5*k),y+vy*L*u*s*(.55+.6*k)*(1-.22*u),q*(1-sm(u,.86,1))]);}
  for(const [dx,f]of[[0,'rgba('+(o.col||'255,246,236')+','+(o.a||.6)+')'],[1,'rgba(255,255,255,'+(o.a||.6)*.55+')']]){c.fillStyle=f;c.beginPath();for(const [X,Y,q]of Q){const w=dx?q*.62:q;if(w<.6)continue;c.moveTo(X-(dx?q*.22:0)+w,Y-(dx?q*.25:0));c.ellipse(X-(dx?q*.22:0),Y-(dx?q*.25:0),w,w*.86,0,0,2*Math.PI);}c.fill();}}
function jet(c,t,x,y,k,s=1,ang=-38){if(k<=.02)return;const a=ang*R,l=(54+5*sin(t*31))*k*s,w=10*s*k;c.fillStyle='rgba(255,250,242,.85)';c.beginPath();c.moveTo(x,y);const n=[-sin(a),cos(a)],e=[x+cos(a)*l,y+sin(a)*l];c.quadraticCurveTo(x+cos(a)*l*.5+n[0]*w*.5,y+sin(a)*l*.5+n[1]*w*.5,e[0]+n[0]*w,e[1]+n[1]*w);c.quadraticCurveTo(e[0]+cos(a)*w*1.3,e[1]+sin(a)*w*1.3,e[0]-n[0]*w,e[1]-n[1]*w);c.quadraticCurveTo(x+cos(a)*l*.5-n[0]*w*.5,y+sin(a)*l*.5-n[1]*w*.5,x,y);c.fill();}
// flat shadow on the ground, falling to the left
function shadowL(c,x,y,w,len,col){c.save();c.transform(-1,0,0,1,2*x,0);S.shadow(c,x,y,w,len,col);c.restore();}
// words on black, or over a picture
function card(c,t,END,L,o={}){if(!o.over){c.setTransform(1,0,0,1,0,0);c.fillStyle='#0d0a09';c.fillRect(0,0,1920,1080);}c.textAlign='center';for(const [t0,y,size,txt,bold,t1]of L){c.globalAlpha=cl((t-t0)/.4)*(1-cl((t-(t1??END)+.45)/.4));c.font=(bold?'700 ':'400 ')+size+'px S12';if(o.over){c.lineJoin='round';c.lineWidth=size*.2;c.strokeStyle='rgba(13,10,9,.92)';c.strokeText(txt,960,y);}c.fillStyle='#f3e6c9';c.fillText(txt,960,y);c.globalAlpha=1;}c.textAlign='left';}
// the far arm hanging or resting with the back of the hand showing: the near arm's drawing, moved to the far shoulder. v:'rest'
function rest(B,o={}){const J=B.J,a=B.cfg.arms.armN,d=[J.SF[0]-J.SN[0],J.SF[1]-J.SN[1]],mv=Q=>Q.map(q=>q.map(([x,y])=>[x+d[0],Math.max(y+d[1],J.SF[1]+(o.cut??105))])),P=B.D.parts.armN;B.D.parts.armRest={sil:mv(P.sil),cols:P.cols.map(([c,Q])=>[c,mv(Q)])};B.cfg={...B.cfg,arms:{...B.cfg.arms,rest:{...a,E:[a.E[0]+d[0],a.E[1]+d[1]],W:[a.W[0]+d[0],a.W[1]+d[1]],parts:[['armRest']]}}};return B;}
// like gest, but the arm hangs with the back of the hand showing. b: where it rests
const gestR=(B,g,v,T=[0,0,0],b=[84,82,84],at=.42)=>S.dirs(B,'F',g>at?v:'rest',mix(b[0],T[0],g),mix(b[1],T[1],g),mix(b[2],T[2],g));
module.exports={rest,gestR,GL,glass,mateG,kettle,lid,steam,jet,shadowL,card,KF,under,area};
