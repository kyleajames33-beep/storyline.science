// Des feels his forehead with both hands, his hat under his arm, facing LEFT, eyes up (Episode 4, scene 11: does a horn grow there?). parts: build_desfour.py, his own face for this side
// pose: feel. {...feel(t)} = the hands feel their way, one, then the other. p.arm={F:{x,y},N:{x,y}} moves a hand: 25 each way. look: front (talks)
// soles y 1500 (near), 1490 (far), middle x 480. hips and knees: people/desup.js. the scars are on his near hand here (his left, as in desownhand)
const {DesUp,desface}=require('./desup'),{sin,sm}=require('./crewplus');
const face=desface({eyes:{N:{k:'N',pc:[506,180],pr:[7.4,9.6],pk:[12,12],lw:6.4,flick:[-2,2,3,3],under:0,rim:3.6},F:{k:'F',pc:[460,163],pr:[7,8.4],pk:[8,10],lw:5.8,flick:[-2,3,2,1],under:0,rim:3.6}},
 thin:[[[486,216],[496,228],[511,232],[524,229]],[[456,146],[464,144],[472,148]],[[486,101],[502,104],[518,110],[530,120]]],
 bridge:[[462,192],[452,201],[440,209],[424,214],[410,217],[401,226]],m:{L:[424,292],R:[488,300],h:34,jaw:12,line:[[428,312],[436,313],[444,314],[451,318]]},tash:{n:'tash',c:[456,270],w:92},nose:'nose',brows:[['browN',[522,160],1],['browF',[460,131],-1]]});
const F={k:'F',part:'armF',S:[330,420],E:[196,348],W:[318,130],plant:true,grip:true,hw:[0,20]},N={k:'N',part:'armN',S:[640,440],E:[800,450],W:[680,200],plant:true,grip:true,hw:[0,20]};
// first one side, then the other, then both
const feel=t=>{const a=t*3.4;return{arm:{F:{x:5*sin(a),y:6*Math.max(0,sin(a*.5+.4))},N:{x:-5*sin(a+1.6),y:6*Math.max(0,sin(a*.5+2.6))}},head:1.2*sin(t*1.7),face:{gaze:[.5*sin(t*1.15),-.1]}};};
class DesForehead extends DesUp{constructor(){super({art:'desforehead',mid:480,sole:1500,hip:[490,720],top:400,mu:822,jaw:{head:{y0:318,y1:352,x0:520,x1:450,h:12}},
 heads:{front:{part:'head',neck:[520,345],neckTo:100,neckPart:'neck',under:[[[470,352],[540,290],[552,330],[540,370],[500,430],[484,400]],'#cd7955'],face}},
 poses:{feel:{hold:{c:[490,110],k:1},back:[{...F,part:'slF',with:true,plant:false,grip:false,w:0}],mid:[{fixed:'hat'}],front:[F,N,{...N,part:'slN',with:true,w:0}]}}},
 {LEG:{F:{S:[420,760],E:[418,1085],W:[420,1300]},N:{S:[556,760],E:[572,1090],W:[585,1300]}},bend:-1,order:['N','F'],split:[460,495],seat:[800,940]});}
 // the hands stay on his forehead when the head moves
 hoff(p,bd){const q=this.head(490,110),m=p.hold||{};return[q[0]-490+(m.x||0),q[1]-110+(m.y||0),(m.a||0)];}}
const desForehead=()=>new DesForehead();
module.exports={desForehead,DesForehead,feel};
