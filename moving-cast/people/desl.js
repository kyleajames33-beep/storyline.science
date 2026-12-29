// Des in London: des (cast.js), whose arms `mug` and `kettle` are the ones he needs here. the kettle hangs from his fist and stays upright: it is drawn behind the hand, and the grip of its handle is drawn with the hand (build_des3b.py).
// p.ket {a: swing in degrees, off: not drawn}. B.kettle(W) / B.mug(W) draw them anywhere else
module.exports=K=>{const {rot}=K,d=K.CAST.des,G=[876,1022];
const B=new K.Biped({...d,art:'desl'});
B.G=G;B.kettle=W=>B.part('kettle',W);B.mug=W=>B.part('mug',W);B.gripAt=()=>B.arm.F.hand(...G);
B.arms=function(k,front){const a=(this.p||{})['arm'+k]||{};if(k==='F'&&!front&&a.v==='kettle'&&!(this.p.ket||{}).off){const at=this.gripAt(),s=(this.p.ket||{}).a||0;this.kettle((x,y)=>rot([x,y],G,s,at));}return K.Biped.prototype.arms.call(this,k,front);};B.set0=B.set;return B;};
