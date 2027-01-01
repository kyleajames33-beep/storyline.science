// Doctor Moala on her chair in the hall, facing LEFT, with the form, and with the pencil (Episode 4, scene 14). parts: build_moalaform.py (moala-formread.png and its twin moala-pencil.png)
// poses: read (the form in both hands; p.hold={x,y,a} moves form and hands together; p.draw=(S,W)=>{..} draws on the sheet, W takes the drawing's coordinates, sheet x 170..345, y 462..712) | pencil (far hand holds the pencil out, near hand on her knee; p.pencil:false: taken; p.arm.F={u,f} moves it)
// from read to pencil on a cut. looks: down (reads), up (looks at him, smiles). seat y 1000, soles y 1505, middle x 470. p.chair:false leaves the chair out
const {sp,rot}=require('./crewplus'),{MoalaSeat,LN}=require('./moaladesk');const LIP={up:'#b06a45',low:'#bb6e50',hu:8,hl:11};
const H={c:[255,590],k:.5},G={plant:true,grip:true};
const RF={k:'F',part:'readF',S:[385,500],E:[282,755],W:[176,672],...G},RN={k:'N',part:'readN',S:[698,515],E:[662,762],W:[402,688],...G};
const PF={k:'F',part:'penF',S:[404,492],E:[272,640],W:[206,588],stiff:['pen','penFf'],after:(S,W,p)=>{if(p.pencil===false)S.poly([[118,530],[186,530],[192,547],[118,547]],W,'#cb865a');}},PN={k:'N',part:'lapN',S:[700,515],E:[724,765],W:[566,842],plant:true};
const UN=[[[466,360],[560,306],[574,320],[590,380],[530,470],[484,440]],'#aa6542'];
const up={part:'headU',back:'pony',backTo:[320,430],neck:[548,345],neckTo:100,neckPart:'neck',under:UN,lidCol:'#bd7a50',
 eyes:{N:{k:'NU',pc:[437,237],pr:[7.8,12.4],pk:[14,7],iris:'#48271b',lw:7,rim:3.6,flick:[0,2,0,2]},F:{k:'FU',pc:[361,258],pr:[6.2,11.4],pk:[9,6],iris:'#48271b',lw:6.4,rim:3.4,flick:[-9,2,0,1]}},
 brows:[['browNU',[440,168],1],['browFU',[344,194],-1]],mouth:{L:[403,338],R:[481,306],h:34,bow:17,lw:4.8,pk:.34,lips:LIP},
 lines:[[[[428,216],[438,202],[453,197],[467,201]],2.8,LN],[[[345,236],[353,228],[364,227],[374,232]],2.8,LN],[[[476,303],[485,302],[490,308]],3.6,'#1a1512']]};
const down={part:'headD',back:'pony',backTo:[320,430],neck:[548,352],neckTo:100,neckPart:'neck',under:UN,lidCol:'#bd7a50',
 eyes:{N:{k:'ND',pc:[454,258],pr:[8.6,10.4],pk:[14,7],iris:'#48271b',lw:7,rim:3.6,flick:[0,2,3,-4]},F:{k:'FD',pc:[382,284],pr:[8,9.6],pk:[8,6],iris:'#48271b',lw:6.4,rim:3.4,flick:[-3,4,0,1]}},
 brows:[['browND',[432,182],1],['browFD',[358,247],-1]],mouth:{L:[417,355],R:[477,334],h:32,bow:15,lw:4.8,pk:.34,bend:4,lips:LIP},
 lines:[[[[431,232],[438,216],[452,207],[468,207]],2.8,LN],[[[352,266],[362,255],[376,254]],2.8,LN],[[[473,327],[478,331],[481,336]],3.4,'#1a1512']]};
class MoalaForm extends MoalaSeat{constructor(){super({art:'moalaform',mid:470,sole:1505,hip:[560,900],top:470,waist:[640,860],mu:1030,turn:{'down>up':[-6,-8,5]},heads:{down,up},
 poses:{read:{look:'down',hold:H,mid:[RF,RN,{obj:(S,W,p)=>{S.part('paper',W);S.line([[182,478],[206,497],[230,519]],W,3.6,'#dccdb8');S.line([[258,654],[292,677],[331,697]],W,3.6,'#dccdb8');if(p.draw)p.draw(S,W);}}],front:[{...RF,part:'readFt',with:true},{...RN,part:'readNt',with:true}]},
  pencil:{look:'up',mid:[PF,PN],front:[{...PF,after:null,part:['pen','penFf'],with:true,hide:(n,p)=>n==='pen'&&p.pencil===false}]}}});}}
const moalaForm=()=>new MoalaForm();
module.exports={moalaForm,MoalaForm};
