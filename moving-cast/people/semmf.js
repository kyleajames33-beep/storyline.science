// Semmelweis from the front (depth/semm-front.png, hands.png, semm-climb2.png). N is the arm on our left, F on our right. armN/armF v:'up' = hands held up in front of him
module.exports=K=>{const {cl,mix,sm,rot,mouth}=K;
return {art:'semmf',J:{hip:[985,850],top:440,neck:[985,392],neckY:[420,372],hipN:[930,860],hipF:[1040,860],knee:[1040,1060],ank:[1040,1290],SN:[802,430],SF:[1178,430]},
  arms:{armN:{E:[738,650],W:[925,640],hand:0,ew:30,sew:[-40,90],parts:[['armL']]},armF:{E:[1238,640],W:[1140,590],hand:-120,ew:30,sew:[-40,90],parts:[['armR']]},upN:{E:[734,680],W:[822,578],hand:-52,ew:34,sew:[-30,80],parts:[['upL']]},upF:{E:[1246,680],W:[1158,578],hand:-128,ew:34,sew:[-30,80],parts:[['upR']]}},
  draw(S,p){const hd=S.head,b=S.body,f=p.face||{},cs=p.coat||0,cy=p.coaty||0,lf=p.lift||{},base=S.tint;const pale=p.pale||0;
    if(pale>0){const P={'#fabf93':'#e6d9c8','#d98f6c':'#b9a79a','#a8603f':'#7d6a62'},hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));S.tint=c=>{if(!P[c])return base(c);const a=hx(c),d=hx(P[c]);return base('#'+a.map((v,i)=>Math.round(mix(v,d[i],pale)).toString(16).padStart(2,'0')).join(''));};}
    const skirt=k=>(x,y)=>{const q=b(x,y),u=sm(y,740,1020);return[q[0]+u*u*(cs*22+k*cy*16),q[1]-u*u*cy*14];};
    // a leg coming towards us: the knee rises, the thigh gets shorter, the shin comes up behind it
    const leg=k=>{const L=lf[k]||0,s=k==='L'?-1:1,ya=k==='L'?1228:1296,yk=1058;return(x,y)=>{const q=b(x,y),u=sm(y,760,860);let Y=y,X=x;if(y>860){const t=y<yk?(y-860)/(yk-860)*110:y<ya?110+(y-yk)/(ya-yk)*52:162;Y=y-L*t;const cx=k==='L'?900:1045,g=1+.10*L*cl((y-900)/200);X=cx+(x-cx)*g+s*L*16*sm(y,860,1040)+(p.legx||0)*sm(y,900,1200);}return[mix(q[0],X+(p.x||0),u),mix(q[1],Y+(p.ly||0),u)];};};
    if(p.legs2!==false){S.part('coatB',skirt(0));const o=(lf.L||0)>(lf.R||0)?['R','L']:['L','R'];for(const k of o){S.part('boot'+k,leg(k));S.part('leg'+k,leg(k));}}
    const aN=p.armN||{},aF=p.armF||{},up=aN.v==='upN';S.part('neck',S.neck);S.part('vest',b);S.part('coatL',skirt(-1));S.part('coatR',skirt(1));
    if(!up){S.arms('F');const A=S.arm.N;S.part('cloth',(x,y)=>{const q=A.hand(x,y),w=sm(y,560,720);return[q[0]+w*(p.cloth||0)*10,q[1]];});S.arms('N');}
    const op=f.open||0,jw=op*15,hr=(x,y)=>{const w=sm(Math.hypot(x-990,y-260),110,190),q=rot([x,y],[990,220],(p.hair||0)*w);return hd(q[0],q[1]);};
    S.part('earL',hd);S.part('earR',hd);S.part('face',(x,y)=>{const w=sm(y,330,372);return hd(x,y+w*jw);});
    for(const [k,e]of[['L',{pc:[966,243],pr:[6.6,8],pk:[9,7],lw:5,flick:[-3,2,3,0],rim:3.2,low:f.low,white:'#fffdf8'}],['R',{pc:[1041,243],pr:[6.6,8],pk:[9,7],lw:5,flick:[-3,0,3,2],rim:3.2,low:f.low,white:'#fffdf8'}]]){const E=f.wide_?S.D.eyes[k].map(([x,y])=>{const c=k==='L'?[963,243]:[1041,243];return[c[0]+(x-c[0])*(1+.14*f.wide_),c[1]+(y-c[1])*(1+.36*f.wide_)];}):S.D.eyes[k];S.eye(E,hd,cl((f.lid||0)+.10-(f.wide_||0)*.1),f.gaze||[0,0],e);}
    const mv=(x,y)=>hd(x,y+jw*.2);if(op>.07)mouth(S,mv,[978,346],[1032,346],{open:op,wide:f.wide,smile:(f.smile||0)*.6-.15},{h:32,lw:4.4,sag:8,tick:0});else{const s=(f.smile??-.2)*5;S.line([[990,345-s*.4],[1000,346+s*.6],[1010,346+s*.6],[1020,344-s*.4]],hd,3.6);}
    S.part('tash',(x,y)=>{const w=Math.abs(x-1005)/60;return hd(x,y-op*2+(f.tashy||0)*w);});S.part('nose',hd);S.part('hair',hr);
    const br=f.brow||0,wr=f.worry||0;S.part('browL',(x,y)=>{const q=rot([x,y],[962,204],-wr*9);return hd(q[0],q[1]-br*9);});S.part('browR',(x,y)=>{const q=rot([x,y],[1046,204],wr*9);return hd(q[0],q[1]-br*9);});
    if(up){S.arms('N');S.arms('F');}if(S.onTop)S.onTop(S,p);S.tint=base;}};};
