// Mate holding Des's oil can in both hands, facing RIGHT (Episode 4, scene 3). parts: build_matecan.py
// pose: can (near hand on the handle, the can on her far hand. p.hold={x,y,a} moves can, hands and elbows: x -30..40, y -40..40, a -12..14 (14 = she tips it to pour). the tip of the spout is at drawing (852,503): M.spout(c-coords) gives it after draw)
// soles y 1630 (near), 1620 (far), middle x 490. hips, knees, ankles: p.x, p.y (25) move the hips, p.foot:{N:[dx,dy,turn],F:[..]} a step up to 70 along, 60 up
const {MateHang,late,legs2}=require('./matehang');
const M=[[.8276,0,.6],[0,.8276,.95]],G={plant:true,grip:true};
const LEG={N:{S:[462,1085],E:[404,1300],W:[352,1530]},F:{S:[520,1085],E:[572,1262],W:[572,1530]}};
const N={k:'N',part:'armN',S:[424,668],E:[346,826],W:[540,706],...G},F={k:'F',part:'armF',S:[500,762],E:[568,840],W:[650,758],...G};
class MateCan extends MateHang{constructor(){super({art:'matecan',M,mid:490,sole:1630,hip:[490,1080],top:620,bend:[600,490],mu:945,
 legs(S,p){const q=legs2(S,p,LEG,{bendAll:1,ew:50,sew:[-20,90]});S.part('legF',q.F);S.part('legN',q.N);},
 poses:{can:{hold:{c:[700,680],k:.7},back:[F,N],mid:[{obj:'can'},{...F,part:'tipF',with:true,w:1},{...N,part:'foreN',with:true}]}}});}
 // where the tip of the spout is on the screen, after draw()
 spout(){return this.T(this.held.obj(852,503));}}
const mateCan=()=>new MateCan();
module.exports={mateCan,MateCan,late};
