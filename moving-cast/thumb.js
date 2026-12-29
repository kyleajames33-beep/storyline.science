// thumb.js OUT SCENE TIME x,y,w  "WORDS" [opts json]: one thumbnail, 1280 x 720, drawn fresh from a scene at that size (not blown up from the video). x,y,w = the part of the 1920 picture to use
const {createCanvas,registerFont}=require('./cast');const fs=require('fs');const [,,out,key,t,box,words='',oj='{}']=process.argv,o=JSON.parse(oj);
(async()=>{const S=require('./s'+key+'.js');if(S.init)await S.init();const [x,y,w]=box.split(',').map(Number),k=1280/w,cv=createCanvas(1280,720),c=cv.getContext('2d');
 const st=c.setTransform.bind(c),rs=c.resetTransform&&c.resetTransform.bind(c);c.setTransform=(a,b,d,e,f,g)=>typeof a==='object'?st(a.a*k,a.b*k,a.c*k,a.d*k,(a.e-x)*k,(a.f-y)*k):st(a*k,b*k,d*k,e*k,(f-x)*k,(g-y)*k);if(rs)c.resetTransform=()=>c.setTransform(1,0,0,1,0,0);
 require('./biped').FIX.frame=Math.round(+t*24);c.setTransform(1,0,0,1,0,0);S.frame(c,+t);st(1,0,0,1,0,0);
 // the edges go darker, so the face and the words stand out in a small picture
 const g=c.createRadialGradient(o.gx||640,o.gy||340,220,640,360,840);g.addColorStop(0,'rgba(10,8,14,0)');g.addColorStop(1,`rgba(10,8,14,${o.dark??.55})`);c.fillStyle=g;c.fillRect(0,0,1280,720);
 if(o.glow)for(const [gx,gy,r,a] of o.glow){const q=c.createRadialGradient(gx,gy,0,gx,gy,r);q.addColorStop(0,`rgba(150,235,70,${a})`);q.addColorStop(1,'rgba(150,235,70,0)');c.globalCompositeOperation='screen';c.fillStyle=q;c.fillRect(0,0,1280,720);c.globalCompositeOperation='source-over';}
 const L=words.split('/'),sz=o.size||150,f=o.font||'Anton, "Bebas Neue", Impact, "DejaVu Sans Condensed", sans-serif';c.font=`900 ${sz}px ${f}`;c.textAlign=o.align||'left';c.lineJoin='round';L.forEach((s,i)=>{const X=o.tx??50,Y=(o.ty??190)+i*sz*1.02;c.save();c.translate(X,Y);c.rotate((o.rot??-3)*Math.PI/180);c.lineWidth=sz*.20;c.strokeStyle='#120d10';c.strokeText(s,0,0);c.fillStyle=(o.cols||['#ffffff','#ffd23a'])[i%2];c.fillText(s,0,0);c.restore();});
 fs.writeFileSync(out,cv.toBuffer('image/png'));process.exit(0);})();
