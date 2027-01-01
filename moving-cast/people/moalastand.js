// Doctor Moala standing, facing LEFT (Episode 4, scene 3). parts: build_moalastand.py (moala-knock.png, moala-laugh.png on the same page)
// poses: knock (far fist up, bandaid on the thumb. knocking: p.arm={F:{f:knock(t)}} or your own f between -14 (on the door) and 10) | laugh (the same fist before her mouth, near arm hangs). knock <-> laugh: the arm goes by angle, u .25 to .75 is quick (0.3 s)
// looks: front (talks, eyes: face.gaze) | laugh (only with pose laugh: the mouth is behind the hand and doesn't talk. shake(t) gives p for trying not to laugh: {...shake(t)})
// soles y 1880 (near), 1845 (far), middle x 420. hips, knees: p.x, p.y move the hips, p.foot:{N:[dx,dy,turn],F:[..]} the feet
const {Crew,legs2,sp,rot,sin,sm,mix}=require('./crewplus');const {LN}=require('./moaladesk');const LIP={up:'#aa6542',low:'#bb6e50',hu:9,hl:17};
const LEG={N:{S:[510,985],E:[545,1390],W:[580,1745]},F:{S:[335,985],E:[362,1390],W:[372,1725]}};
const N={k:'N',part:'armN',S:[612,530],E:[645,800],W:[652,1040]};
const KF={k:'F',part:'knF',S:[330,542],E:[118,578],W:[94,432],hw:[-2,-1],tr:[.05,.4],pw:200},KS={...KF,part:'knS',with:true,w:0};
const LF={k:'F',part:'laF',S:[300,488],E:[212,712],W:[322,470],w:1},LS={...LF,part:'laS',with:true,w:0};
const UN=[[[384,412],[470,340],[492,350],[490,430],[420,540],[392,470]],'#aa6542'];
const E_=(pc,pr,pk,o)=>({pc,pr,pk,iris:'#48271b',lw:7.4,rim:3.6,...o});
const front={part:'head',back:'pony',backTo:[370,480],neck:[470,400],neckTo:110,neckPart:'neck',under:UN,lidCol:'#bd7a50',
 eyes:{N:{k:'N',...E_([394.5,273],[8,11.5],[16,8],{flick:[-1,2,8,-5]})},F:{k:'F',...E_([316,266],[7,11.6],[9,7],{flick:[-4,1,0,2],lw:6.8})}},brows:[['browN',[412,222],1],['browF',[322,206],-1]],
 mouth:{L:[321,350],R:[400,351],h:34,bow:19,lw:5,pk:.38,bend:3,lips:LIP},
 lines:[[[[385,249],[396,242],[412,241],[426,249],[436,265]],2.8,LN],[[[306,243],[317,234],[331,241]],2.8,LN],[[[390,294],[404,304],[424,301]],2.4,LN],[[[308,290],[320,296],[333,291]],2.4,LN],[[[389,333],[402,341],[409,357]],2.8,LN]]};
const laugh={part:'headL',back:'pony',backTo:[370,480],neck:[470,400],neckTo:110,neckPart:'neck',under:UN,lidCol:'#bd7a50',
 eyes:{N:{k:'NL',...E_([404,291],[8.6,9.4],[16,3],{flick:[-4,2,16,4]})},F:{k:'FL',...E_([313,283],[7,9.6],[10,3],{flick:[0,0,0,2],lw:6.8})}},brows:[['browNL',[425,222],1],['browFL',[322,212],-1]],
 lines:[[[[394,276],[405,266],[420,263],[436,269],[446,278]],2.8,LN],[[[306,268],[321,258],[335,264]],2.8,LN]]};
const knock=t=>{const u=(t*3.1)%1;return u<.35?mix(10,-14,sm(u,.08,.35)):mix(-14,10,sm(u,.40,.95));};
// trying not to laugh: it comes in waves, shoulders and head together
const shake=t=>{const w=.35+.65*Math.pow(.5+.5*sin(t*1.9),2),q=sin(t*27);return{breath:.9*w*Math.max(0,q)+.25,chest:.5*w*sin(t*13.5),head:-1.5*w+.8*w*sin(t*13.5+.6),hy:2.2*w*q,face:{lid:.12+.3*w,brow:.25*w}};};
class MoalaStand extends Crew{constructor(){super({art:'moalastand',mid:420,sole:1880,hip:[430,960],top:480,breath:8,mu:1060,waist:[700,900],body:'torso',
 legs(S,p){const q=legs2(S,p,LEG,{bendAll:-1});S.part('shoeF',q.F);S.part('legF',q.F);S.part('shoeN',q.N);S.part('legN',q.N);},
 turn:{'front>laugh':[2,6,2]},heads:{front,laugh},poses:{knock:{sw:.14,front:[N,KF,KS]},laugh:{look:'laugh',sw:.86,front:[N,LS,LF]}}});}
 // the hand before her mouth goes with the head
 now(k,p,bd,e){if(k!=='F'||p.to||p.pose!=='laugh')return super.now(k,p,bd,e);const m=(p.arm||{}).F||{},r=super.now(k,{...p,arm:{}},bd,e),w=this.head(...LF.W),t=[w[0]+(m.x||0),w[1]+(m.y||0)],d=[t[0]-r.W[0],t[1]-r.W[1]];return{S:r.S,E:[r.E[0]+d[0]*.7,r.E[1]+d[1]*.7],W:t,h:r.h};}}
const moalaStand=()=>new MoalaStand();
module.exports={moalaStand,MoalaStand,knock,shake};
