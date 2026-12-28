// Jayden with his collar over his nose. Everything is jayden (cast.js) except the arm `mask` and the cloth he holds with it.
// p.armF={v:'mask',u,f,h,sx,sy}: sy -34 = over the nose, sy 46 = under the chin so he can talk
module.exports=K=>{const {cl,mix,sm,rot}=K,J=K.CAST.jayden;
return {...J,art:'jayden_mask',arms:{...J.arms,mask:{E:[827,845],W:[721,584],hand:-112,parts:[['maskU']],front:[['maskA']]}},
  draw(S,p){const on=(p.armF||{}).v==='mask',A=S.arm.F,s=S.J.SF;
    for(const k of['F','N']){S.part('leg',S.leg[k].fn);S.part('boot',S.leg[k].boot);}
    S.arms('F');const sl=A.sl;S.part('sleeveF',on?(x,y)=>{const a0=S.body(x,y),b=rot([x,y],s,A.u-6,A.S),w=sm(y,s[1]-10,s[1]+90);return[mix(a0[0],b[0],w),mix(a0[1],b[1],w)];}:sl);
    S.part('shortsF',S.shortsFn(true));S.part('shorts',S.shortsFn(false));S.part('neck',S.neck);S.part('shirt',S.body);
    if(on)S.poly([[560,650],[600,560],[676,596],[688,650],[672,712],[604,744],[566,730]],S.body,'#7b828d');
    S.arms('N');S.part('sleeveN',S.arm.N.sl);J.head(S,p);
    if(on){ // the top of the cloth goes where his fist goes, the bottom stays on his shoulders
      S.part('maskC',(x,y)=>{const b=S.body(x,y),h=A.hand(x,y),d=Math.hypot((x-660)*.8,(y-490)*1.05),w=1-sm(d,70,235);return[mix(b[0],h[0],w),mix(b[1],h[1],w)];});S.arms('F',true);}
    if(S.onTop)S.onTop(S,p);}};};
