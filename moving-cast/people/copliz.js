// Lizzie holding her father up as they walk (masters/ep2/people/cop-lizzie.png): she is drawn facing him, he is the ordinary cop rig with the arms 'bellyN' and 'overF'.
// L=make(S): L.draw(c,p,T,s,part) ; part 'back' = the arm that goes behind his back (draw it before him), 'front' = all the rest (after him). his hand on her shoulder belongs to her: it goes where she goes
// p.li / p.lo = {x,y,a}: how far each foot (inner / outer) is from where it is drawn, in her units
module.exports=S=>{const posed=require('./posed'),PO=require('../art/poses.json'),{sm,mix,rot}=S;
  const leg=(n,k,H)=>({n,f:(S,p)=>{const q=p[k]||{},x=q.x||0,y=q.y||0,a=q.a||0;S.part(n,(X,Y)=>{const w=sm(Y,1420,1600),r=rot([X,Y],H,a);return[mix(X,r[0],w)+x*mix(.55,1,w),mix(Y,r[1],w)+y*mix(.55,1,w)];});}});
  const B=posed(S.make,{who:'liz',art:'copliz',turn:PO.clL.turn,hip:[690,960],top:640,order:[{n:'lArmI',m:'body'},leg('lLegI','li',[860,1640]),leg('lLegO','lo',[560,1660]),{n:'lBody',m:'body'},{n:'lArmO',m:'arm',a:[560,640],b:[460,1120],u0:.3,u1:1.4},'HEAD',{n:'lHand',m:'body'}]});
  return{B,back:(c,p,T,s)=>B.draw(c,{...p,only:['lArmI']},T,s),front:(c,p,T,s)=>B.draw(c,{...p,skip:['lArmI']},T,s)};};
