// Jayden sits (on a wall, on the box, on a step) with the folded form in both hands (Episode 4, scenes 12 and 13). parts: build_jaywall.py (jay-wall.png, jay-wallup.png). front view, turned a little to the LEFT
// looks: down (at the form) | up (to the left, as drawn with a small smile: face.smile .5). lookTo + lu as always (nod of 12 degrees)
// the form is a thin folded sheet, drawn here; it goes with both hands: p.form:{x,y,turn} x -25..25, y -30..20 units, turn -5..5 degrees. p.onPaper=(S,W)=>{} draws on it, in units of the drawing: x 345..570, y 868..950
// chest -2..3, breath. soles y 1485 (right foot), 1440 (left). he sits at y 1010 (x 560..850). middle x 470
const {Plus,rot,sp}=require('../twinplus');const LID='#c77c4e',LN='#8a4a2c';
const F={k:'F',part:'armF',S:[362,560],E:[272,790],W:[322,905],plant:true},N={k:'N',part:'armN',S:[724,540],E:[752,790],W:[588,900],plant:true};
const under=[[[560,448],[580,452],[580,480],[566,536],[524,584],[470,520],[440,470]],'#ac603e'];
const down={part:'head',lid0:.3,neck:[540,500],neckTo:90,neckPart:'neck',under,lidCol:LID,
 eyes:{N:{k:'N',pc:[487,470],pr:[15,12.5],pk:[13,10],lw:7,rim:4,hi:0,flick:[-8,2,7,-3]},F:{k:'F',pc:[387,470],pr:[13,12],pk:[10,9],lw:6.6,rim:3.8,hi:0,flick:[-7,-1,2,0]}},
 brows:[['browN',[480,416],1],['browF',[354,424],-1]],mouth:{L:[442,546],R:[474,545],h:34,lw:5.6,bow:12,sag:9,lip:LN},lines:[]};
const up={part:'headU',neck:[540,478],neckTo:90,neckPart:'neck',under,lidCol:LID,
 eyes:{N:{k:'NU',pc:[459,382],pr:[12.6,19],pk:[17,9],lw:7,rim:4.2,hi:0,flick:[0,3,0,3]},F:{k:'FU',pc:[366,368],pr:[9.6,18],pk:[10,8],lw:6.8,rim:3.8,hi:0,flick:[0,3,0,3]}},
 brows:[['browNU',[470,312],1],['browFU',[362,298],-1]],mouth:{L:[380,463],R:[428,466],h:42,lw:6,bow:13,sag:10,lip:LN},lines:[]};
const C0=[455,910],SH=sp([[320,868],[386,864],[452,866],[520,862],[586,866]]).concat(sp([[572,955],[512,962],[455,957],[398,963],[340,958]]));
class JayWall extends Plus{constructor(){super({art:'jaywall',mid:470,sole:1485,hip:[620,880],top:520,breath:6,lowTo:40,waist:[720,860],body:'torso',
 legs(S,p){S.part('legF',S.still);S.part('shorts',S.still);S.part('legN',S.still);S.sheet(p);},turn:{'down>up':[-6,-16,13]},heads:{down,up},poses:{form:{back:[F],front:[N],headLate:false}}});this.mu=1333;}
 draw(c,p,T,s){return super.draw(c,{...p,pose:'form'},T,s);}
 mv(p){const f=p.form||{},X=(p.x||0)+(f.x||0),Y=(p.y||0)+(f.y||0);return(x,y)=>{const q=rot([x,y],C0,f.turn||0);return[q[0]+X,q[1]+Y];};}
 sheet(p){const S=this,W=S.mv(p);S.poly(SH,W,'#f3ebdc');S.poly([[453,864],[584,867],[578,912],[454,910]],W,'#e6dac6');S.line([[330,912],[455,909],[578,912]],W,2.6,'#b9a88f');S.line([[453,866],[456,910],[454,956]],W,2.6,'#b9a88f');S.line([[346,950],[455,953],[568,947]],W,2.2,'#cbb99f');if(p.onPaper)p.onPaper(S,W);S.line(SH.concat([SH[0]]),W,7,'#1a1512');}
 now(k,p,bd,e){const f=p.form;if(!f)return super.now(k,p,bd,e);const A=k==='N'?N:F,w=this.mv({form:f})(...A.W),m=(p.arm||{})[k]||{};const r=super.now(k,{...p,arm:{...p.arm,[k]:{...m,x:(m.x||0)+w[0]-A.W[0],y:(m.y||0)+w[1]-A.W[1]}}},bd,e);r.h+=f.turn||0;return r;}}
const jayWall=()=>new JayWall();
module.exports={jayWall,JayWall};
