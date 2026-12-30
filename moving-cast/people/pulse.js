// Doctor Snow feeling Des's pulse: both men in one drawing (masters/ep2/people/snow-pulse.png). Two rigs with their own heads, laid exactly where they are in the drawing: Snow stands on the right, turned towards Des (Snow drawn flipped)
// make(S) -> {des,snow,draw(c,T,s,pd,ps)}: T maps Des's own coordinates to the screen
const PO=require('../art/poses.json');
module.exports=S=>{const posed=require('./posed'),d=PO.pulD,s=PO.pulS;
  const des=posed(S.make,{who:'des',art:'pulse',turn:d.turn,hip:[470,1000],top:600,order:['pdLap',{n:'pdNeck',m:'body'},{n:'pdShirt',m:'body'},{n:'pdArmF',m:'arm',a:[660,640],b:[930,860]},'HEAD',{n:'pdArmN',m:'arm',a:[370,640],b:[600,960]}]});
  const snow=posed(S.make,{who:'snow',art:'pulse',turn:s.turn,hip:[540,1300],top:600,order:['psLegs',{n:'psNeck',m:'body'},{n:'psBody',m:'body'},{n:'psTie',m:'body'},{n:'psArmF',m:'arm',a:[780,700],b:[1060,1040]},'HEAD']});
  // Snow's coordinates -> the drawing (flipped) -> Des's
  const X=d.X,Y=s.X,toDes=(x,y)=>{const px=s.w-1-(x-Y[0][2])/s.s,py=(y-Y[1][2])/s.s;return[px*d.s+X[0][2],py*d.s+X[1][2]];},k=d.s/s.s;
  return{des,snow,toDes,k,maps:PO,draw(c,T,z,pd,ps){des.draw(c,pd,T,z);snow.draw(c,ps,q=>T(toDes(q[0],q[1])),z*k);}};};
