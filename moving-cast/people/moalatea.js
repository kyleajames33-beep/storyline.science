// Doctor Moala on the chair in the yard, facing LEFT (Episode 4, scene 15). parts: build_moalatea.py
// moalaTea(): pose tea (cup in both hands; p.hold={x,y,a} moves cup and hands together: to her mouth about {x:-60,y:-215,a:8} is too far, sip by {x:-24,y:-120} with head 8; down to a table {x:-70,y:70}). p.cup:false once it stands on the table (then cut, or keep the hands out of the shot). M.cupAt(c,T,s,x,y) draws the cup alone
// moalaHold(): pose hold (leans forward, both palms up, side by side: Mate's branch hand lies in them. draw her, then Mate's arm, then M.over(c,p,T,s,['N']) = her near arm once more, in front). p.hold={x,y,a} moves both hands
// looks: front (looks down at what is in her hands; eyes: face.gaze). tea: seat y 1000, soles y 1505, middle x 470. hold: middle x 608. p.chair:false leaves the chair out
const {sp,rot}=require('./crewplus'),{MoalaSeat,LN}=require('./moaladesk');const LIP={up:'#b06a45',low:'#bb6e50',hu:8,hl:11};
const mv=(Q,x,y)=>Q.map(q=>Array.isArray(q[0])?mv(q,x,y):[q[0]+x,q[1]+y]),G={plant:true,grip:true};
const face=(x,y,o)=>({part:'head',back:'pony',neckTo:100,neckPart:'neck',lidCol:'#bd7a50',brows:[['browN',[415+x,192+y],1],['browF',[318+x,224+y],-1]],
 mouth:{L:[398+x,357+y],R:[467+x,318+y],h:32,bow:25,lw:4.8,pk:.34,lips:LIP},
 lines:[[mv([[404,258],[408,236],[420,222],[436,217],[452,224],[463,240]],x,y),2.8,LN],[mv([[322,280],[326,262],[338,253],[352,256],[367,272]],x,y),2.8,LN],[mv([[461,316],[467,315],[474,318]],x,y),3.4,'#1a1512']],...o});
const TF={k:'F',part:'teaF',S:[362,492],E:[292,742],W:[336,696],...G},TN={k:'N',part:'teaN',S:[704,512],E:[706,776],W:[574,706],...G};
const HF={k:'F',part:'holdF',S:[446,484],E:[340,786],W:[196,672],...G},HN={k:'N',part:'holdN',S:[728,505],E:[602,788],W:[444,672],...G};
class MoalaTea extends MoalaSeat{constructor(){super({art:'moalatea',mid:470,sole:1505,hip:[560,900],top:470,waist:[640,860],mu:1030,
 heads:{front:face(0,0,{neck:[544,345],under:[[[460,362],[546,296],[564,314],[590,380],[530,460],[482,430]],'#aa6542'],eyes:{N:{k:'N',pc:[422,268],pr:[9,11.4],pk:[13,5],iris:'#48271b',lw:8,rim:3.6,flick:[-7,4,6,-1]},F:{k:'F',pc:[344,296],pr:[7.6,10.4],pk:[8,5],iris:'#48271b',lw:7,rim:3.4,flick:[-11,6,0,1]}}})},
 poses:{tea:{hold:{c:[420,650],k:.5},mid:[TF,{...TF,part:'teaFt',with:true,w:1},{...TN,part:'teaNt',with:true,w:1},{obj:(S,W,p)=>{if(p.cup!==false)S.part('cup',W);}}],front:[{...TF,part:'teaFh',with:true,w:1},TN]}}});}
 cupAt(c,T,s,x=0,y=0){this.set(c,T,s);this.part('cup',(a,b)=>[a+x,b+y]);}}
class MoalaHold extends MoalaSeat{constructor(){super({art:'moalahold',mid:608,sole:1506,hip:[700,900],top:480,waist:[640,860],mu:1030,
 heads:{front:face(46,34,{neck:[598,372],under:[[[505,400],[570,330],[592,320],[640,400],[590,470],[530,450]],'#aa6542'],eyes:{N:{k:'N',pc:[466,304],pr:[9,11],pk:[13,5],iris:'#48271b',lw:8,rim:3.6,flick:[-8,4,6,-1]},F:{k:'F',pc:[389,333],pr:[7.8,10.4],pk:[8,5],iris:'#48271b',lw:7,rim:3.4,flick:[-11,6,0,1]}}})},
 poses:{hold:{hold:{c:[240,650],k:.5},mid:[HF],front:[HN]}}});}}
const moalaTea=()=>new MoalaTea(),moalaHold=()=>new MoalaHold();
module.exports={moalaTea,MoalaTea,moalaHold,MoalaHold};
