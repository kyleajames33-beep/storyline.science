// Des kneeling on one knee, fitting a handle on a tap (Episode 3). parts: build_desfit.py. head: the standing Des's. sole y 1270 (far boot), knee on the ground y 1276 at x 480, middle x 480
// pose: fit. p.turn: how far the handle has turned (degrees). twist(t, speed): the turning hand, over and over: {...twist(t)} gives turn and ik for the near hand. p.hold={x,y,a}: the tap with both hands. p.noHandle: no handle on the tap yet. B.cross(W,turn): the handle anywhere (its middle is [862,497]). looks: hat, bare, blow, down
const {Twin3,sin,cos,mix}=require('./ep3twin'),{HEADP,heads,G}=require('./desstand');
const M=[[1.0188,-.0446,107.75],[.0446,1.0188,-28.66]],m=(x,y)=>[M[0][0]*x+M[0][1]*y+M[0][2],M[1][0]*x+M[1][1]*y+M[1][2]];
const N={S:[430,530],E:[600,592],W:[742,474]},F={S:[610,570],E:[648,775],W:[748,662]},R=Math.PI/180;
class T extends Twin3{cross(W,a=0){const S=this,C=[862,497],r=60,P=[0,1,2,3].map(k=>{const t=(49+a+90*k)*R;return[C[0]+r*cos(t),C[1]+r*.24*sin(t),sin(t)];}).sort((x,y)=>x[2]-y[2]),el=(x,y,rx,ry)=>{const o=[];for(let i=0;i<22;i++){const t=i/11*Math.PI;o.push([x+rx*cos(t),y+ry*sin(t)]);}return o;};
  for(const [x,y]of P){S.line([C,[x,y]],W,19);}for(const [x,y]of P){S.line([C,[x,y]],W,8.5,S.gold?'#c98420':'#be8845');S.poly(el(x,y,17,17),W,'#1a1512');S.poly(el(x,y,11.5,11.5),W,S.gold?'#e8a731':'#ce9c58');S.poly(el(x-2,y-4,4.6,4),W,S.gold?'#fbd06e':'#fcdda2');}
  S.poly(el(C[0],C[1],21,13),W,'#1a1512');S.poly(el(C[0],C[1]-1,14,7.5),W,S.gold?'#e8a731':'#ce9c58');}}
const twist=(t,v=1)=>{const u=(t*v)%1,k=u<.62?(1-cos(Math.PI*u/.62))/2:1-(1-cos(Math.PI*(u-.62)/.38))/2,on=u<.62;return{turn:(Math.floor(t*v)+(on?k:1))*48,ik:{N:{x:mix(-9,11,k),y:on?0:-7*sin(Math.PI*(u-.62)/.38),a:mix(-7,8,k)}}};};
const desFit=()=>new T({art:'desfit',mid:480,sole:1272,hip:[470,800],top:470,breath:6,low:['low'],body:'torso',jaw:G.jaw,puff:G.puff,turn:G.turn,borrow:[{from:'desstand',M,head:HEADP}],
 legs(S,p,W){const I=(x,y)=>[x+(p.x||0),y+(p.y||0)];S.part('bootN',I);S.part('bootF',I);},
 heads:heads(m(440,440),{neckPart:'neck',under:[[[516,360],[530,360],[592,440],[574,468],[566,510],[554,544],[536,490],[506,440]],'#fbad79']}),
 poses:{fit:{hold:{c:[862,560],k:['F','N']},back:[{k:'F',part:'armFs',...F},{obj:1,draw:(S,W,p)=>{S.part('tap',(x,y)=>W([x,y]));if(!p.noHandle)S.cross((x,y)=>W([x,y]),p.turn||0);}},{k:'F',part:'armF',with:true,...F}],front:[{k:'N',part:['armN','armNs'],...N}]}}});
module.exports={desFit,twist};
