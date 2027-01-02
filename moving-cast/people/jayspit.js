// Jayden standing, turned to the LEFT (dir 1 = left), spitting in his right hand (Episode 4, the deal). parts: build_jayspit.py
// pose: spit. cheeks full, mouth as drawn. p.drops 0..1 the spit on its way. p.arm.F.u/.f moves the hand a little. soles y 1612 (near), 1560 (far), middle x 500
const {Plus,sp,rot,sm,cl,mix}=require('../twinplus');const LID='#c77c4e',LN='#8a4a2c';
const JF={S:[440,590],E:[300,700],W:[322,540]},AU={k:'F',part:'armSu',...JF,w:0,sew:[-40,10]},A={k:'F',part:'armSf',...JF,w:1,sew:[-900,-800]},L={k:'N',part:'armL',S:[640,540],E:[676,745],W:[712,920]};
const front={part:'head',neck:[560,420],neckTo:90,neckPart:'neck',under:[[[512,440],[560,380],[578,362],[588,408],[560,450],[516,480]],'#ac603e'],lidCol:LID,
 eyes:{N:{k:'N',pc:[480,322],pr:[11,11.5],pk:[13,11],lw:7,rim:4,hi:0,flick:[-1,3,2,2]},F:{k:'F',pc:[402,334],pr:[9.5,11],pk:[8,11],lw:6.6,rim:4,hi:0,flick:[-2,2,0,3]}},
 brows:[['browN',[470,293],1],['browF',[390,302],-1]],mouth:null};
class JaySpit extends Plus{constructor(){super({art:'jayspit',mid:500,sole:1612,hip:[540,880],top:500,breath:7,lowTo:160,body:'torso',
 legs(S,p,lo){S.part('legR',S.still);S.part('legL',S.still);S.part('shorts',lo);},
 heads:{front},poses:{spit:{back:[],front:[AU,A,L]}}});this.mu=960;
 this.onTop=(S,p)=>{const d=p.drops||0;if(d<=0||d>=1)return;const hd=S.head,h=S.held.F;if(!h)return;const a=hd(412,436),b=h(408,496);for(const [o,k]of[[0,1],[.22,.8]]){const u=d*1.25-o;if(u<=0||u>=1)continue;const x=mix(a[0],b[0],u),y=mix(a[1],b[1],u*u*.6+u*.4),g=7.5*k,Q=[[x,y-g*1.9],[x+g*.75,y-g*.2],[x+g*.8,y+g*.5],[x,y+g*1.1],[x-g*.8,y+g*.5],[x-g*.75,y-g*.2]],I=(x,y)=>[x,y];S.poly(sp(Q.concat([Q[0]])),I,'#f4f3ee');S.line(sp(Q.concat([Q[0]])),I,4.5,'#1a1512');}};}}
// look 'calm': the face of jayhand.js (same head, other page: 11.4 further right there), for the moment after the spit
const {JayHand}=require('./jayhand'),DX=-11.4,sh=a=>typeof a[0]==='number'?[a[0]+DX,a[1]]:a.map(sh);
const jaySpit=()=>{const S=new JaySpit(),H=new JayHand(),P=H.D.parts,T=q=>({...q,sil:q.sil.map(sh),cols:q.cols.map(c=>c.map(v=>Array.isArray(v)?sh(v):v)),...(q.ink?{ink:sh(q.ink)}:{})});
 S.D={...S.D,parts:{...S.D.parts,headC:(h=>({...h,cols:[...h.cols.slice(0,1),['#d08352',[[[462,430],[500,420],[530,398],[554,372],[566,352],[560,374],[551,390],[530,412],[508,430],[490,438],[474,440]]]],...h.cols.slice(1)]}))(T(P.head)),browNC:T(P.browN),browFC:T(P.browF)},eyes:{...S.D.eyes,NC:sh(H.D.eyes.N),FC:sh(H.D.eyes.F)}};
 const f=H.g.heads.front,e=q=>({...q,k:q.k+'C',pc:sh(q.pc)});S.g.heads.calm={...f,part:'headC',neckPart:'neck',neck:S.g.heads.front.neck,under:[[[505,440],[552,384],[560,338],[590,336],[594,408],[562,452],[516,482]],'#ac603e'],eyes:{N:e(f.eyes.N),F:e(f.eyes.F)},brows:f.brows.map(([n,o,d])=>[n+'C',sh(o),d]),mouth:{...f.mouth,L:sh(f.mouth.L),R:sh(f.mouth.R)}};S.g.turn={'front>calm':[0,0,0],'calm>front':[0,0,0]};return S;};
module.exports={jaySpit,JaySpit};
