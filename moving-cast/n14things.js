// Things for scenes 14 to 16 of Episode 4, drawn in code (1 Jan 2027): esky, tray, syringe, the paper on the table, Doctor Moala's hall chair on its own, galahs
//   esky(c,x,y,w)  shut, as it stands on the table: x middle, y where it stands, w how wide       inside(c,t,u) the whole picture: the lid goes up (u 0..1), one left in the rack
//   tray(c,x,y,w) steel tray with cotton and two little bottles, y = its front lower edge; trayFront(c,x,y,w) its front wall once more (something lies in it)      syringe(c,x,y,L,a) lies with its middle at x,y, needle to the left
//   sheet(c,Q,o) the form lying on the table, Q = its four corners on the page (far left, far right, near right, near left)      chair(c,M,T,s) the chair of people/moalaform.js whole and alone, M = moalaForm()
//   perched(c,x,y,s,o) a galah that sits, feet at x,y, s = its height, looks to the LEFT, o.dir -1 to the right, o.head degrees (flying ones: T.galah in things4.js)
const S3=require('./set3'),{cl,mix,sm,sin,cos,R,poly}=S3,F4=require('./form4'),INK='#1a1512';
const P=(c,f,w,fn,st=INK)=>{c.beginPath();fn();if(f){c.fillStyle=f;c.fill();}if(w){c.strokeStyle=st;c.lineWidth=w;c.lineJoin=c.lineCap='round';c.stroke();}};
const Q=(c,pts,f,w,st)=>P(c,f,w,()=>{pts.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();},st);
function esky(c,x,y,w,o={}){const k=w/300;c.save();c.translate(x,y);c.scale(k,k);const lw=3.4/k;
 // handle behind, box seen from the corner
 P(c,null,22+lw*2,()=>{c.moveTo(-104,-196);c.lineTo(-96,-262);c.quadraticCurveTo(-92,-280,-70,-278);c.lineTo(76,-266);c.quadraticCurveTo(98,-262,100,-240);c.lineTo(102,-120);});P(c,null,22,()=>{c.moveTo(-104,-196);c.lineTo(-96,-262);c.quadraticCurveTo(-92,-280,-70,-278);c.lineTo(76,-266);c.quadraticCurveTo(98,-262,100,-240);c.lineTo(102,-120);},'#2f6fae');
 Q(c,[[-146,-172],[40,-150],[40,0],[-136,-24]],'#4a93d6',lw);Q(c,[[40,-150],[146,-176],[138,-26],[40,0]],'#2f6fae',lw);
 Q(c,[[-150,-212],[-20,-240],[150,-216],[40,-186]],'#fbf6ea',lw);Q(c,[[-150,-212],[40,-186],[40,-146],[-152,-170]],'#f0e7d6',lw);Q(c,[[40,-186],[150,-216],[152,-178],[40,-146]],'#cfc6b6',lw);
 Q(c,[[88,-172],[114,-178],[112,-108],[90,-102]],'#2f6fae',lw);c.restore();}
const bottle=(c,x,y,h,col,lw)=>{const w=h*.44;P(c,'#dcecf0',lw,()=>{c.moveTo(x-w/2,y);c.lineTo(x-w/2,y-h*.62);c.quadraticCurveTo(x-w/2,y-h*.72,x-w*.26,y-h*.76);c.lineTo(x+w*.26,y-h*.76);c.quadraticCurveTo(x+w/2,y-h*.72,x+w/2,y-h*.62);c.lineTo(x+w/2,y);c.closePath();});P(c,col,0,()=>c.rect(x-w*.38,y-h*.5,w*.76,h*.34));P(c,'#9aa2aa',lw,()=>c.rect(x-w*.36,y-h,w*.72,h*.22));};
function tray(c,x,y,w,o={}){const k=w/400;c.save();c.translate(x,y);c.scale(k,k);const lw=3.2/k;S3.shade(c,14,-4,214,26,.28,'80,30,8');
 Q(c,[[-176,-92],[150,-100],[204,-30],[-206,-22]],'#c9ced4',lw);Q(c,[[-158,-82],[138,-88],[172,-44],[-176,-38]],'#8f979f',lw*.7);
 P(c,'#fffaf0',lw,()=>{c.moveTo(-132,-62);c.bezierCurveTo(-150,-92,-126,-112,-106,-106);c.bezierCurveTo(-92,-126,-58,-118,-56,-98);c.bezierCurveTo(-34,-94,-34,-64,-54,-58);c.closePath();});P(c,'#e6dccb',0,()=>{c.moveTo(-122,-62);c.quadraticCurveTo(-90,-78,-52,-66);c.lineTo(-56,-60);c.closePath();});
 if(o.bottles!==false){bottle(c,96,-64,72,'#fbf6ea',lw);bottle(c,138,-58,56,'#f3e0a0',lw);}c.restore();}
const trayFront=(c,x,y,w)=>{const k=w/400;c.save();c.translate(x,y);c.scale(k,k);const lw=3.2/k;Q(c,[[-206,-26],[204,-34],[186,6],[-190,12]],'#dfe3e7',lw);P(c,'#b4bbc2',0,()=>{c.moveTo(-196,-4);c.lineTo(194,-12);c.lineTo(188,2);c.lineTo(-190,8);c.closePath();});c.restore();};
function syringe(c,x,y,L,a=0,o={}){const k=L/420;c.save();c.translate(x,y);c.rotate(a*R);c.scale(k,k);const lw=(o.lw||3.2)/k;
 if(!o.cap){P(c,null,lw*1.15,()=>{c.moveTo(-210,0);c.lineTo(-108,0);});P(c,null,lw*.45,()=>{c.moveTo(-206,0);c.lineTo(-108,0);},'#dfe6ea');Q(c,[[-118,-10],[-86,-14],[-86,14],[-118,10]],'#f0a13c',lw);}else P(c,'#f0813c',lw,()=>c.roundRect(-214,-15,132,30,12));
 Q(c,[[112,-9],[196,-9],[196,9],[112,9]],'#eef2f4',lw);P(c,'#eef2f4',lw,()=>c.roundRect(192,-32,16,64,6));P(c,'#e3edf1',lw,()=>c.roundRect(-86,-25,200,50,8));P(c,'#9ccbe0',0,()=>c.rect(-76,-15,112,30));P(c,'#4b5a64',0,()=>c.rect(36,-17,16,34));for(let i=0;i<5;i++)P(c,null,lw*.5,()=>{c.moveTo(-62+i*22,-20);c.lineTo(-62+i*22,-6);},'#5b6a74');P(c,'#eef2f4',lw,()=>c.roundRect(108,-36,12,72,5));c.restore();}
// the form on the table. u,v 0..1 over the sheet; side back: a line with the cow on it, a line with nothing (or his name) on it
function sheet(c,q,o={}){const at=(u,v)=>{const a=[mix(q[0][0],q[1][0],u),mix(q[0][1],q[1][1],u)],b=[mix(q[3][0],q[2][0],u),mix(q[3][1],q[2][1],u)];return[mix(a[0],b[0],v),mix(a[1],b[1],v)];},L=(Z,w,col)=>P(c,null,w,()=>Z.forEach(([u,v],i)=>{const p=at(u,v);i?c.lineTo(...p):c.moveTo(...p);}),col);
 Q(c,q.map(([x,y])=>[x+4,y+4]),'rgba(70,24,6,.30)',0);Q(c,q,'#f6eedd',o.lw||2.6);for(const u of[.33,.66])L([[u,0],[u,1]],1,'#cdbfa6');for(const v of[.33,.66])L([[0,v],[1,v]],1,'#cdbfa6');
 const s=.42,f=([a,b])=>[.36+a*s,.30+b*s*1.0];for(const z of F4.partial(F4.COW,1).out)L(z.map(f),o.pw||1.6,F4.PENCIL);L([[.14,.60],[.86,.60]],o.pw||1.6,F4.PENCIL);L([[.14,.86],[.86,.86]],o.pw||1.6,F4.PENCIL);}
// ---------------------------------------------------------------- the esky from above, open
function inside(c,t,u,o={}){c.setTransform(1,0,0,1,0,0);c.fillStyle='#d4660f';c.fillRect(0,0,1920,1080);c.setTransform(1,0,0,1,0,130);c.strokeStyle='rgba(110,40,6,.55)';c.lineWidth=5;for(const [a,b]of[[-60,-90],[70,40],[330,310],[620,640],[905,930]]){c.beginPath();c.moveTo(0,a);c.lineTo(1920,b);c.stroke();}
 Q(c,[[0,-130],[610,-130],[150,1000],[0,1000]],'rgba(255,196,60,.30)',0);S3.shade(c,1010,1010,900,150,.30,'90,30,6');const lw=9;
 // the box: front wall, the white rim, the white inside, the rack
 Q(c,[[372,560],[1548,560],[1496,1180],[424,1180]],'#4a93d6',lw);Q(c,[[372,560],[470,560],[514,1180],[424,1180]],'#62a7e4',0);Q(c,[[372,560],[1548,560],[1540,650],[380,650]],'#2f6fae',0);P(c,null,lw,()=>{c.moveTo(372,560);c.lineTo(424,1180);c.moveTo(1548,560);c.lineTo(1496,1180);});
 Q(c,[[352,540],[520,176],[1400,176],[1568,540],[1568,604],[352,604]],'#d9d0c0',lw);Q(c,[[352,540],[520,176],[1400,176],[1568,540]],'#fbf6ea',lw);
 Q(c,[[452,500],[586,214],[1334,214],[1468,500]],'#b9c6cf',lw);Q(c,[[586,214],[1334,214],[1352,262],[568,262]],'#dbe5ea',0);
 // the grey rack with its holes
 Q(c,[[478,500],[578,276],[1342,276],[1442,500]],'#7d8a95',6);const hole=(i,j)=>{const v=j?.72:.26,y=mix(276,500,v),x0=mix(578,478,v),x1=mix(1342,1442,v);return[mix(x0,x1,(i+.5)/6),y,mix(34,44,v)];};
 for(let j=0;j<2;j++)for(let i=0;i<6;i++){const [x,y,r]=hole(i,j);P(c,'#37424b',5,()=>c.ellipse(x,y,r,r*.50,0,0,7));P(c,'#55626c',0,()=>c.ellipse(x,y+r*.20,r*.74,r*.24,0,0,7));}
 // the last one: it stands in its hole, needle down, plunger up
 const [hx,hy,hr]=hole(4,1);P(c,'rgba(20,30,40,.35)',0,()=>c.ellipse(hx+62,hy+14,70,15,-.1,0,7));c.save();c.beginPath();c.rect(0,-200,1920,200+hy+6);c.ellipse(hx,hy+6,hr*.74,hr*.30,0,0,7);c.clip();syringe(c,hx+5,hy-84,340,-88,{lw:7,cap:1});c.restore();P(c,null,5,()=>c.ellipse(hx,hy,hr,hr*.5,0,.15,Math.PI-.15));
 // a strip of tape in front of it, and whose it is
 c.save();c.translate(hx-6,568);c.rotate(-.02);Q(c,[[-150,-40],[146,-44],[152,38],[-146,42]],'#f6e7b4',6);c.fillStyle='#2b3a55';c.font='64px CHALK';c.textAlign='center';c.textBaseline='middle';c.fillText('JAYDEN',0,4);c.restore();c.textAlign='left';c.textBaseline='alphabetic';
 // the lid, hinge at the back: first its top, then we look at its inside. her fingers hold its edge
 const th=mix(8,106,u)*R,fy=176+364*cos(th)-560*sin(th),g=sin(th),x0=352-130*g,x1=1568+130*g,top=fy>176-4;if(fy>-420){const pts=[[520,176],[1400,176],[x1,fy],[x0,fy]];Q(c,pts,top?'#fbf6ea':'#e6ddcc',lw);const d=52*cos(th*.6);Q(c,[[x0,fy],[x1,fy],[x1,fy+d],[x0,fy+d]],top?'#d9d0c0':'#fbf6ea',lw);
  for(let i=0;i<4;i++){const x=990+i*74;P(c,'#c98a5a',lw,()=>c.roundRect(x,fy-46,64,92,30));P(c,'#e0a87c',0,()=>c.roundRect(x+14,fy+10,36,26,12));}}}
// ---------------------------------------------------------------- her chair, whole (in the drawing most of it is behind her)
function chair(c,M,T,s){M.set(c,T,s);const W=(x,y)=>[x,y],a='#ae7044',b='#8f5833',Z=(q,col)=>{M.poly(q,W,col);M.line(q.concat([q[0]]),W,8);};
 Z([[346,972],[378,972],[382,1376],[352,1376]],b);Z([[330,516],[362,512],[374,972],[342,974]],b);for(const [y0,y1]of[[524,588],[640,701],[758,824]]){Z([[358,y0],[780,y0],[780,y1],[360,y1]],a);M.poly([[362,y1-11],[780,y1-11],[780,y1-4],[362,y1-4]],W,b);}
 Z([[196,1010],[334,966],[792,998],[812,1040],[690,1082]],a);Z([[196,1010],[690,1082],[690,1120],[200,1048]],b);M.part('chairB',W);M.part('chairS',(x,y)=>x>365&&x<408&&y>1018&&y<1118?[x-9999,y]:[x,y]);}
// ---------------------------------------------------------------- galahs
const C4={body:'#fb6a86',hi:'#ff8aa0',head:'#fcc0cb',headS:'#f09bad',grey:'#b9b0b6',dark:'#5f5d66',mid:'#8d8a93',beak:'#efe6cf'};
function perched(c,x,y,s,o={}){const k=s/210;c.save();c.translate(x,y);c.scale((o.dir||1)*k,k);const lw=(o.lw||2.6)/k;
 Q(c,[[26,-54],[54,-50],[76,26],[46,34]],C4.dark,lw);P(c,C4.body,lw,()=>{c.moveTo(-30,-150);c.bezierCurveTo(-58,-110,-54,-44,-18,-8);c.bezierCurveTo(6,6,34,-20,40,-60);c.bezierCurveTo(42,-110,24,-140,8,-156);c.closePath();});P(c,C4.grey,lw,()=>{c.moveTo(0,-132);c.bezierCurveTo(36,-130,56,-80,54,-6);c.bezierCurveTo(20,-18,-8,-60,0,-132);c.closePath();});P(c,null,lw*.9,()=>{c.moveTo(-14,-6);c.lineTo(-16,2);c.moveTo(4,-6);c.lineTo(4,2);});
 c.translate(-10,-150);c.rotate((o.head||0)*R);c.translate(10,150);P(c,C4.body,lw,()=>c.ellipse(-12,-170,32,30,0,0,7));P(c,C4.head,lw*.8,()=>{c.moveTo(-44,-176);c.bezierCurveTo(-40,-210,-4,-216,16,-196);c.lineTo(32,-190);c.lineTo(18,-176);c.bezierCurveTo(0,-180,-24,-184,-44,-176);c.closePath();});P(c,C4.beak,lw*.9,()=>{c.moveTo(-42,-172);c.bezierCurveTo(-60,-168,-60,-152,-48,-142);c.bezierCurveTo(-46,-152,-38,-152,-32,-156);c.closePath();});P(c,'#2a2228',0,()=>c.arc(-22,-168,4.6,0,7));c.restore();}
module.exports={esky,tray,trayFront,syringe,sheet,inside,chair,perched,P,Q,INK};
