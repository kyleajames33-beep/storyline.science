// Jayden three-quarters from behind, facing left and away (Episode 4, the hut from its second side). parts: build_jaybackv.py. Same p as jayrest. Stands only; the knees give a little with p.y
// native facing left. units per metre 979. soles y 1614, top of the hair y 58, middle x 432
// p.arm.N = the arm on the right of the picture (his right, comes from behind his back), p.arm.F = the arm on the left (his left, nearest to us). p.form (default true): the form hangs from his left hand between thumb and fingers; p.sheet:{t,lag} the time it sways by and how far it swings behind (degrees)
// turning: + is clockwise on the page as everywhere, so p.chest/p.head minus = forward/down, plus = back/up. p.face.smile over .3: a small smile; p.face.worry pulls the corner down
const {Plus,sp,rot,sm,cl,mix,limb,ang,len,cos,sin,R}=require('../twinplus');const LN='#8a4a2c',INK='#1a1512',SKIN='#d08352',LID='#c77c4e';
const ARM={N:{k:'N',part:'armR',S:[630,530],E:[668,772],W:[684,925]},F:{k:'F',part:'armL',S:[362,535],E:[304,772],W:[260,925]}};
const LEG={L:{S:[398,960],E:[386,1215],W:[374,1440]},R:{S:[555,960],E:[568,1205],W:[590,1440]}};
// the one eye we see: the upper lid's line, the edge along the nose, and where both meet when it shuts
const TOP=sp([[310.6,304],[309.6,295],[312,289.5],[319,286.6],[326,289.6],[332,297],[336,306],[336.6,314],[333.4,322],[329,329.6]],4),NOSE=sp([[310.6,304],[314,311],[319.5,320],[324.6,326],[329,329.6]],9),SHUT=sp([[309,310],[315,317],[323,320.6],[331,320],[338,315]],9);
const LASH=sp([[307.6,297.5],[308.6,290],[313,285.6],[320,284.6],[328,288.6],[334.6,297.6],[338,308],[337,318],[329.6,331.6]],4),LW=[3.4,5.2,6,6.4,6.8,6.2,4.6,3.4,2.2];
const along=(Q,u)=>{const x=cl(u)*(Q.length-1),i=Math.min(Q.length-2,Math.floor(x));return[mix(Q[i][0],Q[i+1][0],x-i),mix(Q[i][1],Q[i+1][1],x-i)];},LWa=u=>{const x=cl(u)*(LW.length-1),i=Math.min(LW.length-2,Math.floor(x));return mix(LW[i],LW[i+1],x-i);};
const meld=(A,B,k,n=32)=>Array.from({length:n+1},(_,i)=>{const a=along(A,i/n),b=along(B,i/n);return[mix(a[0],b[0],k),mix(a[1],b[1],k)];});
// a line that gets thicker and thinner, in the drawing's own units
function taper(S,Q,W,w){const a=[],b=[],n=Q.length-1;for(let i=0;i<=n;i++){const p=Q[Math.max(0,i-1)],q=Q[Math.min(n,i+1)],l=Math.hypot(q[0]-p[0],q[1]-p[1])||1,h=w(i/n)/2,nx=-(q[1]-p[1])/l*h,ny=(q[0]-p[0])/l*h;a.push([Q[i][0]+nx,Q[i][1]+ny]);b.push([Q[i][0]-nx,Q[i][1]-ny]);}S.poly(a.concat(b.reverse()),W,INK);for(const i of[0,n])S.line([Q[i],Q[i]],W,w(i/n));}
function eye(S,W,f){const lid=cl(f.lid||0),g=f.gaze||[0,0],T=meld(TOP,SHUT,lid),B=meld(NOSE,SHUT,lid*lid),L=meld(LASH,SHUT,lid);
 if(lid<.94){const q=T.concat(B.slice().reverse()),px=316.6+cl(g[0],-1,1)*2.6,py=321.5+cl(g[1],-1,1)*3.4,e=[];for(let i=0;i<30;i++){const a=i/15*Math.PI;e.push([px+12.4*cos(a),py+15.6*sin(a)]);}S.poly(q,W,'#fffdf8');S.within(q,W,()=>S.poly(e,W,'#17110f'));}
 if(lid>.1&&lid<.94)S.line(B.slice(18),W,2.4);taper(S,L,W,u=>mix(LWa(u),5.4-2.2*Math.pow(2*u-1,2),lid));}
// the mouth seen from the side. the jaw hangs on a joint under the ear
const HINGE=[408,397],JAW=12.5,jawTurn=f=>-JAW*Math.pow(cl(f.open||0),.9),smiles=f=>sm(f.smile||0,.12,.55);
function mouth(S,W,f){const op=cl(f.open||0),k=smiles(f),wo=cl((f.worry||0)+Math.max(0,-(f.smile||0))*.8),wd=cl(f.wide||0,-1,1),w=4.6;
 if(op<.07){const A=[[333.5,391.2],[339,390.5+.2*wo],[344,391.2+1*wo],[348,392.8+2.2*wo],[351.5,394.8+3.8*wo]],Z=[[333.5,391.2],[340,387.6],[345.6,381.6],[349,375.4],[350.6,369.6]],Q=A.map((q,i)=>[mix(q[0],Z[i][0],k),mix(q[1],Z[i][1],k)]),C=Q[4];S.line(sp(Q),W,w);if(k>.5)S.line([[C[0]-2.4,C[1]-1.6],[C[0]+2.6,C[1]+.8]],W,w*.8);return;}
 const a=jawTurn(f),J=(x,y)=>rot([x,y],HINGE,a),C=[352+2.5*wd*op,mix(393.5+2*wo,386,k)],U=[331.6,391.4],L=J(332.6,396.6),n=14,top=[],bot=[];
 for(let i=0;i<=n;i++){const u=i/n,q=4*u*(1-u);top.push([mix(U[0],C[0],u),mix(U[1],C[1],u)-1.2*q]);const y=mix(L[1],C[1],Math.pow(u,2.2)),x=mix(L[0],C[0],1-Math.pow(1-u,1.25));bot.push([x,y+1.5*q*op]);}
 // skin of the lower lip up to the corner
 S.poly([bot[2],...bot.slice(3),[C[0]+6,C[1]-3],J(360,399),J(346,402),J(338,399)],W,SKIN);
 const fr=[mix(U[0],L[0],.5)+4.5*op,mix(U[1],L[1],.5)],M=top.concat(bot.slice().reverse(),[fr]);S.poly(M,W,'#4a1a1a');
 S.within(M,W,()=>{const h=L[1]-U[1];if(h>5)S.poly(top.map(([x,y])=>[x,y-2]).concat(top.map(([x,y],i)=>[x,y+Math.min(5.2,h*.42)*(1-Math.pow(i/n,3)*.7)]).reverse()),W,'#f8f2e6');if(h>10){const t=[];for(let i=0;i<20;i++){const z=i/10*Math.PI;t.push([342+8*cos(z),L[1]+1.5+h*.3*sin(z)]);}S.poly(t,W,'#c9665a');}});
 S.line(sp([top[0],top[5],top[10],top[n]]),W,w);S.line(sp([bot[0],bot[3],bot[7],bot[11],bot[n]]),W,w);S.line([U,fr,L],W,2.6);}
const FORM=[252,1009,.83];
class JayBackV extends Plus{constructor(){super({art:'jaybackv',mid:432,sole:1614,hip:[478,940],top:500,breath:7,lowTo:170,body:'torso',
 // his right arm is on the far side of him: behind the shorts too
 behind(S,p,bd){S.far=true;S.armDraw(ARM.N,'rest',p,bd,0,.5);S.far=false;},
 legs(S,p,lo){const q=p.foot||{},X=p.x||0,Y=p.y||0,fn={},th={};for(const k of['R','L']){const A=LEG[k],f=q[k==='L'?'F':'N'];if(!f&&!X&&!Y){fn[k]=S.still;th[k]=0;continue;}
   // the knee goes forward, which is mostly away from us: it is seen moving aside only half as far
   const [dx,dy,h]=f||[0,0,0],H=[A.S[0]+X,A.S[1]+Y],T=[A.W[0]+dx,A.W[1]+dy],l1=len(A.S,A.E),l2=len(A.E,A.W),D=len(H,T),z=D>(l1+l2)*.9995?D/(l1+l2)*1.0005:1,L1=l1*z,L2=l2*z,c=cl((L1*L1+D*D-L2*L2)/(2*L1*D),-1,1),d=L1*c,o=L1*Math.sqrt(1-c*c)*.45,ux=(T[0]-H[0])/D,uy=(T[1]-H[1])/D,e0=(A.E[0]-A.S[0])*(A.W[1]-A.S[1])-(A.E[1]-A.S[1])*(A.W[0]-A.S[0]),n0=e0/len(A.S,A.W),E=[H[0]+ux*d-uy*o+uy*n0,H[1]+uy*d+ux*o-ux*n0];
   const B={S:H,E,W:T,h:(h||0)-(ang(E,T)-ang(A.E,A.W))};fn[k]=limb(A,B,S.still,{ew:60,sew:[-90,-40]});th[k]=ang(H,E)-ang(A.S,A.E);}
  S.part('legR',fn.R);S.part('legL',fn.L);
  S.part('shorts',(x,y)=>{const b=lo(x,y),w=sm(y,950,1110);if(!w||(!th.L&&!th.R))return b;const u=sm(x,440,530),rL=rot([x,y],LEG.L.S,th.L),rR=rot([x,y],LEG.R.S,th.R),r=[mix(rL[0],rR[0],u)+X,mix(rL[1],rR[1],u)+Y];return[mix(b[0],r[0],w),mix(b[1],r[1],w)];});},
 heads:{back:{part:'head',neck:[452,398],neckTo:70,neckPart:'neck',eyes:{},brows:[['brow',[307,256],1]],mouth:null,
  lines:[[[[306,283],[310,279.4],[315.5,278],[321,280]],2.6,LN],[[[323.6,349.5],[326.6,354],[327.6,360],[325.6,366]],2.6,LN]],
  before:(S,W,f)=>eye(S,W,f),after:(S,W,f)=>mouth(S,W,f)}},
 poses:{rest:{back:[ARM.N],front:[ARM.F]}}});this.mu=979;}
 // the jaw lies under the head and turns by itself
 part(n,W){if(n==='head'){const f=(this.p||{}).face||{},a=(f.open||0)<.07?0:jawTurn(f);super.part('jaw',a?(x,y)=>{const q=rot([x,y],HINGE,a);return W(q[0],q[1]);}:W);}return super.part(n,W);}
 armDraw(a,cur,p,bd,e,sw){if(a.k!=='F')return this.far?super.armDraw(a,cur,p,bd,e,sw):null;const S=this,fn=limb(a,S.now('F',p,bd,e),bd,a);S.part('thumbL',fn);if(p.form!==false)S.sheet(fn,p);super.armDraw(a,cur,p,bd,e,sw);}
 // the form (as in sP1.js): its upper edge between thumb and fingers; it hangs, so it turns less than the hand does
 sheet(fn,p){const S=this,q=p.sheet||{},tm=q.t,o=S.T([0,0]),m=S.T([1,0])[0]<o[0],s=m?-1:1,[cx,cy,k]=FORM,I=(x,y)=>[x,y],G=fn(cx,cy),H=fn(cx,cy+40),tilt=Math.atan2(-(H[0]-G[0]),H[1]-G[1])/R,sway=tm===undefined?3*(2*(p.breath??.5)-1):3*sin(tm*1.7),a=(3+sway*s+tilt*.25+(q.lag||0))*R,rip=tm===undefined?(p.breath||0)*3:tm*2.1;
  const Q=(u,v)=>{const x=(m?u-96:u-144)*k*s,y=(v-20+4*sin(u*.02+rip))*k;return[G[0]+x*cos(a)-y*sin(a),G[1]+x*sin(a)+y*cos(a)];},w=.83;
  const P=[Q(0,8),Q(118,-4),Q(240,6),Q(250,160),Q(240,318),Q(120,326),Q(6,316),Q(-6,160)];S.poly(P,I,'#f3ebdc');S.poly([Q(82,0),Q(160,0),Q(164,108),Q(84,110)],I,'#e6dac6');S.poly([Q(164,110),Q(246,106),Q(243,214),Q(168,216)],I,'#e9decb');for(const L of[[Q(82,2),Q(84,322)],[Q(162,2),Q(166,322)],[Q(-2,110),Q(248,106)],[Q(-4,216),Q(246,214)]])S.line(L,I,5*w,'#c9b99f');
  S.line([Q(22,34),Q(150,30)],I,11*w,'#6f6a66');for(const [v,x0,x1]of[[66,22,214],[84,22,190],[136,22,222],[154,22,176],[172,22,204]])S.line([Q(x0,v),Q(x1,v-3)],I,4.5*w,'#a49a8c');S.line([Q(28,268),Q(216,262)],I,5*w,'#57524e');S.line([Q(52,258),Q(66,240),Q(74,260),Q(90,244),Q(104,258),Q(122,246),Q(150,254)],I,5*w,'#2f4a86');S.line(P.concat([P[0]]),I,8*w,INK);}}
const jayBackV=()=>new JayBackV();
module.exports={jayBackV,JayBackV};
