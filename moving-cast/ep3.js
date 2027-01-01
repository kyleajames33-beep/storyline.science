// What every scene of Episode 3 needs (31 Dec 2026): right sizes, people who breathe, blink, look at whoever talks and move while they talk. See sM10.js for how a scene uses it.
//   const E=require('./ep3'),X=E.cast('M10',{mary:M,moala:D,...},{places:{mary:x,moala:x}})
//   X.p('mary',t,{pose:..,face:{..},...})  the usual life of a person plus what you add (numbers are added, the rest replaces). give eyes:[[time,'moala'],[time,'fork',[x,y]],...] to say where the eyes go and when; without it they go to whoever talks, a moment after the line starts
//   E.put(c,person,p,{x,y,m,dir,k})   x middle of the feet (or seat), y sole line on the screen, m pixels per metre there, dir 1 as drawn, -1 mirrored. k a small correction
//   E.M: units per metre of every drawing (measured from the heads)
// o.lipk: 1.5 = small sounds close the mouth more, big ones stay big (Episode 4)
const S=require('./stage');const {cl,mix,sm,sin,cos,blink}=S,T=S.trk;
const M={marystand:855,maryfork:862,marysit:1085,marybust:1508,marywash:1326,maryhat:855,maryleave:883,maryforkhat:862,marypoint:870,marydress:855,marylaundry:838,moala:1075,moalasit:930,moalacouch:1030,moalacrouch:1055,moalalean:1000,moalafinger:1000,moalaturn:1060,moalahop:1095,desstand:833,destable:833,deskerb:833,desfit:833,descrouch:1000,jaystand:975,jayrest:1175,matestand:1142,matecrouch:1142,bev:1010,bevscone:880,kev:1050,jayboard:1000,jaylick:1030,jaytable:1025,jaycrouch:1280,jaycouch:990,jayphone:1230,james:1280,jamesstool:1280,jaypot:1130,jayclimb:1072,jayfold:1040,jenner:865,maid:832,soper:828};
const at=(P,o)=>{const mu=o.mu||P.mu||M[P.g?P.g.art:P.art]||M[P.name]||900,s=o.m/mu*(o.k||1),mid=o.mid??P.g.mid,sole=o.sole??P.g.sole,d=o.dir||1,f=q=>[o.x+(q[0]-mid)*s*d,o.y+(q[1]-sole)*s];return{T:f,s,inv:([x,y])=>[(x-o.x)/s/d+mid,(y-o.y)/s+sole]};};
function put(c,P,p,o){const a=at(P,o);if(global.HIDE&&global.HIDE.includes((P.g||P.cfg||{}).art))return a;P.draw(c,p,a.T,a.s);return a;}
const add=(a,b)=>{for(const k in b){const v=b[k],w=a[k];if(typeof v==='number'&&typeof w==='number')a[k]=w+v;else if(v&&w&&typeof v==='object'&&!Array.isArray(v)&&!Array.isArray(w))add(w,v);else if(v!==undefined)a[k]=v;}return a;};
// o.cuts: the moments the picture cuts; nobody blinks there (ChatGPT, 2 Jan: Mate came back as two blank orange balls)
// a row of blinks that never looks counted: n is a number for the person
const blinks=n=>{const L=[];let t=.9+(n*1.37)%2.1;for(let i=0;i<60;i++){L.push(+t.toFixed(2));t+=2.1+((i*7919+n*104729)%1000)/1000*2.7;if((i*31+n*17)%7===0)L.push(+(t-1.9).toFixed(2));}return L.sort((a,b)=>a-b);};
function cast(key,who,o={}){const V=S.talk(key),names=Object.keys(who),B={},N={};names.forEach((n,i)=>{N[n]=i+1+(o.seed||0);B[n]=blinks(N[n]).filter(b=>!(o.cuts||[]).some(c=>b>c-.4&&b<c+.3));});const LN=V.lines;
 // where the eyes go by themselves: to whoever talks, .22 s after the first word
 const speaker=(t,me)=>{let w=null,t0=-9;for(const q of LN)if(q.who!==me&&t>=q.t+.22&&q.t>t0&&(t<q.t+q.d+1.6)){w=q.who;t0=q.t;}return[w,t0];};
 const X={V,lines:LN,on:(n,t)=>V.on(n,t),end:o.end,place:o.places||{},
  // gaze: from -1..1. o.gz[name] = {who:[x,y]} says how somebody sees somebody
  gaze(n,t,look){const G=(o.gz||{})[n]||{},rest=G.rest||[.15,.05],get=w=>w===null||w===undefined?rest:Array.isArray(w)?w:(G[w]||rest);let L=look;if(!L){L=[];let last=null;for(const q of LN){if(q.who===n)continue;if(!G[q.who])continue;if(last!==q.who){L.push([q.t+.22,q.who]);last=q.who;}}}
   let a=rest,b=rest,t0=-9;for(const [at_,w]of L){if(t<at_)break;a=b;b=get(w);t0=at_;}const u=sm(t,t0,t0+.13);const sac=[.05*sin(t*.63+N[n])+.03*sin(t*1.9+N[n]*2),.04*sin(t*.47+N[n]*3)];return[cl(mix(a[0],b[0],u)+sac[0],-1,1),cl(mix(a[1],b[1],u)+sac[1],-1,1)];},
  p(n,t,x={}){const i=N[n],l=V.lip(n,t),on=V.on(n,t),{eyes,energy=1,still=0,nod=1,...more}=x,q=1-still,br=.5+.5*sin(t*(1.15+.07*i)+i*2.1);
   // the head goes with the words: down on the stressed ones, a little to the side, never the same twice
   const acc=on*(1.5*sin(t*5.1+i)*sin(t*1.7+i*3)+1.1*sin(t*2.3+i*1.3))*energy*nod;
   const p={breath:br,chest:q*(.35*sin(t*.49+i*1.7)+on*energy*(.9*sin(t*1.33+i)+.4)),head:q*(.55*sin(t*.53+i*2.3))+acc,hx:0,hy:on*energy*1.6*Math.abs(l[0]),arm:{N:{u:q*.5*sin(t*.61+i),f:q*.7*sin(t*.73+i*2)},F:{u:q*.5*sin(t*.57+i*4),f:q*.7*sin(t*.69+i*5)}},
    face:{open:o.lipk?Math.pow(Math.max(0,l[0]),o.lipk):l[0]*.95,wide:cl(l[1]*1.2,-1,1),smile:0,worry:0,brow:on*.16*Math.max(0,sin(t*3.1+i)),lid:blink(t,B[n]),gaze:X.gaze(n,t,eyes)}};
   return add(p,more);}};return X;}
// a hand-made move of a number: K(start,[[time, how long, value, springiness],...])
module.exports={...S,M,at,put,add,cast,blinks,K:T};
