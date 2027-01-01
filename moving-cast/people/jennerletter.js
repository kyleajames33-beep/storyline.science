// Doctor Jenner on a stool at his table with a letter, facing right, looking down at it (Episode 4, scene 11). parts: build_jennerletter.py
// one pose: letter. look: down (reading). p.wide 0..1: wide eyes and arched brows, as in the second drawing (.2 s, or on a blink). head -12 with gaze [.8,0] = he looks up, over the letter
// p.turn 0..1 turns the sheet over (0 the written side, 1 the empty back with its folds): .45 to .6 s. both hands come together on it and go apart again. p.writing:false leaves the writing out (the drawing has none: it is mine, so that the back is a joke)
// p.letter:{x,y,r} moves letter and hands together (x, y -30..30, r degrees -6..6). p.stool:false, p.legs:false leave them out (behind a table)
// soles y 1440 (near), 1388 (far), stool legs 1388, seat 1025, middle x 400. mu 1010: sitting he is 1.32 m high
const {Plus,sm,rot,cl,mix,sp,cos,sin,limb}=require('../twinplus');const LID='#e0a06d',LN='#a2643c';
const N={k:'N',S:[292,520],E:[292,760],W:[545,715],plant:true},F={k:'F',S:[560,560],E:[556,790],W:[775,738],plant:true};
const head={part:'head',neck:[478,410],neckTo:30,neckPart:'neck',back:'bow',backTo:[290,430],under:[[[462,360],[520,380],[540,460],[510,450],[476,410]],'#cd8655'],lidCol:LID,lid0:.36,
 eyes:{N:{k:'N',pc:[597,339],pr:[11,11.5],pk:[11,12],lw:6,rim:4,hi:1,flick:[-3,-1,4,1]},F:{k:'F',pc:[661,354],pr:[8.5,10.5],pk:[6,9],lw:5.4,rim:3.6,hi:1,flick:[0,0,2,1]}},
 mouth:{L:[562,434],R:[597,437],h:26,lw:5.4,bow:9,sag:7,lip:'#cd8655'},brows:[['browN',[610,303],-1],['browF',[682,318],1]],lines:[[[[583,318],[596,314],[610,315],[620,320]],2.6,LN],[[[559,391],[574,386],[589,382]],2.8,LN]]};
// the sheet: u from left to right, v from top to bottom
const FR={q:[[675,467],[925,462],[845,708],[618,730]],sag:18,bow:-20},BK={q:[[668,460],[903,500],[838,712],[617,730]],sag:10,bow:-8};
const at=(A,B,k)=>(u,v)=>{const g=S=>{const [a,b,c,d]=S.q,t=[mix(a[0],b[0],u),mix(a[1],b[1],u)+4*u*(1-u)*S.sag],o=[mix(d[0],c[0],u),mix(d[1],c[1],u)];return[mix(t[0],o[0],v)+4*v*(1-v)*S.bow*u,mix(t[1],o[1],v)];},p=g(A),q=g(B);return[mix(p[0],q[0],k),mix(p[1],q[1],k)];};
const WR=[];{let n=3;const r=()=>(n=(n*16807)%2147483647)/2147483647;for(let l=0;l<9;l++){const v=.10+l*.092,a=l===0?.10:l===8?.52:.09,b=l===0?.42:l===8?.86:l===7?.5:.90-.05*r();let u=a;while(u<b-.02){const w=.035+.07*r(),W=[];for(let i=0;i<=Math.round(w*90);i++)W.push([u+i/90,v+(i%2?-.014:.010)*(.6+.8*r())]);WR.push(W);u+=w+.022;}}}
class JennerLetter extends Plus{constructor(){super({art:'jennerletter',mid:400,sole:1440,hip:[330,900],top:480,breath:4,
 legs(S,p){const st=(x,y)=>[x,y];S.part('tailB',st);if(p.legs!==false){S.part('legF',st);}S.part('brF',st);if(p.stool!==false)S.part('stool',st);if(p.legs!==false)S.part('legN',st);S.part('brN',st);},
 heads:{down:head},body:['coatF','vest','crav','coatN'],
 poses:{letter:{front:[{...N,part:'fingN',w:1},{...F,part:'fingF',w:1},{...F,part:'slF'},{sheet:true},{...N,part:'armN'},{...F,part:'handF',w:1}]}}});this.mu=1010;
 this.g.bodyFn=(S,p)=>(x,y)=>{const w=sm(y,880,500),q=rot([x,y],[330,900],(p.chest||0)*w);return[q[0]+(p.x||0)*w+(p.sway||0)*14*sm(y,950,1250),q[1]+(p.y||0)*w-(p.breath||0)*4*w];};}
 draw(c,p,T,s){const w=cl(p.wide||0),h=this.g.heads.down,k=w>=.5;h.lid0=.36*(1-w);h.brows=k?[['browN2',[610,280],-1],['browF2',[686,300],1]]:[['browN',[610,303],-1],['browF',[682,318],1]];h.lines[0][0]=[[583,318-16*w],[596,314-15*w],[610,315-15*w],[620,320-12*w]];this.bw=k?(w-1)*1.5:w*1.4;return super.draw(c,{...p,face:{...p.face,brow:((p.face||{}).brow||0)+this.bw}},T,s);}
 // letter and hands move as one; the small unrest of two free arms would pull the sheet apart
 hold(p){const a=(p.arm||{}).N||{},l=p.letter||{},b=this.body(600,640);return{x:(l.x||0)+(a.u||0)*1.2+(a.x||0)+(b[0]-600)*.7,y:(l.y||0)+(a.f||0)*1.2+(a.y||0)+(b[1]-640)*.7,r:l.r||0};}
 wd(p){return Math.abs(Math.cos(Math.PI*cl(p.turn||0)));}
 now(k,p,bd,e){const h=this.hold(p),c=1-Math.max(this.wd(p),.5),o=k==='N'?[660,625]:[835,650],r=rot(o,[760,600],h.r),x=r[0]-o[0]+h.x+(k==='N'?110:-112)*c,y=r[1]-o[1]+h.y-10*c;return super.now(k,{...p,x:0,arm:{[k]:{x:x,y:y,h:h.r}}},bd,e);}
 armDraw(a,cur,p,bd,e,sw){if(!a.sheet)return super.armDraw(a,cur,p,bd,e,sw);const S=this,t=cl(p.turn||0),h=S.hold(p),c=Math.max(.055,S.wd(p)),back=t>=.5,G=at(FR,BK,sm(t,.1,.9)),W=(x,y)=>{const r=rot([x,y],[760,600],h.r);return[r[0]+h.x,r[1]+h.y];};
  const P=(u,v)=>{const q=G(u,v),m=G(.5,v);return[m[0]+(q[0]-m[0])*c,m[1]+(q[1]-m[1])*c];},R=[];for(let i=0;i<=16;i++)R.push(P(i/16,0));for(let i=1;i<=12;i++)R.push(P(1,i/12));for(let i=1;i<=8;i++)R.push(P(1-i/8,1));for(let i=1;i<12;i++)R.push(P(0,1-i/12));
  S.poly(R,W,back?'#d5c6ab':'#f2e5cf');const L=(f,w,col)=>S.line(Array.from({length:13},(_,i)=>f(i/12)),W,w,col);
  if(back){L(i=>P(.03+.94*i,.49),3,'#a8977d');if(c>.2)L(i=>P(.5,.02+.96*i),3,'#a8977d');}else{L(i=>P(.1+.8*i,.49),3,'#d2c0a3');if(p.writing!==false&&c>.12)for(const q of WR)S.line(q.map(([u,v])=>P(u,v)),W,2.6,'#6b5a4c');}
  S.line(R.concat([R[0],R[1]]),W,7.5);}
}
const jennerLetter=()=>new JennerLetter();
module.exports={jennerLetter,JennerLetter};
