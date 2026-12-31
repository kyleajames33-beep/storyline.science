// the Shorts: which bits of which scenes, the tall camera for each shot [from, X,Y,Z, caption height], the words at the start and the end card. Drawn by tall.js, sound by shorts-sound.py
const fs=require('fs'),path=require('path');const {GlobalFonts}=require('@napi-rs/canvas');GlobalFonts.registerFromPath('/usr/share/fonts/truetype/google-fonts/ofl/anton/Anton-Regular.ttf','Anton');
const V='/home/claude/w/ep1d/',V2='/home/claude/w/ep2d/',V3='/home/claude/w/ep3v/wav/',CARD=2.5,MUG=['sL2',47.45,[1985,1000,1.62]];      // MUG: the end card of the Episode 2 Shorts, Mate and Des with his water. without cardPic it is the two of them in the ship's door
const SHORTS={
// ChatGPT's notes of 30 Dec, 8:19 pm: no mower in the middle of the mystery, and nobody unseen speaking ("Any luck?" is cut)
door:{name:'Short 1 - The door',hook:[0,2.45,['1 IN 10','DIED IN HERE'],300],card:['WHAT WAS','KILLING THEM?'],
  segs:[['s1',1.02,14.58,V+'mix.wav'],['s1',20.46,28.72,V+'mix.wav'],['s1',57.584,79.46,V+'mix.wav'],['s1',80.88,84.05,V+'mix.wav']],
  over:[[9.42,10.5,'s1',2.2,[1086,585,3.9,640,1]]],      // "in that one": the door she means
  cam:{s1:[[0,1086,585,3.5,640,1],[3.5,1310,535,1.8,640],[11.5,1045,600,2.05,560],[20.2,870,705,2.7,190],[57.2,1200,535,1.8,400],[62,1290,535,1.8,640],[65,1260,535,1.8,700],[73.92,1285,560,2,620],[79.5,1260,535,1.8,700]]}},
priest:{name:'Short 2 - The priest',hook:[0,2.6,['MOTHERS KEPT DYING.','HE BLAMED THE PRIEST'],215],card:['SO WHAT WAS','KILLING THEM?'],
  segs:[['s3',11.42,30.42,V+'mix3.wav'],['s3',31.5,35.1,V+'mix3.wav']],
  cam:{s3:[[0,1150,535,1.8,400],[19.42,855,535,1.8,400],[30.42,440,535,1.8,330]]}},
hands:{name:'Short 3 - Downstairs',hook:[0,2.5,['THE BEST DOCTOR IN VIENNA','HAD ONE BAD HABIT'],150],card:['HE WASHED HIS HANDS.',"WHY WASN'T IT ENOUGH?"],cs:[V+'shorts/end-low.wav',0,2.5,1.05],
  segs:[['s5',.9,26.55,V+'mix5.wav'],['s6',7.8,21.54,V+'mix6.wav'],['s6',22.54,26.38,V+'mix6.wav']],
  cam:{s5:[[0,620,535,1.8,430],[3.46,1270,535,1.8,640],[5.33,745,535,1.9,400],[7.33,690,500,2.35,330],[11.75,1180,535,1.8,700],[19.58,960,535,1.8,640],[21.2,690,560,2.2,480],[25.42,580,650,2.9,300]],s6:[[0,1260,535,1.8,700],[13.5,1290,560,2,620],[19.25,1040,600,2.2,300],[22.5,580,650,2.9,300],[23.5,1265,535,1.8,300],[24.17,1200,535,1.8,300]]}},
germs:{name:'Short 4 - Germs',hook:[0,2.7,['1847: MOTHERS KEEP DYING','A KID KNOWS WHY'],150],card:['COULD HE SAVE','THE MOTHERS?'],
  segs:[['s3',36.55,55.25,V+'mix3.wav'],['s3',1344/24,57.4,V+'mix3.wav'],['s3',58.6,59.9,V+'mix3.wav']],
  cam:{s3:[[0,860,535,1.8,400],[46.75,842,519,1.85,350],[54,985,505,1.9,300],[56,868,529,1.86,400]]}},
// Episode 2. The nappies and Lizzie's family are kept for the episode
// recut after ChatGPT's notes of 30 Dec, 10:34 pm: harder, for people who have never met Des. ep: which episode the end card names. note: words that nobody says, yellow, under the caption
drink:{ep:2,name:'Short 5 - One drink',hook:[0,2.6,['ONE DRINK OF WATER.','DEAD BY SATURDAY'],130],card:['WILL DES LAST','TO SATURDAY?'],cardPic:MUG,
  segs:[['sL1',.9,159/24,V2+'preL1.wav'],['sL1',221/24,11.6,V2+'preL1.wav'],['sL1',15.92,19.6,V2+'preL1.wav'],['sL1',20.45,22.9,V2+'preL1.wav'],['sL1',25.7,29.3,V2+'preL1.wav'],['sL2',7.7,9.95,V2+'preL2.wav'],['sL2',14.4,16.96,V2+'preL2.wav'],['sL2',36.46,39.92,V2+'preL2.wav'],['sL2',44.6,52.1,V2+'preL2.wav']],
  cam:{sL1:[[0,1240,540,1.78,1330,1],[82/24,1150,540,1.78,420,1],[221/24,1180,540,1.78,1360,1],[15.9,830,540,1.78,240,1],[20.4,1300,540,1.78,1060,1],[25.5,945,540,1.78,1440,1]],sL2:[[0,500,960,1.7,330],[10.5,1480,980,1.4,600],[36.4,1390,1180,1.7,330,0,1],[42.92,1885,1000,1.1,560],[50.96,2150,1110,2.3,330]]}},
bottle:{ep:2,name:'Short 6 - The bottle',hook:[0,2.8,['SHE DIED OF CHOLERA.','MILES FROM THE PUMP'],150],card:['HOW DID THE WATER','TURN DEADLY?'],cardPic:['sL5',43.9,[620,1230,2.4]],
  segs:[['sL5',.7,9.1,V2+'preL5.wav'],['sL5',14.05,16,V2+'preL5.wav'],['sL5',16.75,498/24,V2+'preL5.wav'],['sL5',22.35,44.4,V2+'preL5.wav']],
  cam:{sL5:[[0,1525,1100,1.56,480],[14,1835,1130,1.95,300,0,1],[16.5,1525,1100,1.56,480,0,1],[20.75,835,1000,1.05,560],[26.58,665,1130,1.6,240],[34.92,1480,1060,1.5,460],[38.75,660,1060,1.5,300],[40.67,660,1130,1.7,240],[42,620,1230,2.4,240]]}},
beer:{ep:2,name:'Short 7 - Free beer',hook:[0,2.6,['CHOLERA WAS EVERYWHERE.','EXCEPT IN HERE'],150],card:['SO WHAT WAS','IN THE WATER?'],cardPic:MUG,
  segs:[['sL4',5.17,356/24,V2+'preL4.wav'],['sL4',15.9,19.5,V2+'preL4.wav']],
  cam:{sL4:[[0,1085,535,1.8,430],[9.35,720,535,1.8,480],[11.95,1190,535,1.8,430],[14.83,465,535,1.8,480]]}},
handle:{ep:2,name:'Short 8 - The handle',hook:[0,2.8,['THEY BLAMED THE AIR.','HE BLAMED THE PUMP'],150],card:['WOULD YOU','BELIEVE HIM?'],cardPic:MUG,
  segs:[['sL7',9.3,45.75,V2+'preL7.wav']],note:[[16.05,19.3,'SHE DIED MILES AWAY'],[30.35,32.7,'THE HANDLE OFF THE PUMP']],
  cam:{sL7:[[0,985,535,1.8,430],[14.08,700,535,1.8,430],[15.95,1250,535,1.8,430],[17.3,700,535,1.8,430],[19.33,1010,535,1.8,430],[25.25,815,560,2,330],[28.75,1020,535,1.8,430],[31.9,700,535,1.8,430],[35.92,985,535,1.8,430],[42.42,1270,535,1.8,430]]}},
// Episode 3 (31 Dec). the scenes are the sM.. files, their sound is kept in ep3v/wav
bit:{ep:3,name:'Short 12 - A tiny bit',hook:[0,2.8,['THE COOK FEELS FINE.','12 PEOPLE HAVE TYPHOID'],150],card:["SO WHO'S GOING",'TO TELL HER?'],cardPic:['sM7',39.9,[1330,560,1.8],1],cs:[V+'shorts/end-low.wav',0,2.5,1.05],
  segs:[['sM7',5.05,9.27,V3+'M7.wav'],['sM7',11.55,14.75,V3+'M7.wav'],['sM7',15.8,24.1,V3+'M7.wav'],['sM7',24.7917,31.6,V3+'M7.wav'],['sM7',31.95,36.35,V3+'M7.wav'],['sM7',36.95,39.33,V3+'M7.wav']],
  cam:{sM7:[[0,960,490,1.6,330,1,0,['descrouch','matecrouch']],[9.27,960,540,1.8,330,1],[14.5,840,540,1.8,330,1],[20.1,960,540,1.8,330,1],[21.7083,1230,540,1.8,330,1],[22.4583,830,540,1.8,330,1],[23.125,960,540,1.8,330,1],[24.79,1060,540,1.5,330,1,0,['descrouch','matecrouch']],[31.72,480,480,1.2,330,1,0,['jaycrouch','matecrouch']],[36.9,300,450,1.9,330,1,1]]}},
its:{ep:3,name:'Spare - It is you',hook:[0,2.7,['TYPHOID FOLLOWS HER','FROM HOUSE TO HOUSE'],170],card:['WILL SHE','STOP COOKING?'],cardPic:['sM9',23.4,[1040,640,2.1],1],cs:[V+'shorts/end-low.wav',0,2.5,1.05],
  segs:[['sM9',1.1,24.1,V3+'M9.wav']],
  cam:{sM9:[[0,1035,515,1.7,1390,1],[2.35,1030,675,2.4,1390,1],[8.9,885,640,3.2,1500,1],[13.85,1030,675,2.4,1390,1],[17.75,1035,515,1.7,1390,1],[21.3,1040,670,2.55,1390,1]]}},
full:{ep:3,name:'Short 11 - Houses full of it',hook:[0,2.8,['SHE COOKS.','THEY GET TYPHOID'],150],card:['WOULD YOU','EAT IT?'],cardPic:['sM6',42,[960,540,1.6],1,['destable','jaytable']],cs:[V+'shorts/end-low.wav',0,2.5,1.05],
  segs:[['sM6',11.75,19.35,V3+'M6.wav'],['sM6',24.58,30.4,V3+'M6.wav'],['sM6',31.6,41.3,V3+'M6.wav']],
  cam:{sM6:[[0,830,540,1.6,330,1,0,['destable']],[14.5,1360,540,1.35,330,1],[19.45,590,540,1.25,330,1],[24.58,960,540,1.7,175,1],[29.86,1310,540,1.35,190,1],[34.8,960,560,1.5,190,1],[36.6,900,540,1.6,330,1,0,['destable']],[38.3,960,560,1.7,190,1,0,['destable','jaytable']],[39.52,900,540,1.6,330,1,0,['destable']]]}},
sample:{ep:3,name:'Short 10 - The sample',hook:[0,2.7,['1907. HE ASKED','A COOK FOR HER POO'],150],card:['SHE CARRIED TYPHOID.','SHE FELT FINE'],note:[[7.5,8.75,'LATER...',150,96]],cardPic:['sM12',6.2,[575,490,1.36],1],cs:[V+'shorts/end-low.wav',0,2.5,1.05],
  segs:[['sM11',46.45,53.9,V3+'M11.wav'],['sM12',.55,6.62,V3+'M12.wav']],
  cam:{sM11:[[0,1612,450,1.6,1440,1,0,['moala']],[49.55,476,520,1.7,1440,1],[51.35,640,540,1.6,1440,1],[52.32,735,540,1.7,1440,1,0,['moala']]],sM12:[[0,575,490,1.36,300,1]]}},
nine:{ep:2,name:'Short 9 - Year Nine',hook:[0,2.8,['1854. NOBODY KNOWS',"WHAT'S IN THE WATER"],150],card:['THE KID WAS RIGHT.','DID THEY LISTEN?'],cardPic:MUG,
  segs:[['sL7',9.3,18.95,V2+'preL7.wav']],
  cam:{sL7:[[0,985,535,1.8,430],[14.08,700,535,1.8,430],[15.95,1250,535,1.8,430],[17.3,700,535,1.8,430]]}}};
for(const S of Object.values(SHORTS))for(const q of S.segs){q[1]=Math.round(q[1]*24)/24;q[2]=Math.round(q[2]*24)/24;}      // on the film's own frames, so mouths and smoothing match
const len=S=>S.segs.reduce((a,q)=>a+q[2]-q[1],0);
// words on the screen: two to four at a time, never across two speakers or two sentences
function chunks(S){const W=JSON.parse(fs.readFileSync(__dirname+'/lips/words.json')),o=[],MAX=23;let T=0;
  for(const [k,a,b]of S.segs){const L=(W[k.slice(1)]||[]).filter(w=>w[0]>=a-.05&&w[0]<b-.03&&w[1]<=b+.3&&w[2][0]!=='(').map(w=>{w=[...w];w[2]=w[2].replace(/^\.+/,'');return w;});for(let i=0;i+3<L.length;i++)if(L.slice(i,i+4).map(w=>w[2]).join(' ')==='A hundred and twenty-seven')L.splice(i,4,[L[i][0],L[i+3][1],'127',L[i][3],L[i][4]]);let sent=[];const len=q=>q.map(w=>w[2]).join(' ').length;
    const put=q=>{if(q.length)o.push({t0:T+q[0][0]-a,t1:T+q[q.length-1][1]-a,s:q.map(w=>w[2]).join(' '),who:q[0][4]});};
    // a sentence goes up whole if it fits; if not it is cut where the pieces come out most even, a comma being the best place
    const cut=q=>{if(len(q)<=MAX||q.length<2)return put(q);const n=Math.ceil(len(q)/MAX);let best=null;const go=(st,left,acc,cost)=>{if(best&&cost>=best.c)return;if(left===1){const r=q.slice(st),c=cost+(len(r)>MAX?90:0)+(MAX-len(r))**2*.02+(r.length<2?14:0);if(!best||c<best.c)best={c,a:[...acc,r]};return;}for(let e=st+1;e<=q.length-left+1;e++){const r=q.slice(st,e),l=len(r);if(l>MAX&&e>st+1)break;const last=q[e-1][2],c=(MAX-l)**2*.02+(l>MAX?90:0)+(/[,]$/.test(last)?-5:/^(a|an|the|of|to|is|in|and|are|i'm|my|for|by)$/i.test(last)?5:0)+(r.length<2?10:0);go(e,left-1,[...acc,r],cost+c);}};go(0,n,[],0);if(!best)go(0,n+1,[],0);(best?best.a:[q]).forEach(put);};
    L.forEach((w,i)=>{sent.push(w);const n=L[i+1];if(!n||n[3]!==w[3]||/[.!?]$/.test(w[2])){cut(sent);sent=[];}});T+=b-a;}
  o.forEach((q,i)=>{const n=o[i+1];q.t0-=.04;const gap=n?n.t0-.04-q.t1:9;q.t1=gap<.45?n.t0-.04:q.t1+.3;});return o;}
function text(c,s,x,y,z,col,o={}){if(o.k!==undefined&&o.k<=0)return;c.save();c.font=z+'px Anton';c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';const w=c.measureText(s).width,m=o.max||940;if(w>m){z=Math.floor(z*m/w);c.font=z+'px Anton';}c.translate(x,y);if(o.rot)c.rotate(o.rot*Math.PI/180);if(o.k)c.scale(o.k,o.k);c.strokeStyle='#15100e';c.lineWidth=z*(o.w||.24);c.strokeText(s,0,0);c.fillStyle=col;c.fillText(s,0,0);c.restore();}
const pop=u=>u<=0?0:u>=1?1:1-(1-u)**3*(1-2.2*u*(1-u));
async function draw(T,S,TL,CH){let t=T,seg=null;for(const q of S.segs){if(t<q[2]-q[1]-1e-6){seg=q;break;}t-=q[2]-q[1];}const c=TL.c;
  const ov=(S.over||[]).find(q=>T>=q[0]-1e-6&&T<q[1]-1e-6);
  if(seg){const sc=await TL.scene(seg[0]),u=Math.round((seg[1]+t)*24)/24,L=S.cam[seg[0]];let m=L[0];for(const q of L)if(u>=q[0]-1e-6)m=q;if(ov){const q=ov[4];TL.frame(await TL.scene(ov[2]),Math.round((ov[3]+T-ov[0])*24)/24,{[q[4]?'f':'w']:q.slice(0,3),fill:TL.FILL[ov[2]]});m=[0,...q];}else{global.HIDE=m[7]||[];TL.frame(sc,u,{[m[5]?'f':'w']:[m[1],m[2],m[3]],fill:TL.FILL[seg[0]]});}
    global.HIDE=[];const h=S.hook;if(T<h[1]){const k=T>h[1]-.16?Math.max(0,(h[1]-T)/.16):1;c.save();c.globalAlpha=k;h[2].forEach((s,i)=>text(c,s,540,h[3]+i*150,136,i===h[2].length-1?'#ffd23a':'#ffffff',{rot:-1.6,max:960}));c.restore();}
    for(const q of CH)if(T>=q.t0&&T<q.t1)text(c,q.s,540,T<h[1]?Math.max(m[4],h[3]+305):m[4],98,'#ffffff',{w:.22,max:900});
    for(const q of S.note||[])if(T>=q[0]&&T<q[1])text(c,q[2],540,q[3]||m[4]+122,q[4]||64,'#ffd23a',{w:.24,max:860,k:pop((T-q[0])/.2)});}
  else{const [ck,ct,cw,cf,ch]=S.cardPic||['s1',34.42,[745,540,1.8]],sc=await TL.scene(ck),u=T-len(S);global.HIDE=ch||[];TL.frame(sc,ct+Math.min(.27,u*.108),{[cf?'f':'w']:cw,fill:TL.FILL[ck]});TL.raw(1,0,0,1,0,0);const g=c.createLinearGradient(0,0,0,760);g.addColorStop(0,'rgba(12,9,8,.92)');g.addColorStop(.62,'rgba(12,9,8,.80)');g.addColorStop(1,'rgba(12,9,8,0)');c.fillStyle=g;c.fillRect(0,0,1080,760);
    S.card.forEach((s,i)=>text(c,s,540,190+i*150,138,i?'#ffd23a':'#ffffff',{k:pop((u-.05-i*.12)/.2),rot:-1.6,max:960}));const k=pop((u-.5)/.22);if(k>0)text(c,'Full story: Des and Mate, Episode '+(S.ep||1),540,478,64,'#ffffff',{k,w:.2,max:940});}}
async function go(mode,key,a){const TL=require('./tall'),S=(snap(key),SHORTS[key]),CH=chunks(S),END=len(S)+CARD;if(mode==='info'){console.log(key,END.toFixed(2)+'s');CH.forEach(q=>console.log(q.t0.toFixed(2),q.t1.toFixed(2),q.s));process.exit(0);}
  if(mode==='sheet'){const [out,ts,cols=8,w=300]=a,F=ts==='all'?Array.from({length:Math.ceil(END/1.6)},(_,i)=>.3+i*1.6):ts.split(',').map(Number),h=Math.round(w*16/9),o=ST2(w*cols,h*Math.ceil(F.length/cols)),x=o.getContext('2d');for(let i=0;i<F.length;i++){await draw(F[i],S,TL,CH);x.drawImage(TL.cv,(i%cols)*w,Math.floor(i/cols)*h,w,h);x.fillStyle='#fff';x.fillRect((i%cols)*w,Math.floor(i/cols)*h,44,16);x.fillStyle='#c00';x.font='13px sans-serif';x.fillText(F[i].toFixed(2),(i%cols)*w+3,Math.floor(i/cols)*h+12);}fs.writeFileSync(out,o.toBuffer('image/jpeg',88));process.exit(0);}
  const out=a[0],F0=+(a[1]||0),{spawn}=require('child_process'),ff=spawn('ffmpeg',['-v','error','-y','-f','rawvideo','-pix_fmt','rgba','-s','1080x1920','-r','24','-i','-','-c:v','libx264','-crf','16','-preset','veryfast','-pix_fmt','yuv420p',out],{stdio:['pipe','inherit','inherit']}),done=new Promise(r=>ff.on('close',r)),N=Math.round(END*24);
  for(let i=F0;i<N;i++){await draw(i/24,S,TL,CH);if(!ff.stdin.write(Buffer.from(TL.cv.data())))await new Promise(r=>ff.stdin.once('drain',r));if(i%240===0)console.log(i,N);}ff.stdin.end();process.exit(await done);}
function snap(key){const o=require('child_process').spawnSync(process.execPath,[__filename,key],{encoding:'utf8',maxBuffer:1<<26});if(o.status)throw new Error(o.stderr);const C=JSON.parse(o.stdout.slice(o.stdout.indexOf('@@')+2)),S=SHORTS[key];
  for(const k in S.cam)for(const m of S.cam[k]){if(!m[0]||m[6])continue;let b=null;for(const f of C[k]||[])if(Math.abs(f/24-m[0])<.3&&(b===null||Math.abs(f/24-m[0])<Math.abs(b/24-m[0])))b=f;if(b!==null)m[0]=b/24;else m.free=1;}
  const left=[];for(const [k,a,b]of S.segs)for(const f of C[k])if(f/24>a+.01&&f/24<b-.01&&!S.cam[k].some(m=>Math.abs(m[0]*24-f)<.01))left.push(k+' '+(f/24).toFixed(2));
  console.log(key,'| my own cuts inside a shot:',Object.entries(S.cam).flatMap(([k,L])=>L.filter(m=>m.free).map(m=>k+' '+m[0])).join(', ')||'none','| scene cuts I have no camera for:',left.join(', ')||'none');}
if(require.main===module)(async()=>{global.TALL=1;const S=SHORTS[process.argv[2]],{createCanvas}=require('@napi-rs/canvas'),cv=createCanvas(96,54),c=cv.getContext('2d'),st=c.setTransform.bind(c);let first=null;c.setTransform=(...a)=>{const m=typeof a[0]==='number'?a:[a[0].a,a[0].b,a[0].c,a[0].d,a[0].e,a[0].f];if(!first&&!(m[0]===1&&m[4]===0&&m[5]===0))first=m;return st(...a);};const FX=require('./biped').FIX,out={};
  for(const [k,a,b]of S.segs){const sc=require('./'+k+'.js');if(sc.init)await sc.init();let p=null;out[k]=out[k]||[];for(let f=Math.round(a*24);f<Math.round(b*24);f++){first=null;FX.frame=f;FX.cnt=new Map();c.setTransform(1,0,0,1,0,0);sc.frame(c,f/24);const m=first||[1,0,0,1,0,0];if(p&&(Math.abs(m[0]/p[0]-1)>.02||Math.abs(m[4]-p[4])>40||Math.abs(m[5]-p[5])>40))out[k].push(f);p=m;}}
  process.stdout.write('@@'+JSON.stringify(out));process.exit(0);})();
const ST2=(w,h)=>require('@napi-rs/canvas').createCanvas(w,h);
module.exports={SHORTS,len,CARD,chunks,go};
