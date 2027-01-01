// Des on one knee, facing RIGHT, a rag in his near hand, the far hand on his knee (Episode 4, scene 3: he oils the hinge). parts: build_desoil.py. head: the standing Des's
// pose: oil. {...rub(t)} = he rubs: the rag goes round on the hinge. p.arm={N:{x,y}} moves the rag: x -120 (pulled back) .. 15, y -70..70. p.rag:false leaves the rag out
// looks: hat (talks), down (at his work), bare, blow. knees and boots stay: soles y 1400, knee y 1400 x 445, middle x 470
const {Crew,sin,cos}=require('./crewplus'),{HEADP,heads,G}=require('./desstand');
const M=[[1.0987,.0895,-23.87],[-.0895,1.0987,27.22]],m=([x,y])=>[M[0][0]*x+M[0][1]*y+M[0][2],M[1][0]*x+M[1][1]*y+M[1][2]];
const UN=[[[404,440],[412,404],[424,360],[500,440],[498,466],[482,468],[478,530],[472,552],[448,512]].map(m),'#cd7955'];
const N={k:'N',part:['rag','armN'],stiff:['rag'],hide:(n,p)=>n==='rag'&&p.rag===false,S:[388,568],E:[632,628],W:[856,562],plant:true},F={k:'F',part:'armF',S:[612,620],E:[668,786],W:[752,800],plant:true};
const rub=(t,k=1)=>({arm:{N:{x:-16+14*k*sin(t*7.4),y:16*k*cos(t*7.4)}},chest:.5*k*sin(t*7.4-.5),head:.6*k*sin(t*7.4-.9)});
class DesOil extends Crew{constructor(){super({art:'desoil',mid:470,sole:1400,hip:[440,880],top:500,breath:7,lowTo:60,mu:916,body:'torso',jaw:G.jaw,puff:G.puff,turn:G.turn,borrow:[{from:'desstand',M,head:HEADP}],
 legs(S,p,lo){S.part('low',lo);},heads:heads(m([440,440]),{neckPart:'neck',neckTo:120,under:UN}),
 poses:{oil:{back:[F],front:[N,{...N,part:'slN',with:true,stiff:null,w:0}]}}});}}
const desOil=()=>new DesOil();
module.exports={desOil,DesOil,rub};
