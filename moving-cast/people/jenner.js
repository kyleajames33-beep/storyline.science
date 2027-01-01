// Doctor Jenner, 47, standing, facing right (Episode 4). parts: build_jenner.py (jenner.png and its twins)
// poses: hang | call (far hand beside his mouth). looks: front. soles y 1510 (near), 1480 (far), middle x 500. p.leg:{N,F} turns a leg at the hip (degrees), p.leg.kN/.kF bends the knee
const {Plus,sp,rot,sm,cl}=require('../twinplus');const LID='#e0a06d',LN='#a2643c';
const N={k:'N',part:'armN',S:[335,450],E:[300,660],W:[312,850]},F={k:'F',part:'armF',S:[655,450],E:[678,660],W:[697,845]};
const FC={S:[632,445],E:[745,505],W:[655,345]};
const FACE={neck:[500,290],eyes:{N:{k:'N',pc:[513,178],pr:[8,12],pk:[9,4],lw:5.6,rim:2.6,hi:1,flick:[0,2,0,2]},F:{k:'F',pc:[578,175],pr:[6.6,11],pk:[5,4],lw:5,rim:2.6,hi:1,flick:[0,2,0,2]}},mouth:{L:[512,250],R:[571,252],h:30,lw:5,bow:10,sag:8,lip:'#cd8655'},brows:[['browN',[510,137],-1],['browF',[578,133],1]],
 lines:[[[[498,158],[507,152],[517,151],[528,158]],3,LN],[[[568,157],[577,151],[586,156]],2.6,LN],[[[503,199],[513,201],[523,197]],2.4,'#cd8655'],[[[523,229],[511,238],[504,246],[502,256]],3.2,LN],[[[580,238],[583,246],[582,253]],2.4,'#cd8655'],[[[541,271],[551,273],[561,270]],2.4,'#cd8655']]};
const faceAt=(M=[[1,0,0],[0,1,0]],more={})=>{const k=Math.hypot(M[0][0],M[1][0]),m=([x,y])=>[M[0][0]*x+M[0][1]*y+M[0][2],M[1][0]*x+M[1][1]*y+M[1][2]],r=v=>[v[0]*k,v[1]*k],g=Math.sqrt(k),F_=FACE,ey=e=>({...e,pc:m(e.pc),pr:r(e.pr),pk:r(e.pk),lw:e.lw*g,rim:e.rim*g});
 return{part:'head',neck:m(F_.neck),neckTo:60*k,lidCol:LID,eyes:{N:ey(F_.eyes.N),F:ey(F_.eyes.F)},mouth:{...F_.mouth,L:m(F_.mouth.L),R:m(F_.mouth.R),h:F_.mouth.h*k,lw:5*g,bow:10*k},brows:F_.brows.map(([n,o,d])=>[n,m(o),d]),lines:F_.lines.map(([P,w,c])=>[P.map(m),w*g,c]),...more};};
class Jenner extends Plus{constructor(){super({art:'jenner',mid:500,sole:1510,hip:[500,900],top:420,breath:5,lowTo:160,
 legs(S,p,lo){const q=p.leg||{},L=(k,o,kn)=>(x,y)=>{const b=sm(y,kn[1]-30,kn[1]+30),v=rot([x,y],kn,(q['k'+k]||0)*b),r=rot(v,o,q[k]||0);return S.still(r[0],r[1]);},f=L('F',[570,880],[560,1110]),n=L('N',[450,880],[425,1120]);S.part('tailB',S.g.cloth(S,p,S.body));S.part('legF',f);S.part('brF',f);S.part('legN',n);S.part('brN',n);},
 // the coat's skirts hang a little after him: p.sway -1..1
 cloth:(S,p,bd)=>(x,y)=>{const b=bd(x,y),w=sm(y,760,1110);return[b[0]+(p.sway||0)*26*w,b[1]];},
 heads:{front:faceAt(undefined,{back:'tail',backTo:[290,360],neckPart:'neck',under:[[[440,240],[560,290],[556,320],[480,320],[440,290]],'#cd8655']})},
 body:['vest',{cloth:'coatF'},{cloth:'coatN'},'crav'],
 poses:{hang:{back:[F],front:[N]},call:{sw:.72,way:{F:-1},back:[{k:'F',part:'armC',...FC}],front:[N,{k:'F',part:'handC',with:true,w:1,...FC}]}}});}}
const jenner=()=>new Jenner();
module.exports={jenner,Jenner,faceAt,FACE};
