// the hospital corridor: doors ONE and TWO that open, a clock you can set, sun on the floor, dust in the light
const C=require('./core');const {cl,mix,sm,sin,cos,rot}=C;const fs=require('fs');const {GlobalFonts,Path2D}=require('@napi-rs/canvas');
{const d='/usr/share/fonts/truetype/google-fonts/ofl/gelasio/',f=fs.readdirSync(d).filter(f=>/ttf$/.test(f)&&!/Italic/.test(f)).sort((a,b)=>/Bold/.test(b)-/Bold/.test(a))[0];GlobalFonts.registerFromPath(d+f,'Sign');}
const INK='#1a1512';
const mk=Q=>{const p=new Path2D();for(const q of Q){q.forEach(([x,y],i)=>i?p.lineTo(x,y):p.moveTo(x,y));p.closePath();}return p;};
class Flat{constructor(n){this.Y=C.art(n);this.tint=x=>x;this.P={};}
  layer(c,k='room'){const P=this.P[k]||(this.P[k]=this.Y.layers[k].map(([col,Q])=>[col,mk(Q)]));for(const [col,p]of P){c.fillStyle=this.tint(col);c.fill(p,'evenodd');}}
  sun(c,t,a=1){const v=(.80+.14*sin(t*.31)+.06*sin(t*.83+1))*a;if(!this.S)this.S=mk(this.Y.sun);c.save();c.globalAlpha=Math.min(1,v);c.globalCompositeOperation='color-dodge';c.fillStyle='#5c5230';c.fill(this.S,'evenodd');c.restore();}}
const poly=(c,P,f,s,w)=>{c.beginPath();P.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();if(f){c.fillStyle=f;c.fill();}if(s){c.strokeStyle=s;c.lineWidth=w;c.lineJoin='round';c.stroke();}};
const line=(c,P,s,w)=>{c.beginPath();P.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.strokeStyle=s;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.stroke();};
// one leaf of a door. X maps 0 (hinge) .. 1 (middle) and a height 0..1 to the page, so an open leaf is the same leaf seen edge-on
function leaf(c,T,X,k){const q=(a,b)=>X(a,b);poly(c,[q(0,0),q(1,0),q(1,1),q(0,1)],T('#6b4632'),INK,1.5);poly(c,[q(0,0),q(.13,0),q(.13,1),q(0,1)],T('#573726'));for(const a of[.22,.45,.68,.86])line(c,[q(a,0),q(a,1)],T('#4a2e20'),.9*k);for(const [a,b0,b1]of[[.33,.08,.3],[.55,.5,.82],[.76,.12,.4],[.36,.62,.9]])line(c,[q(a,b0),q(a+.01,(b0+b1)/2),q(a,b1)],T('#5b3a29'),.7*k);
  for(const b of[.155,.83]){poly(c,[q(0,b-.018),q(.62,b-.011),q(.70,b-.026),q(.82,b),q(.70,b+.026),q(.62,b+.011),q(0,b+.018)],T('#3f4348'),INK,1.1);poly(c,[q(0,b-.05),q(.06,b-.045),q(.06,b+.045),q(0,b+.05)],T('#34383c'),INK,.8);for(const a of[.14,.34,.54]){const p=q(a,b);c.beginPath();c.ellipse(p[0],p[1],1.1*k,1.1,0,0,7);c.fillStyle=T('#23262a');c.fill();}}
  poly(c,[q(.80,.50),q(.90,.49),q(.92,.51),q(.92,.60),q(.90,.62),q(.80,.61)],T('#3f4348'),INK,1);line(c,[q(.86,.548),q(.70,.548)],INK,2.6);line(c,[q(.86,.548),q(.71,.548)],T('#5a6067'),1.3);}
const D={1:{o:[1018,1146],i:[1034,1132]},2:{o:[1217.5,1346],i:[1232.5,1331.5]}},Y0=577,Y1=749;
// what is behind Door Two: a warm small room
function ward(c,T,x0,x1,t){c.save();c.beginPath();c.rect(x0,Y0,x1-x0,Y1-Y0);c.clip();c.fillStyle='#e8c98e';c.fillRect(x0,Y0,x1-x0,Y1-Y0);const W=x1-x0;poly(c,[[x0,Y1],[x0,Y1-6],[x0+W*.16,Y1-34],[x1-W*.16,Y1-34],[x1,Y1-6],[x1,Y1]],'#9c7550');poly(c,[[x0,Y0],[x0+W*.16,Y0+16],[x0+W*.16,Y1-34],[x0,Y1]],'#c9a56b');poly(c,[[x1,Y0],[x1-W*.16,Y0+16],[x1-W*.16,Y1-34],[x1,Y1]],'#d6b277');line(c,[[x0,Y1-5],[x0+W*.16,Y1-34],[x1-W*.16,Y1-34],[x1,Y1-5]],'#6b4a30',1.2);line(c,[[x0+W*.16,Y0],[x0+W*.16,Y1-34]],'#a67f4d',1);line(c,[[x1-W*.16,Y0],[x1-W*.16,Y1-34]],'#a67f4d',1);
  poly(c,[[x0+W*.36,Y0+26],[x0+W*.64,Y0+26],[x0+W*.64,Y0+82],[x0+W*.36,Y0+82]],'#fff3cf','#6b4a30',2);line(c,[[x0+W*.5,Y0+26],[x0+W*.5,Y0+82]],'#6b4a30',1.4);line(c,[[x0+W*.36,Y0+52],[x0+W*.64,Y0+52]],'#6b4a30',1.4);poly(c,[[x0+W*.24,Y1-40],[x0+W*.52,Y1-40],[x0+W*.60,Y1-22],[x0+W*.20,Y1-22]],'#f4ead2','#6b4a30',1.3);poly(c,[[x0+W*.20,Y1-22],[x0+W*.60,Y1-22],[x0+W*.60,Y1-12],[x0+W*.20,Y1-12]],'#d9c7a0','#6b4a30',1.2);c.restore();}
// what is behind Door One: the doctors' ward, grey light, iron beds
function bed(c,x,y,w,k){const l=(P,s,q)=>line(c,P,s,q*k),fy=y-w*.52,fw=w*.76,IR='#2a2e33';   // x,y: middle of its foot end on the floor. it runs away from us
  const top=y-w*.34;for(const s of[-1,1])l([[x+s*fw/2,fy-w*.02],[x+s*fw/2,fy-w*.40]],IR,1.7);l([[x-fw/2,fy-w*.36],[x-fw*.25,fy-w*.46],[x+fw*.25,fy-w*.46],[x+fw/2,fy-w*.36]],IR,1.7);for(const s of[-.3,-.1,.1,.3])l([[x+s*fw,fy-w*.42],[x+s*fw,fy-w*.1]],IR,1);
  poly(c,[[x-w*.46,top],[x-fw*.46,fy-w*.10],[x+fw*.46,fy-w*.10],[x+w*.46,top]],'#d8d2c2',INK,1.1*k);poly(c,[[x-fw*.38,fy-w*.06],[x-fw*.36,fy-w*.20],[x+fw*.36,fy-w*.20],[x+fw*.38,fy-w*.06]],'#f0ebdd',INK,1.1*k);poly(c,[[x-w*.46,top],[x+w*.46,top],[x+w*.45,top+w*.12],[x-w*.45,top+w*.12]],'#aeb3ae',INK,1.1*k);poly(c,[[x-w*.46,top],[x-w*.42,top-w*.12],[x+w*.42,top-w*.12],[x+w*.46,top]],'#8d9793',INK,1*k);
  for(const s of[-1,1])l([[x+s*w/2,y],[x+s*w/2,top-w*.20]],IR,2);l([[x-w/2,top-w*.16],[x+w/2,top-w*.16]],IR,2);l([[x-w/2,y-w*.12],[x+w/2,y-w*.12]],IR,1.6);for(const s of[-.32,-.16,0,.16,.32])l([[x+s*w,top-w*.16],[x+s*w,y-w*.12]],IR,1.1);}
function ward1(c,x0,x1){c.save();c.beginPath();c.rect(x0,Y0,x1-x0,Y1-Y0);c.clip();const W=x1-x0,a=x0+W*.17,b=x1-W*.17,yb=Y1-44;poly(c,[[x0,Y0],[x1,Y0],[x1,Y1],[x0,Y1]],'#838d86');poly(c,[[x0,Y1],[a,yb],[b,yb],[x1,Y1]],'#6d655a');for(const u of[.25,.5,.75])line(c,[[a+(b-a)*u,yb],[x0+W*u,Y1]],'#575046',.8);poly(c,[[x0,Y0-20],[a,Y0-4],[a,yb],[x0,Y1]],'#6f7a74');poly(c,[[x1,Y0-20],[b,Y0-4],[b,yb],[x1,Y1]],'#78837d');poly(c,[[a,yb-34],[b,yb-34],[b,yb],[a,yb]],'#5f6e64');line(c,[[a,yb-34],[b,yb-34]],INK,.9);line(c,[[a,yb],[b,yb]],INK,1.1);line(c,[[a,Y0],[a,yb],[x0,Y1]],INK,.9);line(c,[[b,Y0],[b,yb],[x1,Y1]],INK,.9);
  const wx=(a+b)/2,ww=15,wy=yb-52,wt=Y0+34;c.beginPath();c.moveTo(wx-ww,wy);c.lineTo(wx-ww,wt);c.quadraticCurveTo(wx,wt-26,wx+ww,wt);c.lineTo(wx+ww,wy);c.closePath();c.fillStyle='#c9d6d8';c.fill();c.strokeStyle=INK;c.lineWidth=1.6;c.stroke();line(c,[[wx,wt-12],[wx,wy]],'#4a4f52',1.4);for(const y of[wt+8,wt+28])line(c,[[wx-ww,y],[wx+ww,y]],'#4a4f52',1.2);line(c,[[wx-ww-3,wy],[wx+ww+3,wy]],INK,2);
  bed(c,x1-W*.25,yb+14,26,.75);bed(c,x0+W*.35,Y1-6,42,1);c.restore();}
function door(c,T,n,op,t){const {o,i}=D[n],[a,b]=i,mid=(a+b)/2;
  poly(c,[[o[0]+4,564],[o[1]+7,564],[o[1]+7,749],[o[0]+4,749]],'rgba(20,16,14,.22)');poly(c,[[o[0],562],[o[1],562],[o[1],750],[o[0],750]],T('#6f4833'),INK,2);line(c,[[o[0],562],[a,575]],T('#3f281b'),1.2);line(c,[[o[1],562],[b,575]],T('#3f281b'),1.2);line(c,[[o[0]+5,570],[o[0]+5,750]],T('#5b3a29'),1);line(c,[[b+7,575],[b+7,750]],T('#5b3a29'),1);
  for(const x of[o[0],b+1])poly(c,[[x,731],[x+(a-o[0]),731],[x+(a-o[0]),750],[x,750]],T('#6f4833'),INK,1.2);
  poly(c,[[a-1.5,575],[b+1.5,575],[b+1.5,750],[a-1.5,750]],INK);if(op>.01)n===1?ward1(c,a,b):ward(c,T,a,b,t);
  leaves(c,T,n,op);}
// only the two leaves, for when somebody is in the room behind them
function leaves(c,T,n,op){const {o,i}=D[n],[a,b]=i,mid=(a+b)/2;
  const h=op*84*C.R,cw=cos(h),dp=sin(h)*.17;for(const s of[-1,1]){const hx=s<0?a:b,w=(mid-a)*cw*-s,ym=640;leaf(c,T,(u,v)=>{const k=1-dp*u;return[hx+w*u*k,ym+(mix(Y0,Y1,v)-ym)*k];},Math.max(.35,cw));}}
function sign(c,T,x,s){const y=544;poly(c,[[x-27.5,y-11.5],[x+27.5,y-11.5],[x+27.5,y+11.5],[x-27.5,y+11.5]],T('#c9c2ad'),INK,1.8);c.strokeStyle=T('#6d675a');c.lineWidth=.8;c.strokeRect(x-24.5,y-8.8,49,17.6);c.fillStyle=INK;c.font='700 15px Sign';c.textAlign='center';c.textBaseline='alphabetic';c.fillText(s,x,y+5.2);c.textAlign='left';}
// mins: minutes past twelve, so 220 is twenty to four. o.minute sets the big hand by itself
const CK=[1182,543],CR=30;
function clock(c,T,mins,o={}){const [x,y]=CK,r=CR,E=(R,f,s,w,dx=0,dy=0)=>{c.beginPath();c.arc(x+dx,y+dy,R,0,7);if(f){c.fillStyle=f;c.fill();}if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke();}};E(r,'rgba(20,16,14,.25)',0,0,4,4);E(r,T('#5b3f2b'),INK,1.6);E(r*.80,T('#ddd6bf'),INK,1.2);
  for(let i=0;i<12;i++){const a=i*30*C.R,b=i%3?.70:.62;line(c,[[x+sin(a)*r*b,y-cos(a)*r*b],[x+sin(a)*r*.74,y-cos(a)*r*.74]],INK,i%3?1.2:2.1);}
  const ha=mins/720*360,ma=(o.minute??mins%60)*6,H=(ang,l,w,b=.12)=>{const a=ang*C.R;line(c,[[x-sin(a)*r*b,y+cos(a)*r*b],[x+sin(a)*r*l,y-cos(a)*r*l]],INK,w);};H(ha,.42,3);H(ma,.64,2.1);E(2.1,INK);}
class Hall{constructor(){this.F=new Flat('corridor');}
  set tint(f){this.T=f;this.F.tint=f;}
  draw(c,t,o={}){const T=this.T||(x=>x);this.F.layer(c);
    // the skirting boards, ruled straight
    for(const [a,b,e,d,k1,k2,k3]of[[[0,1019],[964,732.5],[964,749.5],[28,1080],'#4f3a2d','#654a38',[0,1080]],[[1921,1035],[1402,732.5],[1402,749.5],[1871,1080],'#634836','#76573f',[1921,1080]]]){const m0=[a[0],a[1]+12.5],m1=[b[0],b[1]+4];poly(c,[a,b,e,d,k3],T(k1));poly(c,[a,b,m1,m0],T(k2));line(c,[a,b],T(INK),2.4);line(c,[m0,m1],T(INK),1.3);line(c,[e,d],T(INK),2.6);line(c,[b,e],T(INK),1.4);}this.F.sun(c,t,o.sun??1);
    line(c,[[964,622.5],[1018,622.5]],INK,1.4);line(c,[[1146,622.5],[1218,622.5]],INK,1.4);line(c,[[1346,622.5],[1402,622.5]],INK,1.4);for(const [a,b]of[[1146,1218],[1346,1402],[965,1018]]){poly(c,[[a,733],[b,733],[b,749],[a,749]],T('#604030'));line(c,[[a,733],[b,733]],INK,1.2);line(c,[[a,749.5],[b,749.5]],INK,1.4);line(c,[[a,737],[b,737]],T('#4a3022'),.8);}
    door(c,T,1,o.one||0,t);door(c,T,2,o.two||0,t);sign(c,T,1082,'ONE');sign(c,T,1282,'TWO');clock(c,T,o.mins??220,o);
    if(o.two>.05){c.fillStyle=`rgba(255,224,160,${.34*o.two})`;c.beginPath();c.moveTo(1232,750);c.lineTo(1332,750);c.lineTo(1332+70*o.two,750+70*o.two);c.lineTo(1232-90*o.two,750+70*o.two);c.fill();}}}
module.exports={Hall,Flat,door,leaves,clock,sign,leaf,poly,line,CK,CR,D,INK};
