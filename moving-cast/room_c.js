// indoor places: the room is drawn once per camera and kept; weather moves behind the glass, flames flicker
const C=require('./core');const {cl,mix,sm,sin,cos}=C;const {GlobalFonts}=require('@napi-rs/canvas');
GlobalFonts.registerFromPath(__dirname+'/art/kalam-latin-400-normal.ttf','S12');GlobalFonts.registerFromPath(__dirname+'/art/kalam-latin-700-normal.ttf','S12');
const hash=(i,k=1)=>{const v=Math.sin(i*127.1*k+k*311.7)*43758.5453;return v-Math.floor(v);};
class Room{constructor(n,tint,flip){const Y=this.Y=C.art(n);if(flip)for(const k in Y.layers)for(const [,Q]of Y.layers[k])for(const q of Q)for(const v of q)v[0]=1920-v[0];this.tint=tint||(x=>x);this.keep=new Map();}
  path(c,Q){c.beginPath();for(const q of Q){q.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();}}
  draw(c,k='room',key){const M=c.getTransform(),K=k+[M.a,M.d,M.e,M.f].map(v=>v.toFixed(3)).join()+(key||'');let b=this.keep.get(K);if(!b){b=C.createCanvas(c.canvas.width,c.canvas.height);const x=b.getContext('2d');x.setTransform(M.a,0,0,M.d,M.e,M.f);for(const [col,Q]of this.Y.layers[k]){x.fillStyle=this.tint(col);this.path(x,Q);x.fill('evenodd');}if(this.keep.size>6)this.keep.delete(this.keep.keys().next().value);this.keep.set(K,b);}
    c.save();c.setTransform(1,0,0,1,0,0);c.drawImage(b,0,0);c.restore();}
  glass(c,f){c.save();this.path(c,this.Y.layers.glass[0][1]);c.clip();f(c);c.restore();}}
// snow outside a window: box in the room, amount n
function snow(c,t,x0,y0,x1,y1,n=70){for(let i=0;i<n;i++){const s=.6+.8*hash(i,3),v=34*s+16,h=y1-y0+20,y=y0-10+((hash(i,1)*h+t*v)%h),x=x0+((hash(i,2)*(x1-x0)+9*sin(t*.9*s+i)+t*7)%(x1-x0));c.beginPath();c.arc(x,y,1.5+1.5*s,0,7);c.fillStyle=s>1?'#ffffff':'#e6edf2';c.fill();}}
function rain(c,t,x0,y0,x1,y1,n=90,len=34,col='#8ea6bd'){c.lineCap='round';for(let i=0;i<n;i++){const s=.7+.6*hash(i,3),h=y1-y0+80,y=y0-40+((hash(i,1)*h+t*760*s)%h),x=x0+((hash(i,2)*(x1-x0+60)-(y-y0)*.32+600)%(x1-x0+60))-20;c.beginPath();c.moveTo(x,y);c.lineTo(x-len*.32*s,y+len*s);c.strokeStyle=col;c.globalAlpha=.35+.5*(s-.7);c.lineWidth=1.4+s*.7;c.stroke();}c.globalAlpha=1;}
// a flame as three flat tongues
function flame(c,t,x,y,w,h,seed=0,cols=['#d9702a','#f2a63c','#fbe08a']){cols.forEach((col,j)=>{const k=1-.27*j,s=t*9+seed*7+j*1.7,lean=w*.16*sin(s*.8)+w*.08*sin(s*2.1),hh=h*k*(1+.10*sin(s*1.3)+.06*sin(s*2.7)),ww=w*k*.5;c.beginPath();c.moveTo(x-ww,y);c.bezierCurveTo(x-ww*1.15,y-hh*.45,x-ww*.25+lean*.5,y-hh*.6,x+lean,y-hh);c.bezierCurveTo(x+ww*.35+lean*.5,y-hh*.6,x+ww*1.15,y-hh*.4,x+ww,y);c.bezierCurveTo(x+ww*.6,y+h*.09,x-ww*.6,y+h*.09,x-ww,y);c.fillStyle=col;c.fill();});}
const flick=t=>1+.07*sin(t*7.3)+.05*sin(t*11.9+1)+.04*sin(t*17.3+2);
function glow(c,x,y,r,a,col='255,176,84'){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(${col},${a})`);g.addColorStop(.5,`rgba(${col},${a*.38})`);g.addColorStop(1,`rgba(${col},0)`);c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,7);c.fill();}
// dust in the light
function dust(c,t,x0,y0,x1,y1,n=16,col='255,240,205'){for(let i=0;i<n;i++){const x=x0+((hash(i,5)*(x1-x0)+t*(5+5*hash(i,6))+16*sin(t*.35+i*2))%(x1-x0)),y=y0+((hash(i,7)*(y1-y0)+(y1-y0)*3-t*(3+4*hash(i,8)))%(y1-y0));const a=.24*(.5+.5*sin(t*.7+i*1.9));c.fillStyle=`rgba(${col},${a})`;c.beginPath();c.arc(x,y,1.3+1.1*hash(i,9),0,7);c.fill();}}
// ON SCREEN card, bottom left
function caption(c,t,t0,t1,big,small){const a=cl((t-t0)/.35)*(1-cl((t-t1)/.35));if(a<=0)return;c.save();c.setTransform(1,0,0,1,0,0);c.globalAlpha=a;c.font='700 74px S12';const w1=c.measureText(big).width;c.font='400 44px S12';const w2=small?c.measureText(small).width:0,w=Math.max(w1,w2)+76,h=small?172:112,x=84,y=1080-84-h;c.fillStyle='#1a1512';c.beginPath();c.roundRect(x-5,y-5,w+10,h+10,14);c.fill();c.fillStyle='#f6ecd2';c.beginPath();c.roundRect(x,y,w,h,10);c.fill();c.fillStyle='#2b2622';c.textBaseline='alphabetic';c.font='700 74px S12';c.fillText(big,x+38,y+80);if(small){c.font='400 44px S12';c.fillText(small,x+38,y+142);}c.restore();}
module.exports={Room,snow,rain,flame,glow,flick,dust,caption,hash};
