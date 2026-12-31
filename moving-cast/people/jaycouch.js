// Jayden lying on the couch under his blanket, feet left, head right on a pillow, looking up to the left; near hand on the blanket (Episode 3). parts: build_jaycouch.py
// pose: lie. looks: tired (as drawn), awake. gaze [-1,-1] = up at whoever sits beside him. p.chest 0..8 lifts head and shoulders off the pillow (degrees), p.head turns the head, p.breath lifts chest and blanket, p.knee -1..1 a knee moves under the blanket
// the couch is not part of it: he lies on y 890 (blanket's lower edge) and y 700 (pillow). p.pillow:false leaves the pillow out. near hand (840..1010, 540..640) lies on the blanket: arm.N.{x,y} moves it, so somebody can take it
const {Plus,sm,rot,cl}=require('../twinplus'),{looks}=require('./jayface');
const N={S:[1300,560],E:[1195,715],W:[1010,615]};
const f=looks({neck:[1275,410],neckTo:60,neckPart:'neck',under:[[[1210,380],[1318,360],[1322,388],[1300,430],[1220,436],[1170,462],[1200,425]],'#ac603e'],lid0:.27,eyes:{N:{k:'N',pc:[1297,271],pr:[11.2,13.2],pk:[11,8]},F:{k:'F',pc:[1218,242],pr:[9.4,11.8],pk:[7,6],lw:6}},
 mouth:{L:[1192,327],R:[1231,346],h:32,lw:5.4,bow:17},browsT:[['browN',[1314,226],1],['browF',[1230,194],-1]],browsA:[['browNA',[1317,217],1],['browFA',[1229,187],-1]],
 linesT:[[[[1281,246],[1290,240],[1302,243],[1315,255],[1323,271]],2.8,'#1a1512'],[[[1207,219],[1215,213],[1226,216],[1235,227]],2.8,'#1a1512'],[[[1246,214],[1245,230],[1238,246],[1229,258]],4,'#1a1512'],[[[1268,284],[1275,296],[1287,304]],2.8,'#5b2a1a'],[[[1285,190],[1280,198],[1280,209]],2.6,'#5b2a1a']],
 linesA:[[[[1284,241],[1294,236],[1306,239],[1316,249]],2.8,'#1a1512'],[[[1208,214],[1216,209],[1227,212]],2.6,'#1a1512'],[[[1246,214],[1245,230],[1238,246],[1229,258]],3.6,'#1a1512']]});
f.tired.lid0=.02;f.tired.eyes={N:{...f.tired.eyes.N,k:'NT',flick:[2,-2,2,1],lw:7},F:{...f.tired.eyes.F,k:'FT',flick:[0,0,2,1]}};f.awake.lid0=.06;
class JayCouch extends Plus{constructor(){super({art:'jaycouch',mid:700,sole:890,hip:[1000,700],top:430,breath:6,body:['torso',{cloth:'blanket'}],
 bodyFn:(S,p)=>{const X=p.x||0,Y=p.y||0,ch=p.chest||0,br=p.breath||0;return(x,y)=>{const w=sm(x,960,1200),q=rot([x,y],[1000,700],-ch*w),b=sm(x,780,1040)*(1-sm(y,560,800));return[q[0]+X,q[1]+Y-br*7*b];};},
 cloth:(S,p,bd)=>{const k=p.knee||0;return(x,y)=>{const b=bd(x,y),w=Math.exp(-Math.pow((x-560)/170,2))*(1-sm(y,520,800));return[b[0]+k*10*w,b[1]-k*16*w];};},
 behind(S,p){if(p.pillow!==false)S.part('pillow',S.still);},heads:f,
 poses:{lie:{front:[{k:'N',part:'armN',...N,plant:true}]}}});}
}
const jayCouch=()=>new JayCouch();
module.exports={jayCouch,JayCouch};
