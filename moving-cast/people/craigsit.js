// Craig sitting on a step (Episode 3), his near paw open on the step beside him, or up at his mouth. Traced by build_craigsit.py. coordinates = the drawing's. feet y 1160, middle x 760, the paw's palm at (180,1050)
// p: breath, chest, head, hx, hy, paw: 0 open on the step .. 1 at his mouth, chew: -1..1, cheek 0..1, face:{lid,gaze,brow,open,wide}
const C=require('../core'),{sp,limb,between}=require('../twin');const {cl,mix,sm,rot,mouth,sin,cos,R}=C;
// his near arm on its way from the step to his mouth: five drawings, one after the other. at: how far along each one was drawn (0..1). S shoulder, E elbow, W wrist, as drawn
const ARM=[{at:0,hand:185,part:['armP'],S:[392,650],E:[292,870],W:[262,1030],palm:[182,1044],swap:.5},{at:.36,hand:200,part:['armC'],swap:.35,S:[392,650],E:[345,848],W:[222,818],palm:[170,790]},{at:.60,part:['armA'],S:[392,650],E:[300,780],W:[200,640],palm:[214,572]},{at:.84,pad:[397,803,45],part:['armBu','armBf'],split:1,swap:.3,S:[390,640],E:[400,790],W:[468,580],palm:[534,520]},{at:1,part:['armMu','armMf'],split:1,S:[392,650],E:[400,770],W:[660,560],to:{S:[392,650],E:[462,752],W:[774,558]},palm:[716,545]}];
class CraigSit extends C.Fig{constructor(){super('craigsit');}
 // which drawing, and where its joints are now. each one is only ever bent the short way to its neighbour
 armAt(u){u=cl(u);let i=0;while(i+2<ARM.length&&u>ARM[i+1].at)i++;const A=ARM[i],B=ARM[i+1],k=cl((u-A.at)/(B.at-A.at));const D=k<(i?(B.swap??.5):.5)?A:B,J=between(A.to||A,B.to||B,k);if(!i){const g=(a,b)=>Math.atan2(b[1]-a[1],b[0]-a[0])/R,z=((g(J.E,J.W)-g(D.E,D.W))%360+540)%360-180;J.h=mix(A.hand,B.hand,k)-D.hand-z;}return{D,J};}      // the wrist gives while the forearm comes up, so the open paw stays level and the pea stays on it
 armFn(u,bd,q,part){const o=bd(...q.J.S),d=[o[0]-q.J.S[0],o[1]-q.J.S[1]],m=z=>[z[0]+d[0],z[1]+d[1]];return limb(q.D,{S:m(q.J.S),E:m(q.J.E),W:m(q.J.W),h:q.J.h||0},bd,{ew:46,sew:[-70,60],w:part===undefined||!q.D.split?undefined:part});}
 palm(u,bd){const q=this.armAt(u);return this.armFn(u,bd||((x,y)=>[x,y]),q,1)(...q.D.palm);}
 draw(c,p,T,s){const S=this;S.set(c,T,s);const f=p.face||{},br=p.breath||0,ch=p.chest||0,u=cl(p.paw||0);
  const bd=S.body=(x,y)=>{const w=sm(y,1060,520),q=rot([x,y],[760,1100],ch*w),g=sm(y,1080,820)*(1-sm(y,700,300));return[q[0]+(x-760)*br*.014*g,q[1]-br*7*w];};
  const pv=[790,560],o=bd(...pv),cw=p.chew||0,hd=S.head=(x,y)=>{const j=sm(y,500,560)*(1-sm(Math.abs(x-825),120,190));const q=rot([x+cw*7*j,y+Math.abs(cw)*3*j],pv,p.head||0);return[q[0]+o[0]-pv[0]+(p.hx||0),q[1]+o[1]-pv[1]+(p.hy||0)];};
  S.part('body',bd);S.part('head',hd);const lid=cl(f.lid||0),g=f.gaze||[0,0];
  for(const [k,pc]of[['N',[700,326]],['F',[914,326]]])S.eye(S.D.eyes[k],hd,lid,g,{pc,pr:[12,12.5],pk:[26,11],iris:'#4a2114',lw:6.6,rim:5,flick:[-8,3,6,2],hi:1,white:'#ffffff'});
  const b=f.brow||0;S.part('browN',(x,y)=>{const q=rot([x,y],[680,270],(f.tilt||0)*4);return hd(q[0],q[1]-b*12);});S.part('browF',(x,y)=>{const q=rot([x,y],[930,270],-(f.tilt||0)*4);return hd(q[0],q[1]-b*12);});
  const op=f.open||0,k=cl(p.cheek||0),mv=(x,y)=>hd(x+cw*5,y);
  if(op>.05){S.line([[843,466],[841,500]],hd,5);mouth(S,hd,[768,512],[902,512],{open:op,wide:f.wide,smile:-.5},{h:46,lw:6.4,sag:10,tick:0});}
  else{const m=[[745,533],[765,521],[795,511],[838,506],[872,511],[893,520],[908,532]],n=[[752,520],[775,516],[800,512],[838,515],[868,519],[888,517],[905,510]];S.line([[843,466],[841,mix(506,514,k)]],hd,5);S.line(sp(m.map((q,i)=>[mix(q[0],n[i][0],k),mix(q[1],n[i][1],k)])),mv,6.4);
   if(k>.15){S.line(sp([[750,498],[741,510],[744,526],[752,534]].map(([x,y])=>[x,mix(515,y,k)])),mv,5.4);S.line(sp([[902,492],[911,506],[909,520],[899,530]].map(([x,y])=>[x,mix(512,y,k)])),mv,5.4);}}
  if(S.under)S.under(S,p,bd);{const q=S.armAt(u);if(q.D.pad){const [x,y,r]=q.D.pad,F=S.armFn(u,bd,q),o=S.T(F(x,y));c.beginPath();c.arc(o[0],o[1],r*s,0,7);c.fillStyle=S.tint('#ce6420');c.fill();c.strokeStyle=S.tint('#1a1210');c.lineWidth=7*s;c.stroke();}q.D.part.forEach((n,i)=>S.part(n,S.armFn(u,bd,q,i)));}if(S.onTop)S.onTop(S,p,bd);return S;}
}
module.exports={CraigSit};
