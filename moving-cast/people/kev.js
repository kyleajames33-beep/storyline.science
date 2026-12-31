// Kevin (Episode 3), seventy, bowls whites, moustache, glasses, white hat with a green band. parts: build_kev.py
// kev(): sitting, page of kev-sit.png. poses: spoon (points a dessert spoon; p.spoon=false: empty fist) | two (holds up two fingers). near hand lies on his knee. sole y 1290 (near), 1262 (far), seat y 890, middle x 440. chair: des-table's (p.noChair)
// kevStand(): page of kev.png. pose hang (both arms hang). sole y 1662 (near), 1622 (far), middle x 440
// look: hat. glasses stay on the head, eyes behind them
const {Twin3,sp,ik}=require('./ep3twin'),desface=require('./desface');
const rr=(x0,y0,x1,y1,r,k=8)=>{const o=[];for(const [cx,cy,a]of[[x1-r,y0+r,-90],[x1-r,y1-r,0],[x0+r,y1-r,90],[x0+r,y0+r,180]])for(let i=0;i<=k;i++){const t=(a+90*i/k)*Math.PI/180;o.push([cx+r*Math.cos(t),cy+r*Math.sin(t)]);}o.push(o[0]);return o;};
const glasses=(S,W)=>{S.line([[354,266],[414,257]],W,7.5);S.line(rr(414,230,497,309,27).map(([x,y])=>[x,y-(x-455)*.05]),W,7.5);S.line(sp([[497,259],[508,253],[520,256]]),W,7.5);S.line(rr(520,229,585,297,24).map(([x,y])=>[x+(y>262?-(y-262)*.14:0),y]),W,7.5);};
const face=desface({eyes:{N:{k:'N',pc:[463,266],pr:[10,12],pk:[13,11],lw:5,rim:4,under:0,ring:4.6,flick:[0,3,0,3],shut:[[438,268],[448,277],[461,280],[474,276],[483,267]]},F:{k:'F',pc:[542,260],pr:[9,11.5],pk:[9,9],lw:5,rim:4,under:0,ring:4.6,flick:[0,3,0,3],shut:[[526,262],[534,270],[544,272],[553,267]]}},thin:[[[417,340],[413,350],[418,366]]],mid:glasses,m:{L:[474,374],R:[534,375],h:38,jaw:14,lw:6,w:5,col:'#1a1512',line:[[482,384],[494,388],[507,388],[519,384]]},tash:{n:'tash',c:[502,350],w:72},nose:'nose',brows:[['browN',[454,208],-1],['browF',[546,206],1]]});
const HEAD=['head','nose','tash','browN','browF'],JAW={head:{y0:372,y1:424,x0:396,x1:450,h:13}};
const H=(neck,under)=>({hat:{part:'head',neck,neckTo:100,neckPart:'neck',under,face}}),UN=[[[372,376],[420,400],[500,432],[482,452],[472,500],[420,462],[374,416]],'#e29263'];
const N={S:[290,530],E:[270,740],W:[420,815]},FS={S:[535,500],E:[645,625],W:[800,562]},FT={S:[535,500],E:[645,615],W:[706,480]};
const kev=()=>new Twin3({art:'kev',mid:440,sole:1290,hip:[420,810],top:470,breath:7,low:[],body:'torso',jaw:JAW,borrow:[{from:'destable',M:[[.91,0,-34],[0,.91,4]],parts:{chair:'chair'}}],
 legs(S,p){const I=(x,y)=>[x+(p.x||0),y+(p.y||0)];if(!p.noChair)S.part('chair',I);S.part('low',I);},heads:H([420,420],UN),
 poses:{spoon:{plant:{N:1},back:[{k:'F',part:['spoon','armSpoon'],stiff:['spoon'],hide:(n,p)=>n==='spoon'&&p.spoon===false,after:(S,W,p)=>{if(p.spoon===false)S.poly([[820,519],[836,513],[858,516],[866,526],[858,540],[836,540],[822,532]],W,'#febb89');},...FS},{k:'F',part:'slSpoon',with:true,...FS,w:0}],front:[{k:'N',part:['kneeN','sleeveN'],...N}]},
  two:{plant:{N:1},back:[{k:'F',part:'armTwo',...FT},{k:'F',part:'slTwo',with:true,...FT,w:0}],front:[{k:'N',part:['kneeN','sleeveN'],...N}]}}});
const M=[[.9656,-.0023,14.02],[.0023,.9656,11.78]],m=(x,y)=>[M[0][0]*x+M[0][1]*y+M[0][2],M[1][0]*x+M[1][1]*y+M[1][2]];
const n={S:[280,550],E:[236,770],W:[238,930]},f={S:[545,520],E:[608,770],W:[626,920]};
const kevStand=()=>new Twin3({art:'kevstand',mid:440,sole:1662,hip:[430,880],top:480,breath:7,low:[],body:'torso',jaw:JAW,borrow:[{from:'kev',M,head:HEAD}],
 legs(S,p,W){S.part('low',W);},heads:H(m(420,420),[[[378,386],[500,440],[478,462],[467,512],[420,474],[378,430]],'#e29263']),
 poses:{hang:{back:[{k:'F',part:'hangF',...f},{k:'F',part:'slF',with:true,...f,w:0}],front:[{k:'N',part:['hangN','slN'],...n}]}}});
module.exports={kev,kevStand};
