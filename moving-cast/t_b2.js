// stills of one person in several states: node t_b2.js OUT.jpg file export 'JSON list of p' [w h s x0 y0]
const C=require('./core'),[,,out,f,ex,js,w=560,h=900,s=.5,ox=0,oy=0]=process.argv,P=require('./people/'+f)[ex](),L=eval(js),cv=C.createCanvas(w*L.length,+h),c=cv.getContext('2d');c.fillStyle='#d8c9b0';c.fillRect(0,0,9999,2000);
L.forEach((p,i)=>{c.save();c.beginPath();c.rect(w*i,0,w,h);c.clip();P.draw(c,{pose:'x',...p},([x,y])=>[w*i+(x-ox)*s,(y-oy)*s],+s);c.restore();});C.fs.writeFileSync(out,cv.toBuffer('image/jpeg',92));
