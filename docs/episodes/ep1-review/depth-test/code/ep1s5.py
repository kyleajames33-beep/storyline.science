"""Episode 1, scene 5: downstairs"""
from ep1s3 import *
LN5=[('jay',*ln('jay1a',8,1.7)),('semm',*ln('semm2b',0,3.75)),('jay',*ln('jay1a',9,5.95)),('jay',*ln('jay1a',10,7.5)),('des',*ln('des1b',6,9.75)),('semm',*ln('semm2b',1,12.2)),('mate',*ln('mate1b',0,20.15)),('semm',*ln('semm2b',2,21.85)),
     ('des',*ln('des1a',7,30.9)),('semm',*ln('semm2b',3,32.45)),('des',*ln('des1a',8,40.55)),('semm',*ln('semm2b',4,42.2)),('semm',*ln('semm2b',5,47.95)),('jay',*ln('jay1a',11,54.0)),('semm',*ln('semm2b',6,57.0)),('nurse',*ln('nurse1a',0,59.9))]
END=62.4
LN[:]=LN5   # the mouths follow this scene's lines
MORG=Room('morgue',(1215,597),-2.24,1.74,1.9,11.7)
CO=dict(fit=dict(L=(1,-.35),lit=(.86,.84,.80),shade=(.60,.56,.53)))
def look(im,T):return im
def coat_mouth():
    """his mouth from the coat drawing, same head, laid over the full cheeks"""
    a,b=rd('sandwich').copy(),rd('coat-talk');m=np.zeros(a.shape[:2],np.uint8);cv2.ellipse(m,(566,388),(48,27),0,0,360,255,-1);m=cv2.GaussianBlur(m,(0,0),2)[...,None]/255.;o=(a*(1-m)+b*m).astype(np.uint8)
    q=o.copy();cv2.ellipse(q,(1432,452),(20,12),12,0,360,(38,26,58,255),-1,cv2.LINE_AA);cv2.ellipse(q,(1434,458),(11,5),12,0,360,(92,84,176,255),-1,cv2.LINE_AA);cv2.ellipse(q,(1432,452),(20,12),12,0,360,(16,14,24,255),4,cv2.LINE_AA);q[:,:1414]=o[:,:1414];return q
cv2.imwrite(CUT+'sandwich-talk.png',coat_mouth())
SW_=Cast('sandwich',CO,dict(des=((508,352,122,76),(568,386),16),jay=((1408,424,74,56),(1432,452),12)),dict(des=[(530,290,22,19,564,300),(596,288,18,19,564,300)],jay=[(1392,365,18,19,1428,346),(1464,367,24,20,1428,346)]))
SDe=Skin(lay(SW_.g,0,900),[((530,1075),(530,1000)),((530,900),(520,500)),((530,400),(520,140)),((320,330),(720,170)),((420,670),(560,580)),((620,530),(720,520))],sig=52,step=22);SJa=Skin(lay(SW_.g,900,1920),[((1380,1075),(1380,1000)),((1410,900),(1450,580)),((1450,460),(1480,230)),((1400,420),(1390,450)),((1350,500),(1240,630)),((1300,610),(1500,740))],sig=50,step=22)
WA=Cast('washing',CO,dict(semm=((784,316,148,92),(857,343),17)),dict(semm=[(822,254,24,17,862,264),(891,248,17,15,862,264)]))
WAs=Skin(WA.g,[((720,1075),(720,860)),((700,760),(740,460)),((820,360),(820,130)),((800,650),(920,680)),((990,690),(1100,690)),((900,950),(1340,880)),((960,790),(1220,770)),((880,560),(960,620))],sig=44,step=20)
CT=Cast('coat',CO,dict(des=((482,350,142,106),(568,386),17),semm=((1356,328,130,86),(1420,351),17)),dict(des=[(530,290,22,19,564,300),(596,288,18,19,564,300)],semm=[(1383,261,18,15,1412,284),(1446,261,24,16,1412,284)]))
CDe=Skin(lay(CT.g,0,834),[((530,1075),(530,1000)),((530,900),(520,500)),((530,400),(520,140)),((320,330),(720,170)),((340,620),(400,900)),((690,640),(810,500))],sig=52,step=22);_ck=lay(CT.g,760,1230);CK=Skin(_ck,[((980,190),(980,250)),((980,400),(980,900))],sig=70,step=24);CSe=Skin(lay(CT.g,1230,1920),[((1480,1075),(1480,900)),((1480,860),(1480,460)),((1450,370),(1470,130)),((1330,740),(1310,900)),((1620,740),(1610,930))],sig=54,step=22)
_hm=np.zeros(_ck.shape[:2],np.uint8);cv2.fillPoly(_hm,[np.array([(740,540),(772,540),(796,478),(836,488),(838,512),(815,560),(740,640)],np.int32)],255)   # his fingers stay in front of the sleeve
MGc=Cast('scope',CO,dict(semm=((1380,342,138,98),(1434,375),17)),dict(semm=[(1401,279,18,15,1425,300),(1472,279,25,18,1425,300)]));MSc=Skin(lay(MGc.g,1100,1920),[((1480,1080),(1480,900)),((1480,860),(1480,460)),((1450,370),(1490,130)),((1440,830),(1420,880))],sig=54,step=22)
OGc=Cast('office3',CO,dict(jay=((410,415,118,98),(488,447),14)),dict(jay=[(451,375,23,19,480,390),(514,375,16,20,480,390)]));OJc=Skin(lay(OGc.g,0,640),[((420,1075),(420,900)),((435,850),(440,520)),((455,440),(440,230)),((330,720),(590,690)),((350,560),(330,690))],sig=52,step=22)
CRc=Cast('crew3',CO,dict(mate=((1540,290,110,80),(1605,330),13)),dict(mate=[(1563,282,38,40,1500,300),(1629,258,35,39,1500,300)]))
n_=lambda T,f,p=0:math.sin(T*f+p);tk=lambda w,T:1.3*math.sin(T*2.7)*said(w,T)
def mroom(T,cam,b,dark=.86):
    # clean ink shows every bend in the vault: most of a sideways move is a slide of the picture, not a step through the room
    x_,y_,z_,q_,px_,py_=cam;f_=.38;px_=px_-(1-f_)*x_*MORG.k(6.5,cam);cam=(f_*x_,.5*y_,.5*z_,q_*(1.035+.075*z_),px_,py_)
    d=MORG.draw(cam,b=0,dark=min(1.,dark+.06));x,y=MORG.P((1118-1215)/1300*5.2,(272-597)/1300*5.2,5.2,cam);s=MORG.k(5.2,cam)/250;d=glow(d,x,y,300*s,.20*flick(T),(100,180,255));x,y=MORG.P(-.24,-1.05,11.4,cam);return glow(d,x,y,150*MORG.k(11.4,cam)/112,.12,(235,215,170))
def std(d,T,S,im,M,torso,neck,head=0,t0=.5,arms=()):
    t=rot(torso,t0*n_(T,1.5));h=rot(neck,1.0*n_(T,1.1)+head,t[0]@np.array(neck,float)+t[1]);return over(d,S.draw([ID_,t,h]+[({'h':h,'t':t}[a] if isinstance(a,str) else a(t)) for a in arms],M,im)),t,h
def sand(d,T,M,who='dj',bl=((),()),turn=0,head=0):
    im=SW_.im([mo('des',T) or('deschew' if int(T*3.2)%2 and not mo('jay',T) else None),mo('jay',T),blink('des',T,bl[0]),blink('jay',T,bl[1])])
    if 'd' in who:d,_,_=std(d,T,SDe,im,M,(530,1000),(525,440),tk('des',T)+.8*math.sin(T*9)*(int(T*1.6)%2)*.4,arms=('h',lambda t:rot((520,700),.9*n_(T,1.7),t[0]@np.array([520,700.])+t[1]),lambda t:rot((520,700),.9*n_(T,1.7),t[0]@np.array([520,700.])+t[1])))
    if 'j' in who:
        t=rot((1390,1000),.5*n_(T,1.6)+2.5*turn);h=rot((1450,510),.8*n_(T,1.2)+tk('jay',T)+head,t[0]@np.array([1450,510.])+t[1]);d=over(d,SJa.draw([ID_,t,h,h,h,t],M,im))
    return d
# 1 down here
def e1(t):
    k=ez(t,-.4,6.6);cam=(mx(-.10,.30,k),mx(-.12,-.04,k),mx(.55,2.1,k),1.,mx(1110,1040,k),mx(585,600,k));d=mroom(t,cam,.6,.90);d=motes(d,t,.5,34,12,200,1700);d=fog(d,t,.20,860);return finish(d,t,(1-ez(t,0,.5))*.9)
def e2(t):
    T=t+5.6;k=ez(t,-.3,6);cam=(.10+.05*k,.0,1.0+.12*k,1.05,980,560);d=mroom(T,cam,5.5,.80);s=1.02+.05*k;d=sand(d,T,sc_(s,960,540,960,545),bl=((8.2,11.1),(6.7,9.3)),turn=ez(T,6.7,.35)-1,head=-4*ez(T,6.75,.3));d=motes(d,T,.4,18,4);return finish(d,t)
# 2 every mother we lose
def e3(t):
    T=t+11.6;k=t/4.4;cam=(mx(.62,.30,k),mx(-.10,-.16,k),mx(2.3,3.5,k),1.05,900,560);d=mroom(T,cam,.8,.84);d=motes(d,T,.5,24,6);return finish(d,t)
def semA(t0,s0,dur,head=lambda T:0):
    def f(t):
        T=t+t0;k=ez(t,-.4,dur);s=s0*(1+.06*k);cam=(-.1+.06*k,-.1,2.0+.2*k,1.05,960,560);d=mroom(T,cam,6.5,.76);im=MGc.im([mo('semm',T),blink('semm',T,(16.6,19.0,57.9))]);d,_,_=std(d,T,MSc,im,sc_(s,1470,430,960,470),(1480,940),(1450,390),tk('semm',T)+head(T),arms=('t',));d=motes(d,T,.4,16,9);return finish(d,t)
    return f
def e5(t):
    """Mate, writing it all down"""
    T=t+19.6;k=ez(t,-.4,3);s=1.52+.05*k;M=sc_(s,1570,430,960,520);d=mroom(T,(.1,-.05,1.2+.1*k,1.05,960,560),6,.78);im=CRc.im([mo('mate',T),blink('mate',T,(19.95,21.2))]);q=[None]
    global CM_
    tm=rot((1570,760),1.2*n_(T,1.4,2));hm=rot((1580,430),2.2*n_(T,1.6,1)+3,tm[0]@np.array([1580,430.])+tm[1]);sh=tm[0]@np.array([1580,520.])+tm[1];a=62;up=rot((1580,520),a,sh);E1=up[0]@np.array([1695,520.])+up[1];fo=rot((1695,520),a+34,E1);W1=fo[0]@np.array([1830,470.])+fo[1];ha=rot((1830,470),a+34+58,W1);lf=rot((1520,190),5*n_(T,1.9),hm[0]@np.array([1520,190.])+hm[1]);rf=rot((1640,180),-5*n_(T,1.9,.8)+9,hm[0]@np.array([1640,180.])+hm[1])
    return finish(motes(over(d,CMc.draw([ID_,tm,hm,up,fo,tm,lf,rf,hm,ha],M,im)),T,.4,16,3),t)
CMc=Skin(lay(CRc.g,1250,1920),[((1540,1060),(1570,760)),((1570,740),(1560,440)),((1590,330),(1490,160)),((1580,520),(1690,520)),((1700,520),(1840,460)),((1420,600),(1520,700)),((1400,300),(1360,480)),((1650,150),(1840,90)),((1665,185),(1731,328)),((1832,452),(1826,345))],sig=40,step=20)
_wx,_wy,_ww,_wh=930,712,290,60
def _water():
    b=rd('washing');m=np.zeros(b.shape[:2],np.uint8);cv2.fillPoly(m,[np.array([(944,753),(965,742),(1000,734),(1040,726),(1100,722),(1140,725),(1180,735),(1205,748),(1180,757),(1130,765),(1070,768),(1010,765)],np.int32)],255);c=b.astype(int);m[(c[...,2]-c[...,0]>38)|(c[...,:3].sum(2)<150)]=0;m=cv2.GaussianBlur(cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((2,2),np.uint8)),(0,0),.8)
    yy,xx=np.mgrid[0:b.shape[0],0:b.shape[1]].astype(np.float32);r=np.random.default_rng(4);n=cv2.resize(r.random((18,40)).astype(np.float32),(b.shape[1]//6,b.shape[0]//6),interpolation=cv2.INTER_CUBIC);n=cv2.resize(n,(b.shape[1],b.shape[0]));d=np.hypot((xx-1062)/150,(yy-745)/26)+.35*(n-.5)
    q=(slice(_wy,_wy+_wh),slice(_wx,_wx+_ww));return m[q].astype(np.float32)[...,None]/255,d[q][...,None]
WM,WD=_water()
def dirty(im,k):
    """clean water, then the grey spreads out from his hands. k 0..1"""
    o=im.copy();q=o[_wy:_wy+_wh,_wx:_wx+_ww];a=q[...,:3].astype(np.float32);g=a.mean(2,keepdims=True);clean=np.clip(a*1.12+np.float32([26,20,8]),0,255);foul=g*np.float32([.56,.62,.66])+np.float32([4,6,7]);w=np.clip((k*1.6-WD)/.30+.5,0,1)*min(1,k*6);t=clean*(1-w)+foul*w;q[...,:3]=np.clip(a*(1-WM)+t*WM,0,255).astype(np.uint8);return o
def wash(t0,zoom):
    def f(t):
        T=t+t0;k=zoom(t);s=mx(1.04,2.15,k);cx,cy=mx(960,1085,k),mx(540,735,k);cam=(-.35,-.02,1.0+.5*k,1.05,960,560);d=mroom(T,cam,5.5+2*k,.80);M=sc_(s,cx,cy);im=WA.im([mo('semm',T),blink('semm',T,(23.4,25.2))]);im=dirty(im,ez(T,25.7,2.1));rb=math.sin(t*6.6)*(1+.25*math.sin(t*1.7));rc=math.cos(t*6.6);tb=rot((720,900),.5*n_(T,1.5));h=rot((820,410),1.*n_(T,1.1)+tk('semm',T),tb[0]@np.array([820,410.])+tb[1]);hd=rot((1080,740),3.2*rb,(1080+13*rb,740+8*rc));fa=(np.eye(2),np.array([9*rb,5*rc]));d=over(d,WAs.draw([ID_,tb,h,fa,hd,ID_,ID_,fa],M,im));return finish(motes(d,T,.35,14,5),t)
    return f
def jaylook(t):
    T=t+28.;k=ez(t,-.4,3);s=1.62+.05*k;d=mroom(T,(.2,0,1.2+.1*k,1.05,960,560),6.5,.76);d=sand(d,T,sc_(s,1440,430,960,500),'j',((),(28.5,)),turn=0,head=-1.5+3*ez(T,29.0,.5));return finish(motes(d,T,.35,14,15),t)
# 3 Jakob's coat
def stand(d,M):
    """what it hangs on: a plain wooden coat stand"""
    s=float(np.hypot(M[0,0],M[1,0]));f=lambda P:np.round((np.array(P,float)@np.array(M)[:,:2].T+np.array(M)[:,2])*16).astype(np.int32);wd,dk,ink=(48,72,104),(36,54,80),(20,20,26);w=lambda v:max(1,round(v*s))
    bar=lambda P,t:(cv2.polylines(d,[f(P)],False,ink,w(t+11),cv2.LINE_AA,4),cv2.polylines(d,[f(P)],False,wd,w(t),cv2.LINE_AA,4))
    for P in([(980,980),(910,1052)],[(980,980),(1050,1052)],[(980,985),(984,1066)]):bar(P,17)
    bar([(980,112),(980,1000)],22);cv2.polylines(d,[f([(987,120),(987,990)])],False,dk,w(7),cv2.LINE_AA,4)
    for x in(-1,1):bar([(980,196),(980+x*52,170),(980+x*66,132)],13)
    bar([(980,176),(980,168)],15);c=f([(980,104)])[0];cv2.circle(d,tuple(int(v) for v in c),int(26*s*16),ink,-1,cv2.LINE_AA,4);cv2.circle(d,tuple(int(v) for v in c),int(20*s*16),wd,-1,cv2.LINE_AA,4);return d
def coat(d,T,M,who='dks',bl=((),()),semm=0,des=0):
    im=CT.im([mo('des',T),mo('semm',T),blink('des',T,bl[0]),blink('semm',T,bl[1])]);sw=1.0*n_(T,.9)
    if 'k' in who:d=stand(d,M)
    if 'k' in who:kk=rot((980,185),sw);d=over(d,CK.draw([ID_,kk],M,im))
    if 'd' in who:d,_,_=std(d,T,CDe,im,M,(530,1000),(525,440),tk('des',T)+des,arms=('h','t',lambda t:rot((690,640),.7*sw,t[0]@np.array([690,640.])+t[1])))
    if 's' in who:d,_,_=std(d,T,CSe,im,M,(1480,980),(1450,400),tk('semm',T)+semm,arms=('t','t'))
    return d
CB=((32.2,37.9,41.9),(31.9,35.6,43.7,46.9,49.8,53.4,56.2))
def cshot(t0,s0,cx,cy,dur,who='dks',semm=lambda T:0,des=lambda T:0,X=960,Y=540,b=5.5,grow=.05):
    def f(t):
        T=t+t0;k=ez(t,-.4,dur);s=s0*(1+grow*k);cam=(-.72+.05*k+(cx-960)/2400,-.12,.75+.12*k+(s0-1)*.5,1.05,960,560);d=mroom(T,cam,b+2*(s0-1),.80);d=coat(d,T,sc_(s,cx,cy,X,Y),who,CB,semm(T),des(T));return finish(motes(d,T,.4,16,8),t)
    return f
def e_no(t):
    """he hears it"""
    T=t+56.2;k=ez(t,.2,3.4);s=1.72+.34*k;d=mroom(T,(-.35,-.1,1.3+.2*k,1.05,960,560),7,.74-.14*k);d=coat(d,T,sc_(s,1440,300,960,mx(440,470,k)),'s',CB,semm=-2+5*ez(T,57.9,.7));return finish(d,t)
def e_jay(t):
    T=t+53.75;k=ez(t,-.4,3);s=1.55+.05*k;d=mroom(T,(.2,0,1.2+.1*k,1.05,960,560),6.5,.76);M=sc_(s,460,430,960,500);im=OGc.im([mo('jay',T),blink('jay',T,(55.75,))]);t1=rot((430,900),.6*n_(T,1.6));h=rot((455,455),1.2*n_(T,1.15)+tk('jay',T),t1[0]@np.array([455,455.])+t1[1]);d=over(d,OJc.draw([ID_,t1,h,t1,t1],M,im));return finish(motes(d,T,.35,14,15),t)
def e_st(t):
    T=t+59.55;k=ez(t,-.2,3);cam=(mx(-1.15,-1.25,k),-.42,mx(1.5,1.85,k),1.,960,560);d=mroom(T,cam,.7,.86);d=glow(d,760,300,420,.10,(200,200,170));return finish(d,t,ez(t,2.3,.5))
S5=[(0,5.6,e1),(5.6,6.,e2),(11.6,4.4,e3),(16.,3.6,semA(16.,1.42,4)),(19.6,1.9,e5),(21.5,4.0,wash(21.5,lambda t:0)),(25.5,2.5,wash(25.5,lambda t:.72+.28*ez(t,-.2,2.6))),(28.,2.1,jaylook),(30.1,4.0,cshot(30.1,1.,960,540,8,des=lambda T:2*ez(T,30.7,.4),semm=lambda T:-2*ez(T,31.4,.5))),(34.1,2.9,cshot(34.1,1.62,1430,370,6,'ks',X=1060,semm=lambda T:-1)),(37.,2.9,cshot(37.,2.9,1075,455,4,'k',b=8,grow=.08)),(39.9,2.2,cshot(39.9,1.04,960,540,8)),(42.1,5.4,cshot(42.1,1.55,1400,390,8,'ks',X=1060)),(47.5,6.25,cshot(47.5,1.78,1440,330,8,'s',X=960,Y=460,semm=lambda T:-1.5+2.5*ez(T,51.,.5))),(53.75,2.45,e_jay),(56.2,3.35,e_no),(59.55,2.85,e_st)]
def frame(T):
    for a,n,f in S5:
        if T<a+n-1e-6:return f(T-a)
    return e_st(2.8)
