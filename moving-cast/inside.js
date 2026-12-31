// Inside the body and what comes after (Episode 3, scene 7, 9.27 to 24.79): the cave, the pipe, the hand, the peach, the cold white hill, the spoon, somewhere warm. One germ, the violet one, is in the middle of every picture.
// cave(c,t) pipe(c,t) hand(c,t) peach(c,t) hill(c,t) spoon(c,t) throat(c,t); frame(c,t) picks by time
const S=require('./stage'),{germ}=require('./germ');const {cl,mix,sm,rot,sin,cos}=S,T=S.trk;const C0=9.27,C1=16.07,C2=20.19,C3=20.95,C4=21.68,C5=22.42,C6=23.12,C7=24.79;
const art=n=>S.art(n).layers;const L={};const lay=(n,k)=>(L[n]=L[n]||art(n))[k];
function draw(c,A,W){for(const [col,Q]of A){c.fillStyle=col;c.beginPath();for(const q of Q){for(let i=0;i<q.length;i++){const p=W?W(q[i][0],q[i][1]):q[i];i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]);}c.closePath();}c.fill('evenodd');}}
const flat=c=>c.setTransform(1,0,0,1,0,0);
// ---- the cave: a wall that breathes, warm round stones, and everybody asleep
const ST=[[336,580,-8,1.08],[250,640,-40,1],[424,628,34,.95],[566,634,6,.92],[124,712,-10,.95],[444,722,4,.95],[212,786,-4,1],[756,690,6,.95],[656,768,-6,.95],[430,832,3,1],[560,850,24,.86],[820,832,-3,.95],[1140,706,5,.98],[1040,832,2,.95],[1240,806,4,.98],[1346,646,-6,.92],[1554,600,6,1.08],[1470,634,-28,.95],[1640,650,36,.95],[1408,766,3,.95],[1478,842,-4,1],[1668,790,5,1],[1756,712,12,.95],[1590,866,18,.86],[330,870,-14,.86]];
const FAR=Array.from({length:26},(_,i)=>[160+((i*631)%1600),500+((i*97)%60)-Math.abs(((i*631)%1600)-800)*.0,((i*53)%70)-35]);
function cave(c,t){flat(c);const br=sin(t*1.15),W=(x,y)=>{const dx=x-960,dy=y-470,d=Math.hypot(dx/960,dy/600),k=1+(.022+.012*br)*sm(d,.15,.9);return[960+dx*k,470+dy*k];};draw(c,lay('cave','wall'),W);
 // a little light from nowhere, and bubbles in the green-gold juice
 c.fillStyle='rgba(196,190,64,.13)';c.fillRect(0,0,1920,1080);
 const go=T(0,[[14.42,1.5,1,1]])(t),q=cl((t-14.36)/1.55);
 for(const [i,x,y0]of[[0,300,520],[1,1510,540],[2,820,640],[3,1190,650],[4,640,560],[5,1700,640]]){const u=((t*.16+i*.37)%1),x1=x+16*sin(t*1.3+i*2),y=y0-u*430,r=5+((i*7)%4)*2.4;c.globalAlpha=.75*Math.min(1,u*8)*Math.min(1,(1-u)*5);c.beginPath();c.arc(x1,y,r,0,7);c.strokeStyle='#5b1f1c';c.lineWidth=3;c.stroke();c.fillStyle='rgba(255,228,150,.45)';c.fill();c.globalAlpha=1;}
 // the ones that let go: they roll off their stone, float up and are drawn into the hole
 const leave=(x0,y0,a0,s,t0,seed,ours)=>{const u=cl((t-t0)/1.55),e=u*u*(3-2*u),lift=sin(Math.PI*Math.min(1,u*1.15))*-70,X=mix(x0,960,e),Y=mix(y0,472,e)+lift*(1-e),k=mix(1,.16,Math.pow(e,1.5)),a=mix(a0,-64+(x0>960?-52:0),sm(u,.05,.5));if(u>=1)return;germ(c,{x:X,y:Y,L:s*k,a,t,seed,ours,wake:ours?.55*sm(u,.04,.2)*(1-sm(u,.7,1)):0,fall:sm(u,.2,.6),flip:false});};
 const holeClip=()=>{};draw(c,lay('cave','stones'));
 ST.forEach(([x,y,a,k],i)=>{const L_=122*k;if((i===7&&t>14.62)||(i===12&&t>14.86)||(i===8&&t>15.05)){leave(x,y-24,a,L_,i===7?14.62:i===12?14.86:15.05,i);return;}germ(c,{x,y:y-24*k+2.2*sin(t*1.5+i),L:L_,a:a+(i%2?180:0)*0,t,seed:i,flip:false});});
 // ours, on the stone in the middle. it is asleep like the others; then it turns over
 {const x=948,y=728,turn=T(0,[[13.55,.7,1,.85]])(t);if(t<14.42)germ(c,{x,y:y+2.4*sin(t*1.5)-26*sin(Math.PI*cl(turn)),L:176,a:-4+(turn>.5?0:0)+14*sin(Math.PI*cl(turn)),t,seed:4,ours:true,wake:.5*sin(Math.PI*cl((t-13.5)/.85))});else leave(x,y,-4,176,14.42,4,true);}
 void go;void q;void FAR;void holeClip;}
// ---- the pipe: rings that come past, so we go with them
function pipe(c,t){flat(c);const u=t-C1,V=[1130+60*sin(t*.5),560+36*sin(t*.7)],out=sm(t,19.35,20.19),PAL=['#5a2748','#4e213f','#441c38','#3a1730'];c.fillStyle='#6a3055';c.fillRect(0,0,1920,1080);
 const ph=(u*1.55)%1,n0=Math.floor(u*1.55),g=1.52;for(let i=13;i>=0;i--){const e=i-1+ph,r=17*Math.pow(g,e);if(r>2300)continue;const k=cl(r/1500),x=mix(V[0],960,k),y=mix(V[1],470,k),idx=((i-n0)%4+4)%4,wob=1+.02*sin(t*2+i-n0);c.beginPath();c.ellipse(x,y,r*1.12*wob,r*.96/wob,.05*sin(i-n0),0,7);const d=cl(e/7);c.fillStyle=mx('#160a14',PAL[idx],d);c.fill();c.strokeStyle='#12060e';c.lineWidth=Math.max(1.6,Math.min(9,r*.022));c.stroke();}
 // light at the end
 if(out>0){c.beginPath();c.arc(V[0],V[1],mix(8,2200,out*out*out),0,7);c.fillStyle='#fff6dc';c.fill();}
 const ride=(dx,dy,L_,seed,ours,sp)=>{const a=Math.atan2(V[1]-(540+dy),V[0]-(700+dx))*180/Math.PI,w=t*sp+seed;germ(c,{x:700+dx+26*sin(w*1.3),y:560+dy+30*sin(w*1.7+1),L:L_*(1-.55*sm(t,18.9,20.1)),a:a+9*sin(w*1.9),t,seed,ours,wake:ours?.28+.2*sin(t*.9):0,fall:1});};
 if(out<.92){ride(330,-150,96,3,false,1.1);ride(-420,-260,150,1,false,1.3);ride(-330,250,170,2,false,1.0);ride(260,170,84,5,false,1.5);ride(20,10,300,4,true,1.2);}
 if(out>.8){c.fillStyle=`rgba(255,246,220,${sm(out,.8,1)})`;c.fillRect(0,0,1920,1080);}}
const hx=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),mx=(a,b,k)=>{const p=hx(a),q=hx(b);return`rgb(${p.map((v,i)=>Math.round(mix(v,q[i],k))).join(',')})`;};
// ---- the cold white hill: it sits on the slice of peach and shivers
function hill(c,t){flat(c);draw(c,lay('icehill','all'));const u=t-C4,sh=2.6*sin(t*62)*(1-sm(u,.62,.74));germ(c,{x:1236+sh,y:548+5*sin(t*3),L:250,a:-17+.8*sin(t*47),t,seed:4,ours:true,wake:0});
 // cold breath
 for(let i=0;i<4;i++){const v=((t*1.6+i*.27)%1);c.globalAlpha=.5*(1-v);c.fillStyle='#fff';c.beginPath();c.arc(1384+v*90,500-v*70+i*4,8+v*20,0,7);c.fill();}c.globalAlpha=1;
 // the edge of a spoon goes in underneath
 const s=sm(u,.30,.74);if(s>0){const X=mix(-900,760,s),Y=mix(1240,880,s);c.save();c.translate(X,Y);c.rotate(-.12);c.beginPath();c.ellipse(0,0,760,250,0,0,7);c.fillStyle='#8f9299';c.fill();c.strokeStyle='#17110e';c.lineWidth=9;c.stroke();c.beginPath();c.ellipse(0,-34,690,190,0,0,7);c.fillStyle='#c9ccd2';c.fill();c.lineWidth=6;c.stroke();c.beginPath();c.ellipse(-120,-70,420,84,-.03,0,7);c.fillStyle='#e6e8ec';c.fill();c.restore();}}
// ---- somewhere warm: over the tongue, down, and one by one they wake up
function throat(c,t){flat(c);const u=t-C6,sw=sin(cl((u-.25)/.5)*Math.PI),W=(x,y)=>{const dx=x-960,dy=y-560,d=Math.hypot(dx,dy),k=1-.10*sw*Math.exp(-d/420);return[960+dx*k,560+dy*k];};draw(c,lay('throat','all'),W);
 const G=[[0,250,330,4,true,.10],[-430,120,190,1,false,.55],[420,150,200,2,false,.78],[-240,330,170,5,false,.95],[300,340,160,3,false,1.1]];for(const [dx,dy,L_,seed,ours,w0]of G.slice().reverse()){const e=sm(u,ours?0:.12,ours?.42:.6),x=960+dx*mix(1.9,1,e),y=560+mix(dy+420,dy,e)+7*sin(t*2+seed),wake=sm(u,.42+w0*.75,.62+w0*.75);germ(c,{x,y,L:L_,a:(ours?-6:dx<0?-14:12)+5*sin(t*1.3+seed),t,seed,ours,wake,wide:u<.42+w0*.75+.5,look:[ours?.3*sin(t*2.2):dx<0?.6:-.6,ours?.1:-.1],fall:.4*(1-e)});}}
// ---- three quick ones: her hand, the peach, the spoon. the germ is always in the middle
function warm(c,t,k=0){flat(c);c.fillStyle='#eebc7c';c.fillRect(0,0,1920,1080);const g=c.createRadialGradient(960+k,120,60,960+k,120,1250);g.addColorStop(0,'rgba(255,236,170,.65)');g.addColorStop(1,'rgba(150,70,30,.24)');c.fillStyle=g;c.fillRect(0,0,1920,1080);c.strokeStyle='#a9693a';c.lineWidth=4;for(let i=-1;i<12;i++){const x=((60+i*190+k*.35)%2280+2280)%2280-180;c.beginPath();c.moveTo(x,-5);c.lineTo(x,1085);c.stroke();}}
// a drawing (page 1536 x 1024, pad = how much arm was added on the left) with the point px,py of the page at x,y
function pic(c,n,x,y,k,a,px,py,pad=0){const A=a*Math.PI/180,co=Math.cos(A)*k,si=Math.sin(A)*k;draw(c,lay('insidehands',n),(u,v)=>{const p=u-pad-px,q=v-py;return[x+p*co-q*si,y+p*si+q*co];});}
function hand(c,t){const u=t-C2;warm(c,t);const land=sm(u,.10,.34),dip=20*sin(cl((u-.33)/.22)*Math.PI),e=mix(0,1,land);pic(c,'open',960,640+dip,1.12,-3+.8*sin(t*3),930,470,700);
 germ(c,{x:mix(560,965,e),y:mix(-170,590,land*land)+dip-(u>.33?16*sin(cl((u-.40)/.2)*Math.PI):0),L:270,a:mix(-150,-8,e),t,seed:4,ours:true,wake:.35*sm(u,.42,.6),fall:1-land});if(u<.2){c.fillStyle=`rgba(255,246,220,${1-sm(u,0,.2)})`;c.fillRect(0,0,1920,1080);}}
function peach(c,t){const u=t-C3,e=sm(u,0,.3),y=mix(150,0,e)-16*sin(cl((u-.22)/.3)*Math.PI);warm(c,t,-210);pic(c,'peach',1040,640+y,1.42,mix(-9,-2,e)+.6*sin(t*3),990,460,700);germ(c,{x:914+4*sin(t*2),y:511+y+3*sin(t*3),L:312,a:mix(-34,-20,e),t,seed:4,ours:true,wake:.25*sin(cl(u/.6)*Math.PI),fall:.5*(1-e)});}
function spoon(c,t){const u=t-C5,e=sm(u,0,.34),go=Math.pow(cl((u-.38)/.32),2),x=960-460*go,y=640+mix(420,0,e)-14*sin(cl((u-.26)/.24)*Math.PI),k=1.16+.5*go;warm(c,t,-340*go);pic(c,'spoon',x,y,k,mix(7,-2,e)+3*go,330,400);germ(c,{x:x-6*k+4*sin(t*2),y:y-152*k,L:236*k/1.16,a:-10+2*sin(t*3)+8*go,t,seed:4,ours:true,wake:.2,fall:.3+.7*go});}
function frame(c,t){(t<C1?cave:t<C2?pipe:t<C3?hand:t<C4?peach:t<C5?hill:t<C6?spoon:throat)(c,t);}
module.exports={frame,cave,pipe,hand,peach,hill,spoon,throat,END:C7,TIMES:{C0,C1,C2,C3,C4,C5,C6,C7}};if(require.main===module)S.run(module.exports);
