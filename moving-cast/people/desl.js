// Des in London: des (cast.js), whose arms `mug` and `kettle` are the ones he needs here. the kettle hangs from his fist and stays upright: it is drawn behind the hand, and the grip of its handle is drawn with the hand (build_des3b.py).
// p.ket {a: swing in degrees, off: not drawn}. B.kettle(W) / B.mug(W) draw them anywhere else
module.exports=K=>{const {rot}=K,d=K.CAST.des,G=[876,1022];
// p.armN {v:'brim'} + p.brim {at: the point of the hat that is in his fingers, a: how far the hat is turned}: his hat hangs from his near hand, fingers over the brim, thumb behind it, and his head is bare (in lcast also set B.hatOff) (30 Dec, build_deshat.py)
const B=new K.Biped({...d,art:'desl',arms:{...d.arms,brim:{E:[302,909],W:[322,1123],hand:85,ew:34,sew:[-30,95],whole:1,parts:[['wBrimN']]}}});
const holds=B=>((B.p||{}).armN||{}).v==='brim',FING=[350,1164];
B.part=function(n,W){if((n==='hat'||n==='hatU')&&holds(this))return this;return K.Biped.prototype.part.call(this,n,W);};
B.G=G;B.kettle=W=>B.part('kettle',W);B.mug=W=>B.part('mug',W);B.gripAt=()=>B.arm.F.hand(...G);
B.arms=function(k,front){const a=(this.p||{})['arm'+k]||{};if(k==='N'&&!front&&holds(this)){const q=this.p.brim||{},at=this.arm.N.hand(...FING),g=q.at||[870,214];K.Biped.prototype.part.call(this,'hatW',(x,y)=>rot([x,y],g,q.a??-76,at));}if(k==='F'&&!front&&a.v==='kettle'&&!(this.p.ket||{}).off){const at=this.gripAt(),s=(this.p.ket||{}).a||0;this.kettle((x,y)=>rot([x,y],G,s,at));}return K.Biped.prototype.arms.call(this,k,front);};B.set0=B.set;return B;};
