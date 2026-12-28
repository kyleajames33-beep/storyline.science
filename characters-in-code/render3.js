// node render3.js first last out.mp4 [scale]
const {spawn}=require('child_process'),R=require('./rig3'),S=require(process.argv[6]||'./shot3');const a=+process.argv[2],b=+process.argv[3],out=process.argv[4],k=+(process.argv[5]||1),W=S.W*k,H=S.H*k;
const cv=R.createCanvas(S.W,S.H),c=cv.getContext('2d'),c2=k<1?R.createCanvas(W,H):null,x2=c2&&c2.getContext('2d');
const ff=spawn('ffmpeg',['-v','error','-y','-f','rawvideo','-pix_fmt','rgba','-s',W+'x'+H,'-r','24','-i','-','-c:v','libx264','-crf','15','-preset','veryfast','-pix_fmt','yuv420p',out],{stdio:['pipe','inherit','inherit']});
(async()=>{for(let i=a;i<b;i++){S.frameAt(c,i/24);let d;if(c2){x2.imageSmoothingQuality='high';x2.drawImage(cv,0,0,W,H);d=c2.data();}else d=cv.data();if(!ff.stdin.write(Buffer.from(d)))await new Promise(r=>ff.stdin.once('drain',r));}ff.stdin.end();})();ff.on('close',q=>process.exit(q));
