// a place made of flat shapes: clouds drift, leaves and grass lean in the wind, everything else stays put
const C=require('./core');const {cl,sm,mix,sin}=C;
class Place{constructor(n){const Y=this.Y=C.art(n);this.tint=x=>x;const wt=(x,y)=>{let w=0;for(const [x0,x1,yb,yt,a,e]of Y.sway||[]){if(x<x0||x>x1||y>yb)continue;w+=a*Math.pow(cl((yb-y)/(yb-yt),0,1.15),1.5)*sm(x,x0,x0+e)*(1-sm(x,x1-e,x1))*(y<yt-60?0:1);}return w;};
    this.L={};for(const k in Y.layers)this.L[k]=Y.layers[k].map(([c,Q])=>[c,Q.map(q=>{const f=new Float32Array(q.length*4);q.forEach(([x,y],i)=>{f[i*4]=x;f[i*4+1]=y;f[i*4+2]=k==='leaf'?0:wt(x,y);f[i*4+3]=x*.013+y*.004;});return f;})]);}
  gust(t){return .55+.45*sin(t*.55)+.25*sin(t*1.27+1);}
  sky(c,t,W=1920,H=1080){const s=c.createLinearGradient(0,0,0,1080);for(const [a,b]of this.Y.sky)s.addColorStop(+a,b);c.fillStyle=s;c.fillRect(-200,-200,W+400,H+400);(this.Y.clouds||[]).forEach(([k,Q],i)=>{const d=(t*(5+i*1.4))%2600;c.fillStyle=this.tint(k);c.beginPath();for(const q of Q)q.forEach(([x,y],j)=>j?c.lineTo(x+d,y):c.moveTo(x+d,y));c.fill();});}
  layer(c,k,t){const g=this.gust(t);for(const [col,Q]of this.L[k]){c.fillStyle=this.tint(col);c.beginPath();for(const f of Q){for(let i=0;i<f.length;i+=4){let x=f[i],y=f[i+1];const w=f[i+2];if(w){const p=f[i+3];x+=w*(g*.6+.75*sin(t*2.1-p*4)+.3*sin(t*4.3-p*9));y+=w*.12*sin(t*3+p*7);}i?c.lineTo(x,y):c.moveTo(x,y);}c.closePath();}c.fill('evenodd');}}
  // leaves hang from the branches: the further from the trunk and the lower they hang, the more they swing
  leaves(c,t,o={x:1760,y:60}){const g=this.gust(t);for(const [col,Q]of this.L.leaf){c.fillStyle=this.tint(col);c.beginPath();for(const f of Q){for(let i=0;i<f.length;i+=4){const x=f[i],y=f[i+1],a=cl(Math.abs(x-o.x)/480),bough=a*a*(5*g+5*sin(t*1.25-1)),u=(x*.021)+(y*.006),h=(.35+.65*sm(y,20,190))*(2+4.5*a);const X=x+h*(g*.7+sin(t*2.6-u*5)+.35*sin(t*5.1-u*11)),Y=y+bough+h*.35*sin(t*3.1+u*6);i?c.lineTo(X,Y):c.moveTo(X,Y);}c.closePath();}c.fill('evenodd');}}
}
module.exports={Place};
