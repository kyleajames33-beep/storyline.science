// Doctor Jenner from behind (Episode 4, scene 1): the small knife held up into the light, the other hand lies on the table, which reaches to his left (on our left) at hip height. parts: build_jennerknife.py
// he looks to the right (profile). one pose: knife. look: side. the table top under his hand: y 860, x 40 to 250. soles y 1508, middle x 470. mu 865 (1.69 m)
// arm.N = the arm with the knife: u 0..25, f 0..75 bring it down (it starts low, hidden behind him, and comes up to 0). arm.F = the hand on the table: it stays where it is, x/y move it. p.x, p.y move his hips, the feet stay. the tip of the knife after drawing: S.held.N(768,130)
const {Plus,sm}=require('../twinplus'),K=require('./r2kit');
const LEG={N:{S:[545,880],E:[557,1120],W:[565,1350]},F:{S:[392,880],E:[389,1120],W:[382,1350]}};
const head={part:'head',neck:[508,300],neckTo:60,neckPart:'neck',lidCol:'#e9a874',eyes:{F:{k:'F',pc:[605.5,170],pr:[5.2,12.4],pk:[3.4,5],lw:4.4,rim:0,hi:1,flick:[-1,2,0,0]}},lines:[[[[595,149],[603,145],[609,147]],2,'#d9925f'],[[[600,191],[605,190],[608,186]],2,'#d9925f']]};
class JennerKnife extends Plus{constructor(){super({art:'jennerknife',mid:470,sole:1508,hip:[470,890],top:400,breath:5,lowTo:160,
 legs(S,p){const L=S.lg=K.legs(LEG)(S,p);for(const k of['F','N']){S.part('leg'+k,L[k]);S.part('br'+k,L[k]);}},
 cloth:(S,p,bd)=>(x,y)=>{const b=bd(x,y),w=sm(y,700,1110);return[b[0]+(p.sway||0)*24*w,b[1]];},
 heads:{side:head},body:[{cloth:'coat'}],
 // the bow and the tail of hair lie on his back and hang after the head
 overHead(S,p,hd,bd){S.part('bow',(x,y)=>{const q=hd(x,y),b=bd(x,y),w=sm(y,290,400)*.75;return[q[0]*(1-w)+b[0]*w,q[1]*(1-w)+b[1]*w];});},
 poses:{knife:{back:[],front:[{k:'F',part:'armF',S:[325,430],E:[275,620],W:[195,800],plant:true},{k:'N',part:'armN',S:[615,440],E:[768,520],W:[805,325]}]}}});this.mu=865;}
 // the thin blade, drawn live so that its line stays thin
 armDraw(a,...r){super.armDraw(a,...r);if(a.k!=='N')return;const S=this,W=S.held.N;S.poly([[765,163],[771.5,163],[771.5,175],[765,175]],W,'#e5ad4b');for(const x of[764.8,771.8])S.line([[x,162],[x,174]],W,2.6);S.poly(BL,W,'#e6e8e9');S.poly([[768,132],[766.4,142],[766,154],[767.4,164],[769.4,164],[770,150]],W,'#b9babb');S.line(BL.concat([BL[0]]),W,2.8);}}
const BL=[[768,129],[765.2,137],[763.2,146],[763,154],[764.6,161],[766,166],[770.6,166],[772,161],[773.6,153],[773,145],[770.8,137]];
const jennerKnife=()=>new JennerKnife();
module.exports={jennerKnife,JennerKnife};
