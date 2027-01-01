// Des on a three-legged stool, milking, facing LEFT, the bucket between his knees (Episode 4, scene 5). parts: build_milk2.py (milk2.png and its twin milk2-stop.png)
// pose: milk. looks: milk (cheek on her side, eyes shut, he talks like that) | stop (head up, looks back to the right, over his shoulder; talks). milk -> stop with lookTo/lu, 0.45 s
// {...milking(t)} both fists go in turn, the milk squirts into the bucket, and .cow = what Blossom's p.milk has to be. milking(t,k): k 1 -> 0 stops it
// WHERE: beside blossom(), same m. const o=fit(cow) with cow={x,y,m,dir} as given to E.put for blossom(): draw the cow, then E.put(c,desMilk,p,o). his fists then close round her teats, his cheek lies on her side. she faces right (dir 1), he faces left
// soles y 1335 (near), 1290 (far), stool legs to y 1250, bucket bottom y 1298, seat y 950, middle x 700
const {Crew,sp,sin,cos,cl,sm,mix}=require('./crewplus'),desface=require('./desface');
const DK='#1a1512';
const fM=desface({eyes:{},brows:[['browM',[487,202],-1],['browMF',[402,226],1]],thin:[],m:{L:[478,396],R:[546,374],h:38,jaw:14,line:[[486,407],[499,409],[511,405],[522,397]]},tash:{n:'tashM',c:[500,352],w:96},nose:'noseM'});
const fS=desface({eyes:{N:{k:'N',pc:[605,238],pr:[8,11.4],pk:[15,10],lw:6.6,rim:5.6,flick:[0,1,0,1],under:0},F:{k:'F',pc:[673,232],pr:[6.4,9.8],pk:[10,8],lw:6.4,rim:5.4,flick:[0,1,0,1],under:0}},thin:[[[584,271],[603,277],[624,269]]],bridge:[[659,203],[653,216],[652,229],[657,242],[666,251],[679,257]],
 m:{L:[604,352],R:[676,347],h:42,jaw:14,line:[[630,371],[642,367],[655,368],[667,372]]},tash:{n:'tashP',c:[648,322],w:96},nose:'noseP',brows:[['browP',[600,188],-1],['browPF',[676,186],1]]});
const F={k:'F',part:'armF',S:[590,500],E:[596,672],W:[452,668],plant:true,hw:[0,20]},N={k:'N',part:'armN',S:[772,490],E:[776,690],W:[562,744],plant:true,hw:[0,20]};
const UN=[[[590,410],[606,320],[652,320],[662,360],[640,440],[636,490],[612,450]],'#cd7955'];
// one pull after the other: down slowly with the milk, up quickly
const pull=u=>{u=((u%1)+1)%1;return u<.56?sm(u,0,.56):1-sm(u,.56,1);},milking=(t,k=1,v=1.15)=>{const a=pull(t*v),b=pull(t*v+.5),q=x=>{const u=((x%1)+1)%1;return u>.10&&u<.52?k:0;};return{arm:{F:{x:2*k*a,y:mix(18,8+52*a,k),h:0},N:{x:-2*k*b,y:mix(-34,-58+52*b,k),h:0}},squirt:{F:q(t*v),N:q(t*v+.5)},t,chest:.7*k*sin(t*v*6.28),cow:{F:k*a,N:k*a,N2:k*b}};};
class DesMilk extends Crew{constructor(){super({art:'milk2',mid:700,sole:1335,hip:[880,760],top:430,waist:[560,740],breath:7,mu:870,lowTo:20,body:'torso',jaw:{headM:{y0:384,y1:446,x0:588,x1:540,h:13},headP:{y0:344,y1:398,x0:572,x1:622,h:13}},turn:{'milk>stop':[26,-34,13]},
 legs(S,p){const W=S.still;S.part('stool',W);S.part('legF',W);S.part('bootF',W);S.part('pail',W);S.milkDraw(p);},
 overBody(S,p){const W=S.still;S.part('shorts',W);S.part('legN',W);S.part('bootN',W);},
 heads:{milk:{part:'headM',neck:[616,372],neckTo:110,neckPart:'neck',under:UN,face:fM},stop:{part:'headP',neck:[616,372],neckTo:110,neckPart:'neck',under:UN,face:fS}},
 poses:{milk:{look:'milk',back:[F,{...F,part:'slF',with:true,plant:false,w:0}],front:[N,{...N,part:'slN',with:true,w:0}]}}});}
 // thin white jets from under each fist into the bucket, and small rings where they land
 milkDraw(p){const S=this,q=p.squirt;if(!q)return;const a=p.arm||{},t=p.t||0;for(const [k,x,y]of[['F',392,712],['N',492,802]]){const on=q[k];if(!on)continue;const x0=x+((a[k]||{}).x||0),y0=y+((a[k]||{}).y||0)-10,x1=k==='F'?436:502,y1=984;const P=[];for(let i=0;i<=8;i++){const u=i/8;P.push([mix(x0,x1,u)+1.6*sin(u*9+t*40),mix(y0,y1,u)]);}S.line(P,S.still,11,DK);S.line(P,S.still,6,'#fdf9f0');for(const [dx,h]of[[-14,9],[12,12],[2,16]]){const u=(t*5+dx)%1;S.poly([[x1+dx-3,y1-4-h*u*2],[x1+dx,y1-9-h*u*2],[x1+dx+3,y1-4-h*u*2],[x1+dx,y1-h*u*2]],S.still,'#fdf9f0');}}}}
const fit=o=>{const s=o.m/425,d=o.dir||1;return{...o,x:o.x+(563-600)*s*d,y:o.y+84*s,dir:d};};
const desMilk=()=>new DesMilk();
module.exports={desMilk,DesMilk,milking,fit};
