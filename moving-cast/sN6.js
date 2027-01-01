// Episode 4, scene 6: The stable. Jayden runs with James under his arm, and there is a rake. Then the garden: Jenner's own arm. 1757, five children in the straw
const E=require('./ep3'),{cam,cl,mix,sm,sin,cos,K:T,put}=E,S=require('./stage'),S3=require('./set3'),{lit}=require('./light');
const PG=require('./places/garden'),GW=PG.wide(),GC=PG.close(),H=require('./places/hut').hut(),ST=require('./places/field').stable();
const {jayCarry,jayCarryAt}=require('./people/jaycarry'),{jayRest}=require('./people/jayrest'),{jamesStool}=require('./people/jamesstool'),{jamesBarrow}=require('./people/jamesbarrow'),{jenner2}=require('./people/jenner2'),{jennerSleeve}=require('./people/jennersleeve'),{mateStand}=require('./people/matestand'),{wr}=require('./wr'),{des}=require('./people/desstand'),{stable5,life}=require('./people/stable5');
const jc=jayCarry(),jay=jayRest(),js=jamesStool(),jb=jamesBarrow(),j2=jenner2(),jl=jennerSleeve(),ms=mateStand(),dz=des(),k5=stable5();
const END=48.96,X=E.cast('J6',{jay,mate:ms,jenner:jl,james:jb,des:dz},{lipk:1.45,gz:{jay:{jenner:[.95,-.15],james:[-.95,.5],mate:[-1,-.15],des:[-1,-.2],rest:[.9,0]},mate:{jenner:[.95,.1],jay:[.9,.1],des:[-.6,0],james:[.2,.8],rest:[.8,.2]},jenner:{jay:[.95,.15],james:[.95,.5],des:[.95,-.1],rest:[.7,.4]},james:{jay:[.75,-.7],jenner:[.95,-.35],des:[-.3,-.8],rest:[.8,-.2]},des:{jenner:[.95,.15],jay:[.9,.1],james:[.3,.8],rest:[.8,.2]}}}),V=X.V;
//          1 he runs 2 a rake 3 he's eight 4 the coat comes off 4b the scar 5 his arm 6 what we do 7 nearly? 8 the stable 9 like horses 10 did anyone ask you 11 warm milk 12 if this works 13 what if it doesn't
const CUT=[0,1.74,5.74,9.96,11.48,13.62,16.62,22.76,24.90,31.14,34.16,38.96,41.96,45.66],shot=t=>{let i=0;while(i+1<CUT.length&&t>=CUT[i+1]-1e-6)i++;return i;};
const gsh=(c,x,y,rx,ry=rx*.16,a=.34)=>S3.shade(c,x,y,rx,ry,a,'30,70,24'),hsh=(c,x,y,rx,ry=rx*.16,a=.34)=>S3.shade(c,x,y,rx,ry,a,'92,40,22');
// ------------------------------------------------ 1. up the garden, fast
function s1(c,t){const CM=[900,560,1.16],Y0=790,m=GW.size(Y0)/1.75;cam(c,...CM);GW.back(c,t,{tree:false});const a=jayCarryAt(t,{t0:-.12,x0:1930,m,rate:2.6,dir:-1});gsh(c,a.x-6,Y0+3,62,8,.26);
 lit(c,GW.light,x=>{cam(x,...CM);put(x,jc,{k:a.k,jay:{face:{worry:.6}},james:{face:{smile:.35,brow:.3},head:2*sin(t*17)}},{x:a.x,y:Y0,m,dir:-1});});cam(c,...CM);GW.A.tree?GW.A.tree(c,t):GW.tree&&GW.tree(c,t);GW.front(c,t);}
// ------------------------------------------------ 2. a rake
const SUN=[[[1920,300,'rgba(255,236,170,.16)'],[300,700,'rgba(70,24,40,.13)']]],hm=y=>H.size(y)/1.75;
function s2(c,t){const CM=[842,566,1.36],br=(1-sm(t,3.2,5))*sin(t*9);cam(c,...CM);H.back(c,t,{door:1,behind:'rake'});S3.poly(c,[[1424,866],[1700,866],[1330,1080],[860,1080]],'rgba(255,226,150,.28)');
 hsh(c,420,950,26,5);hsh(c,562,950,26,5);hsh(c,500,938,24,4,.26);hsh(c,690-46,931,42,7);hsh(c,690+44,925,42,7);hsh(c,1216,951,40,7);hsh(c,1262,943,38,6);
 lit(c,SUN,x=>{cam(x,...CM);
  put(x,ms,X.p('mate',t,{pose:'hang',eyes:[[0,[.95,.1]],[2.2,'jay'],[3.45,[.9,.05]],[4.2,'jay'],[5.35,[.9,.1]]],head:-1+3*sm(t,5.3,5.5),lv:{bloom:.4*sm(t,3.5,3.9)*(1-sm(t,5.2,5.5)),droop:.3*sm(t,5.3,5.6)}}),{x:690,y:932,m:hm(932)});
  put(x,js,X.p('james',t,{pose:'lap',look:'up',leg:{N:4*sin(t*2.15),F:-3.4*sin(t*2.15+.5)},eyes:[[0,[.95,-.15]],[3.4,[.6,-.7]],[5.0,[.95,-.2]]],face:{smile:.35,brow:.25},head:1.2*sin(t*8.2)*sm(t,2.3,2.5)*(1-sm(t,4.2,4.5))}),{x:482,y:950,m:hm(950)});
  put(x,jay,X.p('jay',t,{pose:'rest',foot:{},eyes:[[0,[.95,.15]],[2.75,[.95,-.1]],[3.3,[.95,-.15]],[4.55,[.95,.2]],[5.0,[.95,-.15]]],chest:1.5*br-1.5*sm(t,2.0,2.2),x:5*sin(t*.7),y:2+2*br,head:-2+3*sm(t,4.5,4.75)*(1-sm(t,4.95,5.15)),face:{worry:.9,brow:.35,open:.14*Math.max(0,br)*(1-X.on('jay',t))}}),{x:1236,y:952,m:hm(952),dir:-1});});cam(c,...CM);H.table(c);H.front(c,t);}
// ------------------------------------------------ the garden, close: who stands where
const gm=y=>GC.size(y)/1.75,BA={x:430,y:972},JA={x:866,y:1000},JE={x:1392,y:1004},DE={x:252,y:716},MA={x:572,y:726};
function garden(c,t,CM,draw,o={}){cam(c,...CM);GC.back(c,t,{});
 gsh(c,DE.x-26,DE.y-2,34,6);gsh(c,DE.x+34,DE.y-8,34,6);gsh(c,MA.x-32,MA.y-2,32,6);gsh(c,MA.x+30,MA.y-7,32,6);gsh(c,BA.x-30,BA.y+6,250,20,.24);gsh(c,BA.x+228,BA.y+22,58,8);gsh(c,JA.x-20,JA.y-1,50,8);gsh(c,JA.x+44,JA.y-15,46,7);gsh(c,JE.x+20,JE.y-1,56,9);gsh(c,JE.x-46,JE.y-12,54,8);
 lit(c,GC.light,x=>{cam(x,...CM);draw(x);});cam(c,...CM);GC.front(c,t);}
const desG=(x,t,o={})=>put(x,dz,X.p('des',t,{pose:'hang',look:'hat',foot:{},...o}),{...DE,m:gm(DE.y)});
const mateG=(x,t,o={})=>put(x,ms,X.p('mate',t,{pose:'point',...o.lines===undefined&&!o.ik?{lines:5}:{},...o}),{...MA,m:gm(MA.y)});
const jamesG=(x,t,o={})=>put(x,jb,X.p('james',t,{pose:'knee',leg:{N:3*sin(t*1.1),F:-2.5*sin(t*1.3+1)},...o}),{...BA,m:gm(BA.y)});
const jayG=(x,t,o={})=>put(x,jay,X.p('jay',t,{pose:'rest',foot:{},x:3.5*sin(t*.63),...o}),{...JA,m:gm(JA.y)});
const jenG=(x,t,o={},P=jl)=>put(x,P,X.p('jenner',t,{pose:P===jl?'up':'hang',x:3*sin(t*.5+1),sway:.5*sin(t*.9),...o}),{...JE,m:gm(JE.y),dir:-1});
// ------------------------------------------------ 3. he's eight. so was I
const STOP=T(1,[[8.35,.5,0]]);
function s3(c,t){garden(c,t,[866,549,1.12],x=>{desG(x,t,{eyes:[[0,'jay'],[8.9,'jenner']],face:{worry:.3}});mateG(x,t,{eyes:[[0,'jay'],[8.9,'jenner']]});
 jamesG(x,t,{eyes:[[0,'jay'],[7.5,[.8,-.55]],[8.95,'jenner']],face:{smile:.3}});
 jayG(x,t,{to:'stop',u:STOP(t)*.999,eyes:[[0,'jenner'],[6.4,'james'],[6.95,'jenner']],chest:2*sm(t,7.05,7.3)*(1-sm(t,8.3,8.7)),head:-1,face:{worry:.5,brow:.1,smile:-.3}});
 jenG(x,t,{foot:{},eyes:[[0,'jay'],[6.9,'james'],[8.55,'jay']],head:2-3*sm(t,8.5,8.7),chest:1.5*sm(t,9.9,10.2),face:{smile:-.1,brow:.25*sm(t,7.3,7.6),worry:.3}},j2);});}
// ------------------------------------------------ 4. he takes off his good coat
function s4(c,t){garden(c,t,[662,458,1.45],x=>{desG(x,t,{eyes:[[0,'jenner'],[11.1,[.9,.3]]],face:{brow:.5*sm(t,10.3,10.5)}});mateG(x,t,{eyes:[[0,'jenner'],[10.9,[.9,.35]]],lv:{up:.25*sm(t,10.3,10.6)}});
 jamesG(x,t,{eyes:[[0,'jenner'],[10.55,[.95,.05]],[11.25,[.95,-.25]]],head:-2*sm(t,11.2,11.45),face:{smile:.15,brow:.45*sm(t,11.2,11.45)}});
 jayG(x,t,{eyes:[[0,[.95,-.15]],[10.5,[.9,.35]],[11.15,[.95,.0]]],head:-1+3*sm(t,10.45,10.7)*(1-sm(t,11.1,11.35)),chest:-1.2*sm(t,11.15,11.45),face:{worry:.45+.3*sm(t,11.15,11.4),brow:.35*sm(t,11.15,11.4),smile:-.3}});});}
// ------------------------------------------------ 5. an old round scar 6. it's what we do 7. nearly?
const s5a=(c,t)=>s5(c,t,[1352,374,2.95]);
function s5(c,t,CM=[1168,470,1.72]){const l=sm(t,12.62,12.92);garden(c,t,CM,x=>{jayG(x,t,{eyes:[[0,[.95,.02]],[13.4,'jenner'],[15.3,[.95,.05]],[16.1,'jenner']],head:-1,face:{worry:.6,smile:-.3,brow:.2}});
 jenG(x,t,{look:'self',lookTo:'front',lu:l,eyes:[[0,[-.2,1]],[12.7,'jay'],[14.9,[-.1,.9]],[15.9,'jay']],head:-4*l+3*sm(t,14.85,15.05)*(1-sm(t,15.8,16)),face:{lid:.95*Math.exp(-Math.pow((t-12.77)/.07,2)),smile:-.05,worry:.2}});});}
function s6(c,t){garden(c,t,[866,549,1.12],x=>{desG(x,t,{eyes:[[0,'jenner'],[20.4,[.9,.3]],[21.2,'jenner']],head:1+2*Math.sin(cl((t-19.1)/.8)*Math.PI),face:{worry:.35}});mateG(x,t,{...wr(t,17.0,20,5),eyes:[[0,[.6,.95]],[20.1,'jenner'],[22.4,[.6,.95]]]});
 jamesG(x,t,{eyes:[[0,'jenner'],[18.2,[.7,.6]],[19.6,'jenner'],[21.8,'jay']],head:3*sm(t,18.1,18.4)*(1-sm(t,19.5,19.8)),face:{smile:.1}});
 jayG(x,t,{eyes:[[0,'jenner'],[18.4,'james'],[19.3,'jenner']],head:-1+2*sm(t,18.35,18.6)*(1-sm(t,19.25,19.5)),chest:-1.5*sm(t,21.5,21.9),face:{worry:.6,smile:-.35,brow:.2+.4*sm(t,22.1,22.4)}});
 jenG(x,t,{look:'front',eyes:[[0,'jay'],[18.1,'james'],[19.5,'jay'],[21.1,[.6,.7]]],head:-4+2*sm(t,21.0,21.3),arm:{N:{u:4*X.on('jenner',t)*sin(t*1.9),f:3*X.on('jenner',t)*sin(t*2.3)}},face:{worry:.25,smile:-.05}});});}
const OP=T(0,[[22.84,.34,1],[24.0,.45,0],[34.62,.4,1],[35.95,.5,0]]);
function s7(c,t){garden(c,t,[1142,452,1.9],x=>{jayG(x,t,{to:'open',u:.999*OP(t),eyes:[[0,'jenner']],chest:2*sm(t,22.85,23.1),head:-2*sm(t,22.85,23.05),face:{worry:.5,brow:.5,smile:-.3}});
 jenG(x,t,{look:'front',eyes:[[0,'jay'],[23.85,[.75,.75]],[24.5,[.3,.95]]],head:-4+6*sm(t,23.8,24.2),chest:1*sm(t,23.9,24.4),y:3*sm(t,23.9,24.5),face:{worry:.5*sm(t,23.3,23.8),smile:-.25,lid:.22*sm(t,23.8,24.2)}});});}
// ------------------------------------------------ 8, 9. the stable
function stable(c,t,CM,look){cam(c,...CM);ST.back(c,t,{});S3.shade(c,896,938,300,20,.4,'8,16,50');const Y0=962;put(c,k5,life(t,{look}),{x:896,y:Y0,m:ST.size(Y0)/1.75*1.12});ST.front(c,t,{});}
const s8=(c,t)=>stable(c,t,[880,600,1.22],99),s9=(c,t)=>stable(c,t,[896,800,2.55],32.2);
// ------------------------------------------------ 10. did anyone ask you?
const DN=T(0,[[35.95,.42,1]]),RO=T(150,[[36.35,.62,62,.95]]);
function s10(c,t){const k=DN(t);garden(c,t,[1152,500,1.58],x=>{jayG(x,t,{to:'open',u:.999*OP(t),eyes:[[0,'jenner'],[36.3,[.95,.15]],[37.2,'jenner']],chest:1.6*sm(t,34.5,34.8)*(1-sm(t,36,36.5)),head:-1.5,face:{worry:.7,brow:.2,smile:-.25}});
 jenG(x,t,{pose:'up',to:'down',u:k*.999,roll:RO(t),look:'front',eyes:[[0,'jay'],[35.85,[-.1,.9]],[37.0,[.5,.8]],[38.35,'jay']],head:-4+5*sm(t,35.8,36.1)-2*sm(t,38.3,38.6),face:{worry:.55,smile:-.25,lid:.14}});});}
const DNP={pose:'down',roll:62,look:'front'};
// ------------------------------------------------ 11. warm milk
function s11(c,t){garden(c,t,[866,549,1.12],x=>{desG(x,t,{to:'palm',u:T(0,[[39.15,.45,1],[40.75,.5,0]])(t),eyes:[[0,'jenner']],chest:1.5*sm(t,39.1,39.4),head:-2+2.5*Math.sin(cl((t-40.95)/.7)*Math.PI),face:{smile:.3,worry:.35,brow:.35}});mateG(x,t,{...wr(t,40.55,43,7),eyes:[[0,[-.7,-.1]],[40.5,[.6,.95]]]});
 jamesG(x,t,{eyes:[[0,[-.6,-.8]],[40.7,'jenner']],face:{smile:.3}});
 jayG(x,t,{eyes:[[0,'jenner'],[39.35,'des'],[40.8,'jenner']],head:-1+2*sm(t,39.4,39.6)*(1-sm(t,40.8,41)),face:{worry:.45,smile:-.1,brow:.35*sm(t,39.4,39.7)}});
 jenG(x,t,{...DNP,eyes:[[0,[.5,.8]],[39.4,'des'],[40.85,[.35,-.75]],[41.6,[.6,.6]]],head:-3-2*sm(t,40.8,41.1)*(1-sm(t,41.5,41.7)),face:{brow:.55*sm(t,39.4,39.7),worry:.35,smile:-.05+.2*sm(t,40.9,41.4)}});});}
// ------------------------------------------------ 12. if this works
function s12(c,t){garden(c,t,[1172,452,1.82],x=>{jayG(x,t,{eyes:[[0,'jenner'],[45.0,'james']],head:-1,face:{worry:.5,smile:-.2,brow:.15}});
 jenG(x,t,{...DNP,eyes:[[0,[.5,.7]],[42.5,'jay'],[43.7,[.2,.35]],[44.6,'jay']],head:-4+1.5*sm(t,43.6,43.9)*(1-sm(t,44.5,44.8)),chest:-1.5*sm(t,42.3,42.8),face:{worry:.35,smile:.05,brow:.3}});});}
// ------------------------------------------------ 13. what if it doesn't?
function s13(c,t){const q=sm(t,46.9,47.5);garden(c,t,[866,549,1.12],x=>{desG(x,t,{eyes:[[0,'jay'],[47.3,'jenner']],still:.6*q,face:{worry:.5}});mateG(x,t,{lines:8,eyes:[[0,'jay'],[47.2,'jenner']],still:.6*q});
 jamesG(x,t,{eyes:[[0,'jay'],[47.3,'jenner']],leg:{N:3*sin(t*1.1)*(1-q),F:-2.5*sin(t*1.3+1)*(1-q)},still:.5*q,face:{smile:.1*(1-q)}});
 jayG(x,t,{eyes:[[0,[.9,.1]],[45.9,'jenner']],head:-1,face:{worry:.8,brow:.25,smile:-.35}});
 jenG(x,t,{...DNP,eyes:[[0,'jay'],[47.2,'james']],head:-3+2.5*sm(t,47.2,47.6),still:.5*q,face:{worry:.6,smile:-.3,brow:.1}});});}
const SH=[s1,s2,s3,s4,s5a,s5,s6,s7,s8,s9,s10,s11,s12,s13];
function frame(c,t){SH[shot(t)](c,t);}
module.exports={frame,END,wav:V.wav,CUT};if(require.main===module)S.run(module.exports);
