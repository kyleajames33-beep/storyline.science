// Jayden with his collar over his nose. Everything is jayden (cast.js) except the cloth he holds with the arm `mask` (whole arm, sleeve and fist, and the cloth, from fit/jay-mask.png; build_jayden3b.py).
// p.armF={v:'mask',u,f,h,sx,sy}: sy -34 = over the nose, sy 46 = under the chin so he can talk
module.exports=K=>{const {mix,sm}=K,J=K.CAST.jayden;
return {...J,draw(S,p){if((p.armF||{}).v!=='mask')return J.draw(S,p);const own=Object.getPrototypeOf(S).arms,A=S.arm.F;
    S.arms=(k,front)=>{if(k==='N'&&!front)S.poly([[440,570],[470,630],[492,670],[512,668],[540,650],[560,690],[572,734],[616,734],[618,690],[640,650],[668,654],[684,620],[650,585],[600,545],[540,560],[480,560]],S.body,'#7c838f');
      // the top of the cloth goes where his fist goes, the bottom stays on his shoulders
      if(k==='F'&&front)S.part('maskC',(x,y)=>{const b=S.body(x,y),h=A.hand(x,y),d=Math.hypot((x-660)*.8,(y-490)*1.05),w=1-sm(d,70,235);return[mix(b[0],h[0],w),mix(b[1],h[1],w)];});own.call(S,k,front);};J.draw(S,p);delete S.arms;}};};
