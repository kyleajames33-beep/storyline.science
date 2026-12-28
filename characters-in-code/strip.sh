#!/bin/bash
# strip.sh out cols width crop(w:h:x:y) f0 f1 step
node -e "
const R=require('./rig3'),S=require('./shot3');const [o,c,w,cr,a,b,s]=process.argv.slice(1);const [cw,ch,cx,cy]=cr.split(':').map(Number),W=+w,H=Math.round(W*ch/cw),F=[];for(let i=+a;i<=+b;i+=+s)F.push(i);const T=R.createCanvas(W*c,H*Math.ceil(F.length/c)),t=T.getContext('2d'),v=R.createCanvas(1920,1080),x=v.getContext('2d');t.font='20px sans-serif';F.forEach((f,i)=>{S.frameAt(x,f/24);const X=(i%c)*W,Y=Math.floor(i/c)*H;t.drawImage(v,cx,cy,cw,ch,X,Y,W,H);t.fillStyle='#c00';t.fillText(f,X+6,Y+22);});require('fs').writeFileSync(o,T.toBuffer('image/jpeg',88));" "$@"
