// going up and down steps, seen from in front or behind. const climb=require('./people/climb')
// steps: [[foot 'F'|'N', when it leaves the ground, when it lands, x of the middle of her feet, y of the ground there], ...] in order. start: {x,y} where both feet stand before the first one
// the leading foot goes first. Going up, it is put on the step above, then the hips rise over it and the other boot comes up hanging under them. Going down, the leading boot goes down with the hips, lands, and then the other comes after
const {cl,mix,sm,sin}=require('../core');
module.exports=(t,{start,steps,lift=11,rise=.40},J)=>{
  // where the hips belong: over one ground level, moving to the next when the leading foot has taken the weight
  const lv=[];let Y=start.y;for(const [k,a,b,x,y]of steps)if(Math.abs(y-Y)>3){lv.push(y<Y?[b-.07,b-.07+rise,Y,y,k]:[a+(b-a)*.30,b+.05,Y,y,k]);Y=y;}
  const HG=12;                 // how far the hips can rise before the back foot has to come too (its heel is up by then)
  const by_=T=>{let v=start.y;for(const [a,b,,y]of lv)if(T>=a)v=mix(v,y,sm(T,a,b));return v;};
  const foot=(k,T)=>{let x=start.x,y=start.y,o={x,y,air:0,a:0};for(const [q,a,b,x1,y1]of steps){if(q!==k||T<a){if(q===k)break;continue;}const u=cl((T-a)/(b-a)),e=u*u*(3-2*u),B=by_(T);if(u>=1){o={x:x1,y:y1,air:0,a:0};}else{const lead=y1<y-3?B>y1+3&&by_(a)>y1+3&&!lv.some(l=>l[3]===y1&&l[4]!==k&&l[0]<=a+.02):y1>y+3?by_(a)<y1-3:null;let Y2;
        if(lead===null||Math.abs(y1-y)<=3)Y2=mix(y,y1,e)-lift*sin(Math.PI*u);                                         // on the level
        else if(y1<y)Y2=lead?mix(y,y1,sm(u,0,.72))-lift*sin(Math.PI*u):mix(Math.min(y,B+HG),y1,sm(u,.5,1))-lift*.7*sin(Math.PI*u);     // up: first foot, then the one that hangs under the hips
        else Y2=lead?mix(y,Math.max(y,mix(B,y1,sm(u,.7,1))),sm(u,0,.3))-lift*sin(Math.PI*Math.min(1,u*1.7)):mix(y,y1,sm(u,.12,.95))-lift*sin(Math.PI*Math.min(1,u*2));   // down
        o={x:mix(x,x1,e),y:Y2,air:1,u,a:u<.5?20*sin(Math.PI*u):-6*sin(Math.PI*(u-.5)*2)};}
      x=x1;y=y1;}
    if(!o.air){const B=by_(T);if(o.y>B+HG){o.y=B+HG;o.air=1;o.a=16;return o;}if(o.y>B+2){o.a=16*(o.y-B-2)/(HG-2);return o;}}
    // the heel comes up just before a foot leaves the ground
    if(!o.air){const nx=steps.find(q=>q[0]===k&&q[1]>T);if(nx&&nx[1]-T<.16)o.a=9*sm(.16-(nx[1]-T),0,.16);}
    return o;};
  let x=0,w=0;for(let i=-4;i<=4;i++){const g=5-Math.abs(i);x+=g*(foot('F',t+i*.05).x+foot('N',t+i*.05).x)/2;w+=g;}
  const y=by_(t),F=foot('F',t),N=foot('N',t),v=(by_(t+.03)-by_(t-.03))/.06;
  return{x:x/w,y,F,N,v,rising:v<-20?1:0};};
// puts the feet into a pose: at = {x,y,s,dir} of the person, J = her joints
module.exports.legs=(p,q,at,J)=>{for(const k of['F','N']){const a=J.legs[k].ank,z=q[k];p.legs[k]={x:a[0]+(z.x-at.x)/(at.s*at.dir),y:a[1]+(z.y-at.y)/at.s,a:z.a,air:z.air};}return p;};
