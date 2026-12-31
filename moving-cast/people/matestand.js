// Mate standing (Episode 3): her earlier body, head and leaves (art/mate.json), and the arms of her new drawings (build_matestand.py). coordinates = the earlier Mate's page (cast.js mate), so she can walk as before (S.CAST.mate) and change over to this one standing still. sole y 1960 (near), 1940 (far), middle x 560
// poses: hang | door (far hand flat on the edge of a door; p.ik={F:press(u)}: u 0 on the door, 1 taken away) | drop (both hands open; the fat notebook: p.book={x,y,a,sq} or bookFall(u)) | shock (both hands up; with p.lv.up:1 and face.small:1) | point (pencil over the open notebook; {...run(u)}: the pencil runs down the page, {...write(t)}: she writes; p.lines 0..8: how much is written) | hug (notebook held to her chest)
// p.lv leaves, p.face eyes: see matehead.js. S.big(W): the fat notebook anywhere, S.note(W, lines): the open one
const {Twin3,rot,mix,sm,sin,cos,cl}=require('./ep3twin'),C=require('../core'),head=require('./matehead');
const LN=[[[828,807],[864,805],[900,811]],[[815,834],[850,832],[885,838]],[[800,861],[834,860],[868,866]],[[778,891],[815,889],[853,894]],[[762,919],[800,918],[838,923]],[[949,809],[984,796],[1022,788]],[[935,839],[970,826],[1007,817]],[[919,871],[952,857],[989,849]]];
class M extends Twin3{constructor(g){super(g);const m=C.art('mate');this.D={parts:{...m.parts,...this.D.parts,none:{sil:[],cols:[]}},eyes:m.eyes};}
 part(n,W){if(n==='trunk'){const b=this.body,h=this.head;W=(x,y)=>{const w=sm(y,720,590),a=b(x,y),q=h(x,y);return[mix(a[0],q[0],w),mix(a[1],q[1],w)];};}return super.part(n,W);}
 big(W){super.part('big',W);}
 note(W,n=8){super.part('note',W);LN.forEach((q,i)=>{const k=cl(n-i);if(k<=.03)return;const c=u=>{const a=q[0],b=q[1],d=q[2];return[mix(mix(a[0],b[0],u),mix(b[0],d[0],u),u),mix(mix(a[1],b[1],u),mix(b[1],d[1],u),u)+(b[1]-(a[1]+d[1])/2)*2*u*(1-u)];},o=[];for(let j=0;j<=8;j++)o.push(c(j/8*k));this.line(o,W,8,'#8b8984');});}}
const N={k:'N',part:'armN',S:[493,800],E:[398,1019],W:[405,1221],ew:22,sew:[-20,40]},F={k:'F',part:'armHangF',S:[583,795],E:[655,1030],W:[728,1220],ew:22,sew:[-20,40]},A={ew:22,sew:[-20,40]};
const press=u=>({x:-34*u,y:26*u,a:16*u});
// the notebook from between her hands (u 0) to where it was drawn (u 1): falls faster and faster, a small bounce of the cover
const bookFall=u=>u<1?{x:mix(-46,0,u),y:-300*(1-u*u),a:mix(-5,0,u)}:{x:0,y:0,a:0,sq:Math.max(0,.07*cos((u-1)*14)*(1-(u-1)*1.6))};
const run=u=>({ik:{N:{x:mix(38,-30,u),y:mix(-86,28,u),a:mix(-4,3,u)}}});
const write=(t,from=5,v=.5)=>{const n=cl(from+t*v,0,8),i=Math.min(7,Math.floor(n)),k=n-i,q=LN[i],x=mix(q[0][0],q[2][0],k),y=mix(q[0][1],q[2][1],k);return{lines:n,ik:{N:{x:x-830+2*sin(t*23),y:y-891+3*sin(t*17),a:2*sin(t*11)}}};};
const mateStand=()=>new M({art:'matestand',mid:560,sole:1960,hip:[590,1300],top:640,breath:8,low:[],body:'trunk',ways:{'hang>shock':{N:1},'shock>hang':{N:-1}},legs(S,p,W){S.part('legF',W);S.part('legN',W);},
 heads:{front:{part:'none',neck:[590,590],face:head()}},
 poses:{hang:{back:[F],mid:[N]},hug:{back:[F],mid:[{k:'N',part:'armHug',S:[493,800],E:[322,1004],W:[474,1115],...A}]},
  door:{back:[{k:'F',part:'doorF',S:[583,800],E:[825,806],W:[1075,800],...A}],mid:[N]},
  drop:{back:[{k:'F',part:'dropF',S:[583,800],E:[790,886],W:[980,895],...A}],mid:[{obj:1,draw:(S,W,p)=>{const b=p.book;if(!b)return;const q=b.sq||0;S.big((x,y)=>{const r=rot([x+(x-1030)*q*.5,y+(1660-y)*q],[1030,1500],b.a||0);return[r[0]+(b.x||0),r[1]+(b.y||0)];});}},{k:'N',part:'dropN',S:[493,815],E:[690,1000],W:[868,1055],...A}]},
  shock:{back:[{k:'F',part:'shockF',S:[583,797],E:[870,842],W:[848,622],...A}],mid:[{k:'N',part:'shockN',S:[493,797],E:[238,842],W:[282,622],...A}]},
  point:{hold:{c:[850,960],k:['F']},back:[{k:'F',part:'pointF',S:[583,820],E:[680,1062],W:[786,1002],...A}],mid:[{obj:1,draw:(S,W,p)=>S.note((x,y)=>W([x,y]),p.lines??8)},{k:'F',part:'pointFh',with:true,S:[583,820],E:[680,1062],W:[786,1002],...A},{k:'N',part:['pen','pointN'],stiff:['pen'],S:[493,815],E:[408,995],W:[640,868],...A}]}}});
module.exports={mateStand,press,bookFall,run,write};
