// Mate standing with her far arm, a branch, held out, palm up, facing RIGHT (Episode 4, scene 15: "May I have one?"). parts: build_matebranch.py
// poses: out (the arm straight out; the hand stays where it is when she breathes, p.arm={F:{x,y}} moves it, x -70..0, y -60..130, so that it lies in Doctor Moala's hands) | hang (both arms hang; yesterday's far arm). hang <-> out good at every u, 0.5 s
// into the hands of moalaHold(): draw Moala, then Mate, then M.over(...) of Moala. M.hand() after draw: the middle of her palm on the screen
// soles y 1490 (near), 1480 (far), middle x 440. hips, knees: p.x, p.y up to 22, p.foot:{N:[dx,dy,turn],F:[..]}
const {MateHang,late,legs2,at}=require('./matehang');
const M=[[.7807,0,.9],[0,.7807,-2.2]],m=at(M);
const LEG={N:{S:[432,1000],E:[384,1190],W:[330,1400]},F:{S:[488,1000],E:[542,1140],W:[538,1400]}};
const N={k:'N',part:'armN',S:[396,620],E:[314,782],W:[326,930]},F={k:'F',part:'armF',S:[446,614],E:[640,642],W:[826,634],plant:true};
class MateBranch extends MateHang{constructor(){super({art:'matebranch',M,mid:440,sole:1490,hip:[440,1000],top:560,bend:[560,458],mu:892,
 legs(S,p){const q=legs2(S,p,LEG,{bendAll:1,ew:46,sew:[-20,90]});S.part('legF',q.F);S.part('legN',q.N);},
 poses:{out:{sw:.5,way:{F:-1},back:[F,N]},hang:{sw:.5,way:{F:1},back:[{k:'F',part:'hangF',S:m([583,795]),E:m([655,1030]),W:m([728,1220])},N]}}});
 // yesterday's hanging far arm, laid on this page
 const C=require('../core'),q=C.art('mate').parts.armHangF,f=a=>a.map(m);this.D.parts.hangF={sil:q.sil.map(f),cols:q.cols.map(([c,Q])=>[c,Q.map(f)])};}
 hand(){return this.T(this.held.F(890,640));}}
const mateBranch=()=>new MateBranch();
module.exports={mateBranch,MateBranch,late};
