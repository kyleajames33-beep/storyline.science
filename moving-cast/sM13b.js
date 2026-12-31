// Episode 3, scene 13, second shot: "The box" (5.2 to 14.4). The nurse's two hands and the box of tablets, thirty-one years later. The whole episode leans on this picture: nothing else moves but dust in the light
const S=require('./stage'),{pbox}=require('./pbox');const {cl,mix,sm,rot,sin,cos}=S,T=S.trk;
const H=new S.Fig('handsnurse');H.tint=S.tinter([.985,.96,.90]);const tint=S.tinter([.99,.965,.91]);
const A=5.2;
function wall(c,t){c.setTransform(1,0,0,1,0,0);c.fillStyle='#6f7350';c.fillRect(0,0,1920,1080);
 // morning light through the window she stands at, on the wall behind
 c.save();c.fillStyle='#8f8f62';for(const [x,w]of[[250,520],[830,520]])for(const [y,h]of[[-60,470],[470,470]]){const k=.42;c.beginPath();c.moveTo(x+(y)*k*.0+y*.22,y);c.lineTo(x+w+y*.22,y-60);c.lineTo(x+w+(y+h)*.22,y+h-60);c.lineTo(x+(y+h)*.22,y+h);c.closePath();c.fill();}c.restore();}
const MO=Array.from({length:34},(_,i)=>({x:(i*397)%1500+260,y:(i*211)%980,r:1.6+((i*7)%5)*.62,s:.5+((i*13)%7)/9,p:i*1.7}));
function motes(c,t,a){c.fillStyle=`rgba(255,246,214,${a})`;for(const m of MO){const x=m.x+34*sin(t*.23*m.s+m.p)+t*5*m.s,y=((m.y+t*8*m.s)%1080);c.beginPath();c.arc(x,y,m.r,0,7);c.fill();}}
// hands: side -1 left, 1 right. they carry the box, loosen while it rolls over, and hold it again
function hand(c,sd,q,part){const {x,y,k,open,rock}=q;c.save();const TT=p=>{const r=rot(p,[330,560],rock),X=r[0]-836-open,Y=r[1]-360;return[x+(sd<0?X:-X)*k,y+Y*k];};H.set(c,TT,k);
 if(part==='back'){// four fingers go on behind the box
  const F=[[118,182],[182,256],[256,336],[336,440]];for(const [a,b]of F){const m=(a+b)/2,h=(b-a)/2-1;c.beginPath();for(let i=0;i<=10;i++){const u=-Math.PI/2+Math.PI*i/10,p=TT([384+34*cos(u),m+h*sin(u)]);i?c.lineTo(...p):(()=>{const s=TT([296,m-h]);c.moveTo(...s);c.lineTo(...p);})();}{const s=TT([296,m+h]);c.lineTo(...s);}c.fillStyle=H.tint('#eaa27a');c.fill();c.strokeStyle=H.tint('#17110e');c.lineWidth=9*k;c.lineJoin='round';c.stroke();}H.part('fingers',(a,b)=>[a,b]);}
 else{// the sleeve goes on out of the picture
  const P=[[6,812],[-420,1168],[-420,1500],[0,1500],[196,936],[120,860]].map(TT);c.beginPath();P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();c.fillStyle=H.tint('#fef5ea');c.fill();const L=[[196,930],[0,1430],[-120,1500],[120,1000]].map(TT);c.beginPath();L.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();c.fillStyle=H.tint('#e6d5c5');c.fill();c.strokeStyle=H.tint('#17110e');c.lineWidth=9.4*k;c.lineCap='round';for(const l of[[[4,813],[-420,1168]],[[193,934],[-10,1460]]]){c.beginPath();c.moveTo(...TT(l[0]));c.lineTo(...TT(l[1]));c.stroke();}
  H.part('hand',(a,b)=>[a,b]);}c.restore();}
// she turns it over, end over end between her two hands, and it comes closer to her eyes while she does it. then nothing. her thumb goes to the seal and stops
const FL=t=>sm(t,10.12,10.70),TH=T(0,[[12.05,.7,1,.97]]);
function frame(c,t){wall(c,t);motes(c,t,.34);const flip=cl(FL(t)),z=mix(1,1.26,sm(t,10.2,10.86)),mid=sin(flip*Math.PI);
 c.setTransform(z,0,0,z,mix(0,960-1.26*1060,(z-1)/.26),mix(0,540-1.26*520,(z-1)/.26));
 const up=T(620,[[A+.02,.62,0,.86]])(t),br=3.2*sin(t*1.25),th=TH(t),y=520+up+br-20*mid,x=960+2*sin(t*.7),a=-1.2+.5*sin(t*.6)+3*mid;
 const k=1.05,qL={x,y:y-54*mid,k,open:34*mid,rock:-11*mid},qR={x,y:y+46*mid,k,open:34*mid,rock:12*mid+1.6*th};hand(c,-1,qL,'back');hand(c,1,qR,'back');
 pbox(c,{x,y:y+4,w:1090,a,flip,axis:'x',old:1},tint);
 dust(c,t,x,y+4,a,flip);
 hand(c,-1,qL,'front');hand(c,1,qR,'front');puff(c,t,x,y);
 motes(c,t+7,.22);}
// she blows on it once: the dust of thirty-one years comes off the words, from the near edge up and away
const B0=7.62,front=t=>{const u=cl((t-B0)/.75);return 1150*(1-(1-u)*(1-u));};
function dust(c,t,x,y,a,flip){const r=front(t);if(flip>.02||r>=1149)return;c.save();c.translate(x,y);c.rotate(a*Math.PI/180);c.beginPath();c.rect(-528,-300,1056,600);if(r>0){for(let i=0;i<=40;i++){const g=Math.PI+Math.PI*i/40,k=r*(1+.045*sin(i*1.9)+.03*sin(i*4.3));const q=[k*cos(g),470+k*sin(g)*.92];i?c.lineTo(...q):c.moveTo(...q);}c.closePath();}c.clip('evenodd');c.fillStyle='rgba(168,150,116,.42)';c.fillRect(-528,-300,1056,600);c.restore();}
const PF=Array.from({length:46},(_,i)=>({g:-Math.PI/2+((i*37%46)/46-.5)*2.3,r:200+((i*53)%40)*13,s:.7+((i*29)%10)/14,z:5+((i*17)%7)*2.6,d:((i*13)%9)*.018}));
function puff(c,t,x,y){for(const p of PF){const t0=B0+.04+p.r/1500+p.d,u=t-t0;if(u<0||u>1.9)continue;const k=p.r+260*p.s*(1-Math.exp(-u*3.2)),X=x+k*cos(p.g)+16*sin(u*3+p.r),Y=y+470+k*sin(p.g)*.95+u*u*26;c.globalAlpha=.62*(1-u/1.9)*Math.min(1,u*14);c.fillStyle='#cdbd97';c.beginPath();c.arc(X,Y,p.z*(1+u*.9),0,7);c.fill();}c.globalAlpha=1;}
module.exports={frame,END:14.4};if(require.main===module)S.run(module.exports);
