// James sitting in the grass, legs out in front, facing right, near hand on the ground behind him, far arm points to the right, hair straight up (Episode 4, scene 10). parts: build_jamessitpoint.py
// p as for a single person. arm.F.{u,f} moves the pointing arm (u -10..+14: up and down). the near hand stays on the ground. leg.N / leg.F wags a foot, heel on the ground (degrees, ±8). he sits on y 975, middle x 740, mu 1280
const {dots,Group,sp,rot,sm,cl}=require('./r1group');
const H={tilt:11,gaze:[.9,.05],part:'head',neckPart:'neck',neck:[505,556],nk:[[545,620],[505,556]],lidCol:'#ee9f68',before:dots([[485,473,3.6],[501,469,3.8],[519,467,2.9],[535,463,3],[493,485,4.2],[513,479,2.9],[612,443,2.4],[618,453,2.2],[605,449,1.5]]),
 eyes:{N:{k:'jN',pc:[513,422],pr:[12.5,18.5],pk:[17,10],lw:6.4,ring:4.2,rim:4,hi:1},F:{k:'jF',pc:[585,399],pr:[10,18.5],pk:[10,8],lw:6,ring:3.6,rim:4,hi:1}},
 mouth:{L:[530,496],R:[602,481],h:40,lw:5.4,bow:14,sag:11,lip:'#d98f5f'},brows:[['jbN',[480,360],-1],['jbF',[566,332],1]]};
class JamesSitPoint extends Group{constructor(){super({art:'jamessitpoint',mid:740,sole:975,mu:1280,grip:{o:[0,0]},
 who:{james:{u:1,hip:[600,900],top:600,breath:5,low:[920,980],heads:{front:H},arms:{F:{part:'armF',S:[606,600],E:[745,575],W:[940,540],ew:40,sew:[-20,70]},N:{part:'armN',S:[428,612],E:[380,735],W:[305,925],plant:true,ew:36,sew:[-10,70]}}}},
 order(S,{james:a},p){const q=(p.james||{}).leg||{},leg=(k,o)=>(x,y)=>rot([x,y],o,(q[k]||0)*sm(x,o[0]-110,o[0]-10));S.part('legF',leg('F',[1180,895]));S.part('brF',a.still);S.part('legN',leg('N',[1230,980]));a.arm('F');a.neckOn();S.part('torso',a.low);S.part('brN',a.still);a.arm('N');a.headOn();}});}}
const jamesSitPoint=()=>new JamesSitPoint();
module.exports={jamesSitPoint,JamesSitPoint};
