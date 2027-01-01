// Five children in the straw, each in a blanket, blue and still (Episode 4, scene 6). One drawing, five people in it. parts: build_stable5.py. the colours are night colours already: no blue light over them
// draw(c,p,T,s): p.kids=[five of {breath 0..1, head -4..4 degrees, gaze:[x,y] (0,0 = as drawn: four look down, the middle boy looks at us), lid 0..1}], p.mist:[five 0..1 or null] the breath of each in the cold (0 just out of the mouth .. 1 gone)
// life(t,{look:t0}) gives all of it: every child breathes at its own pace, blinks seldom; the middle boy looks down until t0, blinks, and looks at us (without look: he looks at us all the time)
// the straw lies at y 850 to 950, feet at y 890, middle x 768. mu 1150 (the middle boy is .65 m high, sitting)
const {Fig,sm,cl,mix,rot,sin,blink}=require('../core');
const CX=[222,500,772,1030,1318],CHIN=[418,455,412,437,434],A=[358,628,915,1186],B=[338,612,925,1205],M=[[250,398],[517,436],[772,386],[1028,416],[1305,412]],OUT=[[.5,.55],[.45,.6],[0,.8],[-.4,.6],[-.45,.55]];
const SKIN=['#c5ada7','#c4aca6','#d0aea3','#c3aba5','#c3aba5'],LID=['#b49c96','#b39b95','#bd9a8f','#b29a94','#b29a94'];
const E=[[['c1N',[241,339],[12.5,13],[-7,-6]],['c1F',[297,345],[9.5,11.5],[-3,-6]]],[['c2N',[501,381],[12.5,13],[-7,-6]],['c2F',[558,385],[9.5,11.5],[-3,-6]]],[['c3N',[737,314],[13,13.5],[8,9]],['c3F',[811,314],[12.5,13.5],[8,9]]],[['c4N',[986,364],[11.5,12],[3,-6]],['c4F',[1047,360],[13,12.5],[7,-6]]],[['c5N',[1262,365],[11.5,11.5],[3,-6]],['c5F',[1319,356],[13,12.5],[7,-6]]]];
class Stable5 extends Fig{constructor(){super('stable5');this.g={art:'stable5',mid:768,sole:890};this.mu=1150;}
 draw(c,p,T,s){const S=this;S.set(c,T,s);S.p=p;const K_=p.kids||[{},{},{},{},{}],st=(x,y)=>[x,y];
  // one cloth for all five: nobody has a seam with his neighbour
  const own=(x,y)=>{const k=sm(y,420,520),w=mix(6,24,k),o=[1,0,0,0,0];for(let i=0;i<4;i++){const b=mix(A[i],B[i],k),u=sm(x,b-w,b+w);if(!u)break;o[i+1]=u;o[i]*=1-u;}return o;};
  const W=(x,y)=>{const o=own(x,y),h=sm(y,790,440),q=[0,0];if(!h)return[x,y];for(let i=0;i<5;i++){if(!o[i])continue;const k=K_[i]||{},r=k.head?rot([x,y],[CX[i],CHIN[i]+10],k.head*sm(y,CHIN[i]+34,CHIN[i]-26)):[x,y],b=k.breath||0;q[0]+=o[i]*(r[0]-x+(x-CX[i])*.018*b*h*sm(y,CHIN[i],CHIN[i]+60));q[1]+=o[i]*(r[1]-y-7*b*h);}return[x+q[0],y+q[1]];};S.body=W;
  S.part('straw',st);for(let i=1;i<6;i++){S.part('b'+i,W);if(i===3){S.line([[688,372],[670,364],[651,363],[640,371],[643,382],[659,387],[688,381]],W,6.5);S.part('ribbon',W);}S.part('s'+i,W);}for(let i=1;i<6;i++)S.part('h'+i,W);
  for(let i=0;i<5;i++){const k=K_[i]||{},lid=cl(k.lid||0);for(const [n,pc,pr,pk]of E[i]){const P=S.D.eyes[n];if(lid>.04)S.poly(P,W,LID[i]);S.eye(P,W,lid,k.gaze||[0,0],{pc,pr,pk,white:'#e2e8f3',lw:7,rim:2.6,hi:0,flick:[0,1,0,1]});}}
  (p.mist||[]).forEach((u,i)=>{if(u===null||u===undefined||u<=0||u>=1)return;const a=.55*sm(u,0,.18)*(1-sm(u,.35,1));for(let j=0;j<4;j++){const v=u*(1-.14*j),q=T(...W(M[i][0]+OUT[i][0]*(14+95*v)+9*sin(j*2.1+u*3),M[i][1]+OUT[i][1]*(12+62*v)-38*v*v+5*j)),r=Math.max(2,7+30*v-3*j)*s,g=c.createRadialGradient(q[0],q[1],0,q[0],q[1],r);g.addColorStop(0,'rgba(222,233,246,'+(a*.8).toFixed(3)+')');g.addColorStop(1,'rgba(222,233,246,0)');c.fillStyle=g;c.beginPath();c.arc(q[0],q[1],r,0,7);c.fill();}});return S;}}
const PER=[4.1,3.3,3.8,4.5,3.6],PH=[.3,1.9,.9,2.8,.1],BL=[[2.2,7.9],[4.4,9.6],[1.3,5.9,10.2],[3.3,8.8],[6.1,11.4]];
function life(t,o={}){const kids=[],mist=[];for(let i=0;i<5;i++){const L=PER[i],u=(((t+PH[i])%L)+L)%L/L,br=sm(u,0,.38)*(1-sm(u,.44,.85)),k={breath:br,head:.9*sin(t*.31+i*1.9)+(i===2?0:.5*br),gaze:[.12*sin(t*.4+i*2),.08*sin(t*.33+i)],lid:blink(t,BL[i])};
  if(i===2&&o.look!==undefined){const g=sm(t,o.look+.04,o.look+.2),d=1-sm(t,o.look,o.look+.5);k.gaze=[mix(-.3,0,g)+k.gaze[0]*.3,mix(.95,0,g)+k.gaze[1]*.3];k.lid=Math.max(t<o.look-.1?.34*(1-sm(t,o.look-.1,o.look)):0,blink(t,[o.look+.02,...BL[2].filter(b=>Math.abs(b-o.look)>1.2)]));k.head+=2.4*d;}
  kids.push(k);const m=(u-.46)/.5;mist.push(m>0&&m<1?m:null);}return{kids,mist};}
const stable5=()=>new Stable5();
module.exports={stable5,Stable5,life};
