// Des's face for every Episode 3 drawing of him: the head is a traced piece without eyes, brows, nose, moustache and mouth. brows, moustache and nose are pieces of their own, eyes and mouth are drawn here.
// eyes.N.shut: the line of the closed eye, for big round eyes
// o.mid(S,W,f): drawn after the eyes, before mouth, moustache and nose (Kevin's glasses)
// o: {eyes:{N:{k,pc,pr,pk},F:{...}}, thin:[brown lines], bridge:[the line of the nose beside the far eye], m:{L,R (corners of the mouth, hidden under the moustache), h, line:[4 points of the shut mouth]}, tash:{n,c:[x,y] its middle,w}, nose, brows:[[part,[x,y],-1|1],...], soft: how much gentler than drawn the brows rest (degrees), hair:[wisps]}
const {sp,taper,...C}=require('./ep3twin');const {cl,mix,sm,rot,mouth,sin}=C;const LN='#b3643f';
module.exports=o=>(S,H,W,f)=>{const lid=cl(f.lid||0),g=f.gaze||[0,0],w=f.worry||0,b=f.brow||0,op=cl(f.open||0),s=f.smile??.35,jw=(S.jw||0)*((o.m||{}).jaw??16);
 for(const q of o.thin||[])S.line(sp(q),W,3.2,LN);
 for(const k of['F','N']){const e=o.eyes[k];if(!e)continue;const E=S.D.eyes[e.k];if(e.shut&&lid>.88){S.line(sp(e.shut),W,e.sw||6.4);continue;}S.eye(E,W,lid,g,{white:'#fffdf8',lw:6.4,...e});if(e.ring&&lid<.2)S.line(E.concat([E[0]]),W,e.ring);if(lid<.9&&e.under!==0){let x0=1e9,x1=-1e9;for(const q of E){x0=Math.min(x0,q[0]);x1=Math.max(x1,q[0]);}const c=(x0+x1)/2,yb=E.reduce((a,q)=>Math.max(a,q[1]),-1e9),B=E.filter(q=>q[1]>yb-(e.under||16));B.sort((a,z)=>a[0]-z[0]);if(B.length>2)S.line(B,W,2.8,e.uc||LN);}}
 if(o.bridge){const q=sp(o.bridge);S.line(q.slice(0,Math.ceil(q.length*.3)),W,4.4);S.line(q.slice(Math.floor(q.length*.22)),W,7);}
 if(o.mid)o.mid(S,W,f);
 const m=o.m;if(m){if(op>.06)mouth(S,(x,y)=>W(x,y+jw*.1),m.L,m.R,{open:op,wide:f.wide||0,smile:s*.7},{h:m.h||38,lw:m.lw||6,sag:6,tick:0});else S.line(sp(m.line.map(([x,y],i)=>[x,y+(s-.35)*[-5,2.4,2.4,-5][i]])),W,m.w||4,m.col||'#a8552f');}
 if(o.tash){const t=o.tash;S.part(t.n,(x,y)=>{const a=Math.abs(x-t.c[0])/t.w,q=rot([x,y],t.c,f.tash||0);return W(q[0],q[1]+jw*.10*a-(s-.35)*5*a*a+(op>.06?-1.5*op:0));});}
 if(o.nose)S.part(o.nose,W);
 for(const [n,c,d]of o.brows||[])S.part(n,(x,y)=>{const q=rot([x,y],c,d*(w*11+(o.soft||0)));return W(q[0],q[1]-b*12);});
 const t=f.t||0;(o.hair||[]).forEach((q,i)=>taper(S,(x,y)=>{const a=q[0],k=Math.hypot(x-a[0],y-a[1])/60,z=rot([x,y],a,sin(t*1.6+i*1.3)*3*k);return W(z[0],z[1]);},q,7,'#8d8683',true));
};
