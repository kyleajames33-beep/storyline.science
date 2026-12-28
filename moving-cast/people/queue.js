// someone who waits his turn: one traced drawing on a spine, a neck and a hanging arm
module.exports=(K,n)=>{const {cl,mix,sm,rot,sin,cos}=K;const Z={2:{hip:[560,1420],neck:[560,740],ny:[790,690],arm:[290,860],ax:[330,420],ay:[960,1260],e:{N:{pc:[587,535],pr:[9,9.5],pk:[13,9],lw:7},F:{pc:[675,533],pr:[8.5,9.5],pk:[9,9],lw:6.4}}},3:{hip:[560,1420],neck:[570,770],ny:[830,745],arm:[350,900],ax:[380,460],ay:[980,1260],e:{N:{pc:[602,620],pr:[9,9.5],pk:[13,9],lw:7},F:{pc:[693,620],pr:[8.5,9.5],pk:[8,9],lw:6.4}}}}[n];
class Q extends K.Fig{constructor(){super('student'+n);}
  draw(c,p,T,s){const S=this;S.set(c,T,s);const ch=p.chest||0,hd=p.head||0,x0=p.x||0,am=p.arm||0,up=p.sh||0;
    const B=(x,y)=>{const u=cl((1900-y)/480),v=cl((Z.hip[1]-y)/700);let q=[x+x0*u*u*(3-2*u),y-up*v*v];if(v>0)q=rot([q[0],q[1]],[Z.hip[0]+x0,Z.hip[1]],ch*v);return q;};
    const W=(x,y)=>{const wa=(1-sm(x,Z.ax[0],Z.ax[1]))*sm(y,Z.ay[0],Z.ay[1])*(1-sm(y,1470,1560));let z=[x,y];if(wa>0){const r=rot([x,y],Z.arm,am);z=[mix(x,r[0],wa),mix(y,r[1],wa)];}const b=B(z[0],z[1]),w=1-sm(y,Z.ny[1],Z.ny[0]);if(w<=0)return b;const nk=B(...Z.neck),h=rot([x,y],Z.neck,hd+ch,nk);return[mix(b[0],h[0],w),mix(b[1],h[1],w)];};
    S.part('all',W);const f=p.face||{};for(const k of['N','F'])S.eye(S.D.eyes[k],W,cl(f.lid||0),f.gaze||[0,0],{rim:5,flick:[-3,1,4,1],...Z.e[k],white:'#fffdf8'});return S;}}
return new Q();};
