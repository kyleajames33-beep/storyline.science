// The hut, Episode 4, evening in May (pictures cut into layers: build_v12hut.py).   const H=require('./places/v12hut'); H.wide() H.door()
//   A.back(c,t) -> people -> A.front(c,t,px)     px: how far the camera has slid (the close things slide a little more)
//   wide   floor meets wall y 760; table right in front (x from 1520), barrel left in front (to x 236); copper door middle x 760; wooden door left. Sun strip from (230,845) to (1310,990)
//   door   toward the garden door (opening x 624..917, y 240..750); floor meets wall y 790; bed corner left in front (to x 270); sun strip from the door to the right bottom corner
const S=require('../seta'),{ArtP,sin}=S,L={dir:1,k:.9,q:.10,hi:'rgb(255,224,188)',lo:'rgb(184,154,144)',sh:.5};
const SUN={wide:[[333,797],[1313,993],[1068,1068],[227,847]],door:[[641,790],[880,788],[1456,1085],[932,1085]]};
function dapple(c,t,P,sq){S.inside(c,P,x=>{const g=S.gust(t*.9);for(let i=0;i<26;i++){const u=S.rnd(i,31),v=S.rnd(i,57),a=[P[0][0]+(P[1][0]-P[0][0])*u,P[0][1]+(P[1][1]-P[0][1])*u],b=[P[3][0]+(P[2][0]-P[3][0])*u,P[3][1]+(P[2][1]-P[3][1])*u],X=a[0]+(b[0]-a[0])*v+15*g*sin(t*1.5+i*1.3)+6*sin(t*3.1+i*2),Y=a[1]+(b[1]-a[1])*v+4*sin(t*1.9+i*1.7),r=22+20*S.rnd(i,83);x.fillStyle='rgba(92,52,44,'+(.30+.16*sin(t*1.1+i*2.3)).toFixed(3)+')';x.beginPath();x.ellipse(X,Y,r,r*sq,.25+.3*sin(t*1.3+i),0,7);x.fill();}});}
class Hut{constructor(n){this.n=n;this.A=new ArtP(n==='wide'?'v12hut':'v12hutdoor');this.light=n==='wide'?L:{...L,dir:1,k:.15};}
  out(c,t,tag,P,o){const A=this.A;S.inside(c,P,x=>{A.move(x,'sky'+tag,()=>[t*2.6-26,0],200);A.put(x,'far'+tag);A.sway(x,'hedge'+tag,t,o);},1);}
  back(c,t){const A=this.A,Y=A.Y;if(this.n==='wide'){this.out(c,t,'D',Y.door,{yb:720,h:260,k:5.5,w:.05});this.out(c,t,'W',Y.win[0],{yb:512,h:120,k:4.2,w:.03});A.still(c,'room');dapple(c,t,SUN.wide,.34);A.turn(c,'herbs',[1726,60],1.1*sin(t*.9)+.4*sin(t*2.1));A.turn(c,'onions',[1822,6],.8*sin(t*.8+2)+.3*sin(t*1.9));}
    else{this.out(c,t,'D',Y.door,{yb:740,h:290,k:6.5,w:.04});A.still(c,'room');dapple(c,t,SUN.door,.4);}}
  front(c,t,px=0){const A=this.A;c.save();c.translate(px*.07,0);if(this.n==='wide')A.put(c,'table','barrel');else A.put(c,'bed');c.restore();S.motes(c,t,this.n==='wide'?{n:18,x0:240,x1:1250,y0:520,y1:980,a:.34,col:'255,214,150'}:{n:16,x0:640,x1:1350,y0:430,y1:1040,a:.36,col:'255,214,150'});}}
module.exports={wide:()=>new Hut('wide'),door:()=>new Hut('door')};
