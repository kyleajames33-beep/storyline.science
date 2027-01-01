// Inside, through the cut (Episode 4, scenes 8 and 10). Built by build_germs4.py.   const A=require('./places/tunnel').tunnel()
//   A.back(c,t,{dark:0..1}) -> germs (things4.js) -> A.front(c,t,o)      dark 0 = warm red (scene 8), 1 = nearly black (scene 10), anything between: it can get dark while we watch
//   the walls give in slow waves that run from far to near, like breathing (o.wave 0..2, 1 is usual)
//   floor: from y 470 (far) to the lower edge. A.spot(u) -> {x,y,k,shade}: u 0 = deep in the hole .. 1 = right in front, for somebody who comes down the tunnel: k = how large (1 in front), shade = how dark he still is (give it to the germ as o.shade). A.spot(u,x1) ends at x1 instead of the middle
//   size(y) = how tall "one germ" is at y: 300 at y 1000. the small ones 1, the quick ones .8, the old one .55, smallpox 2.6
const S=require('../set3'),{Art3,sm,cl,mix,sin,cos,R}=S,hex=h=>h[0]==='#'?[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)):h.match(/\d+/g).map(Number);
class Tunnel{constructor(){this.A=new Art3('e4tunnel');const Y=this.A.Y;this.E=Y.layers.wall.map(([c,Q])=>[c,Q.map(q=>Float32Array.from(q.flat()))]);this.light=[[[960,0,'rgba(120,10,40,.20)'],[960,1080,'rgba(255,200,180,.06)']]];this.lightDark=[[[960,0,'rgba(20,0,30,.62)'],[960,1080,'rgba(60,10,40,.40)']]];this.T={};}
  size(y){return 300*(y-258)/742;}
  spot(u,x1=962){const e=Math.pow(cl(u),1.7),y=mix(300,1000,e),k=(y-258)/742;return{x:mix(962,x1,e),y,k,shade:cl(1-(y-300)/330)*.85};}
  tint(d){const k=Math.round(d*40);return this.T[k]||(this.T[k]=Object.fromEntries(Object.entries(this.A.Y.dark).map(([a,b])=>{const p=hex(a),q=hex(b);return[a,'rgb('+p.map((v,i)=>Math.round(mix(v,q[i],k/40))).join()+')'];})));}
  back(c,t,o={}){const Y=this.A.Y,d=cl(o.dark||0),K=this.tint(d),w=o.wave??1,fl=K[Y.floor[0]]||Y.floor[0];c.fillStyle=fl;c.fillRect(-20,-20,1960,1140);
    for(const [col,Q]of this.E){c.fillStyle=K[col]||col;c.beginPath();for(const f of Q){for(let i=0;i<f.length;i+=2){const x=f[i],y=f[i+1],dx=x-962,dy=(y-258)*1.25,r=Math.hypot(dx,dy)||1,a=Math.atan2(dy,dx),q=sm(r,30,200)*(1-sm(y,470,560)),m=q*w*(7.5*sin(t*.9-r*.0105)+2.6*sin(t*1.55+a*3-r*.004)),ex=x<2||x>1918?0:1,ey=y<2?0:1,X=x+ex*m*dx/r,YY=y+ey*m*dy/r*.8;i?c.lineTo(X,YY):c.moveTo(X,YY);}c.closePath();}c.fill('evenodd');}
    // wet light on the floor, it swells and goes
    const s=[0,1,2].map(i=>Math.round(mix(Y.shine[0][i],Y.shine[1][i],d)));Y.spots.concat([[700,800,40],[1250,930,52],[980,660,26],[520,980,44],[1420,760,30]]).forEach(([x,y,r],i)=>{const k=.5+.5*sin(t*(.5+.07*(i%4))+i*2.3);c.fillStyle=`rgba(${s},${(.35+.55*k).toFixed(3)})`;c.beginPath();c.ellipse(x+6*sin(t*.3+i),y,r*(.72+.34*k),r*.2*(.8+.3*k),0,0,7);c.fill();});}
  // what floats between us and them
  front(c,t,o={}){const d=cl(o.dark||0);for(let i=0;i<9;i++){const T=13+i*1.9,u=((t+i*5.3)%T)/T,x=mix(-60,1980,i%2?u:1-u),y=180+((i*.618)%1)*760+46*sin(t*.35+i*2),r=7+((i*7)%5)*3.4,a=(.20-.08*d)*Math.min(1,u*8,(1-u)*8);c.fillStyle=`rgba(255,${Math.round(mix(196,120,d))},${Math.round(mix(186,150,d))},${a.toFixed(3)})`;c.beginPath();c.ellipse(x,y,r*1.15,r,.3*sin(t*.5+i),0,7);c.fill();}}}
module.exports={tunnel:()=>new Tunnel()};
