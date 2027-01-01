// The mother in the lane (Episode 4), long red skirt, apron, cap, basket; facing right. parts: build_mother.py (mother.png, mother-shift.png). her scars are soft and old, as the market man's
// poses: far (basket on her far arm, in front of her) | near (basket on her near arm, behind). she moves it from one arm to the other: p.shift 0..1 instead of to/u (0 = far, 1 = near; 1.6 to 2 s). look: front
// soles y 1510 (near), 1498 (far), middle x 455. mu 944 (1.58 m). feet step under the hem: p.foot:{N:[dx,dy,turn],F:[...]}, p.sway -1..1 the hem swings; walk(w) gives a walk, w in steps (0,1,2...), one step = 120 units. p.hang: the basket swings (degrees)
const {Plus,sp,rot,sm,cl,mix,limb,ang,len,cos,sin,R}=require('../twinplus');const LID='#f0c096',BKC='#d39c5b',BKD='#8f6337';
const N1={part:'armN',S:[305,440],E:[284,650],W:[268,862]},N2={part:'armN2',S:[310,440],E:[205,580],W:[252,742]},F1={S:[600,440],E:[690,590],W:[642,735]},F2={part:'armF2',S:[596,440],E:[640,620],W:[668,822]};
const front={part:'head',neck:[462,318],neckTo:70,neckPart:'neck',under:[[[432,270],[508,320],[508,400],[470,380],[430,345]],'#e5ab82'],lidCol:LID,
 eyes:{N:{k:'N',pc:[496,212],pr:[6.6,12],pk:[11,6],lw:6,rim:2.6,hi:0,flick:[0,1,0,1]},F:{k:'F',pc:[565,211],pr:[6,11.6],pk:[5,5],lw:5.6,rim:2.4,hi:0,flick:[1,1,0,1]}},mouth:{L:[503,278],R:[550,282],h:30,lw:4.8,bow:10,sag:8},brows:[['browN',[496,175],-1],['browF',[568,168],1]]};
const ez=x=>x*x*(3-2*x),hump=x=>Math.sin(Math.PI*cl(x));
// two bones to a target: the elbow on the side it is drawn
const ik=(S,T,l1,l2,sg)=>{const D=len(S,T),z=D>(l1+l2)*.998?D/(l1+l2)*1.002:1,a=l1*z,b=l2*z,th=ang(S,T)*R+sg*Math.acos(cl((a*a+D*D-b*b)/(2*a*D),-1,1));return{S,E:[S[0]+cos(th)*a,S[1]+sin(th)*a],W:T};};
class Mother extends Plus{constructor(){super({art:'mother',mid:455,sole:1510,hip:[470,690],top:440,breath:5,lowTo:60,body:'torso',
 legs(S,p){const q=p.foot||{},f=(k,o)=>(x,y)=>{const [dx,dy,h]=q[k]||[0,0,0],r=rot([x,y],o,h||0);return S.still(r[0]+dx,r[1]+dy);};S.part('shoeF',f('F',[520,1470]));S.part('shoeN',f('N',[330,1480]));
  const w=p.sway||0;S.skirt=(x,y)=>{const k=sm(y,760,1380),b=S.low(x,y);return[b[0]+w*30*k+w*8*k*Math.sin((x-200)/150),b[1]-Math.abs(w)*5*k];};S.part('skirt',S.skirt);},
 heads:{front},poses:{far:{pose:1,headLate:true},near:{headLate:true}}});this.mu=944;}
 // where basket and hands are at p.shift = v
 plan(v){const a=ez(cl(v/.34)),b=ez(cl((v-.30)/.44)),c=ez(cl((v-.72)/.28)),dx=-150*a-290*b-66*c,dy=-16*a-10*b+82*c+8*hump(v),flip=v>=.5;return{a,b,c,dx,dy,flip,lean:mix(1,-1,ez(cl((v-.28)/.5)))};}
 basket(S,bd,q,hang){const c=[705,800],W=(x,y)=>{const r=rot([x,y],[705,690],hang||0);const b=bd(705,690);return[r[0]+q.dx+b[0]-705,r[1]+q.dy+b[1]-690];},z=mix(1,.88,ez(cl(q.b)));S.BW=W;
  const M=q.flip?(x,y)=>W(c[0]+(c[0]-x)*z,690+(y-690)*z):(x,y)=>W(c[0]+(x-c[0])*z,690+(y-690)*z),H=(x,y)=>W(c[0]+(x-c[0])*z,690+(y-690)*z),l=q.lean;
  // handle: an arch from the back rim over the arm to the front; it leans to the side away from the arm
  const P=sp([[c[0]+104*l+12*(1-Math.abs(l)),742],[c[0]+100*l+30*(1-Math.abs(l))*1,690],[c[0]+78*l,628],[c[0]+44*l,586],[c[0]+6*l,566],[c[0]-30*l,580],[c[0]-52*l,636],[c[0]-60*l,742]].map((p,i)=>Math.abs(l)<.999?[p[0]+(1-Math.abs(l))*[112,106,78,40,0,-40,-78,-104][i]*.9,p[1]]:p));
  S.part('basket',M);S.line(P,H,37*z);S.line(P,H,22*z,BKC);S.within([[c[0]-190,735],[c[0]+190,735],[c[0]+190,800],[c[0]-190,800]],H,()=>0);}
 draw(c,p,T,s){const v=p.shift??(p.pose==='near'?1:0);return super.draw(c,{...p,pose:v>=.5?'near':'far',to:undefined,shift:v},T,s);}
 armDraw(){}
 limbs(S,p,bd){const v=p.shift,q=this.plan(v),m=p.arm||{},o={};const mv=(J,a={})=>{let E=rot(J.E,J.S,a.u||0),W=rot(rot(J.W,J.S,a.u||0),E,a.f||0);const b=bd(...J.S),d=[b[0]-J.S[0],b[1]-J.S[1]],k=X=>[X[0]+d[0]+0,X[1]+d[1]];return{S:k(J.S),E:k(E),W:[W[0]+d[0]+(a.x||0),W[1]+d[1]+(a.y||0)]};};
  // near hand: hangs, reaches over to the rim, goes with the basket, and under the handle
  if(v<=0)o.N={A:N1,J:mv(N1,m.N)};else if(v>=1)o.N={A:N2,J:mv(N2,m.N)};else{const rim=[548+q.dx,752+q.dy],w=ez(cl((v-.5)/.5)),l1=mix(len(N1.S,N1.E),len(N2.S,N2.E),w),l2=mix(len(N1.E,N1.W),len(N2.E,N2.W),w),g=ez(cl(v/.3)),k=ez(cl((v-.62)/.38)),t=[mix(mix(N1.W[0],rim[0],g),N2.W[0],k),mix(mix(N1.W[1],rim[1],g)-40*hump(g)*(v<.3?1:0),N2.W[1],k)],S0=[305,440];o.N={A:v<.56?N1:N2,J:mv(ik(S0,t,l1,l2,1))};}
  // far hand: goes with the basket, lets go, hangs down
  const on=[F1.W[0]+q.dx,F1.W[1]+q.dy];if(v<=0)o.F={A:F1,J:mv(F1,m.F),two:true};else if(v>=1)o.F={A:F2,J:mv(F2,m.F)};else{const k=ez(cl((v-.34)/.42)),l1=mix(len(F1.S,F1.E),len(F2.S,F2.E),k),l2=mix(len(F1.E,F1.W),len(F2.E,F2.W),k),t=[mix(on[0],F2.W[0],k)+50*hump(k),mix(on[1],F2.W[1],k)];o.F={A:v<.52?F1:F2,J:mv(ik(F1.S,t,l1,l2,-1)),two:v<.52};}
  return{q,o};}
}
// legs are drawn first, then the far sleeve, body, basket, hands
const B0=Plus.prototype.draw;
Mother.prototype.draw=function(c,p,T,s){const S=this,v=p.shift??(p.pose==='near'?1:0),pp={...p,pose:v>=.5?'near':'far',to:undefined,shift:v},g=S.g;
 const fns=(bd)=>{const L=S.limbs(S,pp,bd),F=limb(L.o.F.A,L.o.F.J,bd,{sew:[-50,60],ew:40}),N=limb(L.o.N.A,L.o.N.J,bd,{sew:[-60,70],ew:45});return{L,F,N};};
 g.overBody=(S,p,bd)=>{const {L,F,N}=S.fx;S.basket(S,bd,L.q,(p.hang||0));if(L.o.F.two)S.part('foreF',F);S.part(L.o.N.A.part,N);};
 const low0=S.g.legs;g.low=['-arm'];const part=S.part;S.part=function(n,W){if(n==='-arm'){const bd=S.body;S.fx=fns(bd);return part.call(S,S.fx.L.o.F.two?'slvF':'armF2',S.fx.F);}return part.call(S,n,W);};
 try{return B0.call(S,c,pp,T,s);}finally{delete S.part;}};
// a walk under a long skirt: w in steps, the far foot first
function walk(w,d=120){const i=Math.floor(w),u=w-i,sw=i%2?'N':'F',st=i%2?'F':'N',e=ez(cl((u-.08)/.84)),foot={};foot[sw]=[d*(2*e-1)*.5,-16*hump(u),10*hump(u/.6)-8*hump((u-.6)/.4)];foot[st]=[d*(.5-u),0,u>.7?(u-.7)*26:0];return{foot,y:-5*hump(u),sway:.5*Math.sin(Math.PI*w),hang:2.2*Math.sin(Math.PI*w+.6),head:.8*Math.sin(2*Math.PI*w)};}
const mother=()=>new Mother();
module.exports={mother,Mother,walk};
