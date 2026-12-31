// The people who eat (Episode 3): one small table each. class, loops and the meaning of p: people/eater.js. parts: build_eaters.py
const {Eater,eat,eating,still,sm}=require('./eater');
const T={
 'club-a':{hip:[510,1300],top:640,neck:[515,640],neckTo:[575,730],jaw:{y:[500,610,650,730],x:515,w:210},bowl:{x:607,y:1060,k:.864,st:-25},lw:10,k:1,tail:138,ext:52,
  eyes:{N:{pc:[459,372],pr:[12.5,16],pk:[13,13],ring:8,lw:9,skin:'#ffb380',top:{w:4.4}},F:{pc:[580,372],pr:[12.5,16],pk:[13,13],ring:8,lw:9,skin:'#ffb380',top:{w:4.4}}},
  brows:[['browN',[450,300],-1],['browF',[590,300],1]],mouth:{pts:[[405,463],[432,488],[470,506],[520,513],[570,506],[606,486],[633,461]],at:[462,512],h:52,lw:8},
  arm:{N:{S:[140,780],E:[100,1118],W:[330,1035],G:[470,924],th:37,cut:[46,88],part:'foN',up:'upN',sleeve:'slN'},E:{S:[140,780],E:[163,988],W:[262,665],G:[357,526],th:-4,tail:70,cut:[64,66],part:'foE',up:'upE',sleeve:'slE'},F:{W:[740,1130],x:[790,880]}}},
 'club-b':{hip:[520,1310],top:750,neck:[520,680],neckTo:[650,770],jaw:{y:[545,600,680,740],x:520,w:170},bowl:{x:590,y:1103,k:1,st:0},lw:11.5,slw:8.5,k:1,tail:112,ext:76,
  eyes:{N:{pc:[430,405],pr:[21,23],pk:[20,18],ring:10,lw:10,skin:'#fecba2',top:{w:4,c:'#b36e44'},flash:[13,4],fy:[-3,-1]},F:{pc:[612,405],pr:[21,23],pk:[20,18],ring:10,lw:10,skin:'#fecba2',top:{w:4,c:'#b36e44'},flash:[4,13],fy:[-1,-3]}},glasses:['glassN','glassF'],
  brows:[['browN',[418,262],-1],['browF',[622,262],1]],mouth:{pts:[[434,535],[455,553],[485,569],[522,573],[558,568],[588,552],[607,535]],at:[478,566],h:50,lw:9},
  arm:{N:{S:[312,815],E:[172,1222],W:[335,1062],G:[443,948],th:38,cut:[68,120],part:'foN',up:'upN',sleeve:'slN'},E:{S:[312,815],E:[155,915],W:[278,695],G:[347,571],th:-2.5,tail:70,cut:[78,92],part:'foE',up:'upE',sleeve:'slE'},F:{W:[760,1225],w:(x,y)=>{const t=x-(722+(y-1005)*.385);return(t<0&&y>1030?1:sm(y,1015,1180))*(1-sm(t,0,75));}}}},
 'club-c':{hip:[512,1430],top:770,neck:[512,680],neckTo:[650,790],jaw:{y:[500,570,665,740],x:512,w:120},bowl:{x:588,y:1130,k:1,st:0},lw:12,slw:9,k:1,tail:112,ext:64,
  eyes:{N:{pc:[457,257],pr:[13,16],pk:[15,15],ring:8,lw:8,skin:'#fbad76',top:{w:6}},F:{pc:[573,257],pr:[13,16],pk:[15,15],ring:8,lw:8,skin:'#fbad76',top:{w:6}}},
  brows:[['softN',[430,180],-1],['softF',[590,175],1]],browsHard:[['browN',[430,195],-1],['browF',[590,170],1]],mouth:{pts:[[453,478],[475,485],[500,487],[525,483],[550,470],[568,457],[580,446]],at:[478,487],h:44,lw:7,flat:.7},
  arm:{N:{S:[285,845],E:[145,1306],W:[332,1095],G:[447,980],th:38,cut:[68,115],part:'foN',up:'upN',sleeve:'slN'},E:{S:[285,845],E:[96,958],W:[262,640],G:[358,485],th:0,tail:70,cut:[66,86],part:'foE',up:'upE',sleeve:'slE'},F:{W:[765,1262],w:(x,y)=>{const t=x-(752+(y-1050)*.4);return(t<0&&y>1060?1:sm(y,1050,1215))*(1-sm(t,0,80));}}}},
 'club-d':{hip:[510,1300],top:640,neck:[517,640],neckTo:[600,740],jaw:{y:[520,610,660,740],x:517,w:210},bowl:{x:604,y:1060,k:.864,st:-25},lw:11,k:1,tail:138,ext:68,
  eyes:{N:{pc:[446,391],pr:[16.5,19],pk:[16,17],ring:9.5,lw:9,hi:0,skin:'#feba8b',lash:[[[399,345],[404,355],[415,358]]],flash:[16,0],fy:[-6,-1]},F:{pc:[580,391],pr:[16.5,19],pk:[16,17],ring:9.5,lw:9,hi:0,skin:'#feba8b',lash:[[[627,345],[622,355],[612,358]]],flash:[0,16],fy:[-1,-6]}},
  brows:[['browF',[600,285],1]],mouth:{pts:[[428,484],[448,505],[478,524],[518,531],[556,524],[585,507],[608,483]],at:[470,545],h:52,lw:9},
  arm:{N:{S:[140,770],E:[100,1110],W:[318,1040],G:[478,927],th:37,cut:[44,82],part:'foN',up:'upN',sleeve:'slN'},E:{S:[140,770],E:[165,985],W:[262,700],G:[349,550],th:-3,tail:70,cut:[51,57],part:'foE',up:'upE',sleeve:'slE'},F:{W:[740,1130],x:[800,900]}}},
};
const eater=n=>{if(!T[n])throw Error('no eater '+n);const e=new Eater({art:'eat_'+n,name:n,...T[n]});return e;};
const [clubA,clubB,clubC,clubD]=['club-a','club-b','club-c','club-d'].map(n=>()=>eater(n));
module.exports={eater,clubA,clubB,clubC,clubD,eat,eating,still,TABLE:T};
