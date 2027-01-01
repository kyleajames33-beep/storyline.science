// Jayden standing, facing LEFT, a tiny folded paper between his fingers, and unfolding it (Episode 4). parts: build_jayfold.py
// one pose: fold. p.paper = {w,h,crease:[[x,y]...]} the sheet between his two hands, in units of the drawing (44 x 44 = the stamp); the hands go apart by themselves as it gets wider. p.paper:false = no paper
// soles y 1615 (near), 1585 (far), middle x 440. U = 1040 units per metre
const {Plus,sp,rot,sm,cl,mix}=require('../twinplus');const LID='#c77c4e',LN='#8a4a2c';
const F={k:'F',part:'armF',S:[398,520],E:[325,752],W:[285,650]},N={k:'N',part:'armN',S:[600,520],E:[578,775],W:[440,655]};
const front={part:'head',neck:[530,430],neckTo:100,neckPart:'neck',under:[[[462,456],[520,410],[552,395],[556,436],[490,500],[466,486]],'#ac603e'],lidCol:LID,
 eyes:{N:{k:'N',pc:[437,345],pr:[12.5,12],pk:[12,8],lw:6,rim:3.4,hi:0,flick:[0,2,0,2]},F:{k:'F',pc:[368,351],pr:[10,11],pk:[6,6],lw:5.4,rim:3.2,hi:0,flick:[0,2,0,2]}},
 brows:[['browN',[430,280],1],['browF',[344,290],-1]],mouth:{L:[408,426],R:[443,425],h:28,lw:5,bow:12,sag:9,lip:LN},lines:[]};
class JayFold extends Plus{constructor(){super({art:'jayfold',mid:440,sole:1615,hip:[480,900],top:500,breath:6,lowTo:120,body:'torso',
 legs(S){S.part('legF',S.still);S.part('legN',S.still);S.part('shorts',S.low);},heads:{front},poses:{fold:{back:[F],mid:[{sheet:true}],front:[N],headLate:false}}});}
 spread(p){const w=(p.paper||{}).w||44;return Math.max(0,w-44);}
 now(k,p,bd,e){const d=this.spread(p),a=(p.arm||{})[k]||{},q={...p,arm:{...p.arm,[k]:{...a,x:(a.x||0)+(k==='F'?-d*.55:d*.45),y:(a.y||0)+(p.lift||0),ik:true}}};const r=super.now(k,q,bd,e);r.h+=k==='F'?d*.02:-d*.05;return r;}
 // fingers and thumbs: where the sheet's upper corners are
 armDraw(a,cur,p,bd,e,sw){if(!a.sheet){super.armDraw(a,cur,p,bd,e,sw);return;}if(!p.paper)return;const S=this,Jn=S.now('N',p,bd,e),Jf=S.now('F',p,bd,e),mv=(J,A,q)=>{const r=rot([q[0]-A.W[0],q[1]-A.W[1]],[0,0],J.h||0);return[J.W[0]+r[0],J.W[1]+r[1]];},k=sm(p.paper.w,44,90),L=mv(Jf,F,[329-13*k,545]),R=mv(Jn,N,[376+8*k,545]);S.sheet(L,R,p.paper);
  // the far finger lies on the paper
  S.within([[282,520],[342,520],[342,564],[282,564]],S.held.F,()=>super.armDraw(F,cur,p,bd,e,sw));}
 sheet(L,R,o){const S=this,W=(x,y)=>[x,y],{h=44,flap}=o,ux=(R[0]-L[0]),uy=(R[1]-L[1]),l=Math.hypot(ux,uy)||1,nx=-uy/l,ny=ux/l,at=(a,b)=>{const wv=5*Math.sin(a*6.3+1)*Math.min(1,h/150)*b;// the part that is turning comes towards us: a little bigger, out of line
   let a1=a,b1=b;if(flap){const q=Math.sin(Math.PI*flap.f);if(flap.side==='L'){const z=cl((flap.at-a)/flap.at);b1=(b-.5)*(1+.30*q*z)+.5;}else{const z=cl((b-flap.at)/(1-flap.at));a1=(a-.5)*(1+.22*q*z)+.5;}}
   return[L[0]+ux*a1+nx*h*b1+wv*.4,L[1]+uy*a1+ny*h*b1+wv];},edge=[];
  for(let i=0;i<=8;i++)edge.push(at(i/8,0));for(let i=1;i<=6;i++)edge.push(at(1,i/6));for(let i=7;i>=0;i--)edge.push(at(i/8,1));for(let i=5;i>=1;i--)edge.push(at(0,i/6));
  S.poly(edge,W,'#f3ebdc');for(const [a0,b0,a1,b1]of o.shade||[])S.poly([at(a0,b0),at(a1,b0),at(a1,b1),at(a0,b1)],W,'#dccdb8');
  for(const a of o.cx||[])S.line([at(a,0),at(a,.5),at(a,1)],W,2.4,'#b9a88f');for(const b of o.cy||[])S.line([at(0,b),at(.5,b),at(1,b)],W,2.4,'#b9a88f');
  if(o.thick)for(let i=1;i<=o.thick;i++)S.line([at(0,1-i*.1),at(1,1-i*.1)],W,2.6,'#1a1512');
  S.line(edge.concat([edge[0]]),W,6.4,'#1a1512');}
}
// the unfolding as a function of k = 0..4 (0 the stamp, 1 twice as wide, 2 twice as long, 3 twice as wide again, 4 the whole sheet hanging down)
// sideways a flap swings over to the left like a door, downwards the bottom half falls, goes a little too far and springs back
const unfold=k=>{const e=i=>cl(k-i),E=u=>u*u*(3-2*u),fall=u=>u<=0?0:u>=1?1:u<.62?Math.pow(u/.62,2):1+.13*Math.sin((u-.62)/.38*Math.PI*2)*(1-(u-.62)/.38),w1=44+44*E(e(0)),h1=44+44*fall(e(1)),w=w1+88*E(e(2)),h=h1+150*fall(e(3)),i=k<=0||k>=4?-1:Math.floor(k),f=k-i,mv=i>=0&&f>.02&&f<.98;
 const flap=!mv?null:i===0?{side:'L',at:1-44/w,f:E(f)}:i===2?{side:'L',at:1-88/w,f:E(f)}:i===1?{side:'B',at:44/h,f:Math.min(1,f/.62)}:{side:'B',at:88/h,f:Math.min(1,f/.62)},sh=flap&&f<.9?[flap.side==='L'?[0,0,flap.at,1]:[0,flap.at,1,1]]:null;
 return{w,h,flap,thick:k<.5?3:k<1.5?2:0,cx:k>2.95?[.25,.5,.75]:k>.95?[.5]:[],cy:k>3.95?[.19,.38,.69]:k>1.95?[.5]:[],shade:sh||(k>=4?[[.5,0,.75,.38],[0,.38,.25,.69],[.75,.69,1,1]]:k>=3?[[.5,0,1,.5]]:k>=2?[[0,.5,1,1]]:[])};};
const jayFold=()=>new JayFold();
module.exports={jayFold,JayFold,unfold};
