// Des, Jayden or Mate sitting (30 Dec): their own sitting drawings (build_30b.py). Everything below the belt stays put. Shirt/trunk, neck and head are the standing person's own, so face, voice and leaves work as always.
// S=require('./people/crewsit')(SMake,'des'); p as usual, legs and arms are not needed. The shoulders go with the body, the hands stay where they lie
const C=require('../core'),{sm,mix}=C;
const CFG={des:{art:'dessit',N:{y0:700,y1:1080},F:{y0:700,y1:1050},seat:['sSeat'],body:/^(w?[Ss]hirt)$/},jayden:{art:'jaysit',N:{y0:700,y1:1080},F:{y0:700,y1:1050},seat:['sSeat'],shirt:'sShirt'},
  mate:{art:'matesit',N:{y0:830,y1:1250},F:{y0:830,y1:1230},seat:['sLegF','sLegN'],trunk:[[200,400],[1000,400],[1000,1240],[668,1262],[640,1300],[600,1306],[540,1270],[506,1240],[200,1200]]}};
module.exports=(make,who)=>{const B=make(who),o=CFG[who],Q=require('../art/'+o.art+'.json').parts;Object.assign(B.D={...B.D,parts:{...B.D.parts,...Q}});const part=B.part,I=(x,y)=>[x,y];
  B.sat=1;B.part=function(n,W){if(/^w?(leg|boot)/i.test(n)){if(n==='legF'||n==='wLegF')for(const s of o.seat)part.call(this,s,I);return this;}if(/shorts/i.test(n))return this;if(n==='shirt'&&o.shirt)return part.call(this,o.shirt,W);if(n==='trunk'){this.within(o.trunk,W,()=>part.call(this,'trunk',W));return this;}return part.call(this,n,W);};
  B.arms=function(k,front){if(front)return this;const g=o[k];part.call(this,'sArm'+k,(x,y)=>{const b=this.body(x,y),w=1-sm(y,g.y0,g.y1);return[mix(x,b[0],w),mix(y,b[1],w)];});return this;};
  const d=B.draw;B.draw=function(c,p,T,s){p={...p,x:0,y:0,hip:0,armN:{},armF:{},legs:p.legs||{N:{x:this.J.legs.N.ank[0],y:this.J.legs.N.ank[1]},F:{x:this.J.legs.F.ank[0],y:this.J.legs.F.ank[1]}},legOrder:undefined,noLegs:undefined};return d.call(this,c,p,T,s);};return B;};
