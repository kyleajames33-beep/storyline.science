// Des sitting on the kerb, the big spanner across his knees (Episode 3). parts: build_deskerb.py. head: the standing Des's. sole y 1432 (near), 1405 (far), seat (under the shorts) y 1112, middle of the seat x 300
// pose: kerb. p.hold={x,y,a} moves the spanner with both hands (small: up to 20 units, 5 degrees). looks: hat, bare, blow, down
const {Twin3}=require('./ep3twin'),{HEADP,heads,G}=require('./desstand');
const M=[[1.0165,.1839,-81.53],[-.1839,1.0165,82.61]],m=(x,y)=>[M[0][0]*x+M[0][1]*y+M[0][2],M[1][0]*x+M[1][1]*y+M[1][2]];
const F={S:[530,560],E:[625,730],W:[655,775]};
const desKerb=()=>new Twin3({art:'deskerb',mid:300,sole:1432,hip:[330,900],top:500,breath:7,low:['low'],body:'torso',jaw:G.jaw,puff:G.puff,turn:G.turn,borrow:[{from:'desstand',M,head:HEADP}],
 legs(S,p,W){const I=(x,y)=>[x+(p.x||0),y+(p.y||0)];S.part('bootF',I);S.part('bootN',I);},
 heads:heads(m(440,440),{neckPart:'neck',under:[[[416,380],[440,380],[504,448],[480,470],[456,510],[440,560],[420,500],[396,448]],'#fbad79']}),
 poses:{kerb:{hold:{c:[600,850],k:['N','F'],fix:1},back:[{k:'F',part:'armFs',...F},{k:'F',part:'armF',with:true,...F}],front:[{k:'N',part:['armN','armNs'],S:[250,560],E:[170,790],W:[345,830]},{obj:1,part:['spN','spM','spF']}]}}});
module.exports={desKerb};
