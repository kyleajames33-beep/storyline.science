// The six school kids in the needle line (Episode 4), standing, facing right, near sleeve rolled up. parts: build_kids.py (kid1.png to kid6.png). kid(n), n 1..6
// stand him with E.put(c,K,p,{x,y,m,dir}); kids next to each other: kid(1) .. kid(6), all sizes right by themselves
// 1 ponytail, cheerful | 2 curly black hair, cheerful | 3 red hair, freckles, nervous | 4 brown hair, worried | 5 long fair hair with a clip, cheerful | 6 black hair, bored (his lids hang: face.awake 0..1 opens his eyes)
// pose: stand. look: front (gaze [-1..1,-1..1], head up to 8 degrees each way). all on one page: soles y 1510 (near), 1477 (far), middle x 475, this.mu by height
// stride(u[,d]) is one real step forward: far foot, near foot (see standing.js). p.sway: hair swings (degrees). calm(n): how this one looks when nothing happens. wince(n,k): the face at a yelp, k 0..1
const {Standing,stride,addArm,sp,rot,sm,cl,ang,mix}=require('./standing');
const A={N:{k:'N',part:'armN',S:[345,470],E:[320,680],W:[334,848]},F:{k:'F',first:true,part:'armF',S:[596,455],E:[612,640],W:[650,832]}};
// size in metres; eyes as drawn [left,right,top,bottom]; mouth L,R; skin shade, lid colour; iris; how he looks at rest
const T={1:{h:1.30,sh:'#a66b3f',lid:'#c38352',iris:'#4b3324',N:[468,516,178,228],F:[563,594,175,220],M:[514,272,572,272],neck:[462,330],calm:{smile:.6}},
 2:{h:1.34,sh:'#7f5033',lid:'#986343',iris:'#43291d',N:[452,500,182,230],F:[545,576,178,223],M:[497,277,557,277],neck:[455,334],calm:{smile:.6}},
 3:{h:1.24,sh:'#e6a37c',lid:'#f4bb92',iris:'#4b3324',N:[448,495,186,234],F:[543,575,182,227],M:[499,284,552,282],neck:[452,334],calm:{smile:.3}},
 4:{h:1.20,sh:'#e8aa86',lid:'#f4bd97',iris:'#4b3324',N:[450,497,185,232],F:[539,568,182,225],M:[510,287,547,286],neck:[452,334],calm:{smile:-.32}},
 5:{h:1.27,sh:'#e6a46d',lid:'#f2b87f',iris:'#3b2a20',N:[461,510,184,234],F:[554,585,181,227],M:[508,281,560,280],neck:[455,334],calm:{smile:.5}},
 6:{h:1.32,sh:'#e9a57d',lid:'#fbc898',iris:'#4b3324',N:[450,498,187,236],F:[541,570,183,229],M:[510,291,546,290],neck:[452,336],lid0:.44,calm:{smile:0}}};
const eye=(k,a)=>{const w=a[1]-a[0],h=a[3]-a[2],n=k==='N';return{k,pc:[(a[0]+a[1])/2,(a[2]+a[3])/2+1],pr:n?[6.8,12.6]:[5,11.6],pk:n?[w/2-12,8]:[w/2-9.5,7],iris:null,lw:n?6:5.6,rim:1.6,hi:1,flick:[2,0,-2,0]};};
class Kid extends Standing{constructor(n){const t=T[n],E=k=>({...eye(k,t[k]),iris:t.iris}),c=k=>[(t[k][0]+t[k][1])/2,t[k][2]-32],front={part:'head',neck:t.neck,neckTo:70,neckPart:'neck',under:[[[438,290],[508,305],[508,372],[470,372],[438,340]],t.sh],lidCol:t.lid,lid0:t.lid0,eyes:{N:E('N'),F:E('F')},
  mouth:{L:t.M.slice(0,2),R:t.M.slice(2),h:36,lw:5.2,bow:13,sag:10,lip:t.sh},brows:[['browN',c('N'),-1],['browF',c('F'),1]]};
 if(n===3)front.lines=[[443,249.6],[463,249.6],[457,266],[474.7,265.4],[482,258],[494,247],[514,238],[532.6,236],[523,226.7],[568,242],[574.7,253]].map(([x,y],i)=>[[[x-.3,y],[x+.3,y]],i%3?4.2:5.4,'#dc8f67']);
 if(n===6)front.lines=[[[[452,206],[462,199],[476,197],[490,200]],2.2,'#e9a57d'],[[[546,201],[555,198],[566,201]],2.2,'#e9a57d']];
 if(n===3||n===5){front.back='hairB';front.backTo=[300,420];}
 super({art:'kid'+n,mid:475,sole:1510,hip:[480,800],top:440,breath:5,lowTo:120,body:'torso',pants:['brF','brN'],hem:[800,930],LEG:{N:{S:[415,820],E:[397,1100],W:[368,1345]},F:{S:[553,815],E:[541,1095],W:[522,1325]}},
  behind(S,p){if(n!==1)return;const hd=S.head,a=ang(hd(0,0),hd(100,0)),pv=[350,75],o=hd(...pv);S.part('tail',(x,y)=>{const w=sm(y,70,330),q=rot([x,y],pv,a*(1-.8*w)+(p.sway||0)*w);return[q[0]+o[0]-pv[0],q[1]+o[1]-pv[1]];});},
  heads:{front},poses:{stand:{headLate:true,back:[A.F],front:[A.N]}}});this.n=n;this.calm=t.calm;this.mu=1486/t.h;}
 faceDraw(H,W,f){super.faceDraw(H.lid0?{...H,lid0:H.lid0*(1-cl(f.awake||0))}:H,W,f);}}
const kid=n=>new Kid(n),calm=n=>({...T[n].calm});
const wince=(n,k)=>{const c=T[n].calm;return{smile:mix(c.smile,-.45,k),lid:.85*k,brow:-.45*k,worry:.9*k,open:0,awake:n===6?k:0};};
module.exports={kid,Kid,stride,addArm,calm,wince};
