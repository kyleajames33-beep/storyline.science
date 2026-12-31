// Des on the kerb with a tap handle in each hand (Episode 3, scene 4): the body and head of deskerb.js, the two arms of his tap drawing (art/desfit.json), the spanner left lying across his knees
// poses: kerb (as in deskerb.js) | two (a handle in each hand). p.ik={N:{x,y,a},F:{x,y,a}} moves a hand and the handle in it. p.hN / p.hF: how far each handle is turned round its stem (degrees)
const {desKerb}=require('./people/deskerb'),C=require('./core'),{rot}=C,{sp}=require('./people/ep3twin'),H=require('./m4things');
const K=1.0129,dN=[-186,18],dF=[-78,-16],mv=(d)=>([x,y])=>[x*K+d[0],y*K+d[1]],J=(d,q)=>{const m=mv(d);return{S:m(q.S),E:m(q.E),W:m(q.W)};};
const N=J(dN,{S:[430,530],E:[600,592],W:[742,474]}),F=J(dF,{S:[610,570],E:[648,775],W:[748,662]}),GN=mv(dN)([862,497]),GF=mv(dF)([862,556]);
module.exports=()=>{const S=desKerb(),A=C.art('desfit').parts,put=(n,o,d)=>{const m=mv(d);S.D.parts[n]={sil:A[o].sil.map(q=>q.map(m)),cols:A[o].cols.map(([c,Q])=>[c,Q.map(q=>q.map(m))])};};S.D={...S.D,parts:{...S.D.parts}};
 put('tN','armN',dN);put('tNs','armNs',dN);put('tF','armF',dF);put('tFs','armFs',dF);
 // the spanner where the hands were: only a bar, the same colours as the rest
 const bar=(x0,x1,a,b)=>{const y=(x,o)=>838+o-.204*(x-505);return[[x0,y(x0,a)],[x1,y(x1,a)],[x1,y(x1,b)],[x0,y(x0,b)]];};
 const span=(S,W)=>{for(const n of['spN','spF'])S.part(n,W);const x0=366,x1=768;S.poly(bar(x0,x1,-1,60),W,'#1a1512');S.poly(bar(x0-1,x1+1,6,53),W,'#b5b6ba');{const a=bar(x0-1,x1+1,36,53),b=bar(x0-1,x1+1,44,53);S.poly([a[0],b[1],a[2],a[3]],W,'#8b8c92');}S.poly(bar(x0-1,x1+1,9,14),W,'#d6d7da');S.line([[x0+30,838+36.7-.204*(x0+30-505)],[x1-60,838+43-.204*(x1-60-505)]],W,3.2,'#1a1512');};
 // his back and the back of the sleeve: in the old drawings an arm was in front of them
 const back=(S,W)=>{const L=sp([[262,470],[226,560],[190,660],[164,750],[154,850],[156,880]]);S.poly(L.concat([[330,880],[330,480]]),W,'#75818e');S.line(L,W,8.4,'#1a1512');};
 const slv=(S,W)=>{const L=sp([[258,472],[232,490],[212,532],[200,580],[222,622],[262,656],[296,678]]);S.poly(L.concat([[300,640],[300,480]]),W,'#75818e');S.line(L,W,8.4,'#1a1512');};
 const hd=(S,k,g,n,a,lift)=>{const W=S.held[k],o=W(...g),e=W(g[0]+100,g[1]),v=W(g[0],g[1]-100),T0=S.T,q=T0(o),m=T0([1,0]),z=T0([0,0]),mir=Math.sign(m[0]-z[0])||1,up=[(v[0]-o[0])*mir,v[1]-o[1]];void e;const l=Math.hypot(...up)||1;H.handle(S.c,q[0],q[1],62*S.s,{a,n:[up[0]/l*.92,up[1]/l*.92,n],lw:7.4*S.s,tint:S.tint});void lift;};
 S.g={...S.g,poses:{...S.g.poses,two:{back:[{obj:1,draw:(S,W)=>{back(S,W);S.poly([[488,500],[535,500],[548,704],[480,716]],W,'#565f69');S.line([[556,702],[478,717]],W,8,'#1a1512');}},{k:'F',part:'tFs',...F}],
  mid:[],front:[{obj:1,draw:(S,W)=>span(S,(x,y)=>[x,y])},{k:'F',part:[],...F,after:(S,W,p)=>hd(S,'F',GF,.40,p.hF||0)},{k:'F',part:'tF',with:true,...F},{k:'N',part:[],with:true,...N,after:(S,W,p)=>hd(S,'N',GN,.30,p.hN||0)},{k:'N',part:['tN'],...N,after:(S)=>{slv(S,S.held.N);S.part('tNs',S.held.N);}}]}}};
 return S;};
module.exports.GN=GN;module.exports.GF=GF;
