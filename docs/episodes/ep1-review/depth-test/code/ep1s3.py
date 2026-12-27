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
def said(w,T):
    """0..1 while somebody has the floor. the head follows the sentence, never the gaps between words"""
    return max([ez(T,t-.05,.3)*(1-ez(T,t+b-a-.1,.35)) for q,f,a,b,t in LN if q==w and t-.1<T<t+b-a+.4] or [0])
IN=dict(fit=dict(L=(1,-.35),lit=(.83,.90,.94),shade=(.62,.62,.64),width=26))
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
_w1=write(_bg,ITEMS,1475,545,136,100);_w2=write(_bg,ITEMS+[('Tiny living things',0)],1475,518,107,86)
import os as _os
def _wr(p,i):q=p[:-4]+f'.{_os.getpid()}.png';cv2.imwrite(q,i);_os.replace(q,p)
_wr(CUT+'bg-officeA.png',_w1);_wr(CUT+'bg-officeB.png',_w2)
OFA=Room('officeA',(1018,553),-1.61,1.546,1.365,4.06);OFB=Room('officeB',(1018,553),-1.61,1.546,1.365,4.06)
def lampglow(d,cam,t,R=OFA,a=.22):
    return d   # the pool of light is drawn on the wall now
    x,y=R.P((1555-1018)/1300*3.0,(620-553)/1300*3.0,3.0,cam);s=R.k(3.0,cam)/430;return glow(d,x,y,360*s,a*flick(t),(90,175,255))
# ------------------------------------------------ people
OG=Cast('office3',IN,dict(jay=((410,415,118,98),(488,447),14),semm=((872,345,138,98),(926,375),17),des=((1432,374,134,102),(1490,402),17)),
  dict(jay=[(451,375,23,19,480,390),(514,375,16,20,480,390)],semm=[(885,279,18,15,905,300),(954,281,25,18,905,300)],des=[(1462,303,18,19,1496,292),(1529,306,21,20,1496,292)]))
import expr;_JP=[(461,377.5,8,11.5),(519.5,377,7.5,10.5)];OG.drawn('jayaway',expr.slide(OG.raw,_JP,(-15,-11),0),IN);OG.drawn('jaymid',expr.slide(OG.raw,_JP,(-8,-6),0),IN);OG.drawn('jaylow',expr.slide(OG.raw,_JP,(-1,-1),4.5),IN)
OG.look('semmaway',[(885,279,14,12),(954,281,20,14)],-.95,.0,IN,lid=.20,skin=(150,190,245));OG.look('desaway',[(1462,303,14,15),(1529,306,17,16)],-1.,.0,IN,lid=.04,skin=(120,170,250))
_l=lambda a,b:lay(OG.g,a,b)
OJ=Skin(_l(0,640),[((420,1075),(420,900)),((435,850),(440,520)),((455,440),(440,230)),((330,720),(590,690)),((350,560),(330,690))],sig=52,step=22)
OS_=Skin(_l(640,1235),[((960,1075),(960,840)),((955,790),(955,470)),((945,370),(970,130)),((700,520),(850,430)),((870,360),(850,420)),((1170,690),(1130,930))],sig=54,step=22)
OD_=Skin(_l(1235,1920),[((1530,1075),(1530,920)),((1525,870),(1530,500)),((1500,420),(1540,130)),((1350,190),(1730,300)),((1395,670),(1350,600)),((1290,500),(1390,480)),((1740,640),(1620,760))],sig=54,step=22)
def trio(d,T,M,bl=((),(),()),who='jsd',turn=0,keys=(),des=0,semm=0,jay=0,chew=False,darm=0):
    n=lambda f,p=0:math.sin(T*f+p);ks=[mo('jay',T),mo('semm',T),mo('des',T) or('deschew' if chew and int(T*3.2)%2 else None),blink('jay',T,bl[0]),blink('semm',T,bl[1]),blink('des',T,bl[2]),*keys];im=OG.im(ks);tk=lambda w:1.3*math.sin(T*2.7)*said(w,T)
    if 'j' in who:
        t=rot((430,900),.6*n(1.6));h=rot((455,455),1.2*n(1.15)+tk('jay')+jay-3*turn,t[0]@np.array([455,455])+t[1]);d=over(d,OJ.draw([ID_,t,h,t,t],M,im))
    if 's' in who:
        t=rot((955,860),.5*n(1.4,1));h=rot((950,390),1.*n(1.05,2)+tk('semm')+semm-3*turn,t[0]@np.array([950,390])+t[1]);rub=rot((860,395),2.2*n(2.6)*(.4+.6*abs(n(.5))),h[0]@np.array([860,395])+h[1]);d=over(d,OS_.draw([ID_,t,h,rub,h,rot((1180,560),1.2*n(1.4),t[0]@np.array([1180,560])+t[1])],M,im))
    if 'd' in who:
        t=rot((1525,920),.6*n(1.5,.5));h=rot((1520,440),1.3*n(1.1,.7)+tk('des')+des-3*turn,t[0]@np.array([1520,440])+t[1]);a=rot((1400,670),1.8*n(1.5,.3),t[0]@np.array([1400,670])+t[1]);a=(a[0],a[1]) ;f_=rot((1400,690),9.6*darm,a[0]@np.array([1400,690.])+a[1]+darm*np.array([-11,-14.]));d=over(d,OD_.draw([ID_,t,h,h,f_ if darm else a,(a[0],a[1]+darm*np.array([19.,-41.])),t],M,im))
    return d
# second set of poses: his hands up, his palms, that sandwich
OH=Cast('officeh',IN,dict(jay=((410,416,118,98),(488,448,),14),semm=((894,352,116,94),(930,380),17),des=((1431,374,134,102),(1489,402),17)),
  dict(jay=[(451,375,23,19,480,390),(514,375,16,20,480,390)],semm=[(885,289,19,14,908,306),(950,287,24,15,908,306)],des=[(1460,306,17,13,1496,296),(1528,309,20,14,1496,296)]))
_HP=[(886,293,6.8,7),(944,290.5,7,7.5)];_hs=lambda n,a,b:OH.drawn(n,expr.slide(OH.raw,_HP,a,b),IN);_hs('semmjay',(-2,-2),(-4,-4));_hs('semmdown',(1,2),0);_hs('semmside',(8,17),(-4,-3))
OG.face('jaysmile',[('ends',485,447,26,18,-12),('up',446,338,34,15,5),('up',521,340,20,15,5)],IN)
def _who(x,y):
    """one whole person out of the drawing, by what is joined to them"""
    n,l=cv2.connectedComponents((OH.g[...,3]>8).astype(np.uint8));o=OH.g.copy();o[l!=l[y,x]]=0;return o
def _only(o,x0,x1,y0,y1):o=o.copy();o[y0:y1,x0:x1]=0;return o
HJ=Skin(_who(440,700),[((420,1075),(420,900)),((440,860),(445,520)),((455,440),(440,230)),((300,640),(290,725)),((300,735),(420,690)),((430,680),(400,560)),((560,640),(570,720)),((585,715),(625,660)),((640,650),(655,560))],sig=30,step=16)
HS=Skin(_who(960,600),[((960,1075),(960,840)),((965,790),(965,470)),((945,380),(970,130)),((860,520),(830,680)),((790,690),(690,740)),((1150,520),(1170,690)),((1090,700),(960,780))],sig=36,step=18)
HD=Skin(_who(1530,700),[((1530,1075),(1530,920)),((1525,870),(1530,500)),((1500,420),(1540,130)),((1350,190),(1730,300)),((1420,600),(1355,670)),((1340,650),(1310,520)),((1300,470),(1400,430)),((1740,640),(1620,760))],sig=44,step=20)
def bit(T,t0,a=.25,h=1.,c=.35):return ez(T,t0,a)*(1-ez(T,t0+a+h,c))
def hands3(d,T,M,bl=((),(),()),who='jsd',jy=0,sm=0,ds=0,keys=(),rise=0,srise=0,give=0,them=0,us=0,bitey=0):
    """jay shows his hands: a small push, then turns them. semm brings his own up to look. des eyes the sandwich"""
    n=lambda f,p=0:math.sin(T*f+p);im=OH.im([mo('jay',T),mo('semm',T),mo('des',T),blink('jay',T,bl[0]),blink('semm',T,bl[1]),blink('des',T,bl[2]),*keys]);tk=lambda w:1.2*math.sin(T*2.7)*said(w,T)
    if 'j' in who:
        t=rot((430,900),.6*n(1.6));h=rot((455,455),1.1*n(1.15)+tk('jay')+1.5*jy,t[0]@np.array([455,455.])+t[1]);p=lambda q:t[0]@np.array(q,float)+t[1];w=5*math.sin(T*8.5)*jy;dn=np.array([0,250*rise])
        ul=rot((300,600),-3*jy,p((300,600)));eL=ul[0]@np.array([292,730.])+ul[1]+dn*.35;fl=rot((292,730),-5*jy+.4*w-38*rise,eL);wl=fl[0]@np.array([430,690.])+fl[1];hl=rot((430,690),-5*jy+1.3*w,wl)
        ur=rot((560,600),3*jy,p((560,600)));eR=ur[0]@np.array([575,722.])+ur[1]+dn*.35;fr=rot((575,722),5*jy-.4*w+38*rise,eR);wr=fr[0]@np.array([628,660.])+fr[1];hr=rot((628,660),5*jy-1.3*w,wr);d=over(d,HJ.draw([ID_,t,h,ul,fl,hl,ur,fr,hr],M,im))
    if 's' in who:
        t=rot((960,860),.5*n(1.4,1));h=rot((950,390),.9*n(1.05,2)+tk('semm')-3.*sm,t[0]@np.array([950,390.])+t[1]);p=lambda q:t[0]@np.array(q,float)+t[1];dn=1-sm;lo=np.array([0,210.*srise]);ua=rot((860,540),-2*dn+7*give+5*them,p((860,540)));wa=ua[0]@np.array([800,694.])+ua[1]+lo;ha=rot((800,694),(-7+1.2*n(2.3))*dn+4*sm*n(1.9)+15*give+13*them-20*srise,wa);ub=rot((1150,540),2*dn-1.2*us,p((1150,540)));wb=ub[0]@np.array([1090,705.])+ub[1]+lo;hb=rot((1090,705),(6-1.2*n(2.1,.7))*dn-4*sm*n(1.7,1)-7*us+16*srise,wb);d=over(d,HS.draw([ID_,t,h,ua,ha,ub,hb],M,im))
    if 'd' in who:
        t=rot((1525,920),.5*n(1.5,.5));h=rot((1520,440),1.*n(1.1,.7)+tk('des')-3.5*ds,t[0]@np.array([1520,440.])+t[1]);p=lambda q:t[0]@np.array(q,float)+t[1];u=rot((1420,600),-1.5*ds,p((1420,600)));e=u[0]@np.array([1352,668.])+u[1];f=rot((1352,668),2.5*ds+.8*n(1.6)+bitey,e);w=f[0]@np.array([1312,535.])+f[1];sd=rot((1312,535),6*math.sin(T*2.4)*ds,w);d=over(d,HD.draw([ID_,t,h,h,u,f,sd,t],M,im))
    return d
def c2h(t0,s0,cx,cy,who='jsd',dur=5.,X=960,Y=540,**k_):
    def f(t):
        T=t+t0;k=ez(t,-.5,dur);s=s0*(1+.04*k);d=roomB(T,k,cam=(-.10+.05*k+(cx-960)/2600,0,.55+.10*k+(s0-1)*.9,1.06,960,560));kw={a:(v(T) if callable(v) else v) for a,v in k_.items()};d=hands3(d,T,sc_(s,cx,cy,X,Y),BLH,who,**kw);d=motes(d,T,.4,18,8);return finish(d,t)
    return f
BLH=((37.9,42.0),(39.6,42.75),(40.3,42.9))
sc_=lambda s,cx,cy,X=960,Y=540:np.array([[s,0,X-cx*s],[0,s,Y-cy*s]],float)
def roomB(T,k,b=4.5,cam=None,dark=.88):
    b=0
    cam=cam or(-.10+.05*k,.0,.55+.10*k,1.06,960,560);d=OFA.draw(cam,b=b,dark=dark);return lampglow(d,cam,T)
# 1 the list
def c1(t):
    k=ez(t,-.3,4.6);cam=(mx(-.05,0,k),mx(0,-.27,k),mx(.0,1.55,k),1.,mx(1018,985,k),mx(553,545,k));d=OFA.draw(cam,b=.5,dark=.94);d=lampglow(d,cam,t);d=motes(d,t,.5,26,5);return finish(d,t)
BL=((8.1,12.6,24.95),(5.4,10.4,14.2,21.3,24.75),(13.9,24.4))
def c2(t0,s0,cx,cy,who='jsd',dur=8.,**k_):
    def f(t):
        T=t+t0;k=ez(t,-.5,dur);s=s0*(1+.045*k);d=roomB(T,k,cam=(-.10+.05*k+(cx-960)/2600,0,.55+.10*k+(s0-1)*.9,1.06,960,560),b=4+3*(s0-1));kw={a:(v(T) if callable(v) else v) for a,v in k_.items()};d=trio(d,T,sc_(s,cx,cy),BL,who,chew=11.2>T or T>22.9,**kw);d=motes(d,T,.4,18,8);return finish(d,t)
    return f
# the priest and his bell
def nobell(im):
    o=im.copy();P=np.array([(486,622),(520,614),(536,650),(556,716),(560,732),(505,734),(494,690)],np.int32);Q=np.array([(540,826),(610,826),(640,800),(664,850),(706,868),(735,900),(738,960),(722,1034),(640,1044),(600,1032),(516,1026),(508,1000),(528,930),(526,850)],np.int32);m=np.zeros(o.shape[:2],np.uint8);cv2.fillPoly(m,[P,Q],255);b,g,r=[o[...,i].astype(int) for i in range(3)];skin=(r>170)&(b>r*.52)&(b<r*.82);skin=cv2.morphologyEx(skin.astype(np.uint8),cv2.MORPH_OPEN,np.ones((5,5),np.uint8));skin=cv2.dilate(skin,np.ones((11,11),np.uint8));skin[852:]=0;m[skin>0]=0;0;gold=((r>105)&(b<r*.56)&(g>r*.55)).astype(np.uint8);z_=np.zeros_like(m);cv2.rectangle(z_,(490,600),(720,1050),255,-1);gold=cv2.dilate(gold,np.ones((9,9),np.uint8));o[m>0]=(56,58,60,255);cv2.fillPoly(o,[np.array([(528,838),(560,850),(616,842),(625,870),(520,880)],np.int32)],(56,58,60,255));cv2.polylines(o,[np.array([(606,1034),(650,1046),(700,1042),(724,1032),(742,1000),(748,960)],np.int32)],False,(20,20,24,255),9,cv2.LINE_AA);cv2.polylines(o,[np.array([(560,840),(548,900),(540,960),(534,1024)],np.int32)],False,(20,20,24,255),6,cv2.LINE_AA);return o
PRG=dict(fit=dict(lit=(.80,.82,.82),shade=(.56,.55,.55)));_pr=rd('priest');_h=np.zeros(_pr.shape[:2],np.uint8);cv2.rectangle(_h,(610,790),(680,905),255,-1);_pr[(_h>0)&(_pr[...,:3].min(2)>205)]=(40,42,44,255);PRI=pmul(grade(_pr,**PRG));_nb=nobell(_pr);_yy,_xx=np.mgrid[0:_pr.shape[0],0:_pr.shape[1]].astype(np.float32)
_mg=np.exp(-((_xx-680)/52)**2-((_yy-496)/40)**2);PRN=pmul(grade(_nb,**PRG));_mo=_nb.copy();cv2.ellipse(_mo,(672,499),(27,17),0,0,360,(30,26,60,255),-1,cv2.LINE_AA);cv2.ellipse(_mo,(672,499),(27,17),0,0,360,(16,16,24,255),4,cv2.LINE_AA);PRO=pmul(grade(_mo,**PRG))
_PB=[((560,1900),(560,1250)),((560,1100),(520,620)),((640,480),(620,170)),((400,300),(850,200)),((560,700),(580,980)),((250,900),(450,850))]
PRs=Skin(grade(_pr,**PRG),_PB,sig=80,step=34);PRn=Skin(grade(_nb,**PRG),_PB,sig=80,step=34)
def priest(d,T,x,y,s,ph,ring=0,bell=True,im=None,nod=0):
    b=abs(math.sin(ph*math.pi));sw=math.sin(ph*math.pi);t=rot((560,1250),2.2*sw,(560+10*sw,1250-26*b));h=rot((620,540),-1.6*sw+nod,t[0]@np.array([620,540])+t[1]);r=rot((560,760),19*ring,t[0]@np.array([560,760])+t[1]);lg=rot((560,1700),-1.5*sw,(560,1700-18*b));return over(d,(PRs if bell else PRn).draw([lg,t,h,h,r,t],np.array([[s,0,x-620*s],[0,s,y-540*s]],float),im))
def c3(t):
    """what he means: the ward at night, a black hat, a bell"""
    T=t+16.;k=t/3.6;cam=(-.55+.62*k,-.12,3.2+.35*k,1.05,960,560);d=HALL.draw(cam,b=0,dark=.46);d=cv2.multiply(d,np.full_like(d,1),scale=1) if 0 else d;d=cv2.merge([cv2.convertScaleAbs(d[...,0],alpha=1.18),d[...,1],cv2.convertScaleAbs(d[...,2],alpha=.80)]);d=glow(d,1500,330,620,.16*flick(t),(90,170,255));ph=t/.62;rg=math.sin(t*2*math.pi/.62)*(1 if t>.2 else 0)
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
_mk=np.zeros(MG.g.shape[:2],np.uint8);cv2.fillPoly(_mk,[np.array([(0,948),(1920,948),(1920,1080),(0,1080)],np.int32)],255);cv2.fillPoly(_mk,[np.array([(925,410),(840,668),(817,667),(803,675),(801,690),(786,702),(774,713),(772,722),(779,736),(792,744),(815,729),(826,731),(826,758),(820,765),(753,747),(744,751),(740,764),(768,796),(780,800),(776,808),(781,822),(799,838),(818,844),(790,847),(764,856),(750,872),(748,888),(757,903),(775,911),(800,912),(800,930),(720,930),(720,1010),(1030,1010),(1030,440)],np.int32)],255,cv2.LINE_AA)
def ml(inv,a=0,b=1920):o=lay(MG.g,a,b);o[...,3]=cv2.min(o[...,3],255-_mk if inv else _mk);return o
MJ=Skin(ml(True,0,900),[((480,940),(520,760)),((690,700),(700,520)),((340,900),(420,760))],sig=60,step=22);MS_=Skin(ml(True,1100,1920),[((1480,1080),(1480,900)),((1480,860),(1480,460)),((1450,370),(1490,130)),((1440,830),(1420,880))],sig=54,step=22);MT=ml(False);MTp=pmul(MT)
_ck=np.zeros(_mk.shape,np.uint8);cv2.fillPoly(_ck,[np.array([(730,735),(771,722),(768,739),(760,752),(752,757),(738,757)],np.int32)],255);_ck=(_ck>0)&(_mk>127);_jl=np.zeros(_mk.shape,np.uint8);cv2.polylines(_jl,[np.array([(772,726),(769,739),(763,749)],np.int32)],False,255,6,cv2.LINE_AA);cv2.polylines(_jl,[np.array([(726,780),(736,772),(744,761),(750,752)],np.int32)],False,255,6,cv2.LINE_AA);_jl=np.where(_mk>127,_jl,0)[...,None]/255.;_sk=MG.base[735,728].copy()
def cutm(im):
    o=im.copy();q=(_mk>127);o[q]=0;o[_ck]=_sk;y,x=slice(700,800),slice(700,800);o[y,x]=(o[y,x]*(1-_jl[y,x])+np.array([16,16,24,255])*_jl[y,x]).astype(np.uint8);return o
_DIP=45.0
def c5(t,z=1.,zx=960,zy=540):
    T=t+43.7;k=ez(t,-.4,7);s=(1.02+.05*k)*z;M=sc_(s,960-20*k if z==1 else zx,540-10*k if z==1 else zy);d=roomB(T,k,cam=(.12-(.18 if z>1 else 0),.02,.75+.08*k+(z-1)*.7,1.06,960,540),b=6);n=lambda f,p=0:math.sin(T*f+p)
    ky=pick(T,[(43.7,'semmkid'),(45.42,'semmtop'),(45.86,'semmkid'),(46.2,'semmus'),(46.75,'semmkid'),(48.75,None),(49.0,'semmtop'),(49.24,'semmah')]);im=cutm(MG.im([mo('jay',T),mo('semm',T),blink('semm',T,(44.6,45.76,48.86,50.2)),blink('jay',T,(48.25,)),ky]))
    t1=rot((1480,940),.4*n(1.4));h1=rot((1450,390),.8*n(1.1)-2.*bit(T,45.02,.15,.2,.15)+4.6*bit(T,45.36,.16,.28,.18)-2.4*bit(T,45.86,.14,.12,.16)+3.2*bit(T,46.14,.2,.6,.2)-1.5*bit(T,48.9,.18,.12,.2)+2.6*ez(T,49.2,.25)-1.4*ez(T,49.75,.4),t1[0]@np.array([1450,390.])+t1[1]);d=over(d,MS_.draw([ID_,t1,h1,t1],M,im))
    if T<_DIP and z==1:   # standing, sizing it up
        q=.42*max(0.,(T-_DIP+.34)/.34)**2;up=1.*n(1.6)-2.5*bit(T,44.0,.25,.35,.2);MJs=M@np.array([[1,0,95],[0,1,70],[0,0,1.]]);im2=OG.im([pick(T,[(43.6,None),(44.45,'jaylow')]),blink('jay',T,(44.38,))]);tj=rot((430,900),13*q,(430+26*q,900+215*q));hj=rot((455,455),up+3*ez(T,44.42,.25)+7*q,tj[0]@np.array([455,455.])+tj[1]);J=OJ.draw([tj,tj,hj,tj,tj],MJs,im2);yb=int(round(M[1,0]*0+M[1,1]*948+M[1,2]));J[max(0,yb):]=0;d=over(d,J)
    else:
        u=T-_DIP;ov=math.exp(-u*7)*math.cos(u*15);cl_=1 if z>1 and zx<1000 else 0;t2=rot((480,948),.35*n(1.7)-2.2*ov*(1-cl_),(480+6*cl_,948+23*cl_));sq=bit(T,45.45,.35,.3,.35)-.8*bit(T,46.2,.3,.2,.3);h2=rot((640,820),.7*n(1.5)+1.8*sq-3*ov+1.1*math.sin(T*2.7)*said('jay',T),t2[0]@np.array([640,820.])+t2[1]);dk=(1-ez(t,1.32,.30)) if z>1 and zx>1000 else 0;MD=M@np.array([[1,0,-60*dk],[0,1,-330*dk],[0,0,1.]]);d=over(d,MJ.draw([t2,h2,t2],MD,im))
    d=over(d,cv2.warpAffine(MTp,M,(W,H),flags=cv2.INTER_AREA if s<1 else cv2.INTER_LINEAR));d=motes(d,T,.4,18,9);return finish(d,t)
_MP=[(1395.5,280,6.6,6.8),(1458.5,278,6.9,7.8)];_LID=[((1382.5,273),(1415,266.5)),((1446,266),(1491.5,274.5))];_WIDE=lambda q:[('up',1396,233,44,17,7*q),('up',1472,228,56,24,7*q)]
for _n,_a,_b,_q in(('semmdes',(7,18),0,0),('semmkid',(-2,-2),(3.5,4),0),('semmtop',(0,1),(-3,-3),1.),('semmfloor',(2,6),(4,5),0),('semmsee',(-2,-2),(1,1),1.),('semmus',(5,12),(0,0),.6),('semmah',(-2,-1),(1,1),.7)):
    _i=expr.slide(expr.wide(expr.bend(MG.raw,_WIDE(_q)),_LID,5.5*_q) if _q else MG.raw,_MP,_a,_b);MG.drawn(_n,_i,IN)
def clasp(d,T,M,bl=(),semm=0,key=None,lean=0):
    n=lambda f,p=0:math.sin(T*f+p);t1=rot((1480,940),.5*n(1.4)+lean,(1480,940-2*n(1.7)));h1=rot((1450,390),1.*n(1.05,2)+1.3*math.sin(T*2.7)*said('semm',T)+semm,t1[0]@np.array([1450,390.])+t1[1]);im=cutm(MG.im([mo('semm',T),blink('semm',T,bl),key]));return over(d,MS_.draw([ID_,t1,h1,t1],M@np.array([[1,0,-508],[0,1,0],[0,0,1.]]),im))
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
def office(t0,s0,cx,cy,dur,who,X=960,Y=540,push=.04):
    """one shot of the office. who: list of (d,T,M)->d, back to front"""
    def f(t):
        T=t+t0;k=ez(t,-.5,dur);s=s0*(1+push*k);d=roomB(T,k,cam=(-.10+.05*k+(cx-960)/2600,0,.55+.10*k+(s0-1)*.9,1.06,960,560));M=sc_(s,cx,cy,X,Y)
        for w in who:d=w(d,T,M)
        return finish(motes(d,T,.4,18,8),t)
    return f
def pick(T,L):
    q=None
    for a,k in L:
        if T>=a:q=k
    return q
# he stands with his palms out for the first talk: them, us, then the shrug that gives up
_talk=lambda T:dict(sm=ez(T,5.52,.3)*(1-ez(T,10.5,.6)),them=bit(T,5.9,.22,.75,.35),us=bit(T,7.25,.22,.9,.35),srise=.3*(1-ez(T,5.45,.4))+.3*ez(T,10.5,.7))
A_=[lambda d,T,M:trio(d,T,M,BL,'j',jay=1.5*bit(T,3.05,.2,1.6)),lambda d,T,M:hands3(d,T,M,((),(8.7,10.5),()),'s',keys=[pick(T,[(3.6,'semmjay'),(6.5,None),(7.2,None),(8.75,'semmside'),(10.55,'semmdown')])],**_talk(T)),lambda d,T,M:trio(d,T,M,BL,'d',chew=T<11.2,des=-2*bit(T,9.,.3,1.2))]
A0=[lambda d,T,M:trio(d,T,M,((),(),()),'j',jay=1.5*bit(T,3.6,.2,1.1)),lambda d,T,M:clasp(d,T,M,(4.55,),key=pick(T,[(3.5,'semmkid'),(5.05,'semmfloor')]),semm=-1.6*ez(T,3.7,.3)+2.8*ez(T,5.0,.3),lean=.6*ez(T,5.0,.35)),lambda d,T,M:trio(d,T,M,((),(),(5.0,)),'d',chew=True,des=1.6*bit(T,4.3,.3,.5))]
B_=[lambda d,T,M:clasp(d,T,M,(12.55,14.15),key=pick(T,[(11.4,'semmfloor'),(12.0,'semmdes'),(14.2,'semmfloor'),(14.9,'semmdes')]),semm=3.2*ez(T,11.9,.3)-2.6*ez(T,14.1,.3)+1.8*ez(T,14.85,.25),lean=.8*ez(T,11.9,.4)),lambda d,T,M:trio(d,T,M,BL,'d',des=-2*ez(T,11.5,.4))]
D_=[lambda d,T,M:trio(d,T,M,((23.05,),(),()),'j',jay=-2.2*ez(T,23.1,.2)+2.6*ez(T,24.0,.25)+1.1*math.sin(T*22)*bit(T,23.2,.08,.45,.2),keys=['jaysmile'] if not mo('jay',T) else [])]
D2=[lambda d,T,M:trio(d,T,M,((26.75,),(),()),'j',keys=['jaysmile'] if T<25.9 else []),lambda d,T,M:clasp(d,T,M,(25.2,26.45),key=pick(T,[(24.9,'semmkid'),(25.25,'semmfloor'),(26.5,'semmkid')]),semm=2.6*ez(T,25.2,.25)-3.2*ez(T,26.45,.3),lean=.9*ez(T,25.2,.3)),lambda d,T,M:trio(d,T,M,((),(),(26.2,)),'d',chew=T<25.95,des=2.4*ez(T,26.1,.25))]
E_=[lambda d,T,M:trio(d,T,M,BL,'j',keys=[pick(T,[(31.3,'jayaway'),(32.62,'jaymid'),(32.74,None)])],turn=ez(T,31.3,.3)*(1-ez(T,32.6,.45))),lambda d,T,M:clasp(d,T,M,(32.6,),key=None,semm=-4*ez(T,31.35,.25)),lambda d,T,M:trio(d,T,M,((),(),(32.95,)),'d',turn=ez(T,31.4,.3),chew=T>32.05)]
F_=[lambda d,T,M:trio(d,T,M,BL,'j',jay=2*bit(T,33.85,.2,.7)),lambda d,T,M:clasp(d,T,M,(34.42,),key=pick(T,[(33.5,None),(33.9,'semmkid'),(34.55,'semmsee')]),semm=-2*ez(T,33.9,.25)+4.5*ez(T,34.5,.18)-3*ez(T,35.25,.25),lean=1.5*ez(T,34.5,.2)-2.8*ez(T,35.25,.3))]
def des_late(d,T,M):
    if T<40.02:return trio(d,T,M,((),(),(39.9,)),'d',des=3.*bit(T,39.22,.25,.15,.3),darm=ez(T,39.3,.5))
    return hands3(d,T,M,((),(),(40.0,)),'d',ds=ez(T,40.06,.35),bitey=-6*ez(T,40.12,.4))
G_=[lambda d,T,M:hands3(d,T,M,BLH,'s',srise=.32*(1-ez(T,39.2,.4)),sm=.8*ez(T,39.45,.45),keys=['semmdown']),des_late]
H_3=[lambda d,T,M:hands3(d,T,M@np.array([[1,0,-34],[0,1,0],[0,0,1.]]),BLH,'j',jy=1-ez(T,41.3,.5)),lambda d,T,M:hands3(d,T,M,BLH,'s',sm=.3,give=ez(T,40.62,.3)-.35*ez(T,42.0,.5),keys=['semmjay'],srise=0),lambda d,T,M:hands3(d,T,M,BLH,'d',ds=1-.6*ez(T,41.6,.6),bitey=-6)]
aw=lambda T:['jayaway','semmaway','desaway'] if T>31.35 else []
_oc3,_oc4,_oc6=c3,c4,c6
exec(open('/home/claude/w/ep1d/newbits.py').read())
H_3=[lambda d,T,M:trio(d,T,M@np.array([[1,0,-46],[0,1,0],[0,0,1.]]),((41.95,),(),()),'j',jay=2*bit(T,41.9,.2,1.2)),lambda d,T,M:showme(d,T,M,(42.6,)),lambda d,T,M:hands3(d,T,M@np.array([[1,0,60],[0,1,0],[0,0,1.]]),BLH,'d',ds=1-.6*ez(T,41.6,.6),bitey=-6)]
_bgc=write(cv2.imread(CUT+'bg-office.png'),ITEMS,1475,518,107,86);cv2.imwrite(CUT+'bg-officeC.png',_bgc);OFC=Room('officeC',(1018,553),-1.61,1.546,1.365,4.06)
def c6(t):
    global OFB
    if 2.4<=t<3.9:return phone(t-2.4)
    f=_oc6(t)
    if t<1.75:
        k_=OFB;OFB=OFC;g=_oc6(t);OFB=k_;u=min(1,max(0,(t-.42)/1.2));x=int(430+1050*u);f=np.hstack([f[:,:x],g[:,x:]])
    return f
bell2=lambda t:_bell2(t)
S3=[(0,3.6,c1),(3.6,1.9,office(3.6,1.22,960,455,4,A0)),(5.5,5.9,office(5.5,1.,960,540,7.,A_)),(9.65,6.35,bell2),(16.,3.55,c3),(19.55,3.4,c2(19.55,1.62,990,400,'s',5,semm=lambda T:-2*ez(T,20.,.6))),(22.95,1.95,office(22.95,1.7,470,455,3,D_,X=900)),(24.9,2.1,office(24.9,1.22,960,455,4,D2)),(27.,4.4,c4),(31.4,2.1,office(31.4,1.22,960,455,4,E_)),(33.5,3.15,office(33.5,1.42,700,440,4,F_)),
    (36.65,2.55,c2h(36.65,1.92,470,470,'j',3,X=930,jy=lambda T:ez(T,36.72,.5),rise=lambda T:.34*(1-ez(T,36.62,.34)))),
    (39.2,1.4,office(39.2,1.38,1170,470,3,G_)),(40.6,3.1,office(40.6,1.06,960,520,4,H_3)),(43.7,1.3,slide),(45.,1.8,lambda t:c5(t+1.3,1.72,1245,455)),(46.8,2.,lambda t:c5(t+3.1,1.95,700,690)),(48.8,1.9,lambda t:c5(t+5.1)),(50.7,6.5,c6)]
# "the bell?" he's been reading down the list. these two shots run on film time, the rest of the scene on its own
LX=[('des',*ln('desXa',1,.42)),('semm',*ln('semmXb',1,10.0))]
_two=office(9.65,1.55,1225,400,8.5,B_)
def bell1(t):
    """what he's reading: the last line on the list"""
    k=ez(t,-.05,.95);u=t/1.6;cam=(0,-.16,2.10,mx(1.02,1.62,k)+.05*u,mx(972,1330,k)+16*u,mx(560,298,k)-10*u);d=OFA.draw(cam,b=0,dark=.94);d=motes(d,t,.4,14,5);return finish(d,t)
def _bell2(t):
    if t>=1.75:return _two(t)
    k=list(LN);LN[:]=[LX[1]];d=_two(t);LN[:]=k;return d
ED3=[(0.,11.4),(900.,901.6),(9.65,57.2)]   # story ranges in the order they play
S3=[q for q in S3[:3]]+[(900.,1.6,bell1)]+S3[3:]
FEND3=sum(b-a for a,b in ED3)
def frame(F):
    for n,(a,b) in enumerate(ED3):
        if F<b-a-1e-6:break
        F-=b-a
    else:return c6(6.45)
    T=a+F
    if n==0:Q=S3[:3]
    elif n==1:Q=S3[3:4]
    else:Q=S3[4:]
    for a,n_,f in Q:
        if a-1e-6<=T<a+n_-1e-6:return f(max(0.,T-a))
    return c6(6.45)
