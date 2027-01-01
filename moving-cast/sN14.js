// Episode 4, scene 14: The last one. The school hall, late. She kept one. She puts it down, brings her chair round to his side, and asks him. Then he signs for himself
const E=require('./ep3'),{cam,cl,mix,sm,sin,cos,K:T,put}=E,S=require('./stage'),S3=require('./set3'),{lit}=require('./light'),N=require('./n14things'),T4=require('./things4'),F4=require('./form4');
const P4=require('./places/hall4'),H=P4.hall('late'),TB=P4.table('late'),OUT=P4.outside();
const {jaySleeve,jaySleeveWalk}=require('./people/jaysleeve'),{jaySign}=require('./people/jaysign'),{jab3}=require('./people/jab3'),{moalaDesk}=require('./people/moaladesk'),{moalaForm}=require('./people/moalaform'),{moalaStand}=require('./people/moalastand'),{tilly}=require('./people/tilly');
const js=jaySleeve(),sg=jaySign(),j3=jab3(),md=moalaDesk(),mf=moalaForm(),ms=moalaStand(),ty=tilly();
const END=30.27,X=E.cast('J14',{moala:mf,jay:js,tilly:ty},{lipk:1.45,gz:{moala:{jay:[.95,.05],rest:[.5,.8]},jay:{moala:[.95,.05],rest:[.9,.1]},tilly:{jay:[.95,.1],moala:[.95,.05],rest:[.9,.1]}}}),V=X.V;
//          1 he comes in 2 an hour, nine weeks 3 the esky 4 she reads 5 turnips, and the other side 6 the needle goes down, the chair comes round 7 do you want it 8 the hall is very quiet 9 will it hurt 10 he signs 11 there's a hand 12 every galah
const CUT=[0,1.92,7.45,9.10,10.60,13.10,15.42,19.05,20.60,22.90,24.40,26.27],shot=t=>{let i=0;while(i+1<CUT.length&&t>=CUT[i+1]-1e-6)i++;return i;};
const hm=y=>H.size(y)/1.75,tm=y=>TB.size(y)/1.75,sh=(c,x,y,rx,ry=rx*.16,a=.36)=>S3.shade(c,x,y,rx,ry,a,'74,18,4');
const sw=(t,i)=>2.8*sin(t*(.55+.05*i)+i*1.9);
// ------------------------------------------------ 1. he walks in. Tilly is by the door with her bag
const TD={x:262,y:800},WK={m:hm(930)},W1=jaySleeveWalk({t0:-.9,x0:330,m:WK.m,n:7,rate:2.15,step:.29});
function s1(c,t){const CM=[720,600,1.34],a=W1(t);cam(c,...CM);H.back(c,t);sh(c,TD.x-8,TD.y-1,24,4.5);sh(c,TD.x+26,TD.y-8,26,4.5);sh(c,a.x+14,929,62,9);
 lit(c,H.light,x=>{cam(x,...CM);put(x,ty,X.p('tilly',t,{pose:'bag',eyes:[[0,[.95,.0]]],head:-1+2*sm(t,.3,.9),x:sw(t,2),foot:{},plait:2*sin(t*.9),bag:.6*sin(t*.8),face:{smile:.15,brow:.3*sm(t,.2,.5)}}),{...TD,m:hm(TD.y)});
  const q=X.p('jay',t,{pose:'stand',eyes:[[0,[.95,.05]]],face:{worry:.25,smile:-.1}});put(x,js,{...q,...a.p,chest:(q.chest||0)+a.p.chest,head:(q.head||0)+a.p.head-1},{x:a.x,y:930,m:WK.m});});cam(c,...CM);H.front(c,t);}
// ------------------------------------------------ the table, she behind it, he in front of it
const MAT={x:1236,y:1012,m:tm(1012)},JY={x:626,y:1066,m:tm(1066)},EK=[1398,786,112],TR=[930,792,118];
const things=(c,o={})=>{N.esky(c,...EK);if(o.tray!==false){N.tray(c,...TR);if(o.needle)N.syringe(c,TR[0]-4,TR[1]-10,74,-3,{lw:1.7});N.trayFront(c,...TR);}};
function table(c,t,CM,who,mp,jay,o={}){cam(c,...CM);TB.back(c,t,{chair:false});sh(c,MAT.x+10,MAT.y-4,150,13);let T_,s_;const p=X.p('moala',t,mp);lit(c,TB.light,x=>{cam(x,...CM);const a=E.at(who,MAT);T_=a.T;s_=a.s;who.draw(x,p,T_,s_);});cam(c,...CM);TB.table(c);if(o.under)o.under(c);things(c);
 lit(c,TB.light,x=>{cam(x,...CM);if(who===md)who.over(x,p,T_,s_);});cam(c,...CM);const q=jay(t);sh(c,q.x-20,JY.y-1,34,6);sh(c,q.x+28,JY.y-7,34,6);lit(c,TB.light,x=>{cam(x,...CM);put(x,js,q.p,{...JY,x:q.x});});cam(c,...CM);S3.motes(c,t,{n:22,x0:160,x1:1760,y0:140,y1:1000,a:.55,col:'255,226,130'});}
// ------------------------------------------------ 2. she wipes the table. he stops in front of it. an hour. nine weeks
const n2=3,w2=jaySleeveWalk({t0:0,x0:0,m:JY.m,n:n2,rate:2.1,step:.27}),W2=jaySleeveWalk({t0:2.86-w2.t1,x0:JY.x-w2.x1,m:JY.m,n:n2,rate:2.1,step:.27});
function s2(c,t){const wp=1-sm(t,2.25,2.62),wx=46*sin((t-1.9)*8.2)*wp;table(c,t,[932,724,1.50],md,{pose:'desk',eyes:[[0,[.35,1]],[2.30,'jay'],[6.9,[.9,.5]]],head:3*(1-sm(t,2.35,2.7))-1-3*sm(t,5.25,5.6)*(1-sm(t,6.9,7.2)),chest:1.2*(1-sm(t,2.4,2.8))-1.8*sm(t,5.2,5.7),arm:{N:{x:wx-34*wp,y:3*wp*Math.abs(cos((t-1.9)*8.2))}},face:{smile:.15,brow:.35*sm(t,2.3,2.5)*(1-sm(t,3.9,4.2))+.3*sm(t,5.2,5.5),worry:.15*sm(t,5.3,5.6)}},
 t=>{const a=W2(t),q=X.p('jay',t,{pose:'stand',eyes:[[0,'moala'],[4.95,[.8,.6]],[5.95,'moala'],[6.95,[.45,1]],[7.3,'moala']],head:-1+3*sm(t,4.9,5.2)*(1-sm(t,5.9,6.2))+4*sm(t,6.9,7.15),face:{worry:.3+.3*sm(t,6.9,7.1),brow:.15+.2*sm(t,3.9,4.1)*(1-sm(t,5,5.4)),smile:-.1}});const k=sm(t,2.8,3.3);return{x:a.x,p:{...q,...a.p,x:sw(t,1)*k,chest:(q.chest||0)+a.p.chest,head:(q.head||0)+a.p.head,arm:{N:{u:q.arm.N.u+a.p.arm.N.u,f:q.arm.N.f+a.p.arm.N.f},F:{u:q.arm.F.u+a.p.arm.F.u+3*X.on('jay',t),f:q.arm.F.f+a.p.arm.F.f-8*X.on('jay',t)}}}};},
 {under:x=>{const a=E.at(md,MAT).T([520+(wx-34*wp),800]);x.save();x.translate(a[0],a[1]-6);N.P(x,'#9fc4d6',2.2,()=>{x.moveTo(-44,-6);x.bezierCurveTo(-30,-16,10,-14,34,-10);x.bezierCurveTo(50,-4,44,8,26,9);x.bezierCurveTo(0,14,-34,12,-44,-6);x.closePath();});N.P(x,null,1.4,()=>{x.moveTo(-30,0);x.quadraticCurveTo(-10,-6,8,2);},'#5f8ba0');x.restore();}});}
// ------------------------------------------------ 3. there's one left
const LID=T(.06,[[7.46,.78,1,.95]]);
const s3=(c,t)=>N.inside(c,t,LID(t));
// ------------------------------------------------ 4. he has given her the form
const GIV=T(1,[[9.18,.5,0]]);
function s4(c,t){const g=GIV(t),tug=Math.sin(Math.PI*cl((t-9.16)/.34));table(c,t,[966,668,2.06],mf,{pose:'read',look:'down',hold:{x:-22*g,y:10*g-7*tug,a:-2*g},eyes:[[0,[.5,.75]],[9.9,[.2,.6]],[10.3,[.6,.85]]],head:-1+2*sm(t,9.3,9.7),face:{smile:-.1,worry:.2,brow:.25*sm(t,9.2,9.5)}},
 t=>({x:JY.x,p:X.p('jay',t,{pose:'stand',foot:{},x:sw(t,1)+8*g,chest:2.2*g,eyes:[[0,[.95,.25]],[9.75,'moala'],[10.35,[.85,.5]]],head:-1+1.5*g,arm:{F:{u:-16*g,f:-44*g}},face:{worry:.45,smile:-.15,brow:.2}})}));}
// ------------------------------------------------ 5. what it says, and what is on the other side
const TU=(()=>{const L={T:[[[0,0],[1,0]],[[.5,0],[.5,1]]],U:[[[0,0],[.02,.7],[.25,1],[.6,1],[.85,.72],[.88,0]]],R:[[[0,1],[0,0],[.6,.02],[.8,.25],[.6,.48],[0,.52]],[[.3,.52],[.85,1]]],N:[[[0,1],[0,0],[.85,1],[.85,0]]],I:[[[.2,0],[.2,1]]],P:[[[0,1],[0,0],[.6,.02],[.82,.27],[.6,.54],[0,.56]]],S:[[[.8,.1],[.5,0],[.12,.1],[.08,.34],[.45,.5],[.8,.66],[.74,.92],[.4,1],[0,.9]]]},o=[];[['T',0],['U',1.28],['R',2.5],['N',3.66],['I',4.86],['P',5.5],['S',6.68]].forEach(([l,x],i)=>L[l].forEach(q=>o.push(q.map(([a,b])=>[470+(x+a)*120+6*b,706+b*166+(i%2?8:-6)-x*6]))));return o;})();
const WOOD='#d4660f',{createCanvas}=require('@napi-rs/canvas');let OC=null;
const BAND=c=>S3.poly(c,[[1500,0],[1920,0],[1920,1080],[1180,1080]],'rgba(255,196,60,.13)');
function wood(c){c.setTransform(1,0,0,1,0,0);c.fillStyle=WOOD;c.fillRect(0,0,1920,1080);c.strokeStyle='rgba(110,40,6,.5)';c.lineWidth=5;for(const y of[150,420,690,960]){c.beginPath();c.moveTo(0,y+14);c.lineTo(1920,y-10);c.stroke();}BAND(c);}
const SIDE=[[196,44],[620,26],[1130,36],[1718,8],[1744,540],[1760,1100],[150,1100],[176,560]];
function side(c,front,more){if(front)F4.page(c,{floor:WOOD});else F4.page(c,{floor:WOOD,front:false,line:1,line2:1,cow:1});if(front){c.save();c.translate(322,620);c.rotate(-.014);c.fillStyle='#4a4a52';c.font='bold 62px "DejaVu Sans"';c.fillText('Any allergies?',0,0);c.restore();F4.L(c,[[430,912],[1400,890]],5,'#8b8378');TU.forEach(q=>F4.L(c,q,16,F4.PENCIL));}BAND(c);if(more)more(c);}
function s5(c,t){const u=sm(t,11.56,12.14),k=cos(Math.PI*u),front=u<.5;if(u<=0||u>=1){side(c,front);return;}
 if(!OC)OC=createCanvas(1920,1080);const o=OC.getContext('2d');side(o,front);wood(c);const q=Math.max(.02,Math.abs(k)),up=46*Math.sin(Math.PI*u),z=1+.05*Math.sin(Math.PI*u);S3.poly(c,SIDE.map(([x,y])=>[955+(x-955)*q+20+up*.6,y+26+up*.7]),'rgba(40,16,12,.32)');
 c.save();c.translate(955,540);c.transform(q*z,(front?-.05:.05)*Math.sin(Math.PI*u),0,z,0,-up);c.translate(-955,-540);c.beginPath();SIDE.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();c.save();c.clip();c.drawImage(OC,0,0);c.fillStyle=`rgba(90,40,10,${.22*(1-q)})`;c.fillRect(0,0,1920,1100);c.restore();c.strokeStyle=N.INK;c.lineWidth=9;c.lineJoin='round';c.stroke();c.restore();}
// ------------------------------------------------ his side of the table: he sits at its end, she in front of it
// the table without the small nibs of the floor lines on its left leg (his leg is behind it)
const tableC=c=>{c.save();c.beginPath();c.rect(-3000,-3000,8000,8000);c.rect(466,812,14.6,240);c.clip('evenodd');TB.table(c);c.restore();};
const SG={x:404,y:1016,m:tm(1016)},MS={x:764,y:1072,m:tm(1072)},SHEET=[[548,772],[640,770],[662,800],[552,803]];
const sgShade=c=>{sh(c,300,988,24,4.5);sh(c,356,1007,24,4.5);sh(c,444,985,20,4);sh(c,408,1016,34,6);sh(c,472,1003,32,6);};
const msShade=c=>{sh(c,MS.x-26,MS.y+2,40,6.5);sh(c,MS.x+34,MS.y-2,40,6.5);sh(c,MS.x+80,MS.y-12,22,4.5);sh(c,MS.x+124,MS.y-36,22,4.5);sh(c,MS.x-96,MS.y-24,20,4);};
function sitting(x,CM,p,o={}){const k=c=>{cam(c,...CM);tableC(c);things(c,{needle:o.needle!==false});N.sheet(c,SHEET,{lw:2,pw:1.3});};put(x,sg,{...p,pencil:false,table:()=>{k(x);}},SG);}
// ------------------------------------------------ 6. the needle goes down. the chair comes round
const s_=MS.m/ms.mu,MX=MS.x+30,OFF=[348,0],FEET={F:[[13.86,14.20,348,176],[14.50,14.82,176,0]],N:[[14.18,14.52,348,64],[14.80,15.06,64,0]]};
const ft=(k,t)=>{let x=348,l=0,a=0;for(const [t0,t1,x0,x1]of FEET[k]){if(t<t0)break;const u=cl((t-t0)/(t1-t0));x=mix(x0,x1,u*u*(3-2*u));l=Math.sin(Math.PI*u);a=u<.5?-16*Math.sin(Math.PI*u*2)*.8:8*Math.sin(Math.PI*(u*2-1));if(u>=1){l=0;a=0;}}return[x,l,a];};
function s6(c,t){const CM=[700,906,3.10],bx=348*(1-sm(t,13.78,14.98)),dn=sm(t,14.86,15.10),l=30*(1-dn)+2.5*Math.sin(Math.PI*cl((t-14)/.9)*3)*(1-dn),lean=3*(1-dn)*Math.sin(t*9);cam(c,...CM);TB.back(c,t,{chair:false});sgShade(c);
 lit(c,TB.light,x=>{cam(x,...CM);sitting(x,CM,X.p('jay',t,{eyes:[[0,[.9,.1]]],still:.4}),{needle:false});});
 cam(c,...CM);
 // her hand lays it in the tray and goes
 const go=sm(t,13.50,13.86),dw=1-sm(t,13.06,13.30),hx=250*go,hy=-26*dw-50*Math.sin(Math.PI*cl(go*.5))-60*go;N.syringe(c,TR[0]-4,TR[1]-10-16*dw,74,-3,{lw:1.7});lit(c,TB.light,x=>{cam(x,...CM);const k=.345,ox=TR[0]+22+hx,oy=TR[1]-12+hy;md.set(x,([a,b])=>{const r=S.rot([a,b],[430,790],-15*go-4);return[ox+(r[0]-430)*k,oy+(r[1]-786)*k];},k);md.within([[380,600],[700,690],[1500,690],[1500,1000],[380,1000]],(a,b)=>[a,b],()=>md.part('armN',(a,b)=>[a,b]));});cam(c,...CM);N.trayFront(c,...TR);
 if(t>13.74){const cx=MS.x+bx,F=ft('F',t),Nn=ft('N',t);sh(c,MX+Nn[0]+52,MS.y-1,40*(1-.4*Nn[1]),6.5,.36*(1-.4*Nn[1]));sh(c,MX+F[0]-26,MS.y-12,40*(1-.4*F[1]),6.5,.36*(1-.4*F[1]));for(const [a,b]of[[80,-12],[124,-36],[-96,-24]])sh(c,cx+a,MS.y+b,22,4.5,.18+.18*dn);
  lit(c,TB.light,x=>{cam(x,...CM);const mp={pose:'knock',breath:.5,x:bx/s_,y:6+8*Math.abs(Math.sin((t-13.86)*9.6))*(1-dn),foot:{F:[F[0]/s_,-46*F[1],F[2]],N:[Nn[0]/s_,-46*Nn[1],Nn[2]]},arm:{N:{x:(118-(MX-MS.x)-82)/s_+46,y:-(64+l)/s_}},face:{}};const mAt={x:MX,y:MS.y,m:MS.m};put(x,ms,mp,mAt);
   N.chair(x,mf,([a,b])=>{const r=S.rot([a,b],[800,520],lean);return[cx+(r[0]-mf.g.mid)*MS.m/mf.mu,MS.y-l+(r[1]-mf.g.sole)*MS.m/mf.mu];},MS.m/mf.mu);
   x.save();x.beginPath();x.rect(cx+98,690,60,82-l);x.clip();put(x,ms,mp,mAt);x.restore();});}
 cam(c,...CM);S3.motes(c,t,{n:22,x0:160,x1:1760,y0:140,y1:1000,a:.55,col:'255,226,130'});}
// ------------------------------------------------ 7, 8, 9. do you want it
const TL={x:168,y:904},PEN=T(0,[[18.42,.55,1,.9]]);
function side2(c,t,CM,jp,mp,tp){cam(c,...CM);TB.back(c,t,{chair:false});if(tp){sh(c,TL.x-8,TL.y-1,30,5);sh(c,TL.x+30,TL.y-9,32,5);}if(tp)lit(c,TB.light,x=>{cam(x,...CM);put(x,ty,X.p('tilly',t,{pose:'bag',foot:{},x:sw(t,2),bag:.5*sin(t*.8),plait:1.5*sin(t*.9),...tp}),{...TL,m:tm(TL.y)});});cam(c,...CM);sgShade(c);msShade(c);
 lit(c,TB.light,x=>{cam(x,...CM);sitting(x,CM,X.p('jay',t,jp));put(x,mf,X.p('moala',t,{pose:'pencil',look:'up',...mp}),MS);});cam(c,...CM);S3.motes(c,t,{n:22,x0:160,x1:1760,y0:140,y1:1000,a:.55,col:'255,226,130'});}
const TILLY={eyes:[[0,[.95,.1]]],face:{smile:.05,worry:.2}};
const pen=t=>{const u=PEN(t);return{F:{x:74*(1-u),y:150*(1-u)}};};
function s7(c,t){side2(c,t,[622,768,2.20],{eyes:[[0,[1,-.3]],[16.5,[.6,.75]],[16.95,[1,-.3]],[18.5,[1,.1]]],head:-7+5*sm(t,16.45,16.75)*(1-sm(t,16.9,17.15))+1.5*sm(t,18.5,18.8),face:{smile:-.1,worry:.3+.35*sm(t,15.9,16.2),brow:.35*sm(t,15.9,16.15)*(1-sm(t,16.6,16.9))+.15}},
 {eyes:[[0,'jay'],[18.45,[.8,.5]],[18.95,'jay']],head:-1+1.2*sm(t,15.5,15.8),chest:1.2,arm:pen(t),face:{smile:.05,worry:.15,brow:.15}},null);}
function s8(c,t){side2(c,t,[824,620,1.18],{eyes:[[0,[1,.1]],[19.7,[.5,.85]]],head:-5+3*sm(t,19.7,20.0),still:.6,face:{smile:-.15,worry:.5}},{still:.6,arm:pen(t),eyes:[[0,'jay']],face:{smile:.05}},{still:.5,...TILLY,eyes:[[0,[.95,.1]],[19.9,[1,.2]]]});}
function s9(c,t){side2(c,t,[578,708,2.92],{eyes:[[0,[.5,.85]],[20.55,[1,-.3]],[22.2,[1,-.3]],[22.62,[1,.25]]],head:-4-3*sm(t,20.5,20.75)+3*sm(t,22.6,22.85),hy:3*sm(t,21.78,21.9)*(1-sm(t,21.95,22.1)),face:{smile:-.15+.1*sm(t,22.4,22.7),worry:.75-.3*sm(t,22.4,22.8),brow:.2}},{arm:pen(t),eyes:[[0,'jay']],head:-1+2.5*Math.sin(cl((t-22.1)/.7)*Math.PI),face:{smile:.1+.15*sm(t,22.1,22.5),brow:.1}},null);}
// ------------------------------------------------ 10. he signs
const NM=(()=>{const c=F4.curve,o=[];const A=(q,x,y,w,h)=>o.push(q.map(([a,b])=>[x+a*w,y+b*h]));const B=922;
 A(c([[.1,.02],[.95,0]],2),420,B-190,120,190);A(c([[.62,0],[.64,.6],[.5,.95],[.2,1],[0,.78]],8),420,B-190,120,190);A([[0,0],[.5,.4]],566,B-12,14,12);
 A([[0,1],[.06,0],[.5,.62],[.95,0],[1,1]],640,B-186,170,186);A(c([[.55,0],[.1,.2],[0,.6],[.4,1],[.9,.7],[.9,.25],[.5,.02]],7),842,B-112,104,112);A(c([[.85,.15],[.4,0],[0,.5],[.35,1],[.85,.6],[.9,.1],[.9,.8],[1.12,1]],7),980,B-112,104,112);A(c([[.3,0],[.28,.7],[.6,1]],7),1120,B-200,60,200);A(c([[.85,.15],[.4,0],[0,.5],[.35,1],[.85,.6],[.9,.1],[.9,.8],[1.2,1]],7),1196,B-112,104,112);return o.map(q=>q.map(([x,y])=>[x,y-(x-420)*.018-4]));})();
function s10(c,t){const u=cl((t-23.10)/.98),r=F4.partial(NM,u);F4.page(c,{floor:WOOD,front:false,line:1,line2:1,cow:1});r.out.forEach(q=>{if(u>0&&q.length>1)F4.L(c,q,12,F4.PENCIL);});S3.poly(c,[[1500,0],[1920,0],[1920,1080],[1180,1080]],'rgba(255,196,60,.13)');
 const a=NM[0][0],i=sm(t,22.84,23.08),off=sm(t,24.10,24.42),p=u<=0?[mix(a[0]+150,a[0],i),mix(a[1]+190,a[1],i)]:[r.tip[0]+330*off,r.tip[1]-26*r.up+140*off-24*Math.sin(Math.PI*off)];F4.hand(c,p[0]+1.5*sin(t*3),p[1]);}
// ------------------------------------------------ 11. there's a hand
const J3={x:640,y:1052,m:tm(1052)},NDL=T(1,[[25.55,.55,0,.95]]),SQ=T(0,[[24.72,.3,.6],[25.9,.22,1]]);
function s11(c,t){const CM=[632,778,2.04],q=SQ(t),pr=sm(t,25.95,26.15);cam(c,...CM);TB.back(c,t,{chair:false});TB.table(c);things(c,{needle:false});N.sheet(c,SHEET.map(([x,y])=>[x+560,y]),{lw:2,pw:1.3});sh(c,J3.x-30,J3.y-6,330,18);
 const br=(a,f)=>.5+.5*sin(t*f+a),bl=k=>sm(sin(t*1.7+k),.985,1);lit(c,TB.light,x=>{cam(x,...CM);put(x,j3,{hand:{x:0,y:-3*q,turn:-2.4*q},tilly:{breath:br(1,1.2),head:-1+2*sm(t,24.7,25.0)-1.5*pr,chest:.6,wince:.35*sm(t,25.7,25.95),plait:1.5*sin(t*1.1),arm:{N:{u:1*sin(t*.8)}},face:{gaze:t<25.3?[.95,-.05]:[.95,.25],lid:bl(0)}},
   jay:{breath:br(2,2.4),chest:-1.2*pr+.5*sin(t*.9),head:-2*pr+1.1*sin(t*2.1)*.6,hy:-3*pr,yell:0,face:{}},moala:{breath:br(0,1.1),needle:NDL(t),head:1.2*sm(t,25.3,25.7),chest:.5*sin(t*.5),face:{gaze:t<25.05?[-.95,-.05]:[-.6,.55],lid:bl(2),smile:.9-.5*sm(t,25.3,25.6)}}},J3);});cam(c,...CM);S3.motes(c,t,{n:18,x0:160,x1:1760,y0:140,y1:1000,a:.55,col:'255,226,130'});}
// ------------------------------------------------ 12. outside. a yell. every galah in Gumbowie
// the hall from outside in the same late gold as its windows from inside: its own sky, and what is blue in the daytime drawing turns
const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mx=(a,b,k)=>'#'+hx(a).map((v,i)=>Math.round(mix(v,hx(b)[i],k)).toString(16).padStart(2,'0')).join(''),MEMO={};
OUT.A.tint=h=>{if(h[0]!=='#')return h;if(MEMO[h])return MEMO[h];const [r,g,b]=hx(h),m=Math.max(r,g,b);return MEMO[h]=m<40?h:b>r+40&&g>r+30?mx(h,'#e8a63c',.86):b>r+10?mx(h,'#9a5a78',.45):mx(mx(h,'#ff9a2e',.12),'#7a2a10',.04);};
const Q6=require('./places/r6');
function late(c,t,o){const A=OUT.A;S3.sky(c,[[0,'#ffc65c'],[.55,'#ffd98a'],[1,'#fff0bf']],[-20,-20,1940,800]);c.fillStyle='#fff0bf';c.fillRect(-20,760,1960,260);S3.clouds(c,t,[[300,690,150,1.6],[1010,716,120,1.2]],-40,1960,'#ffe6a6');S3.clouds(c,t,[[420,150,330,3.4],[1180,320,230,2.4]],-60,1980,'#fff3cf');A.still(c,'land');OUT.leaves(c,t,o);Q6.tufts(c,t,[[262,1068,1.2],[700,1050,1.1],[1196,1062,1.3],[1092,982,.6],[1452,1018,.9],[846,990,.55]],['#f2b64e','#f7c458','#d8962e'],2.4);}
const YL=26.60,rn=S3.rnd;
const SIT=[];for(let i=0;i<13;i++){const u=.10+.80*(i+.35*rn(i,3))/13;SIT.push({x:mix(28,845,u),y:mix(527,648,u)+1,s:30+3*rn(i,4),d:rn(i,5)>.4?1:-1,i});}for(const [x,y,s,d]of[[560,1004,46,1],[642,1018,50,-1],[706,1000,45,1],[884,1036,54,-1],[1010,1012,48,1],[1086,1030,52,-1]])SIT.push({x,y,s,d,i:SIT.length});
const FLY=[];for(let i=0;i<120;i++){const a=rn(i,11),b=rn(i,12),big=i%9===0,tree=i%4!==0;FLY.push({i,x:tree?mix(1400,1940,a):mix(1270,1640,a),y:tree?mix(40,560,b):mix(560,720,b),t0:YL+.22+.75*rn(i,13)*rn(i,14)+(big?.25:0),vx:-(250+330*rn(i,15)),vy:-(90+250*rn(i,16)),s0:mix(26,58,rn(i,17)),g:big?mix(1.1,1.9,rn(i,18)):mix(-.05,.55,rn(i,18)),f:mix(4.4,5.8,rn(i,19)),ph:rn(i,20),front:big||rn(i,21)>.45,ov:!big&&i%7===3});}
SIT.forEach((q,j)=>FLY.push({i:200+j,x:q.x,y:q.y-q.s*.5,t0:YL+.16+.28*rn(j,23),vx:(q.x>800?-1:(rn(j,24)>.35?-1:1))*(210+200*rn(j,25)),vy:-(190+220*rn(j,26)),s0:q.s*1.15,g:mix(.1,.9,rn(j,27)),f:5.2,ph:rn(j,28),front:true,sit:true}));
function s12(c,t){const shake=sm(t,YL,YL+.10)*Math.exp(-Math.max(0,t-YL-.5)*1.5);c.setTransform(1,0,0,1,0,0);const CM=[960,540,1];cam(c,...CM);late(c,t,{shake});
 const birds=f=>FLY.filter(b=>t>=b.t0&&b.front===f).map(b=>{const u=t-b.t0,up=1-Math.exp(-u*3.2);return{b,u,x:b.x+b.vx*(u*.55+.45*u*up)+22*sin(u*2.1+b.i),y:b.y+b.vy*(u*.5+.5*up*.8)+14*sin(u*2.7+b.i*2)+10*u*u,s:b.s0*Math.max(.3,1+b.g*u)};}).sort((a,b)=>a.s-b.s).forEach(({b,u,x,y,s})=>{if(x<-s*1.3||x>1920+s*1.3||y<-s*1.3)return;T4.galah(c,x,y,s,u*b.f*mix(1.18,.94,cl(u/1.4))+b.ph,{a:(b.vx<0?1:1)*(mix(24,4,cl(u/.9))+5*sin(u*1.7+b.i)),dir:b.vx<0?1:-1,below:b.ov});});
 for(const q of SIT){const f=FLY[120+SIT.indexOf(q)];if(t<f.t0){const j=sm(t,YL+.02,YL+.12);S3.shade(c,q.x+3,q.y+1,q.s*.2,q.s*.045,q.y>900?.3:0,'110,30,14');N.perched(c,q.x,q.y-3*j,q.s,{dir:q.d,head:-10*j+6*sin(t*.8+q.i*2.1)*(1-j),lw:1.7});}}
 birds(false);cam(c,...CM);OUT.front(c,t,{shake});birds(true);
}
const SH=[s1,s2,s3,s4,s5,s6,s7,s8,s9,s10,s11,s12];
// time put in (ins in lips/talk.json): his name stands there to be read
const I1=17/24,I0=24.38;
function frame(c,u){const t=u<I0?u:u<I0+I1?I0:u-I1;SH[shot(t)](c,t);}
module.exports={frame,END:END+I1,wav:V.wav,CUT:CUT.map(q=>q>=I0?q+I1:q)};if(require.main===module)S.run(module.exports);
