// Mary on the back step (Episode 3): one body, two drawn heads (down at the peas | up at whoever is beside her) and two drawn pairs of arms (shelling a pod | round the bowl). Traced by build_marysit.py. coordinates = the drawing's. sole y 1500, seat y 1100, middle x 500
// p: chest, breath, up (0 head down .. 1 head up), head, arms:'pod'|'bowl', n / f: {x,y,a} small moves of the near and far hand, pod:{n: peas left in it, open}, bowl (how full 0..1), face:{lid,gaze,brow,worry,open,wide,smile}
const C=require('../core');const {cl,mix,sm,rot,mouth,sin,cos}=C;
// a smooth line through a few points
const sp=(P,n=6)=>{const o=[];for(let i=0;i+1<P.length;i++){const a=P[Math.max(0,i-1)],b=P[i],c=P[i+1],d=P[Math.min(P.length-1,i+2)];for(let k=0;k<n;k++){const t=k/n,f=j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t*t*t);o.push([f(0),f(1)]);}}o.push(P[P.length-1]);return o;};
class MarySit extends C.Fig{constructor(){super('marysit');}
 draw(c,p,T,s){const S=this;S.set(c,T,s);const f=p.face||{},u=cl(p.up||0),e=u*u*(3-2*u),up=u>=.5,br=p.breath||0,ch=p.chest||0;
  const bd=S.body=(x,y)=>{const w=sm(y,880,520),q=rot([x,y],[470,880],ch*w);return[q[0],q[1]-br*7*sm(y,860,560)-br*2*w];};
  // the two heads meet halfway: the one going out has come half the way, the one coming in starts from there
  const k=up?1-e:e,dx=up?k*18:-k*18,dy=up?k*52:-k*52,ha=(p.head||0)+(up?k*17:-k*17),pv=up?[470,398]:[482,430],o=bd(...pv),hd=S.head=(x,y)=>{const q=rot([x,y],pv,ha);return[q[0]+o[0]-pv[0]+dx,q[1]+o[1]-pv[1]+dy];};
  S.part('low',(x,y)=>{const w=1-sm(y,840,1000);const b=bd(x,y);return[mix(x,b[0],w),mix(y,b[1],w)];});
  const nk=(x,y)=>{const a=bd(x,y),b=hd(x,y),w=sm(y,500,400)*.6;return[mix(a[0],b[0],w),mix(a[1],b[1],w)];};
  S.poly([[470,430],[520,410],[546,424],[560,446],[540,486],[516,520],[504,536]],bd,'#dac6ae');S.poly([[398,398],[440,380],[496,392],[516,430],[514,484],[504,536],[440,482],[404,436]],nk,'#e39c74');S.part(up?'neckU':'neck',nk);S.part(p.arms==='bowl'?'torsoU':up?'torso2':'torso',bd);if(up&&p.arms!=='bowl'){S.part('collarU',bd);S.line(sp([[540,424],[556,434],[578,443],[602,450],[624,460]]),bd,8.6);}
  S.part(up?'headU':'head',hd);S.eyes_(hd,up,f);S.mouth_(hd,up,f);
  const lap=(x,y)=>{const b=bd(x,y);return[mix(x,b[0],.25),mix(y,b[1],.25)];},A=(k,E)=>{const q=p[k]||{},z=bd(...E);return(x,y)=>{const r=rot([x,y],E,q.a||0);return[r[0]+z[0]-E[0]+(q.x||0),r[1]+z[1]-E[1]+(q.y||0)];};};
  // a sleeve goes with the body at the shoulder and with the forearm at the cuff
  const sl=(h,y0,y1)=>(x,y)=>{const a=bd(x,y),b=h(x,y),w=sm(y,y0,y1);return[mix(a[0],b[0],w),mix(a[1],b[1],w)];};
  if(p.arms==='bowl'){const n=A('n',[220,770]),q=A('f',[700,770]);S.bowl_(lap,p.bowl??1);S.part('foreFU',q);S.part('sleeveFU',sl(q,560,740));S.part('foreNU',n);S.part('sleeveNU',sl(n,560,740));}
  else{const n=A('n',[215,760]),q=A('f',[720,750]);S.bowl_(lap,p.bowl??1);if(S.falling)S.falling(lap);S.part('foreF',q);S.part('sleeveF',sl(q,540,700));if(!p.noPod)S.pod_(q,p.pod||{n:4});S.part('thumbF',q);S.part('foreN',n);S.part('sleeveN',sl(n,540,700));}
  if(S.onTop)S.onTop(S,p);return S;}
 bowl_(W,full){this.part('bowl',W);}
 // the pod in her hands and the peas still in it: they leave from the bottom end, one at a time
 pod_(W,q){this.part('pod',W);[[522,765],[532,750],[542,735],[552,720],[561,706]].slice(5-Math.round(q.n??5)).forEach(([x,y])=>this.pea(x,y,9.2,W));}
 pea(x,y,r,W){const S=this,o=[],h=[];for(let i=0;i<18;i++){const a=i/9*Math.PI;o.push([x+r*cos(a),y+r*sin(a)]);h.push([x-r*.3+r*.34*cos(a),y-r*.34+r*.3*sin(a)]);}S.poly(o,W,'#8bbb1d');S.poly(h,W,'#c3e45c');S.line(o.concat([o[0]]),W,r*.36);}
 eyes_(W,up,f){const S=this,lid=cl(f.lid||0),g=f.gaze||[0,0],w=f.worry??.5,b=f.brow||0;
  if(!up){S.line(sp([[469,313],[477,304],[497,300],[515,305],[524,321]]),W,3.4,'#cf8a64');S.line(sp([[567,328],[573,317],[586,312],[598,316],[606,327]]),W,3.4,'#cf8a64');
   S.eye(S.D.eyes.N,W,lid,g,{pc:[496,350],pr:[13,10],pk:[10,7],lw:7.4,rim:4.4,flick:[-3,-3,5,1],hi:1,white:'#fffdf8'});S.eye(S.D.eyes.F,W,lid,g,{pc:[582,361],pr:[12,9.4],pk:[8,6],lw:7,rim:4.2,flick:[-1,-2,4,1],hi:1,white:'#fffdf8'});
   S.part('browN',(x,y)=>{const q=rot([x,y],[508,288],-(w-.5)*12);return W(q[0],q[1]-b*12);});S.part('browF',(x,y)=>{const q=rot([x,y],[608,298],(w-.5)*12);return W(q[0],q[1]-b*11);});}
  else{if(lid<.6)for(const n of['NU','FU']){const E=S.D.eyes[n],cy=(Math.min(...E.map(q=>q[1]))+Math.max(...E.map(q=>q[1])))/2;S.line(E.concat([E[0]]).map(([x,y])=>[x,y]),W,5);}
   S.line(sp([[525,210],[530,221],[526,234]]),W,3.6,'#7a4a30');
   S.eye(S.D.eyes.NU,W,lid,g,{pc:[489,285],pr:[10.5,14],pk:[11,11],lw:7,rim:4.6,flick:[0,3,1,3],hi:1,white:'#fffdf8'});S.eye(S.D.eyes.FU,W,lid,g,{pc:[579,271],pr:[8.6,12.6],pk:[8,10],lw:6.6,rim:4.2,flick:[0,3,0,2],hi:1,white:'#fffdf8'});
   S.part('browNU',(x,y)=>{const q=rot([x,y],[486,244],-(w-.5)*14);return W(q[0],q[1]-b*11);});S.part('browFU',(x,y)=>{const q=rot([x,y],[574,228],(w-.5)*14);return W(q[0],q[1]-b*10);});}}
 mouth_(W,up,f){const S=this,op=f.open||0,L=up?[524,379]:[492,428],R=up?[573,367]:[541,434],s=f.smile??-.35;
  if(op>.06)mouth(S,W,L,R,{open:op,wide:f.wide,smile:s},{h:up?34:28,lw:5,sag:8,tick:0});
  else{const m=[(L[0]+R[0])/2,(L[1]+R[1])/2];S.line(sp([L,[mix(L[0],R[0],.3),mix(L[1],R[1],.3)+s*17],[mix(L[0],R[0],.65),mix(L[1],R[1],.65)+s*17],R]),W,5);S.line(sp([[m[0]-13,m[1]+15],[m[0],m[1]+16],[m[0]+12,m[1]+13]]),W,3,'#d98f6c');}}
}
module.exports={MarySit,sp};
