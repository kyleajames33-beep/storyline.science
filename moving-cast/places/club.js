// The bowls club (Episode 3). Built by build_club.py.   const K=require('./places/club');  K.hall() K.table() K.door() K.board() K.kitchen() K.bench() K.sink()
//   A.back(c,t,o) -> people -> A.front(c,t,o)
//   hall    three tables, each a front piece of its own: A.tabL(c) A.tabR(c) A.tabF(c); people sit behind them on the green chairs. A.front draws all three (o.tabL:false leaves one out). For people at different depths call them yourself, far ones first: people, A.tabL, A.tabR, people, A.tabF
//           floor at the far wall y 690, big table's cloth: back edge from (262,805) to (1395,713), front edge from (430,885) to (1583,755). size(y) = height of somebody standing. doorway x 1682..1864, y 300..688, middle 1772; board on the wall corners (1130,285) (1542,295) (1542,502) (1130,502)
//   table   one table straight on: cloth back edge y 783, front edge y 895, hanging to y 1020; chairs' middles x 360 760 1160 1560, chair tops y 672; sitting: head top about y 390; standing behind: 1000 tall, feet y 1140. board x 1112..1829, y 156..530, middle line x 1472
//   door    kitchen doorway x 702..1214, y 124..952, middle 958; feet y 955..970, 690 tall; o.out(c) draws somebody in the kitchen, behind the frame
//   board   clean black x 96..1825, y 76..963; middle line x 960, line under the headings y 215. A.write(c,text,x,y,size,k) chalk, k 0..1 how much is written; A.rub(c,[x0,y0,x1,y1],k) wiped out with a grey smear, k 0..1; o.lines:false no chalk lines; o.chalk1/2/3, o.duster false = in somebody's hand
//   kitchen steel bench top y 811..893, x 114..1810; behind it people 760 tall with feet at y 1035; doorway x 52..234, y 186..770; serving hatch x 1558..1859, y 270..492 (o.hatch(c) draws somebody in the hall behind it, o.out(c) somebody in the corridor); stove top y 495; sink (690,545); size(y) for people further back
//   bench   the bench straight on: back edge y 902, front edge y 1036; behind it 950 tall with feet at y 1230; tap mouth (874,474); stove x 1590..1880, top y 488; urn (1460,390)
//   sink    basin x 580..1545, y 765..948; rim in front y 946; tap mouth (1263,574); handle (980,668) to (1080,668); soap (1690,810); room for somebody on the left
//   light: morning, soft and white, from the windows
const S=require('../set3'),{Art3,sm,cl,mix,sin,cos,poly,line}=S,{GlobalFonts}=require('@napi-rs/canvas');GlobalFonts.registerFromPath(__dirname+'/../art/patrick-hand-latin-400-normal.ttf','Chalk');
const WHITE='#f7f6f0',chalk=(c,P,w)=>{line(c,P,'rgba(247,246,240,.95)',w);};
// two trees in one layer: the one the point is nearer to moves it
class Two extends Art3{constructor(n,tr){super(n);this.tr=tr;const L=this.Y.layers,a=[],b=[];for(const [col,Q]of L.crown){const m=(tr[0].x+tr[1].x)/2,l=Q.filter(q=>q[0][0]<m),r=Q.filter(q=>q[0][0]>=m);if(l.length)a.push([col,l]);if(r.length)b.push([col,r]);}L.crownA=a;L.crownB=b;}
  view(c,t,H,sky,clouds){S.inside(c,H,x=>{const Y=this.Y.sky;x.fillStyle=Y[Y.length-1][1];x.fillRect(sky[0],sky[1]-20,sky[2]-sky[0],sky[3]-sky[1]+190);S.sky(x,this.Y.sky,sky);S.clouds(x,t,clouds,sky[0],sky[2],'#f4fbff');this.still(x,'view');if(this.Y.layers.crownA.length)this.leaves(x,'crownA',t,this.tr[0]);if(this.Y.layers.crownB.length)this.leaves(x,'crownB',t+2.2,this.tr[1]);this.still(x,'wood');});}}
const FAN=(c,t,x,y,r,sq,w,k,top,ph=0)=>{S.fan(c,t+ph,{x,y,r,sq,w,v:1.05,col:'#c07c44',dk:'#a5672f',lw:4});S.hub(c,x,y-2*k,k,top);};
class Hall{constructor(){this.A=new Two('clubhall',[{x:190,y:400,r:300,k:.42},{x:950,y:400,r:300,k:.42}]);}
  size(y){return 333+(y-690)*.78;}
  back(c,t,o={}){const A=this.A,Y=A.Y;A.view(c,t,Y.holes,[100,220,1020,352],[[260,262,120,2.2],[470,300,86,1.6],[760,286,120,2.0]]);if(o.inside!==false)S.inside(c,Y.doorhole,x=>{A.still(x,'inside');if(o.out)o.out(x);});else S.inside(c,Y.doorhole,x=>A.still(x,'inside'));A.still(c,'room');if(o.line!==false)chalk(c,[[1343.5,292],[1343.5,500]],4.5);
    FAN(c,t,461,46,160,.24,26,.93,0);FAN(c,t,1463,181,109,.22,17,.62,132,1.7);A.flags(c,'flags',Y.flags,t);}
  tabL(c){this.A.put(c,'tabL');}tabR(c){this.A.put(c,'tabR');}tabF(c){this.A.put(c,'tabF');}
  front(c,t,o={}){for(const k of['tabL','tabR','tabF'])if(o[k]!==false)this.A.put(c,k);S.motes(c,t,{n:14,x0:120,x1:1500,y0:230,y1:800,a:.32});}}
class Table{constructor(){this.A=new Two('clubhallc',[{x:250,y:330,r:330,k:.62},{x:880,y:330,r:330,k:.62}]);}
  size(){return 1000;}
  back(c,t,o={}){const A=this.A,Y=A.Y;A.view(c,t,Y.holes,[160,150,975,333],[[420,236,170,3.2],[690,212,130,2.4]]);A.still(c,'room');if(o.line!==false)chalk(c,[[1472,161],[1472,526]],6);if(o.draw)o.draw(c);A.flags(c,'flags',Y.flags,t);if(o.chairs!==false)A.put(c,'chairs');}
  table(c){this.A.put(c,'table');}
  front(c,t,o={}){if(o.table!==false)this.A.put(c,'table');S.motes(c,t,{n:16,x0:150,x1:1700,y0:140,y1:860,a:.34});}}
class Door{constructor(){this.A=new Art3('clubdoor');}
  size(y){return 690+(y-960)*1.1;}
  back(c,t,o={}){const A=this.A,Y=A.Y;S.inside(c,Y.doorhole,x=>{A.still(x,'inside');if(o.steam!==0)S.steam(x,1120,494,t,.9,o.steam??.6,{w:20,lean:8});if(o.out)o.out(x);});A.still(c,'room');A.flags(c,'flags',Y.flags,t);}
  front(c,t){S.motes(c,t,{n:12,x0:200,x1:1750,y0:120,y1:880,a:.3});}}
class Board{constructor(){this.A=new Art3('clubboard');}
  back(c,t,o={}){const A=this.A;A.still(c,'room');if(o.lines!==false){chalk(c,[[960.5,80],[960.5,961]],8);chalk(c,[[99,215],[1823,215]],8);}for(const k of['chalk1','chalk2','chalk3','duster'])if(o[k]!==false)A.put(c,k);}
  write(c,s,x,y,z=92,k=1,al='center'){if(k<=0)return;c.save();c.font=z+'px Chalk';c.textAlign=al;c.textBaseline='alphabetic';const w=c.measureText(s).width,x0=al==='center'?x-w/2:al==='right'?x-w:x;if(k<1){c.beginPath();c.rect(x0-8,y-z*1.1,(w+16)*k,z*1.6);c.clip();}c.fillStyle='rgba(247,246,240,.94)';c.fillText(s,x,y);c.lineWidth=z*.022;c.strokeStyle='rgba(247,246,240,.94)';c.lineJoin='round';c.strokeText(s,x,y);c.restore();return[x0,x0+w];}
  // where the duster has been: the writing is gone, a grey cloud stays. call it after write()
  rub(c,b,k=1){if(k<=0)return;const [x0,y0,x1,y1]=b,X=mix(x0,x1,cl(k)),col=this.A.tint('#111111');c.fillStyle=this.black||(this.black=this.bg());c.fillRect(x0,y0,X-x0,y1-y0);void col;c.save();c.beginPath();c.rect(x0-20,y0,X-x0+20,y1-y0);c.clip();for(let i=0;i<9;i++){const u=(i*.618)%1,yy=mix(y0+14,y1-14,((i*.377)%1)),w=(x1-x0)*(.3+.3*u);c.strokeStyle='rgba(214,214,208,'+(.05+.035*((i*.77)%1))+')';c.lineWidth=(y1-y0)*.26;c.lineCap='round';c.beginPath();const xx=mix(x0,x1-w,u);c.moveTo(xx,yy);c.quadraticCurveTo(xx+w/2,yy-16+32*((i*.29)%1),xx+w,yy);c.stroke();}c.restore();}
  bg(){for(const [col,Q]of this.A.Y.layers.room){const v=parseInt(col.slice(1),16),m=Math.max(v>>16,(v>>8)&255,v&255);if(m<48&&m>10&&col!==S.INK)return col;}return'#111011';}
  dust(c,t,x,y,k=1){for(let i=0;i<12;i++){const u=(t*.8+i*.23)%1;c.fillStyle='rgba(240,240,232,'+(.5*k*(1-u)).toFixed(3)+')';c.beginPath();c.arc(x+(((i*.618)%1)-.5)*70+8*sin(t*3+i),y+90*u*u+10*u,1.4+((i*.37)%1)*1.8,0,7);c.fill();}}
  front(c,t){S.motes(c,t,{n:10,x0:120,x1:1800,y0:90,y1:900,a:.26});}}
class Kitchen{constructor(){this.A=new Two('clubkit',[{x:455,y:345,r:300,k:.42},{x:925,y:345,r:300,k:.42}]);}
  size(y){return 483+(y-775)*.95;}
  back(c,t,o={}){const A=this.A,Y=A.Y;A.view(c,t,[Y.hole],[396,150,985,345],[[690,262,120,2.2],[610,214,90,1.7]]);S.inside(c,Y.doorhole,x=>{A.still(x,'corr');if(o.out)o.out(x);});S.inside(c,Y.hatchhole,x=>{A.still(x,'hatch');if(o.hatch)o.hatch(x);});A.still(c,'room');if(o.drip)S.drip(c,t,709,506,541,{s:.5});if(o.tap!==false)A.put(c,'tap');if(o.urn!==false){S.steam(c,1126,340,t,.75,o.steam??.9,{w:22});A.put(c,'urn');}FAN(c,t,1214,94,207,.22,34,1.16,0);}
  bench(c){this.A.put(c,'bench');}
  front(c,t,o={}){if(o.bench!==false)this.A.put(c,'bench');S.motes(c,t,{n:14,x0:300,x1:1500,y0:200,y1:780,a:.3});}}
class Bench{constructor(){this.A=new Two('clubkitc',[{x:475,y:240,r:330,k:.62},{x:1235,y:240,r:330,k:.62}]);}
  size(){return 950;}
  back(c,t,o={}){const A=this.A,Y=A.Y;A.view(c,t,[Y.hole],[365,48,1306,264],[[820,150,190,3.2],[640,112,130,2.4]]);A.still(c,'room');if(o.water)S.water(c,t,874,472,536,11,o.water);else if(o.drip)S.drip(c,t,874,476,536,{s:.8});if(o.tap!==false)A.put(c,'tap');if(o.urn!==false){S.steam(c,1460,256,t,1.0,o.steam??.9,{w:26});A.put(c,'urn');}}
  bench(c){this.A.put(c,'bench');}
  front(c,t,o={}){if(o.bench!==false)this.A.put(c,'bench');S.motes(c,t,{n:14,x0:200,x1:1700,y0:80,y1:860,a:.3});}}
class Sink{constructor(){this.A=new Two('clubsink',[{x:790,y:210,r:360,k:.8},{x:1795,y:210,r:360,k:.8}]);}
  back(c,t,o={}){const A=this.A,Y=A.Y;A.view(c,t,[Y.hole],[655,8,1925,236],[[1290,128,250,4.2],[1120,60,170,3.0]]);A.still(c,'room');if(o.water)S.water(c,t,1263,568,902,30,o.water);else if(o.drip)S.drip(c,t,1263,576,902,{s:1.35,lw:2.6});if(o.tap!==false)A.put(c,'tap');if(o.soap!==false)A.put(c,'soap');}
  front(c,t,o={}){this.A.still(c,'front');}}
module.exports={hall:()=>new Hall(),table:()=>new Table(),door:()=>new Door(),board:()=>new Board(),kitchen:()=>new Kitchen(),bench:()=>new Bench(),sink:()=>new Sink()};
