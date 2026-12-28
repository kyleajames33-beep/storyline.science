// Des in London. armF v:'mug' (enamel mug of tea) or v:'kettle' (it hangs from his fist and stays upright). p.ket {a: swing in degrees, off: not drawn}. B.kettle(W) / B.mug(W) draw them anywhere else
module.exports=K=>{const {rot}=K,d=K.CAST.des,G=[878,1014];
const B=new K.Biped({...d,art:'desl',arms:{...d.arms,mug:{E:[738,930],W:[868,806],hand:-10,ew:34,sew:[-30,60],parts:[['armMug']]},kettle:{E:[716,880],W:[838,972],hand:30,ew:34,sew:[-30,60],parts:[['armKet']]}}});
B.G=G;B.kettle=W=>B.part('kettle',W);B.mug=W=>B.part('mug',W);B.gripAt=()=>B.arm.F.hand(...G);
B.arms=function(k,front){const a=(this.p||{})['arm'+k]||{};if(k==='F'&&!front&&a.v==='kettle'&&!(this.p.ket||{}).off){const at=this.gripAt(),s=(this.p.ket||{}).a||0;this.kettle((x,y)=>rot([x,y],G,s,at));}return K.Biped.prototype.arms.call(this,k,front);};B.set0=B.set;return B;};
