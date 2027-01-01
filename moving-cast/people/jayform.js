// Jayden holds up the form (Episode 4, scene 5: "You can't do it. He hasn't signed."). parts: build_jayform.py (jay-form.png). looks to the LEFT
// one pose: show. the form is in the hand on the left (arm F), the other hand is open (arm N, right). p.arm.F u -14..35 (plus = up), f -30..30. p.arm.N u -15 (up)..30, f -35..35
// p.paper: false = without the form; p.flap -1..1 how the sheet bends in the air (sin of the time is enough). p.onPaper=(S,W)=>{...} draws on the sheet, in its own units: top left 34,162 top right 224,162 bottom 34..222,412
// stands: p.x, p.y move the hips (x up to 40, y 0..25 down), the feet stay, the knees give; p.foot as in jayrest. soles y 1348 (left), 1338 (right). middle x 600
const {Plus}=require('../twinplus'),{standLegs}=require('./r3legs');const LID='#c77c4e',LN='#8a4a2c';
const F={k:'F',part:'armF',S:[532,486],E:[398,468],W:[258,452]},N={k:'N',part:'armN',S:[700,500],E:[806,604],W:[930,706]};
const LEG={F:{part:'legF',S:[520,800],E:[454,1004],W:[400,1208],fd:[-.3,1],fz:[-45,5]},N:{part:'legN',S:[690,800],E:[724,1004],W:[756,1208],fd:[.3,1],fz:[-45,5]}};
const front={part:'head',neck:[612,398],neckTo:80,neckPart:'neck',under:[[[640,350],[600,372],[566,398],[568,418],[604,440],[636,420]],'#ac603e'],lidCol:LID,
 eyes:{N:{k:'N',pc:[562,290],pr:[9.6,14],pk:[13,8],lw:5.6,rim:3.4,hi:0,flick:[0,2,0,2]},F:{k:'F',pc:[495,288],pr:[7,12],pk:[7,6],lw:5,rim:3.2,hi:0,flick:[0,2,0,2]}},
 brows:[['browN',[564,266],1],['browF',[495,262],-1]],mouth:{L:[516,360],R:[556,361],h:36,lw:5,bow:12,sag:8,lip:LN},lines:[]};
class JayForm extends Plus{constructor(){super({art:'jayform',mid:600,sole:1348,hip:[612,790],top:480,breath:6,lowTo:110,body:'torso',
 legs:standLegs(LEG,{shorts:'shorts',sy:[780,880],sx:[634,584],order:['F','N']}),heads:{front},poses:{show:{back:[N],front:[F],headLate:true}}});this.mu=920;}
 armDraw(a,cur,p,bd,e,sw){const S=this;if(a.k==='F'&&p.paper!==false){const J=S.now('F',p,bd,e),fn=require('../twinplus').limb(a,J,bd,a),k=p.flap||0,W=(x,y)=>{const d=Math.hypot((x-205),(y-412))/250,q=fn(Math.min(x,214),412),r=fn(x,y);return[r[0]+k*9*d*d+k*3*Math.sin(d*5),r[1]+k*5*d*d];};S.part('paper',W);if(p.onPaper)p.onPaper(S,W);}super.armDraw(a,cur,p,bd,e,sw);}}
const jayForm=()=>new JayForm();
module.exports={jayForm,JayForm};
