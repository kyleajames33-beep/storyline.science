// Jayden's face, the same in all his drawings of Episode 3: small helpers for the tables of his person files
// looks: tired (lids hang by themselves, worried brows: he is ill) and awake. p.face.lid goes on top of the tired lids, so a blink is 0..1 for both
const LID='#be754b',LID2='#c77c4e',LN='#8a4a2c';
// E:{N,F:{k,pc,pr,pk}}  X: this drawing's points
const looks=(o)=>{const base={part:'head',neck:o.neck,neckTo:o.neckTo||110,neckPart:o.neckPart,under:o.under,neckFrom:o.neckFrom,back:o.back,top:o.top},eye=e=>({hi:0,...e,lw:e.lw||6.4,rim:e.rim||4.4}),mouth=o.mouth===null?null:{h:30,lw:5,bow:o.bow||14,sag:9,lip:'#ac603e',...o.mouth},E={N:o.eyes.N&&eye(o.eyes.N),F:o.eyes.F&&eye(o.eyes.F)};for(const k in E)if(!E[k])delete E[k];
 const mk=(brows,lines,more)=>({...base,eyes:E,mouth,brows,lines,...more});return{tired:mk(o.browsT,o.linesT,{lid0:o.lid0??.42,lidCol:LID}),awake:mk(o.browsA||o.browsT,o.linesA||o.linesT,{lidCol:LID2,eyes:Object.fromEntries(Object.entries(E).map(([k,e])=>[k,{...e,flick:[0,3,0,3]}]))})};};
// the same face on another drawing's page: M = [[a,b,c],[d,e,f]] as in that build_*.py (headfrom)
const FACE={neck:[425,398],eyes:{N:{k:'N',pc:[478,306],pr:[11,13.4],pk:[12,8]},F:{k:'F',pc:[557,304],pr:[8.4,12],pk:[6,7],lw:6}},mouth:{L:[500,393],R:[546,389]},
 browsT:[['browNT',[470,262],-1],['browFT',[562,258],1]],browsA:[['browNA',[470,248],-1],['browFA',[560,247],1]],
 linesT:[[[[449,297],[455,286],[466,279],[482,276],[494,282],[502,294]],3,'#1a1512'],[[[546,281],[555,275],[566,279],[573,290]],2.8,'#1a1512'],[[[541,270],[537,281],[536,294],[537,305]],4,'#1a1512'],[[[463,337],[478,340],[490,336],[498,330]],2.6,'#5b2a1a']],
 linesA:[[[[460,272],[467,268],[478,266],[489,269]],3,'#1a1512'],[[[546,271],[551,268],[557,267],[563,269]],2.8,'#1a1512'],[[[541,266],[537,278],[536,294]],3.4,'#1a1512']]};
const faceAt=(M,more={})=>{const k=Math.hypot(M[0][0],M[1][0]),m=([x,y])=>[M[0][0]*x+M[0][1]*y+M[0][2],M[1][0]*x+M[1][1]*y+M[1][2]],r=v=>[v[0]*k,v[1]*k],g=Math.sqrt(k),F=FACE,ln=L=>L.map(([P,w,c])=>[P.map(m),w*g,c]),br=B=>B.map(([n,o,d])=>[n,m(o),d]),ey=e=>({...e,pc:m(e.pc),pr:r(e.pr),pk:r(e.pk),lw:(e.lw||6.4)*g,rim:4.4*g});
 return looks({neck:m(F.neck),neckTo:90*k,eyes:{N:ey(F.eyes.N),F:ey(F.eyes.F)},mouth:{L:m(F.mouth.L),R:m(F.mouth.R),h:30*k,lw:5*g,bow:14*k},browsT:br(F.browsT),browsA:br(F.browsA),linesT:ln(F.linesT),linesA:ln(F.linesA),...more});};
module.exports={looks,faceAt,LID,LN};
