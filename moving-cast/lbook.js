// the Reverend Whitehead's notebook, filling the screen: two columns, his two hands (from handlib.json). const B=require('./lbook')(L); B.draw(c,{x,y,k,a},{drank:[...],didnt:[...]},pen) marks: {m:'x'|'v', u:0..1 how much is written, me}
const S=require('./stage'),{cl,mix,sm,rot,sin,cos}=S;require('./office');const INK='#1a1512',PEN='#33302f';
module.exports=()=>{const HA=require('./handacts'),HL=JSON.parse(require('fs').readFileSync(__dirname+'/art/handlib.json'));
 const slot=(col,i)=>{const x=i%6,y=Math.floor(i/6);return[(col?52:-446)+x*68+((i*37)%7-3)*1.6,-186+y*62+((i*53)%7-3)*1.6];};
 const fill=(c,Q,f,lw,s=INK)=>{c.beginPath();Q.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.closePath();if(f){c.fillStyle=f;c.fill();}if(lw){c.strokeStyle=s;c.lineWidth=lw;c.lineJoin='round';c.stroke();}};
 const strokes=(m,x,y,i)=>{const j=((i*29)%5-2)*.8;return m==='x'?[[[x-15+j,y-15],[x+14,y+15+j]],[[x+15,y-15-j],[x-14-j,y+15]]]:[[[x-15,y+1+j],[x-5,y+15],[x+17+j,y-17]]];};
 // how far the pen has got: the point it is at while a mark is u written
 const nib=(m,x,y,i,u)=>{const L=strokes(m,x,y,i),P=[];L.forEach((l,k)=>{if(k)P.push(null);l.forEach(p=>P.push(p));});const Q=P.filter(Boolean),n=Q.length-1,f=cl(u)*n,a=Math.min(n-1,Math.floor(f));return[mix(Q[a][0],Q[a+1][0],f-a),mix(Q[a][1],Q[a+1][1],f-a)];};
 const mark=(c,q,x,y,i)=>{const L=strokes(q.m,x,y,i),n=L.reduce((a,l)=>a+l.length-1,0);let f=cl(q.u??1)*n;c.strokeStyle=PEN;c.lineWidth=5.4;c.lineCap=c.lineJoin='round';for(const l of L){if(f<=0)break;c.beginPath();c.moveTo(...l[0]);for(let k=1;k<l.length&&f>0;k++){const g=Math.min(1,f);c.lineTo(mix(l[k-1][0],l[k][0],g),mix(l[k-1][1],l[k][1],g));f-=1;}c.stroke();}
   if(q.me){c.globalAlpha=cl((q.me-.0)*1);c.fillStyle=PEN;c.font='700 40px KA';c.textAlign='left';c.textBaseline='middle';c.fillText('me'.slice(0,Math.ceil(q.me*2)),x+30,y+2);c.globalAlpha=1;}};
 const D={slot,nib,draw(c,at,data,pen){lefty(c,at,0);c.save();c.translate(at.x,at.y);c.rotate((at.a||0)*S.R);c.scale(at.k,at.k);
   fill(c,[[-520,-346],[520,-346],[530,366],[-512,372]],'rgba(20,14,20,.38)');fill(c,[[-512,-362],[512,-362],[514,358],[-514,358]],'#5a3524',9);fill(c,[[-500,-350],[500,-350],[502,346],[-502,346]],'#7a4a31');
   for(const s of[-1,1]){for(let i=3;i>=0;i--)fill(c,[[s*2,-336+i],[s*(486+i*3),-338+i*2],[s*(488+i*3),334+i*2],[s*2,340+i*2]],i?'#cdbd97':'#f0e6cb',3.4);
     c.strokeStyle='rgba(120,130,150,.30)';c.lineWidth=2;for(let y=-150;y<330;y+=62){c.beginPath();c.moveTo(s*18,y+18);c.lineTo(s*474,y+18);c.stroke();}
     const g=c.createLinearGradient(0,0,s*70,0);g.addColorStop(0,'rgba(70,46,30,.42)');g.addColorStop(1,'rgba(70,46,30,0)');c.fillStyle=g;c.fillRect(s<0?-70:0,-334,70,668);}
   c.fillStyle=PEN;c.font='700 66px KA';c.textAlign='center';c.textBaseline='middle';c.fillText('DRANK IT',-252,-278);c.fillText('DIDN\u2019T',252,-278);c.strokeStyle='#8a3a2e';c.lineWidth=5;c.lineCap='round';for(const s of[-1,1]){c.beginPath();c.moveTo(s*30,-234);c.quadraticCurveTo(s*250,-229,s*470,-235);c.stroke();}
   data.drank.forEach((q,i)=>mark(c,q,...slot(0,i),i));data.didnt.forEach((q,i)=>mark(c,q,...slot(1,i),i));if(data.extra)data.extra(c);
   // what his two marks mean, small, at the foot of the first page
   if(data.key){c.save();c.translate(-270,300);c.scale(.92,.92);mark(c,{m:'x'},0,0,2);mark(c,{m:'v'},150,0,2);c.restore();c.fillStyle=PEN;c.font='700 48px KA';c.textAlign='left';c.textBaseline='middle';c.fillText('ill',-243,301);c.fillText('well',-106,301);}c.restore();
   // the thumb of his left hand comes over the edge of the page
   lefty(c,at,1);
   // his right hand with the pencil; its point is where the mark is
   if(pen){const k=1.12*at.k,p=place(at,...pen.p),lift=(pen.up||0)*at.k,r=(at.a||0)+(pen.a||0),ha=-156+r,o=lib('npencil',[0,0],ha,k)(NIB[0],NIB[1]),w=[p[0]+lift*.8-o[0],p[1]+lift*.5-o[1]],el=w,sh=[Math.max(w[0]+680*at.k,2040),Math.max(w[1]+470*at.k,1190)];arm(c,'npencil',sh,el,w,ha,k,at.k);}}};
 // his two hands come from the clean hands in handlib.json: skin, shadow, crease, light
 const SK=['#fbc6a6','#e08f73','#a8603f','#fcd9bf'],NIB=[632,321];const F=new S.Fig('white');F.tint=x=>x;
 const place=(at,x,y)=>{const r=rot([x*at.k,y*at.k],[0,0],at.a||0);return[at.x+r[0],at.y+r[1]];};
 const lib=(n,w,ang,k)=>{const h=HL[n],a0=Math.atan2(h.W[1]-h.A[1],h.W[0]-h.A[0]),a=ang*S.R-a0,cs=Math.cos(a),sn=Math.sin(a);return(x,y)=>{const X=(x-h.W[0])*k,Y=(y-h.W[1])*k;return[w[0]+X*cs-Y*sn,w[1]+X*sn+Y*cs];};};
 // black sleeve, white cuff, hand: from the shoulder (off the picture) to the wrist, the hand going into the cuff
 function arm(c,n,sh,el,w,ang,k,K){const d=[Math.cos(ang*S.R),Math.sin(ang*S.R)],q=[-d[1],d[0]],P=(u,v)=>[w[0]+d[0]*u*K+q[0]*v*K,w[1]+d[1]*u*K+q[1]*v*K];
   c.save();c.beginPath();[P(-36,-500),P(900,-500),P(900,500),P(-36,500)].forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.clip();F.set(c,q=>q,1);HA.hand(F,n,w,ang,k,SK);c.restore();const W1=130*K,W0=236*K,e=P(-34,0),x=P(-150,0);const cuff=[P(-8,-56),P(-4,0),P(-8,56),P(-60,60),P(-60,-60)];fill(c,cuff,'#f6f1e4',8*K);fill(c,[P(-8,20),P(-8,52),P(-60,56),P(-60,24)],'#cfc6b4',0);
   HA.reach(F,[sh,x,e],W0,W1,'#37373d','#28282d');
   // the turned-back end of the sleeve, with its button
   c.lineCap='round';c.strokeStyle=INK;c.lineWidth=8*K;const a=P(-116,-66),b=P(-122,0),z=P(-116,68);c.beginPath();c.moveTo(...a);c.quadraticCurveTo(...b,...z);c.stroke();c.beginPath();c.arc(...P(-74,34),9*K,0,7);c.lineWidth=5*K;c.stroke();}
 // the same right hand and pencil anywhere on the picture: D.right(c,[x,y] = where the point is,{k: size, a: turn}), with its shadow on the paper
 let SHD=null;D.right=(c,p,o={})=>{const K=o.k||1.36,k=1.12*K,r=o.a||0,ha=-156+r,q=lib('npencil',[0,0],ha,k)(NIB[0],NIB[1]),w=[p[0]-q[0],p[1]-q[1]],sh=[Math.max(w[0]+680*K,2040),Math.max(w[1]+470*K,1190)];SHD=SHD||S.createCanvas(1920,1080);const x=SHD.getContext('2d');x.globalCompositeOperation='source-over';x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,1920,1080);arm(x,'npencil',sh,w,w,ha,k,K);x.globalCompositeOperation='source-in';x.setTransform(1,0,0,1,0,0);x.fillStyle='#3c2818';x.fillRect(0,0,1920,1080);x.globalCompositeOperation='source-over';c.save();c.globalAlpha=.24;c.drawImage(SHD,-12,26);c.restore();arm(c,'npencil',sh,w,w,ha,k,K);};
 let TMP=null;const THUMB=[[318,290],[340,230],[400,180],[455,146],[497,146],[498,200],[464,234],[436,242],[425,253],[400,275],[350,300]];
 function lefty(c,at,front){const k=1.30*at.k,ang=-84+(at.a||0),w=place(at,-306,484),sh=[w[0]-150*at.k,w[1]+760*at.k],el=[w[0]-30*at.k,w[1]+260*at.k];if(!front)return arm(c,'palmup',sh,el,w,ang,k,at.k);const M=lib('palmup',w,ang,k);TMP=TMP||S.createCanvas(1920,1080);const x=TMP.getContext('2d');x.clearRect(0,0,1920,1080);F.set(x,q=>q,1);HA.hand(F,'palmup',w,ang,k,SK);c.save();c.beginPath();THUMB.forEach((q,i)=>{const p=M(...q);i?c.lineTo(...p):c.moveTo(...p);});c.closePath();c.clip();c.drawImage(TMP,0,0);c.restore();}
 return D;};
