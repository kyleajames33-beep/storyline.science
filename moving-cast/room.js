// Doctor Snow's room, for all of Episode 2. World 1920x1080, cast at office sizes. const R=require('./room').make('night'|'evening'|'day'). day = the opposite wall, fire out, for the copper door
//   R.back(c,t,{map:n bars drawn so far, hide:pump hidden}) walls, plan, fire, lamp -> people behind the table -> R.table(c,{...}) -> things on it -> people in front -> R.air(c,t)
const S=require('./stage'),{Place}=require('./place');const {cl,mix,sm,sin,cos,rot,createCanvas}=S;const {GlobalFonts}=require('@napi-rs/canvas');GlobalFonts.registerFromPath(__dirname+'/art/homemade-apple.ttf','HW');GlobalFonts.registerFromPath(__dirname+'/art/im-fell-double-pica.ttf','FELL');for(const w of[400,700])GlobalFonts.registerFromPath(__dirname+`/art/kalam-latin-${w}-normal.ttf`,'KA');
const INK='#1a1512',HZ=430;
const poly=(c,P,f,s,w)=>{c.beginPath();P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();if(f){c.fillStyle=f;c.fill();}if(s){c.strokeStyle=s;c.lineWidth=w;c.lineJoin='round';c.stroke();}};
const curve=(c,P,close=true)=>{const n=P.length,m=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];c.beginPath();if(close){c.moveTo(...m(P[n-1],P[0]));for(let i=0;i<n;i++)c.quadraticCurveTo(...P[i],...m(P[i],P[(i+1)%n]));c.closePath();}else{c.moveTo(...P[0]);for(let i=1;i<n-1;i++)c.quadraticCurveTo(...P[i],...(i===n-2?P[n-1]:m(P[i],P[i+1])));}};
const line=(c,P,col=INK,w=3,smooth=false)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap=c.lineJoin='round';if(smooth)curve(c,P,false);else{c.beginPath();P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));}c.stroke();};
// how big somebody is when they stand at this height on the floor (1 = office size at y 1004)
const size=y=>(y-HZ)/(1004-HZ);
function still(own,c,key,f){const m=c.getTransform(),k=key+[m.a,m.b,m.e,m.f].map(v=>v.toFixed(3)).join();own.st=own.st||{};let q=own.st[key];if(!q||q.k!==k){if(!q){const cv=createCanvas(c.canvas.width,c.canvas.height);q=own.st[key]={cv,x:cv.getContext('2d')};}q.k=k;q.x.setTransform(1,0,0,1,0,0);q.x.clearRect(0,0,q.cv.width,q.cv.height);q.x.setTransform(m.a,m.b,m.c,m.d,m.e,m.f);f(q.x);}c.save();c.setTransform(1,0,0,1,0,0);c.drawImage(q.cv,0,0);c.restore();}
// ------------------------------------------------------------------ the street plan in its frame. PUMP: where the pump is on the wall
const PUMP=[972,432],AN=-13*S.R,co=cos(AN),si=sin(AN),M=(u,v)=>[PUMP[0]+u*co-v*si,PUMP[1]+u*si+v*co],FRAME=[[668,227],[1252,229],[1254,540],[668,540]];
const US=[-420,-300,-196,-92,64,170,286,392],VS=[-250,-176,-96,0,88,168,250],WU=[9,8,9,9,10,8,9,9],WV=[8,8,9,14,9,8,8];
const h1=(a,b)=>{const z=sin(a*127.1+b*311.7)*43758.5;return z-Math.floor(z);};
function planBase(c){c.save();c.beginPath();FRAME.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();c.clip();
  for(let i=0;i<US.length-1;i++)for(let j=0;j<VS.length-1;j++){const u0=US[i]+WU[i],u1=US[i+1]-WU[i+1],v0=VS[j]+WV[j],v1=VS[j+1]-WV[j+1];poly(c,[M(u0,v0),M(u1,v0),M(u1,v1),M(u0,v1)],'#cdb68c','#6a5138',1.7);
    // houses along both sides of each block
    const n=Math.round((u1-u0)/15),d=(v1-v0)*.36;c.strokeStyle='rgba(92,70,48,.62)';c.lineWidth=1;for(let k=1;k<n;k++){const u=mix(u0,u1,k/n);for(const [a,b]of[[v0,v0+d*(.8+.4*h1(i*9+k,j))],[v1,v1-d*(.8+.4*h1(i*9+k,j+7))]]){const p=M(u,a),q=M(u,b);c.beginPath();c.moveTo(...p);c.lineTo(...q);c.stroke();}}line(c,[M(u0,v0+d),M(u1,v0+d)],'rgba(92,70,48,.5)',1);line(c,[M(u0,v1-d),M(u1,v1-d)],'rgba(92,70,48,.5)',1);}
  const tx=(s,u,v,a,sz)=>{const p=M(u,v);c.save();c.translate(...p);c.rotate(AN+a);c.font=sz+'px FELL';c.fillStyle='#3a2a1e';c.textAlign='center';c.textBaseline='middle';c.fillText(s,0,0);c.restore();};
  tx('B R O A D   S T R E E T',-196,0,0,17);tx('B R O A D   S T R E E T',182,0,0,17);tx('Poland Street',-196,-48,-Math.PI/2,11);tx('Cambridge Street',-92,46,-Math.PI/2,10);tx('Berwick Street',170,48,-Math.PI/2,11);
  // the pump
  spot(c);c.restore();}
function spot(c){c.fillStyle='#efe3c4';c.beginPath();c.arc(...PUMP,11.5,0,7);c.fill();c.strokeStyle='#a5342a';c.lineWidth=2.6;c.stroke();c.fillStyle='#2f6f9a';c.beginPath();c.arc(...PUMP,5.6,0,7);c.fill();}
// one short black line for each person who died, stacked up from their front door. the last ones crowd in round the pump, which stays on top so it can still be found
const BARS=(()=>{const o=[],H=[];for(let k=0;k<26;k++){const s=k%2?1:-1,q=Math.floor(k/2),u=(q%2?1:-1)*(20+Math.floor(q/2)*23)+(s>0?7:0);H.push([u,s]);}const near=H.map(([u])=>Math.exp(-Math.abs(u)/95));let r=1;const rnd=()=>{r=(r*16807)%2147483647;return r/2147483647;};const cnt=H.map(()=>0);for(let n=0;n<120;n++){let b=0,bv=-1;H.forEach(([u],i)=>{const v=near[i]*(.35+rnd())/(1+cnt[i]*.34);if(v>bv){bv=v;b=i;}});const [u,s]=H[b],k=cnt[b]++;o.push([u,s*(17+k*5.4)]);}
  for(let k=0;k<18;k++){const q=(k*7)%18;o.push([(q%3-1)*16.5,(Math.floor(q/3)-2.5)*5.2]);}return o;})();
function bars(c,n){c.save();c.beginPath();FRAME.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();c.clip();c.strokeStyle='#15110f';c.lineCap='butt';c.lineWidth=3.7;for(let i=0;i<Math.min(BARS.length,Math.ceil(n));i++){const f=cl(n-i),[u,v]=BARS[i],j=(h1(i,3)-.5)*1.6,a=M(u-7.5,v+j),b=M(u-7.5+15*f,v-j);c.beginPath();c.moveTo(...a);c.lineTo(...b);c.stroke();}if(n>112)spot(c);c.restore();}
// where the pencil is while bar n is being drawn
const penAt=n=>{const i=Math.min(BARS.length-1,Math.floor(n)),f=cl((n-i)/.8),[u,v]=BARS[i];return M(u-7.5+15*f,v);};
// ------------------------------------------------------------------ fire
function fire(c,t,k=1){const X0=196,X1=318,Y=893,g=.5+.3*sin(t*8.1)+.2*sin(t*13.7+1);c.save();c.beginPath();c.moveTo(193,600);c.lineTo(354,592);c.lineTo(354,884);c.lineTo(193,920);c.closePath();c.clip();
  c.fillStyle='rgba(255,150,50,'+(.10+.07*g)*k+')';c.beginPath();c.ellipse(262,850,120,110,0,0,7);c.fill();
  const T=[[.04,.46,1],[.20,.84,1.15],[.37,.60,1.05],[.53,1,1.3],[.70,.64,1.05],[.85,.80,1.05],[.98,.42,.8]],XM=(X0+X1)/2;
  for(const [col,s,dy]of[['#e2601f',1,0],['#f7941f',.74,3],['#ffd04a',.47,6],['#fff0ae',.22,8]]){c.fillStyle=col;c.beginPath();const V=T.map(([u,hh,w],i)=>{const x=mix(XM+(mix(X0,X1,u)-XM)*(.55+.45*s),mix(X0,X1,u),.3),hg=(112*hh*s+4)*k*(.84+.15*sin(t*(5.1+i*.8)+i*2.1)+.10*sin(t*9.7+i*4)),ln=(8*sin(t*2.7+i*1.7)+5*sin(t*6.1+i))*(.4+.6*s),wd=12.5*w*(s*.5+.5),y=Y+dy-13*u;return{x,hg,ln,wd,y};});
    c.moveTo(V[0].x-V[0].wd-4,Y+16);c.lineTo(V[0].x-V[0].wd,V[0].y);V.forEach((q,i)=>{const n=V[i+1],vy=n?Math.min(q.y,n.y)-Math.min(q.hg,n.hg)*.24:q.y,vx=n?(q.x+q.wd+n.x-n.wd)/2:q.x+q.wd;const lx=i?(V[i-1].x+V[i-1].wd+q.x-q.wd)/2:q.x-q.wd;
      c.bezierCurveTo(lx-q.wd*.55,q.y-q.hg*.46,q.x-q.wd*.25+q.ln*1.5,q.y-q.hg*.62,q.x+q.ln,q.y-q.hg);c.bezierCurveTo(q.x+q.wd*.10+q.ln*1.5,q.y-q.hg*.70,vx+q.wd*.35,q.y-q.hg*.44,vx,vy);});c.lineTo(V[6].x+V[6].wd+4,Y+16);c.closePath();c.fill();}
  // sparks go up
  for(let i=0;i<6;i++){const u=((t*(.42+.08*(i%3))+i*.37)%1),x=214+i*17+9*sin(t*2+i*3)+8*u,y=846-190*u;c.fillStyle='rgba(255,178,70,'+(.85*(1-u)*k)+')';c.beginPath();c.ellipse(x,y,1.7,4.2*(1-u*.6),.3*sin(t*3+i),0,7);c.fill();}c.restore();}
function kettleSteam(c,t,k){if(k<=0)return;c.lineCap='round';for(let i=0;i<5;i++){const u=(t*.42+i/5)%1,x=352+34*u+6*sin(t*2.1+i*2),y=742-88*u;c.fillStyle='rgba(236,232,220,'+(.11*k*sin(u*Math.PI))+')';c.beginPath();c.ellipse(x,y,6+14*u,5+10*u,0,0,7);c.fill();}}
function glow(c,t,k=1){const g=.5+.3*sin(t*8.1)+.2*sin(t*13.7+1);c.fillStyle='rgba(255,160,70,'+(.05+.035*g)*k+')';curve(c,[[200,990],[360,905],[560,900],[820,960],[700,1080],[300,1090]]);c.fill();}
function lamp(c,t,k=1){const f=.5+.3*sin(t*9.1)+.2*sin(t*14.7+1);c.fillStyle='rgba(255,214,120,'+(.06+.04*f)*k+')';c.beginPath();c.arc(1804,322,120+5*f,0,7);c.fill();const x=1803+1.6*sin(t*7.3),h=26+5*f;c.fillStyle='#ffc956';c.beginPath();c.moveTo(1795,352);c.bezierCurveTo(1789,336,x-3,332,x,351-h);c.bezierCurveTo(x+5,332,1818,336,1812,352);c.fill();c.fillStyle='#fff6d8';c.beginPath();c.moveTo(1799,352);c.bezierCurveTo(1796,343,x-1,341,x,353-h*.55);c.bezierCurveTo(x+2,341,1811,343,1808,352);c.fill();}
function motes(c,t,n=14,x0=420,x1=1700,y0=200,y1=880){for(let i=0;i<n;i++){const s=(i*.618)%1,x=x0+((s*(x1-x0)+t*(4+5*s)+14*sin(t*.4+i))%(x1-x0)),y=y0+(((i*.377)%1)*(y1-y0)+14*sin(t*.5+i*2)-t*(2+s*3)+4000)%(y1-y0);c.fillStyle='rgba(255,236,196,'+(.18+.14*sin(t*.9+i*3))+')';c.beginPath();c.arc(x,y,1.3+s*1.2,0,7);c.fill();}}
// light from a window that is behind us: four panes, slanting on the wall and floor
function panes(c,x,y,w,h,col,sk=-.16,t=0){c.fillStyle=col;for(let i=0;i<3;i++)for(let j=0;j<4;j++){const a=x+i*w/3+5,b=x+(i+1)*w/3-5,p=y+j*h/4+5,q=y+(j+1)*h/4-5,s=(X,Y)=>[X+(Y-y)*sk,Y+(X-x)*.05+1.2*sin(t*.3)];poly(c,[s(a,p),s(b,p),s(b,q),s(a,q)],col);}}
// ------------------------------------------------------------------ the table. x0..x1 front edge, everything behind it is hidden from the knees down
const TB={x0:1010,x1:1430,yb:706,yf:742,foot:1022,back:968};
function table(c,o={}){const T=o.tint||(x=>x),q={...TB,...o},{x0,x1,yb,yf,foot,back}=q,in_=18,W=['#66432d','#7b5539','#4c3122','#352218'].map(T);const leg=(x,y0,y1,w,f)=>{poly(c,[[x,y0],[x+w,y0],[x+w-3,y1],[x+3,y1]],f,INK,4.5);};
  c.fillStyle='rgba(22,14,12,.34)';poly(c,[[x0+6,foot-6],[x0+in_+30,back-4],[x1+50,back-10],[x1+70,foot+2],[x0+30,foot+10]],'rgba(22,14,12,.34)');
  leg(x0+34,yf,back,20,W[3]);leg(x1-58,yf,back,20,W[3]);
  leg(x0+8,yf,foot,28,W[0]);leg(x1-36,yf,foot,28,W[0]);poly(c,[[x0+12,yf+44],[x0+20,yf+44],[x0+19,foot-3],[x0+14,foot-3]],W[1]);poly(c,[[x1-32,yf+44],[x1-24,yf+44],[x1-25,foot-3],[x1-30,foot-3]],W[1]);
  poly(c,[[x0+6,yf+6],[x1-6,yf+6],[x1-8,yf+46],[x0+8,yf+46]],W[2],INK,4.5);line(c,[[x0+110,yf+26],[x0+190,yf+28]],W[3],2.5);line(c,[[x1-190,yf+34],[x1-90,yf+32]],W[3],2.5);
  // a drawer with a brass knob
  const m=(x0+x1)/2;poly(c,[[m-62,yf+13],[m+62,yf+13],[m+62,yf+40],[m-62,yf+40]],W[0],INK,3);c.fillStyle=T('#c79a43');c.beginPath();c.arc(m,yf+26,5.5,0,7);c.fill();c.strokeStyle=INK;c.lineWidth=2.4;c.stroke();
  poly(c,[[x0+in_,yb],[x1-in_,yb],[x1+8,yf],[x0-8,yf]],W[1],INK,4.5);poly(c,[[x0-8,yf],[x1+8,yf],[x1+8,yf+11],[x0-8,yf+11]],W[0],INK,4.5);
  c.save();c.beginPath();c.moveTo(x0+in_,yb);c.lineTo(x1-in_,yb);c.lineTo(x1+8,yf);c.lineTo(x0-8,yf);c.clip();for(const [a,b,d]of[[.04,.42,.35],[.5,.92,.28],[.18,.7,.66],[.6,.98,.74]])line(c,[[mix(x0,x1,a),mix(yb,yf,d)],[mix(x0,x1,(a+b)/2),mix(yb,yf,d)+1.5],[mix(x0,x1,b),mix(yb,yf,d)]],W[0],2.4,true);c.restore();}
// things that stand on it. x, y = the middle of their foot, k = size
const at=(x,y,k=1)=>P=>P.map(([a,b])=>[x+a*k,y+b*k]);
const shade=(c,x,y,w)=>{c.fillStyle='rgba(30,18,12,.32)';c.beginPath();c.ellipse(x+w*.35,y,w*1.15,w*.24,0,0,7);c.fill();};
const vessel=(c,P,liq,col,w)=>{curve(c,P);c.fillStyle=glass;c.fill();c.save();c.clip();poly(c,liq,col);c.restore();curve(c,P);c.strokeStyle=INK;c.lineWidth=w;c.stroke();};
const glass='rgba(176,206,200,.42)',shine='rgba(246,252,244,.72)';
function bottle(c,x,y,k=1,o={}){const q=at(x,y,k);shade(c,x,y,22*k);vessel(c,q([[-17,0],[17,0],[20,-6],[19,-50],[10,-64],[8,-70],[8,-86],[-8,-86],[-8,-70],[-10,-64],[-19,-50],[-20,-6]]),q([[-24,-(o.full??34)],[24,-(o.full??34)],[24,4],[-24,4]]),o.col||'#9a5a2c',3.6);poly(c,q([[-13,-38],[13,-38],[13,-16],[-13,-16]]),'#eadfc0',INK,2);line(c,q([[-8,-30],[7,-30]]),'#6a5138',1.6);line(c,q([[-8,-24],[4,-24]]),'#6a5138',1.6);poly(c,q([[-6,-84],[6,-84],[7,-98],[-7,-98]]),'#b98a58',INK,3);line(c,q([[-13,-50],[-14,-42]]),shine,3);}
function flask(c,x,y,k=1,o={}){const q=at(x,y,k);shade(c,x,y,28*k);vessel(c,q([[-27,0],[27,0],[31,-7],[10,-46],[8,-52],[8,-76],[-8,-76],[-8,-52],[-10,-46],[-31,-7]]),q([[-40,-18],[40,-18],[40,6],[-40,6]]),o.col||'#7fa7a4',3.4);line(c,q([[-10,-78],[10,-78]]),INK,4.6);line(c,q([[-15,-26],[-9,-40]]),shine,3);}
function tubes(c,x,y,k=1){const q=at(x,y,k);shade(c,x,y,42*k);const C=['#b9713b','#8fb0a8','#c9b36a','#7d99a8'];for(let i=0;i<4;i++){const a=-33+i*22;vessel(c,q([[a-6,-62],[a+6,-62],[a+6,-10],[a,-4],[a-6,-10]]),q([[a-9,-24-(i*7)%16],[a+9,-24-(i*7)%16],[a+9,0],[a-9,0]]),C[i],2.6);}poly(c,q([[-48,-42],[48,-42],[48,-33],[-48,-33]]),'#8a5d3c',INK,3);poly(c,q([[-48,-8],[48,-8],[48,1],[-48,1]]),'#8a5d3c',INK,3);poly(c,q([[-48,-42],[-41,-42],[-41,1],[-48,1]]),'#744c30',INK,3);poly(c,q([[41,-42],[48,-42],[48,1],[41,1]]),'#744c30',INK,3);}
// the ether mask: rubber cup with a brass rim and a stub of pipe. drawn round (0,0) = where it is held, a = turn in degrees. T: point -> world
const MASK={dome:[[-24,-38],[-4,-36],[18,-23],[33,-11],[36,0],[33,11],[18,23],[-4,36],[-24,38],[-31,20],[-33,0],[-31,-20]],end:[60,0]};
function mask(c,T,k=1){const q=P=>P.map(T),el=(x,y,a,b)=>{const o=[];for(let i=0;i<22;i++){const u=i/22*Math.PI*2;o.push([x+a*cos(u),y+b*sin(u)]);}return q(o);};
  poly(c,q([[44,-7],[60,-6],[60,6],[44,7]]),'#a87f3a',INK,3*k);poly(c,q([[30,-11],[46,-10],[46,10],[30,11]]),'#caa04e',INK,3.4*k);line(c,q([[38,-10],[38,10]]),INK,2*k);
  curve(c,q(MASK.dome));c.fillStyle='#544a44';c.fill();c.strokeStyle=INK;c.lineWidth=4*k;c.stroke();curve(c,q([[-20,-32],[-2,-30],[16,-19],[24,-10],[10,-14],[-8,-22]]));c.fillStyle='#766a60';c.fill();
  poly(c,el(-27,0,13,41),'#8b7867',INK,4*k);poly(c,el(-28.5,0,7.5,32),'#241d1a',INK,2.6*k);line(c,q([[-31,-37],[-24,-39],[-18,-31]]),'#b09c88',2.4*k,true);}
// the rubber pipe between the mask and its jar: hangs in a curve and never stretches past straight
function hose(c,a,b,L=190){const d=Math.hypot(b[0]-a[0],b[1]-a[1]),sag=Math.sqrt(Math.max(0,L*L-d*d))*.42,m=[(a[0]+b[0])/2,Math.max(a[1],b[1])*.4+(a[1]+b[1])*.3+sag];for(const [w,col]of[[14,INK],[8.4,'#7b4a3a'],[2.2,'#a06a55']]){c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(...a);c.quadraticCurveTo(m[0],Math.min(m[1],o_floor),...b);c.stroke();}}
let o_floor=728;
function jar(c,x,y,k=1){const q=at(x,y,k);shade(c,x,y,26*k);vessel(c,q([[-24,0],[24,0],[27,-8],[27,-50],[20,-62],[-20,-62],[-27,-50],[-27,-8]]),q([[-30,-26],[30,-26],[30,4],[-30,4]]),'#c9d6c4',3.6);poly(c,q([[-22,-60],[22,-60],[22,-71],[-22,-71]]),'#caa04e',INK,3);poly(c,q([[-6,-70],[6,-70],[6,-84],[-6,-84]]),'#caa04e',INK,3);line(c,q([[-18,-48],[-19,-20]]),shine,3.4);}
function steam(c,x,y,t,k=1){for(let i=0;i<4;i++){const u=(t*.36+i/4)%1;c.strokeStyle='rgba(240,236,226,'+(.34*k*sin(u*Math.PI))+')';c.lineWidth=5;c.lineCap='round';c.beginPath();const X=x+(i-1.5)*6;for(let j=0;j<=6;j++){const v=j/6,yy=y-52*u-v*24,xx=X+6*sin(t*2.2+i*2+v*4+u*3);j?c.lineTo(xx,yy):c.moveTo(xx,yy);}c.stroke();}}
const TIME={night:{art:'snowroom',light:[.95,.90,.84],shade:'rgba(26,16,14,.36)',tint:[.93,.93,.98]},evening:{art:'snowroom',light:[1,.93,.86],shade:'rgba(34,20,16,.34)',tint:[1.04,1.0,.97]},day:{art:'snowback',light:[1,.99,.97],shade:'rgba(34,30,34,.30)',tint:[1.24,1.23,1.17]}};
let FR=null;
class Room{constructor(time='night'){FR=FR||new Place('snowroom');FR.tint=S.tinter([1.0,1.0,1.02]);const T=this.T=TIME[time];this.time=time;this.light=T.light;this.shade=T.shade;this.P=new Place(T.art);this.tn=this.P.tint=S.tinter(T.tint);this.PT=S.tinter(T.light);}
  back(c,t,o={}){const n=this.time;still(this,c,'room',x=>{this.P.layer(x,'room',0);if(n!=='day')planBase(x);});if(n!=='day'){bars(c,o.map??0);if(n==='evening')panes(c,1310,236,150,300,'rgba(255,176,110,.20)',-.12,t);fire(c,t);still(this,c,'front',x=>this.P.layer(x,'front',0));kettleSteam(c,t,o.steam??1);glow(c,t);lamp(c,t);}
    else{c.save();c.transform(-1,0,0,1,1920,0);fire(c,t,.62);still(this,c,'front',x=>FR.layer(x,'front',0));kettleSteam(c,t,.7);c.restore();const cloud=.8+.2*sin(t*.35);panes(c,1010,210,250,390,'rgba(255,250,218,'+.30*cloud+')',-.22,t);}
    if(o.haze!==0)this.haze(c,t);}
  haze(c,t){}
  table(c,o={}){still(this,c,'table',x=>table(x,{tint:this.PT,...o}));}
  air(c,t){motes(c,t);}}
module.exports={make:n=>new Room(n),size,PUMP,M,penAt,BARS,bars,planBase,FRAME,TB,table,bottle,flask,tubes,mask,MASK,hose,jar,steam,poly,curve,line,shade,INK,still,panes,motes};
if(require.main===module){const cv=S.createCanvas(1920,1080),c=cv.getContext('2d'),out=S.createCanvas(1920,3240),x=out.getContext('2d');['night','evening','day'].forEach((n,i)=>{const R=module.exports.make(n);S.cam(c,960,540,1);const t0=Date.now();R.back(c,2.3+i,{map:n==='night'?60:129});R.table(c);jar(c,1080,724);{const M9=p=>rot([p[0]*.7,p[1]*.7],[0,0],-90,[1165,704]);hose(c,M9(MASK.end),[1080,640],120);mask(c,M9,.7);}bottle(c,1262,722);flask(c,1320,726);tubes(c,1210,718);R.air(c,2);cv.data();console.log(Date.now()-t0);x.drawImage(cv,0,i*1080);});S.fs.writeFileSync((process.env.PV||'/tmp/main/dF')+'/room.jpg',out.toBuffer('image/jpeg',90));}
