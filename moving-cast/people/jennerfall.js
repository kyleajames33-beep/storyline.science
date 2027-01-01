// Doctor Jenner has missed the milking stool: he sits in the grass and laughs, one hand on the ground behind him, one on his belly (Episode 4, scene 10). parts: build_jennerfall.py
// one pose: fall. look: front (to the right, eyes screwed up with laughing; they stay shut). the ground under him y 905 (shoes reach 1015, they lie nearer to us), middle x 640. mu 900
// p.laugh 0..1: how wide the laughing mouth is (1 as drawn, 0 a shut smile); face.open works too, the larger one counts. laugh(t,k) from this file gives a whole laugh: E.add(p,laugh(t-t0,k)), k 0..1 how hard (1.4 s of "ha ha ha ha", a breath, again)
// p.chest -4..4 leans him, the hand on the ground and the legs stay. p.arm.F.x/y -12..12 the hand on his belly. p.toes:{N,F} -4..5 degrees tips a shoe. landing: y from -60 to 0 in .16 s with chest -4 > 2, laugh 0
const {Plus,sm,rot,cl,mix,sp,cos,sin}=require('../twinplus');
const TOP=[[517,202],[531,199],[548,194],[566,187],[583,177],[594,169],[600,166]],BOT=[[517,203],[531,219],[553,234],[579,238],[602,231],[612,220],[605,186]];
function mouth(S,W,o){const k=cl(o),t=sp(TOP,5),b=sp(BOT,5),q=t.map(([x,y],i)=>[mix(x,b[i][0],k),mix(y+3*Math.sin(Math.PI*i/(t.length-1)),b[i][1],k)]);if(k<.08){S.line([[512,198],...TOP.map(([x,y],i)=>[x,y+4*Math.sin(Math.PI*i/6)]),[605,162]],W,6.5);return;}
 const M=t.concat(q.slice().reverse());S.poly(M,W,'#3c130d');S.within(M,W,()=>{const e=[];for(let i=0;i<24;i++){const a=i/24*2*Math.PI;e.push([583+30*cos(a)+4*sin(a),mix(206,232,k)+13*sin(a)-5*cos(a)]);}S.poly(e,W,'#cf6a5c');S.line(e.slice(12,24),W,3);
  S.poly(t.map(([x,y])=>[x,y-3]).concat(t.map(([x,y],i)=>{const u=i/(t.length-1);return[x+3,y+Math.min(17,17*k+4)*Math.pow(Math.sin(Math.PI*(.06+.8*u)),.6)];}).reverse()),W,'#f8f2e6');S.line(t.map(([x,y],i)=>{const u=i/(t.length-1);return[x+3,y+Math.min(17,17*k+4)*Math.pow(Math.sin(Math.PI*(.06+.8*u)),.6)];}),W,3);});
 S.line(M.concat([M[0]]),W,7);S.line([[521,188],[513,198],[511,210]],W,3.4,'#a2643c');S.line([[597,163],[605,163]],W,5);}
const head={part:'head',neck:[500,285],neckTo:30,neckPart:'neck',back:'bow',backTo:[270,400],brows:[['browN',[474,112],-1]],after:(S,W,f)=>mouth(S,W,Math.max(f.open||0,S.p.laugh??1))};
const ST={shoeF:[1290,960],shoeN:[1130,960]};
class JennerFall extends Plus{constructor(){super({art:'jennerfall',mid:640,sole:905,hip:[600,800],top:400,breath:5,
 legs(S,p){const g=p.toes||{},kn=(a)=>(x,y)=>[x,y];S.part('shoeF',(x,y)=>rot([x,y],ST.shoeF,g.F||0));S.part('brF',kn());S.part('sockF',kn());S.part('brN',kn());S.part('sockN',kn());S.part('shoeN',(x,y)=>rot([x,y],ST.shoeN,g.N||0));},
 heads:{front:head},body:['coatF','vest','crav','coatN'],
 front(S,p){const q=(p.arm||{}).F||{},o=S.body(760,545),d=[o[0]-760+(q.x||0),o[1]-545+(q.y||0)];S.part('armF',(x,y)=>{const r=rot([x,y],[855,545],(q.u||0)*.5+(q.f||0)*.5);return[r[0]+d[0],r[1]+d[1]];});},
 poses:{fall:{front:[{k:'N',part:'armN',S:[425,420],E:[362,605],W:[285,830],plant:true}]}}});this.mu=900;
 this.g.bodyFn=(S,p)=>(x,y)=>{const w=sm(y,800,400),q=rot([x,y],[600,800],(p.chest||0)*w);return[q[0]+(p.x||0)*w,q[1]+(p.y||0)*w-(p.breath||0)*5*w];};}}
// how he laughs: seven short pushes a breath, the last ones smaller, then air in
function laugh(t,k=1){const L=1.9,u=((t%L)+L)%L,on=u<1.35?1-.55*u/1.35:0,ph=u*2*Math.PI*5,push=on*Math.pow(Math.max(0,Math.sin(ph)),.8),inh=sm(u,1.38,1.7)*(1-sm(u,1.75,1.9));
 return{laugh:cl((.52+.48*push+.30*inh*.6)*k+.02)-0,chest:k*(2.6*push-2.6*inh),hy:-k*(7*push),head:k*(2.2*push-4.5*inh),breath:k*inh,arm:{F:{x:-k*3*push,y:-k*(7*push-5*inh)}},toes:{N:k*2.4*push,F:-k*2*push}};}
const jennerFall=()=>new JennerFall();
module.exports={jennerFall,JennerFall,laugh};
