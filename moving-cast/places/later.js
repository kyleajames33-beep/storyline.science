// After 1907 (Episode 3, scenes 12 to 14). Built by build_later.py.   const K=require('./places/later');  K.ny() K.island() K.laundry() K.hospital() K.beds() K.room() K.roomClose() K.freezer()
//   A.back(c,t,o) -> people -> A.front(c,t,o)
//   ny         New York 1907, snow falling. pavement y 690..715, kerb to y 730, white road from y 732: an ambulance stands on y 860..960. house doors' middles x 251 735 1190 1662, steps down to y 683. front: {lamps:true} the two gas lamps again, for somebody on the pavement behind them; snow in front of everything
//   island     o.late true: about 1935 (bigger tree, peeling cottage). o.city 0..1 how far the towers have grown (0 the low town of 1907, 1 as drawn), in both. o.smoke from the chimney 0..1. cottage door (408,505), its step y 575; windows (331,455) and (511,455); path: people y 640..1040, size(y); water line y 499
//   laundry    big tub in front x 22..645, y 672..1070; whoever washes stands behind it (feet about y 1060, 700 tall), arms into the water at y 725..745: A.tub(c) is the whole tub (draw it before the arms), A.suds(c,t) foam over the hands, A.tubFront(c) the front staves. back() draws the tub, front() draws suds and staves (o.tub:false for neither). counter x 1206.., top y 614..690 in front of the boss (feet y 860, 640 tall), o.counter:false
//   hospital   1915. kitchen doorway on the left x 146..683, y 150..794: o.out(c) draws the cook in it behind the frame (feet y 760, 540 tall); corridor: people y 800..1050, size(y); far end (1275,590)
//   beds       two stripped beds, middles x 511 and 1555, mattress y 548..785, feet y 893. people only in front of them, from y 910
//   room       1938. bed x 30..880, mattress top y 672..720; locker x 921..1130, inside x 940..1098, y 656..860; chair seat y 720..755, x 1240..1465; floor from y 885, size(y). front: {locker:true} the frame and door of the locker over a hand that reaches in
//   roomClose  locker inside x 142..612, y 355..897 (things stand on y 860); chair seat y 558..652, x 915..1855. front: the locker's frame and door (o.locker:false)
//   freezer    straight down. bottom x 195..1720, y 218..882; the two bags and the ice tray belong to the picture. front: cold air
//   light: ny lilac dusk, yellow lamps. island grey, flat. laundry dull, from both windows. hospital and beds morning, from the right and from the window. room pale, from the window
const S=require('../set3'),{Art3,sm,cl,mix,sin,cos,R,poly}=S;
// the flat grey clouds of the island
function bank(c,x,y,w,col){const k=w/780;c.fillStyle=col;c.beginPath();for(const [a,b,rx,ry]of[[-270,8,120,22],[-150,-14,130,34],[-10,-46,120,50],[60,-70,95,40],[130,-24,120,36],[250,2,140,24],[-60,30,150,20]]){c.moveTo(x+(a+rx)*k,y+b*k);c.ellipse(x+a*k,y+b*k,rx*k,ry*k,0,0,7);}c.fill();}
function patch(c,t,P,col,a,m=[2,2]){const k=a*(.82+.18*sin(t*.35)),q=(u,v)=>{const p=[mix(P[0][0],P[1][0],u),mix(P[0][1],P[1][1],u)],r=[mix(P[3][0],P[2][0],u),mix(P[3][1],P[2][1],u)];return[mix(p[0],r[0],v),mix(p[1],r[1],v)];};for(let i=0;i<m[0];i++)for(let j=0;j<m[1];j++){const g=.035,a0=i/m[0]+g,a1=(i+1)/m[0]-g,b0=j/m[1]+g,b1=(j+1)/m[1]-g;poly(c,[q(a0,b0),q(a1,b0),q(a1,b1),q(a0,b1)],`rgba(${col},${k.toFixed(3)})`);}}
const flakes=(c,t,n,o)=>S.snow(c,t,[-30,-20,1950,1100],n,o);
class NY{constructor(){this.A=new Art3('nysnow');}
  size(y){return 300+(y-700)*.95;}
  back(c,t){const A=this.A;S.sky(c,A.Y.sky,[-20,0,1940,110]);S.inside(c,S.box(0,0,1920,110),x=>S.snow(x,t+3,[0,-10,1920,120],40,{v:22,r:2.4,wind:7}));A.still(c,'land');const f=i=>.5+.28*sin(t*7.1+i)+.2*sin(t*12.3+i*2);for(const [x,i]of[[489,0],[1432,2]]){S.glow(c,x,374,190,.22+.07*f(i),'255,206,110');c.fillStyle=`rgba(255,246,196,${(.25+.4*f(i)).toFixed(3)})`;c.beginPath();c.ellipse(x,384,7,15+4*f(i),0,0,7);c.fill();c.fillStyle='rgba(255,214,130,.16)';c.beginPath();c.ellipse(x,700,120,14,0,0,7);c.fill();}for(const [x,y,i]of[[143,252,1],[1822,492,3]])S.glow(c,x,y,120,.10+.03*f(i),'255,206,110');flakes(c,t,70,{v:58,r:3.4,wind:16});}
  front(c,t,o={}){if(o.lamps)this.A.put(c,'lamps');flakes(c,t+5,46,{v:104,r:5.6,wind:30});}}
class Island{constructor(){this.E=new Art3('island3');this.L=new Art3('islandl');}
  size(y){return 150+(y-600)*.72;}
  back(c,t,o={}){const A=o.late?this.L:this.E,Y=A.Y;S.sky(c,Y.sky,[-20,0,1940,500]);for(const [x,y,w,v]of[[800,122,900,6],[1560,238,960,5],[-300,300,620,4]])bank(c,-w*.7+((x+w*.7+t*v)%(1920+w*1.4)),y,w,Y.cloud);
    const g=cl(o.city??(o.late?1:0));if(g>0)S.inside(c,S.box(0,0,1920,498.6),x=>{const T=this.L.Y.towers;T.forEach(([x0,x1,top],i)=>{const q=sm(g*1.5-((i*.618)%1)*.5,0,1),h=498-top;if(q<=0)return;x.save();x.translate(0,(1-q)*(h+6));this.L.put(x,'t'+i);x.restore();});});this.E.still(c,'city');
    const w=c.createLinearGradient(0,499,0,1080);Y.sea.forEach((k,i)=>w.addColorStop(i/2,k));c.fillStyle=w;c.fillRect(560,500,1400,600);c.fillStyle=S.INK;c.fillRect(820,496.6,1120,3.6);
    const G=[],D=[];for(let i=0;i<34;i++){const y=520+Math.pow((i*.618)%1,1.35)*520,x0=y<560?1120:mix(700,1560,Math.max(0,(y-700)/380)),x=x0+60+((i*.7549)%1)*(1900-x0),l=(40+70*((i*.57)%1))*(.6+(y-500)/560);(i%4?G:D).push([x,y,l]);}S.glints(c,t*.8,G,'#5d6779',2.8);S.glints(c,t*.9+3,D,'#c3cddc',3);
    const s=o.smoke??(o.late?0:.8);if(s)S.steam(c,277,196,t,1.25,s,{lean:46,w:10,n:5,col:'226,226,232',v:.16});const q=S.gust(t);A.warp(c,'tree',([x,y])=>{const a=Math.pow(cl((476-y)/400),1.5)*(o.late?3.4:4.2),d=o.late?1+cl((x-200)/600):1;return[x+a*d*(q*.8+.6*sin(t*1.5-y*.008)),y+a*.35*(d-1)*sin(t*1.3+x*.01)];});A.still(c,'land');
    for(const [x,y,z]of[[84,676,1],[440,704,1],[600,806,1.2],[806,898,1.4],[1004,988,1.6],[48,944,1.7],[600,560,.7]])for(let i=0;i<6;i++){const a=(-.5+i*.2)+.12*(q+sin(t*2+x+i*.6)),h=(16+(S.rnd(i,37)*9))*z,X=x+(i-2.5)*4*z;c.strokeStyle='#6f6a3a';c.lineWidth=2.4;c.lineCap='round';c.beginPath();c.moveTo(X,y);c.quadraticCurveTo(X+Math.sin(a)*h*.3,y-h*.6,X+Math.sin(a)*h,y-Math.cos(a)*h);c.stroke();}}
  front(){}}
class Laundry{constructor(){this.A=new Art3('laundry3');}
  size(y){return 560+(y-700)*.55;}
  back(c,t,o={}){const A=this.A;A.still(c,'room');A.Y.sheets.forEach(([x0,x1,yb],i)=>{const g=S.gust(t*.7+i*.8);A.warp(c,'s'+i,([x,y])=>{const w=Math.pow(cl((y-212)/170,0,1.2),1.35);return[x+w*(5*g+5*sin(t*1.05-i*.8)+2.5*sin(t*2.1-x*.02)),y+w*1.6*sin(t*1.3+x*.022)];});});
    for(const [x,i]of[[422,0],[705,1],[965,2]])S.steam(c,x,512,t+i*1.3,1.15,1,{w:74,n:5,h:110});if(o.tub!==false){A.still(c,'tub');}S.steam(c,300,690,t,2.3,1,{w:150,n:7,h:120,v:.2});}
  tub(c){this.A.put(c,'tub');}
  suds(c,t){this.A.warp(c,'suds',([x,y])=>[x+1.6*sin(t*.9+x*.02),y+1.5*sin(t*1.4+x*.03)]);for(let i=0;i<5;i++){const T=3+i*.7,u=((t+i*1.9)%T)/T,x=170+i*78+10*sin(t+i),y=738-46*u,r=(5+(i*3)%5)*(1-.2*u);if(u>.9)continue;c.strokeStyle='rgba(255,255,255,.85)';c.lineWidth=2;c.beginPath();c.arc(x,y,r,0,7);c.stroke();}}
  tubFront(c){this.A.put(c,'tubF');}
  front(c,t,o={}){if(o.tub!==false){this.suds(c,t);this.tubFront(c);}if(o.counter!==false)this.A.put(c,'counter');for(let i=0;i<4;i++){const u=((t*.045+i*.25)%1),x=mix(-300,2100,u),y=250+i*170+30*sin(t*.3+i);c.fillStyle=`rgba(240,236,232,${(.10*Math.sin(u*Math.PI)).toFixed(3)})`;c.beginPath();c.ellipse(x,y,300,60,.05*sin(t*.4+i),0,7);c.fill();}}}
class Hosp{constructor(){this.A=new Art3('hosp15');}
  size(y){return 590+(y-800)*.95;}
  back(c,t,o={}){const A=this.A;S.inside(c,A.Y.doorhole,x=>{A.still(x,'kit');if(o.steam!==0)S.steam(x,390,488,t,1.3,o.steam??.9,{w:60,n:5});if(o.out)o.out(x);},3);A.still(c,'room');patch(c,t,[[1130,860],[1400,800],[1180,960],[860,1040]],'255,250,226',.34,[3,2]);patch(c,t+4,[[1150,752],[1290,722],[1180,790],[1010,832]],'255,250,226',.30,[2,2]);patch(c,t+8,[[1190,700],[1262,686],[1200,716],[1112,736]],'255,250,226',.26,[2,1]);A.turn(c,'lamp',[1275,16],.35*sin(t*.8));}
  front(c,t){S.motes(c,t,{n:14,x0:820,x1:1750,y0:260,y1:980,a:.5,col:'255,252,236'});}}
const panes=(c,t,A,L)=>S.inside(c,A.Y.panes,x=>{const P=A.Y.panes.flat(),X=P.map(p=>p[0]),Y=P.map(p=>p[1]),b=[Math.min(...X)-3,Math.min(...Y)-3,Math.max(...X)+3,Math.max(...Y)+3];S.sky(x,A.Y.sky,b);S.clouds(x,t,L,b[0],b[2],'#f6fbff');if(A.has('view')){A.still(x,'view');S.glints(x,t,[[240,398,60],[330,418,70],[300,432,50],[420,402,54],[500,424,70],[450,436,46]],'#c8dbe2',2.4);}},3);
class Beds{constructor(){this.A=new Art3('beds3');}
  size(y){return 640+(y-900)*.9;}
  back(c,t){const A=this.A;panes(c,t,A,[[900,190,120,2.4],[1010,330,90,1.8]]);A.still(c,'room');patch(c,t,[[880,806],[1042,806],[1140,1040],[800,1040]],'255,246,206',.42,[2,4]);}
  front(c,t){S.motes(c,t,{n:16,x0:760,x1:1180,y0:150,y1:1000,a:.6,col:'255,250,230'});}}
class Room{constructor(){this.A=new Art3('room38');}
  size(y){return 640+(y-900)*.9;}
  back(c,t){const A=this.A;panes(c,t,A,[[300,170,130,2.4],[470,120,90,1.7]]);A.still(c,'room');patch(c,t,[[420,960],[700,960],[800,1062],[450,1062]],'255,236,190',.22);}
  front(c,t,o={}){if(o.locker)this.A.put(c,'locker');S.motes(c,t,{n:14,x0:200,x1:1100,y0:120,y1:940,a:.42,col:'255,250,226'});}}
class RoomC{constructor(){this.A=new Art3('room38c');}
  back(c,t){const A=this.A;A.still(c,'room');S.inside(c,[[[700,0],[990,0],[990,300],[640,300]]],x=>{for(let i=0;i<8;i++){const X=700+(S.rnd(i,73)*270)+9*sin(t*.95+i*1.3),Y=30+(S.rnd(i,59)*230)+4*sin(t*1.4+i*2);x.fillStyle='rgba(236,226,160,.10)';x.beginPath();x.ellipse(X,Y,24,46,.5+.1*sin(t*1.2+i),0,7);x.fill();}});}
  front(c,t,o={}){if(o.locker!==false)this.A.put(c,'front');S.motes(c,t,{n:12,x0:150,x1:1800,y0:60,y1:900,a:.4,col:'255,250,226'});}}
class Freezer{constructor(){this.A=new Art3('freezer3');}
  back(c,t,o={}){const A=this.A;A.still(c,'room');for(const [x,y,i]of[[260,96,0],[620,120,1],[820,150,2],[1190,104,3],[1500,112,4],[84,260,5],[1838,300,6],[1300,120,7]]){const k=Math.pow(Math.max(0,sin(t*.9+i*2.3)),6);if(k<.02)continue;c.strokeStyle=`rgba(255,255,255,${k.toFixed(3)})`;c.lineWidth=3;c.lineCap='round';for(const [a,b]of[[9,0],[0,13]]){c.beginPath();c.moveTo(x-a*k,y-b*k);c.lineTo(x+a*k,y+b*k);c.stroke();}}}
  front(c,t){S.inside(c,S.box(72,80,1848,1000),x=>{for(let i=0;i<9;i++){const T=11+i*1.1,u=((t+i*2.9)%T)/T,X=mix(150,1780,(i*.618)%1)+80*sin(u*3+i),Y=mix(900,160,u),a=.20*sin(u*Math.PI);x.fillStyle=`rgba(255,255,255,${a.toFixed(3)})`;x.beginPath();x.ellipse(X,Y,190+60*u,46+22*u,.12*sin(t*.4+i),0,7);x.fill();x.beginPath();x.ellipse(X+120,Y-26,120,34,0,0,7);x.fill();}});}}
module.exports={ny:()=>new NY(),island:()=>new Island(),laundry:()=>new Laundry(),hospital:()=>new Hosp(),beds:()=>new Beds(),room:()=>new Room(),roomClose:()=>new RoomC(),freezer:()=>new Freezer()};
