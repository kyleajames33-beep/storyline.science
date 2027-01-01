// Doctor Jenner sitting on the step at night, from the front, forearms on his thighs, hands hanging between his knees (Episode 4, scene 10). parts: build_jennerstep.py
// one pose: sit. looks: down (bowed, at his hands) | up (he looks up, to our left). down > up on a blink, .5 s. nobody looks at anybody: keep him in "down", face.lid .1 to .3
// legs and seat stay, chest, shoulders and arms breathe and lean (p.chest -3..3, p.x -8..8). p.arm.N.f / .F.f (or p.hand:{N,F}) swings a hanging hand from the wrist, -14..14 degrees. N is the hand on our left
// soles y 1483, seat (top of the step) y 1055, middle x 515. mu 1000 (head as wide as in his other drawings): sitting he is 1.39 m high
const {Plus,sm,rot}=require('../twinplus');const LID='#e0a06d',LN='#a2643c';
const mouth=(L,R,h)=>({L,R,h,lw:5.4,bow:11,sag:9,lip:'#cd8655'});
const down={part:'headD',neck:[520,470],neckTo:10,back:'bowD',backTo:[330,420],lidCol:LID,lid0:.42,
 eyes:{N:{k:'DN',pc:[503,389],pr:[11,13],pk:[11,7],lw:6,rim:3,hi:1,flick:[-4,-2,4,-2]},F:{k:'DF',pc:[592,395],pr:[10.5,12.5],pk:[9,7],lw:6,rim:3,hi:1,flick:[-2,-1,5,-2]}},
 mouth:mouth([500,471],[554,475],30),brows:[['browDN',[510,338],-1],['browDF',[608,346],1]],lines:[[[[481,372],[502,363],[525,370]],2.6,LN],[[[577,380],[594,372],[612,377]],2.6,LN]]};
const up={part:'headU',neck:[520,420],neckTo:40,back:'bowU',backTo:[330,420],lidCol:LID,
 eyes:{N:{k:'UN',pc:[450,307],pr:[10,14],pk:[13,8],lw:6,rim:3.4,hi:1,flick:[0,1,2,0]},F:{k:'UF',pc:[379,295],pr:[8.4,13],pk:[8,7],lw:5.6,rim:3.2,hi:1,flick:[0,1,2,1]}},
 mouth:mouth([398,388],[446,381],30),brows:[['browUN',[457,262],1],['browUF',[382,240],-1]],lines:[[[[427,288],[441,280],[457,280],[470,287]],2.4,LN]]};
const WR={N:[432,872],F:[598,872]};
class JennerStep extends Plus{constructor(){super({art:'jennerstep',mid:515,sole:1483,hip:[515,845],top:470,breath:5,lowTo:60,
 legs(S,p){for(const n of['tails','seat'])S.part(n,(x,y)=>[x+(p.x||0)*.15*(1-sm(y,800,1100)),y]);for(const k of['N','F']){S.part('leg'+k,(x,y)=>[x,y]);S.part('thigh'+k,(x,y)=>[x,y]);}
  // the hands hang out of the cuffs
  for(const k of['N','F']){const o=S.body(...WR[k]),a=(p.arm||{})[k]||{},h=((p.hand||{})[k]||0)+(a.f||0)+(a.u||0)*.5;S.part('hand'+k,(x,y)=>{const r=rot([x,y],WR[k],h);return[r[0]+o[0]-WR[k][0],r[1]+o[1]-WR[k][1]];});}},
 heads:{down,up},turn:{'down>up':[-64,-22,2]},body:['neck','torso'],poses:{sit:{}}});this.mu=1000;
 // forearms and cuffs lie on the thighs: the nearer to them, the less he moves
 this.g.bodyFn=(S,p)=>(x,y)=>{const w=sm(y,850,480),q=rot([x,y],[515,845],(p.chest||0)*w),sh=(p.shrug||0)*-22*w;return[q[0]+(p.x||0)*sm(y,880,700),q[1]+(p.y||0)*w-(p.breath||0)*5*w+sh];};}}
const jennerStep=()=>new JennerStep();
module.exports={jennerStep,JennerStep};
