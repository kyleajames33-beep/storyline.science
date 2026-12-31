// Des sitting on the wooden chair at the table (Episode 3). parts: build_destable.py. head: the standing Des's. sole y 1420 (near), 1390 (far), seat y 985, middle of the seat x 460, chair legs down to y 1398
// poses: fork (fork in his far hand, as drawn), palm (far hand held out open). looks: bare, hat (blow, down)
// the fork: p.ik={F:{x,y,a}} moves the fist with it. p.fork=false: not in his hand. B.fork(W) draws it anywhere (W: from the drawing to your place; its middle is [752,480], tines up)
const {Twin3}=require('./ep3twin'),{HEADP,heads,G}=require('./desstand');
const M=[[.9768,.0178,36.62],[-.0178,.9768,-47.51]],m=(x,y)=>[M[0][0]*x+M[0][1]*y+M[0][2],M[1][0]*x+M[1][1]*y+M[1][2]];
const M2=[[.9768,.0178,22.62],[-.0178,.9768,-33.51]],m2=(x,y)=>[m(x,y)[0]-14,m(x,y)[1]+14];
const N={k:'N',part:['armN','armNs'],S:[335,500],E:[340,745],W:[500,868]};
class T extends Twin3{fork(W){this.part('fork',W);}}
const desTable=()=>new T({art:'destable',mid:460,sole:1420,hip:[450,810],top:450,breath:6,low:['low'],body:['torso','nap'],jaw:G.jaw,puff:G.puff,turn:G.turn,
 borrow:[{from:'desstand',M,head:HEADP},{from:'desstand',M:M2,parts:{palmF:'palmF'}}],
 legs(S,p,W){const I=(x,y)=>[x+(p.x||0),y+(p.y||0)];if(!p.noChair)S.part('chair',I);S.part('bootF',I);S.part('bootN',I);},
 heads:heads(m(440,440),{neckPart:'neck',under:[[[444,300],[480,300],[516,380],[504,400],[506,440],[498,466],[476,440],[442,392]],'#cd7955']}),
 poses:{fork:{plant:{N:1},back:[{k:'F',part:['fork','armF'],stiff:['fork'],hide:(n,p)=>n==='fork'&&p.fork===false,S:[575,520],E:[630,715],W:[712,612]}],front:[N]},
  palm:{plant:{N:1},back:[{k:'F',part:'palmF',S:m2(552,560),E:m2(600,765),W:m2(690,697)}],front:[N]}}});
module.exports={desTable};
