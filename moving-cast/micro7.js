// very close: the skin of a washed hand, and down in one of its cracks. All flat shapes, moved by drift, never by zooming
const S=require('./stage');const {cl,mix,sm,sin,cos}=S;const INK='#1a1512',W=1920,H=1080;
const rnd=s=>{let a=s*7919+13;return()=>{a=(a*16807)%2147483647;return a/2147483647;};};
const path=(c,P)=>{c.beginPath();P.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));};
const smooth=(P,n=8)=>{const o=[];for(let i=0;i<P.length-1;i++){const a=P[Math.max(i-1,0)],b=P[i],d=P[i+1],e=P[Math.min(i+2,P.length-1)];for(let k=0;k<n;k++){const t=k/n,f=(q)=>.5*(2*b[q]+(d[q]-a[q])*t+(2*a[q]-5*b[q]+4*d[q]-e[q])*t*t+(3*b[q]-a[q]-3*d[q]+e[q])*t*t*t);o.push([f(0),f(1)]);}}o.push(P[P.length-1]);return o;};
const disc=(c,x,y,r,f)=>{c.fillStyle=f;c.beginPath();c.arc(x,y,r,0,7);c.fill();};
const mixc=(a,b,t)=>{const h=v=>[1,3,5].map(i=>parseInt(v.slice(i,i+2),16)),A=h(a),B=h(b);return'rgb('+A.map((v,i)=>Math.round(mix(v,B[i],t))).join(',')+')';};
// a bead: k 0 = alive, 1 = gone
const VI=[['#4b3674','#6a50a0'],['#6a4a9e','#8d6cc6'],['#8259b8','#a986dc'],['#9468c9','#bd9aea']];
function bead(c,x,y,r,z,k=0){const s=k<.45?1+.10*sin(k/.45*Math.PI):1-sm(k,.45,1);if(s<.03)return;const R=r*s,pale=sm(k,0,.4),col=pale>0?mixc(VI[z][0],'#cfc6d6',pale):VI[z][0],hi=pale>0?mixc(VI[z][1],'#ece8ee',pale):VI[z][1];disc(c,x,y,R+Math.max(2.5,r*.16),INK);disc(c,x,y,R,col);c.fillStyle=hi;c.beginPath();c.ellipse(x-R*.28,y-R*.30,R*.42,R*.30,-.6,0,7);c.fill();}
// ---- one finger under the water: creases over the knuckles, with something in them
const FG=[[-300,262],[0,240],[230,206],[470,182],[720,226],[960,214],[1130,204],[1340,250],[1540,330],[1690,452],[1748,600],[1700,742],[1550,848],[1330,902],[1090,936],[860,902],[640,912],[470,934],[230,900],[0,892],[-300,900]];
const NAIL=[[1392,318],[1500,322],[1620,388],[1712,492],[1752,604],[1722,646],[1600,604],[1470,520],[1388,420]];
// knuckle creases: soft bowed lines in the skin's own brown, longer in the middle of the knuckle, never reaching the edge. [x, how far it bows, top, bottom, width]
const CR_=[[322,-58,400,700,7],[388,-40,322,792,9],[454,-14,286,836,11],[516,16,300,828,10],[584,42,340,780,9],[646,58,418,690,7],[1004,-46,410,690,7],[1062,-22,330,784,10],[1118,10,312,806,10],[1180,38,352,752,8],[1236,52,430,660,6]];
function skin(c,t){c.fillStyle='#8fb3ba';c.fillRect(0,0,W,H);
  // the water and the light in it
  for(let i=0;i<9;i++){const y=60+i*125+14*sin(t*1.1+i),x=((i*577+90*t)%2300)-200;c.strokeStyle=i%2?'#a9c8cc':'#7ba1a9';c.lineWidth=12;c.lineCap='round';c.beginPath();c.moveTo(x-260,y);c.bezierCurveTo(x-120,y-26,x+40,y+26,x+240,y-4);c.stroke();}
  const dx=66-44*t+9*sin(t*2.3),dy=7*sin(t*1.9+.7);c.save();c.translate(dx,dy);const O=smooth(FG.concat([FG[0]]));path(c,O);c.closePath();c.fillStyle='#f3b98f';c.fill();c.save();c.clip();
  c.fillStyle='#e09a72';path(c,smooth([[-300,800],[0,790],[230,806],[470,838],[640,816],[860,806],[1090,842],[1330,800],[1540,742],[1660,640],[1760,560],[1900,700],[1700,1000],[-300,1000]]));c.fill();c.fillStyle='#f9cfab';for(const [a,b,w]of[[190,316,120],[760,330,110],[1300,372,66]]){c.beginPath();c.ellipse(a,b,w,20,.02,0,7);c.fill();}
  c.fillStyle='#d88f68';const r=rnd(4);for(let i=0;i<40;i++){c.beginPath();c.ellipse(-260+r()*1900,250+r()*640,5+r()*4,3+r()*2,0,0,7);c.fill();}
  const at=(q,v)=>[q[0]+q[1]*4*v*(1-v)+5*sin(v*9+q[0]),mix(q[2],q[3],v)];
  c.lineCap='round';c.lineJoin='round';CR_.forEach((q,i)=>{const P=[];for(let k=0;k<=24;k++)P.push(at(q,k/24));const tap=(w,col,ox)=>{const L=[],R=[];P.forEach(([x,y],k)=>{const g=w*Math.pow(Math.max(0,sin(Math.PI*k/24)),.55)/2;L.push([x+ox-g,y]);R.push([x+ox+g,y]);});c.fillStyle=col;path(c,L.concat(R.reverse()));c.fill();};tap(q[4]*3.6,'#e7a47c',7);tap(q[4],'#b9714f',0);});
  // a few chains sitting along the lines, small, half in the shadow of the fold
  const G=[[1,.30,4],[2,.62,5],[2,.20,3],[3,.42,4],[4,.70,4],[7,.34,4],[7,.74,3],[8,.52,5],[9,.30,3]];G.forEach(([k,v0,m],i)=>{const q=CR_[k],r=8.4,B=[];for(let e=0;e<m;e++){const v=v0+e*r*1.86/(q[3]-q[2]),p=at(q,v);B.push([p[0]+3.4*sin(e*1.3+i+t*2.4),p[1]+3*sin(t*2+i)]);}for(const [x,y]of B)bead(c,x,y,r,2);});
  const Nl=smooth(NAIL.concat([NAIL[0]]));path(c,Nl);c.closePath();c.fillStyle='#f8dcc6';c.fill();c.save();c.clip();c.fillStyle='#6b3f48';path(c,smooth([[1560,300],[1668,392],[1712,500],[1724,650],[1900,700],[1900,300]]));c.fill();for(let e=0;e<11;e++){const y=392+e*24;bead(c,1690+44*sin((y-392)*.0095)+5*sin(e+t*2.4),y,11,2);}for(let e=0;e<9;e++){const y=424+e*25;bead(c,1722+34*sin((y-424)*.0105)+5*sin(e*1.7+t*2.1+2),y,10,1);}c.restore();path(c,Nl);c.closePath();c.strokeStyle=INK;c.lineWidth=8;c.stroke();c.restore();
  path(c,O);c.closePath();c.strokeStyle=INK;c.lineWidth=13;c.lineJoin='round';c.stroke();c.restore();
  for(let i=0;i<14;i++){const T=2.2+.3*(i%4),u=((t+i*.41)%T)/T,x=90+((i*433)%1780)+16*sin(t*3+i),y=mix(1130,-50,u),R=11+((i*7)%5)*4;c.fillStyle='rgba(226,243,244,.45)';c.beginPath();c.arc(x,y,R,0,7);c.fill();c.strokeStyle='#eef9f7';c.lineWidth=4;c.stroke();disc(c,x-R*.35,y-R*.35,R*.22,'#ffffff');}}
// ---- down in the crack
const lay=[{z:.35,top:['#7a4650','#64374a'],y0:250,y1:800,a:60,s:1},{z:.6,top:['#9c5d58','#83494f'],y0:190,y1:868,a:74,s:2},{z:1,top:['#c98563','#ac6a55'],y0:112,y1:946,a:80,s:3},{z:1.5,top:['#eab389','#d3926d'],y0:26,y1:1030,a:66,s:4}];
const wallY=(L,x,up)=>{const q=x*.0031/(.6+L.z*.4),s=L.s*2.7+(up?0:1.9);return(up?L.y0:L.y1)+L.a*(sin(q*2.1+s)*.6+sin(q*4.7+s*1.7)*.28+sin(q*9.3+s*2.3)*.12);};
function wall(c,L,cx){const X=cx*L.z;for(const up of[true,false]){const P=[];for(let x=-60;x<=W+60;x+=30)P.push([x,wallY(L,x+X,up)]);const edge=up?-80:H+80;c.fillStyle=L.top[0];path(c,[[-60,edge],...P,[W+60,edge]]);c.fill();
    c.fillStyle=L.top[1];path(c,P.concat(P.map(([x,y])=>[x,y+(up?-1:1)*(16+12*L.z+8*sin((x+X)*.012+L.s))]).reverse()));c.fill();c.strokeStyle=INK;c.lineWidth=4+4.5*L.z;c.lineJoin='round';path(c,P);c.stroke();
    // little ridges in the skin
    c.strokeStyle=L.top[1];c.lineWidth=3+3*L.z;c.lineCap='round';const st=230*(.6+L.z*.5),o=Math.floor((X-100)/st);for(let i=o;i<o+W/st+3;i++){const wx=i*st+((i*73)%60),x=wx-X,y=wallY(L,wx,up)+(up?-1:1)*(54+26*L.z);c.beginPath();c.moveTo(x-34*L.z-14,y+5);c.quadraticCurveTo(x,y-(up?-1:1)*12,x+34*L.z+14,y+3);c.stroke();}}}
const CH=(()=>{const r=rnd(31),o=[];for(const [z,n,R,ya,yb]of[[0,9,17,330,730],[1,8,25,300,770],[2,7,38,260,800],[3,3,56,330,800]])for(let i=0;i<n;i++)o.push({z,r:R*(.88+.24*r()),n:4+Math.floor(r()*5),x:(i+.2+r()*.6)/n*3000-300,y:mix(ya,yb,r()),p:r()*6.28,a:(r()-.5)*1.5,sp:.7+r()*.5});return o;})();
const Zp=[.45,.75,1.2,1.8];
const edge=(y,u)=>-260+Math.max(0,u)*980+90*sin(y*.0062+1.2)+44*sin(y*.017+u*2.6)+20*sin(y*.041-u*4);
function chain(c,o,t,cx,u){const X=o.x-cx*Zp[o.z]*.55+16*sin(t*.5*o.sp+o.p),Y=o.y+22*sin(t*.8*o.sp+o.p),P=[];let a=o.a+.22*sin(t*.6+o.p),x=X,y=Y;for(let i=0;i<o.n;i++){P.push([x,y]);a+=.42*sin(i*1.1+o.p+t*1.3*o.sp);x+=cos(a)*o.r*1.9;y+=sin(a)*o.r*1.9;}
  if(P.every(q=>q[0]<-120||q[0]>W+120))return;const K=P.map(([x,y],i)=>{const d=(edge(y,u)-x)/980;return u<=0?0:cl((d-((i*37+o.n*11)%10)/10*.42)/.75);});
  c.strokeStyle=INK;c.lineCap='round';c.lineWidth=Math.max(5,o.r*.55);for(let i=0;i+1<o.n;i++)if(!K[i]&&!K[i+1]){c.beginPath();c.moveTo(...P[i]);c.lineTo(...P[i+1]);c.stroke();}
  P.forEach(([x,y],i)=>{const k=K[i],dr=k*46,X_=x+dr*(.5+.5*sin(i*2.3)),Y_=y+dr*.6*sin(i*1.7+o.p);bead(c,X_,Y_,o.r,o.z,k);if(k>.45&&k<.95){const q=(k-.45)/.5;c.strokeStyle='#f6fbf2';c.lineWidth=3.5*(1-q)+.6;for(let j=0;j<6;j++){const b=j*1.047+i,r0=o.r*(.6+.8*q),r1=r0+o.r*.34*(1-q);c.beginPath();c.moveTo(X_+cos(b)*r0,Y_+sin(b)*r0);c.lineTo(X_+cos(b)*r1,Y_+sin(b)*r1);c.stroke();}}});}
function crack(c,t,tide=1.5){const cx=300+105*t,u=t-tide;c.fillStyle='#432633';c.fillRect(0,0,W,H);c.fillStyle='#57323f';c.beginPath();c.moveTo(0,420);for(let x=0;x<=W;x+=60)c.lineTo(x,430+40*sin((x+cx*.2)*.004)+16*sin((x+cx*.2)*.013));for(let x=W;x>=0;x-=60)c.lineTo(x,660+34*sin((x+cx*.2)*.0047+2)+12*sin((x+cx*.2)*.012));c.fill();
  for(let z=0;z<4;z++){for(const o of CH)if(o.z===z&&z<3)chain(c,o,t,cx,u);wall(c,lay[z],cx);}for(const o of CH)if(o.z===3)chain(c,o,t,cx,u);
  if(u>0){const E=[];for(let y=-40;y<=H+40;y+=20)E.push([edge(y,u),y]);c.fillStyle='rgba(222,240,206,'+mix(.30,.07,sm(u,2.0,3.3))+')';path(c,[[-80,-60],...E,[-80,H+60]]);c.fill();
    // the front of it: a rolling lip of foam
    const F=[];for(let i=-1;i<30;i++){const y=i*40+((t*90)%40),j=i-Math.floor(t*90/40),h=.5+.5*sin(j*2.4),x=edge(y,u)-20+14*sin(j*4.1);F.push([x,y,34+22*h]);F.push([x-40-12*h,y+19,30+18*h]);F.push([x-80+14*h,y+4,22+16*h]);}
    for(const [x,y,r]of F)disc(c,x,y,r+7,INK);for(const [x,y,r]of F)disc(c,x,y,r,'#dfe9da');for(const [x,y,r]of F)disc(c,x-r*.10,y-r*.18,r*.80,'#f8fdf6');
    const q=rnd(8);for(let i=0;i<34;i++){const b=q(),e=q(),d=q(),R=7+20*q(),y=((b*H-t*80*(.4+e))%H+H)%H,x=edge(y,u)-60-1500*Math.pow(d,1.3)-26*sin(t*3+i);if(x>-30&&x<W+30){c.strokeStyle='#f8fdf6';c.lineWidth=4;c.beginPath();c.arc(x,y,R,0,7);c.stroke();disc(c,x-R*.35,y-R*.35,R*.22,'#ffffff');}}
    // and afterwards only bubbles
    for(let i=0;i<22;i++){const T=3.4+.5*(i%4),k=((t+i*.77)%T)/T,x=60+((i*617)%1820)+20*sin(t*2.2+i),y=mix(1140,-60,k),R=10+((i*7)%6)*4.5;if(x>edge(y,u)-260)continue;const a=cl((edge(y,u)-260-x)/260);c.globalAlpha=a;c.strokeStyle='#fbfff8';c.lineWidth=4;c.beginPath();c.arc(x,y,R,0,7);c.stroke();disc(c,x-R*.35,y-R*.35,R*.22,'#ffffff');c.globalAlpha=1;}}}
module.exports={skin,crack};
