"""Episode 1, scene 3: his office"""
import json;from ep1 import *;import ep1
from PIL import Image,ImageDraw,ImageFont
A2='/home/claude/w/ep1d/aud2/';_O=json.load(open(A2+'lines.json'))
def ln(f,i,t):q=_O[f][i];return(f,q['a'],q['b'],t)
LN=[('jay',*ln('jay1a',0,3.0)),('semm',*ln('semm1b',0,5.7)),('des',*ln('des1b',0,11.75)),('semm',*ln('semm1b',1,14.45)),('semm',*ln('semm1b',2,16.35)),('jay',*ln('jay1b',1,23.2)),('semm',*ln('semm1b',3,25.45)),
    ('priest',*ln('priestb',0,29.35)),('jay',*ln('jay1b',2,33.9)),('semm',*ln('semm1b',4,35.35)),('jay',*ln('jay1b',3,36.8)),('semm',*ln('semm1b',5,40.75)),('jay',*ln('jay1b',4,42.1)),('jay',*ln('jay1b',5,47.0)),('semm',*ln('semm1b',6,49.3))]
END=57.2;_E2={}
def mo(who,T):
    T=math.floor(T*12)/12+1/48
    for w,f,a,b,t in LN:
        if w==who and t<=T<t+b-a:
            if f not in _E2:_E2[f]=env(A2+f+'.mp3')
            e=_E2[f];i=int((T-t+a)*24);v=max(e[min(i,len(e)-1)],e[min(i+1,len(e)-1)]);return who+'open' if v>.62 else(who+'half' if v>.16 else None)
    return None
IN=dict(side=1,k=.75,spread=1.,amb=(.74,.70,.68),keyc=(.22,.42,.56),rim=.55,rimc=(110,175,235))
# ------------------------------------------------ the wall: every idea he has already crossed out
_bg=cv2.imread(CUT+'bg-office.png')
def write(im,items,x,y,dy,size):
    """items: (text, crossed). written straight on the paper, pressed in by hand"""
    F=ImageFont.truetype('/home/claude/w/depth/font/homemade-apple.ttf',size);L=Image.new('L',(im.shape[1],im.shape[0]),0);d=ImageDraw.Draw(L);r=np.random.default_rng(4);S=np.zeros(im.shape[:2],np.uint8)
    for i,(t,c) in enumerate(items):
        xx=x+int(r.integers(-8,9));yy=y+i*dy+int(r.integers(-3,4));d.text((xx,yy),t,font=F,fill=235);bb=d.textbbox((xx,yy),t,font=F)
        if c:
            ym=(bb[1]+bb[3])//2+4;P=np.array([(bb[0]-16+k*(bb[2]-bb[0]+36)/14,ym+r.normal(0,3)-k*.8) for k in range(15)],np.int32);cv2.polylines(S,[P],False,255,7,cv2.LINE_AA);cv2.polylines(S,[P+np.array([3,9])],False,170,4,cv2.LINE_AA)
    a=np.array(L)[...,None]/255.;s=S[...,None]/255.;o=im*(1-a*.88)+np.array([38,34,44])*a*.88;return(o*(1-s*.85)+np.array([40,38,120])*s*.85).astype(np.uint8)
ITEMS=[('Food',1),('Crowding',1),('Bad air',1),('Lying on their backs',1),('The bell',1)]
_w1=write(_bg,ITEMS,1475,545,136,100);_w2=write(_bg,ITEMS+[('Tiny living things',0)],1475,528,117,94)
cv2.imwrite(CUT+'bg-officeA.png',_w1);cv2.imwrite(CUT+'bg-officeB.png',_w2)
OFA=Room('officeA',(1018,553),-1.61,1.546,1.365,4.06);OFB=Room('officeB',(1018,553),-1.61,1.546,1.365,4.06)
def lampglow(d,cam,t,R=OFA,a=.22):
    x,y=R.P((1555-1018)/1300*3.0,(620-553)/1300*3.0,3.0,cam);s=R.k(3.0,cam)/430;return glow(d,x,y,360*s,a*flick(t),(90,175,255))
# ------------------------------------------------ people
OG=Cast('office3',IN,dict(jay=((410,415,118,98),(488,447),14),semm=((872,345,138,98),(926,375),17),des=((1432,374,134,102),(1490,402),17)),
  dict(jay=[(451,375,23,19,480,390),(514,375,16,20,480,390)],semm=[(885,279,18,15,905,300),(954,281,25,18,905,300)],des=[(1462,303,18,19,1496,292),(1529,306,21,20,1496,292)]))
OG.look('jayaway',[(451,375,19,15),(514,375,12,16)],-.9,.05,IN,lid=.10,skin=(82,132,212));OG.look('semmaway',[(885,279,14,12),(954,281,20,14)],-.95,.0,IN,lid=.20,skin=(150,190,245));OG.look('desaway',[(1462,303,14,15),(1529,306,17,16)],-1.,.0,IN,lid=.04,skin=(120,170,250))
_l=lambda a,b:lay(OG.g,a,b)
OJ=Skin(_l(0,640),[((420,1075),(420,900)),((435,850),(440,520)),((455,440),(440,230)),((330,720),(590,690)),((350,560),(330,690))],sig=52,step=22)
OS_=Skin(_l(640,1235),[((960,1075),(960,840)),((955,790),(955,470)),((945,370),(970,130)),((700,520),(850,430)),((870,360),(850,420)),((1170,690),(1130,930))],sig=54,step=22)
OD_=Skin(_l(1235,1920),[((1530,1075),(1530,920)),((1525,870),(1530,500)),((1500,420),(1540,130)),((1350,190),(1730,300)),((1395,670),(1350,600)),((1290,500),(1390,480)),((1740,640),(1620,760))],sig=54,step=22)
def trio(d,T,M,bl=((),(),()),who='jsd',turn=0,keys=(),des=0,semm=0,jay=0,chew=False):
    n=lambda f,p=0:math.sin(T*f+p);ks=[mo('jay',T),mo('semm',T),mo('des',T) or('deschew' if chew and int(T*3.2)%2 else None),blink('jay',T,bl[0]),blink('semm',T,bl[1]),blink('des',T,bl[2]),*keys];im=OG.im(ks);tk=lambda w:1.3*math.sin(T*2.7) if mo(w,T) else 0
    if 'j' in who:
        t=rot((430,900),.6*n(1.6));h=rot((455,455),1.2*n(1.15)+tk('jay')+jay-3*turn,t[0]@np.array([455,455])+t[1]);d=over(d,OJ.draw([ID_,t,h,t,t],M,im))
    if 's' in who:
        t=rot((955,860),.5*n(1.4,1));h=rot((950,390),1.*n(1.05,2)+tk('semm')+semm-3*turn,t[0]@np.array([950,390])+t[1]);rub=rot((860,395),2.2*n(2.6)*(.4+.6*abs(n(.5))),h[0]@np.array([860,395])+h[1]);d=over(d,OS_.draw([ID_,t,h,rub,h,rot((1180,560),1.2*n(1.4),t[0]@np.array([1180,560])+t[1])],M,im))
    if 'd' in who:
        t=rot((1525,920),.6*n(1.5,.5));h=rot((1520,440),1.3*n(1.1,.7)+tk('des')+des-3*turn,t[0]@np.array([1520,440])+t[1]);a=rot((1400,670),1.8*n(1.5,.3),t[0]@np.array([1400,670])+t[1]);d=over(d,OD_.draw([ID_,t,h,h,a,a,t],M,im))
    return d
sc_=lambda s,cx,cy,X=960,Y=540:np.array([[s,0,X-cx*s],[0,s,Y-cy*s]],float)
def roomB(T,k,b=4.5,cam=None,dark=.84):
    cam=cam or(-.10+.05*k,.0,.55+.10*k,1.06,960,560);d=OFA.draw(cam,b=b,dark=dark);return lampglow(d,cam,T)
# 1 the list
def c1(t):
    k=ez(t,-.3,4.6);cam=(mx(-.05,0,k),mx(0,-.27,k),mx(.0,1.55,k),1.,mx(1018,985,k),mx(553,545,k));d=OFA.draw(cam,b=.5,dark=.94);d=lampglow(d,cam,t);d=motes(d,t,.5,26,5);return finish(d,t)
BL=((8.1,12.6,24.9),(5.4,10.4,14.2,21.3,25.2),(13.9,24.4))
def c2(t0,s0,cx,cy,who='jsd',dur=8.,**k_):
    def f(t):
        T=t+t0;k=ez(t,-.5,dur);s=s0*(1+.045*k);d=roomB(T,k,cam=(-.10+.05*k+(cx-960)/2600,0,.55+.10*k+(s0-1)*.9,1.06,960,560),b=4+3*(s0-1));kw={a:(v(T) if callable(v) else v) for a,v in k_.items()};d=trio(d,T,sc_(s,cx,cy),BL,who,chew=11.2>T or T>22.9,**kw);d=motes(d,T,.4,18,8);return finish(d,t)
    return f
# the priest and his bell
def nobell(im):
    o=im.copy();P=np.array([(486,622),(520,614),(536,650),(556,716),(560,732),(505,734),(494,690)],np.int32);Q=np.array([(540,826),(610,826),(640,800),(664,850),(706,868),(735,900),(738,960),(722,1034),(640,1044),(600,1032),(516,1026),(508,1000),(528,930),(526,850)],np.int32);m=np.zeros(o.shape[:2],np.uint8);cv2.fillPoly(m,[P,Q],255);b,g,r=[o[...,i].astype(int) for i in range(3)];skin=(r>170)&(b>r*.52)&(b<r*.82);skin=cv2.morphologyEx(skin.astype(np.uint8),cv2.MORPH_OPEN,np.ones((5,5),np.uint8));skin=cv2.dilate(skin,np.ones((11,11),np.uint8));skin[852:]=0;m[skin>0]=0;0;gold=((r>105)&(b<r*.56)&(g>r*.55)).astype(np.uint8);z_=np.zeros_like(m);cv2.rectangle(z_,(490,600),(720,1050),255,-1);gold=cv2.dilate(gold,np.ones((9,9),np.uint8));o[m>0]=(56,58,60,255);cv2.fillPoly(o,[np.array([(528,838),(560,850),(616,842),(625,870),(520,880)],np.int32)],(56,58,60,255));cv2.polylines(o,[np.array([(606,1034),(650,1046),(700,1042),(724,1032),(742,1000),(748,960)],np.int32)],False,(20,20,24,255),9,cv2.LINE_AA);cv2.polylines(o,[np.array([(560,840),(548,900),(540,960),(534,1024)],np.int32)],False,(20,20,24,255),6,cv2.LINE_AA);return o
PRG=dict(side=-1,k=.8,spread=1.,amb=(.60,.56,.55),keyc=(.42,.50,.56),rim=.9,rimc=(170,200,215));_pr=rd('priest');_h=np.zeros(_pr.shape[:2],np.uint8);cv2.rectangle(_h,(610,790),(680,905),255,-1);_pr[(_h>0)&(_pr[...,:3].min(2)>205)]=(40,42,44,255);PRI=pmul(grade(_pr,**PRG));_nb=nobell(_pr);_yy,_xx=np.mgrid[0:_pr.shape[0],0:_pr.shape[1]].astype(np.float32)
_mg=np.exp(-((_xx-680)/52)**2-((_yy-496)/40)**2);PRN=pmul(grade(_nb,**PRG));_mo=_nb.copy();cv2.ellipse(_mo,(672,499),(27,17),0,0,360,(30,26,60,255),-1,cv2.LINE_AA);cv2.ellipse(_mo,(672,499),(27,17),0,0,360,(16,16,24,255),4,cv2.LINE_AA);PRO=pmul(grade(_mo,**PRG))
_PB=[((560,1900),(560,1250)),((560,1100),(520,620)),((640,480),(620,170)),((400,300),(850,200)),((560,700),(580,980)),((250,900),(450,850))]
PRs=Skin(grade(_pr,**PRG),_PB,sig=80,step=34);PRn=Skin(grade(_nb,**PRG),_PB,sig=80,step=34)
def priest(d,T,x,y,s,ph,ring=0,bell=True,im=None,nod=0):
    b=abs(math.sin(ph*math.pi));sw=math.sin(ph*math.pi);t=rot((560,1250),2.2*sw,(560+10*sw,1250-26*b));h=rot((620,540),-1.6*sw+nod,t[0]@np.array([620,540])+t[1]);r=rot((560,760),19*ring,t[0]@np.array([560,760])+t[1]);lg=rot((560,1700),-1.5*sw,(560,1700-18*b));return over(d,(PRs if bell else PRn).draw([lg,t,h,h,r,t],np.array([[s,0,x-620*s],[0,s,y-540*s]],float),im))
def c3(t):
    """what he means: the ward at night, a black hat, a bell"""
    T=t+16.;k=t/3.6;cam=(-.55+.62*k,-.12,3.2+.35*k,1.05,960,560);d=HALL.draw(cam,b=5,dark=.46);d=cv2.multiply(d,np.full_like(d,1),scale=1) if 0 else d;d=cv2.merge([cv2.convertScaleAbs(d[...,0],alpha=1.18),d[...,1],cv2.convertScaleAbs(d[...,2],alpha=.80)]);d=glow(d,1500,330,620,.16*flick(t),(90,170,255));ph=t/.62;rg=math.sin(t*2*math.pi/.62)*(1 if t>.2 else 0)
    d=priest(d,T,mx(690,1010,k),430,.94,ph,ring=rg);d=fog(d,t,.25,800);return finish(d,t,max(1-ez(t,0,.18),0)*.6)
# ding
_DZ=2.35;_dp=lambda P:np.array([((x*1.4545-430)*_DZ+960,(y*1.4545-470)*_DZ+540) for x,y in P])
_DW=cv2.warpAffine(_w1,np.array([[_DZ/2,0,960-430*_DZ],[0,_DZ/2,540-470*_DZ]],float),(W,H),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE);_dm=np.zeros((H,W),np.uint8);cv2.fillPoly(_dm,[np.round(_dp([(151,133),(238,181),(238,633),(151,701)])).astype(np.int32)],255,cv2.LINE_AA);_dm4=cv2.merge([_dm]*4)
def c4(t):
    T=t+27.0;d=cv2.convertScaleAbs(_DW,alpha=.92);a,b=ez(t,.25,1.75),ez(t,3.15,1.2);x0=float(_dp([(194,300)])[0,0]);x=mx(x0-560,x0-8,min(1,t/1.9) if t<1.9 else 1)+mx(0,620,max(0,(t-3.2)/1.2) if t>3.2 else 0);wk=t<1.9 or t>3.2;ph=(t/.62 if t<1.9 else 1.9/.62+(max(0,t-3.2))/.62) if wk else round(1.9/.62);L=np.zeros((H,W,4),np.uint8)
    # draw him on his own layer, then only what the doorway shows
    c=np.zeros((H,W,3),np.uint8);B=priest(d.copy(),T,x,385,.74,ph,ring=1.2*math.sin((t-2.35)*2*math.pi/.30)*(2.35<t<2.95),bell=False,im=PRO if mo('priest',T) else None)
    m=_dm[...,None].astype(np.uint16);d=((B*m+d*(255-m))//255).astype(np.uint8);d=motes(d,T,.4,16,3);z=1+.02*ez(t,0,4.4);d=cv2.warpAffine(d,np.float32([[z,0,960-960*z],[0,z,540-540*z]]),(W,H));return finish(d,t)
# microscope
MG=Cast('scope',IN,dict(jay=((640,700,112,94),(705,743),15),semm=((1380,342,138,98),(1434,375),17)),dict(jay=[(769,684,17,19,740,694)],semm=[(1401,279,18,15,1425,300),(1472,279,25,18,1425,300)]))
_mk=np.zeros(MG.g.shape[:2],np.uint8);cv2.fillPoly(_mk,[np.array([(0,948),(1920,948),(1920,1080),(0,1080)],np.int32)],255);cv2.fillPoly(_mk,[np.array([(742,762),(775,742),(772,712),(800,668),(840,660),(925,410),(1030,440),(1030,1010),(720,1010),(720,930),(800,930),(745,890),(748,840),(800,800)],np.int32)],255,cv2.LINE_AA)
def ml(inv,a=0,b=1920):o=lay(MG.g,a,b);o[...,3]=cv2.min(o[...,3],255-_mk if inv else _mk);return o
MJ=Skin(ml(True,0,900),[((480,940),(520,760)),((690,700),(700,520)),((340,900),(420,760))],sig=60,step=22);MS_=Skin(ml(True,1100,1920),[((1480,1080),(1480,900)),((1480,860),(1480,460)),((1450,370),(1490,130)),((1440,830),(1420,880))],sig=54,step=22);MT=ml(False);MTp=pmul(MT)
def cutm(im):o=im.copy();q=(_mk>127);o[q]=0;return o
def c5(t):
    T=t+43.7;k=ez(t,-.4,7);s=1.02+.05*k;M=sc_(s,960-20*k,540-10*k);d=roomB(T,k,cam=(.12,.02,.75+.08*k,1.06,960,540),b=6);n=lambda f,p=0:math.sin(T*f+p);im=cutm(MG.im([mo('jay',T),mo('semm',T),blink('semm',T,(45.0,46.2,48.55)),blink('jay',T,(46.0,46.35))]))
    q=ez(t,4.45,.5);t1=rot((1480,940),.4*n(1.4));h1=rot((1450,390),.8*n(1.1)+3.2*ez(t,1.2,.6)-2*q,t1[0]@np.array([1450,390])+t1[1]);d=over(d,MS_.draw([ID_,t1,h1,t1],M,im));t2=rot((480,948),.35*n(1.7));h2=rot((640,820),.7*n(1.5)+1.1*math.sin(T*2.7)*(mo('jay',T) is not None),t2[0]@np.array([640,820])+t2[1]);d=over(d,MJ.draw([t2,h2,t2],M,im));d=over(d,cv2.warpAffine(MTp,M,(W,H),flags=cv2.INTER_AREA if s<1 else cv2.INTER_LINEAR));d=motes(d,T,.4,18,9);return finish(d,t)
# the bottom line, and the photo
_vf=np.zeros((H,W,4),np.uint8)
for (x,y,a,b) in((170,120,1,1),(1750,120,-1,1),(170,960,1,-1),(1750,960,-1,-1)):cv2.polylines(_vf,[np.array([(x+90*a,y),(x,y),(x,y+90*b)],np.int32)],False,(245,245,245,235),7,cv2.LINE_AA)
cv2.circle(_vf,(960,985),44,(250,250,250,240),7,cv2.LINE_AA);cv2.circle(_vf,(960,985),32,(250,250,250,240),-1,cv2.LINE_AA);_vf=pmul(_vf)
def c6(t):
    T=t+50.7;k=ez(t,.25,1.6);cam=(-.10+.06*k,mx(-.52,-.09,k),2.45+.12*k,1.,960,540);ph=t>3.9
    if ph:t_=4.75;k=1.;cam=(-.02,-.30,1.60,1.,960,540)
    d=OFB.draw(cam,b=.4,dark=.96);d=lampglow(d,cam,T,OFB,.18)
    if ph:
        sh=4.95
        if t>=sh:d=OFB.draw((-.02,-.30,1.60,1.,960,540),b=.4,dark=.96)
        j=1.5*math.sin(t*5)*(t<sh);d=cv2.warpAffine(d,np.float32([[1,0,j],[0,1,1.2*math.sin(t*6.3)*(t<sh)]]),(W,H),borderMode=cv2.BORDER_REPLICATE);d=over(d,_vf)
        f=max(0,1-abs(t-sh)/.09) if t<sh else max(0,1-(t-sh)/.28);d=cv2.addWeighted(d,1-f,np.full_like(d,250),f,0)
    else:d=motes(d,T,.4,16,2)
    return finish(d,t) if not ph else d
aw=lambda T:['jayaway','semmaway','desaway'] if T>31.35 else []
S3=[(0,3.6,c1),(3.6,7.8,c2(3.6,1.,960,540)),(11.4,4.6,c2(11.4,1.34,1240,450,'sd',7,des=lambda T:-2*ez(T,11.5,.4),semm=lambda T:3*ez(T,14.2,.4))),(16.,3.55,c3),(19.55,3.4,c2(19.55,1.62,990,400,'s',5,semm=lambda T:-2*ez(T,20.,.6))),(22.95,4.05,c2(22.95,1.08,900,520,'jsd',6)),(27.,4.4,c4),(31.4,2.1,c2(31.4,1.,960,540,'jsd',4,keys=aw,turn=lambda T:ez(T,31.3,.3))),(33.5,10.2,c2(33.5,1.42,700,440,'js',11,jay=lambda T:2*ez(T,36.7,.4),semm=lambda T:-3*ez(T,35.2,.3)+2*ez(T,40.6,.4))),(43.7,7.,c5),(50.7,6.5,c6)]
def frame(T):
    for a,n,f in S3:
        if T<a+n-1e-6:return f(T-a)
    return c6(6.45)
