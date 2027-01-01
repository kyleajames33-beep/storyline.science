// Doctor Jenner, 47, standing, facing right (Episode 4), with hips, knees and feet. parts: build_jenner2.py (jenner.png, jenner-talk.png, jenner-call.png). use this one instead of jenner.js
// poses: hang (both arms hang) | talk (far hand held out, palm up) | call (far hand beside his mouth). looks: front. soles y 1510 (near), 1480 (far), middle x 500. mu 865 units per metre (1.69 m)
// p.foot:{N:[dx,dy,turn],F:[...]}, p.x, p.y: the feet stay, the hips go, the knees give (p.y up to 150 = kneeling a little). p.sway -1..1: the skirts of the coat hang after him. real steps: see walker() in r2kit.js
const {Plus,sm,rot,ang}=require('../twinplus'),{FACE,faceAt}=require('./jenner'),K=require('./r2kit');
const N={k:'N',part:'armN',S:[335,450],E:[300,660],W:[312,850]},F={k:'F',part:'armF',S:[655,450],E:[678,660],W:[697,845]};
const FC={S:[632,445],E:[745,505],W:[655,345]},FT={k:'F',part:'armT',S:[655,450],E:[680,616],W:[795,535]};
const LEG={N:{S:[450,880],E:[440,1120],W:[427,1345]},F:{S:[570,880],E:[571,1112],W:[564,1342]}};
const RIM=[[646,690],[650,745],[662,850],[676,950],[683,1010],[690,1100]];
const J=K.joints(LEG,{N:[430,1500],F:[690,1470]},{N:[400,1490],F:[530,1455]});
// the skirts of a coat: a thigh that swings out takes its side of the coat along (turned round the hip like the thigh itself, so no gap opens), a thigh that swings in only a little. o:{LEG, y:hips, hem}
const skirts=(o={})=>{const L=o.LEG||LEG,hem=o.hem||1110;return(S,p,bd)=>{const th=(S.lg||{}).th||{N:0,F:0},top=o.top||760;
 const mk=(k,out,a)=>{const h=L[k].S;return(x,y)=>{const b=bd(x,y),w=sm(y,top,hem),v=sm(y,h[1]-60,h[1]+60),q=v?rot([x,y],h,a):[x,y],d=[q[0]-x,q[1]-y];return[b[0]+(p.sway||0)*26*w+d[0]*v,b[1]+d[1]*v];};},n=th.N>0?Math.min(th.N,24):Math.max(th.N,-50)*.18,f=th.F<0?Math.max(th.F,-24):Math.min(th.F,50)*.18;
 const A=mk('N',1,n);A.N=A;A.F=mk('F',1,f);A.B=mk('N',0,(n+f)/2);return A;};};
class Jenner2 extends Plus{constructor(){super({art:'jenner2',mid:500,sole:1510,hip:[500,900],top:420,breath:5,lowTo:160,
 legs(S,p,lo){const L=S.lg=K.legs(LEG)(S,p),c=skirts()(S,p,S.body);S.underArm(p);S.part('tailB',c.B);S.part('legF',L.F);S.part('brF',L.F);S.part('legN',L.N);S.part('brN',L.N);},
 cloth:skirts(),
 heads:{front:faceAt(undefined,{back:'tail',backTo:[290,360],neckPart:'neck',under:[[[446,240],[560,290],[556,320],[480,320],[446,290]],'#cd8655']})},
 body:['vest',{cloth:'coatF',side:'F'},{cloth:'coatN',side:'N'},'crav'],
 poses:{hang:{way:{F:1},back:[{...F,under:true}],front:[{...F,rim:true},N]},talk:{sw:.42,back:[FT],front:[N]},call:{sw:.72,way:{F:-1},back:[{k:'F',part:'armC',...FC}],front:[N,{k:'F',part:'handC',with:true,w:1,...FC}]}}});this.mu=865;this.J=J;}
 // his far thumb and cuff lie over the edge of the coat while the arm hangs; when it swings back they go behind it, little by little
 underArm(p){const S=this,{e,sw}=S.poseAt(p);if(S.cur==='hang')super.armDraw(F,S.cur,p,S.body,e,sw);}
 armDraw(a,cur,p,bd,e,sw){if(a.under)return;if(!a.rim)return super.armDraw(a,cur,p,bd,e,sw);const S=this,J=S.now('F',p,bd,e),h=(ang(J.S,J.W)-ang(a.S,a.W)-(ang(bd(500,900),bd(500,450))+90)),d=70*(1-sm(h,0,7))*(1-sm(e,0,.25)*(p.to&&p.to!==p.pose?1:0));if(d<.5)return;S.within(RIM.map(([x,y])=>[x-d,y]).concat([[1400,1100],[1400,690]]),S.cloth.F,()=>super.armDraw(a,cur,p,bd,e,sw));}
 // each side of the coat goes its own way
 part(n,W){if(W&&W===this.cloth&&W.N)W=n==='coatF'?W.F:W.N;super.part(n,W);}
}
const jenner2=()=>new Jenner2();
module.exports={jenner2,Jenner2,skirts,LEG};
