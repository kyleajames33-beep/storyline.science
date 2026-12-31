// Bev (Episode 3): grumpy, right arm in a blue sling, flowered cardigan over her shoulders. parts: build_bev.py
// bev(): bev-sit.png's page. poses: sit (on the wooden stool, good hand in her lap; p.noStool leaves the stool out) | stand (good hand hanging). sit: sole y 1500, seat y 1090, middle x 500. stand: sole y 1548, middle x 480
// bevScone(): bev-scone.png's page, on the bowls club chair (des-table's, so all club chairs are the same; p.noChair). pose push: her flat hand on the glass bowl; {...shove(u)} pushes it away, u 0..1 (p.bowl={x,y}, false: no bowl). sole y 1235, seat y 880, middle x 380. B.bowl(W): the bowl anywhere (its foot is at [854,712])
// look: front. face: her eyes rest a little shut (lid .3 when nothing is given; lid 0 = wide awake), smile default -.35, worry, brow, gaze, open, wide. glasses stay on the head
const {Twin3,sp,rot,mix,cl,mouth}=require('./ep3twin');
const el=(x,y,rx,ry,n=40)=>{const o=[];for(let i=0;i<=n;i++){const a=i/n*2*Math.PI;o.push([x+rx*Math.cos(a),y+ry*Math.sin(a)]);}return o;};
const face=(S,H,W,f)=>{const LN='#7d3f28',lid=cl(f.lid??.3),g=f.gaze||[0,0],w=f.worry||0,b=f.brow||0,s=f.smile??-.35,op=cl(f.open||0),jw=(S.jw||0)*14;
 for(const q of[[[564,188],[584,192],[603,188]],[[542,199],[570,207],[590,208],[618,201]]])S.line(sp(q.map(([x,y])=>[x,y-b*5])),W,3,LN);
 if(lid>.88){S.line(sp([[495,266],[509,277],[528,281],[546,278],[561,268]]),W,7);S.line(sp([[605,267],[618,277],[634,280],[648,276],[658,267]]),W,6.6);}else{S.eye(S.D.eyes.N,W,lid,g,{pc:[529,269],pr:[11.5,12.5],pk:[19,13],lw:7,rim:5,hi:1,white:'#fffdf8',flick:[-4,2,4,2]});S.eye(S.D.eyes.F,W,lid,g,{pc:[632,269],pr:[10,12],pk:[15,13],lw:6.6,rim:5,hi:1,white:'#fffdf8',flick:[-3,2,4,2]});}
 if(lid<.9){S.line(sp([[508,303],[527,308],[546,301]]),W,3,LN);S.line(sp([[618,302],[634,306],[648,300]]),W,3,LN);}
 S.line([[482,264],[437,264]],W,8);S.line(sp([[568,268],[584,261],[598,267]]),W,8);S.line([[678,264],[688,264]],W,7);S.line(el(525,272,43,44),W,8);S.line(el(638,271,41,43),W,8);
 S.part('nose',W);
 const c=(1-Math.max(0,s))*1;S.line(sp([[556,322],[548,342-s*4],[535-Math.max(0,s)*8,374-Math.max(0,s)*20]]),W,4.4);S.line(sp([[616,326],[622,344],[623+Math.max(0,s)*7,370-Math.max(0,s)*18]]),W,4.4);
 const L=[549-Math.max(0,s)*13,364-Math.max(0,s)*9],R=[613+Math.max(0,s)*7,362-Math.max(0,s)*9];if(op>.06)mouth(S,(x,y)=>W(x,y+jw*.1),L,R,{open:op,wide:f.wide||0,smile:s},{h:44,lw:6,sag:12,tick:0});else{const k=24*s;S.line(sp([L,[mix(L[0],R[0],.3),mix(L[1],R[1],.3)+k],[mix(L[0],R[0],.68),mix(L[1],R[1],.68)+k],R]),W,6);S.line(sp([[570,372+k],[584,370+k],[598,372+k]]),W,3,LN);}
 for(const [n,o,d]of[['browN',[524,218],-1],['browF',[634,216],1]])S.part(n,(x,y)=>{const q=rot([x,y],o,d*(w*13-6-Math.min(0,s)*-10));return W(q[0],q[1]-b*12+(b<=0?5:0));});
 S.line(sp([[538,424+jw],[556,431+jw],[578,430+jw],[598,420+jw*.8]]),W,6);};
const HEAD=['head','nose','browN','browF'],JAW={head:{y0:376,y1:424,x0:440,x1:520,h:14}},UN=[[[440,390],[600,410],[604,430],[580,456],[556,506],[500,462],[452,420]],'#e49773'];
const Q={S:[380,600],E:[300,810],W:[440,920]},Hn={S:[380,600],E:[310,800],W:[318,930]};
const bev=()=>new Twin3({art:'bev',mid:500,sole:1500,hip:[480,870],top:440,breath:8,low:[],body:'torso',jaw:JAW,
 legs(S,p,W){const I=(x,y)=>[x+(p.x||0),y+(p.y||0)],st=p.pose==='stand';if(!st&&!p.noStool)S.part('stool',I);if(st)S.poly([[238,850],[330,850],[314,985],[246,985]],S.body,'#9b5655');for(const n of st?['backNs','backFs']:['backF'])S.part(n,S.body);S.part(st?'lowS':'low',st?W:I);},
 heads:{front:{part:'head',neck:[520,410],neckTo:100,neckPart:'neck',under:UN,face}},
 poses:{sit:{plant:{N:1},front:[{k:'N',part:'lapN',...Q}]},stand:{front:[{k:'N',part:'hangN',...Hn}]}}});
const M=[[.8692,-.0325,-80.92],[.0325,.8692,-28.74]],m=(x,y)=>[M[0][0]*x+M[0][1]*y+M[0][2],M[1][0]*x+M[1][1]*y+M[1][2]],P={S:[330,540],E:[310,655],W:[706,680]};
class Sc extends Twin3{bowl(W){super.part('bowl',W);}}
// her flat hand goes forward with the bowl; the body leans after it
const shove=u=>{const e=u*u*(3-2*u);return{chest:3.5*e,ik:{N:{x:34*e,y:-4*e,a:-3*e}},bowl:{x:34*e+(u>1?0:0),y:0}};};
const bevScone=()=>new Sc({art:'bevscone',mid:380,sole:1235,hip:[400,730],top:390,breath:7,low:[],body:'torso',jaw:JAW,borrow:[{from:'bev',M,head:HEAD},{from:'destable',M:[[.85,0,-86],[0,.85,28]],parts:{chair:'chair'}}],
 legs(S,p,W){const I=(x,y)=>[x+(p.x||0),y+(p.y||0)];if(!p.noChair)S.part('chair',I);S.part('low',I);},
 heads:{front:{part:'head',neck:m(520,410),neckTo:90,neckPart:'neck',under:[[[292,326],[420,340],[430,366],[412,398],[330,362]],'#e49773'],face}},
 poses:{push:{plant:{N:1},front:[{obj:1,draw:(S,W,p)=>{const b=p.bowl;if(b===false)return;S.bowl((x,y)=>[x+((b||{}).x||0)+(p.x||0),y+((b||{}).y||0)+(p.y||0)]);}},{k:'N',part:['pushN','sleeve'],...P}]}}});
module.exports={bev,bevScone,shove};
