// The typhoid germs of Episode 3: little rods with tails (that is what they really look like), asleep most of the time. "ours" is the violet one with the tuft: the only one the viewer has to follow, from the cave to the spoon
// germ(c,{x,y,L,a,t,seed,ours,wake,look:[x,y],fall,flip})   x,y middle, L length in pixels, a degrees (0 = head to the right), wake 0 asleep .. 1 awake (heavy lids, not impressed; wide:true wide open), fall 0..1 tails stream behind
const K=require('./core');const {cl,mix,sm,sin,cos,R}=K;const INK='#17110e';
const COL=[['#a9c25a','#829a3e','#c9dc80'],['#8fb65e','#698f42','#b3d383'],['#bcc65c','#949c3c','#d8df86']],OURS=['#8f7be0','#6a56b8','#b7a8f2'];
function cap(c,l,w){c.beginPath();c.moveTo(-l+w,-w);c.lineTo(l-w,-w);c.arc(l-w,0,w,-Math.PI/2,Math.PI/2);c.lineTo(-l+w,w);c.arc(-l+w,0,w,Math.PI/2,-Math.PI/2);c.closePath();}
function germ(c,o,tint=v=>v){const t=o.t||0,s=o.seed||0,wk=cl(o.wake||0),L=o.L/2,w=L*.43,br=1+.035*sin(t*1.5+s*2.1)*(1-wk),[col,sh,hi]=(o.ours?OURS:COL[Math.abs(Math.round(s*7))%3]).map(tint),lw=Math.max(2,o.L*.034),f=o.fall||0;
 c.save();c.translate(o.x,o.y);c.rotate((o.a||0)*R);if(o.flip)c.scale(1,-1);c.lineCap=c.lineJoin='round';
 // tails
 const n=5;for(let i=0;i<n;i++){const v=(i/(n-1)-.5)*2,sp=mix(1.1+wk*2.2,6,f),am=mix(.10,.05,f)*L*(1+wk*.5),len=L*(1.05+.28*Math.abs(((i*37+s*11)%5)/5));c.beginPath();for(let k=0;k<=14;k++){const u=k/14,x=-L+w*.35-u*len,y=v*w*(.62+.5*u*(1-f*.7))+am*sin(u*7.5-t*sp*2+i*1.7+s)*u;k?c.lineTo(x,y):c.moveTo(x,y);}c.strokeStyle=tint(INK);c.lineWidth=lw*1.55;c.stroke();c.strokeStyle=col;c.lineWidth=lw*.6;c.stroke();}
 c.scale(1,br);
 // body: one colour, shade below, one light shape
 cap(c,L,w);c.fillStyle=col;c.fill();c.save();cap(c,L,w);c.clip();c.beginPath();c.moveTo(-L,w*.30);c.quadraticCurveTo(0,w*.72,L,w*.12);c.lineTo(L,w*1.2);c.lineTo(-L,w*1.2);c.closePath();c.fillStyle=sh;c.fill();c.beginPath();c.ellipse(-L*.28,-w*.60,L*.34,w*.13,-.04,0,7);c.fillStyle=hi;c.fill();c.restore();cap(c,L,w);c.strokeStyle=tint(INK);c.lineWidth=lw;c.stroke();
 // the tuft of ours
 if(o.ours){for(const [dx,a,k]of[[-.10,-118,1],[.06,-92,1.25],[.22,-64,1]]){const x=L*.42+dx*L,y=-w*.94,b=a+6*sin(t*2+dx*9),q=[x+cos(b*R)*w*.62*k,y+sin(b*R)*w*.62*k];c.beginPath();c.moveTo(x-w*.12,y+w*.06);c.quadraticCurveTo((x+q[0])/2-w*.12,(y+q[1])/2,q[0],q[1]);c.quadraticCurveTo((x+q[0])/2+w*.14,(y+q[1])/2,x+w*.14,y+w*.06);c.closePath();c.fillStyle=col;c.fill();c.lineWidth=lw*.8;c.stroke();}}
 // face
 const g=o.look||[0,0],bl=wk>.5&&((t*1+s*1.3)%3.7)<.12,op=bl?0:wk;for(const [ex,ey,r]of[[L*.40,-w*.10,w*.30],[L*.78,-w*.10,w*.27]]){if(op>.12){c.save();c.beginPath();c.ellipse(ex,ey,r,r*Math.min(1,op*1.1),0,0,7);c.fillStyle='#fffdf6';c.fill();c.save();c.clip();c.beginPath();c.arc(ex+g[0]*r*.42,ey+r*.18+g[1]*r*.3,r*.46,0,7);c.fillStyle=INK;c.fill();{const h=o.wide?-1.2:-.18;c.fillStyle=sh;c.fillRect(ex-r*1.2,ey-r*1.3,r*2.4,r*(1.3+h));c.fillStyle=INK;c.fillRect(ex-r*1.2,ey+r*h-lw*.35,r*2.4,lw*.7);}c.restore();c.strokeStyle=INK;c.lineWidth=lw*.8;c.stroke();c.restore();}else{c.beginPath();c.arc(ex,ey-r*.25,r*.86,.35,Math.PI-.35);c.strokeStyle=INK;c.lineWidth=lw*.95;c.stroke();}}
 {const mx=L*.60,my=w*.42,sn=(1-wk)*(.5+.5*sin(t*1.5+s*2.1));c.beginPath();if(wk<.5){c.ellipse(mx,my,w*.10+w*.05*sn,w*.07+w*.09*sn,0,0,7);c.fillStyle=INK;c.fill();}else{c.moveTo(mx-w*.24,my+w*.02);c.quadraticCurveTo(mx+w*.06,my+w*.16,mx+w*.30,my-w*.12);c.strokeStyle=INK;c.lineWidth=lw*.9;c.stroke();}}
 c.restore();}
module.exports={germ};
if(require.main===module){const cv=K.createCanvas(2200,900),c=cv.getContext('2d');c.fillStyle='#5d7a3a';c.fillRect(0,0,2200,900);[[{}],[{seed:1}],[{seed:2}],[{ours:1}],[{ours:1,wake:.4}],[{ours:1,wake:1,look:[.6,.3]}],[{wake:1,seed:3,look:[-.5,0]}],[{ours:1,fall:1,wake:.3,a:60}]].forEach(([q],i)=>germ(c,{x:330+(i%4)*520,y:240+Math.floor(i/4)*420,L:270,t:1.3,...q}));K.fs.writeFileSync('/tmp/box.jpg',cv.toBuffer('image/jpeg',92));}
