// A handshake from close by (Episode 4): James's right hand from the left, Jayden's right hand from the right. parts: build_shakeclose.py. One grip: the two hands never move against each other, only the forearms turn
// units = the drawing's (1672 x 941). middle of the grip (830,480): with put() of ep3.js that is the point x,y. about 4400 units per metre. bare forearms run from x -850 to x 2540
// draw(c,p,T,s)  p: {y, x: where the grip is (units, y -90..90; the far ends of the forearms move a fifth of y); a, b: James's / Jayden's forearm turned a little more by itself (degrees, -5..5, + clockwise); wet: 0..1 drops squeezed out under the hands; fall: 0..1 the drops let go one after the other and drop}
const {Fig,rot,sm,cl,mix,R,INK,sin,cos}=require('../core');
const JW=[585,478],DW=[1190,462],FAR=900;
// where the drops hang: under the lowest places of the hands. size, when it comes, when it lets go
const DROPS=[[618,722,11,.0,.10],[792,806,15,.12,.0],[893,788,12,.3,.3],[1040,702,10,.45,.2],[716,778,9,.55,.42],[1092,632,8,.68,.5]];
class ShakeClose extends Fig{constructor(){super('shakeclose');this.g={art:'shakeclose',mid:830,sole:480};this.mu=4400;}
 draw(c,p={},T,s=1){const S=this,X=p.x||0,Y=p.y||0,t=Math.asin(cl(.8*Y/FAR,-.5,.5))/R,aJ=t+(p.a||0),aD=-t+(p.b||0);S.set(c,T||(q=>q),s);S.p=p;
  const bend=(O,a,d)=>(x,y)=>{const w=sm(d*(x-O[0]),-20,170);if(!w||!a)return[x+X,y+Y];const q=rot([x,y],O,a*w);return[q[0]+X,q[1]+Y];};
  const jm=bend(JW,aJ,-1),jy=bend(DW,aD,1),I=(x,y)=>[x+X,y+Y];S.grip=I;
  const w=cl(p.wet||0);if(w)S.drops(p.yd===undefined?I:(x,y)=>[x+X,y+p.yd],w,cl(p.fall||0));
  // p.open 1..0: the hands have just met and close: two or three pictures. James comes from the left, Jayden's fingers from below
  const o=Math.pow(cl(p.open||0),1.4),sh=(f,a,b)=>(x,y)=>{const q=f(x,y);return[q[0]+a*o,q[1]+b*o];};if(o>.35)S.part('tips',sh(I,64,34));if(o>0)S.poly([[680,350],[730,275],[820,226],[895,230],[935,300],[1000,380],[1085,470],[1100,545],[900,545],[740,450]],sh(jm,-18,0),'#f2a673');   /* what Jayden's thumb covers in the drawing */S.poly([[925,300],[1180,350],[1190,560],[1130,585],[1080,470]],sh(jy,0,0),'#d08352');S.part('james',sh(jm,-18,0));S.part('jay',sh(jy,20,-8));if(o<=.35)S.part('tips',sh(I,64,60));return S;}
 // drawn before the hands, so each one hangs out from under them
 drops(I,w,f){const S=this;for(const [x,y,r,on,off]of DROPS){const k=sm(w,on*.8,on*.8+.28);if(k<.05)continue;const u=cl((f-off*.7)/(1-off*.7)),d=900*u*u,z=r*k*.95,l=mix(1.15+.5*k,1.75,sm(u,0,.15)),cy=y-8+8*k+z*(.55+.75*k)+d,Q=[];
   for(let i=0;i<28;i++){const a=i/28*2*Math.PI,sy=-cos(a),n=sy<0?Math.pow(1-Math.abs(sy),.55)*.95:1;Q.push([x+sin(a)*z*(sy<0?mix(1,n,.8):1),cy+(sy<0?sy*z*l*1.25:sy*z)]);}
   S.poly(Q,I,'#dfeef0');S.within(Q,I,()=>S.poly(Q.map(([a,b])=>[a+z*.55,b+z*.35]),I,'#b9d3da'));S.line([[x-z*.38,cy-z*.15],[x-z*.42,cy+z*.25]],I,Math.max(2,z*.28),'#ffffff');S.line(Q.concat([Q[0]]),I,6,INK);}}
}
const shakeClose=()=>new ShakeClose();
module.exports={shakeClose,ShakeClose};
