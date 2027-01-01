// Mate sitting on the step, both hands on her shut notebook, facing LEFT (Episode 4, scene 15). parts: build_matebranch.py
// pose: sit. legs, seat, notebook and hands stay, she breathes and leans (chest 4, x 14, y 6 at most). drawn with half shut eyes: {...pensive}. p.nod: near hand pats the book: arm.N.y -14..0
// seat y 1075 (under the thigh), x 560..720. soles y 1490 (near), 1475 (far), middle x 480
const {MateHang,late}=require('./matehang'),{sm,mix}=require('./crewplus');
const S0=(x,y)=>[x,y];
const M=[[-.9151,0,1008],[0,.9151,-28.5]],pensive={face:{lid:.45,gaze:[.7,.8]}};
const N={k:'N',part:'armN',S:[648,645],E:[744,886],W:[560,868],plant:true};
class MateStepSit extends MateHang{constructor(){super({art:'matestepsit',M,mid:480,sole:1490,hip:[660,960],top:640,lowTo:30,bend:[640,520],mu:1045,
 legs(S){S.part('legF',S0);},
 // above the hips she leans, the hips sit
 bodyFn(S,p){const X=p.x||0,Y=p.y||0,br=p.breath||0,ch=p.chest||0,{rot}=S.R_;return(x,y)=>{const w=sm(y,940,640),q=rot([x,y],[660,960],ch*w);return[q[0]+X*w,q[1]+Y*w-br*7*w];};},
 poses:{sit:{mid:[{fn:(S,p)=>{S.part('legN',S0);S.part('book',S0);S.part('armF',(x,y)=>{const b=S.body(x,y),w=sm(y,830,660);return[mix(x,b[0],w),mix(y,b[1],w)];});}}],front:[N]}}});this.R_=require('./crewplus');}}

const mateStepSit=()=>new MateStepSit();
module.exports={mateStepSit,MateStepSit,pensive,late};
