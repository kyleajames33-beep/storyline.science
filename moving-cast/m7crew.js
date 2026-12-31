// The four behind the water tank, by night (Episode 3, scenes 7 and 8). The crouching drawings, and for everybody an arm that can wave, taken from another drawing of the same person
//   des:   pose crouch | wave   (far arm: the raised hand of desstand 'up')
//   moala: pose point | open | up  (far arm: the open hand of moala.js; up = the same hand, raised)
//   jay:   pose crouch | wave   (near arm: the palm of jaystand 'stop')
//   mate:  pose crouch | wave   (far arm: the raised hand of matestand 'shock')
const C=require('./core'),{rot}=C;
const {desCrouch}=require('./people/descrouch'),{jayCrouch}=require('./people/jaycrouch'),{mateCrouch}=require('./people/matecrouch');
// piece n of drawing art, scaled by k with its point a put on b, as part m of person S
const move=(a,b,k)=>([x,y])=>[b[0]+(x-a[0])*k,b[1]+(y-a[1])*k];
function lend(S,m,art,n,W){const o=C.art(art).parts[n];S.D={...S.D,parts:{...S.D.parts,[m]:{sil:o.sil.map(q=>q.map(W)),cols:o.cols.map(([c,Q])=>[c,Q.map(q=>q.map(W))])}}};}
// keep only what lies to the right of the line a>b (seen from a to b, y down: left hand side goes)
const cutBy=(a,b)=>P=>{const d=q=>(b[0]-a[0])*(q[1]-a[1])-(b[1]-a[1])*(q[0]-a[0]),o=[];for(let i=0;i<P.length;i++){const p=P[i],q=P[(i+1)%P.length],u=d(p),v=d(q);if(u<=0)o.push(p);if((u<0&&v>0)||(u>0&&v<0)){const k=u/(u-v);o.push([p[0]+(q[0]-p[0])*k,p[1]+(q[1]-p[1])*k]);}}return o;};
const trim=(S,m,a,b)=>{const f=cutBy(a,b),o=S.D.parts[m],g=Q=>Q.map(f).filter(q=>q.length>2);S.D.parts[m]={sil:g(o.sil),cols:o.cols.map(([c,Q])=>[c,g(Q)])};};
const des=()=>{const S=desCrouch(),W=move([552,560],[606,640],1.2);lend(S,'waveF','desstand','upF',W);trim(S,'waveF',W([530,532]),W([572,704]));const cr=S.g.poses.crouch;
 S.g={...S.g,ways:{'crouch>wave':{F:-1},'wave>crouch':{F:1}},poses:{...S.g.poses,wave:{sw:.42,plant:{N:1},back:[{k:'F',part:[],S:[606,640],E:[828,742],W:[964,654]},{k:'F',part:'waveF',with:true,pw:190,S:W([552,560]),E:W([632,745]),W:W([698,625]),after:S=>S.line([W([531,538]),W([552,620]),W([573,706])],S.held.F,8,'#1a1512')}],front:cr.front}}};return S;};
const moala=()=>{const S=require('./m4crouch')();const o=S.g.poses.open,a=o.back[0],up=q=>q;void up;S.g.poses.up={...o,back:[{...a}]};return S;};
const jay=()=>{const S=jayCrouch(),W=move([560,552],[372,686],1.31);lend(S,'waveN','jaystand','armP',W);const P=S.g.poses.crouch;S.g={...S.g,poses:{...S.g.poses,wave:{sw:.45,headLate:true,mid:P.mid,front:[{k:'N',part:[],S:[372,686],E:[548,776],W:[745,812]},{k:'N',part:'waveN',with:true,S:W([560,552]),E:W([712,552]),W:W([868,556])},{cloth:'wrapS'}]}}};return S;};
const jay2=()=>{const S=jay(),b=S.g.behind,o=S.g.overBody;S.g={...S.g,behind(S,p,bd,lo){b(S,p,bd,lo);S.poly([[206,745],[250,676],[330,640],[410,690],[410,900],[214,888],[188,830]],S.g.cloth(S,p,bd),'#682a25');},overBody(S,p,bd,nk){if(o)o(S,p,bd,nk);S.line([[284,690],[281,760],[290,840],[300,896]],bd,8,'#1a1512');}};return S;};
const mate=()=>{const S=mateCrouch(),W=move([583,797],[512,648],.92);lend(S,'waveF','matestand','shockF',W);const P=S.g.poses.crouch;S.g={...S.g,ways:{'crouch>wave':{F:-1},'wave>crouch':{F:1}},poses:{...S.g.poses,wave:{sw:.42,plant:{N:1},back:[{k:'F',part:[],S:[512,648],E:[638,883],W:[804,767]},{k:'F',part:'waveF',with:true,S:W([583,797]),E:W([870,842]),W:W([848,622]),ew:22,sew:[-20,40]}],mid:P.mid}}};return S;};
// Mate can also wave with her long front leaf: person.leaf = degrees
const mate2=()=>{const S=mate(),o=S.part.bind(S);S.leaf=0;S.part=(n,W)=>{if(n!=='leafD'||!S.leaf)return o(n,W);return o(n,(x,y)=>{const d=Math.hypot(x-507,y-407),w=C.sm(d,60,420),q=rot([x,y],[507,407],S.leaf*(.35+.65*w));return W(q[0],q[1]);});};return S;};
// Mary, standing, with a hand she can wave: her own sleeve (marystand) and the forearm and open hand of the laundry drawing in front of it. pose hang -> wave. p.arm.F.f: the forearm to and fro
const mary=()=>{const S=require('./people/marystand').mary(),{sp}=require('./people/ep3twin'),I=q=>q,M=([x,y])=>[x+142,y+10],C2={'#feae90':'#ffc59e'},g=S.g;lend(S,'slvF','marystand','armF',I);trim(S,'slvF',[660,692],[775,650]);lend(S,'slvR','marypoint','pointF',move([425,400],[662,440],.985));trim(S,'slvR',[806,560],[806,300]);
 const o=C.art('marylaundry').parts.armF;S.D.parts.foreF={sil:o.sil.map(q=>q.map(M)),cols:o.cols.filter(([c])=>c==='#feae90'||c==='#1a1512').map(([c,Q])=>[C2[c]||c,Q.map(q=>q.map(M))])};trim(S,'foreF',[700,500],[676,700]);trim(S,'foreF',[790,572],[690,606]);
 const R_=move([425,400],[662,440],.985);S.reach={k:'F',part:'slvR',with:true,w:0,S:[662,440],E:R_([565,402]),W:R_([715,392])};S.g={...g,poses:{...g.poses,wave:{sw:.38,back:[{k:'F',part:[],S:[662,440],E:[778,636],W:[806,468]},S.reach,{k:'F',part:'foreF',with:true,w:1,S:[662,440],E:[712,632],W:[882,620]}],front:g.poses.hang.front}}};
 const d=S.armDraw.bind(S);S.armDraw=(a,...r)=>{if(a.part==='slvR'){const b=S.body;S.poly([[610,398],[655,408],[692,432],[704,470],[690,520],[640,520],[600,470]],b,'#fff0da');S.line(sp([[618,396],[655,406],[690,428],[704,452]]),b,8.4,'#1a1512');}d(a,...r);if(a.part==='foreF')S.line(sp([[770,587],[738,582],[706,595],[686,620],[679,645],[687,664]]),S.held.F,8.4,'#1a1512');};return S;};
module.exports={des,moala,mary,jay:jay2,mate:mate2,lend,move,trim};
