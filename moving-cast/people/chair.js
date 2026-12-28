// The chairman, sitting at the parish table (Episode 2 scene 7), traced by build_table.py. He is cut off at y 957 = the back edge of the table.
// armN rests on the table. armF v:'glass' (S.hold draws what he holds, between his palm and his fingers) or v:'fist' (S.hold draws the handle in his fist). B.over(p) draws the arms again, for the part that lies on the table
module.exports=K=>{const {cl,mix,sm,rot,mouth}=K;const SN=[403,650],SF=[808,650],E=[845,903],W=[1052,946];
const B=new K.Biped({art:'chair',J:{hip:[640,1000],top:570,neck:[652,500],neckY:[570,470],hipN:[540,1010],hipF:[740,1010],knee:[740,1200],ank:[740,1400],toe:[800,1420],heel:[700,1420],SN,SF},
  arms:{armN:{E:[336,935],W:[600,955],hand:5,ew:46,sew:[-40,110],parts:[['armN']]},armF:{E,W,hand:11,ew:36,sew:[-40,100],parts:[['armFs']]},glass:{E,W,hand:11,ew:36,sew:[-40,100],parts:[['armFs']]},fist:{E,W,hand:11,ew:36,sew:[-40,100],parts:[['armFs']]}},
  draw(S,p){S.farArm(p);S.part('body',S.body);const hd=S.head,f=p.face||{},op=f.open||0,jw=op*20;
    S.part('hairF',hd);S.part('face',(x,y)=>{const w=sm(y,424,486)*sm(x,630,690);return hd(x-w*jw*.06,y+w*jw);});S.part('burnF',(x,y)=>hd(x,y+jw*.35*sm(y,390,470)));
    for(const [k,e]of[['N',{pc:[656,296],pr:[8.4,10.4],pk:[13,8],lw:6.4,flick:[-5,2,6,-2],rim:4.4,white:'#fffdf8'}],['F',{pc:[743,294],pr:[7.6,10],pk:[9,8],lw:5.8,flick:[-1,1,5,1],rim:4.4,white:'#fffdf8'}]])S.eye(S.D.eyes[k],hd,cl((f.lid??0)*.74+.26-(f.wide_||0)*.26),f.gaze||[0,0],e);
    S.line([[727,250],[722,266],[721,283],[732,299],[740,319],[747,350],[752,380]],hd,6.6);
    const mv=(x,y)=>hd(x,y+jw*.16);if(op>.07)mouth(S,mv,[664,430],[742,429],{open:op,wide:f.wide,smile:(f.smile??.1)*.6,skin:'#fbc79f'},{h:46,lw:6,sag:10,tick:0});else{const s=(f.smile??0)*15;S.line([[659,432-s*.6],[668,430-s*.2],[692,429+s*.6],[720,428.5+s*.6],[740,428-s*.2],[746,428.5-s*.7]],hd,5.6);}
    S.part('hair',(x,y)=>hd(x,y+jw*.35*sm(y,400,480)*sm(x,590,630)));S.part('ear',hd);const br=f.brow||0,wr=f.worry||0;S.part('browN',(x,y)=>{const q=rot([x,y],[650,240],-wr*8);return hd(q[0],q[1]-br*14);});S.part('browF',(x,y)=>{const q=rot([x,y],[758,240],wr*8);return hd(q[0],q[1]-br*13);});
    S.arms('N');}});
B.farArm=function(p){const S=this,a=p.armF||{},A=S.arm.F;if(a.v==='fist'){S.part('fist',A.hand);S.part('armFs',A.fn);if(S.hold)S.hold(S,A.hand);S.part('fingers',A.hand);}else{S.part('armFs',A.fn);S.part('palm',A.hand);if(S.hold)S.hold(S,A.hand);S.part('thumb',A.hand);S.part('fing',A.hand);}};
B.over=function(p){this.farArm(p);this.arms('N');};
const d0=B.draw.bind(B);B.draw=(c,p,T,s)=>{p.legs=p.legs||{N:{x:540,y:1400,a:0},F:{x:740,y:1400,a:0}};return d0(c,p,T,s);};return B;};
