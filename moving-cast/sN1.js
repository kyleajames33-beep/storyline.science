// Episode 4, scene 1: A healthy boy. Berkeley, May 1796: the hut, the wrist, the biscuit, the knife, the copper door
const E=require('./ep3'),{cam,cl,mix,sm,sin,cos,K:T,put}=E,S=require('./stage'),S3=require('./set3'),{lit}=require('./light'),{words}=require('./ep3s11');
const H=require('./places/hut').hut(),CU=require('./places/hut4').copper(),{wrist}=require('./people/wrist'),{jamesStool}=require('./people/jamesstool'),{jennerKnife}=require('./people/jennerknife'),{jenner2}=require('./people/jenner2'),{jayRest}=require('./people/jayrest');
const wr=wrist(),js=jamesStool(),jk=jennerKnife(),j2=jenner2(),jay=jayRest();
const END=29.38,X=E.cast('J1',{james:js,jenner:j2,jay:jay,mate:null},{lipk:1.45,gz:{james:{jenner:[.9,-.6],arm:[.7,.5],rest:[.7,-.1]},jenner:{james:[-.8,.5],arm:[-.2,.9],rest:[-.2,.9]},jay:{rest:[.3,.2]}}}),V=X.V;
const px=y=>H.size(y)/1.75;
//          1 black 2 the wrist 3 biscuit 4 the knife 5 he eats 6 the door 7 all of them 8 nah 9 title
const CUT=[0,1.28,7.42,9.05,13.72,16.03,20.45,23.35,26.38],shot=t=>{let i=0;while(i+1<CUT.length&&t>=CUT[i+1]-1e-6)i++;return i;};
const SUN=[[[1920,300,'rgba(255,236,170,.16)'],[300,700,'rgba(70,24,40,.13)']]],ppl=(c,CM,f)=>lit(c,SUN,x=>{cam(x,...CM);f(x);});
const sh=(c,x,y,rx,ry=rx*.16,a=.34)=>S3.shade(c,x,y,rx,ry,a,'92,40,22');
const sunny=c=>S3.poly(c,[[1424,866],[1700,866],[1330,1080],[860,1080]],'rgba(255,226,150,.28)');
const AT={x:500,y:950},JM=px(950);
const room=(c,t,CM,o,draw,sha)=>{cam(c,...CM);H.back(c,t,o);sunny(c);if(o.over){o.over();cam(c,...CM);}if(sha)sha(c);ppl(c,CM,draw);cam(c,...CM);H.table(c);if(o.after)o.after(c);H.front(c,t);};
const stool=c=>{sh(c,430,950,26,5);sh(c,580,950,26,5);sh(c,520,938,24,4,.26);};
// ------------------------------------------------ James and his biscuit
const swing=t=>({N:4.2*sin(t*2.15),F:-3.4*sin(t*2.15+.5)});
const chew=t=>Math.max(sm(t,13.0,13.2)*(1-sm(t,13.9,14.1)),sm(t,14.95,15.1)*(1-sm(t,16.4,16.7)),sm(t,21.5,21.7)*(1-sm(t,23.2,23.4)));
const BITE=T(0,[[12.1,.48,1],[13.0,.55,0],[14.1,.5,1],[14.9,.55,0],[20.7,.48,1],[21.45,.55,0]]);
const jamesP=(t,x={})=>{const ch=chew(t),w=t*8.2;return X.p('james',t,{pose:'lap',to:'eat',u:BITE(t),look:'up',leg:swing(t),head:ch*.9*sin(w),hy:ch*1.6*Math.abs(sin(w)),face:{smile:.35-.35*ch+ch*.25*sin(w),open:ch*.05*(1+sin(w))},chest:.3*sin(t*1.9),...x});};
// ------------------------------------------------ 2. a lovely arm
const LIFT=t=>.5+.5*sin(t*1.05-1.2),NOD=t=>Math.exp(-Math.pow((t-4.35)/.16,2))+.8*Math.exp(-Math.pow((t-4.75)/.16,2))+Math.exp(-Math.pow((t-7.1)/.18,2));
function arm(c,t){const CM=[752,588,1.27],u=LIFT(t);room(c,t,CM,{rack:true},x=>{
 const d=X.p('jenner',t,{eyes:[[0,'arm'],[3.45,'james'],[5.15,'arm'],[6.55,'james']],head:-2*u+3.2*NOD(t),face:{smile:.35,brow:.25*sm(t,5.6,5.9)*(1-sm(t,6.9,7.2)),lid:.06},sway:.25*sin(t*.8),x:4*sin(t*.55)}),j=X.p('james',t,{eyes:[[0,'arm'],[2.1,'jenner'],[5.3,'arm'],[6.1,'jenner']],leg:swing(t),head:2*sm(t,5.6,5.9)*(1-sm(t,6.3,6.6)),face:{smile:.3+.2*sm(t,5.9,6.4),brow:.15*sm(t,4.5,4.8)}});
 put(x,wr,{james:j,jenner:d,grip:{x:3*sin(t*.9),y:-9*u+2,turn:2.4*sin(t*1.05-.4)}},{...AT,m:JM});},x=>{stool(x);sh(x,690,948,40,7);sh(x,752,954,40,7);});}
// ------------------------------------------------ 3. the biscuit: on Jenner's palm, and then it isn't. (starts at 6.92: time put in, see frame)
const TAKE=7.70,GIVE=T(0,[[8.02,.55,1]]),RE=T(0,[[7.22,.46,.93],[7.78,.52,0]]);
function bis(c,t){const CM=[640,632,1.80];room(c,t,CM,{rack:true},x=>{const g=GIVE(t),come=1-sm(t,6.92,7.22),go=sm(t,8.62,9.05);
 put(x,j2,X.p('jenner',t,{pose:'talk',to:'hang',u:g,foot:go>0?{N:[60*go,-54*Math.sin(Math.PI*Math.min(1,go*1.1)),0]}:{},eyes:[[0,[.75,.75]],[8.0,[.7,.4]],[8.55,[.95,-.05]]],head:8-5*g-2*go,chest:7-6*g+4*go,arm:{F:{u:12*(1-g)+16*come,f:24*(1-g)+10*come-3*Math.exp(-Math.pow((t-TAKE)/.09,2))}},x:22*(1-g)+44*go,face:{smile:.4,brow:.2+.3*Math.exp(-Math.pow((t-7.35)/.3,2))}}),{x:742,y:955,m:px(955),dir:-1});
 if(t<TAKE){const q=j2.held.F,p=j2.T(q(848,512));things().biscuit(x,p[0],p[1],px(955)*1.02,{});}
 put(x,js,jamesP(t,{eyes:[[0,[.85,.15]],[7.8,[.5,.8]],[8.22,[.9,-.6]]],u:RE(t),biscuit:t>=TAKE,chest:2.5*Math.sin(Math.PI*cl((t-7.2)/.95)),head:-2+3*sm(t,7.75,8.0)*(1-sm(t,8.15,8.4)),face:{smile:.3+.5*sm(t,7.1,7.4),brow:.45*sm(t,7.0,7.2)*(1-sm(t,8.3,8.6))}}),{...AT,m:JM});},x=>{stool(x);sh(x,716,955,38,7);sh(x,764,960,40,7);});}
// ------------------------------------------------ 4. the table, the knife, and a door that does not belong there
const KU=T(0,[[9.45,.95,1,.95]]),GL=t=>Math.exp(-Math.pow((t-10.75)/.10,2))+.8*Math.exp(-Math.pow((t-22.0)/.1,2));
const JK={x:300,y:940},jkP=(t,x={})=>{const u=KU(t),tw=t>10.4?1:0;return X.p('jenner',t,{pose:'knife',look:'side',eyes:[[0,[.5,.9]],[9.7,[.6,.2]],[10.2,[.65,-.15]]],arm:{N:{u:25*(1-u)+tw*1.6*sin((t-10.4)*1.1),f:56*(1-u)+tw*4*sin((t-10.4)*.8)}},head:6*(1-u)-2*u,x:3*sin(t*.7),sway:.3*sin(t*.7-.6),...x});};
const glint=(c,t)=>{const g=GL(t);if(g<.02)return;const q=jk.held.N,p=jk.T(q(768,140));S3.glow(c,p[0],p[1],15*g+4,.8*g,'255,255,255');c.strokeStyle=`rgba(255,255,255,${(.9*g).toFixed(3)})`;c.lineWidth=2.2;c.lineCap='round';c.beginPath();for(const [a,b]of[[0,1],[1,0]]){c.moveTo(p[0]-20*g*a,p[1]-20*g*b);c.lineTo(p[0]+20*g*a,p[1]+20*g*b);}c.stroke();};
const knifeBoy=(c,t,CM,o,jx)=>room(c,t,CM,o,x=>{const k=1-sm(t,9.05,9.42);put(x,jk,jkP(t),{...JK,y:JK.y-5*Math.sin(Math.PI*k),m:px(JK.y)});glint(x,t);put(x,js,jamesP(t,jx),{x:AT.x+142,y:AT.y+4,m:px(AT.y+4)});},x=>{x.save();x.translate(142,4);stool(x);x.restore();sh(x,262,938,34,6);sh(x,330,942,36,6);});
// the tools hang there until 12.52. then, with a small copper ring, there is a door instead
const POP=12.52;
function popDoor(c,t,CM){const u=cl((t-POP)/.34);if(u<=0||u>=1)return;const r=40+520*Math.pow(u,.8);cam(c,...CM);c.save();c.beginPath();c.arc(990,540,r,0,7);c.clip();H.back(c,t,{door:0});sunny(c);c.restore();cam(c,...CM);c.save();for(const [w,a,col]of[[26,.30,'255,170,80'],[9,.9,'255,226,160']]){c.strokeStyle=`rgba(${col},${(a*(1-sm(r,250,410))).toFixed(3)})`;c.lineWidth=w;c.beginPath();c.arc(990,540,r,0,7);c.stroke();}c.restore();}
function knife(c,t){const rk=t<POP+.34;knifeBoy(c,t,[668,566,1.62],rk?{rack:true,over:()=>popDoor(c,t,[668,566,1.62])}:{door:0},{eyes:[[0,[.5,.9]],[9.6,[-.5,-.75]],[11.7,[.5,.9]],[12.62,[.95,-.25]],[13.35,[.75,-.05]]],head:1.5*Math.exp(-Math.pow((t-12.7)/.1,2))-3*sm(t,9.6,9.9)*(1-sm(t,11.5,11.8)),face:{brow:.35*sm(t,9.6,9.9)*(1-sm(t,11.5,11.8))}});}
// ------------------------------------------------ 5. he eats. the door is behind him
function eats(c,t){const CM=[820,640,2.5];room(c,t,CM,{door:0},x=>put(x,js,jamesP(t,{eyes:[[0,[.5,.9]],[14.5,[.8,-.1]]]}),{x:AT.x+142,y:AT.y+4,m:px(AT.y+4)}),x=>{x.save();x.translate(142,4);stool(x);x.restore();});}
// ------------------------------------------------ 6, 8. one eye
const DR=T(0,[[16.5,.85,.86,.9],[18.9,.5,1.18],[24.55,.16,1.3],[25.52,.34,0]]);
const LOOK=[[0,[-.2,.1]],[17.55,[.95,.35]],[18.95,[-.1,.5]],[19.6,[.9,.2]],[23.3,[.85,.35]],[24.2,[.15,.75]],[24.45,[.9,.1]],[25.1,[-.2,.3]]];
function peek(c,t){const d=DR(t),CM=t<22?[1010,512,1.32]:[1062,470,2.35];cam(c,...CM);CU.back(c,t,{door:d,out:x=>{const k=sm(t,16.8,17.35)*(1-sm(t,25.25,25.55)),m=1230/1.75;
 put(x,jay,X.p('jay',t,{pose:'rest',foot:{},eyes:LOOK,x:14*sin(t*.6),head:-4+3*sm(t,18.9,19.3)-5*sm(t,24.5,24.7),face:{worry:.75+.2*sm(t,23.8,24.2),brow:.35*sm(t,17.5,17.8),lid:.0,smile:-.3}}),{x:1150+60*(1-k),y:1516,m:m*1.08,dir:-1});x.fillStyle=`rgba(18,8,12,${(.16+.6*(1-k)).toFixed(3)})`;x.fillRect(740,60,440,920);}});CU.front(c,t);}
// ------------------------------------------------ 7. everybody in one picture, and the door a hand wide open
function all(c,t){knifeBoy(c,t,[690,562,1.42],{door:.27,behind:'dark',out:x=>{put(x,jay,X.p('jay',t,{pose:'rest',foot:{},eyes:[[0,[.95,.3]],[21.9,[.95,-.15]],[22.9,[.95,.35]]],face:{worry:.8,smile:-.3}}),{x:1078,y:862,m:330,dir:-1});x.fillStyle='rgba(18,8,12,.16)';x.fillRect(800,230,320,620);}},{eyes:[[0,[.5,.9]],[20.9,[.8,-.1]],[22.05,[-.5,-.75]]],head:-3*sm(t,22.0,22.3)});}
// ------------------------------------------------ 9. the title
require('@napi-rs/canvas').GlobalFonts.registerFromPath(__dirname+'/art/im-fell-double-pica.ttf','Fell');
let TH=null;const things=()=>{if(!TH)try{TH=require('./things4');}catch(e){TH={};}return TH;};
function title(c,t){cam(c,640,620,2.6);H.back(c,t,{rack:true});H.table(c);c.setTransform(1,0,0,1,0,0);c.fillStyle=`rgba(24,14,20,${(.34+.34*sm(t,26.38,26.8)).toFixed(3)})`;c.fillRect(0,0,1920,1080);
 const wd=c.createLinearGradient(0,880,0,1080);wd.addColorStop(0,'#a9673a');wd.addColorStop(1,'#7d4526');c.fillStyle=wd;c.fillRect(0,872,1920,210);c.strokeStyle='#1a1512';c.lineWidth=7;c.beginPath();c.moveTo(0,872);c.lineTo(1920,872);c.stroke();c.lineWidth=3.4;c.strokeStyle='rgba(40,18,10,.55)';for(const y of[944,1016]){c.beginPath();c.moveTo(0,y);c.lineTo(1920,y+4);c.stroke();}
 S3.shade(c,344,946,210,26,.5,'40,14,8');const q=things();if(q.biscuit)q.biscuit(c,336,722,5600,{});
 const w=(s,y,z,col,a)=>{if(a<=0)return;c.globalAlpha=a;c.font=`${z}px Fell`;c.textAlign='center';c.textBaseline='alphabetic';c.fillStyle='rgba(12,9,10,.6)';c.fillText(s,1254,y+5);c.fillStyle=col;c.fillText(s,1250,y);c.globalAlpha=1;c.textAlign='left';};
 w('Des & Mate',352,62,'#f0be6e',sm(t,26.5,26.8));w('THE BOY',520,150,'#f3ead6',sm(t,26.8,27.1));w('NOBODY ASKED',684,150,'#f3ead6',sm(t,27.3,27.6));}
const black=c=>{c.setTransform(1,0,0,1,0,0);c.fillStyle='#000';c.fillRect(0,0,1920,1080);};
const SH=[black,arm,bis,knife,eats,peek,all,peek,title];
// time put in (ins in lips/talk.json): the biscuit changes hands, and that is seen
const I1=12/24;
function frame(c,u){const t=u<7.42-1e-6?u:u-I1;if(u>=7.42-1e-6&&t<7.42-1e-6)bis(c,t);else SH[shot(t)](c,t);if(u<5)words(c,u,.25,3.2,'Berkeley, England. May 1796',{side:'r'});if(u>3.3&&u<7.4){words(c,u,3.45,7.3,'James Phipps, eight',{size:58,y:1000});words(c,u,3.45,7.3,'Edward Jenner, doctor',{size:58,y:1000,side:'r'});}}
module.exports={frame,END:END+I1,wav:V.wav,CUT:CUT.map(q=>q>7.5?q+I1:q)};if(require.main===module)S.run(module.exports);
