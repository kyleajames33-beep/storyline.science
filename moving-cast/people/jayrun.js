// Jayden running to the RIGHT (Episode 4). parts: build_jayrun.py (jay-run.png and jay-run2.png, the two halves of the run, as limbs on joints)
// p.k = steps done so far (any number, grows evenly): at whole numbers he is in the air exactly as drawn (even: near leg back, near arm forward; odd: the other way round). between them the legs really go: knee up, heel to the ground, roll over the toes, push off
// NO SLIDING: move him by stepM metres for each step:  x = x0 + dir * m * jayRun.stepM * k   (jayRunAt(t,{t0,x0,m,dir,rate}) does it). rate about 2.9 steps a second
// other p as always: face, head, chest, look, breath. p.lift 0..1 weakens the bounce (default 1), p.y more height. poses a, b are only used inside. ground y 1304. middle x 575 (the hip)
const {Plus,limb,rot,sm,cl,mix,sin,cos,R,ang,len}=require('../twinplus'),{legLimb}=require('./r3legs');const LID='#c77c4e',LN='#8a4a2c';
const G=1304;
// joints as drawn. legs: hip, knee, ankle. a = jay-run, b = jay-run2
const LEG={back:{N:{part:'backN',tube:'tubeBN',S:[585,664],E:[398,872],W:[196,1066]},F:{part:'backF',tube:'tubeBF',S:[585,664],E:[398,872],W:[196,1066]}},fore:{N:{part:'foreN',tube:'tubeFN',S:[560,706],E:[886,684],W:[896,900]},F:{part:'foreF',tube:'tubeFF',S:[604,706],E:[886,684],W:[896,900]}}};
const TB=88,TF=-13;      // which way the shoe points in the two drawings, degrees (0 = flat on the ground)
// the underside of the shoe, seen from the ankle when it stands flat: heel, ball, front of the sole, tip
const SOLE=[[-66,85],[98,87],[165,72],[182,42]];
const UC=.632,UT=.925,XC=742,L1=[325,300],L2=[222,272];      // when a foot comes down and when it leaves (in two-step cycles), where it comes down
const roll=f=>{let i=1,x=SOLE[1][0];for(;i<3;i++){const d=[SOLE[i+1][0]-SOLE[i][0],SOLE[i+1][1]-SOLE[i][1]];if(f<Math.atan2(-d[1],d[0])/R)break;x+=Math.hypot(...d);}const q=rot(SOLE[i],[0,0],f);return{dx:x-q[0],dy:q[1]};};      // foot turned by f: where the ankle is over the spot it stepped on
const hipY=(u,a)=>{const f=(u*2)%1;return 17*(1-cos(2*Math.PI*f))*a;};
const FT=74,rT=roll(FT),yT=G-rT.dy,hT=685+hipY(UT,1),DT=Math.sqrt(545*545-(yT-hT)**2),XT=578-DT,V=(XC+rT.dx-XT)/(UT-UC),STEP=V/2;      // the foot goes back under him at one speed, V units a cycle
const MU=968;
const ikLeg=(H,T,l1,l2)=>{const D=len(H,T),z=D>(l1+l2)*.9995?D/(l1+l2)*1.0005:1,a=l1*z,b=l2*z,t=ang(H,T)-Math.acos(cl((a*a+D*D-b*b)/(2*a*D),-1,1))/R,E=[H[0]+cos(t*R)*a,H[1]+sin(t*R)*a];return[t,ang(E,T)];};
// one leg in its step, u 0..1 (0 = drawn back, .5 = drawn forward): [angle of the thigh, of the shin, of the shoe]
const hipAt=(u,a)=>{const c=(1+cos(2*Math.PI*u))/2;return[mix(566,585,c),mix(706,664,c)+hipY(u,a)];};
function stance(u,a){const s=(u-UC)/(UT-UC),f=u<UC?-9*(UC-u)/.03:FT*Math.pow(sm(s,.34,1.12)/sm(1,.34,1.12),1.15),r=roll(Math.max(0,f)),x=XC-V*(u-UC)+r.dx,y=G-r.dy,l=sm(s,.1,1),H=hipAt(u,a),[t,k]=ikLeg(H,[x,y],mix(L1[0],L1[1],l),mix(L2[0],L2[1],l));return[t,k<0?k+360:k,f];}
const pch=K=>{const n=K.length,d=[],m=[];for(let i=0;i<n-1;i++)d.push((K[i+1][1]-K[i][1])/(K[i+1][0]-K[i][0]));m[0]=d[0];m[n-1]=d[n-2];for(let i=1;i<n-1;i++)m[i]=d[i-1]*d[i]<=0?0:2*d[i-1]*d[i]/(d[i-1]+d[i]);return u=>{let i=0;while(i<n-2&&u>K[i+1][0])i++;const h=K[i+1][0]-K[i][0],t=(u-K[i][0])/h,a=t*t*t,b=t*t;return(2*a-3*b+1)*K[i][1]+(a-2*b+t)*h*m[i]+(-2*a+3*b)*K[i+1][1]+(a-b)*h*m[i+1];};};
const aB=[ang(LEG.back.N.S,LEG.back.N.E),ang(LEG.back.N.E,LEG.back.N.W),TB],aF=[ang(LEG.fore.N.S,LEG.fore.N.E),ang(LEG.fore.N.E,LEG.fore.N.W),TF];
const SW={};const swing=a=>SW[a]||(SW[a]=[0,1,2].map(i=>{const s=u=>[u,stance(u,a)[i]];return pch([s(UT-.03),s(UT),[1,aB[i]],[1.13,[113,176,118][i]],[1.25,[78,183,112][i]],[1.37,[34,140,52][i]],[1.5,aF[i]],[1.575,[24,76,-16][i]],[1+UC,stance(UC,a)[i]],[1+UC+.03,stance(UC+.03,a)[i]]]);}));
function legAt(u,a){u=((u%1)+1)%1;if(u>=UC&&u<=UT)return stance(u,a);if(u<UC)u+=1;return swing(a).map(f=>f(u));}
const front={part:'head',neck:[752,372],neckTo:60,neckPart:'neck',under:[[[738,345],[770,338],[800,372],[806,386],[782,408]],'#ac603e'],lidCol:LID,
 eyes:{N:{k:'N',pc:[841,242],pr:[10.4,17],pk:[13,8],lw:5.6,rim:3.4,hi:0,flick:[0,2,0,2]},F:{k:'F',pc:[908,243],pr:[5.6,15],pk:[4,6],lw:4.6,rim:3,hi:0,flick:[0,2,0,2]}},
 brows:[['browN',[838,212],-1],['browF',[912,208],1]],mouth:{L:[862,334],R:[906,328],h:34,lw:5,bow:10,sag:8,lip:LN},lines:[]};
const NA={k:'N',part:'armNA',S:[682,424],E:[806,566],W:[960,462]},NB={k:'N',part:'armNB',S:[632,424],E:[352,424],W:[372,628]},FA={k:'F',part:'armFA',S:[680,400],E:[420,392],W:[364,552]},FB={k:'F',part:'armFB',S:[730,436],E:[826,572],W:[950,470]};
class JayRun extends Plus{constructor(){super({art:'jayrun',mid:575,sole:G,hip:[575,690],top:400,breath:0,lowTo:60,heads:{front},
 // his far arm is behind everything, the legs too
 behind(S,p,bd){const {e,sw}=S.poseAt(p);S.far=true;for(const a of S.arms(S.cur).back)S.armDraw(a,S.cur,p,bd,e,sw);S.far=false;},
 legs(S,p){const k=p.k||0,a=p.lift??1;
  // one leg at a time: the far one first
  for(const n of['F','N']){const u=k/2+(n==='N'?0:.5),w=((u%1)+1)%1,o=w>.80||w<.235?LEG.back[n]:LEG.fore[n],[t,s,f]=legAt(u,a),[hx,hy]=hipAt(w,a),H=[hx+(p.x||0)+(n==='F'?10:0),hy+(p.y0||0)],c=w>UC&&w<UT?sm((w-UC)/(UT-UC),.1,1):w>=UT||w<.25?1-sm(w<.5?w:0,0,.25):0,q=w>UC&&w<UT?[mix(L1[0],L1[1],c),mix(L2[0],L2[1],c)]:w<=UC?[mix(L1[0],mix(280,L1[1],sm(w,0,.25)),1-sm(w,.02,.4)),mix(L2[0],mix(280,250,sm(w,0,.25)),1-sm(w,.02,.4))]:[mix(L1[1],280,(w-UT)/(1-UT)),mix(L2[1],280,(w-UT)/(1-UT))];
   const E=[H[0]+cos(t*R)*q[0],H[1]+sin(t*R)*q[0]],A=[E[0]+cos(s*R)*q[1],E[1]+sin(s*R)*q[1]],turn=f-(o===LEG.back[n]?TB:TF)-(s-ang(o.E,o.W)),B={S:H,E,W:A,h:((turn+540)%360)-180},fn=legLimb(o,B,S.still,{ew:58,sew:[-9999,-9998],...(o===LEG.back[n]?{fd:[-.72,.69],fz:[-60,-5]}:{fd:[.35,.94],fz:[-72,-22]})}),th=ang(H,E)-ang(o.S,o.E);S.ankle=S.ankle||{};S.ankle[n]=A;
   S.part(o.part,fn);S.part(o.tube,(x,y)=>rot([x,y],o.S,th,H));}},
 poses:{a:{body:'torsoA',sw:.68,way:{N:-1,F:1},back:[FA],front:[NA]},b:{body:'torsoB',sw:.32,way:{N:1,F:-1},back:[FB],front:[NB]}}});this.mu=MU;}
 armDraw(a,cur,p,bd,e,sw){if(a.k==='F'&&!this.far)return;super.armDraw(a,cur,p,bd,e,sw);}
 draw(c,p,T,s){const k=p.k||0,i=Math.floor(k),f=k-i,a=p.lift??1,y=hipY(k/2,a),w=sin(2*Math.PI*f);return super.draw(c,{...p,pose:i%2?'b':'a',to:i%2?'a':'b',u:mix(f,.5-.5*cos(Math.PI*f),-.6),y0:p.y||0,y:(p.y||0)+y,chest:(p.chest||0)+1.4*w,head:(p.head||0)-1.2*w},T,s);}
}
// the whole body goes up and down with the hip
const jayRun=()=>new JayRun();jayRun.stepM=STEP/MU;
// where he is t seconds into the run: {x, k}. x0: where he is at t0; k0: which foot first
const jayRunAt=(t,{t0=0,x0=0,m=300,dir=1,rate=2.9,k0=0})=>{const k=Math.max(0,t-t0)*rate;return{x:x0+dir*m*jayRun.stepM*k,k:k+k0};};
module.exports={jayRun,jayRunAt,JayRun};
