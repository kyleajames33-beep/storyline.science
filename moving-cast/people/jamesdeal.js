// James standing, turned to the RIGHT (dir 1), right sleeve rolled to the shoulder: he spits in his right hand and holds it out (Episode 4, the deal). parts: build_jamesdeal.py
// poses: spit (hand under his mouth) | hand (arm held out to the right, back of the hand to us, thumb up). looks: front (talks, looks up) | spit (cheeks full, no mouth to move). p.to:'hand', p.u 0..1: the arm swings out, elbow leading
// p.drops: 0..1 the spit on its way from the lips to the palm. soles y 1630 (near), 1610 (far), middle x 440. units per metre: as jamesstool times 1.0 (the same head)
const {Plus,sp,rot,sm,cl,mix}=require('../twinplus'),{faceAt}=require('./james');
const NS={k:'N',part:'armS',S:[336,520],E:[378,712],W:[520,488]},NH={k:'N',part:'armH',S:[336,562],E:[516,574],W:[708,574]};
const F={k:'F',part:'armF',S:[572,540],E:[596,720],W:[628,905]};
const eyes=(a,b)=>({N:{k:'N',pc:a,pr:[11.5,18],pk:[15,13],lw:6.6,rim:4.2,hi:1,flick:[0,2,0,2]},F:{k:'F',pc:b,pr:[8.6,17],pk:[8,11],lw:6,rim:4,hi:1,flick:[0,2,0,2]}});
const more={neck:[452,385],neckTo:100,neckPart:'neck',under:[[[408,352],[480,384],[476,430],[466,460],[420,420]],'#c5794d']},brows=[['browN',[460,208],-1],['browF',[545,208],1]];
class JamesDeal extends Plus{constructor(){super({art:'jamesdeal',mid:440,sole:1630,hip:[440,880],top:500,breath:6,waist:[620,840],lowTo:140,body:'torso',
 // p.knee: how far his knees come forward (units, 0..190), with p.y the hips go down (knee 150 goes with y 75, 190 with 120). soles stay
 legs(S,p,lo){const F=p.knee||0;if(!F){S.part('legs',S.still);S.part('breech',lo);return;}const X=p.x||0,Y=p.y||0,H0=880,K=1190,A0=1545,bd=S.body,
   W=(x,y)=>{const u=cl((A0-y)/(A0-H0)),v=y<K?cl((y-H0)/(K-H0)):cl((A0-y)/(A0-K)),t=Math.sin(v*Math.PI/2),q=[x+X*u+F*t,y+Y*u],w=1-sm(y,H0-10,H0+120);if(w<=0)return q;const b=bd(x,y);return[mix(q[0],b[0],w),mix(q[1],b[1],w)];};S.part('legs',W);S.part('breech',W);},
 heads:{front:faceAt([[1,0,0],[0,1,0]],{...more,eyes:eyes([468,250],[546,245]),brows,mouth:{L:[503,334],R:[549,330],h:34,lw:5.4,bow:12,sag:9,lip:'#d98f5f'}}),
  spit:faceAt([[1,0,0],[0,1,0]],{...more,part:'headS',eyes:eyes([470,250],[548,245]),brows,mouth:null})},
 turn:{'spit>front':[0,0,0],'front>spit':[0,0,0]},
 poses:{spit:{look:'spit',back:[{fixed:'armF'}],front:[NS]},hand:{look:'front',sw:.5,back:[{fixed:'armF'}],front:[NH]}}   /* the far forearm goes with the shirt: on its own it came out of the sleeve when he bent */});
 this.onTop=(S,p)=>{const d=p.drops||0;if(d<=0||d>=1)return;const hd=S.head,h=S.held.N;if(!h)return;const a=hd(536,366),b=h(578,452);for(const [o,k]of[[0,1],[.22,.8]]){const u=(d*1.25-o);if(u<=0||u>=1)continue;const x=mix(a[0],b[0],u),y=mix(a[1],b[1],u*u*.6+u*.4),g=7*k,Q=[[x,y-g*1.9],[x+g*.75,y-g*.2],[x+g*.8,y+g*.5],[x,y+g*1.1],[x-g*.8,y+g*.5],[x-g*.75,y-g*.2]],I=(x,y)=>[x,y];S.poly(sp(Q.concat([Q[0]])),I,'#f4f3ee');S.line(sp(Q.concat([Q[0]])),I,4.5,'#1a1512');}};}}
const jamesDeal=()=>new JamesDeal();
module.exports={jamesDeal,JamesDeal};
