// Things only scene 12 of Episode 3 needs, drawn in code in the style of the rest: the ambulance and its two horses, the terrier, the trolley, the pot, the hook of MRS BROWN, coins, curtain, and Mary's open hands in the dress of the laundry
const S=require('./stage'),E=require('./ep3'),C=require('./core');const {mix,cl,sm,rot,sin,cos}=S,{sp}=require('./twin'),{maryBust}=require('./people/marybust'),{porter}=require('./people/porter');const INK='#1a1512',PI=Math.PI;
// a small pen: everything in the thing's own units, W maps them. P: filled and lined, F: only filled, L: a line
const pen=(c,k=1,tint=v=>v,W=p=>p)=>{const path=(Q,o)=>{c.beginPath();Q.map(W).forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));if(!o)c.closePath();};const q={k,W,
 F:(Q,f)=>{path(Q);c.fillStyle=tint(f);c.fill();return q;},L:(Q,w=3.4,s=INK)=>{path(Q,1);c.strokeStyle=tint(s);c.lineWidth=w*k;c.lineCap=c.lineJoin='round';c.stroke();return q;},P:(Q,f,w=3.4)=>{path(Q);c.fillStyle=tint(f);c.fill();c.strokeStyle=tint(INK);c.lineWidth=w*k;c.lineJoin='round';c.stroke();return q;},
 E:(x,y,a,b,f,w=3.4,r=0)=>{const o=[];for(let i=0;i<40;i++){const u=i/20*PI;o.push(rot([x+a*cos(u),y+b*sin(u)],[x,y],r));}return w?q.P(o,f,w):q.F(o,f);},in:(Q,f)=>{c.save();path(Q);c.clip();f();c.restore();},with:V=>pen(c,k,tint,p=>W(V(p)))};return q;};
const ring=Q=>{const o=sp(Q.concat([Q[0],Q[1]]),7);return o.slice(0,o.length-7);};      // a closed soft outline through these points
// ---------------------------------------------------------------- a horse, standing, facing right. ground y 0, 300 units to the metre. p: {t, head (degrees), ears 0..1 back, eye [x,y], lid, tail, near}
const COAT={bay:['#a4582c','#7d3f1e','#33211b','#f3e6cf'],dark:['#5b3a2c','#43291f','#231815','#e9dcc6']};
function horse(q,p,col='bay'){const [A,B,M,Wh]=COAT[col],t=p.t||0,br=(p.breath||0)*2.5;
 const leg=(x,fr,far)=>{const f=far?B:A,s=far?'#5f2f16':B;if(fr){const O=ring([[x-30,-290],[x-27,-215],[x-17,-160],[x-14,-135],[x-12,-70],[x-15,-48],[x-10,-30],[x+22,-28],[x+13,-50],[x+13,-75],[x+19,-140],[x+22,-165],[x+31,-215],[x+36,-290]]);q.P(O,f);if(!far)q.F(ring([[x+12,-280],[x+14,-200],[x+10,-150],[x+6,-60],[x+10,-60],[x+17,-150],[x+28,-215],[x+33,-280]]),s);}
  else{const O=ring([[x-54,-330],[x-50,-270],[x-34,-215],[x-36,-178],[x-32,-150],[x-24,-75],[x-27,-48],[x-20,-30],[x+12,-28],[x+3,-50],[x+1,-78],[x-2,-150],[x+2,-180],[x+22,-220],[x+50,-275],[x+58,-330]]);q.P(O,f);if(!far)q.F(ring([[x+22,-310],[x+12,-240],[x-8,-190],[x-8,-120],[x-6,-60],[x-3,-60],[x-4,-150],[x,-180],[x+20,-222],[x+46,-280]]),s);}
  const a=fr?x:x-10;q.F(ring([[a-14,-74],[a-17,-48],[a-12,-30],[a+20,-28],[a+12,-50],[a+13,-74]]),far?'#cbbba0':Wh);q.L(sp([[a-14,-74],[a-17,-48],[a-12,-30]]),3.2).L(sp([[a+13,-74],[a+12,-50],[a+20,-28]]),3.2);q.P([[a-14,-30],[a+21,-30],[a+33,-2],[a+30,1],[a-17,1],[a-19,-3]],'#3a322e',3.2);};
 leg(150,true,true);leg(-118,false,true);
 // tail
 const w=p.tail||0,T=[[-196,-430],[-226+w*.3,-400],[-244+w*.7,-330],[-240+w,-250],[-222+w*1.2,-196],[-214+w*1.1,-240],[-206+w*.8,-300],[-204+w*.4,-360],[-184,-404]];q.P(ring(T),M);
 // neck and body
 const bd=q.with(([x,y])=>[x,y<-300?y-br*sm(y,-300,-460):y]);const BODY=ring([[232,-652],[196,-634],[150,-588],[108,-530],[72,-486],[24,-466],[-40,-460],[-104,-472],[-158,-466],[-198,-424],[-206,-364],[-186,-306],[-130,-262],[-50,-236],[40,-228],[104,-240],[158,-272],[190,-324],[200,-380],[206,-430],[226,-490],[262,-548],[286,-596],[276,-640]]);
 bd.P(BODY,A);bd.in(BODY,()=>{bd.F(ring([[-215,-330],[-120,-300],[-20,-276],[80,-278],[150,-318],[178,-380],[196,-460],[240,-540],[300,-560],[300,-200],[-215,-200]]),B);});
 // mane
 bd.P(ring([[262,-668],[222,-664],[176,-632],[126,-574],[86,-508],[92,-486],[112,-498],[120,-520],[132,-516],[146,-548],[160,-544],[172,-580],[190,-578],[202,-608],[222,-606],[236,-632]]),M);
 leg(108,true,false);leg(-160,false,false);bd.F(ring([[60,-300],[70,-250],[110,-262],[142,-290],[138,-320],[90,-330]]),A);bd.F(ring([[-212,-340],[-200,-390],[-150,-400],[-100,-360],[-104,-330],[-160,-318],[-206,-326]]),A);
 bd.L(sp([[-108,-330],[-112,-300],[-122,-276]]),2.8);bd.L(sp([[134,-330],[144,-306],[142,-282]]),2.8);
 // harness: collar, belt, strap along the side
 bd.P(ring([[92,-520],[120,-520],[176,-392],[192,-322],[176,-306],[160,-330],[136,-400]]),'#3b2c27');bd.L(sp([[106,-516],[146,-420],[172,-326]]),3,'#c79a45');bd.L([[-196,-352],[164,-352]],15);bd.L([[-196,-352],[164,-352]],8.4,'#4a352c');bd.L(sp([[-20,-462],[-14,-350],[-20,-236]]),17);bd.L(sp([[-20,-462],[-14,-350],[-20,-236]]),10,'#4a352c');for(const x of[-14,96])bd.E(x,-352,8,8,'#c79a45',2.6);
 // head
 const O=[252,-622],h=bd.with(z=>rot(z,O,p.head||0)),e=p.ears||0,ear=(x,y,a,f)=>{const g=h.with(z=>rot(z,[x,y],a-62*e));g.P(ring([[x-13,y+4],[x-15,y-26],[x-2,y-54],[x+10,y-24],[x+13,y+5]]),f);g.F(ring([[x-4,y-4],[x-5,y-24],[x+0,y-40],[x+5,y-20],[x+6,y-3]]),M);};
 ear(272,-656,16,B);const HD=ring([[232,-650],[262,-668],[296,-662],[322,-640],[356,-590],[388,-548],[400,-524],[394,-500],[374,-494],[356,-500],[330,-520],[298,-540],[266,-556],[240,-580],[230,-616]]);h.P(HD,A);h.in(HD,()=>{h.F(ring([[226,-600],[262,-570],[310,-552],[350,-520],[380,-510],[410,-516],[400,-480],[300,-500],[220,-540]]),B);h.F(ring([[300,-664],[322,-642],[352,-598],[386,-552],[410,-540],[410,-560],[380,-600],[340,-656]]),Wh);});h.L(HD.concat([HD[0]]),3.4);
 h.E(385,-522,5,7,'#2a1c18',0,24);h.L(sp([[394,-502],[376,-506],[362,-512]]),3);ear(246,-660,4,A);h.P(ring([[250,-676],[276,-682],[306,-664],[318,-640],[300,-646],[290,-636],[280,-648],[262,-650]]),M);
 h.L([[322,-638],[352,-508]],11);h.L([[322,-638],[352,-508]],5.6,'#4a352c');h.L([[258,-640],[284,-546]],11);h.L([[258,-640],[284,-546]],5.6,'#4a352c');h.L([[303,-536],[372,-566]],11);h.L([[303,-536],[372,-566]],5.6,'#4a352c');h.E(350,-514,8,8,'#c79a45',2.6);
 // the eye rolls back to look at the wagon
 const g=p.eye||[0,0],lid=cl(p.lid||0),EY=[306,-612];h.E(EY[0],EY[1],17,19*(1-.92*lid),'#fffdf8',3);if(lid<.7){h.in((()=>{const o=[];for(let i=0;i<30;i++){const u=i/15*PI;o.push([EY[0]+17*cos(u),EY[1]+19*(1-.92*lid)*sin(u)]);}return o;})(),()=>{h.E(EY[0]+8*g[0],EY[1]+8*g[1],8.6,10.4,'#17110f',0);h.E(EY[0]+8*g[0]-3,EY[1]+8*g[1]-4,2.8,3,'#ffffff',0);});}h.L(sp([[286,-622+10*lid],[296,-634+16*lid],[310,-636+17*lid],[324,-626+12*lid]]),4.4);
 q.nose=h.W([398,-520]);}
// ---------------------------------------------------------------- the ambulance, side view, driving to the right. ground y 0, 300 units to the metre. p: {t, a (rocks, degrees), y (bounces), press 0..1 (somebody sits down hard), glow}
function wheel(q,x,r,n,a){const y=-r;{const o=[];for(let i=0;i<=40;i++){const u=i/20*PI;o.push([x+(r-8)*cos(u),y+(r-8)*sin(u)]);}q.F(o,'rgba(40,44,74,.30)');}for(let i=0;i<n;i++){const u=a+i*2*PI/n,A=[x+cos(u)*20,y+sin(u)*20],B=[x+cos(u)*(r-9),y+sin(u)*(r-9)];q.L([A,B],11.5).L([A,B],5.4,'#7b4b30');}
 const R=z=>{const o=[];for(let i=0;i<=48;i++){const u=i/24*PI;o.push([x+z*cos(u),y+z*sin(u)]);}return o;};q.L(R(r-9),16).L(R(r-9),8.4,'#7b4b30');q.L(R(r-1.5),6,'#2a2523');q.E(x,y,23,23,'#7b4b30',3.4).E(x,y,10,10,'#c79a45',2.6);}
function wagon(q,p,ins,seat){const t=p.t||0,yb=p.y||0,ax=-60,ay=-190,B=q.with(z=>{const r=rot(z,[ax,ay],p.a||0);return[r[0],r[1]+yb];});
 // axle beam, springs: from the axle to the body, they give
 q.L([[-262,-150],[300,-118]],15).L([[-262,-150],[300,-118]],8,'#3b2c27');for(const [x,r]of[[-210,150],[236,118]]){const u=B.W([x-62,-196]),v=B.W([x+62,-196]),m=q.W([x,-r-10]),un=z=>z;void un;const bow=(a,b,cY)=>{const o=[];for(let i=0;i<=16;i++){const k=i/16;o.push([(1-k)*(1-k)*a[0]+2*k*(1-k)*((a[0]+b[0])/2)+k*k*b[0],(1-k)*(1-k)*a[1]+2*k*(1-k)*cY+k*k*b[1]]);}return o;};const raw=pen(q.c,q.k,q.tint);void raw;q.spring.push([bow(u,v,m[1]*2-(u[1]+v[1])/2),0]);}
 q.drawSprings();
 // the back step and the lamp
 B.P([[-392,-214],[-326,-214],[-326,-200],[-392,-200]],'#4b4a50');B.L([[-332,-206],[-332,-262]],9).L([[-332,-206],[-332,-262]],4,'#4b4a50');
 // floor beam, front of the box where the driver sits
 B.P([[-340,-222],[392,-222],[398,-206],[392,-192],[-340,-192]],'#23262c');
 if(seat)seat(B);
 const FR=ring([[226,-352],[250,-346],[300,-344],[352,-330],[392,-300],[414,-262],[404,-224],[380,-220],[300,-220],[228,-222]]);B.P([[222,-366],[330,-366],[352,-330],[404,-236],[404,-220],[222,-220]],'#39424c');B.F([[222,-250],[398,-250],[404,-236],[404,-222],[222,-222]],'#2a3139');void FR;B.L([[232,-356],[326,-356],[344,-326],[388,-248]],2.6,'#c79a45');
 // the big box
 const BX=[[-330,-606],[226,-606],[226,-220],[-330,-220]];B.P(BX,'#39424c');B.F([[-330,-284],[226,-284],[226,-222],[-330,-222]],'#2a3139');B.F([[-330,-604],[226,-604],[226,-586],[-330,-586]],'#262c33');const FRM=(a,b,c_,d,w,col)=>B.L([[a,b],[c_,b],[c_,d],[a,d],[a,b]],w,col);FRM(-312,-570,208,-300,2.8,'#c79a45');
 // the little window, light inside, shapes in it
 const WN=[[-52,-552],[124,-552],[124,-438],[-52,-438]];B.P(WN,'#f3c25a',5);B.in(WN,()=>ins&&ins(B));for(const x of[-23,6,36,65,95])B.L([[x,-552],[x,-438]],6.4).L([[x,-552],[x,-438]],2.4,'#4b4a50');FRM(-52,-552,124,-438,8);FRM(-52,-552,124,-438,3.6,'#6b4a33');
 B.text('AMBULANCE',-52,-352,66,'#e2bd6a');B.L([[-300,-324],[196,-324]],2.2,'#c79a45');
 // back door edge, hinges, handle
 B.L([[-292,-600],[-292,-224]],2.6);for(const y of[-540,-300])B.P([[-334,y-8],[-300,y-8],[-300,y+8],[-334,y+8]],'#4b4a50',2.6);
 // lantern on the back corner
 const sw=(p.swing||0),LN=B.with(z=>rot(z,[-352,-520],sw));B.L([[-330,-528],[-352,-528],[-352,-518]],5);LN.P([[-366,-506],[-338,-506],[-341,-458],[-363,-458]],'#ffd873',2.8);LN.P([[-370,-512],[-352,-528],[-334,-512],[-338,-504],[-366,-504]],'#4b4a50',2.8);LN.P([[-366,-460],[-338,-460],[-338,-450],[-366,-450]],'#4b4a50',2.8);q.lamp=LN.W([-352,-482]);
 // roof, bent, longer than the box, with snow on it
 const RF=sp([[-354,-606],[-350,-622],[-260,-640],[-60,-650],[120,-642],[232,-624],[258,-606]]);B.P(RF.concat([[258,-598],[-354,-598]]),'#23262c');
 const s=p.snow??1,SN=sp([[-352,-618],[-340,-634-8*s],[-262,-648-14*s],[-150,-660-12*s],[-20,-664-15*s],[80,-660-12*s],[170,-645-14*s],[232,-630-9*s],[254,-614]]);B.P(SN.concat(sp([[236,-616],[196,-624],[166,-636],[110,-638],[50,-650],[-60,-644],[-130,-650],[-240,-634],[-290,-636],[-336,-620]])),'#f4f7ff');
 wheel(q,-210,150,12,p.turn||.1);wheel(q,236,118,10,(p.turn||.1)*1.27);return B;}
// both horses, the pole between them, the wagon. (x,y) the ground under the back wheel, k pixels per unit
const drv=porter(),dcol={};for(const n of['torso','armF','armN'])for(const [k]of drv.D.parts[n].cols)dcol[k]=1;
const COATS=['#6b5446','#4d3b32'],lum=h=>[1,3,5].reduce((a,i)=>a+parseInt(h.slice(i,i+2),16),0);let DT=v=>v;
const dmap=(()=>{const L=Object.keys(dcol).filter(h=>h!=='#1a1512'&&!/^#ff/i.test(h)&&!/^#(f|e)[0-9a-f](9|a|b)/i.test(h)||/^#e[0-9a-f]c/i.test(h)).sort((a,b)=>lum(b)-lum(a)),M={};L.forEach((h,i)=>M[h]=COATS[Math.min(1,i)]);return M;})();
drv.g.legs=()=>{};const dpart=drv.part.bind(drv);drv.part=(n,W)=>{const o=drv.tint;drv.tint=v=>o(/^(torso|arm)/.test(n)&&dmap[v]||v);dpart(n,W);drv.tint=o;};
// drawn on the seat of the wagon B, his hips at (x,y); returns where his two fists are
function driver(c,B,k,p,x=322,y=-338,u=.353){const T=q=>B.W([(q[0]-430)*u+x,(q[1]-868)*u+y]);drv.tint=B.tint||(v=>v);drv.draw(c,{pose:'push',...p},T,u*k);const h=drv.head,g=pen(c,u*k,drv.tint,q=>T(h(q[0],q[1])));
 g.P(ring([[286,96],[300,56],[340,26],[400,12],[452,24],[482,60],[486,92],[440,84],[380,82],[330,100],[292,132],[262,134],[260,120]]),'#6e6a66',7);g.P(ring([[258,124],[282,108],[330,92],[336,104],[300,126],[270,136]]),'#4f4b49',7);g.P(sp([[300,60],[336,30],[400,14],[456,26],[478,52],[440,40],[396,34],[350,46],[312,68]]),'#f4f7ff',5);
 g.P(ring([[334,214],[352,200],[374,204],[398,196],[424,186],[416,204],[392,218],[366,224],[340,226]]),'#4a2f22',5);
 const b=pen(c,u*k,drv.tint,q=>T(drv.body(q[0],q[1])));b.P(ring([[392,300],[450,318],[506,296],[520,322],[470,356],[400,346],[378,322]]),'#a83a30',7);b.P(ring([[384,330],[352,346],[300,330],[262,350],[270,376],[316,366],[360,380],[398,356]]),'#a83a30',7);
 return[T(drv.held.N?drv.held.N(530,740):[530,740]),T(drv.held.F?drv.held.F(805,735):[805,735])];}
function ambulance(c,o,tint=v=>v){const {x,y,k,t}=o,W=p=>[x+(p[0]+210)*k,y+p[1]*k],q=pen(c,k,tint,W);q.c=c;q.tint=tint;q.spring=[];q.drawSprings=()=>{for(const [Q]of q.spring){const g=pen(c,k,tint);const mid=Q;g.L(mid,13).L(mid,6,'#55585f');const top=mid.map(([a,b])=>[a,2*mid[0][1]-b+ (mid[16][1]-mid[0][1])*0]);void top;}};
 const wt=(P,V)=>{P.text=(s,X,Y,z,f)=>{const a=P.W([X,Y]),b=P.W([X+100,Y]),r=Math.atan2(b[1]-a[1],b[0]-a[0]);c.save();c.translate(a[0],a[1]);c.rotate(r);c.font=z*k+'px FELLSC';c.textAlign='center';c.textBaseline='alphabetic';c.fillStyle=tint(f);c.fillText(s,0,0);c.restore();};void V;return P;};const ow=q.with;q.with=V=>{const r=wt(ow(V));const rw=r.with;r.with=U=>wt(rw(U));return r;};
 // shadow on the snow
 c.fillStyle='rgba(92,104,160,.34)';c.beginPath();c.ellipse(...W([330,4]),720*k,30*k,0,0,7);c.fill();
 const H=(dx,dy,z)=>{const g=pen(c,k*z,tint,p=>W([dx+p[0]*z,dy+p[1]*z]));g.c=c;return g;};const f=H(862,-30,.97),n=H(700,0,1);
 horse(f,o.far||{t},'dark');q.L([[300,-190],[560,-268],[860,-330]],14).L([[300,-190],[560,-268],[860,-330]],7,'#7b4b30');horse(n,o.near||{t},'bay');q.L([[320,-180],[430,-262],[506,-352]],10).L([[320,-180],[430,-262],[506,-352]],4.4,'#4a352c');
 let fist=null;const B=wagon(q,o.p,o.inside,b=>{b.tint=tint;fist=driver(c,b,k,o.drv||{});});o.fist=fist;
 // the reins, from the driver's fists to the horses' mouths
 if(o.fist){for(const [a,h]of[[o.fist[1],f],[o.fist[0],n]]){const b=h.W?0:0;void b;const e=h.nose,g=pen(c,k,tint),A=a,Q=[];for(let i=0;i<=14;i++){const u=i/14;Q.push([mix(A[0],e[0]-46*k,u),mix(A[1],e[1]+4*k,u)+34*k*4*u*(1-u)]);}g.L(Q,5.6).L(Q,2,'#4a352c');}}
 return{lamp:q.lamp,noseN:n.nose,noseF:f.nose,B,W};}
require('@napi-rs/canvas').GlobalFonts.registerFromPath(__dirname+'/art/im-fell-french-canon-sc.ttf','FELLSC');
// ---------------------------------------------------------------- the terrier, sitting, facing right and looking up. ground y 0, about 100 units tall. p: {t, head, ear, wag, lid}
function dog(q,p){const A='#f4ecdd',B='#d9cbb4',N='#a5683a',D='#7f4b28';const tw=(p.wag||0),tl=q.with(z=>rot(z,[-34,-14],tw));
 tl.P(ring([[-30,-10],[-46,-14],[-60,-26],[-66,-44],[-60,-46],[-52,-32],[-40,-24],[-28,-22]]),A,2.6);
 q.P(ring([[24,-50],[26,-26],[25,-8],[36,-5],[37,1],[18,1],[14,-6],[13,-30]]),B,2.6);      // the far front leg
 const BD=ring([[22,-74],[8,-74],[-6,-64],[-22,-46],[-36,-26],[-42,-8],[-34,0],[-10,2],[6,0],[12,-14],[24,-28],[32,-44],[32,-62]]);q.P(BD,A,2.8);q.in(BD,()=>{q.F(ring([[-20,-60],[2,-66],[0,-44],[-14,-30],[-34,-30],[-40,-40]]),N);q.F(ring([[-44,-8],[-20,-8],[4,-12],[14,-26],[34,-44],[30,0],[-44,6]]),B);});q.L(BD.concat([BD[0]]),2.8);
 q.P(ring([[-34,-4],[-32,-22],[-18,-32],[-2,-26],[4,-12],[2,-3],[12,-2],[12,2],[-26,2]]),A,2.6);
 q.P(ring([[14,-46],[17,-26],[15,-8],[26,-5],[27,2],[6,2],[4,-8],[4,-30]]),A,2.6);q.L([[14,1],[14,-3]],1.8).L([[20,1],[20,-3]],1.8);
 for(const [a,b]of[[24,-58],[27,-50],[20,-50]])q.L([[a,b],[a+4,b+7]],1.8,'#b9a88c');
 q.L([[4,-70],[18,-64],[33,-62]],7).L([[4,-70],[18,-64],[33,-62]],3.6,'#5c6d8a');
 const h=q.with(z=>rot(z,[16,-74],p.head||0));const HD=ring([[2,-78],[2,-94],[12,-106],[24,-110],[29,-115],[32,-109],[39,-111],[41,-105],[47,-100],[60,-102],[68,-98],[68,-90],[61,-85],[57,-78],[52,-81],[46,-72],[41,-76],[34,-64],[28,-69],[14,-68]]);h.P(HD,A,2.8);h.in(HD,()=>{h.F(ring([[20,-112],[42,-108],[44,-96],[32,-88],[20,-92],[8,-104]]),N);h.F(ring([[0,-76],[20,-72],[40,-76],[62,-86],[60,-64],[0,-60]]),B);});h.L(HD.concat([HD[0]]),2.8);
 h.L(sp([[62,-88],[54,-84],[47,-85]]),2.2);
 h.E(66,-99,5.4,4.6,'#17110f',0);h.E(64.6,-100.6,1.5,1.2,'#ffffff',0);const l=cl(p.lid||0);if(l<.6){h.E(38,-97,4.6,5.2,'#17110f',0);h.E(39.4,-99,1.7,1.8,'#ffffff',0);}else h.L(sp([[33,-97],[38,-95],[43,-98]]),2.4);
 const er=h.with(z=>rot(z,[12,-102],p.ear||0));er.P(ring([[8,-106],[18,-108],[22,-98],[18,-82],[8,-74],[2,-82],[2,-96]]),D,2.6);}
// ---------------------------------------------------------------- the trolley, in the porter's own units (his fists are on its bar), drawn before him
function trolley(c,T,s,tint){const q=pen(c,s,tint,T),M='#b08b52',H='#d8b878',SH='#d9c7a4',SD='#a98f66';const bar=(a,b,w=15)=>q.L([a,b],w+9).L([a,b],w-1,M).L([[a[0]-2,a[1]-2],[b[0]-2,b[1]-2]],3,H);
 const A=[520,744],B=[822,734],C_=[1290,752],D=[990,770],y1=[A,B,C_,D].map(([x,y])=>[x,y+96]),y2=[A,B,C_,D].map(([x,y])=>[x,y+440]),fl=[[520,1476],[822,1424],[1290,1440],[990,1500]];
 const cast=([x,y])=>{q.L([[x,y-60],[x,y-34]],14).L([[x,y-60],[x,y-34]],6,'#4b4a50');q.E(x,y-18,24,24,'#2a2523',7).E(x,y-18,9,9,'#8d8f96',4);};cast(fl[1]);cast(fl[2]);
 bar(B,[822,1370]);bar([1290,846],[1290,1386]);
 const shelf=(P,th)=>{q.P(P,SH,7);q.P([P[0],P[3],[P[3][0],P[3][1]+th],[P[0][0],P[0][1]+th]],M,7);q.P([P[3],P[2],[P[2][0],P[2][1]+th],[P[3][0],P[3][1]+th]],SD,7);};
 shelf([y2[0],y2[1],y2[2],y2[3]],24);const pl=(x,y,n,r)=>{for(let i=0;i<n;i++){q.E(x,y-i*15,r,r*.24,'#f7f3ea',5.4);}q.E(x,y-n*15+12,r*.62,r*.13,'#e3dccd',3);};pl(760,1192,6,92);pl(1060,1196,3,86);
 shelf([y1[0],y1[1],y1[2],y1[3]],24);
 // on top: a covered dish, bowls, a jug
 q.E(790,846,150,34,'#c9ccd3',6);const DM=sp([[662,838],[672,770],[720,716],[790,698],[860,716],[908,770],[918,838]]);q.P(DM.concat(sp([[918,838],[860,858],[790,864],[720,858],[662,838]])),'#d6d9df',7);q.F(ring([[850,730],[892,776],[904,836],[866,848],[872,800]]),'#aeb3bd');q.L(sp([[700,800],[714,762],[744,738]]),9,'#ffffff');q.E(790,688,17,15,'#d6d9df',6);
 for(let i=0;i<3;i++){const y=842-i*24;q.P(sp([[984,y-34],[992,y-10],[1014,y+4],[1040,y+7],[1066,y+4],[1088,y-10],[1096,y-34]]),'#f7f3ea',6);}q.E(1040,760,56,13,'#e3dccd',5);
 const J=ring([[1150,700],[1210,696],[1206,730],[1228,780],[1226,834],[1196,850],[1158,850],[1132,832],[1132,780],[1152,732]]);q.L(sp([[1216,730],[1258,736],[1256,796],[1222,808]]),20).L(sp([[1216,730],[1258,736],[1256,796],[1222,808]]),10,'#f7f3ea');q.P(J,'#f7f3ea',7);q.F(ring([[1206,740],[1222,784],[1220,832],[1196,844],[1204,800]]),'#ddd5c4');
 bar(A,B,17);bar(A,[520,1420]);bar(D,[990,1446]);bar([520,840],[990,866],4);cast(fl[0]);cast(fl[3]);}
// the push bar where it lies in front of his jacket: drawn after him, it stops at his fists
function trolleyBar(c,T,s,tint){const q=pen(c,s,tint,T),M='#b08b52',H='#d8b878',y=x=>744-(x-520)*10/302,bar=(a,b)=>q.L([[a,y(a)],[b,y(b)]],26).L([[a,y(a)],[b,y(b)]],16,M).L([[a,y(a)-2],[b,y(b)-2]],3,H);bar(TB[0],TB[1]);bar(TB[2],TB[3]);}
const TB=[424,462,582,768];
// a big pot, x,y the middle of its foot, w its width. front(): the wall in front of the spoon
function pot(c,x,y,w,h,tint,part,sw=3){const q=pen(c,1,tint);const r=w/2,e=r*.24;if(part==='back'){q.E(x,y-h,r,e,'#3d4046',sw);q.E(x,y-h+3,r-7,e-3,'#d8a066',0);return;}const O=[];for(let i=0;i<=20;i++){const u=PI-i/20*PI;O.push([x+r*cos(u),y-h+e*sin(u)]);}for(let i=0;i<=20;i++){const u=i/20*PI;O.push([x+r*.95*cos(u),y-e*.6+e*.8*sin(u)]);}
 for(const d of[-1,1]){q.L(sp([[x+d*(r-2),y-h*.72],[x+d*(r+13),y-h*.74],[x+d*(r+13),y-h*.56],[x+d*(r-2),y-h*.55]]),8).L(sp([[x+d*(r-2),y-h*.72],[x+d*(r+13),y-h*.74],[x+d*(r+13),y-h*.56],[x+d*(r-2),y-h*.55]]),3.4,'#8d8f96');}
 q.P(O,'#a3a6ad',sw);q.in(O,()=>{q.F([[x+r*.35,y-h-e],[x+r+4,y-h-e],[x+r+4,y+e],[x+r*.5,y+e]],'#83868e');q.F([[x-r*.8,y-h+e*.8],[x-r*.62,y-h+e],[x-r*.62,y-6],[x-r*.8,y-10]],'#c6c9cf');});q.L(O.concat([O[0]]),sw);}
// ---------------------------------------------------------------- the hook beside the kitchen door: a peg rail, her coat and the straw hat we know, and a card with a name
function hook(c,x,y,k,tint,o={}){const q=pen(c,k,tint,p=>[x+p[0]*k,y+p[1]*k]);c.fillStyle='rgba(70,40,40,.20)';c.beginPath();const sh=q.W([6,120]);c.ellipse(sh[0],sh[1],62*k,120*k,0,0,7);c.fill();
 q.P([[-74,-14],[74,-14],[74,14],[-74,14]],'#8a5537',3);q.F([[-74,-14],[74,-14],[74,-8],[-74,-8]],'#a96f49');for(const a of[-50,0,50]){q.L([[a,0],[a,16]],9).L([[a,0],[a,16]],3.6,'#c9a45c');}
 // the coat
 const sw=o.sway||0,g=q.with(z=>rot(z,[0,10],sw));g.P(ring([[-10,18],[10,18],[34,34],[52,62],[58,130],[56,214],[60,286],[20,296],[-24,296],[-60,286],[-56,210],[-58,130],[-52,62],[-34,34]]),'#3c4356',3);g.F(ring([[24,40],[48,64],[54,130],[52,214],[55,282],[26,290],[32,200],[34,110]]),'#2d3344');g.L(sp([[0,30],[-4,120],[-2,294]]),2.6);for(const b of[78,122,168,214])g.E(8,b,3.6,3.6,'#c9a45c',1.8);g.P(ring([[-14,18],[-4,34],[-10,70],[-26,46]]),'#4b5369',2.6);g.P(ring([[14,18],[4,34],[10,70],[26,46]]),'#4b5369',2.6);g.L(sp([[-40,70],[-44,140],[-38,196]]),2.4);
 // the hat hangs by its brim on the next peg, seen from above
 const h=q.with(z=>rot(z,[50,8],sw*1.4));h.E(56,52,47,40,'#e8b75c',3,-8);h.E(56,52,40,33,'#d79a43',0,-8);h.E(55,50,27,24,'#5a3c2c',2.8,-8);h.E(55,48,24,20,'#f0c674',2.6,-8);h.L(sp([[36,44],[52,34],[72,42]]),2,'#c98c3a');
 // the card
 q.P([[-62,-66],[62,-66],[62,-28],[-62,-28]],'#fbf4e1',3);q.F([[-62,-34],[62,-34],[62,-29],[-62,-29]],'#e0d3b6');q.E(-54,-58,2.6,2.6,'#8d8f96',1.4).E(54,-58,2.6,2.6,'#8d8f96',1.4);const a=q.W([0,-39]);c.save();c.font=25*k+'px FELLSC';c.textAlign='center';c.textBaseline='alphabetic';c.fillStyle=tint('#2a211d');const m=c.measureText('MRS BROWN').width,z=Math.min(1,100*k/m);c.translate(a[0],a[1]);c.scale(z,1);c.fillText('MRS BROWN',0,0);c.restore();}
// ---------------------------------------------------------------- Mary's open hands, big: the body of scene 10 in the dress of the laundry
const RED={'#ffc59e':'#fb9f86','#e8a37c':'#dd7a63','#ffb08c':'#f58d76'},DRS={'#fff0da':'#707a8b','#dccab1':'#565f70'};
const BIB=[[[356,797],[450,812],[557,821],[660,812],[733,799],[772,905],[738,1200],[240,1200],[262,1080],[330,960],[330,905]],[[300,548],[380,548],[405,812],[352,806]],[[660,596],[716,570],[735,806],[676,810]]];
// stray skin-coloured crumbs on the sleeves of the drawing
const crumbs=P=>({sil:P.sil,cols:P.cols.map(([c,Q])=>[c,c!=='#1a1512'?Q.filter(q=>{let a=0,y=0;q.forEach((p,i)=>{const n=q[(i+1)%q.length];a+=p[0]*n[1]-n[0]*p[1];y+=p[1];});return !RED[c]&&/^#(fff0da|dccab1)$/.test(c)||Math.abs(a/2)>420||y/q.length>900;}):Q])});
function handsMary(){const b=maryBust();b.D={...b.D,parts:{...b.D.parts,handsN:crumbs(b.D.parts.handsN),handsF:crumbs(b.D.parts.handsF)}};const pt=b.part.bind(b),tn=v=>v;b.base=tn;const mapped=m=>v=>b.base(m[v]||v);b.part=(n,W)=>{const o=b.tint;if(n==='torso'){b.tint=mapped(DRS);pt(n,W);b.tint=v=>b.base(v);for(const Q of BIB)b.within(Q,W,()=>pt(n,W));}else if(/^hands/.test(n)){b.tint=mapped({...DRS,...RED});const P=b.D.parts[n],c=b.c;c.fillStyle=b.tint(INK);b.trace(P.sil,W);c.fill('evenodd');P.cols.forEach(([k,Q],i)=>{c.fillStyle=b.tint(k);b.trace(Q,W);c.fill('evenodd');if(i===0)for(const S0 of P.sil)if(S0.length>40)b.within(S0,W,()=>{for(const X of n==='handsN'?[[[-60,480],[330,480],[330,812],[-60,812]],[[-60,800],[262,800],[262,930],[-60,930]]]:[[[752,480],[1100,480],[1100,806],[752,806]],[[740,800],[784,800],[784,830],[752,830]],[[860,800],[1100,800],[1100,930],[860,930]]])b.poly(X,W,'#fff0da');});});}else if(n==='low'){b.tint=mapped({'#445a74':'#707a8b','#34475f':'#565f70','#455b75':'#707a8b'});pt(n,W);}else{b.tint=v=>b.base(v);pt(n,W);}b.tint=o;};return b;}
// ---------------------------------------------------------------- shapes in the lit window of the ambulance. t 0..; sit: when Doctor Baker sits down
const DK='#50301f';
function inside(B,t,sit){const wild=1-sm(t,sit-.05,sit+.25),helm=(x,y,a,sc=1)=>{const g=B.with(z=>{const r=rot([z[0]*sc,z[1]*sc],[0,10],a);return[r[0]+x,r[1]+y];});g.F(ring([[-20,-4],[-19,18],[-8,36],[8,36],[19,18],[20,-4]]),DK);g.F(ring([[-29,2],[-25,-6],[-24,-22],[-12,-42],[0,-48],[12,-42],[24,-22],[25,-6],[29,2],[14,-1],[-14,-1]]),DK);g.F([[-4,-46],[4,-46],[3,-56],[-3,-56]],DK);g.F([[-46,80],[-40,46],[-14,30],[14,30],[40,46],[46,80]],DK);};
 helm(-30+7*sin(t*5.3)*wild,-476+10*sin(t*7.4+1)*wild,-9+13*sin(t*6.1)*wild);helm(104-6*sin(t*4.7)*wild,-478+11*sin(t*6.6+2.4)*wild,8+12*sin(t*5.7+1)*wild,.94);
 // her fist with the fork. it goes down when somebody sits down on her
 const d=sm(t,sit,sit+.35),fx=38+16*sin(t*6.3)*wild,fy=-478+14*sin(t*8.9+.6)*wild+(120)*d,g=B.with(z=>{const r=rot(z,[0,0],15*sin(t*6.9)*wild);return[r[0]+fx,r[1]+fy];});g.F([[-15,120],[-13,10],[13,10],[17,120]],DK);g.F(ring([[-14,14],[-15,-6],[-8,-14],[8,-14],[15,-6],[14,14]]),DK);g.F([[-3,-10],[3,-10],[3,-34],[12,-40],[12,-66],[8,-66],[8,-44],[-8,-44],[-8,-66],[-12,-66],[-12,-40],[-3,-34]],DK);
 // Doctor Baker: a flat hat with a feather, a bun, a straight back
 const k=t<sit-.32?0:1;if(k){const u=cl((t-sit+.32)/.32),y=t<sit?mix(-640,-484,u*u):-484+9*Math.exp(-(t-sit)*5)*cos((t-sit)*17),h=B.with(([a,b])=>{const z=rot([a,b],[0,0],(t<sit?-6:1.4*sin((t-sit)*1.7)));return[z[0]+38,z[1]+y];});h.F(ring([[-17,-6],[-18,12],[-8,30],[6,32],[16,16],[17,-6]]),DK);h.F([[-44,90],[-36,48],[-10,34],[10,34],[36,48],[44,90]],DK);h.F(ring([[-34,-6],[-30,-12],[-18,-14],[-16,-27],[14,-29],[18,-14],[31,-12],[35,-5],[14,-1],[-14,-1]]),DK);h.F(ring([[12,-22],[24,-44],[34,-46],[30,-30],[18,-14]]),DK);h.F(ring([[-16,2],[-28,2],[-30,14],[-18,16]]),DK);}}
// ---------------------------------------------------------------- the kitchen seen from inside: wall, shelf with bowls, a strip of the door frame. for the close picture of the hook
function kitchenWall(c,tint){const q=pen(c,1,tint);c.fillStyle=tint('#f6bd7c');c.fillRect(0,0,1920,1080);const g=c.createRadialGradient(560,420,80,900,520,1300);g.addColorStop(0,'rgba(255,236,190,.42)');g.addColorStop(1,'rgba(150,72,34,.24)');c.fillStyle=g;c.fillRect(0,0,1920,1080);
 // stove pipe on the left
 q.P([[150,-10],[236,-10],[236,1090],[150,1090]],'#3f3d42',6);q.F([[204,-8],[232,-8],[232,1088],[204,1088]],'#2c2a2f');q.P([[140,300],[246,300],[246,336],[140,336]],'#4a484e',6);
 // the shelf
 const bowl=(x,y,w,h,f)=>{q.P(sp([[x-w,y-h],[x-w*.86,y-h*.45],[x-w*.42,y],[x+w*.42,y],[x+w*.86,y-h*.45],[x+w,y-h]]),f,6);q.F(sp([[x+w*.96,y-h+6],[x+w*.8,y-h*.45],[x+w*.38,y-5],[x+w*.1,y-5],[x+w*.55,y-h*.5],[x+w*.66,y-h+6]]),'#d9b89a');q.E(x,y-h,w,w*.11,'#fff3e2',5);};
 bowl(1010,92,128,92,'#f6dcc4');bowl(1300,92,98,70,'#f6dcc4');q.P([[790,92],[1500,92],[1500,124],[790,124]],'#a8623a',6);q.F([[793,112],[1497,112],[1497,121],[793,121]],'#83472a');for(const x of[868,1420]){q.P([[x-12,124],[x+12,124],[x+12,196],[x-12,170]],'#8f5230',6);}
 // the frame of the door on the right
 q.P([[1742,-10],[1930,-10],[1930,1090],[1742,1090]],'#a5603e',6);q.F([[1746,-8],[1768,-8],[1768,1088],[1746,1088]],'#c47a52');q.L([[1812,-10],[1812,1090]],4);}
// ---------------------------------------------------------------- net curtains at the window between the two beds. a little air
function curtains(c,t,tint){const q=pen(c,1,tint);for(const d of[-1,1]){const x0=960+d*128,O=[],I=[],F=[[],[],[]];for(let i=0;i<=16;i++){const v=i/16,y=mix(48,560,v),g=.5+.5*sin(t*.62+(d>0?.9:0)),w=v*v*(12*g+7*sin(t*1.25-v*2.4+(d>0?1.4:0))),W_=mix(62,72,v)+4*sin(v*7);O.push([x0+d*2,y]);I.push([x0-d*W_-d*(w+4*v),y]);F.forEach((f,j)=>f.push([x0-d*(W_*(j+.6)/3.3)-d*w*(j+1)/3.6,y+0]));}
  const hem=[];for(let i=0;i<=12;i++){const u=i/12;hem.push([mix(I[16][0],O[16][0],u),560+5*sin(u*17+t*.8)*(1-u*.3)]);}const P=I.concat(hem,O.slice().reverse());q.P(P,'#f7f3ec',3);const G=F[0].concat(F[1].slice().reverse());q.F(G,'#e2dcd3');q.L(I.concat(hem),3);F.forEach(f=>q.L(f.slice(1),2,'#b3aaa0'));}
 q.P([[808,38],[1112,38],[1112,52],[808,52]],'#a96f49',3);q.E(806,45,9,9,'#c9a45c',2.6).E(1114,45,9,9,'#c9a45c',2.6);}
// ---------------------------------------------------------------- the wall of the cottage from close by, with the window she stands at. WIN: the glass
const WIN=[132,168,742,846];
function room35(c,t,n){const [a,b,d,e]=WIN;c.fillStyle='#6f4f3b';c.fillRect(a-6,b-6,d-a+12,e-b+12);const q=pen(c);q.P([[a-20,b-20],[a+96,b-20],[a+96,e+20],[a-20,e+20]],'#5c4031',3);for(let i=0;i<5;i++)q.L([[a-20,b+90+i*120],[a+96,b+90+i*120]],2.6);
 const f=.96+.03*sin(t*6.3)+.02*sin(t*10.7);const g=c.createRadialGradient(a+190,b+210,20,a+190,b+210,560);g.addColorStop(0,`rgba(255,206,112,${(.30+.38*n)*f})`);g.addColorStop(1,'rgba(255,170,80,0)');c.fillStyle=g;c.fillRect(a-6,b-6,d-a+12,e-b+12);}
function cottageWall(c,t,tint,n){const q=pen(c,1,tint),[a,b,d,e]=WIN,X=872;c.save();c.beginPath();c.rect(-20,-20,X+20,1120);c.rect(a,b,d-a,e-b);c.clip('evenodd');c.fillStyle=tint('#e4d9cf');c.fillRect(-20,-20,X+20,1120);
 for(let i=0;i<15;i++){const y=-34+i*78;c.fillStyle=tint('#c9bcb1');c.fillRect(-20,y-15,X+20,15);q.L([[-20,y],[X,y]],4);}
 // where the paint has come off
 for(const [x,y,w,h]of[[40,150,70,26],[806,268,50,30],[786,612,64,24],[60,700,58,28],[34,1000,120,26],[430,1052,130,20],[770,930,80,24],[300,70,110,22]])q.F(ring([[x-w*.5,y-h*.1],[x-w*.3,y-h*.5],[x+w*.05,y-h*.36],[x+w*.32,y-h*.52],[x+w*.5,y],[x+w*.28,y+h*.42],[x-w*.1,y+h*.3],[x-w*.36,y+h*.5]]),'#a58f80');
 q.P([[X-54,-20],[X+8,-20],[X+8,1100],[X-54,1100]],'#ede4da',5);q.F([[X-12,-20],[X+5,-20],[X+5,1100],[X-12,1100]],'#bfb2a7');c.restore();
 // frame and sill
 const T=46,FR=(P,f)=>q.P(P,f,5);FR([[a-T,b-T],[d+T,b-T],[d+T,b],[a-T,b]],'#ede4da');FR([[a-T,b],[a,b],[a,e],[a-T,e]],'#ede4da');FR([[d,b],[d+T,b],[d+T,e],[d,e]],'#d6cabf');q.L([[a,b],[d,b],[d,e],[a,e],[a,b]],7);FR([[a-T-16,e],[d+T+16,e],[d+T+16,e+34],[a-T-16,e+34]],'#ede4da');q.F([[a-T-13,e+24],[d+T+13,e+24],[d+T+13,e+32],[a-T-13,e+32]],'#bfb2a7');void n;}
// a little light lying on the glass
function glass(c,t){const [a,b,d,e]=WIN;c.save();c.beginPath();c.rect(a,b,d-a,e-b);c.clip();c.fillStyle='rgba(224,234,255,.10)';for(const [x,w]of[[a+40,70],[a+150,26],[a+470,90]]){c.beginPath();c.moveTo(x+150,b);c.lineTo(x+150+w,b);c.lineTo(x+w-190,e);c.lineTo(x-190,e);c.closePath();c.fill();}c.restore();}
// lit windows in the towers across the water. T: Y.towers of the late island, g how far they have grown (the same sum as in places/later.js), n 0..1 how many are lit
function cityLights(c,t,T,g,n){T.forEach(([x0,x1,top],i)=>{const q=sm(g*1.5-((i*.618)%1)*.5,0,1),dy=(1-q)*(498-top+6),w=x1-x0,h=498-top,y0=top+h*(h>170?.40:.22);if(q<.05)return;const cs=Math.max(3,Math.round(w*.62/11)),rs=Math.floor((484-y0)/13);for(let a=0;a<cs;a++)for(let b=0;b<rs;b++){const z=Math.abs(sin(i*91.7+a*37.3+b*17.9)*4375.5)%1;if(z>.62)continue;const on=cl((n*1.15-z/.62*.95-.02)*9);if(on<=0)continue;const y=y0+b*13+dy;if(y>482)continue;c.fillStyle=`rgba(255,${206+((a*7+b*3)%3)*12},120,${(on*(.86+.14*sin(t*.9+i+a*2+b))).toFixed(3)})`;c.fillRect(x0+w*.19+a*(w*.62/cs)+1.5,y,5.4,7);}});
 // their light on the water
 if(n>.2)for(let i=0;i<46;i++){const z=(i*.618)%1,x=900+((i*.7549)%1)*1000,y=512+Math.pow(z,1.5)*200,l=9+15*((i*.57)%1),k=(.5+.5*sin(t*(1.1+.2*(i%5))+i*2.3))*(1-z*.75)*sm(n,.2,1)*.8;c.fillStyle=`rgba(255,212,130,${k.toFixed(3)})`;c.fillRect(x-l/2,y,l,3);}}
// a coin lying in a hand
const coin=(q,x,y,a=0)=>q.E(x,y,24,10,'#d9ab45',4,a).E(x-2,y-2,15,5.4,'#f0cf74',0,a);
// foam round something that goes into the water at x,y
const FO=[[-46,4,17],[-26,8,21],[2,10,23],[28,8,20],[48,3,16],[-34,-7,13],[-12,-3,15],[16,-4,16],[38,-7,12]];
const foam=(c,x,y,k,t,tint)=>{const q=pen(c,k,tint),B=FO.map(([a,b,r],i)=>[x+(a+1.6*sin(t*1.3+i*1.7))*k,y+(b+1.4*sin(t*1.1+i*2.3))*k,r*k*(1+.05*sin(t*1.9+i*2.9))]);for(const [a,b,r]of B)q.E(a,b,r+2.6,r+2.6,'#1a1512',0);for(const b of B)q.E(b[0],b[1],b[2],b[2],'#dbe1ec',0);for(const b of B)q.E(b[0]-b[2]*.12,b[1]-b[2]*.18,b[2]*.8,b[2]*.78,'#f8f9fc',0);};
module.exports={foam,pen,ring,horse,wagon,ambulance,dog,trolley,trolleyBar,TB,pot,hook,handsMary,driver,inside,kitchenWall,curtains,room35,cottageWall,glass,cityLights,coin,WIN};
