// A handshake from close by (Episode 4): James's right hand from the left, Jayden's right hand from the right. parts: build_shakeclose.py. One grip: the two hands never move against each other, only the forearms turn
// units = the drawing's (1672 x 941). middle of the grip (830,480): with put() of ep3.js that is the point x,y. about 4400 units per metre. bare forearms run from x -850 to x 2540
// draw(c,p,T,s)  p: {y, x: where the grip is (units, y -90..90; the far ends of the forearms move a fifth of y); a, b: James's / Jayden's forearm turned a little more by itself (degrees, -5..5, + clockwise); wet: 0..1 drops squeezed out under the hands; fall: 0..1 the drops let go one after the other and drop}
const {Fig,rot,sm,cl,mix,R,INK,sin,cos}=require('../core'),{sp}=require('../twin');
const JW=[585,478],DW=[1190,462],FAR=900;
// where the drops hang: under the lowest places of the hands. size, when it comes, when it lets go
const DROPS=[[618,722,11,.0,.10],[792,806,15,.12,.0],[893,788,12,.3,.3],[1040,702,10,.45,.2],[716,778,9,.55,.42],[1092,632,8,.68,.5]];
class ShakeClose extends Fig{constructor(){super('shakeclose');this.g={art:'shakeclose',mid:830,sole:480};this.mu=4400;}
 draw(c,p={},T,s=1){const S=this,X=p.x||0,Y=p.y||0,t=Math.asin(cl(.8*Y/FAR,-.5,.5))/R,aJ=t+(p.a||0),aD=-t+(p.b||0);S.set(c,T||(q=>q),s);S.p=p;
  const bend=(O,a,d)=>(x,y)=>{const w=sm(d*(x-O[0]),-20,170);if(!w||!a)return[x+X,y+Y];const q=rot([x,y],O,a*w);return[q[0]+X,q[1]+Y];};
  const jm=bend(JW,aJ,-1),jy=bend(DW,aD,1),I=(x,y)=>[x+X,y+Y];S.grip=I;
  const w=cl(p.wet||0);if(w)S.drops(p.yd===undefined?I:(x,y)=>[x+X,y+p.yd],w,cl(p.fall||0));
  // p.open 1..0: the palms have just met. first picture: James's hand whole, Jayden's fingertips still behind it; second: they come out from under it; third: closed
  const o=cl(p.open||0);if(o>.22){if(o<.8)S.part('tips',(x,y)=>I(x+16*o,y+10*o-4));
   const e=sp([[546,586],[570,594],[602,609],[650,640],[708,682],[762,726],[806,758],[846,775]]);S.poly(e.concat([[880,690],[760,560],[560,500]]),jm,'#f2a673');S.poly(e.concat(sp([[846,748],[800,722],[752,688],[700,648],[645,612],[592,582],[540,562]])),jm,'#bd7a4f');S.part('james',jm);
   // the places where the fingertips will lie are closed again
   S.poly([[551,578],[560,552],[580,542],[616,540],[642,562],[700,568],[738,600],[744,620],[786,626],[810,656],[814,668],[846,682],[866,712],[862,744],[850,768],[806,752],[762,720],[708,676],[650,634],[602,603],[570,588]],jm,'#f2a673');S.poly(e.concat(sp([[846,752],[800,728],[752,694],[700,655],[645,618],[592,588],[540,566]])),jm,'#bd7a4f');S.line(e,jm,12,INK);S.line(sp([[872,706],[862,728],[855,752],[850,774]]),jm,6,INK);S.part('jay',jy);}
  else{S.part('james',jm);S.part('jay',jy);S.part('tips',I);}return S;}
 // drawn before the hands, so each one hangs out from under them
 drops(I,w,f){const S=this;for(const [x,y,r,on,off]of DROPS){const k=sm(w,on*.8,on*.8+.28);if(k<.05)continue;const u=cl((f-off*.7)/(1-off*.7)),d=900*u*u,z=r*k*.95,l=mix(1.15+.5*k,1.75,sm(u,0,.15)),cy=y-8+8*k+z*(.55+.75*k)+d,Q=[];
   for(let i=0;i<28;i++){const a=i/28*2*Math.PI,sy=-cos(a),n=sy<0?Math.pow(1-Math.abs(sy),.55)*.95:1;Q.push([x+sin(a)*z*(sy<0?mix(1,n,.8):1),cy+(sy<0?sy*z*l*1.25:sy*z)]);}
   S.poly(Q,I,'#dfeef0');S.within(Q,I,()=>S.poly(Q.map(([a,b])=>[a+z*.55,b+z*.35]),I,'#b9d3da'));S.line([[x-z*.38,cy-z*.15],[x-z*.42,cy+z*.25]],I,Math.max(2,z*.28),'#ffffff');S.line(Q.concat([Q[0]]),I,6,INK);}}
}
const shakeClose=()=>new ShakeClose();
module.exports={shakeClose,ShakeClose};
