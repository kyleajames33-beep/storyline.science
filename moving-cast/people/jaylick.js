// Jayden on a wooden chair with a glass bowl in both hands, licking it out, facing right (Episode 3, the bowls club). parts: build_jaylick.py
// pose: bowl. p.tongue 0 (mouth as usual, he can talk over the rim) .. 1 (tongue out in the bowl, as drawn). p.bowl:{x,y,a}: bowl and both hands together, a tilts it (down to y 45). lickAt(t) gives tongue, head and bowl for steady licking, one lick 0.8 s
// looks: happy (lids half down, brows up, as drawn), awake, tired. seat y 960, soles y 1400 (near) 1350 (far). p.chair:false leaves the chair out
const {Plus,sp,rot,mix,cl,sm,sin}=require('../twinplus'),{faceAt}=require('./jayface');
const M=[[1.053,-.0129,43.498],[.0129,1.053,-42.897]],N={S:[375,480],E:[338,645],W:[490,545]},F={S:[585,530],E:[640,640],W:[700,500]},BC=[622,417];
const f=faceAt(M,{neckPart:'neck',neckTo:80,under:[[[455,372],[500,395],[545,430],[545,470],[515,500],[470,460],[440,415]],'#ac603e']});
class JayLick extends Plus{constructor(){super({art:'jaylick',mid:450,sole:1400,hip:[420,830],top:460,breath:6,waist:[640,800],body:['torso','collar'],lowTo:60,
 behind(S,p){if(p.chair!==false){S.part('chairB',S.still);S.part('chairS',S.still);}},
 legs(S){S.part('legF',S.still);S.part('legN',S.still);},
 heads:{happy:{...f.awake,lid0:.57,lines:f.tired.lines.slice(0,3)},awake:f.awake,tired:f.tired},
 poses:{bowl:{back:[{k:'F',part:'farH',...F,sew:[-400,-390]},{k:'F',part:'farS',with:true,...F,w:0}],front:[{k:'F',part:'bowl',with:true},{k:'F',part:'farK',...F,with:true,w:1,sew:[-400,-390]},{k:'N',part:'nearH',...N,sew:[-400,-390]},{k:'N',part:'nearS',with:true,...N,w:0}]}}});}
 draw(c,p,T,s){const b=p.bowl||{},a=b.a||0,m=(k,A)=>{const q=rot(A.W,BC,a),o=(p.arm||{})[k]||{};return{...o,x:(o.x||0)+q[0]-A.W[0]+(b.x||0),y:(o.y||0)+q[1]-A.W[1]+(b.y||0),h:(o.h||0)+a,ik:true};};return super.draw(c,{...p,arm:{N:m('N',N),F:m('F',F)}},T,s);}
 joints(q,k){const j=super.joints(q,k);return j&&{...j,level:true};}
 armDraw(a,cur,p,...r){if(a.part!=='bowl')return super.armDraw(a,cur,p,...r);const S=this,b=p.bowl||{},g=S.body(...BC),W=(x,y)=>{const q=rot([BC[0]+x,BC[1]+y],BC,-20.5+(b.a||0));return[q[0]+g[0]-BC[0]+(b.x||0),q[1]+g[1]-BC[1]+(b.y||0)];};S.glass(W,()=>S.tongue(p));}
 // the bowl in its own coordinates: rim round (0,0)
 glass(W,inside){const S=this,c=S.c,el=(a,b,f=0,t=360)=>{const o=[];for(let i=0;i<=36;i++){const z=(f+(t-f)*i/36)*Math.PI/180;o.push([a*Math.cos(z),b*Math.sin(z)]);}return o;},A=(v,fn)=>{const g=c.globalAlpha;c.globalAlpha=g*v;fn();c.globalAlpha=g;},wall=sp([[-107,3],[-102,34],[-84,66],[-58,88],[-38,97]]),wr=wall.map(([x,y])=>[-x,y]).reverse(),body=[...wall,...wr,...el(107,22,0,180)];
  A(.72,()=>S.poly(el(107,22),W,'#d2dfe5'));S.line(el(107,22,180,360),W,6);S.line(el(98,16,186,354),W,3,'#5d6b74');inside();
  A(.80,()=>S.poly([...wall,...wr,...el(107,22,0,180).slice(1,-1)],W,'#d3e0e6'));A(.55,()=>S.poly([[-46,91],[46,91],[38,97],[-38,97]],W,'#93a5b0'));A(.8,()=>S.poly(sp([[70,38],[78,42],[62,72],[44,88],[50,72],[62,54],[70,38]]),W,'#f6f9fa'));
  A(.9,()=>S.poly([...el(107,22,2,178),...el(100,16,2,178).reverse()],W,'#dfe8ec'));S.line(el(100,16,4,176),W,3,'#3d474e');S.line(wall,W,6.6);S.line(wr,W,6.6);S.line([[-38,97],[38,97]],W,6.6);S.line(el(107,22,-6,186),W,4.4);}
 // mouth and tongue while he licks, points as drawn
 tongue(p){const S=this,u=cl(p.tongue||0);if(u<.04)return;const W=S.head,k=mix(.22,1,u),q=([x,y])=>[y>378?mix(606,x,mix(.86,1,u)):x,y>378?378+(y-378)*k:y],T=sp([[562,380],[578,388],[588,402],[592,420],[596,434],[604,446],[614,451],[627,446],[636,432],[638,415],[636,400],[630,386],[621,374]]).map(q);
  S.poly([...T,[600,376],[580,376],[562,373]],W,'#df8478');S.within([...T,[600,376],[580,376],[562,373]],W,()=>S.poly([[556,376],[590,392],[600,424],[612,440],[604,462],[584,440],[578,400],[556,390]].map(q),W,'#c7655c'));S.line(T,W,6);S.line(sp([[598,379],[608,388],[614,400],[617,410]]).map(q),W,3.4,'#7c332e');}
 faceDraw(H,W,f){const u=cl(this.p.tongue||0);if(u<.04)return super.faceDraw(H,W,f);const S=this,m=H.mouth;super.faceDraw({...H,mouth:null},W,f);const up=sp([[533,354],[545,365],[560,372],[580,376.5],[600,376.5],[620,371],[632,360]]);
  S.poly([...up.slice(0,-6),[612,386],[590,398],[574,391],[558,382],[544,370]],W,'#7a2a26');S.line(sp([[534,355],[544,370],[558,382],[574,391],[588,400]]),W,5.4);S.line(up,W,5.6);S.line(sp([[524,361],[529,353],[541,350.5]]),W,4.6);S.line(sp([[564,405],[573,410],[584,409]]),W,2.8,'#ac603e');}
}
// steady licking: down into the bowl, a long slow lick up, a short rest
const lickAt=(t,d=.8)=>{const u=((t/d)%1+1)%1,a=u<.28?sm(u,0,.28):u<.8?1-sm(u,.28,.8):0;return{tongue:.35+.65*a,head:mix(-4,3,a),hy:mix(-3,4,a),bowl:{x:0,y:mix(0,-5,a),a:mix(-2,2,a)}};};
const jayLick=()=>new JayLick();
module.exports={jayLick,JayLick,lickAt};
