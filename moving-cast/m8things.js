// Things of Episode 3, scene 8: the old newspaper cartoon, Jayden's phone, the tea towel, the bucket. Drawn in code
const C=require('./core'),{cl,mix,sm,rot,sin,cos,createCanvas}=C,INK='#1a1512',path=require('path');
const {GlobalFonts}=require('@napi-rs/canvas');GlobalFonts.registerFromPath(path.join(__dirname,'art/poppins-label.ttf'),'LABEL');GlobalFonts.registerFromPath(path.join(__dirname,'art/im-fell-double-pica.ttf'),'CAPF');
// ---------------------------------------------------------------- the cartoon: our own, in the manner of 1909: pen and ink, no colour. Mary as the newspapers wanted her: a cook who drops skulls into a frying pan. drawn once
const PAPER='#ece2ca',PEN='#1d1916';
const hexl=c=>{const v=c[0]==='#'?[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)):[0,0,0];return .3*v[0]+.59*v[1]+.11*v[2];};
function hatch(x,gap,w,a,cross){const n=Math.round(gap*8),t=createCanvas(n,n),q=t.getContext('2d');q.fillStyle=PAPER;q.fillRect(0,0,n,n);q.strokeStyle=PEN;q.lineWidth=w;for(let i=-n;i<2*n;i+=gap){q.beginPath();if(a>0){q.moveTo(i,-1);q.lineTo(i+n+2,n+1);}else{q.moveTo(i+n+2,-1);q.lineTo(i,n+1);}q.stroke();if(cross){q.beginPath();q.moveTo(i+n+2,-1);q.lineTo(i,n+1);q.stroke();}}return x.createPattern(t,'repeat');}
let CART=null;
const CW=1000,CH=900;
function cartoon(){if(CART)return CART;const cv=createCanvas(CW*2,CH*2),c=cv.getContext('2d');c.scale(2,2);c.lineJoin=c.lineCap='round';
 const H1=hatch(c,9,1.5,1),H2=hatch(c,7,2,1),H3=hatch(c,7,2.1,1,true),H4=hatch(c,6,2.8,1,true),ton=q=>{const l=hexl(q);return l<48?PEN:l<96?H4:l<140?H3:l<182?H2:l<200?H1:PAPER;};
 c.fillStyle=PAPER;c.fillRect(0,0,CW,CH);
 const P=(d,f,w=5)=>{c.beginPath();d();if(f){c.fillStyle=f;c.fill();}if(w){c.strokeStyle=PEN;c.lineWidth=w;c.stroke();}};
 // the wall behind her in long pen strokes, darker toward the corners
 c.strokeStyle='rgba(29,25,22,.55)';c.lineWidth=1.5;for(let i=0;i<74;i++){const y=190+i*7.4,l=150-90*sin(i/74*Math.PI),r=CW-(140-86*sin(i/74*Math.PI));c.beginPath();c.moveTo(22,y);c.lineTo(l+((i*37)%46),y+2);c.stroke();c.beginPath();c.moveTo(r-((i*53)%46),y-1);c.lineTo(CW-22,y);c.stroke();}
 // she
 const {mary}=require('./m7crew'),m=mary();m.tint=ton;{const o=m.D.parts.serveN;m.D.parts={...m.D.parts,serveN:{sil:o.sil,cols:o.cols}};require('./m7crew').trim(m,'serveN',[474,900],[474,300]);}m.g.poses.fry={back:m.g.poses.wave.back.map(a=>a.part.length===0?{...a,S:[662,440],E:[752,600],W:[884,470]}:a),front:m.g.poses.serve?m.g.poses.serve.front:[]};
 const k=.735,ox=318,oy=1284,T=q=>[ox+(q[0]-500)*k,oy+(q[1]-1500)*k];
 m.draw(c,{pose:'fry',look:'front',head:5,face:{gaze:[.85,.7],worry:-3.1,brow:-1.05,smile:1.05,lid:.24}},T,k);
 // a skull. x,y middle, r half its width, a turned
 const skull=(x,y,r,a)=>{c.save();c.translate(x,y);c.rotate(a*Math.PI/180);c.scale(r/50,r/50);const w=250/r;P(()=>{c.moveTo(-28,24);c.bezierCurveTo(-58,14,-58,-52,0,-54);c.bezierCurveTo(58,-52,58,14,28,24);c.lineTo(25,50);c.quadraticCurveTo(0,60,-25,50);c.closePath();},PAPER,w);
  c.save();c.beginPath();c.moveTo(28,24);c.bezierCurveTo(58,14,58,-52,0,-54);c.bezierCurveTo(36,-44,40,0,16,24);c.closePath();c.fillStyle=H2;c.fill();c.restore();
  for(const s of[-1,1])P(()=>{c.ellipse(s*21,-4,14,16,s*.25,0,7);},PEN,0);P(()=>{c.moveTo(0,10);c.lineTo(-7,24);c.lineTo(7,24);c.closePath();},PEN,0);c.strokeStyle=PEN;c.lineWidth=w*.6;for(const i of[-15,-5,5,15]){c.beginPath();c.moveTo(i,33);c.lineTo(i,50);c.stroke();}c.beginPath();c.moveTo(-25,34);c.quadraticCurveTo(0,40,25,34);c.stroke();c.restore();};
 // the stove
 P(()=>c.rect(490,772,480,170),H4,6);P(()=>c.rect(470,746,506,34),H2,6);for(const x of[560,730,900])P(()=>c.arc(x+22,832,18,0,7),PAPER,5);
 // flames under the pan
 for(const [x,h]of[[640,42],[690,54],[742,60],[796,54],[846,42]])P(()=>{const X=x+22;c.moveTo(X-19,745);c.bezierCurveTo(X-26,745-h*.5,X-4,745-h*.6,X+3,745-h);c.bezierCurveTo(X+10,745-h*.6,X+28,745-h*.4,X+19,745);},PAPER,4);
 // the pan, over the bowl of the spoon she holds in that drawing: its handle is the pan's handle
 {const a=T([462,628]),b=T([462,668]);P(()=>{c.moveTo(...a);c.lineTo(600,a[1]+2);c.lineTo(600,b[1]+16);c.lineTo(b[0],b[1]+2);c.closePath();},PEN,4);c.strokeStyle=PAPER;c.lineWidth=3;c.beginPath();c.moveTo(a[0]+16,a[1]+9);c.lineTo(556,a[1]+11);c.stroke();m.set(c,T,k);m.part('serveN',m.held.N);}
 c.save();c.translate(22,34);P(()=>{c.moveTo(556,604);c.bezierCurveTo(566,672,600,682,640,684);c.lineTo(850,684);c.bezierCurveTo(892,682,924,672,934,604);c.closePath();},PEN,6);P(()=>c.ellipse(745,602,192,40,0,0,7),H3,8);P(()=>c.ellipse(745,608,166,29,0,0,7),PAPER,3);
 // the ones that are in it already
 c.save();c.beginPath();c.rect(560,400,372,210);c.ellipse(745,608,176,32,0,0,Math.PI);c.clip();skull(652,582,40,-16);skull(836,584,40,20);skull(744,592,44,-4);c.restore();c.restore();
 c.strokeStyle=PEN;c.lineWidth=3.4;for(const [x,y,a]of[[616,590,-.7],[918,586,.7],[716,562,-.2],[822,562,.25]]){c.beginPath();c.moveTo(x,y);c.lineTo(x+22*sin(a),y-24*cos(a));c.stroke();}
 // one falls, one still in her hand
 skull(806,506,35,28);c.lineWidth=3.2;for(const [x,y0,y1]of[[782,428,452],[808,416,446],[834,428,452]]){c.beginPath();c.moveTo(x,y0);c.lineTo(x+1,y1);c.stroke();}
 const HD=m.held.F(958,566),h=T(HD);skull(h[0]-4,h[1]-34,36,10);
 // smoke
 c.lineWidth=3.4;for(const [x,s]of[[896,1],[932,-1]]){c.beginPath();c.moveTo(x,560);for(let i=1;i<=60;i++)c.lineTo(x+s*13*sin(i*.21)+i*.2,560-i*4.6);c.stroke();}
 c.strokeStyle=PAPER;c.lineWidth=14;c.strokeRect(3,3,CW-6,CH-6);
 // headline
 c.fillStyle=PAPER;c.fillRect(12,12,CW-24,164);c.textAlign='center';c.textBaseline='alphabetic';c.font='132px CAPF';const s='TYPHOID MARY',w=c.measureText(s).width,z=Math.min(1,900/w);c.save();c.translate(CW/2,140);c.scale(z,1);c.lineWidth=6;c.strokeStyle=PEN;c.strokeText(s,0,0);c.fillStyle=PEN;c.fillText(s,0,0);c.restore();
 c.strokeStyle=PEN;c.lineWidth=6;c.beginPath();c.moveTo(20,172);c.lineTo(CW-20,172);c.stroke();c.lineWidth=2;c.beginPath();c.moveTo(20,181);c.lineTo(CW-20,181);c.stroke();c.lineWidth=7;c.strokeRect(12,12,CW-24,CH-24);
 // a hundred and some years of lying in a drawer
 const g=c.createRadialGradient(CW/2,CH/2,300,CW/2,CH/2,720);g.addColorStop(0,'rgba(150,104,40,0)');g.addColorStop(1,'rgba(150,104,40,.26)');c.fillStyle=g;c.fillRect(0,0,CW,CH);c.strokeStyle='rgba(120,90,50,.35)';c.lineWidth=2.4;c.beginPath();c.moveTo(0,474);c.lineTo(CW,468);c.stroke();
 return CART=cv;}
// ---------------------------------------------------------------- the phone, close, as Jayden sees it. o: {typed: how many letters, load 0..1, res 0..1 (the result comes up), kb 0..1 (keyboard), key:{L:[x,y,down],R:[x,y,down]} where the thumbs are, scroll}
const WORD='MARY COOK TYPHOID',ROW=[['QWERTYUIOP',0],['ASDFGHJKL',.5],['ZXCVBNM',1.5]],KX=562,KW=80,KY=758,KH=88;
const keyAt=ch=>{if(ch===' ')return[960,KY+3*KH];for(let r=0;r<3;r++){const i=ROW[r][0].indexOf(ch);if(i>=0)return[KX+(i+ROW[r][1]+.5)*KW,KY+r*KH];}return[960,900];};
const rr=(c,x,y,w,h,r)=>{c.beginPath();c.roundRect(x,y,w,h,r);};
function phone(c,t,o,skin){const kb=o.kb??1,res=o.res||0,sc=o.scroll||0;
 // light of the screen on what is round it
 const g=c.createRadialGradient(960,560,380,960,560,1050);g.addColorStop(0,'rgba(196,222,255,.34)');g.addColorStop(1,'rgba(196,222,255,0)');c.fillStyle=g;c.fillRect(0,0,1920,1200);
 rr(c,498,22,924,1300,78);c.fillStyle='#2a2c31';c.fill();c.strokeStyle=INK;c.lineWidth=11;c.stroke();rr(c,510,34,900,1300,68);c.strokeStyle='#5a5e67';c.lineWidth=5;c.stroke();
 c.save();rr(c,532,60,856,1300,46);c.clip();c.fillStyle='#fbfaf6';c.fillRect(532,60,856,1200);
 // result: comes up from below
 if(res>0){const y=mix(980,232,res)-sc;c.fillStyle='#fbfaf6';c.fillRect(532,y-20,856,1200);c.drawImage(cartoon(),552,y,816,816*CH/CW);c.strokeStyle='#c9c3b2';c.lineWidth=3;c.strokeRect(552,y,816,816*CH/CW);const y2=y+816*CH/CW;c.fillStyle='#c4ccd6';rr(c,560,y2+30,700,26,13);c.fill();rr(c,560,y2+74,560,26,13);c.fill();}
 else{c.fillStyle='#e7e9ee';for(const [y,w]of[[272,520],[330,660],[388,420]]){rr(c,566,y,w,24,12);c.fill();}}
 // the bar with what he types
 c.fillStyle='#fbfaf6';c.fillRect(532,60,856,160);rr(c,556,92,808,108,54);c.fillStyle='#ffffff';c.fill();c.strokeStyle='#8f97a5';c.lineWidth=5;c.stroke();c.strokeStyle='#5a6270';c.lineWidth=8;c.lineCap='round';c.beginPath();c.arc(606,142,17,0,7);c.stroke();c.beginPath();c.moveTo(619,155);c.lineTo(633,169);c.stroke();
 const n=Math.floor(o.typed||0),s=WORD.slice(0,n);c.font='60px LABEL';c.textAlign='left';c.textBaseline='middle';c.fillStyle=INK;const full=c.measureText(WORD).width,z=Math.min(1,672/full);c.save();c.translate(656,149);c.scale(z,1);c.fillText(s,0,0);const w=c.measureText(s).width;c.restore();if((n<WORD.length&&n>0)||(n===0&&(t*1.6)%1<.6)){c.fillStyle='#2f6fd0';c.fillRect(656+w*z+5,114,6,66);}
 if(o.load>0&&o.load<1){c.fillStyle='#2f6fd0';c.fillRect(532,212,856*o.load,8);}
 // the keyboard
 if(kb>0){const D=(1-kb)*480;c.fillStyle='#d3d7de';c.fillRect(532,KY-62+D,856,500);c.fillStyle='#aeb4be';c.fillRect(532,KY-64+D,856,4);c.textAlign='center';c.font='44px LABEL';ROW.forEach(([L,x0],r)=>[...L].forEach((ch,i)=>{const x=KX+(i+x0+.5)*KW,y=KY+r*KH+D,on=o.press===ch;c.fillStyle='#9aa1ad';rr(c,x-34,y-32,68,72,13);c.fill();c.fillStyle=on?'#a9c7f2':'#ffffff';rr(c,x-34,y-36,68,72,13);c.fill();c.fillStyle=INK;c.fillText(ch,x,y+4);}));const y=KY+3*KH+D;c.fillStyle='#9aa1ad';rr(c,740,y-32,440,72,13);c.fill();c.fillStyle=o.press===' '?'#a9c7f2':'#ffffff';rr(c,740,y-36,440,72,13);c.fill();c.fillStyle='#2f6fd0';rr(c,1196,y-36,178,72,13);c.fill();c.strokeStyle='#fff';c.lineWidth=8;c.beginPath();c.moveTo(1256,y);c.lineTo(1312,y);c.moveTo(1290,y-20);c.lineTo(1312,y);c.lineTo(1290,y+20);c.stroke();}
 c.restore();
 if(o.R)thumb(c,...o.R,1,skin);if(o.L)thumb(c,...o.L,-1,skin);}
// a thumb coming in from below: x,y its tip. side 1 from the right, -1 from the left
function thumb(c,x,y,dn,side,T=q=>q){const a=side*-27*Math.PI/180;c.save();c.translate(x,y);c.scale(side,1);c.rotate(-27*Math.PI/180);void a;const k=1-.03*dn;c.scale(k,k);c.lineJoin=c.lineCap='round';
 const d=()=>{c.beginPath();c.moveTo(-58,620);c.bezierCurveTo(-60,420,-66,300,-56,190);c.bezierCurveTo(-62,130,-62,70,-50,28);c.bezierCurveTo(-34,-22,34,-24,52,26);c.bezierCurveTo(66,72,66,130,64,190);c.bezierCurveTo(92,300,128,420,150,620);c.closePath();};
 c.fillStyle='rgba(30,30,50,.20)';c.save();c.translate(-16+6*dn,18-10*dn);d();c.fill();c.restore();d();c.fillStyle=T('#ce8252');c.fill();c.save();c.clip();c.fillStyle=T('#ac603e');c.beginPath();c.moveTo(70,10);c.bezierCurveTo(40,60,40,130,40,190);c.bezierCurveTo(58,300,84,420,104,640);c.lineTo(200,640);c.lineTo(160,100);c.closePath();c.fill();c.restore();d();c.strokeStyle=INK;c.lineWidth=11;c.stroke();
 c.beginPath();c.moveTo(-27,62);c.bezierCurveTo(-32,20,-20,0,2,-1);c.bezierCurveTo(24,0,34,20,29,62);c.quadraticCurveTo(2,76,-27,62);c.closePath();c.fillStyle=T('#eab08c');c.fill();c.strokeStyle=INK;c.lineWidth=5.5;c.stroke();c.lineWidth=5;c.beginPath();c.moveTo(-30,176);c.quadraticCurveTo(-4,188,20,178);c.moveTo(-22,196);c.quadraticCurveTo(-4,204,12,198);c.stroke();c.restore();}
// ---------------------------------------------------------------- the tea towel, white with two blue stripes (as in desstand 'dry'). P: outline points, stripes across the lower end
const TW='#fdfcfa',TS='#e2dcd5',TB='#4579b8';
// laid over something round: x,y the top of what it lies on, w how wide, h how far it hangs down, u 0 hanging from a hand (narrow) .. 1 spread over it
function drape(c,x,y,w,h,o={}){const T=o.tint||(q=>q),sw=o.sway||0,lw=o.lw||6;c.save();c.translate(x,y);c.lineJoin=c.lineCap='round';const X=w/2,b=(u,v)=>[(-X+2*X*u)*(1+.10*v)+sw*v*v*12,-Math.pow(sin(u*Math.PI),.6)*o.dome*(1-v)+h*v+6*v*sin(u*9+1)];
 const edge=(v,r)=>{const L=[];for(let i=0;i<=24;i++)L.push(b(i/24,v));return r?L.reverse():L;},path=L=>{c.beginPath();L.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));};
 path([...edge(0),...[.25,.5,.75].map(v=>b(1,v)),...edge(1,1),...[.75,.5,.25].map(v=>b(0,v))]);c.closePath();c.fillStyle=T(TW);c.fill();c.save();c.clip();
 for(const [v0,v1]of[[.72,.79],[.85,.92]]){path([...edge(v0),...edge(v1,1)]);c.closePath();c.fillStyle=T(TB);c.fill();}
 c.fillStyle=T(TS);for(const [u,d]of[[.30,.05],[.68,.045]]){path([b(u-d*.2,.12),b(u+d,.6),b(u+d*1.4,1.02),b(u-d,1.02)]);c.closePath();c.globalAlpha=.75;c.globalCompositeOperation='multiply';c.fill();c.globalCompositeOperation='source-over';c.globalAlpha=1;}c.restore();
 path([...edge(0),...[.25,.5,.75].map(v=>b(1,v)),...edge(1,1),...[.75,.5,.25].map(v=>b(0,v))]);c.closePath();c.strokeStyle=INK;c.lineWidth=lw;c.stroke();c.lineWidth=lw*.6;path([b(.30,.10),b(.33,.45),b(.32,.66)]);c.stroke();path([b(.70,.16),b(.67,.5)]);c.stroke();c.restore();}
// a zinc bucket with suds: x,y the middle of its foot, w its width at the top
function bucket(c,x,y,w,t,o={}){const T=o.tint||(q=>q),k=w/200;c.save();c.translate(x,y);c.scale(k,k);c.lineJoin=c.lineCap='round';const P=(d,f,l=8)=>{c.beginPath();d();if(f){c.fillStyle=T(f);c.fill();}if(l){c.strokeStyle=INK;c.lineWidth=l;c.stroke();}};
 if(!o.front){P(()=>c.ellipse(0,-190,100,24,0,0,7),'#7d8086');}
 else{const body=()=>{c.moveTo(-100,-190);c.lineTo(-76,-4);c.quadraticCurveTo(0,20,76,-4);c.lineTo(100,-190);c.ellipse(0,-190,100,24,0,0,Math.PI);};P(body,'#b5b8be',0);c.save();c.beginPath();body();c.clip();P(()=>{c.moveTo(34,-190);c.lineTo(26,30);c.lineTo(120,30);c.lineTo(120,-200);c.closePath();},'#90949b',0);P(()=>{c.moveTo(-74,-160);c.lineTo(-58,-20);c.lineTo(-46,-16);c.lineTo(-58,-156);c.closePath();},'#d9dbdf',0);c.restore();c.beginPath();body();c.strokeStyle=INK;c.lineWidth=8;c.stroke();for(const Y of[-116,-52]){const r=mix(100,76,(Y+190)/186);P(()=>c.ellipse(0,Y,r-2,20,0,.12,Math.PI-.12),null,5);}
  // suds over the rim
  const B=[[-82,-196,22],[-50,-204,27],[-14,-210,30],[24,-206,28],[58,-202,26],[86,-194,19],[-66,-184,18],[40,-184,20],[-4,-182,22]].map(([a,b,r],i)=>[a+1.6*sin(t*1.7+i*2),b+1.6*sin(t*1.3+i),r*(1+.05*sin(t*2.2+i*1.7))]);for(const [a,b,r]of B){c.beginPath();c.arc(a,b,r+4,0,7);c.fillStyle=T('#6f93b5');c.fill();}for(const [a,b,r]of B){c.beginPath();c.arc(a,b,r,0,7);c.fillStyle=T('#dbe7f2');c.fill();}for(const [a,b,r]of B){c.beginPath();c.arc(a-r*.12,b-r*.16,r*.8,0,7);c.fillStyle=T('#ffffff');c.fill();}}
 c.restore();}
module.exports={cartoon,CW,CH,phone,thumb,drape,bucket,WORD,keyAt,TW,TS,TB};
if(require.main===module){C.fs.writeFileSync('/tmp/m48/cart.jpg',cartoon().toBuffer('image/jpeg',90));const cv=createCanvas(3840,1900),c=cv.getContext('2d');c.fillStyle='#8f3a33';c.fillRect(0,0,3840,1900);phone(c,1,{typed:7,kb:1,press:'O',L:[...keyAt('R'),0],R:[...keyAt('O'),1]});c.translate(1920,0);phone(c,1,{typed:17,kb:0,res:1,R:[1330,930,0]});c.setTransform(1,0,0,1,0,0);c.fillStyle='#fdc846';c.fillRect(0,1085,3840,900);bucket(c,400,1700,260,1);bucket(c,400,1700,260,1,{front:true});drape(c,1000,1300,190,330,{dome:26});drape(c,1600,1300,300,240,{dome:90});C.fs.writeFileSync('/tmp/m48/ph.jpg',cv.toBuffer('image/jpeg',88));}
