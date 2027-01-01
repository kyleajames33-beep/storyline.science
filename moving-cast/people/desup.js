// What Des's four standing drawings of Episode 4 share: hips, knees, ankles; the shorts go with the thighs. used by desdoor, desownhand, desjumper, desforehead
// p.x, p.y move the hips (the feet stay, the knees give), p.foot:{N:[dx,dy,turn],F:[...]} lifts or moves a foot (up to 90 units)
const {Crew,legs2,sm,mix,rot}=require('./crewplus'),{HEADP,heads,G}=require('./desstand'),desface=require('./desface');
const UN0=[[404,440],[412,404],[424,360],[500,440],[498,466],[482,468],[478,530],[472,552],[448,512]];
const at=M=>([x,y])=>[M[0][0]*x+M[0][1]*y+M[0][2],M[1][0]*x+M[1][1]*y+M[1][2]];
// c: {LEG, bend (1|-1 which way the knees go), split:[x0,x1] where the shorts change from one leg to the other, seat:[y0,y1] from where on they go with the thigh}
class DesUp extends Crew{constructor(g,c){super({breath:7,lowTo:150,body:'torso',
 legs(S,p,lo){const q=legs2(S,p,c.LEG,{bendAll:c.bend});for(const n of c.order||['F','N']){S.part('leg'+n,q[n]);S.part('boot'+n,q[n]);}const X=p.x||0,Y=p.y||0,left=c.LEG.N.S[0]<c.LEG.F.S[0]?'N':'F',right=left==='N'?'F':'N';
  S.part('shorts',(x,y)=>{const b=lo(x,y),w=sm(y,...c.seat);if(!w||(!q.th.N&&!q.th.F))return b;const u=sm(x,...c.split),l=rot([x,y],c.LEG[left].S,q.th[left]),r=rot([x,y],c.LEG[right].S,q.th[right]);return[mix(b[0],mix(l[0],r[0],u)+X,w),mix(b[1],mix(l[1],r[1],u)+Y,w)];});},...g});}}
// yesterday's head on another page: M = [[a,b,c],[d,e,f]]
const headOn=(M,o={})=>{const m=at(M);return{jaw:G.jaw,puff:G.puff,turn:G.turn,borrow:[{from:'desstand',M,head:HEADP}],heads:heads(m([440,440]),{neckPart:'neck',neckTo:120,under:[UN0.map(m),'#cd7955'],...o})};};
module.exports={DesUp,headOn,desface};
