// Doctor Semmelweis, traced from vienna/semm-wash.png (head, legs) and depth/office3, showme, coat (coat, arms)
module.exports=K=>{const {cl,mix,sm,rot,mouth}=K,HA=()=>require('../handacts'),wet=p=>['armN','armF'].some(k=>p[k]&&(p[k].fx||/^(nLace|fLace)$/.test(p[k].v)));   // handacts is loaded only for washing hands: loading it (act5.js) moves the ground line of scenes that use acting.js

const S0=[285,650],SF=[676,645];
return {art:'semm',J:{hip:[520,1090],top:620,neck:[505,560],neckY:[640,520],hipN:[430,1100],hipF:[560,1100],knee:[560,1440],ank:[552,1800],toe:[770,1900],heel:[484,1886],
  legs:{N:{hip:[430,1100],knee:[385,1460],ank:[338,1835]},F:{hip:[560,1100],knee:[560,1440],ank:[552,1800]}},SN:S0,SF},
  // new hands (build_semmhands.py). His right arm (near): nBack nPencil nPoint nWash. His left arm (far): fPencil fPinch fGrip fPoint fFlat fRelax fPalm fUp fWave fHold fFist fWash. For washing (build_washholds.py, used through handacts.js hold()): nOver fOver nLace fLace nFistw fThumb
  arms:{...Object.fromEntries(['nBack','nPencil','nPoint','nWash','nOver','nLace','nFistw'].map(k=>[k,{E:[290,935],W:[622,806],hand:-22,ew:50,sew:[-50,110],parts:[[k],['slNn']]}])),...Object.fromEntries(['fPencil','fPinch','fGrip','fPoint','fFlat','fRelax','fPalm','fUp','fWave','fHold','fFist','fWash','fOver','fLace','fThumb'].map(k=>[k,{E:[667,911],W:[982,802],hand:-20,ew:50,sew:[-50,110],parts:[[k],['slFn']]}])),
    armN:{E:[222,935],W:[258,1165],hand:80,ew:46,sew:[-50,110],parts:[['armN']]},point:{E:[290,935],W:[640,800],ew:50,sew:[-50,110],parts:[['armNp']]},washN:{E:[372,888],W:[690,955],ew:46,sew:[-50,110],parts:[['armNw']]},
    armF:{E:[690,925],W:[722,1140],hand:85,ew:44,sew:[-40,90],parts:[['armF']]},pointF:{E:[667,911],W:[999,783],ew:50,sew:[-50,110],parts:[['armFq']]},palm:{E:[738,935],W:[880,790],hand:-8,ew:44,sew:[-40,90],parts:[['armFp']]},washF:{E:[668,880],W:[780,940],ew:40,sew:[-40,90],parts:[['armFw']]},headF:{E:[905,745],W:[720,560],ew:50,sew:[-40,90],parts:[['armFh']]}},
  draw(S,p){if(wet(p))HA().flex(S,p);const J=S.J,hd=S.head,f=p.face||{},cs=p.coat||0,cy=p.coaty||0;
    // the skirts of the coat swing after him
    const skirt=k=>(x,y)=>{const b=S.body(x,y),u=sm(y,980,1500);return[b[0]+u*u*(cs*k*26),b[1]-u*u*(Math.abs(cs*k)*6+cy*10)];};
    const leg=k=>(x,y)=>{const b=S.body(x,y),l=S.leg[k].fn(x,y),w=sm(y,1070,1240);return[mix(b[0],l[0],w),mix(b[1],l[1],w)];};
    S.part('coatB',skirt(.7));const LO=p.legOrder||['F','N'];for(const k of LO){S.part('boot'+k,S.leg[k].boot2);S.part('leg'+k,leg(k));}
    const aF=p.armF||{},aN=p.armN||{};if(!aF.over)S.arms('F');S.part('neck',S.neck);S.line([[463,452],[460,480],[458,506],[465,534],[482,566]],S.neck,9);S.part('vest',S.body);S.part('coatF',skirt(1));S.part('coatN',skirt(1));if(aF.over)S.arms('F');if(!aN.late){S.arms('N');wet(p)&&HA().laced(S,p);}
    // head
    const h=p.hair||0,hr=(x,y)=>{const w=sm(Math.hypot(x-590,y-420),190,360),q=rot([x,y],[560,330],h*w);return hd(q[0],q[1]);},op=f.open||0,jw=op*20,ch=f.chin||0;
    S.part('hairF',hr);S.part('face',(x,y)=>{const w=sm(y,474,520)*sm(x,500,570);return hd(x-w*jw*.1,y+w*(jw+ch));});
    for(const [k,e]of[['N',{pc:[602,340],pr:[9,11],pk:[13,9],lw:7,flick:[-7,3,9,0],rim:5,low:f.low,white:'#fffdf8'}],['F',{pc:[684,340],pr:[8,10.5],pk:[8,9],lw:6.4,flick:[-2,1,7,3],rim:5,low:f.low,white:'#fffdf8'}]])S.eye(S.D.eyes[k],hd,cl((f.lid??.0)+.14),f.gaze||[0,0],e);
    const mv=(x,y)=>hd(x,y+jw*.2);if(op>.07)mouth(S,mv,[600,487],[668,485],{open:op,wide:f.wide,smile:(f.smile||0)*.6-.1},{h:44,lw:6,sag:10,tick:0});else{const s=(f.smile??-.15)*7;S.line([[616,497],[628,496+s],[646,495+s],[660,491]],hd,4.6);}
    S.part('burnF',hd);S.part('tash',(x,y)=>{const w=Math.abs(x-640)/90;return hd(x,y-op*3+(f.tashy||0)*w-(f.smile||0)*3*w*w);});S.part('nose',hd);S.part('hair',hr);S.part('ear',hd);
    const br=f.brow||0,wr=f.worry||0;S.part('browN',(x,y)=>{const q=rot([x,y],[606,272],-wr*9);return hd(q[0],q[1]-br*14);});S.part('browF',(x,y)=>{const q=rot([x,y],[694,278],wr*9);return hd(q[0],q[1]-br*13);});
    if(aN.late){S.arms('N');wet(p)&&HA().laced(S,p);}if(S.onTop)S.onTop(S,p);}};};
