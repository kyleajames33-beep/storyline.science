// for people traced with rgt.py: the eyes' settings come from what was measured in the drawing (art file: info), and folds over the eyes, nose lines and tears are drawn here
const T=require('./twin'),{Twin,sp,art,mix,cl,sm,rot}=T;
const box=E=>{const x=E.map(p=>p[0]),y=E.map(p=>p[1]);return[Math.min(...x),Math.min(...y),Math.max(...x),Math.max(...y)];};
// eyes for a head: k names in D.eyes. o: {lw,rim,iris,N:{...},F:{...}} what should differ. rest: where the pupil sits when she looks nowhere (0 middle .. 1 as drawn)
function eyes(file,k,o={}){const D=art(file),r={};for(const w of['N','F']){const n=k[w];if(!n||!D.eyes[n])continue;const E=D.eyes[n],[x0,y0,x1,y1]=box(E),i=(D.info||{})[n]||[(x0+x1)/2,(y0+y1)/2,(x1-x0)*.2,(y1-y0)*.26],q=o.rest??.35,cx=(x0+x1)/2,cy=(y0+y1)/2,pr=o.pr||[i[2],i[3]],pc=[mix(cx,i[0],q),mix(cy,i[1],q)];r[w]={k:n,pc,pr,pk:[Math.max(3,(x1-x0)/2-pr[0]*.9),Math.max(3,(y1-y0)/2-pr[1]*.9)],lw:o.lw||6.2,rim:o.rim||3,flick:o.flick||(w==='N'?[-4,-1,0,0]:[0,0,3,-1]),...(o[w]||{})};if(o.iris)r[w].iris=o.iris;}return r;}
// the look that the drawing has, as a gaze
const drawn=(file,k,cfg)=>{const D=art(file),i=D.info[k];return[(i[0]-cfg.pc[0])/cfg.pk[0],(i[1]-cfg.pc[1])/cfg.pk[1]];};
// the fold of the lid over an eye
function fold(S,W,n,o={}){const E=S.D.eyes[n];if(!E)return;const [x0,y0,x1,y1]=box(E),m=mix(x0,x1,o.at??.45),h=o.up??12,w=(x1-x0)*(o.w??.36),t=(o.tilt||0);S.line(sp([[m-w,y0-h+6-t],[m-w*.55,y0-h+1.6-t*.6],[m,y0-h],[m+w*.55,y0-h+1.6+t*.6],[m+w,y0-h+6+t]]),W,o.lw||3,o.c||'#d98f6c');}
// the crease beside the nose: brown and thin, as in the drawings
const crease=(S,W,P,o={})=>S.line(sp(P),W,o.lw||3.4,o.c||'#8a5238');
// freckles and other small dots
const dots=(S,W,P,r=2.6,c='#ee9d78')=>{for(const [x,y,k]of P){const o=[];for(let i=0;i<12;i++){const a=i/6*Math.PI;o.push([x+r*(k||1)*Math.cos(a),y+r*(k||1)*Math.sin(a)]);}S.poly(o,W,c);}};
class Person extends Twin{constructor(g){super(g);if(g.also)Object.assign(this,g.also);}
 // an arm whose shoulder is hidden can't go far: a.lim={u:[from,to],f:[from,to],x:[..],y:[..]}, small moves stay inside it
 now(k,p,bd,e){const a=this.joints(p.pose,k),l=a&&(a.lim||(a.piece&&a.piece.lim)),m=(p.arm||{})[k];if(l&&m){const q={...m};for(const i in l)if(q[i]!==undefined)q[i]=cl(q[i],l[i][0],l[i][1]);p={...p,arm:{...p.arm,[k]:q}};}return super.now(k,p,bd,e);}
 // a thing that hangs from the hand (a bag): a.hang={part,at:[where the fist holds it, as drawn]}. it goes with the fist and keeps hanging down; p.swing turns it a little
 armDraw(a,cur,p,bd,e,sw){const S=this;if(a.hang){const J=S.now(a.k,p,bd,e),q=T.limb(a,J,bd,a)(...a.hang.at),sg=p.swing||0,W=(x,y)=>rot([x,y],a.hang.at,sg,q);if(!a.hang.over){S.part(a.hang.part,W);S.hung=W;}super.armDraw(a,cur,p,bd,e,sw);if(a.hang.over){S.part(a.hang.part,W);S.hung=W;}return;}super.armDraw(a,cur,p,bd,e,sw);}
 // an eye from its traced white. shut it is a soft curve, not the round bottom of the open eye; a thin line goes all the way round below the lid. e as in Fig.eye. e.shut: the line of the shut eye, where the usual curve doesn't fit (an eye at the edge of the face). e.happy: the arc of an eye squeezed shut with laughing, used while face.laugh is over .5
 eye(E,W,lid,gaze,e){if(e.shut&&lid>.88){this.line(sp(e.shut),W,e.lw||6.2);return;}if(e.happy&&((this.p||{}).face||{}).laugh>.5){this.line(sp(e.happy),W,(e.lw||6.2)*1.05);return;}const [x0,y0,x1,y1]=box(E),H=y1-y0,n=20,ab=x=>{let a=1e9,b=-1e9;for(let i=0;i<E.length;i++){const p=E[i],q=E[(i+1)%E.length];if((p[0]-x)*(q[0]-x)<=0&&p[0]!==q[0]){const y=mix(p[1],q[1],(x-p[0])/(q[0]-p[0]));a=Math.min(a,y);b=Math.max(b,y);}}return[a,b];},g=sm(lid,.3,1),L=[],B=[];
  for(let i=0;i<=n;i++){const u=i/n,x=mix(x0+.4,x1-.4,u),[a,b]=ab(x),k=4*u*(1-u),c=y1-H*.13-(1-k)*H*(e.shutBow??.2),bb=mix(b,c,g);L.push([x,mix(a,bb,lid)]);B.push([x,bb]);}
  if(lid<.95){const w=L.concat(B.slice().reverse());this.poly(w,W,e.white||'#fffdf8');this.within(w,W,()=>{const px=e.pc[0]+gaze[0]*e.pk[0],py=e.pc[1]+gaze[1]*e.pk[1]+lid*H*.08,el=(rx,ry,dx=0,dy=0)=>{const o=[];for(let i=0;i<26;i++){const a=i/26*2*Math.PI;o.push([px+dx+rx*Math.cos(a),py+dy+ry*Math.sin(a)]);}return o;};if(e.iris)this.poly(el(e.pr[0]*1.45,e.pr[1]*1.3),W,e.iris);this.poly(el(...e.pr),W,'#17110f');this.poly(el(e.pr[0]*.3,e.pr[1]*.28,-e.pr[0]*.3,-e.pr[1]*.42),W,'#ffffff');});this.line([L[1],L[0],...B,L[n],L[n-1]],W,e.rim||3);}
  const f=e.flick||[0,0,0,0];this.line(lid<.9?[[x0+f[0],L[1][1]+f[1]],...L.slice(1,-1),[x1+f[2],L[n-1][1]+f[3]]]:[[x0+f[0]*.6,L[0][1]-1],...L.slice(1,-1),[x1+f[2]*.6,L[n][1]-1]],W,e.lw||6.2);}
}
module.exports={...T,eyes,drawn,fold,crease,dots,Person,box};
