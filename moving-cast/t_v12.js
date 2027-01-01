// Do the people of Episode 4 fit the new places?  node t_v12.js PLACE OUT.png [t]     light: which side it comes from, how warm, how long the shadows are
const E=require('./ep3'),{put}=E,S=require('./stage'),K=require('./cast'),fs=require('fs');
const P=n=>require('./people/'+n);
const M={jay:P('jayrest').jayRest(),js:P('jamesstool').jamesStool(),j2:P('jenner2').jenner2(),ms:P('matestand').mateStand(),dz:P('desstand').des()};
const X=E.cast('J6',{jay:M.jay,mate:M.ms,jenner:M.j2,james:M.js,des:M.dz},{lipk:1.45,gz:{jay:{rest:[.9,0]},mate:{rest:[.8,.2]},jenner:{rest:[.95,.1]},james:{rest:[.9,-.3]},des:{rest:[.9,0]}}});
const D='/home/claude/w/masters/ep4/v12/',mk=()=>K.createCanvas(1920,1080);
const pl={ // who, x, y of the soles, height in px, dir, more
 hut:{bg:'hut',dir:1,k:.9,q:.10,hi:'rgb(255,214,170)',lo:'rgb(146,118,110)',sh:.5,who:[['des',760,838,560,1,{pose:'hang',look:'hat'}],['mate',560,812,470,1,{pose:'hang'}],['james',1090,925,540,-1,{pose:'lap',look:'up'}],['jay',860,960,640,1,{pose:'rest',head:-1}],['jenner',1330,958,690,-1,{pose:'hang'}]]},
 shed:{bg:'shed',shade:['des','mate'],dir:1,k:.8,q:.10,hi:'rgb(255,236,206)',lo:'rgb(158,126,114)',sh:.5,who:[['des',1180,850,600,-1,{pose:'hang',look:'hat'}],['mate',1400,905,540,-1,{pose:'hang'}],['jay',800,930,640,1,{pose:'rest',head:-1}]]},
 tree:{bg:'tree',dir:1,k:.9,q:.10,hi:'rgb(255,214,170)',lo:'rgb(150,122,118)',sh:.5,who:[['des',760,925,455,1,{pose:'hang',look:'hat'}],['mate',905,920,385,1,{pose:'hang'}],['jay',1040,985,490,1,{pose:'rest',head:-1}],['jenner',1265,965,510,-1,{pose:'hang'}]]},
 field:{bg:'field',dir:1,k:.9,q:.10,hi:'rgb(255,214,170)',lo:'rgb(142,114,112)',sh:.5,who:[['des',640,760,470,1,{pose:'hang',look:'hat'}],['mate',830,800,430,1,{pose:'hang'}],['jay',1010,880,540,1,{pose:'rest',head:-1}],['jenner',1290,890,590,-1,{pose:'hang'}]]},
 cottage:{bg:'cottage',dir:1,k:.9,q:.10,hi:'rgb(255,214,170)',lo:'rgb(150,122,118)',sh:.5,who:[['des',930,850,520,1,{pose:'hang',look:'hat'}],['mate',1080,835,455,1,{pose:'hang'}],['jay',760,935,575,1,{pose:'rest',head:-1}]]},
 yard:{bg:'yard',dir:1,k:.7,q:.10,hi:'rgb(255,208,166)',lo:'rgb(150,120,128)',sh:.45,who:[['des',1150,930,610,-1,{pose:'hang',look:'hat'}],['mate',990,915,500,1,{pose:'hang'}],['jay',790,1000,640,1,{pose:'rest',head:-1}]]},
}[process.argv[2]];
const H={des:M.dz,mate:M.ms,jay:M.jay,jenner:M.j2,james:M.js};
(async()=>{const bg=await K.loadImage(D+pl.bg+'.png'),cv=mk(),c=cv.getContext('2d'),t=+(process.argv[4]||9.6);c.drawImage(bg,0,0,1920,1080);const L=[];
 for(const [n,x,y,h,d,o]of pl.who){const l=mk(),g=l.getContext('2d');put(g,H[n],X.p(n,t,{foot:{},eyes:[[0,[.9,0]]],...o}),{x,y,m:h/1.75,dir:d});L.push(l);}
 const SS=mk(),sx=SS.getContext('2d');pl.who.forEach(([,X0,Y0],i)=>{const s=mk(),x=s.getContext('2d');x.drawImage(L[i],0,0);x.globalCompositeOperation='source-in';x.fillStyle='rgb(30,18,24)';x.fillRect(0,0,1920,1080);const hh=Math.round(1080*pl.q),a=K.createCanvas(1920,hh),u=a.getContext('2d');for(let j=0;j<hh;j++)for(let n=0;n<4;n++){u.globalAlpha=1/(n+1);u.drawImage(s,0,(j+n/4)/pl.q,1920,1,0,j,1920,1);}sx.setTransform(1,0,-pl.dir*pl.k/pl.q,-1,pl.dir*pl.k*Y0/1,Y0*(1+pl.q)-5);sx.drawImage(a,0,0);});
 c.globalAlpha=pl.sh;c.drawImage(SS,0,0);c.globalAlpha=1;
 pl.who.forEach(([,X0,Y0,h],i)=>{const g=mk(),x=g.getContext('2d');x.drawImage(L[i],0,0);const G=x.createLinearGradient(X0-h*.2,0,X0+h*.2,0);G.addColorStop(pl.dir>0?0:1,pl.hi);G.addColorStop(pl.dir>0?1:0,pl.lo);x.globalCompositeOperation='multiply';x.fillStyle=(pl.shade||[]).includes(pl.who[i][0])?pl.lo:G;x.fillRect(0,0,1920,1080);x.globalCompositeOperation='saturation';x.globalAlpha=.14;x.fillStyle='#808080';x.fillRect(0,0,1920,1080);x.globalAlpha=1;x.globalCompositeOperation='destination-in';x.drawImage(L[i],0,0);c.drawImage(g,0,0);});
 fs.writeFileSync(process.argv[3],cv.toBuffer('image/png'));})().catch(e=>{console.log(e.stack);process.exit(1);});
