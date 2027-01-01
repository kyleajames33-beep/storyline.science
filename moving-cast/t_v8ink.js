// test: the people of Episode 4 on the new garden. one low sun from the left: graded, rim light, long shadows
const E=require('./ep3'),{put}=E,S=require('./stage'),K=require('./cast'),fs=require('fs');
const {jayRest}=require('./people/jayrest'),{jamesBarrow}=require('./people/jamesbarrow'),{jamesStool}=require('./people/jamesstool'),{jenner2}=require('./people/jenner2'),{mateStand}=require('./people/matestand'),{des}=require('./people/desstand');
const jay=jayRest(),jb=jamesBarrow(),js=jamesStool(),j2=jenner2(),ms=mateStand(),dz=des();
const X=E.cast('J6',{jay,mate:ms,jenner:j2,james:js,des:dz},{lipk:1.45,gz:{jay:{rest:[.9,0]},mate:{rest:[.8,.2]},jenner:{rest:[.95,.1]},james:{rest:[.9,-.3]},des:{rest:[.9,0]}}});
const mk=()=>K.createCanvas(1920,1080),sz=y=>(y-430)*1.42;
(async()=>{const bg=await K.loadImage('/home/claude/w/masters/ep4/sets2/garden-ink.png');const cv=mk(),c=cv.getContext('2d');c.drawImage(bg,0,0,1920,1080);
 const t=+(process.argv[2]||9.6),P=[
  ['des',(x)=>put(x,dz,X.p('des',t,{pose:'hang',look:'hat',foot:{},eyes:[[0,[.9,0]]],face:{worry:.3}}),{x:712,y:828,m:sz(828)/1.75}),712,828],
  ['mate',(x)=>put(x,ms,X.p('mate',t,{pose:'hang',eyes:[[0,[.9,.05]]]}),{x:560,y:800,m:sz(800)/1.75}),560,800],
  ['jay',(x)=>put(x,jay,X.p('jay',t,{pose:'rest',foot:{},eyes:[[0,[.95,-.05]]],head:-1,face:{worry:.5,smile:-.3}}),{x:960,y:900,m:sz(900)/1.75}),960,900],
  ['jenner',(x)=>put(x,j2,X.p('jenner',t,{pose:'hang',foot:{},eyes:[[0,[.95,.1]]],face:{smile:-.1,worry:.3}}),{x:1290,y:915,m:sz(915)/1.75,dir:-1}),1290,915]];
 const LY=[];for(const [n,f]of P){const l=mk(),x=l.getContext('2d');f(x);LY.push(l);}
 // shadows first: every person laid flat on the grass, away from the sun
 const SS=mk(),sx=SS.getContext('2d');for(let i=0;i<P.length;i++){const [,,X0,Y0]=P[i],s=mk(),x=s.getContext('2d');x.drawImage(LY[i],0,0);x.globalCompositeOperation='source-in';x.fillStyle='rgb(52,34,56)';x.fillRect(0,0,1920,1080);
  const k=.8,q=.125,hh=Math.round(1080*q),sm1=K.createCanvas(1920,hh),u=sm1.getContext('2d');for(let j=0;j<hh;j++){u.globalAlpha=1;for(let n=0;n<4;n++){u.globalAlpha=1/(n+1);u.drawImage(s,0,(j+n/4)/q,1920,1,0,j,1920,1);}}sx.setTransform(1,0,-k/q,-1,k*Y0,Y0*(1+q)-5);sx.drawImage(sm1,0,0);}
 {const q=K.createCanvas(640,360),y=q.getContext('2d');y.drawImage(SS,0,0,640,360);c.imageSmoothingQuality='high';c.globalAlpha=.55;c.drawImage(q,0,0,1920,1080);c.globalAlpha=1;}
 for(let i=0;i<P.length;i++){const l=LY[i],g=mk(),x=g.getContext('2d');x.drawImage(l,0,0);
  const X0=P[i][2],Y0=P[i][3],h=sz(Y0),G=x.createLinearGradient(X0-h*.2,0,X0+h*.2,0);G.addColorStop(0,'rgb(252,226,196)');G.addColorStop(1,'rgb(214,186,190)');x.globalCompositeOperation='multiply';x.fillStyle=G;x.fillRect(0,0,1920,1080);
  x.globalCompositeOperation='saturation';x.globalAlpha=.10;x.fillStyle='#808080';x.fillRect(0,0,1920,1080);x.globalAlpha=1;x.globalCompositeOperation='destination-in';x.drawImage(l,0,0);
  const L1=h*.0065,L2=h*.0165,r=mk(),y=r.getContext('2d');y.drawImage(l,L1,L1*.3);y.globalCompositeOperation='destination-in';y.drawImage(l,0,0);y.globalCompositeOperation='destination-out';y.drawImage(l,L2,L2*.25);y.globalCompositeOperation='source-in';y.fillStyle='rgb(255,184,132)';y.fillRect(0,0,1920,1080);
  x.globalCompositeOperation='source-atop';x.globalAlpha=0;x.drawImage(r,0,0);x.globalAlpha=1;
  c.drawImage(g,0,0);}
 fs.writeFileSync('/tmp/j5/cb/ink.png',cv.toBuffer('image/png'));})();
