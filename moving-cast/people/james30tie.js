// James Phipps at thirty, tying up roses over his head, and looking round (Episode 4). parts: build_james30tie.py (james30-tie.png, james30-look.png)
// body to the front, both arms up to the left. pose: tie. looks: tie (face to the left, up at his hands) | look (round to the right, drawn laughing: face {open:.9,smile:.8,wide:.6}). p.look,p.lookTo,p.lu as always; he blinks by himself in the middle of the turn. give him the eyes first: gaze [-1,-1] -> [-.4,0] before lu starts
// tying: p.arm.N/F {u,f} in small degrees (+-5), p.tie 0..1 pulls the string tight; the string is drawn by the program between his fingers
// soles y 1508, middle x 527. mu 822. p.x/p.y: hips (x +-14, y 0..8), feet stay
const {Standing,sp,sm,cl,mix}=require('./standing'),{LID}=require('./james30');
const N={k:'N',part:'armN',S:[640,535],E:[482,438],W:[396,205]},F={k:'F',part:'armF',S:[442,505],E:[312,372],W:[207,160]};
const ey=(k,pc,pk,x={})=>({k,pc,pr:[4.8,9.4],pk,iris:'#43291d',lw:6.2,rim:1.6,hi:0,flick:[1,1,0,1],...x});
const heads={tie:{part:'headT',neck:[598,405],neckPart:'neckT',neckTo:60,lidCol:LID,eyes:{N:ey('NT',[609,284],[10,8]),F:ey('FT',[559.5,255],[5,4],{pr:[4,7.5],lw:5.2,rim:0,flick:[1,1,0,1]})},mouth:{L:[527,324],R:[581,335],h:40,lw:5,bow:14,sag:9},brows:[['browNT',[634,246],1],['browFT',[576,219],-1]]},
 look:{part:'headL',neck:[594,412],neckPart:'neckL',neckTo:40,lidCol:LID,eyes:{N:ey('NL',[630,279],[11,6],{hi:1}),F:ey('FL',[694,269],[5,4],{pr:[4.2,8.6],lw:5.4,rim:0,hi:1})},mouth:{L:[632,338],R:[699,341],h:56,lw:5.2,bow:14,sag:10},brows:[['browNL',[620,236],-1],['browFL',[687,218],1]]}};
class James30Tie extends Standing{constructor(){super({art:'james30tie',mid:527,sole:1508,hip:[535,790],top:480,breath:5,lowTo:60,body:'torso',kneeW:75,LEG:{N:{S:[612,830],E:[624,1090],W:[634,1350]},F:{S:[470,830],E:[455,1090],W:[437,1350]}},
 heads,turn:{'tie>look':[4,2,0]},poses:{tie:{back:[F],front:[N]}},
 last(S,p){const a=S.held.F,b=S.held.N;if(!a||!b||p.string===false)return;const A=a(283,61),B=b(327,85),d=Math.hypot(B[0]-A[0],B[1]-A[1]),sag=34*(1-cl(p.tie||0))*cl(1.6-d/80,.25,1.3),Q=sp([A,[mix(A[0],B[0],.18),mix(A[1],B[1],.18)+sag*.86],[mix(A[0],B[0],.5),mix(A[1],B[1],.5)+sag*1.2],[mix(A[0],B[0],.8),mix(A[1],B[1],.8)+sag*.74],B]),I=(x,y)=>[x,y];S.line(Q,I,10.5);S.line(Q,I,4.6,'#c98a52');
  for(const q of[A,B]){S.line([q,[q[0]+.2,q[1]]],I,15);S.line([q,[q[0]+.2,q[1]]],I,8,'#c98a52');}}});this.mu=822;}
 faceDraw(H,W,f){const p=this.p,v=p.lookTo?p.lu||0:0,k=sm(v,.24,.44)*(1-sm(v,.56,.78));super.faceDraw(H,W,k?{...f,lid:Math.max(f.lid||0,k)}:f);}}
const james30Tie=()=>new James30Tie();
module.exports={james30Tie,James30Tie};
