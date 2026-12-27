from hall import *
from shots import txt,label
from expr import bend
import lit;from lit import settle,window
_grade=grade
def grade(im,fit=None,**g):return lit.relit(im,**fit) if fit else _grade(im,**g)
DAY=dict(side=-1,k=.85,spread=1.,amb=(.66,.63,.62),keyc=(.40,.50,.56),rim=.75,rimc=(150,185,205))
def shut(im,E,ink=(16,16,24),lw=4):
    o=im.copy()
    for x,y,rx,ry,a,b in E:
        sk=tuple(float(v) for v in np.median(o[b-3:b+4,a-3:a+4,:3].reshape(-1,3),0));cv2.ellipse(o,(x,y),(rx,ry),0,0,360,(*sk,255),-1,cv2.LINE_AA);cv2.ellipse(o,(x,y),(int(rx*.98),int(ry*.62)),0,10,170,(*ink,255),lw,cv2.LINE_AA)
    return o
class Cast:
    """one drawing, graded once. faces are small patches laid on top: mouths (shut/half/open) and blinks"""
    def __init__(s,n,g,mouths,eyes_,talk=None,lw=4):
        b=rd(n);tk=rd(talk or n+'-talk');s.raw=b;s.g=grade(b,**g);s.base=pmul(s.g);s.p={}
        for w,(box,c,ro) in mouths.items():
            f=Face(b,tk,box,c,ro,None)
            for q in('half','open'):s.p[w+q]=s.crop(pmul(grade(f.v[q],**g)))
            yy,xx=np.mgrid[0:b.shape[0],0:b.shape[1]].astype(np.float32);x,y,ww,h=box;m=np.exp(-((xx-c[0])/(ww*.42))**2-((yy-c[1]-h*.12)/(h*.45))**2);j=cv2.remap(b,xx-3*m,yy-7*m,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE);s.p[w+'chew']=s.crop(pmul(grade(j,**g)))
        for w,E in eyes_.items():s.p[w+'blink']=s.crop(pmul(grade(shut(b,E,lw=lw),**g)))
        s.c={}
    def look(s,name,E,gx,gy,g,lid=.16,skin=(170,200,245)):s.p[name]=s.crop(pmul(grade(eyes(s.raw,E,gx,gy,lid,skin),**g)))
    def face(s,name,F,g,see=None):s.p[name]=s.crop(pmul(grade(bend(eyes(s.raw,*see) if see else s.raw,F),**g)))
    def crop(s,im):
        d=np.abs(im.astype(int)-s.base).max(2)>2;ys,xs=np.where(d);x0,x1,y0,y1=xs.min(),xs.max()+1,ys.min(),ys.max()+1;return x0,y0,im[y0:y1,x0:x1].copy(),d[y0:y1,x0:x1]
    def im(s,keys):
        k=tuple(sorted(q for q in keys if q))
        if not k:return s.base
        if k not in s.c:
            o=s.base.copy()
            for q in k:x,y,p,m=s.p[q];r=o[y:y+p.shape[0],x:x+p.shape[1]];r[m]=p[m]
            if len(s.c)>12:s.c.clear()
            s.c[k]=o
        return s.c[k]
# ------------------------------------------------ the lines: (file, from, to) -> when they are said. all mouths follow the real sound
A='/home/claude/w/ep1d/aud/'
L=[('nurse','a',0.05,2.29,1.14),('nurse','a',2.43,3.54,3.61),('anna','a',3.26,4.44,4.97),('nurse','a',4.81,7.36,6.50),('anna','a',6.51,8.24,9.56),
   ('des','a',0.05,2.44,15.66),
   ('mate','a',0.05,3.50,19.59),('mate','a',3.50,5.44,23.42),('mate','a',7.03,9.30,25.71),('mate','a',9.27,10.50,28.17),('mate','a',11.73,13.41,29.99),('mate','a',13.41,15.36,31.93),('mate','a',15.33,16.68,34.14),
   ('des','a',4.16,6.48,42.42),('jay','a',0.10,2.31,44.94),('mate','a',17.97,19.03,47.89),('mate','a',19.03,20.09,49.15),('mate','a',20.09,21.34,50.42),
   ('anna','a',9.49,10.84,54.29),('nurse','a',8.39,9.68,55.95),('nurse','a',9.65,10.33,57.44),
   ('nurse','a',11.33,12.67,59.59),('nurse','a',12.66,14.90,61.06),('nurse','a',14.89,16.94,63.39),
   ('semm','a',0.12,2.26,66.80),('anna','a',12.02,13.46,69.31),('semm','a',3.17,5.07,71.11),('anna','a',14.55,15.98,73.53),('semm','a',6.10,8.24,75.54),('semm','a',8.23,10.46,77.89)]
SW=dict(nurse=.05,anna=.05)
_E={}
def mouth(who,T):
    """shut / half / open from the loudness of that very recording, held on twos so it does not chatter"""
    T=math.floor(T*12)/12+1/48
    for w,k,a,b,t in L:
        if w==who and t<=T<t+b-a:
            f=A+w+k+'.mp3'
            if f not in _E:_E[f]=env(f)
            e=_E[f];i=int((T-t+a)*24);v=max(e[min(i,len(e)-1)],e[min(i+1,len(e)-1)]);return who+'open' if v>.62 else(who+'half' if v>.16 else None)
    return None
def blink(who,T,ts):return who+'blink' if any(b<=T<b+.13 for b in ts) else None
# ------------------------------------------------ people
ROOM=dict(fit=dict(figs=((320,960),(1040,1640))));ROOM2=dict(fit=dict(figs=((180,900),(1130,1740))))
AN=Cast('annanurse',ROOM,dict(nurse=((725,307,123,99),(800,345),16),anna=((1385,332,90,82),(1422,358),15)),dict(nurse=[(781,257,25,19,818,262),(846,261,17,17,818,262)],anna=[(1387,282,20,22,1428,268),(1460,281,25,23,1428,268)]))
AN.look('nurseaway',[(781,257,21,15),(846,261,13,14)],-.9,.1,ROOM);AN.look('annaaway',[(1387,282,16,19),(1460,281,21,20)],-.95,.0,ROOM,lid=.02)
AN.face('nursesad',[('ends',800,345,52,34,17),('tilt',782,222,44,30,7),('tilt',846,226,36,28,-6)],ROOM)
AN.face('nursestare',[('ends',800,345,52,34,14),('up',782,222,48,32,11),('up',846,226,40,32,11)],ROOM)
AN.face('annastare',[('up',1387,240,46,34,11),('up',1462,240,52,34,11)],ROOM,([(1387,282,16,19),(1460,281,21,20)],-.95,.0,.02,(170,200,245)))
AN.face('nursestaraway',[('ends',800,345,52,34,14),('up',782,222,48,32,11),('up',846,226,40,32,11)],ROOM,([(781,257,21,15),(846,261,13,14)],-.9,.1,.16,(170,200,245)))
ANs=Skin(AN.g,[((600,960),(640,440)),((705,370),(760,110)),((820,610),(1070,640)),((1450,940),(1430,470)),((1440,410),(1440,170)),((900,980),(1180,720)),((560,300),(600,120))],sig=60,step=24)
SA=Cast('semmanna',ROOM2,dict(semm=((585,363,203,136),(695,425),18),anna=((1410,400,130,105),(1460,440),17)),dict(semm=[(672,302,29,20,712,312),(752,301,20,20,712,312)],anna=[(1415,340,24,18,1457,352),(1503,340,31,20,1457,352)]))
SA.face('annasoft',[('tilt',1415,296,46,34,11),('tilt',1503,296,54,34,-11),('up',1415,296,46,34,4),('up',1503,296,54,34,4)],ROOM2)
SAs=Skin(SA.g,[((430,1040),(420,540)),((590,450),(640,130)),((800,650),(650,840)),((1560,1010),(1480,580)),((1490,510),(1490,190)),((1050,1040),(1240,880)),((440,250),(480,140))],sig=66,step=24)
CG=dict(fit=dict(lit=(.84,.90,.93)))
CR=Cast('crew3',CG,dict(des=((262,238,125,90),(318,262),14),jay=((955,232,92,78),(1010,257),13),mate=((1540,290,110,80),(1605,330),13)),dict(des=[(294,181,17,17,318,205),(341,187,20,17,318,205)],jay=[(982,197,20,18,1010,200),(1036,196,14,17,1010,200)],mate=[(1563,282,38,40,1500,300),(1629,258,35,39,1500,300)]))
CR.look('desright',[(294,181,14,14),(341,187,17,14)],.95,.0,CG,lid=.06)
side_=lambda a,b:lay(CR.g,a,b)
def lay(im,a,b):o=im.copy();o[:,:a]=0;o[:,b:]=0;return o
CD=Skin(lay(CR.g,0,640),[((330,1060),(330,760)),((330,720),(330,420)),((320,370),(330,90)),((480,620),(530,480)),((230,780),(330,900)),((210,150),(480,190))],sig=46,step=22)
CJ=Skin(lay(CR.g,640,1250),[((980,1060),(980,780)),((970,740),(980,430)),((990,370),(980,90)),((1140,520),(1070,300)),((860,560),(850,860))],sig=46,step=22)
CM=Skin(lay(CR.g,1250,1920),[((1540,1060),(1570,760)),((1570,740),(1560,440)),((1590,330),(1490,160)),((1580,520),(1690,520)),((1700,520),(1840,460)),((1420,600),(1520,700)),((1400,300),(1360,480)),((1650,150),(1840,90)),((1665,185),(1731,328)),((1832,452),(1826,345))],sig=40,step=20)
PG=dict(side=1,k=.25,spread=1.,amb=(.88,.88,.88),keyc=(.10,.22,.30),rim=.0)
PD=Cast('podes',PG,dict(des=((985,408,112,102),(1040,452),14)),dict(des=[(1050,380,21,17,1072,372),(1094,384,14,16,1072,372)]));PE=pmul(grade(rd('pod-empty'),**PG))
# ------------------------------------------------ shared
TX=dict(t0=Sp(txt('Des & Mate',54,col=(240,190,110))),t1=Sp(txt('THE BEST DOCTOR',118)),t2=Sp(txt('IN VIENNA',118)),n1=Sp(txt('Doctor Ignaz Semmelweis',56)))
_MK={q:np.exp(-(np.add.outer((np.arange(2*q+5)-q-2)**2,(np.arange(2*q+5)-q-2)**2))/(2*(q*.62)**2))[...,None] for q in range(2,7)}
def motes(d,t,a=.5,n=34,seed=1,x0=0,x1=W,y0=60,y1=900):
    r=np.random.default_rng(seed)
    for i in range(n):
        x=(r.random()*(x1-x0)+x0+t*(8+10*r.random())+14*math.sin(t*.7+i));y=y0+((r.random()*(y1-y0)-t*(5+9*r.random()))%(y1-y0));s=r.random();g=a*(.35+.65*abs(math.sin(t*.6+i*1.7)));q=int(2+3*s)
        x=int(x)%W;y=int(y);K=_MK[q]
        if q+4<x<W-q-5 and q+4<y<H-q-5:R=d[y-q-2:y+q+3,x-q-2:x+q+3];R[:]=cv2.add(R,(K*(np.array([150,190,215])*g*.6)).astype(np.uint8))
    return d
def beams(d,t,a=.10):
    """daylight through the left windows"""
    m=np.zeros((H//4,W//4),np.uint8)
    for x in(70,190,300):cv2.fillPoly(m,[np.array([(x-60,-20),(x-10,-20),(x+210,300),(x+90,300)],np.int32)],int(255*a*(1+.08*math.sin(t*.8+x))))
    m=cv2.resize(cv2.GaussianBlur(m,(0,0),9),(W,H));return cv2.add(d,cv2.merge([cv2.convertScaleAbs(m,alpha=v) for v in(.70,.86,.96)]))
def at(room,cam,X,Z,hu,hpx,ax,ay,Y=1.):
    """place a drawing in the room. hu: height in room units of hpx drawing pixels"""
    x,y=room.P(X,Y,Z,cam);s=room.k(Z,cam)*hu/hpx;return np.array([[s,0,x-ax*s],[0,s,y-ay*s]],float),s,x,y
WIN2=window([(560,330),(1010,250),(1330,1010),(760,1080)],3,4,7);WIN11=window([(330,250),(800,200),(1190,1010),(560,1080)],3,4,7)
def pair1(d,T,cam,look=0,b=0,anna_up=0,dread=0,nl=0,bl=((),()),away=()):
    M,s,x,y=at(HALL,cam,1.12,4.6,.88,1000,980,1050);u=T;br=math.sin(u*2.1);bN=math.sin(u*1.6+1)
    tn=math.sin(u*2.6)*.5;an=mouth('anna',T);nu=mouth('nurse',T);TN=rot((600,1000),.35*bN+.8*nl);TA=rot((1450,960),.5*br-1.2*dread,(1450,960-3*br));hn=rot((705,370),1.6*math.sin(u*1.3)+(1.6*tn if nu else 0)-7*nl,TN[0]@np.array([705,370])+TN[1]);ha=rot((1440,400),1.2*math.sin(u*1.1+2)+(1.4*tn if an else 0)+look,TA[0]@np.array([1440,400])+TA[1]+np.array([0,-anna_up]));I=(np.eye(2),np.zeros(2))
    im=AN.im([an,nu,blink('nurse',T,bl[0]),blink('anna',T,bl[1])]+list(away));q=ANs.draw([TN,hn,I,TA,ha,I,hn],M,im);cu=s>.75;return settle(d,q,yf=(M@np.array([980,1046,1]))[1],wall=(120*s,26*s,1.02,.34,4*s+1),floor=None,wallx=(M@np.array([1240,500,1]))[0])
# ------------------------------------------------ 1  a corridor, two doors, twenty to four
def s1(t):
    k=ez(t,-.5,5);cam=(.05+.30*k,-.02,.0+1.15*k,1.02,1190-60*k,640);d=HALL.draw(cam,dark=.94);d=pair1(d,t,cam,bl=((2.1,),(1.2,)));d=motes(d,t);return finish(d,t,1-ez(t,.05,.8))
# ------------------------------------------------ 2  close on the two of them
def s2(t0,k0=0.):
    def f(t):
        T=t+t0;k=ez(t,0,9)+k0;cam=(1.04+.03*k,.40,3.40+.10*k,1.03,935-14*k,352);d=HALL.draw(cam,b=0,dark=.88);nl=ez(T,10.75,.5)*(T<20);d=pair1(d,T,cam,away=(['nurseaway'] if 10.8<T<11.5 else [])+(['nursesad'] if 10.6<T<15 else [])+(['nursestaraway','annastare'] if 17.8<T<19.4 else [])+(['nursestare'] if 53.8<T<55.9 else [])+(['annaaway'] if 54.<T<56.2 else []),nl=nl,dread=ez(T,9.4,1.2)*(T<20),look=-3*ez(T,9.5,.8)*(T<20),bl=((4.4,8.1,10.5,56.0),(5.9,8.9,56.3)));d=motes(d,T,.45,22,3);return finish(d,t)
    return f
# ------------------------------------------------ 3  Door One
def s3(t):
    k=ez(t,-.2,2.9);cam=(mx(.3,-1.45,k),mx(-.05,-.35,k),mx(5.2,11.0,k),1.,960,mx(610,560,k));d=HALL.draw(cam,b=.7,dark=.90-.16*k);d=motes(d,t+11,.4,18,5);return finish(d,t)
# ------------------------------------------------ 4  a door opens where there is no door
WALL=cv2.imread(CUT+'bg-ward-bedside.png')
_a,_b_,_c_,_d_=1400,1800,2290,2710;_p2=WALL[_a:_b_,_c_-560:_d_-560].copy();_w=np.zeros((_b_-_a,_d_-_c_),np.float32);_w[24:-8,24:-24]=1;_w=cv2.GaussianBlur(_w,(0,0),8)[...,None];WALL[_a:_b_,_c_:_d_]=(WALL[_a:_b_,_c_:_d_]*(1-_w)+_p2*_w).astype(np.uint8)
def wall(z,cx,cy,b=1.2,dark=.92):
    M=np.array([[z/2,0,960-cx*z],[0,z/2,540-cy*z]],float);return blur3(cv2.convertScaleAbs(cv2.warpAffine(WALL,M,(W,H),flags=cv2.INTER_AREA if z<1.6 else cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE),alpha=dark),b)
_leaf=np.s_[100:1020,455:812];_q=rd('pod-empty');LEAF=_q[_leaf].copy();_z=np.zeros(LEAF.shape[:2],np.uint8);cv2.rectangle(_z,(0,0),(LEAF.shape[1],LEAF.shape[0]),255,-1)
_lm=np.zeros(_q.shape[:2],np.uint8);cv2.fillPoly(_lm,[np.array([(455,400),(470,250),(520,150),(610,95),(690,100),(760,150),(800,230),(812,330),(812,900),(790,960),(740,1010),(680,1035),(600,1035),(530,990),(480,900),(455,800)],np.int32)],255,cv2.LINE_AA)
LEAF[...,3]=cv2.min(LEAF[...,3],_lm[_leaf]);LEAFg=pmul(grade(LEAF[:, ::-1],**PG))
def frameonly(im):o=im.copy();q=_lm[...,None]>127;o=np.where(q,0,o);o[:,:806]=0;return o.astype(np.uint8)
def pod(d,x,y,s,open_,inside,T=0,keys=(),lift=0,Tw=None):
    """the copper door: frame, whatever is inside, and its leaf swinging on real hinges on the left"""
    M=np.array([[s,0,x-1055*s],[0,s,y-1035*s]],float);src=PD.im(keys) if inside else PE;L=src if open_>=1 else frameonly(src);d=over(d,PODs.draw(Tw or [ID_]*4,M,L) if inside else cv2.warpAffine(L,M,(W,H),flags=cv2.INTER_AREA))
    if open_<1:
        th=math.pi*open_;h,w=LEAFg.shape[:2];hx=812;c=math.cos(th);z=math.sin(th);wd=w*(1.17+.17*c)*c;gy=1+.16*z;y0,y1=100,1022;ym=560;P=[(hx,y0),(hx+wd,ym+(y0-ym)*gy),(hx+wd,ym+(y1-ym)*gy),(hx,y1)];B=np.float32([M@np.array([a,b,1]) for a,b in P]);sh=cv2.convertScaleAbs(LEAFg,alpha=1-.35*z);sh[...,3]=LEAFg[...,3];d=over(d,cv2.warpPerspective(sh,cv2.getPerspectiveTransform(np.float32([(0,0),(w,0),(w,h),(0,h)]),B),(W,H),flags=cv2.INTER_AREA))
    return d
ID_=(np.eye(2),np.zeros(2));PODs=Skin(PD.g,[((1000,1000),(1000,560)),((1010,480),(1030,300)),((1190,640),(1200,460)),((700,1000),(700,100)),((1055,95),(1060,75)),((1270,150),(1270,950)),((1000,1030),(1100,1030)),((890,220),(850,900)),((1230,200),(1235,900))],sig=30,step=20)
def podT(T,chew=0,wr=0):
    br=math.sin(T*2.);tr=rot((1000,1000),.25*br);h=rot((1020,480),1.1*math.sin(T*1.2)+.9*chew*math.sin(T*9),tr[0]@np.array([1020,480])+tr[1]);return[tr,h,rot((1195,640),.9*math.sin(T*1.7)),ID_,ID_,ID_,ID_,ID_,ID_]
def s4(t):
    T=t+13.9;k=ez(t,1.2,4);z=1.12+.10*k;d=wall(z,900,560,1.4,.88);op=ez(t,.90,.85);seam=ez(t,.05,.35);fx,fy,s=930,1010,.94*z/1.12
    if t>.05:
        # light first: a crack in the shape of a door
        if t<.42:
            q=PE[...,3].copy();q[_lm>127]=0;q[:,:806]=0;q=cv2.warpAffine(q,np.array([[s,0,fx-1055*s],[0,s,fy-1035*s]],float),(W,H));e=cv2.dilate(q,np.ones((5,5),np.uint8))-cv2.erode(q,np.ones((9,9),np.uint8));e=cv2.GaussianBlur(e,(0,0),5);d=cv2.add(d,cv2.merge([cv2.convertScaleAbs(e,alpha=v*seam*1.6) for v in(.45,.8,1.)]))
        if t>.36:
            a=ez(t,.36,.12);e=pod(d.copy(),fx,fy,s,op,True,T,[mouth('des',T),blink('des',T,(17.95,))],Tw=podT(T));d=cv2.addWeighted(e,a,d,1-a,0) if a<1 else e
        d=glow(d,fx+10,fy-520*s,760*(.4+.6*op),(.10+.24*op)*seam,(120,205,255));
        if op>0:d=glow(d,fx-20,fy+40,520*op,.20*op,(110,190,250))
    jolt=6*math.exp(-max(0,t-1.68)*11)*math.sin((t-1.68)*55)*(t>1.68)
    if abs(jolt)>.2:d=cv2.warpAffine(d,np.float32([[1,0,0],[0,1,jolt]]),(W,H),borderMode=cv2.BORDER_REPLICATE)
    d=motes(d,T,.5,26,7);return finish(d,t)
# ------------------------------------------------ 5  Mate explains the doors
def s6(t):
    T=t+19.4;k=ez(T,25.05,1.6);p=ez(t,0,6)*(1-k)+ez(T,26.2,4)*k*.8;cam=(mx(-1.52,.02,k),-.32,11.05+.45*p-.35*math.sin(k*math.pi),1.,960,548);d=HALL.draw(cam,b=.7,dark=mx(.70,.98,k));d=motes(d,T,.4,18,5)
    if k<1:d=cv2.convertScaleAbs(d,alpha=1-.0*k)
    return finish(d,t)
def s7(t):
    T=t+29.7;k=ez(t,-.3,6.2);z=1.34+.16*k;d=wall(z,900,520,2.6,.80);s=1.42+.10*k;fx,fy=1040,1420+60*k;m=[None,'deschew'][int(T*3.3)%2] if T<36.0 else None;d=pod(d,fx,fy,s,1,True,T,[m,blink('des',T,(31.3,33.6,35.4))],Tw=podT(T,chew=1));d=glow(d,fx+20,fy-560*s,900,.20,(120,205,255));d=motes(d,T,.5,26,7);return finish(d,t)
# ------------------------------------------------ 6  title
def s8(t):
    k=ez(t,-.3,5);cam=(-.55,-.30,9.3+.8*k,1.,960,590);d=HALL.draw(cam,b=1.6*ez(t,.1,.6),dark=.90-.38*ez(t,.05,.7));a=ez(t,.35,.6);d=label(d,TX['t0'],960,470,a);d=label(d,TX['t1'],960,604,a);d=label(d,TX['t2'],960,746,ez(t,.75,.6));return finish(d,t)
# ------------------------------------------------ 7  the crew. the door goes
def crew(d,T,s,x,y,arm=0,des=0,jay=0,mat=0,bl=((),(),())):
    M=np.array([[s,0,x],[0,s,y]],float)
    st=lambda d,q:settle(d,q,yf=y+1064*s,wall=(95*s,-150*s,.93,.24,5*s+1),floor=(.55,.10,.32,4*s+1))
    im=CR.im([mouth('des',T),'desright' if 41.75<T<44.95 else None,mouth('jay',T),mouth('mate',T),blink('des',T,bl[0]),blink('jay',T,bl[1]),blink('mate',T,bl[2])]);n=lambda f,p=0:math.sin(T*f+p)
    def big(S,b,extra):return over(d,S.draw(b,M,im))
    td=rot((330,730),.6*n(1.7));hd=rot((325,380),1.5*n(1.1)+des,td[0]@np.array([325,380])+td[1]);d=st(d,CD.draw([ID_,td,hd,rot((420,640),1.2*n(1.7,.6)-6*arm*0,td[0]@np.array([420,640])+td[1]),ID_,hd],M,im))
    tj=rot((975,770),.6*n(1.5,1));hj=rot((990,380),1.4*n(1.2,2)+jay,tj[0]@np.array([990,380])+tj[1]);d=st(d,CJ.draw([ID_,tj,hj,hj,tj],M,im))
    tm=rot((1570,760),1.2*n(1.4,2));hm=rot((1580,430),2.2*n(1.6,1)+mat,tm[0]@np.array([1580,430])+tm[1]);sh=tm[0]@np.array([1580,520])+tm[1];a=62*arm;up=rot((1580,520),a,sh);E1=up[0]@np.array([1695,520])+up[1];fo=rot((1695,520),a+34*arm,E1);W1=fo[0]@np.array([1830,470])+fo[1];ha=rot((1830,470),(a+34*arm)+58*arm,W1);lf=rot((1520,190),5*n(1.9),hm[0]@np.array([1520,190])+hm[1]);rf=rot((1640,180),-5*n(1.9,.8)+9*arm,hm[0]@np.array([1640,180])+hm[1]);d=st(d,CM.draw([ID_,tm,hm,up,fo,tm,lf,rf,hm,ha],M,im));return d
def s9(t):
    T=t+40.5;cl2=T>=44.95;k=ez(t,-.5,5) if not cl2 else ez(T,44.6,10);z=1.10+.04*k if not cl2 else 1.62+.12*k;d=wall(z,960+10*k if not cl2 else 1020+20*k,560 if not cl2 else 470,1.6 if not cl2 else 2.6,.90 if not cl2 else .84);s=.80*z/1.10 if not cl2 else 1.26+.07*k;x,y=(960-985*s-14*k,1022-1050*s+8*k) if not cl2 else (895-1290*s,96-60*s-8*k);px,py=x+1800*s,y+1062*s;ps=.86*s/.8
    cl_=ez(t,.15,.45);go=ez(t,1.0,.32)
    if go<1:
        e=pod(d.copy(),px,py,ps,1-cl_,False);e=glow(e,px,py-520*ps,620,.24*(1-cl_)+.06,(120,205,255));d=cv2.addWeighted(e,1-go,d,go,0) if go>0 else e
        if go>0:d=glow(d,px,py-520*ps,700,.5*math.sin(go*math.pi),(150,220,255))
    d=crew(d,T,s,x,y,arm=ez(T,46.75,.17),des=-3*ez(T,41.7,.4)+5*ez(T,42.3,.3),jay=3*ez(T,45.1,.4),mat=-4*ez(T,46.7,.2),bl=((42.0,44.9,49.6),(43.6,46.9,51.2),(44.2,46.72,49.05,51.6)));d=motes(d,T,.45,24,9);return finish(d,t)
# ------------------------------------------------ 8  he comes up two at a time
SG=dict(fit=dict(L=(-.9,-.25),lit=(.84,.90,.93),shade=(.60,.58,.60),width=40,solid=201));_sm=rd('semmw')
def towel(im):
    o=im.copy();P=np.array([(742,985),(790,1010),(850,1030),(905,1000),(918,1040),(900,1120),(912,1205),(868,1190),(836,1215),(806,1180),(770,1192),(758,1110),(740,1050)],np.int32);m=np.zeros(o.shape[:2],np.uint8);cv2.fillPoly(m,[P],255,cv2.LINE_AA);b=np.zeros_like(o);b[...,:3]=(226,234,238);b[...,3]=m
    for l in([(790,1030),(784,1100),(792,1170)],[(846,1050),(838,1120),(842,1190)],[(885,1040),(878,1110),(886,1170)]):cv2.polylines(b,[np.array(l,np.int32)],False,(170,180,188,255),5,cv2.LINE_AA)
    b[...,3]=cv2.min(b[...,3],m);cv2.polylines(b,[P],True,(20,22,30,255),9,cv2.LINE_AA);a=(b[...,3:]/255.)
    # behind the hands: only where there is no hand skin
    sk=(o[...,2].astype(int)-o[...,0]>60)&(o[...,3]>128);sk=cv2.dilate(sk.astype(np.uint8),np.ones((9,9),np.uint8));hz=np.zeros_like(m);cv2.fillPoly(hz,[np.array([(700,870),(920,870),(925,1060),(700,1060)],np.int32)],1);a=np.where(((sk>0)&(hz>0))[...,None],0,a);o[...,:3]=(o[...,:3]*(1-a)+b[...,:3]*a).astype(np.uint8);o[...,3]=np.maximum(o[...,3],(a[...,0]*255).astype(np.uint8));return o
_st=towel(_sm);SMg=grade(_st,**SG);SMb=pmul(grade(shut(_st,[(597,338,36,26,560,330),(686,340,24,26,640,330)],lw=6),**SG));SMs=Skin(SMg,[((520,1500),(520,680)),((540,540),(620,180)),((420,900),(740,960)),((760,960),(890,1000)),((800,1080),(840,1180))],sig=70,step=30)
_ed=np.zeros((H,W),np.uint8);cv2.fillPoly(_ed,[np.array([(-400,1000),(330,905),(420,900),(620,905),(1270,928),(1690,940),(1760,930),(2320,1010),(2320,1400),(-400,1400)],np.int32)],255,cv2.LINE_AA)
_sf=rd('semm-front');SFg=grade(_sf,**SG);SFb=pmul(grade(shut(_sf,[(961,242,24,17,1000,235),(1040,241,21,16,1000,235)]),**SG));SFs=Skin(SFg,[((985,1075),(985,860)),((985,800),(985,440)),((985,370),(975,120)),((860,640),(1030,620)),((1200,640),(1110,560)),((780,560),(1200,560))],sig=60,step=24)
# the climb: four drawn poses. A = one knee up, B = that foot planted in front. feet stay where they land
_cs=rd('semm-climb')
def _fig(a,b):o=np.zeros_like(_cs);o[:,a:b]=_cs[:,a:b];return o
def _swaplegs(im,cx,y=640,f=7):
    """the other foot in front: same body, legs mirrored below the waistcoat"""
    h,w=im.shape[:2];m=cv2.warpAffine(im,np.float32([[-1,0,2*cx],[0,1,0]]),(w,h));k=np.clip((np.arange(h)-y)/f+.5,0,1)[:,None,None];return(im*(1-k)+m*k).astype(np.uint8)
_A0,_B0,_A1=_fig(60,520),_fig(530,960),_fig(970,1400)
# (drawing, middle of the body, planted foot x, lifted leg bone, lifted side)
CSG=dict(fit=dict(SG['fit'],width=28,solid=141));CLg={k:pmul(grade(v,**CSG)) for k,v in dict(A0=_A0,B0=_B0,A1=_A1,B1=_swaplegs(_B0,748)).items()}
CLc=dict(A0=(296,342),B0=(748,668),A1=(1186,1138),B1=(748,828))   # 0: the leg on the left of the picture is the one stepping
CLs={'A0':Skin(CLg['A0'],[((300,560),(300,150)),((345,640),(340,1000)),((205,640),(205,840)),((440,520),(430,740)),((130,560),(130,720))],sig=38,step=18),'A1':Skin(CLg['A1'],[((1190,560),(1190,150)),((1140,640),(1135,1000)),((1268,640),(1268,840)),((1040,520),(1050,740)),((1350,560),(1350,720))],sig=38,step=18)}
# where each foot lands: y on the painting, size. first the landing, then the treads two at a time, then the floor at the top
FEET=[(806,.186),(832,.215),(866,.255),(891,.318),(928,.415),(966,.560),(1016,.660),(1087,.785),(1165,.930),(1262,1.105),(1370,1.300)]
SD=.285;T0=.10
def _spot(n,cam):
    """planted foot n on screen, the size there, and the middle of the body"""
    y,z=FEET[n];x=1190-110*((z-.186)/1.114)**.8;Z=1300./(y-650);px,py=STAIR.P((x-1205)/1300*Z,1.,Z,cam);sz=z*STAIR.k(Z,cam)/(1300/Z);return px+(-46 if n%2 else 46)*sz,py,sz,px
def climb(t,cam):
    """-> layer, foot line, size, and where it was put. the planted foot is pinned; the head travels on its own smooth path"""
    N=len(FEET)-1;u=max(0,(t-T0)/SD);n=min(N,int(u)+1);f=u-int(u) if int(u)+1<=N else 1.
    px,py,z,mid=_spot(n,cam);qx,qy,qz,qm=_spot(n-1,cam);end=n==N;nx,ny,nz,nm=_spot(min(n+1,N),cam);hd=lambda y,z:y-935*z;g_=f if not end else 0
    hy=mx(hd(py,z),hd(ny,nz),g_)-(26*z*math.sin(g_*math.pi)**1.5 if not end else 0);hx=mx(mid,nm,g_)+(10 if n%2==0 else -10)*z*math.sin(g_*math.pi)
    sz=mx(qz**.45*z**.55,z,min(1,f/.42)) if f<.42 or end else z*(nz/z)**(.40*(f-.42)/.58);
    if end:sz=mx(qz**.45*z**.55,z,min(1,(u-N+1)/.42))
    if f<.42 or end:
        k='B0' if n%2 else 'B1';top=94;cx,fx=CLc[k];sy=(py-hy)/(1029-top);sh=(hx-px-(cx-fx)*sz)/879;M=np.array([[sz,-sh,px-fx*sz+sh*1029],[0,sy,py-1029*sy]],float);q=cv2.warpAffine(CLg[k],M,(W,H),flags=cv2.INTER_AREA)
    else:
        k='A1' if n%2 else 'A0';top=71;g=(f-.42)/.58;cx,fx=CLc[k];sy=(py-hy)/(1029-top);sh=(hx-px-(cx-fx)*sz)/879;M=np.array([[sz,-sh,px-fx*sz+sh*1029],[0,sy,py-1029*sy]],float);l=math.sin(min(1,.18+g*.86)*math.pi)**.7;leg=(np.eye(2),np.array([0.,62*(1-l)]));q=CLs[k].draw([ID_,ID_,leg,ID_,ID_],M)
    return q,py,sz,M
def s10(t):
    T=t+59.0;k=ez(t,-.4,7);cam=(0,0,.02+.16*k,1.03+.05*k,1205-20*k,650);d=STAIR.draw(cam,b=0,dark=.84)
    te=T0+SD*(len(FEET)-1)+.12;a_=ez(t,te,.08)
    def put_(d,q,py,z,wall):
        g=min(1,(z-.18)/.5);dm=mx(.60,1.,g);q=cv2.multiply(q,(dm,dm,dm,1.)) if dm<1 else q
        return settle(d,q,yf=py if py<1120 else None,wall=None,floor=(.60,.10,.34,2+3*z),touch=.9)
    if a_<1:q,py,z,_=climb(t,cam);e=put_(d.copy() if a_>0 else d,q,py,z,True)
    if a_>0:
        z,MF=climb(te+.2,cam)[2:];v=ez(t,te,.9);rb=math.sin((t-te)*9)*v*(1-.55*ez(t,te+1.2,.5));br=math.sin((t-te)*1.8)
        # the big drawing goes exactly where the small one stands
        S=1/1.4314;R=np.array([[S,0,530-677.96*S],[0,S,72.92*S],[0,0,1]]);PN=(np.vstack([MF,[0,0,1]])@R)[:2];tb=rot((980,1000),.3*rb+.4*br);hb=rot((985,400),1.1*math.sin((t-te)*1.5)-.5*rb,tb[0]@np.array([985,400])+tb[1]);r1=rot((800,640),2.4*rb,tb[0]@np.array([800+3*rb,640])+tb[1]);r2=rot((1180,640),-2.6*rb,tb[0]@np.array([1180-3*rb,640])+tb[1])
        w=put_(d.copy(),SFs.draw([ID_,tb,hb,r1,r2,tb],PN,SFb if any(b<t<b+.13 for b in(3.75,5.3)) else None),1400,z,True);d=w if a_>=1 else cv2.addWeighted(w,a_,e,1-a_,0)
    else:d=e
    d=motes(d,T,.35,16,11);a=ez(t,3.0,.5);d=label(d,TX['n1'],1550,150,a);return finish(d,t)
# ------------------------------------------------ 9  down on the floor with her
def s11(t):
    T=t+66.;k=ez(T,74.8,3.2);k2=ez(t,0,10);cam=(1.02-.05*k-.02*k2,.34,3.45+.10*k2+.10*k,1.05,935+20*k,280);d=HALL.draw(cam,b=0,dark=.88);s=1.08+.02*k2+.13*k;M=np.array([[s,0,mx(960,900,k)-mx(925,800,k)*s],[0,s,mx(-28,-46,k)-4*k2]],float);dn=ez(t,.05,.75);n=lambda f,p=0:math.sin(T*f+p)
    q=M@np.array([500,1080,1]);an=mouth('anna',T);se=mouth('semm',T);tn=math.sin(T*2.7);TS=rot((430,1050),-3.5*(1-dn)+.5*n(1.7)+1.4*ez(T,75.3,.8),(430+30*(1-dn),1050-46*(1-dn)-2*n(1.7)));HS=rot((590,450),1.0*n(1.2)+(1.3*tn if se else 0)-3*ez(T,71.2,.4)*(1-ez(T,73.4,.4))+4*ez(T,74.95,.5)*(1-ez(T,77.6,.6)),TS[0]@np.array([590,450])+TS[1]);AR_=(np.eye(2),np.array([20*(1-dn),-46*(1-dn)]));TA=rot((1560,1010),.5*n(2.1,1));HA=rot((1490,510),1.0*n(1.3,2)+(1.4*tn if an else 0)-3*ez(T,69.2,.3)*(1-ez(T,70.9,.4))+3.5*ez(T,73.3,.4),TA[0]@np.array([1490,510])+TA[1])
    im=SA.im([an,se,'annasoft' if T>73.43 else None,blink('semm',T,(66.75,69.9,71.15,74.8,77.7)),blink('anna',T,(68.8,71.3,73.35,76.9))]);d=settle(d,SAs.draw([TS,HS,AR_,TA,HA,ID_,HS],M,im),yf=1130,wall=(130,26,1.02,.34,5),wallx=(M@np.array([1240,500,1]))[0]);d=motes(d,T,.45,22,3);return finish(d,t)
SH=[(0,3.45,s1),(3.45,8.05,s2(3.45)),(11.5,2.4,s3),(13.9,3.9,s4),(17.8,1.6,None),(19.4,10.3,s6),(29.7,6.7,s7),(36.4,4.1,s8),(40.5,13.3,s9),(53.8,5.2,s2(53.8,.3)),(59.,7.,s10),(66.,15.6,s11)];END=81.6
_b2=s2(17.8,.2)
def s5(t):return _b2(t)
SH[4]=(17.8,1.6,s5)
CUTS=[(29.4,29.7),(39.55,40.5),(51.95,54.1)]
def story(F):
    """film time -> story time"""
    for a,b in CUTS:
        if F>=a-1e-6:F+=b-a
    return F
def film(T):return T-sum(min(max(T-a,0),b-a) for a,b in CUTS)
FEND=film(END)
def frame(F):
    T=story(F)
    for a,n,f in SH:
        if T<a+n-1e-6:return f(T-a)
    return s11(15.55)
