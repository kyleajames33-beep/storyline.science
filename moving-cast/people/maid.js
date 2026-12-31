// the maid with an armful of sheets, the blue cloth on top, crying quietly (Episode 3, scene 11). parts: build_maid.py. pose carry
// the load (sheets, hands, cuffs) moves as one piece: p.arm.N {x,y}. p.cloth:false = the blue cloth isn't there, p.cloth {x,y,a} moves it. p.tears 0..1 and p.t (seconds): tears well up and run down
const {Person,sp,eyes,cl,rot,crease}=require('../rgtwin'),{boots,rot2}=require('./maryhat');
const A='maid',EE=eyes(A,{N:'N',F:'F'},{rest:.35,lw:5.6,rim:2.6,N:{flick:[-10,0,5,1]},F:{flick:[-7,0,1,0]}});
class Maid extends Person{armDraw(a,cur,p,bd,e,sw){super.armDraw(a,cur,p,bd,e,sw);if(p.cloth===false)return;const q=p.cloth||{},W=this.held.N;this.part('cloth',(x,y)=>{const r=rot([x,y],[465,500],q.a||0);return W(r[0]+(q.x||0),r[1]+(q.y||0));});}}
// one tear: k 0..1 its way down from (x0,y0) to (x1,y1)
const tear=(S,W,x0,y0,x1,y1,k,r)=>{const g=Math.min(1,k*3),u=Math.max(0,(k-.33)/.67),e=u*u*(3-2*u),x=x0+(x1-x0)*e,y=y0+(y1-y0)*e,q=r*g*(1-Math.max(0,k-.9)*10),o=[];if(q<.6)return;for(let i=0;i<=20;i++){const a=i/20*2*Math.PI-Math.PI/2,s=Math.sin(a);o.push([x+q*.8*Math.cos(a)*(s<0?1+.55*s:1),y+(s<0?q*1.9*s:q*s)]);}S.poly(o,W,'#e6f2fa');S.line(o,W,1.9,'#8aa9bd');S.line([[x-q*.3,y-q*.1],[x-q*.2,y+q*.4]],W,1.6,'#ffffff');};
const maid=()=>new Maid({art:A,also:{rot2},mid:470,sole:1512,hip:[500,740],top:380,body:'torso',low:['low'],legs:(S,p,W)=>{const b=boots({bootN:['bootN',[420,1392]],bootF:['bootF',[566,1388]]});for(const [k,x0,w]of[['bootN',428,30],['bootF',560,28]]){const [x,y]=(p.step||{})[k]||[0,0];if(y<14)continue;const T=(u,v)=>[u+(p.x||0),v+(p.y||0)],xx=x0+x,yy=1412+y,P=[[x0-w-4,1290],[xx-w,yy],[xx+w,yy],[x0+w+4,1290]];S.poly(P,T,'#2b2833');S.line([P[0],P[1]],T,8);S.line([P[3],P[2]],T,8);}b(S,p,W);},
 heads:{down:{part:'head',neck:[512,330],neckTo:40,neckPart:'neck',under:[[[480,320],[534,262],[552,326],[530,350],[505,364],[492,362]],'#e8a37c'],eyes:EE,brows:[['browN',[415,184],1],['browF',[346,202],-1]],mouth:{L:[412,304],R:[445,302],h:30,bow:11,lw:4.8,lip:'#d98f6c'},
  before(S,W,f){const c='#c98d6c';S.line(sp([[411,212],[411,203],[418,198],[430,197]]),W,2.8,c);S.line(sp([[349,218],[358,212],[368,214],[377,224],[384,236],[388,248],[387,256]]),W,3,'#a8674a');},
  after(S,W){const p=S.p,t=p.t||0,m=p.tears||0;if(m<=0)return;const a=(t/3.4)%1,b=((t+1.5)/4.1)%1;tear(S,W,456,234,478,298,a,5.6*m);tear(S,W,366,259,370,300,b,4.2*m);}}},
 poses:{carry:{front:[{k:'N',part:'load',both:{N:{S:[330,430],E:[215,640],W:[340,710]},F:{S:[650,430],E:[705,640],W:[540,710]}},lim:{x:[-8,8],y:[-10,14]}}]}}});
module.exports={maid,tear};
