// Jayden ill on a wooden chair at the table: blanket over his shoulders, wet blue cloth on his forehead, both hands on his knees, facing right (Episode 3). parts: build_jaytable.py
// poses: sit | reach (near arm comes out of the blanket and takes something: p.hold=(S,W)=>draw it, W maps [0,0] to between thumb and fingers; arm.N.{x,y} moves the hand). looks: tired, awake. p.cloth:false takes the cloth off, p.cloth:{x,y,a} moves it (clothAt draws it alone, for Mary's hand). hands stay on the knees when he breathes or leans; arm.N/.F.{x,y} lifts one a little
// seat y 1090, soles y 1580 (near) 1540 (far). a table in front hides everything below y 900. p.chair:false leaves the chair out. p.sway: the blanket
const {Plus,sm,rot,cl,limb}=require('../twinplus'),{faceAt}=require('./jayface');
const GRIP=[806,598];      // between thumb and fingers
const M=[[1.0471,-.0183,-11.3177],[.0183,1.0471,5.8101]],N={S:[312,645],E:[292,835],W:[425,945]},F={S:[565,640],E:[580,830],W:[675,930]};
const R={S:[318,640],E:[538,648],W:[752,619]};
const f=faceAt(M,{neckPart:'neck',neckTo:90,under:[[[405,395],[450,410],[500,455],[496,500],[472,585],[430,540],[392,475]],'#ac603e']});
class JayTable extends Plus{constructor(){super({art:'jaytable',mid:450,sole:1580,hip:[400,960],top:560,breath:6,waist:[700,900],lowTo:60,body:'torso',
 cloth:(S,p,bd)=>{const k=cl(p.sway||0,-1.4,1.4);return(x,y)=>{const b=bd(x,y),w=sm(y,600,1120);return[b[0]+k*22*w,b[1]-Math.abs(k)*4*w];};},
 behind(S,p,bd){if(p.chair!==false){S.part('chairB',S.still);S.part('chairS',S.still);}S.part('wrapB',S.g.cloth(S,p,bd));},
 legs(S){S.part('legF',S.still);S.part('shorts',S.still);S.part('legN',S.still);},
 heads:f,overHead(S,p,hd){if(p.cloth===false)return;const q=p.cloth||{};if(!q.x&&!q.y&&!q.a)S.poly([[499,199],[515,203],[515,224],[503,224]],hd,'#a9cde8');S.part('cloth',(x,y)=>{const r=rot([x,y],[500,250],q.a||0);return hd(r[0]+(q.x||0),r[1]+(q.y||0));});},
 poses:{sit:{headLate:true,front:[{k:'F',part:'armF',...F,plant:true},{cloth:'wrapU'},{k:'N',part:'armN',...N,plant:true},{cloth:'wrapT'},{cloth:'wrapL'}]},
  reach:{headLate:true,sw:.5,way:{N:-1},front:[{k:'F',part:'armF',...F,plant:true},{cloth:'wrapU'},{k:'N',part:'armB',...R,level:true,sew:[-400,-390]},{k:'N',part:'hold',with:true,w:1,...R},{k:'N',part:'thumbB',with:true,w:1,...R},{cloth:'wrapT'},{cloth:'wrapL'}]}}});}
 armDraw(a,cur,p,...r){if(a.part==='hold'){if(p.hold){const fn=limb(R,this.now('N',p,this.body,this.poseAt(p).e),this.body,{w:1});p.hold(this,(x,y)=>fn(x+GRIP[0],y+GRIP[1]));}return;}super.armDraw(a,cur,p,...r);}
 clothAt(c,T,s,x,y,a=0){this.set(c,T,s);this.part('cloth',(u,v)=>{const r=rot([u,v],[500,250],a);return[r[0]+x-500,r[1]+y-250];});}      // the cloth alone, its middle at (x,y)
}
const jayTable=()=>new JayTable();
module.exports={jayTable,JayTable};
