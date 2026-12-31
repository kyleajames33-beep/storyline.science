// the hospital porter with both fists on a trolley (Episode 3, scene 12). parts: build_porter.py. pose push. the trolley has to be drawn by the scene: its bar runs through his fists, (530,740) and (805,735), drawn BEFORE him
// face.laugh 1: eyes squeezed shut with laughing (use with open .7 or more). laugh(t) from people/cleaner.js fits him too. p.step {A:[x,y,turn],B:[...]}: small moves of each leg
const {Person,sp,eyes,rot}=require('../rgtwin');
const A='porter',EE=eyes(A,{N:'N',F:'F'},{rest:.35,lw:5.6,rim:4,N:{flick:[-1,1,1,0],happy:[[381,146],[390,133],[403,129],[419,133]]},F:{flick:[-1,1,0,0],happy:[[322,177],[326,166],[334,161],[344,162]]}});
const porter=()=>new Person({art:A,mid:430,sole:1515,hip:[470,860],top:350,breath:7,low:[],body:'torso',
 legs(S,p,W){for(const [k,l,s,o] of[['B','legB','shoeB',[540,880]],['A','legA','shoeA',[400,880]]]){const [x,y,a]=(p.step||{})[k]||[0,0,0],T=(u,v)=>{const r=rot([u,v],o,a);return[r[0]+x+(p.x||0),r[1]+y+(p.y||0)];};S.part(s,T);S.part(l,T);}},
 heads:{side:{part:'head',neck:[450,300],neckTo:30,neckPart:'neck',under:[[[402,296],[450,268],[486,220],[506,290],[490,312],[480,320],[430,310]],'#e8a37c'],eyes:EE,brows:[['browN',[390,86],1],['browF',[317,117],-1]],mouth:{L:[346,229],R:[425,190],h:50,bow:24,lw:4.8,lip:'#d9916b'},
  before(S,W,f){const c='#cf8560',s=Math.max(0,f.smile??0);S.line(sp([[344,167],[335,174],[331,184],[334,193],[342,197],[351,199]]),W,4.6);S.line(sp([[376,130],[378,117],[388,111],[402,112]]),W,2.8,c);S.line(sp([[322,152],[325,142],[334,138],[342,142]]),W,2.8,c);if(s>.2){S.line(sp([[414,181],[426,183],[433,191]]),W,2.8,c);S.line(sp([[338,218],[336,226],[340,232]]),W,2.8,c);}if((f.laugh||0)>.5)S.line(sp([[380,154],[398,151],[416,143],[434,139]]),W,2.8,c);}}},
 poses:{push:{back:[{k:'F',part:'armF',S:[625,400],E:[690,590],W:[785,710],lim:{u:[-5,5],f:[-6,6]}}],front:[{k:'N',part:'armN',S:[330,400],E:[350,610],W:[480,720],lim:{u:[-5,5],f:[-6,6]}}]}}});
module.exports={porter};
