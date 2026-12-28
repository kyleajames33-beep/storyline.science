// front doors of the parish in other colours: ST.paint=[DYE.green,DYE.blue]; ST.num=[17,29]; (then ST.st={} so the kept pictures are drawn again)
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),to=v=>'#'+v.map(q=>Math.round(Math.max(0,Math.min(255,q))).toString(16).padStart(2,'0')).join('');
// brown wood becomes another paint; iron, ink and brass stay as they are
const dye=(m,k=1)=>{const M={};return h=>{if(h[0]!=='#')return h;if(M[h])return M[h];const [r,g,b]=hex(h),l=.3*r+.59*g+.11*b,wood=r-b>18&&r-b<95&&l<150&&l>28;return M[h]=wood?to(m.map(q=>q*l/88*k)):h;};};
module.exports={dye,DYE:{brown:h=>h,green:dye([64,86,68]),blue:dye([66,80,98]),red:dye([118,62,52]),black:dye([58,58,64]),cream:dye([150,136,104])}};
