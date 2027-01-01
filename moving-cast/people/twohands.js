// The two hands, full screen: the smallest boy's hand (from the left) in Jayden's (from the right) (Episode 4, end of scene 12, 5 seconds). parts: build_twohands.py (twohands.png)
// p={squeeze:0..1, hold:0..1, x,y,turn, breath}: squeeze = Jayden's four fingers and his thumb close a little; hold = the boy's fingers do; x,y,turn move both hands (x,y -25..25, turn -3..3), the forearms bend with them and stay at the edges
// the forearms go on to x -318 on the left and 1846 on the right (page 1536 x 1024), so nothing ends in the picture as long as the camera shows less than that: for 1920 wide use a scale from .9 on. hands middle 768,510
// put(c,T2,p,{x:960,y:540,m:TWO*scale}) with TWO = 7700: then the middle of the hands is at x,y
const {Plus,rot,sm,mix}=require('../twinplus');
class TwoHands extends Plus{constructor(){super({art:'twohands',mid:768,sole:510,hip:[768,510],top:0,heads:{},poses:{}});this.mu=7700;}
 draw(c,p,T,s){const S=this;S.set(c,T,s);S.p=p;const q=p.squeeze||0,h=p.hold||0,b=(p.breath||0)*5,X=p.x||0,Y=(p.y||0)-b,t=p.turn||0;
  // both hands move, the far ends of the arms stay
  const all=(x,y)=>{const w=x<350?sm(x,-318,350):x>1230?1-sm(x,1230,1846):1,r=rot([x,y],[768,510],t);return[mix(x,r[0]+X,w),mix(y,r[1]+Y,w)];};
  // the boy's fingertips press down and in, Jayden's fingers up and in, his thumb down
  const boy=(x,y)=>{const w=h*sm(x+y*.35,690,930)*sm(y,380,470)+q*.35*sm(x,430,600)*(1-sm(x,760,820));return all(x-9*h*sm(x+y*.35,690,930),y+7*h*sm(x+y*.35,690,930)-4*q*.35*w);};
  const thumb=(x,y)=>{const w=1-sm(x,620,985),r=rot([x,y],[985,215],-3.2*q*w);return all(r[0],r[1]);};
  const fing=(o,d)=>(x,y)=>{const u=sm((x-o[0])*.68-(y-o[1])*.73,-20,150),r=rot([x,y],o,-d*q*u);return all(r[0]+(6*u+2)*q,r[1]-(8*u+2)*q);};
  S.part('jhand',all);S.part('bhand',boy);S.part('jthumb',thumb);S.part('jf4',fing([800,880],3));S.part('jf3',fing([690,850],3));S.part('jf2',fing([570,820],3));S.part('jf1',fing([450,760],3));return S;}}
const twoHands=()=>new TwoHands();
module.exports={twoHands,TwoHands};
