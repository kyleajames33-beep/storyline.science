// Jayden from behind at the scoreboard, right hand up with a piece of chalk, blanket over his left shoulder, face from the side (Episode 3). parts: build_jayboard.py
// pose: write. looks: tired (as drawn), awake. the chalk's tip is at TIP=(843,182): arm.N.{x,y} moves the hand, the arm follows (about -130..60 across, -40..170 down); p.chalk:false = no chalk; p.hold=(S,W)=>draw something else in the hand (a rag), W maps [0,0] to where the chalk starts
// writeAt(u,{x0,x1,y,h,n}) = the hand writing a word, u 0..1; rubAt(t,{x0,x1,y}) = wiping to and fro. S.tip = where the chalk's tip is now. soles y 1620, middle x 420
const {Plus,sm,rot,cl,mix,sp,sin,cos}=require('../twinplus'),{looks}=require('./jayface');
const N={S:[548,520],E:[694,469],W:[766,312]},F={S:[222,570],E:[180,770],W:[150,950]},TIP=[843,182],BUTT=[792,216];
const f=looks({neck:[448,396],neckTo:46,neckFrom:-40,neckPart:'neck',lid0:.02,eyes:{N:{k:'N',pc:[513,267],pr:[5.8,10.6],pk:[6,7],lw:6,rim:4,flick:[-1,1,2,-1]}},mouth:null,browsT:[['browN',[496,217],-1]],browsA:[['browNA',[496,211],-1]],
 linesT:[[[[496,258],[498,243],[506,230],[514,238],[521,247]],2.8,'#5b2a1a'],[[[528,287],[527,293],[518,295]],2.4,'#8a4a2c']],linesA:[[[[500,247],[506,238],[512,238]],2.6,'#5b2a1a']]});
f.tired.mouth=f.awake.mouth=null;f.tired.eyes={N:{...f.tired.eyes.N,k:'NT'}};f.awake.lid0=.03;
// a mouth seen from the side: a cut in the edge of the face
const side=(S,W,g)=>{const op=cl(g.open||0),s=g.smile||0;if(op<.07){S.line(sp([[552,348+s*-7],[558,341-s*2],[566,337]]),W,4.6);return;}const c=[549-(g.wide||0)*3+op*2,345],h=6+17*op,Q=[c,...sp([[554,339],[561,334],[569,332]]),...sp([[570,337],[566,337+h*.6],[562,338+h]]),...sp([[560,338+h],[553,341+h*.8],c])];S.poly(Q,W,'#4a1a1a');if(op>.3)S.within(Q,W,()=>{S.poly([[552,336],[572,330],[572,340],[554,343]],W,'#f8f2e6');if(op>.5)S.poly([[550,343+h],[564,330+h],[570,345+h]],W,'#cf6a5c');});S.line([c,...sp([[554,339],[561,334],[569,331]])],W,4.8);S.line([c,...sp([[553,341+h*.8],[560,338+h],[567,336+h]])],W,4.8);};
f.tired.after=f.awake.after=(S,W,g)=>side(S,W,g);
class JayBoard extends Plus{constructor(){super({art:'jayboard',mid:420,sole:1620,hip:[420,930],top:500,breath:6,body:['torso',{cloth:'wrapR'},{cloth:'wrapL'}],lowTo:200,
 cloth:(S,p,bd)=>{const k=cl(p.sway||0,-1.4,1.4);return(x,y)=>{const b=bd(x,y),w=sm(y,560,1120);return[b[0]+k*26*w,b[1]-Math.abs(k)*5*w];};},
 legs(S,p,lo){S.part('legL',S.still);S.part('legR',S.still);S.part('shorts',lo);},heads:f,
 poses:{write:{front:[{k:'F',part:'armF',...F},{cloth:'wrapN'},{k:'N',part:'chalk',with:true,w:1,...N},{k:'N',part:'armN',...N,level:true,flat:.7,ew:38}]}}});}
 armDraw(a,cur,p,...r){if(a.part!=='chalk')return super.armDraw(a,cur,p,...r);const S=this;super.armDraw({...a,part:[]},cur,p,...r);const W=S.held.N;S.tip=W(...TIP);if(p.hold){p.hold(S,(x,y)=>W(BUTT[0]+x,BUTT[1]+y));return;}if(p.chalk===false)return;S.line([BUTT,[837,186]],W,25);S.line([BUTT,[837,186]],W,12.5,'#f4e6ce');S.line([[796,218],[838,191]],W,3,'#d6bda3');}
}
const writeAt=(u,o={})=>{const {x0=-90,x1=20,y=0,h=22,n=6}=o;u=cl(u);const a=u*n*Math.PI*2;return{arm:{N:{x:mix(x0,x1,u)+5*sin(a*.5),y:y+h*.5*cos(a)-h*.5}}};};
const rubAt=(t,o={})=>{const {x0=-90,x1=20,y=10}=o,a=t*Math.PI*2*1.7;return{arm:{N:{x:mix(x0,x1,.5+.5*sin(a)),y:y+8*cos(a*2)}},sway:.4*cos(a)};};
const jayBoard=()=>new JayBoard();
module.exports={jayBoard,JayBoard,writeAt,rubAt};
