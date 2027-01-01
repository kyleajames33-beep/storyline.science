// James sitting on a branch of the apple tree, seen from the front, both hands on the branch beside him, feet hanging, looking down to the LEFT at somebody below (Episode 4, scene 9). parts: build_jamestree.py (james-tree.png, james-treelean.png)
// poses: sit (upright, glad) | lean (bent forward, serious). `to`, `u`: the trunk bends over, the hands stay on the branch; the face changes in the middle (let a blink fall there)
// the top of the branch is y 992 (that is `sole`), middle x 510, feet down to y 1520, mu 1480. p.branch:false leaves the branch out. p.leg:{N,F} swings a leg from the knee (N = the one on the left of the picture), degrees
const {Group,dots,sp,rot,sm,cl,mix}=require('./r1group');const LID='#f1a471';
const sit={tilt:22,gaze:[-.65,.9],part:'headA',neckPart:'neckA',neck:[552,440],nk:[[540,540],[548,450]],lidCol:LID,under:[[[488,470],[560,410],[574,440],[566,490],[536,560],[506,510]],'#c5794d'],
 before:dots([[507,337,5],[527,334,4.6],[505,354,4.2],[523,351,4.4],[487,360,3.8],[366,404,4.2],[382,406,4],[374,419,3.8]]),
 eyes:{N:{k:'NA',pc:[463,315],pr:[14,19],pk:[18,17],lw:5.6,ring:3.8,rim:4,hi:1},F:{k:'FA',pc:[367,355],pr:[12,18],pk:[9,15],lw:5.4,ring:3.8,rim:4,hi:1}},
 mouth:{L:[408,428],R:[500,378],h:54,lw:6,bow:20,sag:16,lip:'#d98f5f'},brows:[['bNA',[437,246],1],['bFA',[330,296],-1]]};
const lean={tilt:22,gaze:[-.65,.9],part:'headB',neckPart:'neckB',neck:[470,542],nk:[[466,620],[468,552]],lidCol:LID,under:[[[424,580],[480,520],[498,510],[496,560],[476,622],[450,604]],'#c5794d'],
 before:dots([[426,457,5],[445,455,4.6],[421,475,4.4],[440,472,4.4],[404,480,3.6],[281,514,4.2],[297,517,4],[289,529,3.8]]),
 eyes:{N:{k:'NB',pc:[379,438],pr:[14,19],pk:[18,17],lw:5.6,ring:3.8,rim:4,hi:1},F:{k:'FB',pc:[282,468],pr:[12,18],pk:[9,15],lw:5.4,ring:3.8,rim:4,hi:1}},
 mouth:{L:[347,543],R:[421,520],h:46,lw:6,bow:18,sag:14,lip:'#d98f5f'},brows:[['bNB',[362,402],1],['bFB',[262,428],-1]]};
// from the upright trunk to the leaning one: how far a point at the height of the shoulders goes; nothing moves below y 820
const D=x=>[-63+(x-537)*.15,54-(x-530)*.15],bend=(b,e)=>b==='A'?(x,y)=>{const w=sm(y,820,560)*e,d=D(x);return[x+d[0]*w,y+d[1]*w];}:(x,y)=>{const w=sm(y,820,612)*(1-e),d=D((x+143.55)/1.15);return[x-d[0]*w,y-d[1]*w];};
const AR={A:{N:{part:'armLA',S:[372,515],E:[312,700],W:[232,935],plant:true,ew:40,sew:[-40,60]},F:{part:'armRA',S:[672,515],E:[712,700],W:[780,935],plant:true,ew:40,sew:[-40,60]}},
 B:{N:{part:'armLB',S:[292,585],E:[276,705],W:[232,935],plant:true,ew:40,sew:[-40,50]},F:{part:'armRB',S:[624,545],E:[686,700],W:[780,935],plant:true,ew:40,sew:[-40,60]}}};
class JamesTree extends Group{constructor(){super({art:'jamestree',mid:510,sole:992,mu:1480,grip:{o:[0,0]},
 who:{james:{u:1.16,hip:[510,860],top:560,breath:6,heads:{sit,lean},turn:{'sit>lean':[-22,51,-3]},headWith:.5,arms:AR.A,
  body(S,p){const f=bend(p._b,p._e),ch=p.chest||0,br=(p.breath||0)*6,X=p.x||0,Y=p.y||0;return(x,y)=>{const q=f(x,y),w=sm(q[1],850,560),r=rot(q,[510,860],ch*w);return[r[0]+X*w,r[1]-br*w+Y*w];};}}},
 order(S,{james:a},p){const q=p.james.leg||{},L=(k,o)=>(x,y)=>rot([x,y],o,(q[k]||0)*sm(y,o[1]-40,o[1]+70)),b=p.james._b;
  if(p.james.branch!==false)S.part('branch',a.still);S.part('legL',L('N',[405,1090]));S.part('legR',L('F',[595,1090]));S.part('br',a.still);a.neckOn();S.part('torso'+b,a.body);a.arm('N',null,AR[b].N);a.arm('F',null,AR[b].F);a.headOn();}});}
 draw(c,p,T,s){p=p.james||p;const A=p.pose||'sit',to=p.to||A,u=cl(p.to?p.u||0:0),v=u*u*(3-2*u),n=q=>q==='lean'?1:0,e=mix(n(A),n(to),v);return super.draw(c,{james:{...p,_e:e,_b:(v>=.5?n(to):n(A))?'B':'A',look:A,lookTo:to,lu:u}},T,s);}}
const jamesTree=()=>new JamesTree();
module.exports={jamesTree,JamesTree};
