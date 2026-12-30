// Doctor Semmelweis, traced from vienna/semm-wash.png (head, legs) and depth/office3, showme, coat (coat, arms)
module.exports=K=>{const {cl,mix,sm,rot,mouth}=K,HA=()=>require('../handacts'),wet=p=>['armN','armF'].some(k=>p[k]&&(p[k].fx||/^(nLace|fLace)$/.test(p[k].v)));   // handacts is loaded only for washing hands: loading it (act5.js) moves the ground line of scenes that use acting.js

const AR=JSON.parse(require('fs').readFileSync(__dirname+'/../art/semm-arms.json')),OV=/^(foldF|rubF|showF|heldF)$/;      // whole drawn arms (build_semm7c.py). those in front of the coat are drawn over it
const S0=[301,664],SF=[652,669],DN=[16,14],DF=[-24,24];
const seat=A=>{for(const k in A){if(k==='washN'||k==='washF')continue;const v=A[k],d=/^(armN|point|n[A-Z])/.test(k)?DN:DF;v.E=[v.E[0]+d[0],v.E[1]+d[1]];v.W=[v.W[0]+d[0],v.W[1]+d[1]];}return A;};
return {art:'semm',J:{ny:35,hip:[520,1090],top:620,neck:[505,560],neckY:[640,520],hipN:[430,1100],hipF:[560,1100],knee:[560,1440],ank:[552,1800],toe:[745,1908],heel:[492,1888],
  legs:{N:{hip:[430,1100],knee:[385,1460],ank:[338,1835],toe:[480,1950],heel:[284,1930]},F:{hip:[560,1100],knee:[560,1440],ank:[552,1800]}},SN:S0,SF},
  // new hands (build_semmhands.py). His right arm (near): nBack nPencil nPoint nWash. His left arm (far): fPencil fPinch fGrip fPoint fFlat fRelax fPalm fUp fWave fHold fFist fWash. For washing (build_washholds.py, used through handacts.js hold()): nOver fOver nLace fLace nFistw fThumb
  arms:{...Object.fromEntries(Object.entries(AR).map(([k,q])=>[k,{...q,ew:48,sew:[-40,80],parts:[[k]]}])),openN:{E:[261,943],W:[407,970],hand:35,ew:46,sew:[-40,80],parts:[['armNo']]},openF:{E:[679,922],W:[725,948],hand:38,ew:44,sew:[-40,80],parts:[['armFo']]},...seat({...Object.fromEntries(['nBack','nPencil','nPoint','nWash','nOver','nLace','nFistw'].map(k=>[k,{E:[290,935],W:[622,806],hand:-22,ew:50,sew:[-50,110],parts:[[k],['slNn']]}])),...Object.fromEntries(['fPencil','fPinch','fGrip','fPoint','fFlat','fRelax','fPalm','fUp','fWave','fHold','fFist','fWash','fOver','fLace','fThumb'].map(k=>[k,{E:[667,911],W:[982,802],hand:-20,ew:50,sew:[-50,110],parts:[[k],['slFn']]}])),
    armN:{E:[222,935],W:[258,1165],hand:80,ew:46,sew:[-50,110],parts:[['armN']]},point:{E:[290,935],W:[640,800],ew:50,sew:[-50,110],parts:[['armNp']]},washN:{E:[372,888],W:[690,955],ew:46,sew:[-50,110],parts:[['armNw']]},
    heldF:{E:[754,841],W:[944,596],hand:-40,ew:50,sew:[-50,110],parts:[['heldF']]},armF:{E:[706,924],W:[743,1162],hand:85,ew:44,sew:[-40,90],parts:[['armF']]},pointF:{E:[667,911],W:[999,783],ew:50,sew:[-50,110],parts:[['armFq']]},palm:{E:[738,935],W:[880,790],hand:-8,ew:44,sew:[-40,90],parts:[['armFp']]},washF:{E:[668,880],W:[780,940],ew:40,sew:[-40,90],parts:[['armFw']]},headF:{E:[905,745],W:[720,560],ew:50,sew:[-40,90],parts:[['armFh']]}})},
  draw(S,p){if(wet(p))HA().flex(S,p);const J=S.J,hd=S.head,f=p.face||{},cs=p.coat||0,cy=p.coaty||0;
    // the skirts of the coat swing after him
    // cs = how far it trails; and a knee that comes forward or goes back takes the cloth in front of it along
    const LGS=J.legs,kn=k=>S.leg[k].kn[0]-S.body(...LGS[k].hip)[0]-(LGS[k].knee[0]-LGS[k].hip[0]),kN=kn('N'),kF=kn('F');
    const skirt=(k,q,x0,x1)=>(x,y)=>{const b=S.body(x,y),u=sm(y,1000,1520),w=x0===undefined?.5:sm(x,x0,x1),push=u*(Math.max(0,q)*mix(.12,.62,w)+Math.min(0,q)*mix(.55,.10,w));return[b[0]+u*u*(cs*k*30)+push,b[1]-u*u*(Math.abs(cs*k)*7+cy*10)-Math.abs(push)*.10];};
    // behind a deeply bent knee the cloth folds over itself: filled this way it stays cloth, with no little holes
    const LEG=(k,W)=>{const c=S.c,f=c.fill;c.fill=()=>f.call(c,'nonzero');S.part('leg'+k,W);delete c.fill;};
    const leg=k=>(x,y)=>{const b=S.body(x,y),l=S.leg[k].fn(x,y),w=sm(y,1070,1240);return[mix(b[0],l[0],w),mix(b[1],l[1],w)];};
    const aF={...(p.armF||{})},aN=p.armN||{};if(OV.test(aF.v||''))aF.over=true;if(aF.behind)S.arms('F');S.part('coatB',skirt(.8,(kN+kF)*.35));const LO=p.legOrder||['F','N'];for(const k of LO){S.part('boot'+k,S.leg[k].boot2);LEG(k,leg(k));}
    if(!aF.over&&!aF.behind)S.arms('F');S.part('neck',S.neck);S.line([[463,452],[460,480],[458,506],[465,534],[482,566]],S.neck,9);S.part('vest',S.body);S.part('coatF',skirt(1,kF,590,690));if(!aF.over)S.part('shF',S.body);S.part('coatN',skirt(1,kN,220,410));if(aF.over){S.arms('F');S.part('shF',S.body);}const grip=()=>{if(aF.v==='washF'&&aN.v==='washN')S.part('armFwG',S.arm.F.fn);};      // washing: his left fingers close round the edge of the right hand
    if(!aN.late){S.arms('N');S.part('shN',S.body);wet(p)&&HA().laced(S,p);grip();}
    // head
    const h=p.hair||0,hr=(x,y)=>{const w=sm(Math.hypot(x-590,y-420),190,360),q=rot([x,y],[560,330],h*w);return hd(q[0],q[1]);},op=f.open||0,jw=op*20,ch=f.chin||0;
    S.part('hairF',hr);S.part('face',(x,y)=>{const w=sm(y,474,520)*sm(x,500,570);return hd(x-w*jw*.1,y+w*(jw+ch));});
    for(const [k,e]of[['N',{pc:[602,340],pr:[9,11],pk:[13,9],lw:7,flick:[-7,3,9,0],rim:5,low:f.low,white:'#fffdf8'}],['F',{pc:[684,340],pr:[8,10.5],pk:[8,9],lw:6.4,flick:[-2,1,7,3],rim:5,low:f.low,white:'#fffdf8'}]])S.eye(S.D.eyes[k],hd,cl((f.lid??.0)+.14),f.gaze||[0,0],e);
    const mv=(x,y)=>hd(x,y+jw*.2);if(op>.07)mouth(S,mv,[600,487],[668,485],{open:op,wide:f.wide,smile:(f.smile||0)*.6-.1},{h:44,lw:6,sag:10,tick:0});else{const s=(f.smile??-.15)*7;S.line([[616,497],[628,496+s],[646,495+s],[660,491]],hd,4.6);}
    S.part('burnF',hd);S.part('tash',(x,y)=>{const w=Math.abs(x-640)/90;return hd(x,y-op*3+(f.tashy||0)*w-(f.smile||0)*3*w*w);});S.part('nose',hd);S.part('hair',hr);S.part('ear',hd);
    const br=f.brow||0,wr=f.worry||0;S.part('browN',(x,y)=>{const q=rot([x,y],[606,272],-wr*9);return hd(q[0],q[1]-br*14);});S.part('browF',(x,y)=>{const q=rot([x,y],[694,278],wr*9);return hd(q[0],q[1]-br*13);});
    if(aN.late){S.arms('N');wet(p)&&HA().laced(S,p);}if(S.onTop)S.onTop(S,p);}};};
