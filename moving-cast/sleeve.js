// a sleeve that runs out of the picture (close shots of a hand at work): edges that wave a little, folds behind the cuff, a dark underside. never a straight tube
// F: the figure, W: its map, q0: the middle of the cuff's back edge, d: the way the sleeve runs (unit), w0/w1: half its width there and at the end, L: how long. sh: +1 = the dark side is on the n side (n = d turned a quarter)
const cr=q=>{const p=[q[0],...q,q[q.length-1]],o=[];for(let i=1;i<p.length-2;i++)for(let k=0;k<8;k++){const t=k/8,[a,b,c,e]=[p[i-1],p[i],p[i+1],p[i+2]],f=j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-e[j])*t*t+(3*b[j]-a[j]-3*c[j]+e[j])*t*t*t);o.push([f(0),f(1)]);}o.push(q[q.length-1]);return o;};
module.exports=function sleeve(F,W,q0,d,w0,w1,L,col,dark,lw=10,sh=1){const n=[-d[1],d[0]],P=(a,o)=>[q0[0]+d[0]*a+n[0]*o,q0[1]+d[1]*a+n[1]*o],u=w0/66,K_=q=>q.filter(([a],i)=>i===q.length-1||a*u<L-30*u),w=a=>w0+(w1-w0)*Math.min(1,a/L),
  T=cr(K_([[0,-.98],[70,-1.16],[150,-1.06],[250,-1.02],[340,-1.13],[430,-1.05],[620,-1.0],[820,-1.07],[1100,-1],[L/u,-1]]).map(([a,k])=>P(a*u,k*w(a*u)))),B=cr(K_([[0,1],[60,1.22],[140,1.16],[230,1.02],[330,1.16],[450,1.12],[640,1.0],[860,1.1],[1150,1],[L/u,1]]).map(([a,k])=>P(a*u,k*w(a*u))));
  F.poly([...T,...B.slice().reverse()],W,col);
  const M=cr(K_([[0,.45],[50,.62],[110,.30],[180,.60],[260,.38],[350,.62],[450,.34],[640,.5],[860,.36],[1150,.46],[L/u,.42]]).map(([a,k])=>P(a*u,sh*k*w(a*u))));
  F.poly([...M,...(sh>0?B:T).slice().reverse()],W,dark);
  for(const [pts,k]of[[[[34,-.86],[52,-.4],[46,.05]],.62],[[[96,-1.0],[128,-.55],[122,-.12]],.6],[[[78,1.05],[110,.66],[104,.34]],.6],[[[196,1.0],[236,.62],[232,.28]],.55],[[[262,-.98],[300,-.62],[296,-.3]],.55],[[[372,1.06],[424,.7],[430,.42]],.5],[[[470,-.98],[520,-.7],[526,-.46]],.5],[[[700,.98],[760,.66],[772,.44]],.45]])if(pts[2][0]*u<L)F.line(cr(pts.map(([a,o])=>P(a*u,o*w(a*u)))),W,lw*k);
  F.line(T,W,lw);F.line(B,W,lw);};
