// James half sitting on the camp bed, in Des's big jumper, arms wrapped round himself (hands inside the sleeves), a blanket over his legs; looks LEFT and a little up (Episode 4, scene 8). parts: build_jamesbed.py
// p as for a single person. p.shiver 0..1 with p.t (seconds): he shivers, in fits, not evenly. breath lifts chest, arms and blanket. bed feet on y 1010 (front), 985 (back); middle x 760; mu 1100. p.bed:false leaves the bed out (only what he doesn't cover was drawn: the empty bed is a thing of its own, list R6)
const {Group,dots,sp,rot,sm,cl,mix,sin}=require('./r1group');
const H={tilt:-14,gaze:[-.85,-.25],part:'head',neck:[1040,372],lidCol:'#f1a471',before:dots([[913.6,291,2.6],[927,292,2.6],[921,286,1.7],[919.5,300,2.6],[993.6,302.5,2.8],[1015,315,3],[1032,313,3],[1047,317,2.9],[1035,326,2.9]]),
 eyes:{N:{k:'N',pc:[1017,269],pr:[10.5,15],pk:[17,10],lw:5,ring:4,rim:3.4,hi:1},F:{k:'F',pc:[944,251],pr:[8.8,14],pk:[13,9],lw:4.8,ring:3.8,rim:3.2,hi:1}},
 mouth:{L:[934,328],R:[985,341],h:34,lw:4.4,bow:12,sag:9,wave:3.4},brows:[['bN',[1034,206],1],['bF',[950,191],-1]]};
class JamesBed extends Group{constructor(){super({art:'jamesbed',mid:760,sole:1010,mu:1100,grip:{o:[0,0]},
 who:{james:{u:.9,hip:[1090,700],top:420,headWith:.5,heads:{front:H},arms:{},body(S,p){const b=(p.breath||0)*6,ch=p.chest||0;return(x,y)=>{const w=sm(y,720,440),r=rot([x,y],[1090,700],ch*w);return[r[0]-b*.25*w+(p.x||0)*w,r[1]-b*w+(p.y||0)*w];};}}},
 order(S,{james:a},p){const q=p.james,b=q.breath||0,sh=q._s||0;if(q.bed!==false)S.part('bed',a.still);S.part('trunk',a.body);
  // the arms ride on the chest; in a fit he pulls them tighter
  const ar=(x,y)=>{const o=a.body(x,y);return[o[0]+1.6*sh,o[1]-b*1.5-2*Math.abs(sh)];};S.part('blanket',(x,y)=>{const w=sm(x,420,800)*sm(y,760,600);return[x+1.2*sh*w,y-b*3.5*w];});S.part('arms',ar);
  // the collar goes half with the head
  S.part('collar',(x,y)=>{const o=a.body(x,y),h=a.head(x,y),w=.45*sm(y,430,350);return[mix(o[0],h[0],w),mix(o[1],h[1],w)];});a.headOn();}});}
 draw(c,p,T,s){p={...(p.james||p)};const t=p.t||0,k=(p.shiver||0)*(.35+.65*sm(sin(t*1.9)+.6*sin(t*.83+1),.1,.9)),w=sin(t*57)*.7+sin(t*41+1)*.3;p._s=k*w;p.x=(p.x||0)+2.2*k*w;p.head=(p.head||0)+.55*k*sin(t*49+.6);p.hy=(p.hy||0)+1.2*k*sin(t*53+2);return super.draw(c,{james:p},T,s);}}
const jamesBed=()=>new JamesBed();
module.exports={jamesBed,JamesBed};
