// Mate with a letter: p.read={x,y,a} moves the sheet, both hands stay on it
module.exports=K=>{const b=K.CAST.mate,C=[869,850],Wn=[719,900],Wf=[930,870];return {...b,art:'mateletter',arms:{...b.arms,readN:{E:[577,1011],W:Wn,ew:22,parts:[['armRn']]},readF:{E:[708,989],W:Wf,ew:22,parts:[['armRf']]}},
  draw(S,p){if(!p.read)return b.draw(S,p);const own=Object.getPrototypeOf(S).arms;S.arms=(k,f)=>{if(k==='N'&&!f){S.part('letter',S.arm.N.hand);S.part('fingR',S.arm.F.hand);}own.call(S,k,f);};b.draw(S,p);delete S.arms;},
  hold(p){const r=p.read,g=q=>{const m=K.rot(q,C,r.a||0);return[m[0]+(r.x||0),m[1]+(r.y||0)];};p.armN={v:'readN',w:g(Wn),h:r.a||0};p.armF={v:'readF',w:g(Wf),h:r.a||0};return p;}};};
