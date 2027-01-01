// What Mate's drawings of Episode 4 share: yesterday's head (people/matehead.js) laid on their page by M = [[a,b,c],[d,e,f]] (a negative a: she faces the other way), and a trunk that goes with the head
// p.lv leaves (t, droop -1..1, bloom 0..1, wind, kick, up), p.face eyes (gaze, lid, low, big, small, worry, lidN, lidF): see matehead.js. no mouth
// late(f,t): the leaves come a little after the head. f(t) = the head's turn in degrees at time t: p.lv={t,kick:late(f,t)}
const {Crew,legs2,sm,mix,rot,cl}=require('./crewplus'),C=require('../core'),head=require('./matehead');
const at=M=>([x,y])=>[M[0][0]*x+M[0][1]*y+M[0][2],M[1][0]*x+M[1][1]*y+M[1][2]];
const late=(f,t,k=1.1,d=.14)=>cl((f(t-d)-f(t))*k,-9,9);
class MateHang extends Crew{constructor(g){const M=g.M,k=Math.hypot(M[0][0],M[1][0]);super({breath:7,lowTo:150,low:[],body:'trunk',jaw:{},borrow:[{from:'mate',M,head:head.PARTS},{from:'matestand',M,head:head.UP}],
  heads:{front:{part:'none',neck:g.neck||at(M)([590,590]),face:head(g.rest)}},...g});this.fk=k;this.D={...this.D,parts:{...this.D.parts,none:{sil:[],cols:[]}}};}
 // the trunk bends up to the head
 part(n,W){if(n==='trunk'){const b=this.body,h=this.head,[a,z]=this.g.bend;W=(x,y)=>{const w=sm(y,a,z),p=b(x,y),q=h(x,y);return[mix(p[0],q[0],w),mix(p[1],q[1],w)];};return C.Fig.prototype.part.call(this,n,W);}return super.part(n,W);}
 faceDraw(H,W,f){const s=this.s;this.s=s*this.fk;super.faceDraw(H,W,f);this.s=s;}}
module.exports={MateHang,late,at,legs2,C};
