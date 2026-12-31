// Des from the front, washing his hands (Episode 3). parts: build_deswash.py. to be seen from the belt up: the drawing ends at y 1345 (behind the sink). middle x 570, sink edge about y 1240
// pose: wash. {...wash(t, kind)} moves the hands: 'backs' | 'thumbs' | 'between' (or mix them: washAll(t) does all three, 2.4 s each). p.foam 0..1 (default 1), p.t for the bubbles. his brows rest softly (the drawn ones were stern)
const {Twin3,sp,rot,mix,sm,sin,cos,cl}=require('./ep3twin'),desface=require('./desface');
const TH=[[[496,292],[504,287],[516,284]],[[650,292],[642,287],[630,284]],[[494,350],[504,358],[518,360],[532,354],[544,344]],[[602,344],[614,354],[628,360],[642,357],[652,350]],[[469,318],[478,319],[486,322]],[[472,339],[478,335],[486,332]],[[676,318],[668,319],[660,322]],[[674,339],[668,335],[660,332]],[[472,406],[478,394],[486,386],[496,381]],[[673,406],[667,394],[660,386],[650,381]],[[412,353],[415,340],[424,333],[436,336]],[[442,354],[433,360],[432,372],[442,382]],[[734,353],[730,340],[721,333],[709,336]],[[703,354],[712,360],[713,372],[703,382]]];
const f0=desface({eyes:{N:{k:'N',pc:[523,317],pr:[11,12],pk:[15,9],flick:[-1,3,2,3],under:30},F:{k:'F',pc:[622,317],pr:[11,12],pk:[15,9],flick:[-2,3,1,3],under:30}},thin:TH,m:{L:[540,474],R:[605,474],h:42,jaw:16,line:[[552,487],[566,490],[580,490],[594,487]],w:4.5},tash:{n:'tash',c:[572,440],w:130},nose:'nose',
 brows:[['browN',[514,268],-1],['browF',[632,268],1]],soft:21});
const face=(S,H,W,f)=>{f0(S,H,(x,y)=>W(x,y),{...f,brow:(f.brow||0)+.45});S.line(sp([[556,300],[561,318],[558,348],[547,374],[537,394]]),W,6);S.line(sp([[591,300],[586,318],[589,348],[600,374],[609,394]]),W,6);};
const el=(x,y,r,q=r)=>{const o=[];for(let i=0;i<20;i++){const t=i/10*Math.PI;o.push([x+r*cos(t),y+q*sin(t)]);}return o;};
// foam: round puffs, one outline round the whole heap
const FN=[[432,948,17],[452,958,14],[408,968,19],[388,992,20],[374,1012,14],[371,1030,12]],FF=[[606,1004,17],[626,1016,18],[640,1034,17],[656,1048,16],[674,1062,17],[652,1078,17],[628,1092,17],[604,1104,18],[580,1112,20],[556,1106,15],[640,1108,13]],FB=[[422,1092,14],[440,1100,13],[460,1098,16],[480,1106,11]];
const heap=(S,Q,W,k)=>{if(k<=.02)return;const q=Q.map(([x,y,r],i)=>[x,y,r*k*(1+.05*sin((S.p.t||0)*3+i*2.1))]);for(const [x,y,r]of q)S.poly(el(x,y,r+4.5),W,'#6f93b5');for(const [x,y,r]of q)S.poly(el(x,y,r),W,'#d3e8fb');for(const [x,y,r]of q)S.poly(el(x-r*.1,y-r*.14,r*.86),W,'#ffffff');};
const bubbles=(S,p)=>{const k=p.foam??1,t=p.t||0,B=[[350,1108,14],[392,1104,8],[450,916,13],[482,890,11],[640,962,9],[668,1002,13],[700,1040,8],[420,900,8]];if(k<.05)return;B.forEach(([x,y,r],i)=>{const u=(t*.16+i*.37)%1,g=r*k*Math.min(1,u*6)*(u>.93?0:1),X=x+8*sin(t*1.7+i*2),Y=y-u*95+20,W=S.body;if(g<2)return;S.poly(el(X,Y,g+2.6),W,'#6f93b5');S.poly(el(X,Y,g),W,'#d9ecfb');S.poly(el(X-g*.12,Y-g*.2,g*.72),W,'#ffffff');});};
const wash=(t,kind='backs',v=1)=>{const a=t*v*2*Math.PI*1.5,s=sin(a),c=cos(a);
 if(kind==='thumbs')return{t,ik:{N:{x:46+13*c,y:16+11*s,a:12+7*s},F:{x:-8-6*c,y:-4,a:-3*s}}};
 if(kind==='between')return{t,ik:{N:{x:-14+17*s,y:26+7*s,a:13},F:{x:10-13*s,y:-12-5*s,a:-6}}};
 return{t,ik:{N:{x:27*s,y:11*s,a:3*c},F:{x:-17*s,y:-7*s,a:-2*c}}};};
const washAll=(t,each=2.4)=>{const K=['backs','thumbs','between'],n=Math.floor(t/each),u=t-n*each,A=wash(t,K[n%3]),B=wash(t,K[(n+1)%3]),w=sm(u,each-.45,each),m=k=>({x:mix(A.ik[k].x,B.ik[k].x,w),y:mix(A.ik[k].y,B.ik[k].y,w),a:mix(A.ik[k].a,B.ik[k].a,w)});return{t,ik:{N:m('N'),F:m('F')}};};
const N={S:[350,720],E:[150,955],W:[345,1012]},F={S:[790,720],E:[985,960],W:[720,1070]};
const desWash=()=>new Twin3({art:'deswash',mid:570,sole:1345,hip:[570,1235],top:650,breath:8,low:['low'],body:'torso',jaw:{head:{y0:476,y1:540,x0:-10,x1:0,h:16}},
 heads:{front:{part:'head',neck:[572,556],neckTo:120,neckPart:'neck',under:[[[520,480],[624,480],[624,600],[572,680],[520,600]],'#cd7955'],face}},
 poses:{wash:{front:[{k:'F',part:['armF','armFs'],...F},{k:'F',with:true,part:[],after:(S,W,p)=>{heap(S,FB,W,p.foam??1);heap(S,FF,W,p.foam??1);},...F,stiff:[]},{k:'N',part:['armN','armNs'],...N},{k:'N',with:true,part:[],after:(S,W,p)=>{heap(S,FN,W,p.foam??1);bubbles(S,p);},...N,stiff:[]}]}}});
module.exports={desWash,wash,washAll};
