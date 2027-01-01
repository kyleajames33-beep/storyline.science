// Doctor Jenner's garden hut, 14 May 1796 (Episode 4). Built by build_hut.py.   const A=require('./places/hut').hut()
//   A.back(c,t,{door:0..1, behind:'shed'|'rake'|'dark', out(c), garden(c), rack:true}) -> people -> A.front(c,t)
//   door: the copper door, 0 shut .. 1 wide open. out(c) draws somebody behind it, garden(c) somebody out in the garden (behind the door frame, in front of the bushes). rack:true = no copper door, the tools hang there
//   Good to know (1920x1080): floor meets wall y 862; copper opening x 831..1084, y 249..830, middle 957; wooden door opening x 1416..1691, y 261..838, lawn from y 655; table top y 655..690, x 0..262, legs to y 938
//   Somebody in front: soles y 900..1060, size(y) = how tall a grown man is there
const S=require('../set3'),{Art3,sm,cl,mix,sin,cos,R,poly}=S;
class Hut{constructor(n='hut'){this.A=new Art3(n);}
  size(y){return 560+(y-862)*.9;}
  views(c,t,o){const A=this.A;S.inside(c,A.Y.panes,x=>{S.sky(x,A.Y.skyW,[30,200,250,440]);S.clouds(x,t,[[90,322,92,2.2],[230,300,70,1.5]],20,262,'#e9f4fa');A.leaves(x,'leafW',t,{x:20,y:200,r:330,k:.8,h:24});A.still(x,'viewW');},3);
   S.inside(c,A.Y.door,x=>{S.sky(x,A.Y.skyD,[1400,256,1700,500]);S.clouds(x,t,[[1470,392,104,2.4],[1640,352,80,1.7]],1410,1700,'#ecf6fb');A.still(x,'viewD');if(o.garden)o.garden(x);A.leaves(x,'leafD',t,{x:1700,y:330,r:300,k:.9,h:24,ph:1.3});},3);}
  back(c,t,o={}){const A=this.A,d=cl(o.door||0);this.views(c,t,o);if(!o.rack&&d>.004)this.behind(c,t,o);
    if(o.rack){S.inside(c,A.Y.hole,()=>{});A.still(c,'room');A.still(c,'rackroom');const P={rake1:770,spade1:896,rake2:1021,spade2:1146};let i=0;for(const k in P){const a=.45*sin(t*(1.05+.13*i)+i*1.9)*(.6+.4*sin(t*.31+i));i++;A.turn(c,k,[P[k],334],a);}}
    else{if(d<=.004)S.inside(c,A.Y.hole,x=>A.put(x,'leafC'));A.still(c,'room');if(d<=.004)A.put(c,'hingeC');else this.leaf(c,d);}
    this.ger(c,t);}
  ger(c,t){const g=S.gust?S.gust(t*.9):.6+.4*sin(t*.6);this.A.warp(c,'ger',([x,y])=>{const k=cl((540-y)/130);return[x+k*k*(3.2*g+1.4*sin(t*1.7+y*.03)),y+k*.8*sin(t*1.3+x*.05)];});}
  behind(c,t,o){const A=this.A;S.inside(c,A.Y.hole,x=>{x.fillStyle='#17100f';x.fillRect(800,230,320,620);if(o.behind!=='dark')A.still(x,o.behind==='rake'?'rakeback':'shed');x.fillStyle=`rgba(58,26,34,${o.dim??.30})`;x.fillRect(800,230,320,620);if(o.out)o.out(x);},3);}
  // the copper leaf: the shut drawing up to a right angle, the open drawing from there on (as in places/shed.js)
  leaf(c,d){const A=this.A,W=253,TO=134.7,a=d*TO,r=a*R,hx=mix(831,792,sm(a,45,112)),hy=540;if(d>.996){A.put(c,'leafO');return;}
    if(a<90){A.put(c,'hingeC');A.warp(c,'leafC',([x,y])=>{const u=(x-831)/W,q=1+.13*u*sin(r);return[hx+u*W*cos(r)*q,hy+(y-hy)*q];});}
    if(Math.abs(a-90)<9){const f=1-Math.abs(a-90)/9,q=1.13,w=4+5*f;poly(c,[[hx-w,hy-250*q],[hx+w*.6,hy-250*q],[hx+w*.6,hy+250*q],[hx-w,hy+250*q]],A.tint('#b9603c'),S.INK,4);}
    if(a>=90)A.warp(c,'leafO',([x,y])=>{const v=(792-x)/178,u=cl(v,-1,1.05),q=1+.13*Math.max(0,u)*(sin(r)-sin(TO*R)*(a-90)/(TO-90));if(v<0)return[x,y];return[hx-u*W*-cos(r)*q,hy+(y-hy)*q];});}
  table(c){this.A.put(c,'table');}
  front(c,t){S.motes(c,t,{n:16,x0:200,x1:1750,y0:240,y1:1000,a:.34,col:'255,240,200'});}
}
module.exports={hut:n=>new Hut(n)};
