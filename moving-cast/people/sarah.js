// Sarah Nelmes, milkmaid, standing, facing right (Episode 4). parts: build_sarah.py (sarah.png, sarah-hand.png, sarah-shrug.png)
// poses: rest (arms hang) | hand (the sore hand held up, back to us, three blisters, her other hand round its wrist) | shrug (both palms up, shoulders up). looks: front. soles y 1752 (near), 1735 (far), middle x 430. mu 1075 (1.60 m with her cap)
// p.foot:{N:[dx,dy,turn],F}, p.x, p.y: feet stay, hips go, the skirt follows. p.sway -1..1 the hem hangs after her. steps: walker() in r2kit.js (short ones, up to 200 units). p.blisters:false leaves the blisters off
const {Plus,sm,sp,cos,sin}=require('../twinplus'),K=require('./r2kit');const LID='#e0966b',LN='#a35a35';
const LEG={N:{S:[385,960],E:[368,1250],W:[330,1520]},F:{S:[475,960],E:[490,1250],W:[484,1510]}},J=K.joints(LEG,{N:[400,1735],F:[620,1715]},{N:[275,1725],F:[440,1710]});
const N={k:'N',part:'armN',S:[300,490],E:[270,690],W:[240,905]},F={k:'F',part:'armF',S:[556,480],E:[580,690],W:[632,920]};
const UN={k:'N',part:'upN',S:[300,490],E:[296,685],W:[408,565]},UF={k:'F',part:'upF',S:[556,480],E:[582,672],W:[445,600]};
const SN={k:'N',part:'shN',S:[305,450],E:[300,655],W:[170,595]},SF={k:'F',part:'shF',S:[548,450],E:[540,655],W:[675,595]};
const front={part:'head',neck:[420,340],neckTo:130,neckPart:'neck',under:[[[384,310],[450,345],[450,400],[390,380]],'#d58259'],lidCol:LID,
 eyes:{N:{k:'N',pc:[450,224],pr:[7.4,13.2],pk:[12,7],lw:6.4,rim:0,hi:1,iris:'#47261a',flick:[0,3,0,4]},F:{k:'F',pc:[513,222],pr:[6.2,12.6],pk:[6,6],lw:5.6,rim:0,hi:1,iris:'#47261a',flick:[-1,2,1,3]}},
 mouth:{L:[456,299],R:[508,303],h:32,lw:4.6,bow:12,sag:9,lip:'#d58259'},brows:[['browN',[432,178],-1],['browF',[510,166],1]],lines:[[[[498,186],[493,204],[493,226],[498,240],[506,249],[516,254]],3,'#6d3a24'],[[[424,196],[437,191],[452,193]],2.6,LN],[[[504,191],[512,188],[519,191]],2.4,LN],[[[424,250],[440,255],[455,252]],2.2,'#d58259']]};
const BL=[[421,476],[407.5,497.5],[433.5,499]],BR_=[[229,948],[246,950],[238,968]];
class Sarah extends Plus{constructor(){super({art:'sarah',mid:430,sole:1752,hip:[430,900],top:470,breath:6,waist:[560,720],lowTo:100,
 legs(S,p){const L=S.lg=K.legs(LEG,{sew:[-60,60]})(S,p);S.part('legF',L.F);S.part('legN',L.N);},
 // the skirt: its waist goes with her, its hem goes half the way with the knees and hangs a little after them
 cloth:(S,p,bd)=>(x,y)=>{const d=(S.lg||{}).dx||{N:0,F:0},b=bd(x,y),w=sm(y,720,1480),u=sm(x,250,600),m=(d.N*(1-u)+d.F*u)*.55-(p.x||0)*.35;return[b[0]+((p.sway||0)*30+m)*w,b[1]-(p.y||0)*.25*w];},
 heads:{front},body:[{cloth:'skirt'},'torso'],
 poses:{rest:{front:[F,N]},hand:{sw:.55,front:[{...UN,part:'upS',w:0,with:true},{...UN,w:1},UF]},shrug:{sw:.5,front:[SF,SN]}}});this.mu=1075;this.J=J;}
 // in "hand" the other hand keeps hold of the wrist, whatever the arm does
 now(k,p,bd,e){if(k==='F'&&this.cur==='hand'&&!this.busy){this.busy=1;const n=super.now('N',p,this.body,e),f=super.now('F',p,this.body,e);this.busy=0;const g=sm(e,.55,1)*(p.to==='hand'?1:0)+(p.to&&p.to!=='hand'?1-sm(e,0,.45):p.to?0:1),dx=(n.W[0]-UN.W[0]-f.W[0]+UF.W[0])*g,dy=(n.W[1]-UN.W[1]-f.W[1]+UF.W[1])*g,q=(p.arm||{}).F||{};return super.now('F',{...p,arm:{...p.arm,F:{...q,x:(q.x||0)+dx,y:(q.y||0)+dy}}},bd,e);}return super.now(k,p,bd,e);}
 armDraw(a,cur,p,...r){super.armDraw(a,cur,p,...r);if(a.k!=='N'||a.with||p.blisters===false||cur==='shrug')return;const S=this,W=S.held.N;for(const [x,y]of cur==='hand'?BL:BR_){const k=cur==='hand'?1:.72,el=(rx,ry,dx,dy)=>{const o=[];for(let i=0;i<20;i++)o.push([x+dx+rx*k*cos(i/10*Math.PI),y+dy+ry*k*sin(i/10*Math.PI)]);return o;};S.poly(el(7.4,7.4,0,0),W,'#a35a45');S.poly(el(5.9,5.9,0,0),W,'#de6a6c');S.poly(el(4,3.8,-.8,-1),W,'#eea39a');S.poly(el(1.5,1.4,-1.8,-2.2),W,'#fdf0e8');}}
}
const sarah=()=>new Sarah();
module.exports={sarah,Sarah};
