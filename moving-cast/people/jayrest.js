// Jayden standing, facing right, both arms as drawn (Episode 4). parts: build_jayrest.py. Use this one whenever he stands with empty hands, never the old "rest" of jaystand (its far arm was the near one again)
// poses: rest (both arms hang) | open (far hand held out, palm up) | stop (far palm up against something). looks: front. soles y 1965 (near), 1915 (far), middle x 520. U = 1180 units per metre. p.foot:{N,F} lifts a foot, knees give
const {Plus,sp,rot,sm,cl,mix,limb,ang,len,cos,sin,R}=require('../twinplus');const LID='#c77c4e',LN='#8a4a2c';
const N={k:'N',part:'armN',S:[388,690],E:[312,930],W:[312,1135]},F={k:'F',part:'armF',S:[712,690],E:[760,930],W:[775,1130]},O={k:'F',part:'openF',S:[712,690],E:[775,895],W:[905,785]};
const ST={k:'F',part:'stopF',S:[705,660],E:[850,655],W:[1040,650]};
// hips, knees, ankles as drawn
const LEG={N:{S:[440,1185],E:[412,1480],W:[378,1760]},F:{S:[640,1175],E:[628,1470],W:[640,1745]}};
const front={part:'head',neck:[500,515],neckTo:120,neckPart:'neck',under:[[[478,478],[540,515],[598,535],[598,580],[560,640],[500,560]],'#ac603e'],lidCol:LID,
 eyes:{N:{k:'N',pc:[572,359],pr:[11.6,16],pk:[14,8],lw:7.4,rim:4.4,hi:0,flick:[0,3,0,3]},F:{k:'F',pc:[670,357],pr:[9.4,15],pk:[8,7],lw:7,rim:4.2,hi:0,flick:[0,3,0,3]}},
 brows:[['browN',[562,290],-1],['browF',[676,292],1]],mouth:{L:[590,446],R:[652,446],h:40,lw:6,bow:18,sag:11,lip:LN},lines:[[[[556,326],[568,322],[582,322],[591,326]],3.4,LN],[[[662,326],[670,323],[680,326]],3,LN]]};
class JayRest extends Plus{constructor(){super({art:'jayrest',mid:520,sole:1965,hip:[550,1130],top:640,breath:8,lowTo:200,body:'torso',
 // p.foot:{N:[dx,dy,turn],F:[...]} where the ankle is, off its place (units; turn in degrees): the knee gives by itself, always forward. the hips go with the body (p.x, p.y)
 legs(S,p,lo){const q=p.foot||{},X=p.x||0,Y=p.y||0,fn={},th={};for(const k of['F','N']){const A=LEG[k],f=q[k];if(!f&&!X&&!Y){fn[k]=S.still;th[k]=0;continue;}
   const [dx,dy,h]=f||[0,0,0],H=[A.S[0]+X,A.S[1]+Y],T=[A.W[0]+dx,A.W[1]+dy],l1=len(A.S,A.E),l2=len(A.E,A.W),D=len(H,T),z=D>(l1+l2)*.9995?D/(l1+l2)*1.0005:1,L1=l1*z,L2=l2*z,a=ang(H,T)*R-Math.acos(cl((L1*L1+D*D-L2*L2)/(2*L1*D),-1,1)),E=[H[0]+cos(a)*L1,H[1]+sin(a)*L1];
   const B={S:H,E,W:T,h:(h||0)-(ang(E,T)-ang(A.E,A.W))};fn[k]=limb(A,B,S.still,{ew:60,sew:[-90,-40]});th[k]=ang(H,E)-ang(A.S,A.E);}
  S.part('legF',fn.F);if(!p.legClip)S.part('legN',fn.N);else{S.c.save();p.legClip(S.c);S.part('legN',fn.N);S.c.restore();}
  // each leg of the shorts goes with its thigh
  S.part('shorts',(x,y)=>{const b=lo(x,y),w=sm(y,1150,1330);if(!w||(!th.N&&!th.F))return b;const u=sm(x,568,700),rN=rot([x,y],LEG.N.S,th.N),rF=rot([x,y],LEG.F.S,th.F),r=[mix(rN[0],rF[0],u)+X,mix(rN[1],rF[1],u)+Y];return[mix(b[0],r[0],w),mix(b[1],r[1],w)];});},
 heads:{front},poses:{rest:{headLate:true,back:[F],front:[N]},open:{sw:.45,way:{F:-1},headLate:true,back:[O],front:[N]},stop:{sw:.4,way:{F:-1},headLate:true,back:[ST],front:[N]}}});}}
const jayRest=()=>new JayRest();
module.exports={jayRest,JayRest};
