"""Episode 1, scene 5: downstairs"""
from p45parts import *
from puppet import _dir,_ink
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
SW_=Cast('sandwich',CO,dict(des=((508,352,122,76),(568,386),16),jay=((1408,424,74,56),(1432,452),12)),dict(des=[(530,290,22,19,564,300),(596,288,18,19,564,300)],jay=[(1392,365,18,19,1428,346),(1464,367,24,20,1428,346)]))
SJa=Skin(lay(SW_.g,900,1920),[((1380,1075),(1380,1000)),((1410,900),(1450,580)),((1450,460),(1480,230)),((1400,420),(1390,450)),((1350,500),(1240,630)),((1300,610),(1500,740))],sig=50,step=22)
WA=Cast('washing',CO,dict(semm=((784,316,148,92),(857,343),17)),dict(semm=[(822,254,24,17,862,264),(891,248,17,15,862,264)]))
def coatfix(o):
    """the coat without his hand painted into its sleeve"""
    c=np.median(o[560:600,816:832,:3].reshape(-1,3),0);d=np.median(o[640:700,797:803,:3].reshape(-1,3),0);m=pmask([(700,440),(806,440),(806,470),(800,500),(797,540),(790,582),(784,620),(700,680)]);o=o.copy();o[...,3]=cv2.min(o[...,3],255-m);f=pmask([(808,466),(842,470),(842,520),(828,545),(806,592),(791,592),(797,540),(800,500)]);a=f[...,None]/255.;o[...,:3]=(o[...,:3]*(1-a)+c*a).astype(np.uint8);o[...,3]=np.maximum(o[...,3],f);_ink(o,[(809,440),(805,470),(800,505),(797,545),(790,592),(786,625)],6);return o
CT=Cast('coat',CO,dict(des=((482,350,142,106),(568,386),17),semm=((1356,328,130,86),(1420,351),17)),dict(des=[(530,290,22,19,564,300),(596,288,18,19,564,300)],semm=[(1383,261,18,15,1412,284),(1446,261,24,16,1412,284)]))
_ck=lay(CT.g,760,1230);_ck=coatfix(_ck);CK=Skin(_ck,[((980,190),(980,250)),((980,400),(980,900))],sig=70,step=24)
CRc=Cast('crew3',CO,dict(mate=((1540,290,110,80),(1605,330),13)),dict(mate=[(1563,282,38,40,1500,300),(1629,258,35,39,1500,300)]))
n_=lambda T,f,p=0:math.sin(T*f+p);tk=lambda w,T:1.3*math.sin(T*2.7)*said(w,T)
def mroom(T,cam,b,dark=.86):
    # clean ink shows every bend in the vault: most of a sideways move is a slide of the picture, not a step through the room
    x_,y_,z_,q_,px_,py_=cam;f_=.38;px_=px_-(1-f_)*x_*MORG.k(6.5,cam);cam=(f_*x_,.5*y_,.5*z_,q_*(1.035+.075*z_),px_,py_)
    d=MORG.draw(cam,b=0,dark=min(1.,dark+.06));x,y=MORG.P((1118-1215)/1300*5.2,(272-597)/1300*5.2,5.2,cam);s=MORG.k(5.2,cam)/250;d=glow(d,x,y,300*s,.20*flick(T),(100,180,255));x,y=MORG.P(-.24,-1.05,11.4,cam);return glow(d,x,y,150*MORG.k(11.4,cam)/112,.12,(235,215,170))
# 1 down here
def e1(t):
    k=ez(t,-.4,6.6);cam=(mx(-.10,.30,k),mx(-.12,-.04,k),mx(.55,2.1,k),1.,mx(1110,1040,k),mx(585,600,k));d=mroom(t,cam,.6,.90);d=motes(d,t,.5,34,12,200,1700);d=fog(d,t,.20,860);return finish(d,t,(1-ez(t,0,.5))*.9)
BS_=Basin(WA,None);HD_=Holding(SW_,CT.g);RC_=Reach(CT)
LV['sw']=((560,268),1040);LV['wa']=((857,250),1010);LV['ct']=((1412,262),1040)
def proom(cam,T,dark=.80):
    """the morgue at the size these people really are, lamp and window lit as in the wide"""
    d=MORG.draw(cam,b=0,dark=min(1.,dark+.06));x,y=MORG.P((1118-1215)/1300*5.2,(272-597)/1300*5.2,5.2,cam);s=MORG.k(5.2,cam)/250
    if -300<x<W+300 and -300<y<H+300:d=glow(d,x,y,min(620,300*s),.20*flick(T),(100,180,255))
    x,y=MORG.P(-.24,-1.05,11.4,cam);return glow(d,x,y,150*MORG.k(11.4,cam)/112,.12,(235,215,170))
def smell(T,M,bl=(),lean=0.,tilt=0.,shr=0.,hand=0.):
    """Jayden with his hand over his nose. the hand belongs to his face; the elbow swings a little under it"""
    im=SW_.im([mo('jay',T),blink('jay',T,bl)]);t=rot((1390,1000),.4*n_(T,1.6)+lean,(1390,1000-1.8*n_(T,1.75)));tx=lambda c:t[0]@np.array(c,float)+t[1];h=rot((1450,510),.7*n_(T,1.2)+.9*n_(T,5.4)*said('jay',T)+tilt,tx((1450,510))+np.array([0,-shr*.4]))
    e0=np.array([1232.,632.]);el=tx(e0)+np.array([-hand*.6,-hand-shr*.3]);fa=aff(e0,(1362,450),el,h[0]@np.array([1362.,450.])+h[1]);cr=(t[0],t[1]+np.array([0,-1.6*n_(T,1.75)-shr*.5]));return SJa.draw([ID_,t,h,h,fa,cr],M,im)
K2=Trk(dict(dx=[(5.,0),(5.75,-8),(8.6,0),(9.15,10),(9.72,16),(10.05,2),(10.75,-10),(11.05,-52)],dy=[(5.,9),(5.75,5),(6.9,0),(7.6,-4),(8.6,0),(9.15,10),(9.72,-16),(10.05,-4),(10.75,5),(11.05,-36)],wr=[(5.,3),(7.6,0),(9.15,4),(9.72,-7),(10.05,0),(11.05,-3)],tilt=[(5.,-1),(7.75,-3.),(8.9,2.5),(9.6,-3.2),(10.4,1),(11.0,3.)],yaw=[(5.,0),(7.7,9),(9.,3),(9.6,10),(10.9,2)],pitch=[(5.,0),(8.9,5),(9.6,-1),(10.9,3)],lean=[(5.,0),(7.7,-.8),(9.65,1.1),(10.6,0)]),5.,12.,dict(dx=(9.,.66),dy=(9.,.62),wr=(9.,.55)))
J2=Trk(dict(lean=[(5.,-1.),(5.95,1.6),(6.7,1.),(7.4,-2.2),(9.2,-1.2),(10.2,.6)],tilt=[(5.,2.),(5.9,-4.),(6.75,-1.5),(7.35,-5.),(8.6,-3.),(9.9,1.)],shr=[(5.,0),(5.88,12),(6.3,2),(7.45,9),(8.,3),(10.3,12),(10.8,4)],hand=[(5.,0),(5.95,10),(6.6,2),(7.5,-8),(8.4,2),(10.35,8)]),5.,12.)
def e2(t):
    """a good sandwich, in the wrong room"""
    T=t+5.6;k=ez(t,-.3,6);s=.98+.04*k;M=sc_(s,945,560,960,570);d=proom(roomcam(MORG,M,'sw',2.75,.10,(210,0)),T);p=K2(T);im=SW_.im([mo('des',T) or('deschew' if int(T*3.2)%2 and T<8.6 else None),blink('des',T,(8.2,11.1))]);p['tilt']+=.8*n_(T,5.4)*said('des',T)
    q=HD_.draw(T,M@mv(-10),im,**p);j=J2(T);d=over(over(d,q),smell(T,M@mv(25),(6.7,9.3),**j));return finish(motes(d,T,.4,18,4),t)
# 2 every mother we lose
def e3(t):
    T=t+11.6;k=t/4.4;cam=(mx(.62,.30,k),mx(-.10,-.16,k),mx(2.3,3.5,k),1.05,900,560);d=mroom(T,cam,.8,.84);d=motes(d,T,.5,24,6);return finish(d,t)
def tsem(T,M,A,ey=None,bl=()):return tint(layer(semm2,T,M,*sem(T,A,ey,bl)),MORGUE)
def tjay(T,M,A,ey=None,bl=()):return tint(layer(jay2,T,M,*jy(T,A,ey,bl)),MORGUE)
A4=Act([(16.02,dict(near=(90.,106.,112.,1.),shr=7,tilt=1.)),(16.2,dict(near=SN(70,-10,None,.82),shr=2,yaw=1.,tilt=3.5,lean=1.,sx=8,brow=.8)),(16.28,dict(nh='palm')),(16.85,dict(near=SN(67,-20,None,.82),drop=3)),(17.15,dict(near=SN(70,-10,None,.82),drop=0)),(17.95,dict(near=(84.,98.,102.,1.),yaw=-.5,tilt=-1.,lean=0,sx=0,pitch=.3)),(18.03,dict(nh='rest')),(18.9,dict(drop=13,shr=-5,pitch=1.,tilt=-3.,brow=.2))],15.8,20.,rest=dict(SREST,yaw=.2,pitch=.3))
def e4(t):
    T=t+16.;k=ez(t,-.4,4);s=1.26*(1+.05*k);M=sc_(s,925,430,900,490);d=proom(roomcam(MORG,M,'og',2.75,-.05,(60,0)),T,.78);return finish(motes(over(d,tsem(T,M,A4,[(16.,'semmside'),(17.9,None),(18.95,'semmdown')],(17.92,19.0))),T,.4,16,9),t)
def e5(t):
    """Mate, writing it all down"""
    T=t+19.6;k=ez(t,-.4,3);s=1.42+.05*k;M=sc_(s,1570,450,960,520);e=M[:,:2]@np.array([1595.,255.])+M[:,2];d=proom(fitcam(MORG,(e[0],e[1]),985*s,2.75,X=.12),T,.78);im=CRc.im([mo('mate',T),blink('mate',T,(19.95,21.2))])
    nod=2.4*bit(T,20.1,.18,.25,.3);tm=rot((1570,760),1.0*n_(T,1.4,2)+1.2*ez(T,20.0,.35));hm=rot((1580,430),1.6*n_(T,1.6,1)+3+nod-3.4*ez(T,20.95,.4),tm[0]@np.array([1580,430.])+tm[1]);sh=tm[0]@np.array([1580,520.])+tm[1];a=62;up=rot((1580,520),a,sh);E1=up[0]@np.array([1695,520.])+up[1];fo=rot((1695,520),a+34,E1);W1=fo[0]@np.array([1830,470.])+fo[1];ha=rot((1830,470),a+34+58,W1);lf=rot((1520,190),3*n_(T,1.9)-6*ez(T,20.05,.3)+4*ez(T,21.,.4),hm[0]@np.array([1520,190.])+hm[1]);rf=rot((1640,180),-3*n_(T,1.9,.8)+9+6*ez(T,20.1,.3)-4*ez(T,21.05,.4),hm[0]@np.array([1640,180.])+hm[1])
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
KW=Trk(dict(tilt=[(21.,0),(21.75,-2.),(23.0,1.5),(24.0,-2.5),(25.2,3.)],pitch=[(21.,3),(21.75,-1),(24.0,-2),(25.1,5)],lean=[(21.,.3),(23.,-.4),(25.4,.8)]),21,28.2)
def wash(t0,zoom):
    def f(t):
        T=t+t0;k=zoom(t);s=mx(1.02,2.05,k);M=sc_(s,mx(990,1085,k),mx(560,722,k),960,mx(566,560,k));d=proom(roomcam(MORG,M,'wa',mx(2.75,2.6,k),mx(.12,.45,k),(80,0)),T,.80);q=KW(T);dig=.35+.65*ez(T,25.2,.5);ph=6.4*min(T,25.45)+8.2*max(0.,T-25.45);rub=math.sin(ph)*(.86+.14*math.sin(T*1.7))
        im=WA.im([mo('semm',T),blink('semm',T,(23.4,25.2))]);im=turn(im,(850,310),(70,92),(735,300),(30,46),0,q['pitch'],(700,120,960,430));L=BS_.draw(T,M,im,q['tilt']+.8*n_(T,5.4)*said('semm',T),rub,dig,q['lean'],lambda b:dirty(b,ez(T,25.7,2.1)));return finish(motes(over(d,L),T,.35,14,5),t)
    return f
JL=Trk(dict(lean=[(27.8,0),(28.35,-1.6),(29.3,-.6)],tilt=[(27.8,-1.),(28.3,-4.),(29.05,1.5)],shr=[(27.8,0),(28.3,13),(28.75,3)],hand=[(27.8,0),(28.35,12),(28.9,2)]),27.8,30.3)
def jaylook(t):
    T=t+28.;k=ez(t,-.4,3);s=1.45+.05*k;M=sc_(s,1440,450,960,520);return finish(motes(over(proom(fitcam(MORG,tuple(M[:,:2]@np.array([1450.,268.])+M[:,2]),1040*s,2.7,X=.15),T,.78),smell(T,M,(28.5,),**JL(T))),T,.35,14,15),t)
# 3 Jakob's coat
def stand(d,M):
    """what it hangs on: a plain wooden coat stand"""
    s=float(np.hypot(M[0,0],M[1,0]));f=lambda P:np.round((np.array(P,float)@np.array(M)[:,:2].T+np.array(M)[:,2])*16).astype(np.int32);wd,dk,ink=(48,72,104),(36,54,80),(20,20,26);w=lambda v:max(1,round(v*s))
    bar=lambda P,t:(cv2.polylines(d,[f(P)],False,ink,w(t+11),cv2.LINE_AA,4),cv2.polylines(d,[f(P)],False,wd,w(t),cv2.LINE_AA,4))
    for P in([(980,980),(910,1052)],[(980,980),(1050,1052)],[(980,985),(984,1066)]):bar(P,17)
    bar([(980,112),(980,1000)],22);cv2.polylines(d,[f([(987,120),(987,990)])],False,dk,w(7),cv2.LINE_AA,4)
    for x in(-1,1):bar([(980,196),(980+x*52,170),(980+x*66,132)],13)
    bar([(980,176),(980,168)],15);c=f([(980,104)])[0];cv2.circle(d,tuple(int(v) for v in c),int(26*s*16),ink,-1,cv2.LINE_AA,4);cv2.circle(d,tuple(int(v) for v in c),int(20*s*16),wd,-1,cv2.LINE_AA,4);return d
def hang(d,T,M,tug=0.):
    """the coat on its stand. it only moves when a hand is on it, and then it settles"""
    d=stand(d,M);return over(d,CK.draw([ID_,rot((980,185),tug)],M))
def _tug(T):
    u=T-32.62;return -1.5*bit(T,30.72,.18,1.55,.25)+(1.1*math.exp(-1.9*u)*math.sin(u*5.2) if u>0 else 0)
RK=Spring([(30.,0.),(30.24,-.04),(30.36,1.),(32.6,1.02),(32.68,0.)],30,45,10.,.80)
KD=Trk(dict(lean=[(30.,0),(30.35,1.5),(32.6,1.2),(32.85,-1.6),(33.5,-.4),(40.4,.8),(41.3,.2)],tilt=[(30.,2),(30.35,-1.),(30.85,-3.),(32.0,1.),(32.75,-4.5),(33.4,3.),(39.8,2.),(40.5,-2.5),(41.4,2.5)],yaw=[(30.,2),(30.8,10),(33.3,3),(40.4,9)],pitch=[(30.,2),(33.3,6),(40.4,0),(41.4,5)],sw=[(30.,0),(30.4,-4),(32.8,5),(33.4,0),(40.5,-3),(41.,0)]),30,45)
CB=((32.2,33.45,41.9),(31.9,33.3,35.6,43.7,46.9,49.8,53.4,56.2))
def desr(T,M):
    """Des, and the thumb that comes over the front of the sleeve while he has hold of it"""
    q=KD(T);q['tilt']+=.8*n_(T,5.4)*said('des',T);im=CT.im([mo('des',T),blink('des',T,CB[0])]);a,th=RC_.draw(T,M,im,(824+18*math.sin(math.radians(-_tug(T)))*17,498),max(0.,min(1.,RK(T))),**q);return a,th,RK(T)>.93
SMX=487
A30=Act([(31.0,dict(yaw=-.8,pitch=0,tilt=-1.5)),(32.4,dict(pitch=.6,tilt=2.)),(33.35,dict(drop=12,shr=-4,pitch=1.,tilt=-3.)),
 (34.35,dict(near=(90.,106.,114.,1.),shr=6,pitch=.1,yaw=.2)),(34.55,dict(near=SN(71,-10,None,.80),shr=2,drop=0,tilt=3.,lean=.8,brow=.8,yaw=.9)),(34.62,dict(nh='palm')),(35.15,dict(near=SN(68,-20,None,.80))),(35.5,dict(near=SN(72,-8,None,.80))),(36.3,dict(near=(84.,97.,101.,1.),yaw=-.9,tilt=-1.,lean=0)),(36.38,dict(nh='rest')),
 (40.0,dict(yaw=-.9,pitch=.2,tilt=1.5)),(41.3,dict(pitch=.6,tilt=-1.))],29.9,42.3,rest=dict(SREST,yaw=0.,pitch=.7))
E30=[(30.,'semmdown'),(31.0,'semmjay'),(33.35,'semmdown'),(34.3,'semmside'),(36.3,'semmjay'),(36.7,'semmdown'),(39.8,'semmjay'),(41.35,'semmdown')]
A42=Act([(42.2,dict(shr=8,near=(88.,104.,110.,1.))),(42.36,dict(near=SN(72,-6,None,.8),yaw=-.7,tilt=2.,shr=3,brow=.8)),(42.43,dict(nh='palm')),(42.8,dict(near=SN(75,4,None,.8))),(43.25,dict(near=(84.,97.,101.,1.),shr=-2,tilt=-1.)),(43.33,dict(nh='rest')),(44.15,dict(shr=9,yaw=-.2,tilt=2.5)),(44.6,dict(shr=0)),(45.5,dict(yaw=-.8,brow=.6)),(46.35,dict(drop=17,shr=-7,pitch=1.05,tilt=-4.,lean=1.,brow=.2))],41.9,47.8,rest=dict(SREST,yaw=-.6,pitch=.4))
E42=[(42.,'semmdown'),(42.25,'semmjay'),(43.8,'semmside'),(45.4,'semmjay'),(46.4,'semmdown')]
A47=Act([(47.75,dict(pitch=.1,yaw=-.6,tilt=1.)),(48.45,dict(shr=6,far=(92.,104.,110.,1.),near=(88.,104.,110.,1.))),(48.62,dict(far=SF(107,186,None,.9),near=SN(75,2,None,.78),shr=3,tilt=-1.5,brow=.8)),(48.7,dict(fh='palm',nh='palm')),(49.9,dict(far=SF(112,204,None,.9),near=SN(70,-16,None,.78),shr=9,brow=1.)),(50.4,dict(far=SF(107,188,None,.9),near=SN(75,2,None,.78),shr=2)),(51.0,dict(far=(98.,96.,90.,1.),near=(84.,97.,101.,1.),pitch=.6,yaw=.2,tilt=2.,drop=5)),(51.08,dict(fh='rest',nh='rest')),(51.75,dict(pitch=0,yaw=-.9,tilt=-2.,brow=1.,shr=5)),(52.9,dict(drop=13,shr=-4,pitch=.9,tilt=-3.,brow=.4))],47.3,54.,rest=dict(SREST,yaw=-.3,pitch=.8,drop=10))
E47=[(47.,'semmdown'),(47.85,'semmjay'),(51.05,'semmdown'),(51.75,'semmjay'),(53.0,'semmdown')]
A56=Act([(56.35,dict(pitch=.2,yaw=-.7,tilt=1.5)),(57.0,dict(shr=6,brow=1.)),(57.35,dict(shr=0)),(57.9,dict(pitch=.9,yaw=-.1,tilt=-3.,drop=9,brow=.5))],56.,59.8,rest=dict(SREST,yaw=-.3,pitch=.6))
def cshot(t0,s0,cx,cy,dur,who='dks',X=960,Y=540,Zc=2.8,Xr=-.35,A=None,ey=None,off=(0,0)):
    def f(t):
        T=t+t0;k=ez(t,-.4,dur);s=s0*(1+.045*k);M=sc_(s,cx,cy,X,Y);d=proom(roomcam(MORG,M,'ct',Zc,Xr+.02*k,off),T,.80);g=None
        if 'd' in who:
            a,th,g=desr(T,M);d=over(d,a)
        d=hang(d,T,M,_tug(T)) if 'k' in who else d
        if g:d=over(d,th)
        if 's' in who:d=over(d,tsem(T,M@mv(SMX+30,-23),A or A30,ey or E30,CB[1]))
        return finish(motes(d,T,.4,16,8),t)
    return f
def e_no(t):
    """he hears it"""
    T=t+56.2;k=ez(t,.2,3.4);s=1.62+.34*k;M=sc_(s,925,330,960,mx(440,470,k));d=proom(roomcam(MORG,M,'og',2.75,-.15,(40,0)),T,.76-.12*k);return finish(over(d,tsem(T,M,A56,[(56.,'semmdown'),(56.35,'semmjay'),(57.95,'semmdown')],(56.3,58.6))),t)
AJ5=Act([(53.95,dict(shr=11,drop=-4,tilt=-3.,yaw=.9,lean=1.2,far=(66.,48.,42.,1.),near=(104.,106.,108.,1.))),(54.03,dict(fh='open')),(54.4,dict(shr=5,drop=0,far=(68.,54.,50.,1.))),(54.95,dict(shr=9,far=(64.,40.,32.,1.),tilt=-1.)),(55.3,dict(shr=4,far=(68.,52.,48.,1.))),(55.95,dict(shr=-3,drop=7,far=(85.,84.,90.,1.),near=(97.,86.,88.,1.),tilt=2.,pitch=.3)),(56.03,dict(fh='rest'))],53.5,56.6,rest=dict(RESTJ,yaw=.6))
def e_jay(t):
    T=t+53.75;k=ez(t,-.4,3);s=1.34+.05*k;M=sc_(s,470,490,930,500);d=proom(roomcam(MORG,M,'og',2.7,.12,(-300,0)),T,.78);return finish(motes(over(d,tjay(T,M,AJ5,None,(55.75,))),T,.35,14,15),t)
def e_st(t):
    T=t+59.55;k=ez(t,-.2,3);cam=(mx(-1.15,-1.25,k),-.42,mx(1.5,1.85,k),1.,960,560);d=mroom(T,cam,.7,.86);d=glow(d,760,300,420,.10,(200,200,170));return finish(d,t,ez(t,2.3,.5))
S5=[(0,5.6,e1),(5.6,6.,e2),(11.6,4.4,e3),(16.,3.6,e4),(19.6,1.9,e5),(21.5,4.0,wash(21.5,lambda t:0)),(25.5,2.5,wash(25.5,lambda t:.72+.28*ez(t,-.2,2.6))),(28.,2.1,jaylook),(30.1,4.0,cshot(30.1,1.,960,560,8,X=950,Y=570)),(34.1,2.9,cshot(34.1,1.36,1310,410,6,'ks',X=960,Y=446,Xr=-.2)),(37.,2.9,cshot(37.,2.6,1075,455,4,'k',Zc=2.7,Xr=.1)),(39.9,2.2,cshot(39.9,1.03,960,560,8,X=950,Y=570)),(42.1,5.4,cshot(42.1,1.36,1310,410,8,'ks',X=960,Y=446,Xr=-.2,A=A42,ey=E42)),(47.5,6.25,cshot(47.5,1.34,1440,420,8,'s',X=960,Y=446,Xr=-.1,A=A47,ey=E47)),(53.75,2.45,e_jay),(56.2,3.35,e_no),(59.55,2.85,e_st)]
def frame(T):
    for a,n,f in S5:
        if T<a+n-1e-6:return f(T-a)
    return e_st(2.8)
