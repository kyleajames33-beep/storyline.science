// Episode 4, scene 9: May I. The garden in July, day forty-eight. Jayden in the doorway; Jenner, hat in hand, looks up at the boy and asks
const E=require('./ep3'),{cam,cl,mix,sm,sin,cos,K:T,put}=E,S=require('./stage'),S3=require('./set3'),{lit}=require('./light'),{words}=require('./ep3s11');
const GP=require('./places/garden'),GW=GP.wide(),GT=GP.tree(),GH=GP.hutDoor(),HU=require('./places/hut').hut();
const {jennerCarry}=require('./people/jennercarry'),{jennerAsk}=require('./people/jennerask'),{walker,paces}=require('./people/r2kit'),{jamesTree}=require('./people/jamestree'),{shake}=require('./people/shake'),{cut3}=require('./people/cut3'),{jayRest}=require('./people/jayrest'),{jayBlock}=require('./people/jayblock'),{des:desStand}=require('./people/desstand'),{desDoor}=require('./people/desdoor'),{mateStand,write}=require('./people/matestand');
const jc=jennerCarry(),ja=jennerAsk(),jt=jamesTree(),hs=shake(),c3=cut3(),jay=jayRest(),jb=jayBlock(),ds=desStand(),dd=desDoor(),mate=mateStand();
const END=44.57,X=E.cast('J9',{jenner:jc,james:jt,jay:jay,des:ds,mate:mate},{lipk:1.45,gz:{jenner:{jay:[.85,-.15],james:[.6,-.55],rest:[.2,.9]},james:{jenner:[-.65,.85],jay:[-.95,.45],rest:[-.6,.8]},jay:{des:[.95,-.05],jenner:[.95,-.05],james:[.95,-.5],rest:[.7,0]},des:{jay:[.9,.2],rest:[.6,.1]},mate:{jenner:[.9,-.1],james:[.9,-.6],rest:[.8,0]}}}),V=X.V;
//          1 wide 2 did Mum say 3 a rake 4 the doorway 5 and if it hasn't worked 6 may I 7 will it hurt 8 you don't have to 9 nobody else 10 shake 11 the knife
const CUT=[0,2.98,8.42,10.06,13.95,21.15,25.3,31.95,34.52,39.72,42.52],shot=t=>{let i=0;while(i+1<CUT.length&&t>=CUT[i+1]-1e-6)i++;return i;};
const pm=(A,y)=>A.size(y)/1.75,gs=(c,x,y,rx,ry=rx*.17,a=.30)=>S3.shade(c,x,y,rx,ry,a,'30,74,20'),hsd=(c,x,y,rx,ry=rx*.16,a=.34)=>S3.shade(c,x,y,rx,ry,a,'92,40,22');
// people on their own sheet, so the light of the place falls on them
const ppl=(c,A,CM,f)=>{lit(c,A.light,x=>{cam(x,...CM);f(x);});cam(c,...CM);};
// ------------------------------------------------ Jenner and the knife, like a full cup: small careful steps, all through shots 1 and 2
const WK=walker(jc,0,paces('N',0,3400,185,-.35,.64),.5),JX0=1700,JY=748,JM=pm(GW,JY),jx=t=>JX0-WK.root(t)*JM/865;
const creep=(x,t,o={})=>{const p=X.p('jenner',t,{pose:'carry',eyes:[[0,[.1,.9]]],head:0,nod:0,...o});WK.dress2(p,t);put(x,jc,p,{x:JX0,y:JY,m:JM,dir:-1});};
// ------------------------------------------------ 1. day forty-eight
const swing=(t,k=1)=>({N:k*5*sin(t*2.3),F:k*-4.4*sin(t*2.3+.6)});
const inTree=(x,t,at,o={})=>put(x,jt,X.p('james',t,{pose:'sit',branch:false,...o}),at);
const DX=905,JAX=700,MX=540;
function crew(x,t,o={}){put(x,mate,X.p('mate',t,{pose:'point',lines:0,...require('./people/matestand').run(.35+.06*sin(t*.7)),eyes:[[0,[.95,-.2]]],...o.mate}),{x:MX,y:958,m:pm(GW,958)*.98,dir:1});
 put(x,jay,X.p('jay',t,{pose:'rest',foot:{},x:3*sin(t*.9),...o.jay}),{x:JAX,y:944,m:pm(GW,944),dir:1});
 put(x,ds,X.p('des',t,{pose:'hathold',look:'bare',...o.des}),{x:DX+(o.ddx||0),y:950,m:pm(GW,950),dir:o.ddir||1});}
function gardenW(c,t,CM,draw,js){cam(c,...CM);GW.back(c,t,{tree:false,far:x=>clipper(x,t,1560,548,.95)});gs(c,jx(t)-4,JY+1,40,6);ppl(c,GW,CM,x=>creep(x,t));GW.tree(c,t);ppl(c,GW,CM,x=>inTree(x,t,{x:1060,y:243,m:pm(GW,940)},js));gs(c,MX,958,46,7);gs(c,JAX,944,50,8);gs(c,DX,950,52,8);ppl(c,GW,CM,draw);GW.front(c,t);}
function s1(c,t){gardenW(c,t,[960,540,1],x=>crew(x,t,{jay:{eyes:[[0,[.95,-.1]],[2.05,'des']],face:{worry:.5,smile:-.1}},des:{eyes:[[0,[.9,-.1]],[2.3,[-.5,.2]]],hold:{a:1.2*sin(t*1.3),x:0,y:0}}}),{leg:swing(t),eyes:[[0,[.5,.5]],[.9,[.9,.35]],[1.9,[-.7,.8]]],face:{smile:.8}});}
// ------------------------------------------------ 2. did Mum say. he turns his hat round
const HAT=t=>{const u=cl((t-5.0)/1.15),n=Math.floor(u*3),f=u*3-n;return u<=0||u>=1?0:[1,-1,1][n]*Math.sin(Math.PI*f);};
function s2(c,t){const h=HAT(t);gardenW(c,t,[850,624,1.55],x=>crew(x,t,{ddir:-1,ddx:20,
  jay:{eyes:[[0,'des'],[3.3,[.98,-.25]],[3.9,'des'],[6.6,'des'],[7.9,[-.2,.3]]],head:2*sm(t,3.3,3.6)*(1-sm(t,3.9,4.2)),face:{worry:.9,smile:-.2,brow:.15}},
  des:{eyes:[[0,'jay'],[4.95,[.35,1]],[6.05,'jay'],[7.6,[.4,-.5]],[8.0,'jay']],head:1+4*sm(t,4.95,5.3)*(1-sm(t,5.95,6.2)),hold:{x:4*h,y:-5*Math.abs(h),a:9*h},arm:{},face:{worry:.5*sm(t,5,5.4),smile:.1+.25*sm(t,7,7.4),brow:.2*sm(t,6.1,6.4)}},
  mate:{eyes:[[0,[.95,-.2]],[2.9,[.9,.1]],[6.3,[.98,-.05]]]}}),{leg:swing(t)});}
// ------------------------------------------------ 3. a rake
const SUN=[[[1920,300,'rgba(255,236,170,.16)'],[300,700,'rgba(70,24,40,.13)']]],hut=(c,t,CM,o,sha,draw)=>{cam(c,...CM);HU.back(c,t,o);S3.poly(c,[[1424,866],[1700,866],[1330,1080],[860,1080]],'rgba(255,226,150,.28)');sha(c);lit(c,SUN,x=>{cam(x,...CM);draw(x);});cam(c,...CM);HU.table(c);HU.front(c,t);};
const pxH=y=>HU.size(y)/1.75;
function s3(c,t){hut(c,t,[850,575,1.36],{door:1,behind:'rake'},x=>{hsd(x,352,931,58,9);hsd(x,1215,941,56,9);hsd(x,1420,962,52,8);},x=>{
 put(x,dd,X.p('des',t,{pose:'door',eyes:[[0,[.95,.2]],[9.35,[.95,-.15]]],head:3-2*sm(t,9.3,9.6),chest:2*sm(t,8.5,8.9),face:{brow:.3,smile:-.2}}),{x:377,y:930,m:pxH(930),dir:1});
 put(x,mate,X.p('mate',t,{pose:'hang',eyes:[[0,[.9,.15]]],lv:{droop:.25},head:3*sm(t,8.6,9)}),{x:1420,y:962,m:pxH(962)*.98,dir:-1});
 put(x,jay,X.p('jay',t,{pose:'rest',foot:{},eyes:[[0,[.95,.15]],[9.2,[.98,-.3]],[9.75,[-.6,.1]]],x:14*sm(t,8.5,8.9),head:3-4*sm(t,9.2,9.5),face:{worry:.9,smile:-.4,brow:.1}}),{x:1215,y:940,m:pxH(940),dir:-1});});}
// ------------------------------------------------ 4, 5. the doorway
const BX=964,BY=966,BM=pm(GH,966),JH=1330,JHY=1048,JHM=pm(GH,1048);
const IN2=t=>sm(t,10.3,10.95);
const WH=walker(jc,0,[['N',10.5,170],['F',11.05,300],['N',11.6,300]],.5);
function doorway(c,t,CM,jo,bo,late){cam(c,...CM);const go=IN2(t);
 GH.back(c,t,{});if(go>.5)hsd(c,BX,BY+2,110*go,10,.30);hsd(c,JH+10,JHY,92,12,.26);
 ppl(c,GH,CM,x=>{put(x,jb,X.p('jay',t,{pose:'wide',foot:{},...bo}),{x:BX,y:BY,m:BM,k:1.07});const p=X.p('jenner',t,{pose:'carry',...jo});if(!late)WH.dress2(p,t);put(x,jc,p,{x:JH+(late?0:300*JHM/865),y:JHY,m:JHM,dir:-1});});GH.front(c,t);}
function s4(c,t){doorway(c,t,[990,557,1.04],{eyes:[[0,[.1,.9]],[11.25,[.5,.7]],[11.55,'jay']],head:-10*sm(t,11.5,11.85),face:{brow:.3*sm(t,11.5,11.8)}},{eyes:[[0,[.95,-.05]]],fold:{y:-8*sm(t,10.6,10.9)+8*sm(t,11,11.3)},face:{worry:0,smile:-.3}});}
function s5(c,t){doorway(c,t,[1135,452,1.78],{eyes:[[0,'jay'],[14.9,[.1,.9]],[15.6,'jay'],[19.5,'jay'],[20.9,[-.9,-.3]]],head:-10+8*sm(t,14.9,15.2)*(1-sm(t,15.6,15.9)),face:{worry:.5}},{eyes:[[0,[.95,-.05]],[15.0,[.7,.8]],[15.9,[.95,-.05]]],face:{worry:.2,smile:-.3}},true);}
// ------------------------------------------------ somebody clips the hedge next door, and listens
const CLIP=[.5,1.3,3.1,4.0,6.9,21.5,22.3,24.9,29.84,30.64,31.44,32.3,32.95],STOP=33.3;
function clipper(c,t,x,y,k){const a=CLIP.reduce((m,q)=>m+Math.exp(-Math.pow((t-q)/.09,2)),0),op=t>STOP?1:1-cl(a),up=10*sm(t,33.7,34.2),X=x+(t<STOP?4*sin(t*1.1):4*sin(STOP*1.1)),w=(p,f,l)=>S3.poly(c,p.map(([a,b])=>[X+a*k,y+b*k]),f,S3.INK,l);c.lineCap='round';
 // the hat
 w([[30,26],[34,-4-up],[44,-20-up],[66,-24-up],[86,-16-up],[94,2-up],[98,26]],'#e9c46c',3.4);w([[8,10-up],[60,2-up],[122,8-up],[120,16-up],[60,12-up],[10,18-up]],'#dcb257',3.4);
 for(const s of[-1,1]){c.save();c.translate(X-34*k,y+8*k);c.rotate((-.12+s*(.06+.24*op)));w.call;const L=78*k;S3.poly(c,[[-5*k,16*k],[-7*k,-L*.5],[0,-L],[7*k,-L*.5],[5*k,16*k]],s<0?'#aeb6bd':'#cfd5da',S3.INK,3);c.restore();}}
// ------------------------------------------------ 6 to 9. under the tree
const TY=1040,TM=pm(GT,TY),JTX=760,JAT={x:1000,y:327,m:TM};
const WT=walker(ja,0,[['N',21.45,190],['F',21.95,390],['N',22.45,390]],.46);
const PL={des:[150,872],jay:[285,905],mate:[430,960]};
function tree(c,t,CM,o){cam(c,...CM);GT.back(c,t,{far:x=>clipper(x,t,1480,566,1)});gs(c,JTX-4+(t<22.6?-(390-WT.root(t))*TM/865:0),TY,62,9);for(const k in PL)gs(c,PL[k][0],PL[k][1],44,7);
 ppl(c,GT,CM,x=>{const q=(k)=>({x:PL[k][0],y:PL[k][1],m:pm(GT,PL[k][1]),dir:1});
  put(x,ds,X.p('des',t,{pose:'hathold',look:'bare',eyes:[[0,[.9,-.3]]],hold:{a:1.2*sin(t*1.1),x:0,y:0},...o.des}),q('des'));put(x,jay,X.p('jay',t,{pose:'rest',foot:{},x:3*sin(t*.8),eyes:[[0,[.95,-.4]]],face:{worry:.9,smile:-.3},...o.jay}),q('jay'));
  put(x,mate,X.p('mate',t,{pose:'point',lines:0,eyes:[[0,[.9,-.5]]],...o.mate}),q('mate'));
  inTree(x,t,JAT,o.james);const p=X.p('jenner',t,{pose:'ask',...o.jenner});if(t<22.6&&shot(t)===5){WT.dress2(p,t);put(x,ja,p,{x:JTX-390*TM/865,y:TY,m:TM,dir:1});}else put(x,ja,p,{x:JTX,y:TY,m:TM,dir:1});});GT.front(c,t);}
const WRT=t=>sm(t,24.2,24.45)*(1-sm(t,25.5,25.8));
function s6(c,t){tree(c,t,[960,540,1],{jenner:{eyes:[[0,[.6,-.5]]],face:{worry:.3}},james:{leg:swing(t,1-sm(t,23.6,24.4)),eyes:[[0,[-.9,.6]],[22.3,'jenner']],face:{smile:.5-.4*sm(t,23.5,24)}},mate:{...(t>24.4?write(t-24.4,0,1.6):require('./people/matestand').run(.1)),eyes:[[0,[.9,-.5]],[24.3,'page']]}});}
const NO=t=>sm(t,29.75,30.05)*(1-sm(t,30.45,30.7));
function s7(c,t){tree(c,t,[905,327,2.2],{jenner:{eyes:[[0,'james'],[29.7,[.3,.95]],[30.5,'james']],head:11*NO(t),face:{worry:.4+.5*NO(t),open:.18*sm(t,29.6,29.7)*(1-sm(t,29.8,29.95))}},james:{pose:'lean',eyes:[[0,'jenner']],face:{worry:1}}});}
function s8(c,t){tree(c,t,[800,540,1.2],{jenner:{eyes:[[0,'james'],[32.5,[-.6,.3]],[33.6,'james']]},james:{pose:'sit',eyes:[[0,'jenner'],[32.35,'jay'],[34.0,'jenner']],face:{smile:0,worry:.5}},jay:{eyes:[[0,'james']]}});}
function s9(c,t){const u=cl((t-36.0)/.8);tree(c,t,[960,395,1.7],{jenner:{eyes:[[0,'james']]},james:{pose:'sit',to:'lean',u,eyes:[[0,[.3,.5]],[35.6,'jenner']],face:{smile:0,worry:.6}}});}
// ------------------------------------------------ 10. they shake on it
const PUMP=t=>Math.sin((t-40.35)*2*Math.PI/.62)*sm(t,40.35,40.5)*(1-sm(t,41.45,41.7));
function s10(c,t){const CM=[900,742,1.62],q=PUMP(t);cam(c,...CM);GT.back(c,t,{far:x=>clipper(x,40,1480,566,1)});gs(c,760,TY,120,12);gs(c,1040,TY,50,8);gs(c,1230,912,44,7);ppl(c,GT,CM,x=>{put(x,jay,X.p('jay',t,{pose:'rest',foot:{},eyes:[[0,[.9,.3]]],face:{worry:1,smile:-.3}}),{x:1230,y:910,m:pm(GT,910),dir:-1});
 put(x,hs,{james:X.p('james',t,{eyes:[[0,[.9,-.35]]],face:{smile:-.2}}),jenner:X.p('jenner',t,{eyes:[[0,[-.6,.8]],[40.9,[-.9,.2]]],face:{smile:-.1}}),grip:{x:0,y:13*q,turn:2*q}},{x:900,y:TY,m:TM,dir:-1});});GT.front(c,t);}
// ------------------------------------------------ 11. more small cuts. nobody makes a sound
function s11(c,t){hut(c,t,[900,690,2.15],{door:0},x=>{hsd(x,900,958,330,16,.3);},x=>{const kn=1-sm(t,42.9,43.5);put(x,c3,{jay:X.p('jay',t,{yell:0}),james:X.p('james',t,{eyes:[[0,[.9,.4]]]}),jenner:X.p('jenner',t,{knife:kn}),hold:{x:0,y:0},grip:{x:0,y:0}},{x:900,y:955,m:pxH(955)});});}
const SH=[s1,s2,s3,s4,s5,s6,s7,s8,s9,s10,s11];
function frame(c,t){SH[shot(t)](c,t);if(t<5)words(c,t,.3,3.6,'Day forty-eight');}
module.exports={frame,END,wav:V.wav,CUT};if(require.main===module)S.run(module.exports);
