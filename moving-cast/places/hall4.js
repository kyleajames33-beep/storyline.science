// The school hall of Gumbowie (Episode 4, scenes 2 and 14). Built by build_hall4.py.   const K=require('./places/hall4');  K.hall('day'|'late')  K.table('day'|'late')  K.outside()
//   A.back(c,t,o) -> people -> A.front(c,t,o)
//   hall     side on. o.door 0 shut .. 1 wide open against the wall (day only; any value between, it can swing: hinge on the right, it comes into the room). o.out(c) draws somebody outside, behind the door frame.
//            floor meets the right wall at y 706 (x 380) .. 842 (x 1920); left wall y 722 (x 0) .. 706; door opening x 46..196, y 276..716; somebody going through: feet y 722, size(722). Line of children: feet y 820..980, size(y). window sills y 524..545. horizon y 494
//   table    straight on. floor meets wall y 882; table top y 755..806, x 460..1457, its legs stand on y 1050, x 482..1437. The chair (middle x 964, seat y 850..882, back top y 658) stands behind the table.
//            order: back (wall, chair) -> who sits or stands behind the table (feet y 1000..1027, size(y)) -> A.table(c) (front does it) -> who stands in front of it (feet from y 1060). o.chair:false takes the chair away, A.chair(c,x,y,k,flip) puts it elsewhere: x middle, y where it stands (drawn size at y 1030)
//            things on the table lie at y 775..790
//   outside  (Episode 4, scene 14) ground y 952; the hall on the left: roof ridge from (28,527) to (845,648), eaves to (922,752); door x 243..315, y 755..965, steps to y 1030, x 200..405; big tree x 1400..1920, small tree x 1250..1660, far one x 940..1055. sky free x 0..1100, y 0..500: room for the galahs: draw them between back and front (front puts the two trees over them again, o.trees:false not)
//            o.shake 0..1: the yell goes through the leaves
//   light    A.light is for lit(): day from the windows on the right, white. late: low sun from the right, deep yellow
const S=require('../set3'),{Art3,sm,cl,mix,sin,cos,R,poly}=S,Q=require('./r6'),K=1920/1672,p=L=>L.map(([x,y])=>[x*K,y*K]);
const DAY='#fecd70',LATE='#ffb726';
const PD=[[[118,666],[360,630],[466,639],[230,681]],[[380,699],[616,653],[744,665],[510,716]],[[710,739],[938,683],[1098,698],[868,759]],[[1100,785],[1332,720],[1550,739],[1330,814]]].map(p);
const PL=[[[-4,697],[348,623],[462,628],[-4,726]],[[-4,784],[608,647],[738,656],[-4,838]],[[-4,923],[880,690],[1014,700],[216,944],[-4,944]],[[448,944],[1112,712],[1246,722],[712,944]],[[936,944],[1356,733],[1494,742],[1156,944]]].map(p);
const DP=p([[40,629],[171,622],[200,622],[458,757],[125,744]]);
class Hall{constructor(n='day'){this.n=n;this.A=new Art3(n==='late'?'e4halll':'e4hall');this.light=n==='late'?[[[1920,260,'rgba(255,190,70,.24)'],[200,900,'rgba(110,30,20,.20)']]]:[[[1920,260,'rgba(255,240,190,.15)'],[200,900,'rgba(90,40,30,.10)']]];}
  size(y){return 384+(y-722)*1.69;}
  back(c,t,o={}){const A=this.A,Y=A.Y,l=this.n==='late',d=l?0:cl(o.door||0,0,1);
    Q.glass(c,A,t,{clouds:l?[[700,300,180,1.5],[1500,210,240,2]]:[[560,300,120,1.8],[1160,250,170,2.4],[1700,220,220,3]],cloud:l?'#ffe9ae':'#eaf6fe',trees:{yb:512,h:190,k:2.4},leaf:[{in:[440,200,660,380],x:450,y:180,r:170,k:.55,h:24},{in:[1480,40,1800,280],x:1740,y:30,r:260,k:.85,h:24,ph:2}]});
    if(d>.003)S.inside(c,Y.hole,x=>{S.sky(x,Y.dsky,[30,270,210,590]);S.clouds(x,t,[[120,330,90,1.6]],30,210,'#f2faff');x.fillStyle=Y.ground;x.fillRect(30,588,200,150);Q.swayUp(A,x,'doortree',t,{y0:560,h:250,k:2.2});if(o.out)o.out(x);},2);
    A.still(c,'room');if(d<=.003)S.inside(c,Y.hole,x=>A.put(x,'leafS'),2);
    Q.sun(c,A,t,l?PL:PD,l?LATE:DAY,{lines:0,n:l?9:5,s:l?1.5:1.05,dk:l?'rgba(190,80,8,.42)':'rgba(190,110,50,.38)'});
    // the sun comes in with the door: first where the leaf is gone first
    if(d>.03){const k=sm(d,.03,.62),a=DP[0],b=DP[4];poly(c,[a,[mix(a[0],DP[2][0],k),mix(a[1],DP[2][1],k)],[mix(b[0],DP[3][0],k),mix(b[1],DP[3][1],k)],b],DAY);}
    A.put(c,'lines');if(d>.003)this.leaf(c,d);}
  // hinge x 209. u 0 at the hinge .. 1 at the knob side
  leaf(c,d){const A=this.A;if(d>.996){A.put(c,'leafO');return;}const a=d*180,r=a*R,hx=mix(196,212,sm(a,20,120)),hy=494,sn=sin(r),co=cos(r),at=(u,y,s0)=>{const q=(1+u*(.052*co+.20*sn))/(s0);return[hx+u*(co>0?-152*co:-168*co)+u*112*sn,hy+(y-hy)*q+u*6*sn];};
    if(a<90)A.warp(c,'leafS',([x,y])=>{const u=cl((196-x)/150,-.02,1.02);return at(u,y,1+u*.052);});else A.warp(c,'leafOF',([x,y])=>{const u=cl((x-214)/167.6,-.02,1.02);return at(u,y,1-u*.052);});
    if(Math.abs(a-90)<60){const e=u=>[at(u,262+(u?-4:22),1),at(u,736,1)],[t1,b1]=[at(1,a<90?270:295,a<90?1.052:.948),at(1,a<90?717.5:702,a<90?1.052:.948)];void e;const w=7*sn;poly(c,[[t1[0]-w*.5,t1[1]],[t1[0]+w*.5,t1[1]-1],[b1[0]+w*.5,b1[1]+1],[b1[0]-w*.5,b1[1]]],'#8a4a26',S.INK,3.2);}}
  front(c,t){const l=this.n==='late';S.motes(c,t,l?{n:26,x0:200,x1:1800,y0:240,y1:1000,a:.55,col:'255,226,130'}:{n:18,x0:300,x1:1800,y0:240,y1:980,a:.42,col:'255,250,214'});}}
const TD=[[[108,835],[195,782],[410,782],[355,835]],[[1262,782],[1476,782],[1567,835],[1319,835]]].map(p),TL=[[[-4,914],[340,770],[602,770],[248,944],[-4,944]],[[737,944],[1102,770],[1366,770],[1036,944]]].map(p);
class Table{constructor(n='day'){this.n=n;this.A=new Art3(n==='late'?'e4halltl':'e4hallt');this.light=n==='late'?[[[1920,200,'rgba(255,190,70,.24)'],[200,1000,'rgba(110,30,20,.20)']]]:[[[960,120,'rgba(255,240,190,.13)'],[960,1080,'rgba(90,40,30,.10)']]];}
  size(y){return 570+(y-882)*.45;}
  back(c,t,o={}){const A=this.A,l=this.n==='late';Q.glass(c,A,t,{clouds:l?[[420,250,210,1.6],[1400,300,230,2]]:[[430,210,190,2.2],[1390,280,210,2.8]],cloud:l?'#ffe3a0':'#eaf6fe',trees:{yb:570,h:210,k:2.6},leaf:[{in:[300,60,480,290],x:330,y:40,r:260,k:.9,h:24},{in:[1420,60,1620,290],x:1590,y:40,r:260,k:.9,h:24,ph:2}]});A.still(c,'room');
    Q.sun(c,A,t,l?TL:TD,l?LATE:DAY,{n:l?10:6,s:l?1.5:1.1,dk:l?'rgba(190,80,8,.42)':'rgba(190,110,50,.38)',clip:l?S.box(-20,880,1670,1090):null});if(o.chair!==false)A.put(c,'chair');}
  chair(c,x=964,y=1027,k=1,flip){c.save();c.translate(x,y);c.scale(flip?-k:k,k);c.translate(-962,-1030);this.A.put(c,'chair');c.restore();}
  table(c){this.A.put(c,'table');}
  front(c,t,o={}){if(o.table!==false)this.table(c);const l=this.n==='late';S.motes(c,t,l?{n:22,x0:160,x1:1760,y0:140,y1:1000,a:.55,col:'255,226,130'}:{n:16,x0:200,x1:1700,y0:140,y1:980,a:.42,col:'255,250,214'});}}
class Out{constructor(){this.A=new Art3('e4hallout');this.light=[[[1920,0,'rgba(255,240,180,.14)'],[200,1080,'rgba(120,40,20,.10)']]];}
  size(y){return 190+(y-1000)*1.6;}
  leaves(c,t,o){const A=this.A,h=o.shake||0;Q.leafy(c,A,'leaf',t,{x:1700,y:300,r:640,k:1.5,shake:h});Q.leafy(c,A,'leaf2',t,{x:1440,y:690,r:270,k:.9,ph:1.7,shake:h*.8});}
  back(c,t,o={}){const A=this.A,Y=A.Y;S.sky(c,[[0,Y.sky[0]],[1,Y.sky[1]]],[-20,-20,1940,Y.hor]);c.fillStyle=Y.sky[2];c.fillRect(-20,Math.floor(Y.hor),1960,260);S.clouds(c,t,[[300,690,150,1.6],[1010,716,120,1.2]],-40,1960,'#a9d9ff');S.clouds(c,t,[[420,150,330,3.4],[1180,320,230,2.4]],-60,1980,'#eef8ff');A.still(c,'land');this.leaves(c,t,o);Q.tufts(c,t,[[262,1068,1.2],[700,1050,1.1],[1196,1062,1.3],[1092,982,.6],[1452,1018,.9],[846,990,.55]],['#f2c64e','#f7d468','#dca93a'],2.4);}
  front(c,t,o={}){if(o.trees!==false){S.inside(c,S.box(-20,-40,1940,772),x=>this.A.still(x,'trunk'));this.leaves(c,t,o);}}}
module.exports={outside:()=>new Out(),hall:n=>new Hall(n),table:n=>new Table(n)};
