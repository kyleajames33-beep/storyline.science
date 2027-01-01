// Isabel, 1803, dark dress, white collar, bending forward over a hammock, both hands at the edge of a blanket, facing right (Episode 4, scene 12, the ship). parts: build_isabel.py
// one pose: tuck. look: front (down at the boy; head -8 and gaze [.7,-.2] = up). soles y 1513 (near), 1504 (far), middle x 360. mu 1000 (bent she is 1.49 m high, standing she would be 1.60)
// her hands hold nothing: the blanket is the scene's. near hand's finger tips x 700, y 800, far hand's x 930, y 780. tuck(t) from this file: pulls the blanket up, lays it down, pats it, 2.6 s: E.add(p,tuck(t-t0)). p.arm.N/.F.x/y -40..40
// walking on to the next hammock: const h=hemwalk(t,{t0,n:4,len:110,dt:.5}) from r2kit.js; x += h.at*m/1000*dir; p.foot=h.foot; p.y=h.y; p.sway=h.sway
const {Plus,sm,sp,rot,cl,mix}=require('../twinplus');const LID='#e59f6e',LN='#a65c38';
const N={k:'N',part:'armN',S:[345,430],E:[385,665],W:[562,755]},F={k:'F',part:'armF',S:[570,450],E:[618,635],W:[808,708]};
const BN=[[550,255.5],[558,247],[570,239],[585,233],[600,231],[615,234.5],[622,240],[620,243.5],[608,241],[594,240],[578,243],[564,248.5]],BF=[[659,252],[663,248],[673,248.5],[681,254],[686,263],[683,271],[678,262.5],[670,256.5],[660,254.5]];
const front={part:'head',neck:[488,345],neckTo:60,neckPart:'neck',under:[[[462,320],[500,300],[540,390],[500,420],[470,380]],'#cb815a'],lidCol:LID,
 eyes:{N:{k:'N',pc:[575,301],pr:[10,12.5],pk:[13,14],lw:6.6,rim:2,hi:0,flick:[-1,1,3,2]},F:{k:'F',pc:[643,311],pr:[9,11.5],pk:[9,13],lw:6,rim:2,hi:0,flick:[0,1,1,1]}},
 mouth:{L:[562,368],R:[598,380],h:28,lw:5.4,bow:11,sag:8},
 after(S,W,f){for(const [B,o,d]of[[BN,[586,240],-1],[BF,[672,256],1]])S.poly(sp(B.concat([B[0]]),4),(x,y)=>{const q=rot([x,y],o,d*(f.worry||0)*12);return W(q[0],q[1]-(f.brow||0)*12);},'#1a1512');}};
class Isabel extends Plus{constructor(){super({art:'isabel',mid:360,sole:1513,hip:[330,600],top:420,breath:5,
 legs(S,p){const q=p.foot||{};for(const k of['F','N']){const [dx,dy]=q[k]||[0,0];S.part('shoe'+k,(x,y)=>[x+dx,y+dy]);}
  S.part('skirt',(x,y)=>{const w=sm(y,640,1430),u=sm(x,120,540),m=((q.N||[0])[0]*(1-u)+(q.F||[0])[0]*u)*.38;return[x+(p.x||0)*(1-w)+((p.sway||0)*30+m)*w,y+(p.y||0)*(1-w)];});},
 heads:{front},body:['torso','collar'],poses:{tuck:{back:[F],front:[N]}}});this.mu=1000;
 this.g.bodyFn=(S,p)=>(x,y)=>{const d=Math.hypot(x-310,y-600),w=sm(d,30,170),q=rot([x,y],[310,600],(p.chest||0)*w);return[q[0]+(p.x||0),q[1]+(p.y||0)-(p.breath||0)*4*w];};}}
// how she does up a blanket: takes hold and pulls up, lays it over him, two small pats
function tuck(t){const L=2.6,u=((t%L)+L)%L,pull=sm(u,0,.55)*(1-sm(u,.7,1.2)),lay=sm(u,.75,1.15)*(1-sm(u,2.2,2.55)),a=u>1.3&&u<2.1?Math.pow(Math.sin((u-1.3)/.4*Math.PI),2):0;
 return{chest:-1.6*pull+1.4*lay,head:1.5*pull-1.2*lay,arm:{N:{x:-16*pull+7*lay,y:-30*pull+10*lay-14*a},F:{x:-12*pull+8*lay,y:-36*pull+8*lay}}};}
const isabel=()=>new Isabel();
module.exports={isabel,Isabel,tuck};
