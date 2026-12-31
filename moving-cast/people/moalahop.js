// Doctor Moala hopping on one leg, both hands round the other foot (Episode 3: the copper door caught it). parts: build_moalahop.py
// pose: hop. p.hop 0..1 how high she is (the standing foot leaves the ground, 1 = 95 units), p.land 0..1 how much the landing presses her down, p.tilt degrees about the standing foot, p.foot:{x,y} the held foot and both hands together
// hopAt(t,{n,dur}) gives hop, land, tilt, chest and head for a row of hops, 0.42 s each. sole y 1890, middle x 455. the shadow on the floor stays there: S.floor()
const {Plus,sp,rot,sm,sin,cl}=require('../twinplus');
const N={S:[262,520],E:[225,740],W:[300,1010]},F={S:[600,520],E:[600,780],W:[630,1090]};
class MoalaHop extends Plus{constructor(){super({art:'moalahop',mid:455,sole:1890,hip:[440,930],top:470,breath:7,waist:[700,860],body:'torso',
 legs(S,p){const W=S.still,q=p.foot||{};S.part('shoeS',W);S.part('stand',W);S.part('bent',(x,y)=>{const w=sm(x,170,330)*sm(y,900,1040);return W(x+(q.x||0)*w,y+(q.y||0)*w);});S.part('foot',(x,y)=>W(x+(q.x||0),y+(q.y||0)));},
 heads:{front:{part:'head',back:'pony',backTo:[400,500],neck:[470,430],neckTo:110,neckPart:'neck',under:[[[438,395],[480,420],[506,450],[492,500],[474,556],[440,500],[424,440]],'#aa6542'],
  eyes:{N:{k:'N',pc:[515,311],pr:[8.2,10.4],pk:[14,8],iris:'#48271b',lw:6.6,rim:4,flick:[-5,2,1,3]},F:{k:'F',pc:[605,311],pr:[7,10],pk:[8,7],iris:'#48271b',lw:6.2,rim:3.8,flick:[0,3,1,3]}},
  brows:[['browN',[510,235],-1],['browF',[612,232],1]],mouth:{L:[519,411],R:[592,407],h:34,bow:17,lw:5,pk:.75,lips:{up:'#9c573b',low:'#bb6e50',hu:11,hl:14}},
  lines:[[[[488,292],[498,278],[517,271],[533,278],[541,296]],2.8,'#8a4d30'],[[[594,280],[602,274],[611,274],[621,284]],2.6,'#8a4d30'],[[[489,340],[500,347],[513,349],[528,344],[539,334]],2.4,'#aa6542'],[[[594,338],[606,342],[619,336]],2.4,'#aa6542'],[[[471,305],[479,309],[486,309]],3,'#3b2016'],[[[539,367],[520,386],[508,400],[504,413],[506,420]],2.6,'#aa6542']]}},
 poses:{hop:{back:[{k:'F',part:'holdF',...F,plant:true}],front:[{k:'N',part:'holdN',...N,plant:true}]}}});}
 draw(c,p,T,s){const S=this,L=cl(p.land||0),H=95*(p.hop||0),o=[455,1890],t=p.tilt||0,q=p.foot||{},W=([x,y])=>{const sy=o[1]-(o[1]-y)*(1-.03*L),sx=o[0]+(x-o[0])*(1+.012*L),r=t?rot([sx,sy],o,t):[sx,sy];return T([r[0],r[1]-H]);},a=p.arm||{},m=k=>({...(a[k]||{}),x:((a[k]||{}).x||0)+(q.x||0),y:((a[k]||{}).y||0)+(q.y||0)});
  super.draw(c,{...p,arm:{N:m('N'),F:m('F')}},W,s);S.floor=()=>{const w=1-.45*(p.hop||0),z=T([o[0]+20,1893]);c.save();c.globalAlpha=.22*w;c.fillStyle='#1a1512';c.beginPath();c.ellipse(z[0],z[1],150*w*s,15*w*s,0,0,7);c.fill();c.restore();};return S;}
 armDraw(a,cur,...r){if(this.g.poses[cur].back[0]===a){const b=this.hb;for(const q of[[[324,302],[305,293],[280,295],[262,310]],[[272,345],[250,338],[226,345],[210,372]]])this.line(sp(q),b,4,'#1a1512');}super.armDraw(a,cur,...r);}
}
// one hop after the other: crouch into it, up, down, press. t in seconds
const hopAt=(t,o={})=>{const d=o.dur||.42,n=o.n||4,k=Math.floor(t/d);if(t<0||k>=n)return{hop:0,land:t<0?0:Math.max(0,1-(t-n*d)/.16),tilt:0};const u=t/d-k,up=u<.18?0:(u-.18)/.82,h=4*up*(1-up)*(o.high||[1,.8,.9,.6][k%4]),l=u<.18?1-Math.abs(u/.18-.5)*1.2:0,s=k%2?-1:1;return{hop:Math.max(0,h),land:cl(l),tilt:s*2.4*sin(Math.PI*u),chest:-s*2*sin(Math.PI*u)+l*2,head:s*2.5*sin(Math.PI*u)-l*3,foot:{x:0,y:-10*h+5*l}};};
const moalaHop=()=>new MoalaHop();
module.exports={moalaHop,MoalaHop,hopAt};
