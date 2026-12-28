// Professor Klein at his desk, traced from depth/klein.png. He faces left. p.under: hands gone into his lap (behind the desk)
module.exports=K=>{const {cl,mix,sm,rot,mouth,sin}=K;const J={hip:[1290,980],top:500,neck:[1252,430],neckY:[475,415],hipN:[1250,980],hipF:[1330,980],knee:[1330,1200],ank:[1330,1400],toe:[1400,1440],heel:[1300,1440],SN:[1528,530],SF:[1040,520]};
return {art:'klein',J,arms:{armN:{E:[1562,800],W:[1384,888],hand:172,ew:50,sew:[-60,90],parts:[['armN']]},armF:{E:[948,702],W:[864,806],hand:150,ew:40,sew:[-60,80],parts:[['armF']]}},
  draw(S,p){const hd=S.head,f=p.face||{},op=f.open||0,jw=op*17;S.part('body',S.body);if(p.underF)S.arms('F');if(p.underN)S.arms('N');S.part('neck',S.neck);S.part('collar',S.neck);
    const jaw=(x,y)=>{const w=sm(y,358,404)*sm(x,1130,1165)*(1-sm(x,1300,1340));return hd(x,y+w*jw);};S.part('head',jaw);
    for(const [k,e]of[['N',{pc:[1262,267],pr:[6,6.6],pk:[11,7],lw:5,flick:[-3,2,5,2],rim:3,iris:'#7e878c',white:'#fdfaf3'}],['F',{pc:[1172,266],pr:[5.6,6.6],pk:[10,7],lw:5,flick:[-5,2,2,2],rim:3,iris:'#7e878c',white:'#fdfaf3'}]])S.eye(S.D.eyes[k],hd,cl((f.lid??0)+.2),f.gaze||[0,0],e);
    S.line([[1143,238],[1139,258],[1138,296],[1141,328]],hd,5);
    // spectacles
    const ring=(cx,cy,rx,ry)=>{const o=[];for(let i=0;i<=34;i++){const u=i/34*2*Math.PI;o.push([cx+rx*Math.cos(u),cy+ry*sin(u)]);}return o;},wire=(Q,a,b)=>{S.line(Q,hd,a);S.line(Q,hd,b,'#c49a45');};
    wire([[1286,278],[1304,276],[1366,261]],7,3.6);wire([[1137,272],[1127,272]],8,4);wire([[1196,268],[1203,263],[1211,262],[1218,264],[1225,269]],8,4);wire(ring(1166,272,29,31),8,4);wire(ring(1257,272,32,33),8,4);
    if(op>.07)mouth(S,(x,y)=>hd(x,y+jw*.15),[1184,358],[1250,360],{open:op,wide:f.wide,smile:(f.smile||0)*.5},{h:42,lw:5,sag:8,tick:0});else{const s=(f.smile??0)*6;S.line([[1178,360-s*.4],[1184,358],[1200,360+s],[1220,360+s],[1240,359+s*.5],[1250,358],[1256,364-s]],hd,4.4);}
    const br=f.brow||0,wr=f.worry||0,bw=(Q,o,a)=>{const W=(x,y)=>{const q=rot([x,y],o,a);return hd(q[0],q[1]-br*11);};S.poly(Q,W,'#8d877d');S.line(Q.concat([Q[0]]),W,4.4);};
    bw([[1229,216],[1238,211],[1262,215],[1284,221],[1296,234],[1303,248],[1286,236],[1262,230],[1238,229]],[1262,222],wr*9);bw([[1141,240],[1146,228],[1158,220],[1176,217],[1189,213],[1194,220],[1190,229],[1172,232],[1154,235]],[1168,224],-wr*9);
    const ext=p.ext||0,dk=(x,y)=>[x,y>1076?y+ext:y];S.part('desk',dk);if(S.onDesk)S.onDesk(S,p);if(!p.underF)S.arms('F');if(!p.underN)S.arms('N');}};};
