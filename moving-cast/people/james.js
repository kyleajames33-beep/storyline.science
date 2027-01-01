// James Phipps, eight, standing, facing right (Episode 4). parts: build_james.py
// poses: hang. looks: front (eyes: face.gaze [-1..1,-1..1]). soles y 1625, middle x 470. p.leg:{N,F} turns a leg at the hip (degrees)
const {Plus,sp,rot,sm,cl}=require('../twinplus');const LID='#e8975f',LN='#9c5a34';
const N={k:'N',part:'armN',S:[345,510],E:[300,730],W:[265,910]},F={k:'F',part:'armF',S:[600,510],E:[628,725],W:[672,905]};
// his face, the same in all his drawings: M = [[a,b,c],[d,e,f]] lays it on another page
const FACE={neck:[470,368],eyes:{N:{k:'N',pc:[497,243],pr:[12,20],pk:[13,7],lw:6.6,rim:4.2,hi:1,flick:[0,2,0,2]},F:{k:'F',pc:[575,236],pr:[9,19],pk:[8,6],lw:6,rim:4,hi:1,flick:[0,2,0,2]}},mouth:{L:[512,318],R:[580,316],h:36,lw:5.4,bow:14,sag:9,lip:'#d98f5f'},brows:[['browN',[485,178],-1],['browF',[568,172],1]]};
const faceAt=(M=[[1,0,0],[0,1,0]],more={})=>{const k=Math.hypot(M[0][0],M[1][0]),m=([x,y])=>[M[0][0]*x+M[0][1]*y+M[0][2],M[1][0]*x+M[1][1]*y+M[1][2]],r=v=>[v[0]*k,v[1]*k],g=Math.sqrt(k),F_=FACE,ey=e=>({...e,pc:m(e.pc),pr:r(e.pr),pk:r(e.pk),lw:e.lw*g,rim:e.rim*g});
 return{part:'head',neck:m(F_.neck),neckTo:90*k,lidCol:LID,eyes:{N:ey(F_.eyes.N),F:ey(F_.eyes.F)},mouth:{...F_.mouth,L:m(F_.mouth.L),R:m(F_.mouth.R),h:36*k,lw:5.4*g,bow:14*k},brows:F_.brows.map(([n,o,d])=>[n,m(o),d]),lines:[],...more};};
class James extends Plus{constructor(){super({art:'james',mid:470,sole:1625,hip:[470,920],top:470,breath:6,lowTo:150,body:'torso',
 legs(S,p,lo){const q=p.leg||{},L=(k,o)=>(x,y)=>{const r=rot([x,y],o,q[k]||0);return S.still(r[0],r[1]);},f=L('F',[540,960]),n=L('N',[400,960]);S.part('torsoB',S.low);S.part('legF',f);S.part('brF',f);S.part('legN',n);S.part('brN',n);},
 heads:{front:faceAt(undefined,{neckPart:'neck',under:[[[432,340],[510,352],[508,420],[470,440],[432,410]],'#c5794d']})},
 poses:{hang:{back:[F],front:[N]}}});}}
const james=()=>new James();
module.exports={james,James,faceAt,FACE};
