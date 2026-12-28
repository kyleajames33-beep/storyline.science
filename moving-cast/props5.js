// props for scenes 5 and 7: Jakob's coat on its hook, and a basin you can put hands in
const S=require('./stage');const {cl,mix,sm,rot,sin,cos}=S;const F=new S.Fig('coat5');const INK='#1a1512';
const HK=[983,190];
// x,y: the hook. sw: degrees of swing. straight 0..1: the glasses, crooked to straight. pull: his sleeve lifted by a hand (world px)
function coat(c,x,y,s,sw=0,straight=0,tint,pull=[0,0]){if(tint)F.tint=tint;const T=q=>[x+(q[0]-HK[0])*s,y+(q[1]-HK[1])*s];F.set(c,T,s);
  const W=(px,py)=>{const u=sm(py,230,980),q=rot([px,py],HK,sw*(.55+.6*u)),k=sm(px,960,800)*sm(py,330,560)*(1-.45*sm(py,620,800));return[q[0]+pull[0]*k/s,q[1]+pull[1]*k/s];};
  F.part('coat',W);
  // his glasses, folded, in the top pocket
  const a=mix(-26,0,straight),dy=mix(9,0,straight),dx=mix(7,0,straight),o=[1080,492],G=(px,py)=>{const q=rot([px+dx,py+dy],o,a);return W(q[0],q[1]);};
  const ring=(cx,cy,r)=>{const P=[];for(let i=0;i<=26;i++){const u=i/26*2*Math.PI;P.push([cx+r*cos(u),cy+r*sin(u)]);}return P;};
  for(const [cx,cy]of[[1093,462],[1072,466]]){F.poly(ring(cx,cy,19),G,'#c9d2d0');F.line(ring(cx,cy,19),G,8.5);F.line(ring(cx,cy,19),G,3.6,'#c49a4a');F.line([[cx-8,cy+6],[cx+5,cy-9]],G,3,'#f4f6f2');}
  F.line([[1060,452],[1066,436],[1118,432]],G,8);F.line([[1060,452],[1066,436],[1118,432]],G,3.4,'#c49a4a');
  const Pk=[[1040,487],[1110,484],[1113,566],[1078,574],[1045,568]];F.poly(Pk,W,'#6b4f3a');F.poly([[1097,485],[1110,484],[1113,566],[1096,570]],W,'#523a2b');F.line(Pk.concat([Pk[0]]),W,6);F.line([[1042,501],[1111,498]],W,4);}
// x,y: the middle of the rim. s: size (1 = 140 wide). grey 0..1 how used the water is. fill 0..1. wob: how stirred it is. col: rim colour
const el=(c,x,y,a,b,f,w,st)=>{c.beginPath();c.ellipse(x,y,a,b,0,0,7);if(f){c.fillStyle=f;c.fill();}if(w){c.lineWidth=w;c.strokeStyle=st||INK;c.stroke();}};
const hexmix=(a,b,t)=>{const h=v=>[1,3,5].map(i=>parseInt(v.slice(i,i+2),16)),A=h(a),B=h(b);return'rgb('+A.map((v,i)=>Math.round(mix(v,B[i],t))).join(',')+')';};
function basinBack(c,x,y,s,grey=0,wob=0,t=0,o={}){const w=70*s,h=(o.h||13)*s,L=2.6*Math.pow(s,.75),wy=y+h*.30,ww=w*.80,wh=h*.62;el(c,x,y,w,h,o.rim||'#f4f1e8',L);el(c,x,y+h*.08,w*.91,h*.80,'#b9bcb6',L*.6);
  c.save();c.beginPath();c.ellipse(x,y+h*.08,w*.90,h*.79,0,0,7);c.clip();el(c,x-w*.2,y+h*.02,w*.8,h*.8,'#d6d7d0');
  const col=hexmix(o.water||'#a9cbd2','#6f706c',grey);el(c,x,wy,ww,wh,col,L*.5,hexmix('#6f9aa5','#4c4b48',grey));
  for(let i=0;i<3;i++){const u=((t*(.5+.12*i)+i*.33)%1),r=.18+.72*u;c.globalAlpha=(1-u)*(.25+.75*wob);el(c,x+w*.12*sin(i*2.1),wy,ww*r,wh*r,null,L*.45,hexmix('#eef8f8','#a5a39c',grey));}c.globalAlpha=1;
  if(grey>.05)for(let i=0;i<5;i++){const a=t*.35+i*1.26,r=.30+.12*i;c.globalAlpha=cl(grey*1.1)*.7;el(c,x+ww*r*cos(a)*.7,wy+wh*r*sin(a)*.7,ww*(.16+.03*i),wh*.17,'#57554f');}c.globalAlpha=1;c.restore();}
function basinFront(c,x,y,s,grey=0,o={}){const w=70*s,h=(o.h||13)*s,d=(o.deep||36)*s,L=2.6*Math.pow(s,.75);
  const body=()=>{c.beginPath();c.moveTo(x-w*.93,y+h*.5);c.bezierCurveTo(x-w*.80,y+d*.62,x-w*.66,y+d*.94,x-w*.42,y+d);c.quadraticCurveTo(x,y+d*1.13,x+w*.42,y+d);c.bezierCurveTo(x+w*.66,y+d*.94,x+w*.80,y+d*.62,x+w*.93,y+h*.5);c.ellipse(x,y,w*.99,h*.99,0,.42,Math.PI-.42);c.closePath();};
  body();c.fillStyle='#e9e7de';c.fill();c.save();body();c.clip();c.fillStyle='#b7bab6';c.beginPath();c.ellipse(x+w*.75,y+d*.5,w*.62,d*1.05,.2,0,7);c.fill();c.restore();body();c.lineWidth=L;c.strokeStyle=INK;c.stroke();
  // the front lip
  c.beginPath();c.ellipse(x,y,w,h,0,.0,Math.PI);c.ellipse(x,y+h*.08,w*.91,h*.80,0,Math.PI,0,true);c.closePath();c.fillStyle=o.rim||'#f4f1e8';c.fill();c.lineWidth=L*.6;c.strokeStyle=INK;c.beginPath();c.ellipse(x,y+h*.08,w*.91,h*.80,0,.08,Math.PI-.08);c.stroke();c.lineWidth=L;c.beginPath();c.ellipse(x,y,w,h,0,-.05,Math.PI+.05);c.stroke();}
module.exports={coat,basinBack,basinFront,HK,el,hexmix};
