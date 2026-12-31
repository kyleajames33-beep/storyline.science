// Things only scene 11 of Episode 3 needs: Mary with her bag in her hand (all of maryHat's life), Des with the doctor's bag, the box of tablets (pbox.js) in Jayden's and in Mary's hand, table and chair of the kitchen of 1907, words on the screen
const E=require('./ep3'),S=require('./stage'),C=require('./core');const {mix,cl,sm,rot,sin,cos}=S,{pbox}=require('./pbox');
const {maryHat,maryPocket}=require('./people/maryhat'),{des}=require('./people/desstand'),{jayStand}=require('./people/jaystand');const INK='#1a1512';
const shift=(P,dx,dy)=>({sil:P.sil.map(q=>q.map(([x,y])=>[x+dx,y+dy])),cols:P.cols.map(([c,Q])=>[c,Q.map(q=>q.map(([x,y])=>[x+dx,y+dy]))])});
// ---- Mary standing with her hat on and the bag in her near hand: arm and bag are those of marypocket.json (the same body)
function maryBag(){const m=maryHat(),q=C.art('marypocket').parts,D=[-52,2];m.D={...m.D,parts:{...m.D.parts,bagArm:shift(q.armN,...D),mbag:shift(q.bag,...D)}};
 m.g.poses.bag={back:m.g.poses.hang.back,front:[{k:'N',part:'bagArm',S:[333,442],E:[278,642],W:[238,822],hang:{part:'mbag',at:[239,892]}}]};
 // the shoulder of the hanging arm stays under it, or there is a hole between sleeve and collar
 const ad=m.armDraw.bind(m);m.armDraw=(a,cur,p,bd,...r)=>{if(a.part==='bagArm')m.within([[300,360],[480,360],[480,640],[372,640],[330,520],[300,470]],bd,()=>m.part('armN',bd));ad(a,cur,p,bd,...r);};return m;}
// ---- the doctor's bag, held in front of him with both hands (the hands of his bucket)
function dbag(S,W){const P=(Q,c)=>S.poly(Q,W,c),L=(Q,w=8,c=INK)=>S.line(Q,W,w,c),sp=require('./twin').sp;
 L(sp([[418,962],[420,924],[440,902],[475,896],[510,902],[530,924],[532,962]]),21);L(sp([[418,962],[420,924],[440,902],[475,896],[510,902],[530,924],[532,962]]),9,'#80492a');
 const B=sp([[372,972],[352,1010],[342,1080],[336,1156],[350,1174],[410,1180],[475,1181],[540,1180],[600,1174],[614,1156],[608,1080],[598,1010],[578,972]]);P(B,'#80492a');P(sp([[560,972],[578,972],[598,1010],[608,1080],[614,1156],[600,1174],[552,1179],[574,1080],[570,1010]]),'#603a24');L(B.concat([B[0]]),8.5);
 L(sp([[402,980],[392,1040],[388,1110],[392,1176]]),4);L(sp([[548,980],[558,1040],[562,1110],[558,1176]]),4);
 const F=[[366,956],[584,956],[588,982],[362,982]];P(F,'#b68c48');P([[366,956],[584,956],[585,964],[365,964]],'#d3ab63');L(F.concat([F[0]]),7);
 const K=[[456,972],[494,972],[494,1010],[475,1020],[456,1010]];P(K,'#b68c48');L(K.concat([K[0]]),6);L([[475,986],[475,1000]],5);
 for(const s of[-1,1])L(sp([[475+s*139,1130],[475+s*112,1134],[475+s*100,1156],[475+s*98,1179]]),4);}
function desBag(){const d=des(),b=d.g.poses.bucket;d.g.poses.dbag={hold:{c:[475,905],k:['N','F']},back:b.back,mid:[{obj:1,draw:(S,W)=>dbag(S,(x,y)=>W([x,y]))}],front:b.front};return d;}
// ---- the box: always pbox. JW how wide in Jayden's units
const JW=204;
function jayBox(){const j=jayStand(),ad=j.armDraw.bind(j);j.armDraw=(a,cur,p,...r)=>{if(a.part==='box'){if(p.box===false)return;const J=j.now('N',p,...r),W=j.held.N,A=j.T(W(860,530)),B=j.T(W(1050,527)),k=Math.hypot(B[0]-A[0],B[1]-A[1])/190,m=B[0]<A[0]?-1:1,q=[0,1].map(i=>mix(A[i],B[i],.54)),ang=Math.atan2((B[1]-A[1])*m,(B[0]-A[0])*m)*180/Math.PI;j.boxAt={x:q[0],y:q[1],w:JW*k,a:ang};pbox(j.c,j.boxAt,j.tint);return;}if(a.part==='thumbB'&&p.box!==false){const W=(x,y)=>j.now('N',p,...r)&&j.held.N(x,y);j.within([[780,400],[1100,400],[1100,522],[780,522]],W,()=>ad(a,cur,p,...r));return;}ad(a,cur,p,...r);};
 // only his thumb once more, over whatever lies in front of the hand
 j.thumb=(c,p,T,s)=>{j.set(c,T,s);j.armDraw(j.g.poses.box.front.find(q=>q.part==='thumbB'),'box',{...p,box:true},j.body,0,.5);};return j;}      // the thumb is in front of the box, the four fingers are behind it
// Mary's far hand: the box hangs from her fingertips, its long side along the hand. p.box 'hand' | 'pocket' | 'none', p.boxw its width on the screen
function maryTake(){const m=maryPocket();m.box=function(W,dy=0){const k=m.s,c=m.T(W(634,808+dy)),d=m.T(W(634,908+dy)),a=Math.atan2(d[1]-c[1],d[0]-c[0])*180/Math.PI;m.boxAt={x:c[0],y:c[1],w:173*k,a};if(!(m.p.arm||{}).inside&&!m.p.inside){pbox(m.c,m.boxAt,m.tint);return;}m.within([[300,300],[900,300],[900,775],[692,775],[688,880],[676,890],[590,890],[574,880],[572,775],[300,775]],m.low,()=>pbox(m.c,m.boxAt,m.tint));};return m;}
// ---- the kitchen table of 1907 seen along its long side, and a plain chair at its end. in the hall's own coordinates
const poly=(c,P,f,w=2.6)=>{c.beginPath();P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();c.fillStyle=f;c.fill();if(w){c.strokeStyle=INK;c.lineWidth=w;c.lineJoin='round';c.stroke();}};
const ln=(c,P,w=2,col=INK)=>{c.beginPath();P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.strokeStyle=col;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.stroke();};
const TB={back:673,front:749,x0:-60,x1:884,bx:822};
function table(c,t=v=>v){const {back:b,front:f,x0,x1,bx}=TB;poly(c,[[790,776],[846,776],[846,1086],[832,1096],[796,1096],[790,1086]],t('#b27552'));poly(c,[[790,776],[806,776],[806,1096],[796,1096],[790,1086]],t('#724935'));
 poly(c,[[x0,780],[846,780],[846,838],[x0,838]],t('#ab6f4e'));poly(c,[[x0,780],[846,780],[846,796],[x0,796]],t('#664130'),0);ln(c,[[x0,780],[846,780]]);ln(c,[[790,780],[790,838]]);
 poly(c,[[x0,b],[bx,b],[x1,f],[x0,f]],t('#e6a778'));ln(c,[[x0,b+25],[bx+20,b+25]],1.8,t('#c48a60'));ln(c,[[x0,b+49],[bx+40,b+49]],1.8,t('#c48a60'));poly(c,[[x0,f],[x1,f],[x1,f+31],[x0,f+31]],t('#b97b56'));poly(c,[[x0,f+22],[x1,f+22],[x1,f+31],[x0,f+31]],t('#9c6547'),0);ln(c,[[x0,f+31],[x1,f+31],[x1,f]]);ln(c,[[x0,f],[x1,f]]);}
// x,y: the middle of its four feet on the floor, m pixels per metre. it faces left, as the chair in scene 10
function chair(c,x,y,m,t=v=>v){const k=m/470;c.save();c.translate(x,y);c.scale(k,k);const A=t('#a9683f'),B=t('#c17c4f'),D=t('#74452f'),H=t('#d8925f'),w=3;
 poly(c,[[58,-214],[76,-214],[74,-34],[58,-34]],D,w);poly(c,[[-104,-196],[-84,-196],[-84,-34],[-102,-34]],D,w);poly(c,[[-84,-104],[62,-104],[62,-88],[-84,-88]],D,w);
 // the back: two posts, a wide top rail, three slats
 poly(c,[[62,-214],[84,-214],[104,-440],[86,-446]],B,w);poly(c,[[82,-224],[92,-224],[100,-428],[92,-428]],D,w);
 for(const [a,b]of[[96,104],[106,115]])poly(c,[[a,-214],[a+7,-212],[b+7,-420],[b,-420]],B,w);
 poly(c,[[92,-214],[122,-204],[150,-452],[124,-462]],A,w);poly(c,[[92,-214],[100,-211],[131,-459],[124,-462]],H,0);ln(c,[[122,-204],[150,-452],[124,-462],[92,-214]],w);
 poly(c,[[84,-456],[128,-470],[136,-466],[130,-398],[82,-388]],B,w);poly(c,[[84,-456],[128,-470],[127,-462],[84,-448]],H,0);ln(c,[[82,-388],[84,-456],[128,-470]],w);
 // seat
 poly(c,[[-96,-232],[72,-232],[128,-206],[-122,-206]],H,w);poly(c,[[-122,-206],[128,-206],[128,-188],[-122,-188]],B,w);poly(c,[[-108,-188],[112,-188],[112,-168],[-108,-168]],D,w);
 // front legs and rungs
 poly(c,[[-116,-188],[-92,-188],[-92,0],[-114,0]],A,w);poly(c,[[104,-188],[130,-188],[138,0],[114,0]],A,w);poly(c,[[-92,-66],[108,-66],[109,-48],[-92,-48]],B,w);c.restore();}
// words as in the other episodes (captions.js): white, dark edge, lower left
function words(c,t,a,b,s,o={}){if(global.TALL)return;const e=v=>v<0?0:v>1?1:v,k=e((t-a)/.35)*e((b-t)/.35);if(k<=0)return;const z=o.size||74;c.save();c.setTransform(1,0,0,1,0,0);c.globalAlpha=k;c.font=z+'px CAPF';c.textBaseline='alphabetic';c.textAlign=o.side==='r'?'right':'left';c.lineJoin='round';const x=o.side==='r'?1845:75,y=o.y||1005;c.strokeStyle='rgba(16,12,10,.88)';c.lineWidth=z*.2;c.strokeText(s,x,y);c.fillStyle='#f6ecd6';c.fillText(s,x,y);c.restore();}
module.exports={maryBag,desBag,jayBox,maryTake,table,chair,words,TB,dbag};
