// Mate under a long brown cloak, both hands hold it shut, facing RIGHT (Episode 4, scene 11, London). parts: build_matecloak.py
// pose: cloak. p.sway -40..40: the hem swings (units), p.x up to 20 the upper body. p.foot:{N:[dx,dy,turn],F:[..]} a foot under the hem: up to 75 along, 45 up
// {...shuffle(t)} small steps: she moves on over the ground with shuffle.speed metres a second (x of the scene), shuffle(t,0) stands. soles y 1630 (near), 1615 (far), middle x 440, hem y 1500
const {MateHang,late}=require('./matehang'),{sm,mix,rot,sin,cos}=require('./crewplus');
const M=[[.8276,0,.6],[0,.8276,.95]],AN={N:[342,1510],F:[556,1510]};
class MateCloak extends MateHang{constructor(){super({art:'matecloak',M,mid:440,sole:1630,hip:[470,1000],top:640,bend:[610,490],mu:945,body:'cloak',
 bodyFn(S,p){const X=p.x||0,Y=p.y||0,br=p.breath||0,ch=p.chest||0,sw=p.sway||0,f=p.foot||{},N=f.N||[0,0],F=f.F||[0,0];return(x,y)=>{const w=sm(y,1020,640),q=rot([x,y],[470,1000],ch*w),h=sm(y,880,1500),u=h*h;
   // a foot that goes forward takes the hem along, and a lifted one lifts it a little
   const a=sm(x,480,300),b=sm(x,420,600),dx=(N[0]*a+F[0]*b)*.55*u,dy=(Math.min(0,N[1])*a+Math.min(0,F[1])*b)*.22*u;
   return[q[0]+X*(1-.7*h)+sw*u*(1+.12*sin(x*.02))+dx,q[1]+Y-br*7*w+dy];};},
 legs(S,p){const B=S.body,f=p.foot||{};S.part('inside',B);for(const k of['F','N']){const [dx,dy,h]=f[k]||[0,0,0];S.part('foot'+k,(x,y)=>{const q=rot([x,y],AN[k],(h||0)*sm(y,1480,1540));return[q[0]+dx,q[1]+dy];});}},
 overBody(S,p,bd){S.part('trunk',bd);S.part('clasp',bd);},
 poses:{cloak:{}}});}}
const shuffle=(t,v=1)=>{const T=.86,S=62*v,o={},u=k=>(((t/T+(k==='F'?.5:0))%1)+1)%1;for(const k of['N','F']){const a=u(k);o[k]=a<.5?[mix(S,-S,a/.5),0,0]:(()=>{const b=(a-.5)/.5,e=sm(b,0,1);return[mix(-S,S,e),-38*v*Math.sin(Math.PI*b),-9*v*Math.sin(Math.PI*b)];})();}
 return{foot:o,sway:9*v*sin(t/T*2*Math.PI-1),y:-3*v*Math.abs(sin(t/T*2*Math.PI)),chest:.8*v*sin(t/T*2*Math.PI),head:.9*v*sin(t/T*2*Math.PI-.7)};};
shuffle.speed=2*2*62/.86/945;
const mateCloak=()=>new MateCloak();
module.exports={mateCloak,MateCloak,shuffle,late};
