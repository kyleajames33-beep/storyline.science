// The people who eat (Episode 3): one small table each. clubA() .. clubD() or eater('club-a').
// bottom edge of the drawing (a table has to cover it) / middle x / top of the head, chin: club-a 1468/510/103,690  club-b 1509/515/11,680  club-c 1517/510/12,662  club-d 1480/505/71,700. the foot of the bowl ends at 1300, 1355, 1383, 1300
// class, loops and the meaning of p: people/eater.js. parts: build_eaters.py
const {Eater,Pointer,eat,eating,still,sm}=require('./eater');
// the aunt's gold glasses, low on her nose
const gold=(S,W)=>{const el=(x,y,a,b)=>{const o=[];for(let i=0;i<=36;i++){const k=i/18*Math.PI;o.push([x+a*Math.cos(k),y+b*Math.sin(k)]);}return o;},A=el(518,472,26.5,27.5),B=el(603,461,24,26.5),L=[[[380,455],[440,464],[491,472]],[[545,468],[553,459],[563,456],[573,460],[579,466]],[[628,460],[635,460]]];S.c.globalAlpha=.42;for(const q of[A,B])S.poly(q,W,'#fff6ee');S.c.globalAlpha=1;for(const [w,c]of[[13.5,'#1a1512'],[6.6,'#f3b82b']])for(const q of[...L,A,B])S.line(q,W,w,c);for(const q of[A.slice(17,28),B.slice(17,28)])S.line(q.map(([x,y])=>[x,y]),W,2.2,'#ffe48a');};
// bottom edge / middle x / top of the head, chin: father 1429/490/103,640  mother 1433/478/86,658  sister 1441/480/349,818  aunt 1433/470/81,660  boy 1336/330/81,668 (point(): arm and spoon held out; p.point 0..1 between eating and pointing, p.aim degrees up or down)
// maid and gardener are whole people from one drawing: the bowl belongs to the body (no fill), shoe soles y 1515 and 1488, seat y 1100 and 1080
const T={
 'club-a':{hip:[510,1300],top:640,neck:[515,640],neckTo:[575,730],jaw:{y:[500,610,650,730],x:515,w:210},bowl:{x:607,y:1060,k:.864,st:-25},lw:10,k:1,tail:138,ext:52,
  eyes:{N:{pc:[459,372],pr:[12.5,16],pk:[13,13],ring:8,lw:9,skin:'#ffb380',top:{w:4.4}},F:{pc:[580,372],pr:[12.5,16],pk:[13,13],ring:8,lw:9,skin:'#ffb380',top:{w:4.4}}},
  brows:[['browN',[450,300],-1],['browF',[590,300],1]],mouth:{pts:[[405,463],[432,488],[470,506],[520,513],[570,506],[606,486],[633,461]],at:[464,507],h:52,lw:8},
  arm:{N:{S:[140,780],E:[100,1118],W:[330,1035],G:[470,924],th:37,cut:[46,88],part:'foN',up:'upN',sleeve:'slN'},E:{S:[140,780],E:[163,988],W:[262,665],G:[357,515],th:-4,tail:70,cut:[64,66],part:'foE',up:'upE',sleeve:'slE'},F:{W:[740,1130],x:[790,880]}}},
 'club-b':{sw:.4,hip:[520,1310],top:750,neck:[520,680],neckTo:[650,770],jaw:{y:[545,600,680,740],x:520,w:170},bowl:{x:590,y:1103,k:1,st:0},lw:11.5,slw:8.5,k:1,tail:112,ext:76,
  eyes:{N:{pc:[430,405],pr:[21,23],pk:[20,18],ring:10,lw:10,skin:'#fecba2',top:{w:4,c:'#b36e44'},flash:[13,4],fy:[-3,-1]},F:{pc:[612,405],pr:[21,23],pk:[20,18],ring:10,lw:10,skin:'#fecba2',top:{w:4,c:'#b36e44'},flash:[4,13],fy:[-1,-3]}},glasses:['glassN','glassF'],
  brows:[['browN',[418,262],-1],['browF',[622,262],1]],mouth:{pts:[[434,535],[455,553],[485,569],[522,573],[558,568],[588,552],[607,535]],at:[478,566],h:50,lw:9},
  arm:{N:{S:[312,815],E:[172,1222],W:[335,1062],G:[443,948],th:38,cut:[68,120],part:'foN',up:'upN',sleeve:'slN'},E:{S:[312,815],E:[155,915],W:[278,695],G:[347,571],th:-2.5,tail:70,cut:[78,92],part:'foE',up:'upE',sleeve:'slE'},F:{W:[760,1225],w:(x,y)=>{const t=x-(722+(y-1005)*.385);return(t<0&&y>1030?1:sm(y,1015,1180))*(1-sm(t,0,75));}}}},
 'club-c':{sw:.4,hip:[512,1430],top:770,neck:[512,680],neckTo:[650,790],jaw:{y:[500,570,665,740],x:512,w:120},bowl:{x:588,y:1130,k:1,st:0},lw:12,slw:9,k:1,tail:112,ext:64,
  eyes:{N:{pc:[457,257],pr:[13,16],pk:[15,15],ring:8,lw:8,skin:'#fbad76',top:{w:6}},F:{pc:[573,257],pr:[13,16],pk:[15,15],ring:8,lw:8,skin:'#fbad76',top:{w:6}}},
  brows:[['softN',[430,180],-1],['softF',[590,175],1]],browsHard:[['browN',[430,195],-1],['browF',[590,170],1]],mouth:{pts:[[453,478],[475,485],[500,487],[525,483],[550,470],[568,457],[580,446]],at:[478,487],h:44,lw:7,flat:.7},
  arm:{N:{S:[285,845],E:[145,1306],W:[332,1095],G:[447,980],th:38,cut:[68,115],part:'foN',up:'upN',sleeve:'slN'},E:{S:[285,845],E:[96,958],W:[262,640],G:[358,485],th:0,tail:70,cut:[66,86],part:'foE',up:'upE',sleeve:'slE'},F:{W:[765,1262],w:(x,y)=>{const t=x-(752+(y-1050)*.4);return(t<0&&y>1060?1:sm(y,1050,1215))*(1-sm(t,0,80));}}}},
 'club-d':{hip:[510,1300],top:640,neck:[517,640],neckTo:[600,740],jaw:{y:[520,610,660,740],x:517,w:210},bowl:{x:604,y:1060,k:.864,st:-25},lw:11,k:1,tail:138,ext:68,
  eyes:{N:{pc:[446,391],pr:[16.5,19],pk:[16,17],ring:9.5,lw:9,hi:0,skin:'#feba8b',lash:[[[399,345],[404,355],[415,358]]],flash:[16,0],fy:[-6,-1]},F:{pc:[580,391],pr:[16.5,19],pk:[16,17],ring:9.5,lw:9,hi:0,skin:'#feba8b',lash:[[[627,345],[622,355],[612,358]]],flash:[0,16],fy:[-1,-6]}},
  brows:[['browF',[600,285],1]],mouth:{pts:[[428,484],[448,505],[478,524],[518,531],[556,524],[585,507],[608,483]],at:[472,524],h:52,lw:9},
  arm:{N:{S:[140,770],E:[100,1110],W:[318,1040],G:[478,927],th:37,cut:[44,82],part:'foN',up:'upN',sleeve:'slN'},E:{S:[140,770],E:[165,985],W:[262,700],G:[349,531],th:-3,tail:70,cut:[51,57],part:'foE',up:'upE',sleeve:'slE'},F:{W:[740,1130],x:[800,900]}}},
 'fam-father':{sw:.36,hip:[490,1300],top:720,neck:[500,640],neckTo:[600,720],jaw:{y:[526,545,600,650],x:570,w:120},bowl:{x:630,y:1122,k:.82,st:-12},lw:10,slw:8,k:.86,tail:150,ext:35,slide:80,
  look:{lw:6.4,rim:3.6,fold:'#b57250',rest:.8,N:{pr:[10,16],crease:1,up:9,flick:[0,0,0,0]},F:{pr:[8.5,15],crease:1,up:8,flick:[0,0,0,0]}},tash:{n:'tash',c:[578,505],w:74},
  brows:[['browN',[515,325],-1],['browF',[642,318],1]],mouth:{pts:[[540,516],[560,522],[580,524],[600,522],[620,516]],at:[556,530],h:38,jaw:26,lw:6,line:false},
  arm:{N:{S:[170,795],E:[143,1243],W:[345,1122],G:[503,992],th:37.5,cut:[35,58,1],part:'foN',sleeve:'slN'},E:{S:[170,795],E:[222,1030],W:[355,760],G:[480,562],th:-22,cut:[86,100,1],tail:70,part:'foE',sleeve:'slE'},F:{W:[770,1230],x:[830,940]}}},
 'fam-mother':{sw:.42,hip:[480,1290],top:760,neck:[470,640],neckTo:[640,690],jaw:{y:[560,590,625,665],x:560,w:110},bowl:{x:629,y:1126,k:.82,st:-12},lw:10,slw:8,k:.84,tail:150,ext:35,slide:80,
  look:{lw:6.6,rim:3.4,fold:'#b5673f',rest:.8,N:{pr:[11.5,18],crease:1,up:9,flick:[0,2,0,0]},F:{pr:[9,17],crease:1,up:8,flick:[0,0,0,0]}},
  brows:[['browN',[492,374],-1],['browF',[614,364],1]],mouth:{pts:[[513,559],[528,566],[548,571],[568,572],[586,567],[599,559]],at:[540,570],h:36,lw:6,jaw:20,flat:.6,lips:{up:'#d9875f',low:'#e9966c',hu:7,hl:19,a:.16,b:.95}},
  arm:{N:{S:[190,815],E:[125,1284],W:[340,1097],G:[502,994],th:39,part:'foN',sleeve:'slN'},E:{S:[190,815],E:[212,1066],W:[350,757],G:[468,604],th:-23,tail:66,part:'foE',sleeve:'slE'},F:{W:[740,1220],x:[790,860]}}},
 'fam-sister':{sw:.42,hip:[480,1310],top:890,neck:[500,830],neckTo:[830,900],jaw:{y:[725,752,785,825],x:595,w:110},bowl:{x:543,y:1050,k:.685,st:-4},lw:12,slw:8.5,tp:.45,k:.66,tail:128,ext:64,slide:80,
  torso:['torso','braidF'],over:['bowF'],mid:['braidN'],hang:{braidN:[700,1100],braidF:[800,1150],bowF:[800,1150]},dots:{c:'#e08552',at:[[470,682,3],[484,670,2.5],[495,684,3.6],[506,676,2],[503,702,3],[520,686,3.6],[532,677,2],[537,692,2],[551,679,2.7],[583,670,3.8],[587,651,2.7],[598,655,2.2],[608,665,3],[645,662,3],[657,653,3],[657,671,3]]},
  look:{lw:7,rim:3.4,fold:'#b5673f',rest:.8,N:{pr:[10.5,17],up:9,flick:[-3,2,3,0]},F:{pr:[8.5,16],up:8,flick:[0,0,2,0]}},
  brows:[['softN',[514,556],-1],['softF',[640,532],1]],browsHard:[['browN',[524,576],-1],['browF',[644,544],1]],mouth:{pts:[[566,740],[579,745],[593,747],[607,743],[620,734]],at:[578,744],h:32,lw:6.4,jaw:18},
  arm:{N:{S:[248,935],E:[222,1262],W:[345,1050],G:[467,947],th:40,cut:[90,112],part:'foN',up:'upN',sleeve:'slN'},E:{S:[248,935],E:[282,1130],W:[418,885],G:[500,760],th:-11,cut:[50,62],tail:60,part:'foE',up:'upE',sleeve:'slE'},F:{W:[600,1150],x:[690,790]}}},
 'boy-bust':{cls:'Pointer',behind:true,noscoop:true,hip:[330,1250],top:760,neck:[310,655],neckTo:[640,735],jaw:{y:[560,605,655,690],x:480,w:120},bowl:{x:420,y:1071,k:.83,st:-20},lw:10,slw:7.5,tp:.3,k:.9,tail:24,ext:0,slide:96,c1:[10,-60],c2:[40,40],elbow:[6,0],level:.8,
  eyes:{N:{pc:[424,406],pr:[11,22],pk:[17,17],ring:7.5,lw:8,skin:'#febd8d',top:{w:4.4}},F:{pc:[516,398],pr:[7.5,19],pk:[8,14],ring:7,lw:7,skin:'#febd8d',top:{w:4.4}}},
  brows:[['browN',[400,308],-1],['browF',[516,304],1]],mouth:{pts:[[432,508],[456,521],[486,528],[516,526],[540,512]],at:[532,528],pw:.62,teeth:21,h:72,lw:7.5,jaw:14,flat:.8},
  arm:{N:{S:[490,790],E:[690,790],W:[668,640],G:[592,524],th:172.6,flip:-1,whole:true,from:[684,640],thFrom:178,eFrom:[666,885],part:'armM'},E:{S:[490,790],E:[690,790],W:[668,640],G:[592,524],th:172.6,flip:-1,whole:true,part:'armM'},P:{S:[490,775],E:[615,742],W:[735,655],G:[862,572],th:-17,whole:true,tail:20,part:'armP'},F:{W:[340,1180],w:(x,y)=>sm(x,90,250)*sm(y,985,1100)}}},
 'fam-aunt':{sw:.42,hip:[470,1290],top:800,neck:[455,660],neckTo:[668,722],jaw:{y:[562,592,640,668],x:540,w:105},bowl:{x:627,y:1124,k:.82,st:-12},lw:10,slw:8,k:.84,tail:146,ext:78,slide:80,specs:gold,
  look:{lw:6.6,rim:3.4,fold:'#b5673f',N:{pc:[502,430],pr:[11,16.5],pk:[10,9],crease:1,up:9,flick:[-3,1,0,0]},F:{pc:[590,425],pr:[8.5,16],pk:[7,8],crease:1,up:8,flick:[0,0,0,0]}},
  brows:[['browN',[482,366],-1],['browF',[590,350],1]],mouth:{pts:[[507,558],[524,567],[545,571],[565,568],[581,557]],at:[532,570],h:36,lw:6,jaw:18,flat:.7,lips:{up:'#dc7a58',low:'#ea8a69',hu:7,hl:15,a:.17,b:.92}},
  arm:{N:{S:[220,855],E:[125,1290],W:[312,1128],G:[503,988],th:39,cut:[52,76,1],part:'foN',sleeve:'slN'},E:{S:[220,855],E:[225,1150],W:[342,835],G:[430,617],th:-24,cut:[95,112,1],tail:62,part:'foE',sleeve:'slE'},F:{W:[740,1220],x:[765,818]}}},
 'fam-maid':{noscoop:true,lid0:.3,bow:[2.2,5],hip:[400,840],top:500,breath:5,neck:[420,430],neckTo:[436,482],jaw:{y:[362,385,412,436],x:510,w:80},lw:8,slw:7,k:.7,tail:20,ext:52,slide:70,c1:[-14,-60],c2:[-20,60],elbow:[0,0],sheet:{s:.47,h:1536,f:.95,face:[150,-10]},
  look:{lw:6,rim:3,fold:'#a8674a',N:{pc:[479,279],pr:[8.5,14.5],pk:[10,9],flick:[-5,0,0,0]},F:{pc:[552,272],pr:[7,13.5],pk:[5,8],flick:[0,0,0,0]}},
  brows:[['browN',[460,206],-1],['browF',[545,194],1]],mouth:{pts:[[483,348],[496,358],[516,364],[533,361],[545,349]],at:[494,357],h:30,lw:6,jaw:14,flat:.8},
  arm:{N:{S:[262,540],E:[215,795],W:[340,668],G:[438,578],th:4,from:[438,578],cut:[42,66,1],part:'foN',sleeve:'slN'},E:{S:[262,540],E:[215,795],W:[340,668],G:[438,578],th:4,to:[418,366],thTo:-7,eTo:[322,742],cut:[42,66,1],part:'foN',sleeve:'slN'}}},
 'fam-gardener':{lid0:.3,bow:[.9,3],hip:[420,900],top:520,breath:5,neck:[440,470],neckTo:[466,540],jaw:{y:[400,420,448,480],x:530,w:90},lw:9,slw:7.5,k:.72,tail:100,ext:46,slide:70,elbow:[-6,0],sheet:{s:.47,h:1536,f:.8,face:[110,-10]},
  look:{lw:6.4,rim:3.2,fold:'#8f4d2e',N:{pc:[517,293],pr:[9.5,14.5],pk:[13,9],flick:[-3,1,2,0]},F:{pc:[592,284],pr:[7.5,13.5],pk:[8,8],flick:[0,0,2,0]}},
  brows:[['browN',[492,236],-1],['browF',[594,214],1]],mouth:{pts:[[500,373],[516,385],[545,394],[573,390],[592,379]],at:[512,383],h:34,lw:7,jaw:12,flat:.8},
  arm:{N:{S:[250,560],E:[185,800],W:[335,660],G:[430,586],th:32,from:[430,586],part:'foN',sleeve:'slN'},E:{S:[250,560],E:[185,800],W:[335,660],G:[430,586],th:32,to:[430,408],thTo:-15,eTo:[292,732],tail:60,part:'foN',sleeve:'slN'}}},
};
const eater=n=>{if(!T[n])throw Error('no eater '+n);const e=new (T[n].cls==='Pointer'?Pointer:Eater)({art:'eat_'+n,name:n,...T[n]});return e;};
const [famFather,famMother,famSister,famAunt]=['fam-father','fam-mother','fam-sister','fam-aunt'].map(n=>()=>eater(n));
const famMaid=()=>eater('fam-maid'),famGardener=()=>eater('fam-gardener');
const boyBust=()=>eater('boy-bust');
const point=(o={})=>({point:1,eat:0,load:0,...o,face:{lid:0,gaze:[.75,.1],smile:1,brow:.3,...(o.face||{})}});
const [clubA,clubB,clubC,clubD]=['club-a','club-b','club-c','club-d'].map(n=>()=>eater(n));
module.exports={eater,famMaid,famGardener,boyBust,point,famFather,famMother,famSister,famAunt,clubA,clubB,clubC,clubD,eat,eating,still,TABLE:T};
