// Des's yard at sunset, in the same world space as Des. Everything is a shape in code.
const R=require('./rig3');const {add,sub,mul,lerp,ring,disc,ball,curve,mix,cl,sm}=R;
const S={sky:['#ef9d95','#f3ab8f','#f6bb8a','#f9ca86','#fbd888'],cloud:'#fde3b0',hillA:'#b57a86',hillAs:'#9f6880',hillB:'#c4704f',hillBs:'#a65b4c',plain:'#dda653',plainS:'#c98f45',dirt:'#c9643a',dirtS:'#ad5231',dirtL:'#d6764a',grass:'#d9a94c',grassS:'#b98838',leaf:'#7c8a3f',leafS:'#5f6e35',leafL:'#98a24a',bark:'#ead8c2',barkS:'#c9ac95',barkR:'#a9603c',wood:'#a68868',woodS:'#80654c',woodL:'#b99a78',tin:'#b9c0c2',tinS:'#8d979b',tinL:'#d3d8d6',rust:'#b0643c',brass:'#c99a3f',brassS:'#946c28',water:'#a9dbe6',waterL:'#e2f6f6',ink2:'#6d3f2c'};
const rnd=s=>{let a=s;return()=>{a=(a*16807)%2147483647;return a/2147483647;};};
// ---- far things, painted once on wide sheets that slide at their own speed
function sheets(W,H,hz){const mk=()=>{const c=R.createCanvas(W+400,H);return[c,c.getContext('2d')];};
  const poly=(c,P,f,s,w)=>{c.beginPath();P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();if(f){c.fillStyle=f;c.fill();}if(s){c.strokeStyle=s;c.lineWidth=w||2.5;c.lineJoin='round';c.stroke();}};
  const w2=W+400;
  const [sky,a]=mk();a.fillStyle=S.sky[0];a.fillRect(0,0,w2,H);S.sky.forEach((col,i)=>{const y=hz*(i/5)**1.1*.98,P=[[0,y]];for(let x=0;x<=w2;x+=40)P.push([x,y+7*Math.sin(x/190+i*2)+4*Math.sin(x/77+i)]);P.push([w2,H],[0,H]);poly(a,P,col);});
  const cloud=(x,y,w,h)=>{const P=[],n=6;for(let i=0;i<=30;i++){const u=i/30;P.push([x+w*(u-.5),y-h*Math.sin(Math.PI*u)**.6*(.72+.28*Math.abs(Math.sin(u*n*1.7+x)))]);}P.push([x+w*.46,y+h*.16],[x-w*.42,y+h*.2]);poly(a,curve(P,3),S.cloud);};
  cloud(520,150,470,34);cloud(1240,96,640,40);cloud(1890,230,420,30);cloud(860,268,250,15);cloud(1560,318,330,15);
  const [hl,b]=mk();const ridge=(f,col,sh,seed)=>{const P=[];for(let x=0;x<=w2;x+=8)P.push([x,f(x)]);poly(b,P.concat([[w2,H],[0,H]]),col,S.ink2,2.2);b.save();b.beginPath();P.concat([[w2,H],[0,H]]).forEach((p,i)=>i?b.lineTo(...p):b.moveTo(...p));b.clip();const q=rnd(seed);for(let i=0;i<26;i++){const x=q()*w2,y=f(x)+4+q()*60,w=50+q()*90;poly(b,curve([[x,y],[x+w*.35,y+8+q()*6],[x+w,y+40+q()*26],[x+w*.55,y+34],[x+w*.12,y+20],[x,y]],4),sh);}b.restore();};
  ridge(x=>hz-92-34*Math.sin(x/260+.6)-14*Math.sin(x/97),S.hillA,S.hillAs,77);ridge(x=>hz-34-44*Math.max(0,Math.sin(x/420-1.1))-16*Math.sin(x/140+2),S.hillB,S.hillBs,31);
  const [pl,e]=mk();{const P=[[0,hz-8]];for(let x=0;x<=w2;x+=20)P.push([x,hz-10+3*Math.sin(x/60)]);P.push([w2,H],[0,H]);poly(e,P,S.plain);const q=rnd(5);for(let i=0;i<70;i++){const x=q()*w2,y=hz+4+q()*70,w=40+q()*130;poly(e,curve([[x,y],[x+w*.5,y-3],[x+w,y+1],[x+w*.5,y+4],[x,y]],4),i%3?S.plainS:'#e8b863');}
    const tree=(x,y,s,k)=>{const q=rnd(k*97+13);poly(e,[[x-4*s,y],[x-2.5*s,y-46*s],[x-16*s,y-74*s],[x-12*s,y-76*s],[x,y-54*s],[x+13*s,y-78*s],[x+17*s,y-75*s],[x+3.5*s,y-44*s],[x+4.5*s,y]],S.bark,S.ink2,2);const B=[[-22,-84,25],[0,-104,29],[23,-86,25],[2,-80,24]];e.lineJoin='round';for(const pass of[0,1,2])for(const [dx,dy,r]of B){const P=[];for(let i=0;i<22;i++){const t=i/22*2*Math.PI,rr=r*s*(1+.11*Math.sin(t*6+dx)+.05*Math.sin(t*11));P.push([x+dx*s+rr*1.18*Math.cos(t)+(pass===2?-4*s:0),y+dy*s+rr*.8*Math.sin(t)+(pass===2?-5*s:0)]);}if(pass===0)poly(e,P,S.ink2,S.ink2,5);else poly(e,P,pass===1?S.leafS:S.leaf);}};
    const Tr=[[60,14,.62],[330,10,.5],[560,22,.95],[700,8,.45],[930,12,.6],[1090,7,.42],[1190,16,.8],[1420,9,.5],[1610,20,1.0],[1790,10,.55],[1930,14,.72],[2110,9,.5],[2250,22,1.05]];Tr.sort((p,q)=>p[1]-q[1]).forEach(([x,y,s],i)=>tree(x,hz+y,s,i+1));
    const bush=(x,y,s)=>{for(const pass of[0,1,2]){for(const [dx,r]of[[-26,18],[0,25],[27,19]]){const P=[];for(let i=0;i<20;i++){const t=i/20*2*Math.PI,rr=r*s*(1+.16*Math.sin(t*7+dx));P.push([x+dx*s+rr*1.2*Math.cos(t)-(pass===2?4*s:0),y-r*s*.6+rr*.78*Math.sin(t)-(pass===2?5*s:0)]);}pass?poly(e,P,pass===1?S.leafS:S.leaf):poly(e,P,S.ink2,S.ink2,5);}}};
    bush(250,hz+64,1);bush(1010,hz+58,1.15);bush(1330,hz+80,.9);bush(1740,hz+70,1.2);bush(2170,hz+62,1);}
  return{sky,hl,pl};}
// ---- near things, drawn where they stand
const box=(x0,x1,y0,y1,z0,z1)=>[[x0,y0,z0],[x1,y0,z0],[x1,y1,z0],[x0,y1,z0],[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]];
const quad=(pen,P)=>[R.hull(pen.P(P))];
// a plank with a front face, a top and an end you can see
function plank(pen,x0,x1,y0,y1,z0,z1,o={}){const H=quad(pen,box(x0,x1,y0,y1,z0,z1));pen.ink(H,o.w||.9);pen.fill(H,o.top||S.woodL);const f=quad(pen,[[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]]);pen.fill(f,o.front||S.wood);const cx=pen.cam.x;if(x1<cx){const e=quad(pen,[[x1,y0,z0],[x1,y0,z1],[x1,y1,z1],[x1,y1,z0]]);pen.fill(e,o.end||S.woodS);pen.line([[x1,y0,z1],[x1,y1,z1]],.55,{even:1});}else if(x0>cx){const e=quad(pen,[[x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0]]);pen.fill(e,o.end||S.woodL);pen.line([[x0,y0,z1],[x0,y1,z1]],.55,{even:1});}if(y0>pen.cam.y)pen.line([[x0,y0,z1],[x1,y0,z1]],.55,{even:1});
  if(o.grain!==0){const q=rnd(Math.round(Math.abs(x0*7+y0*3+z1))+3);const n=Math.max(1,Math.round((y1-y0)/13));if(x1-x0>y1-y0)for(let i=0;i<n*2;i++){const y=y0+6+q()*(y1-y0-10),a=x0+q()*(x1-x0)*.7,b=a+(x1-x0)*(.1+q()*.22);pen.line([[a,y,z1],[(a+b)/2,y+1.6,z1],[b,y,z1]],.3,{c:S.woodS});}else for(let i=0;i<3;i++){const x=x0+5+q()*(x1-x0-10),a=y0+q()*(y1-y0)*.6,b=a+(y1-y0)*(.12+q()*.2);pen.line([[x,a,z1],[x+1.5,(a+b)/2,z1],[x,b,z1]],.3,{c:S.woodS});}}}
function groundPlane(pen,W,H,t){const c=pen.c,cam=pen.cam,P=(x,z)=>cam.pt([x,0,z]);
  const edge=[];for(let x=-3200;x<=3200;x+=60)edge.push(P(x,-1250+90*Math.sin(x/330)+40*Math.sin(x/120)));c.beginPath();edge.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.lineTo(W+50,H+50);c.lineTo(-50,H+50);c.closePath();c.fillStyle=S.dirt;c.fill();c.strokeStyle=S.dirtS;c.lineWidth=3;c.stroke();
  const q=rnd(41);for(let i=0;i<74;i++){const z=-1100+q()*1560,x=-1700+q()*3400,w=60+q()*190,d=12+q()*26,A=[];for(let k=0;k<16;k++){const a=k/16*2*Math.PI;A.push(P(x+w*Math.cos(a)*(1+.2*Math.sin(3*a+i)),z+d*Math.sin(a)));}c.beginPath();A.forEach((p,k)=>k?c.lineTo(...p):c.moveTo(...p));c.fillStyle=i%2?S.dirtL:S.dirtS;c.globalAlpha=.55;c.fill();c.globalAlpha=1;}
}
function stones(pen){const q=rnd(43);for(let i=0;i<30;i++){const z=-900+q()*1300,x=-1500+q()*3000,r=5+q()*9;const s=pen.loft([ball([x,-r*.4,z],r)]);pen.shape(s,'#b98468','#8f5f4a',5,.55);}}
function tuft(pen,x,z,s,t,seed){const q=rnd(seed),B=[];for(let i=0;i<11;i++){const a=(q()-.5)*1.5,L=(40+q()*46)*s,sw=3.4*Math.sin(t*1.7+x/140+i*.3)*s;B.push([[x+(i-5)*4*s,0,z],[x+(i-5)*4*s+Math.sin(a)*L*.5+sw*.3,-L*.62,z],[x+(i-5)*4*s+Math.sin(a)*L+sw,-L*(.98-.3*Math.abs(a)),z]]);}
  const H=B.map(b=>pen.tube(curve(b,4),u=>(3.6*(1-u)+.5)*s));for(const h of H)pen.ink(h,.55,S.ink2);H.forEach((h,i)=>pen.fill(h,i%3?S.grass:S.grassS));}
// the old gum: trunk, limbs, hanging leaves that move
function gum(pen,t){const X=-1010,Z=-420,sw=2.5*Math.sin(t*.8);const T=(P,r0,r1)=>pen.tube(curve(P,6),u=>mix(r0,r1,u));
  const L=[T([[X,20,Z],[X+20,-260,Z],[X+70,-560,Z],[X+60,-900,Z],[X+20,-1300,Z]],74,44),T([[X+66,-600,Z],[X+190,-850,Z+20],[X+400,-1000,Z+30],[X+760,-1110,Z+40]],40,15),T([[X+330,-955,Z+30],[X+520,-1000,Z+40],[X+900,-1050,Z+50]],18,7)];
  for(const h of L)pen.ink(h);for(const h of [L[1],L[2],L[0]])pen.fill(h,S.bark,S.barkS,h===L[0]?26:12);
  pen.within(L[0],()=>{for(const [y,x,w,h]of[[-120,-40,22,80],[-300,30,18,100],[-470,2,20,70],[-640,60,16,90],[-210,48,14,60]])pen.fill([pen.P(curve([[X+x,y,Z],[X+x+w,y-h*.4,Z],[X+x+w*.5,y-h,Z],[X+x-w*.4,y-h*.5,Z],[X+x,y,Z]],5))],S.barkR);});
  const q=rnd(19),lv=[];const cl_=[[330,-1090,1.2],[470,-1070,1.1],[590,-1090,1.2],[170,-1040,1.2],[700,-1060,1],[830,-1080,1.1],[920,-1040,.8],[-60,-1010,1.2],[60,-1050,1.1]];
  for(const [dx,y,s]of cl_)for(let i=0;i<11;i++){const a=(q()-.5)*2.3,x0=X+dx+(q()-.5)*110,y0=y+(q()-.5)*60,w=Math.sin(t*1.3+x0/90+i*.2)*7+sw,LL=(62+q()*44)*s;lv.push(curve([[x0,y0,Z+40],[x0+Math.sin(a)*LL*.4+w*.4,y0+LL*.5,Z+40],[x0+Math.sin(a)*LL*.55+w,y0+LL,Z+40]],4));}
  const H=lv.map(P=>pen.tube(P,u=>9.5*Math.sin(Math.PI*(.06+.94*u))**.8+.4));for(const h of H)pen.ink(h,.7);H.forEach((h,i)=>pen.fill(h,[S.leaf,S.leafS,S.leaf,S.leafL][i%4]));}
const TK={x:-590,z:-150,r:262,y0:-415,y1:-905,tap:[-268,-486,10]};
function tank(pen){const {x,z,r,y0,y1}=TK;
  // stand
  for(const [lx,lz]of[[x-215,z-170],[x+215,z-170]])plank(pen,lx-24,lx+24,-380,0,lz-24,lz+24,{front:S.woodS,top:S.woodS,end:'#69513d'});
  plank(pen,x-215,x+215,-190,-160,z-190,z-170,{front:S.woodS});
  for(const [lx,lz]of[[x-225,z+190],[x+225,z+190]])plank(pen,lx-27,lx+27,-380,0,lz-27,lz+27);
  plank(pen,x-225,x+225,-200,-166,z+196,z+218);
  plank(pen,x-287,x+287,-415,-398,z-240,z+240,{grain:0});for(let i=1;i<8;i++){const a=x-287+i*71.7;pen.line([[a,-415,z+240],[a,-398,z+240]],.5,{even:1});pen.line([[a,-415,z-200],[a,-415,z+240]],.3,{even:1,c:S.woodS});}
  plank(pen,x-287,x+287,-398,-360,z+214,z+238);
  // corrugated iron
  const H=[];const rr=y=>r+5.5*Math.sin((y-y0)/490*Math.PI*2*13);for(let y=y0;y>=y1;y-=6.3)H.push(ring(y,rr(y),rr(y),-rr(y),2,30).map(v=>add(v,[x,0,z])));const B=pen.loft(H);pen.ink(B);pen.fill(B,S.tin,S.tinS,58);
  pen.within(B,()=>{for(let i=0;i<13;i++){const y=y0-490*(i+.62)/13,P=[];for(let a=-88;a<=88;a+=8)P.push([x+r*1.012*Math.sin(a*R.D),y,z+r*Math.cos(a*R.D)]);const Q=P.map(v=>[v[0],v[1]+13,v[2]]);pen.fill([pen.P(P).concat(pen.P(Q).reverse())],'rgba(70,82,92,.24)');pen.line(P.slice(3,8),.5,{c:S.tinL});}
    const q=rnd(8);for(const [a,y,w,h]of[[-52,-840,34,120],[-20,-880,46,60],[30,-850,26,150],[58,-700,22,120],[-64,-610,30,90],[6,-640,40,40],[44,-520,30,70],[-30,-470,50,34]]){const P=[];for(let k=0;k<14;k++){const u=k/14*2*Math.PI,m=1+.25*Math.sin(u*3+a);const aa=a+w*.36*m*Math.cos(u);P.push([x+r*1.01*Math.sin(aa*R.D),y+h*.5*m*Math.sin(u),z+r*Math.cos(aa*R.D)]);}pen.fill([pen.P(curve(P.concat([P[0]]),3))],'rgba(176,96,56,.72)');}
    for(const y of[-565,-716]){const P=[];for(let a=-90;a<=90;a+=6)P.push([x+r*1.01*Math.sin(a*R.D),y,z+r*Math.cos(a*R.D)]);pen.line(P,.55,{even:1});}});
  const bd=[];for(let a=-90;a<=90;a+=6)bd.push([x+(r+8)*Math.sin(a*R.D),y1-4,z+(r+8)*Math.cos(a*R.D)]);const lo=bd.map(v=>[v[0],v[1]+17,v[2]]),RB=[pen.P(bd).concat(pen.P(lo).reverse())];pen.ink(RB);pen.fill(RB,S.tinL);pen.line(lo,.8,{even:1});}
// the tap: on = 0..1, turn = how far the handle has gone round
function tapBody(pen,turn){const [x,y,z]=TK.tap,sh=(H,c,s)=>pen.shape(H,c||S.brass,s||S.brassS,5,.85);
  sh(pen.tube([[x-86,y,z-30],[x-60,y,z-20],[x-20,y,z]],11));sh(pen.loft([disc([x-74,y,z-26],[1,0,.3],20),disc([x-66,y,z-23],[1,0,.3],20)]));
  sh(pen.tube(curve([[x-20,y,z],[x+22,y-3,z],[x+42,y+8,z],[x+45,y+34,z]],5),u=>14-3*u));sh(pen.loft([disc([x+45,y+30,z],[0,1,0],14),disc([x+45,y+40,z],[0,1,0],14)]));
  sh(pen.tube([[x-2,y-8,z],[x-2,y-34,z]],10));handle(pen,turn);}
const hpt=(turn,s)=>{const [x,y,z]=TK.tap,a=turn*Math.PI/180;return[x-2+s*34*Math.cos(a),y-44,z+s*34*Math.sin(a)];};
function handle(pen,turn){const P=[-1,1].map(s=>hpt(turn,s)).sort((a,b)=>a[2]-b[2]);const H=pen.loft([ball(P[0],7),ball(lerp(P[0],P[1],.5),7)]).concat(pen.loft([ball(lerp(P[0],P[1],.5),7),ball(P[1],7)])),K=P.map(p=>pen.loft([ball(p,9.5)])),N=pen.loft([ball(lerp(P[0],P[1],.5),10)]);for(const h of[H,...K,N])pen.ink(h,.85);for(const h of[H,N,...K])pen.fill(h,S.brass,S.brassS,4);}
const outlet=()=>[TK.tap[0]+45,TK.tap[1]+42,TK.tap[2]];
const BK={x:-223,z:14,h:118};
function bucketBack(pen,t,fl){const {x,z,h}=BK,o=[x,0,z];const B=pen.loft([ring(0,58,58,-58,2,26).map(v=>add(v,o)),ring(-h,78,78,-78,2,26).map(v=>add(v,o))]);pen.shape(B,S.tin,S.tinS,16);
  const top=[pen.P(ring(-h,78,78,-78,2,30).map(v=>add(v,o)))];pen.ink(top,.8);pen.fill(top,S.tinS);const W=[pen.P(ring(-h+22,73,73,-73,2,30).map(v=>add(v,o)))];pen.within(top,()=>{pen.fill(W,'#8fc4d2');for(let i=0;i<2;i++){const u=((t*1.6+i*.5)%1);if(fl>.05){const q=ring(-h+22,60*u,60*u,-60*u,2,24).map(v=>add(v,o));pen.line(q.concat([q[0]]),.4,{even:1,c:'rgba(226,246,246,'+(1-u)*fl+')'});}}});
  pen.within(B,()=>{for(const y of[-34,-84]){const P=[];for(let a=-90;a<=90;a+=9){const r=mix(58,78,-y/h);P.push([x+r*Math.sin(a*R.D),y,z+r*Math.cos(a*R.D)]);}pen.line(P,.45,{even:1});}});pen.line(top[0].concat([top[0][0]]),.8,{even:1});}
const TB={x0:255,x1:830,z0:0,z1:200,y:-374};
function table(pen){const {x0,x1,z0,z1,y}=TB;for(const lx of[x0+40,x1-70])plank(pen,lx,lx+36,y+24,0,z0+14,z0+44,{front:S.woodS,top:S.woodS,end:S.woodS});
  plank(pen,x0+55,x1-60,-130,-104,z0+20,z0+36,{front:S.woodS});for(const lx of[x0+22,x1-66])plank(pen,lx,lx+44,y+24,0,z1-46,z1-6);plank(pen,x0+16,x1-16,y+20,y+62,z1-22,z1-8);
  plank(pen,x0,x1,y,y+22,z0,z1);for(let i=1;i<4;i++)pen.line([[x0+4,y,z0+i*50],[x1-4,y,z0+i*50]],.3,{even:1,c:S.woodS});}
const PL=[452,-379,62];
function plate(pen){const o=[PL[0],0,PL[2]];const a=pen.loft([ring(PL[1]+5,40,40,-40,2,28).map(v=>add(v,o)),ring(PL[1]-3,66,66,-66,2,28).map(v=>add(v,o))]);pen.shape(a,'#f0ead9','#cfc5b0',7,.85);const i=ring(PL[1]-3,46,46,-46,2,28).map(v=>add(v,o));pen.line(i.concat([i[0]]),.35,{even:1,c:'#8fa9b5'});}
module.exports={S,sheets,groundPlane,stones,tuft,gum,tank,TK,tapBody,handle,hpt,outlet,bucketBack,BK,table,TB,plate,PL,plank,rnd};
