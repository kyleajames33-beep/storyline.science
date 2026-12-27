"""Episode 1, scene 6 from 'Doctor, please!' to the bench"""
from p6 import *
import p6parts as K
from puppet import _dir
import p6
from wallclock import clock
L6B=[('anna',*ln('anna1b',4,.2)),('semm',*ln('semm3b',3,2.0)),('nurse',*ln('nurse1b',2,5.85)),('semm',*ln('semm3b',4,14.5)),('semm',*ln('semm3b',5,25.6))]
END=32.9
L6S=[('anna',*ln('anna1b',4,.2)),('semm',*ln('semm3b',3,2.0)),('nurse',*ln('nurse1b',2,5.85)),('semm',*ln('semm3b',4,15.35)),('semm',*ln('semm3b',5,28.9))]
LN[:]=L6B
def comp(im,i):
    """one of the people in a drawing: i counts from the left"""
    al=(im[...,3]>40).astype(np.uint8);n,l,s,_=cv2.connectedComponentsWithStats(al);c=sorted([(s[k,0],k) for k in range(1,n) if s[k,4]>3000]);m=cv2.dilate((l==c[i][1]).astype(np.uint8),np.ones((7,7),np.uint8));o=im.copy();o[m==0]=0;return o
def lipshut(im,c,rx,top,h,f,room):
    """an open mouth drawn part closed: the opening squeezed up towards the top lip, the chin left where it is"""
    yy,xx=np.mgrid[0:im.shape[0],0:im.shape[1]].astype(np.float32);g=np.clip((1.5*rx-np.abs(xx-c))/(.5*rx),0,1);F=1-(1-f)*g*g*(3-2*g);d=yy-top;a=F*h;b=h+room
    s=np.where(d<=0,d,np.where(d<a,d/F,np.where(d<b,h+(d-a)*(b-h)/np.maximum(b-a,1),d)));return cv2.remap(im,xx,(top+s).astype(np.float32),cv2.INTER_LINEAR)
CGx=dict(fit=dict(lit=(.86,.90,.92)))
_r=rd('recoil');RC=comp(_r,0);_R=lambda f:grade(lipshut(RC,366,26,283,31,f,9),**CGx);RCo,RCh,RCs=_R(1.),_R(.55),_R(.12)
MWa,MWb=[pmul(grade(comp(_r,i),**CGx)[:, ::-1].copy()) for i in(1,2)];MLa,MLb=[grade(comp(_r,i),**CGx) for i in(1,2)]
_n=rd('nurseanna');NC=comp(_n,0);_N=lambda f:grade(lipshut(NC,672,20,252,19,f,8)[:, ::-1].copy(),**CGx);NCo,NCh,NCs=_N(1.),_N(.55),_N(.12);NA=grade(comp(_n,1),**CGx)
_b=rd('bench');BB=grade(comp(_b,0),**CGx);BF=grade(comp(_b,1),**CGx)
P3=lambda v:tuple(pmul(q) for q in v)
RCp=P3((RCs,RCh,RCo));NCp=P3((NCs,NCh,NCo))
def three(who,T,P):m=mo(who,T);return P[2] if m and m.endswith('open') else(P[1] if m else P[0])
RCS=Skin(RCs,[((330,560),(335,360)),((340,300),(335,120)),((240,400),(140,420)),((130,390),(130,300)),((130,250),(130,140)),((420,390),(520,390)),((540,370),(510,270)),((505,240),(485,120)),((330,620),(260,1000)),((400,640),(600,980)),((250,540),(190,860)),((480,560),(560,680))],sig=40,step=18)
NCS=Skin(NCs,[((1920-500,980),(1920-520,560)),((1920-520,520),(1920-520,320)),((1920-560,270),(1920-580,80)),((1920-430,360),(1920-330,410)),((1920-320,415),(1920-230,460)),((1920-590,360),(1920-680,450)),((1920-600,410),(1920-530,370))],sig=40,step=18)
BBS=Skin(BB,[((500,925),(500,1050)),((470,920),(480,700)),((560,920),(560,700)),((540,660),(530,340)),((530,290),(500,150)),((620,280),(680,230)),((672,210),(690,120)),((693,100),(745,55)),((450,360),(385,470)),((375,500),(340,570))],sig=36,step=16)
BFS=Skin(BF,[((1375,930),(1375,1050)),((1375,900),(1375,560)),((1375,530),(1375,330)),((1375,270),(1375,90)),((1290,340),(1240,440)),((1235,460),(1170,530)),((1465,340),(1515,440)),((1520,460),(1590,530))],sig=40,step=18)
from parts2 import curve as curve_
LEAP=K.Leap((RCs,RCh,RCo));CALL=K.Caller((NCs,NCh,NCo));PAIR=K.pairskirt(NA);MR=[K.runner(MLa,0),K.runner(MLb,1)];FIST=K.clockfist(CGx);BF=K.paint(BF,[(1351,271),(1354,265),(1362,262),(1370,260),(1378,257),(1386,260),(1394,262),(1402,265),(1405,271),(1402,280),(1354,280)],K.bgrmed(BF,[(1366,284),(1390,284),(1390,288),(1366,288)]),[curve_([(1368,271),(1378,270),(1388,271)])],2);ALONE=K.Alone(BF);REACH=K.Reach(BB)
# ---------------------------------------------------------------- the end of the corridor, seen flat on
EX,EY,EW,EH,ES=1500,560,1720,1280,2.4
_e=cv2.imread(CUT+'bg-corridor.png')[EY:EY+EH,EX:EX+EW].copy();_m=np.zeros(_e.shape[:2],np.uint8);cv2.circle(_m,(2360-EX,958-EY),104,255,-1);cv2.circle(_m,(2370-EX,968-EY),104,255,-1)
_e=np.where(cv2.GaussianBlur(cv2.dilate(_m,np.ones((9,9),np.uint8)),(0,0),2)[...,None]>90,np.median(_e[_m*0+cv2.dilate(_m,np.ones((31,31),np.uint8))-_m>0].reshape(-1,3),0).astype(np.uint8),_e)
_e=cv2.resize(_e,None,fx=ES,fy=ES,interpolation=cv2.INTER_CUBIC);_e=cv2.bilateralFilter(_e,9,22,5);EWALL=cv2.addWeighted(_e,1.8,cv2.GaussianBlur(_e,(0,0),4),-.8,0)
E_=lambda x,y:((x-EX)*ES,(y-EY)*ES)
CKX,CKY=E_(2360,958+28);CR_=96*ES
(DX0,DY0),(DX1,DY1)=E_(2466,1155),E_(2663,1494);DXM=(DX0+DX1)/2
_leafL=EWALL[int(DY0):int(DY1),int(DX0):int(DXM)].copy();_leafR=EWALL[int(DY0):int(DY1),int(DXM):int(DX1)].copy()
def inside():
    h,w=int(DY1)-int(DY0),int(DX1)-int(DX0);a=np.zeros((h,w,3),np.uint8);a[:]=(56,72,96);cv2.fillPoly(a,[np.array([(0,h),(w*.22,h*.80),(w*.80,h*.80),(w,h)],np.int32)],(58,82,108),cv2.LINE_AA)
    cv2.fillPoly(a,[np.array([(w*.30,h*.10),(w*.72,h*.10),(w*.72,h*.52),(w*.30,h*.52)],np.int32)],(150,196,216),cv2.LINE_AA)
    for x in(.44,.58):cv2.line(a,(int(w*x),int(h*.10)),(int(w*x),int(h*.52)),(40,50,66),9,cv2.LINE_AA)
    for y in(.24,.38):cv2.line(a,(int(w*.30),int(h*y)),(int(w*.72),int(h*y)),(40,50,66),9,cv2.LINE_AA)
    cv2.rectangle(a,(int(w*.30),int(h*.10)),(int(w*.72),int(h*.52)),(34,40,54),12,cv2.LINE_AA);return a
INS=inside()
def endwall(hm,door=0.,folk=None):
    """the wall at its own size. folk: what is drawn inside the doorway, behind the leaves"""
    a=EWALL.copy();clock(a,CKX,CKY,CR_,*hm)
    if door>0:
        x0,y0,x1,y1=int(DX0),int(DY0),int(DX1),int(DY1);a[y0:y1,x0:x1]=INS[:y1-y0,:x1-x0]
        if folk is not None:folk(a)
        w=DXM-DX0;an=door*math.radians(78);c,s=math.cos(an),math.sin(an)
        for im,hx,sg in((_leafL,DX0,1),(_leafR,DX1,-1)):
            h_,w_=im.shape[:2];fx=hx+sg*w*c;k=.085*s;H0=DY1-DY0;q=np.float32([(hx,DY0),(fx,DY0+H0*k*.6),(fx,DY1-H0*k),(hx,DY1)]);src=np.float32([(0,0),(w_,0),(w_,h_),(0,h_)] if sg>0 else [(w_,0),(0,0),(0,h_),(w_,h_)]);HM=cv2.getPerspectiveTransform(src,q);bx0,bx1=int(min(hx,fx))-4,int(max(hx,fx))+5;T0=np.float32([[1,0,-bx0],[0,1,-DY0],[0,0,1]]);n=(bx1-bx0,int(DY1-DY0))
            L_=cv2.warpPerspective(im,T0@HM,n,flags=cv2.INTER_AREA);m=cv2.warpPerspective(np.full((h_,w_),255,np.uint8),T0@HM,n)[...,None]/255.;R=a[int(DY0):int(DY0)+n[1],bx0:bx1];R[:]=(R*(1-m)+L_*(1-.30*s)*m).astype(np.uint8);cv2.line(a,(int(fx),int(DY0+H0*k*.6)),(int(fx),int(DY1-H0*k)),(20,22,28),6,cv2.LINE_AA)
    return a
_EC={}
def eview(c,hm,door=0.,folk=None,dark=.92,shake=0):
    """c=(x,y in wall pixels at the middle of the picture, zoom)"""
    k=(round(hm[0]*60+hm[1],2),round(door,3))
    if folk is None and k in _EC:a=_EC[k]
    else:
        a=endwall(hm,door,folk)
        if folk is None:_EC.clear();_EC[k]=a
    M=np.float64([[c[2],0,960-c[0]*c[2]],[0,c[2],540-c[1]*c[2]]]);d=cv2.warpAffine(a,M,(W,H),flags=cv2.INTER_AREA if c[2]<.7 else cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE);return (cv2.convertScaleAbs(d,alpha=dark) if dark!=1 else d),M
def wsh(d,q,dx,dy,k=.26):
    s=cv2.warpAffine(q[...,3],np.float32([[1,0,dx],[0,1,dy]]),(W,H));s=cv2.convertScaleAbs(cv2.GaussianBlur(s,(0,0),1.6),alpha=k);return over(cv2.multiply(d,cv2.merge([255-s]*3),scale=1/255.),q)
# the corridor clock keeps up with the story
def hallclock(h,m):a=cv2.imread(CUT+'bg-corridor.png');clock(a,2360,958,96,h,m);return a
H355,H400=hallclock(3,55),hallclock(4,0)
def hall(cam,dark,im=None):
    o=HALL.im;HALL.im=H355 if im is None else im;d=HALL.draw(cam,b=0,dark=dark);HALL.im=o;return d
# ---------------------------------------------------------------- 1  Anna
_kg=dict(fo=Sp([(0,213.),(.06,221.),(.62,216.),(.95,222.),(1.35,216.)],13.,.5),ex=Sp([(0,-4.),(.1,-14.),(1.3,-6.)],10.,.55),ey=Sp([(0,34.),(.08,6.),(.95,0.),(1.3,18.)],11.,.55),ha=Sp([(0,0.),(.1,-8.),(.95,4.)],10.,.45),go=Sp([(0,266.),(.08,260.),(.62,266.),(.97,259.),(1.35,266.)],12.,.5),gy=Sp([(0,16.),(.1,4.),(1.3,14.)],11.,.55),gh=Sp([(0,-4.),(.1,-10.),(1.3,0.)],10.,.45),tilt=Sp([(0,1.),(.12,-3.6),(.95,-2.),(1.4,-.5)],9.,.55),yaw=Sp([(0,0.),(.1,-1.2)],10.,.7),pitch=Sp([(0,.5),(.12,-.4),(1.4,.3)],9.,.65),lean=Sp([(0,.4),(.1,-2.6),(1.35,-1.6)],9.,.55))
_g1=talk6(-.05,2.12,1450,420,960,520,4,AP=_kg,bl=((),(1.52,)),shake=.8,him=False)
def g1(t):
    o=HALL.im;HALL.im=H355;d=_g1(t);HALL.im=o;return d
# ---------------------------------------------------------------- 2  he's off: arms go up in one move while he goes backwards
def _Q(K_,w,z):return Sp(K_,w,z,T0=.6,T1=9.5)
_lp=dict(lu=_Q([(0,112.),(1.78,180.),(3.42,172.),(3.62,182.),(3.84,172.),(4.05,180.),(4.50,170.),(4.72,184.)],14.,.5),lf=_Q([(0,112.),(1.80,274.),(3.42,262.),(3.62,284.),(3.84,264.),(4.05,280.),(4.50,292.),(4.72,268.),(5.15,276.)],12.5,.74),lh=_Q([(0,118.),(1.84,270.),(3.46,250.),(3.66,278.),(3.88,254.),(4.09,272.),(4.55,290.),(4.78,262.)],12.,.62),
 ru=_Q([(0,72.),(1.80,-27.),(3.42,-18.),(3.62,-30.),(3.84,-18.),(4.05,-27.),(4.50,-8.),(4.74,-24.)],14.,.5),rf=_Q([(0,64.),(1.82,-99.),(3.42,-86.),(3.62,-108.),(3.84,-88.),(4.05,-104.),(4.50,-46.),(4.98,-62.),(5.2,-96.)],12.5,.74),rh=_Q([(0,60.),(1.86,-98.),(3.46,-78.),(3.66,-106.),(3.88,-80.),(4.09,-98.),(4.55,-30.),(5.02,-52.),(5.26,-92.)],12.,.62),
 tilt=_Q([(0,5.),(1.82,-6.),(2.3,2.),(3.4,-2.),(3.62,2.),(4.05,-1.),(4.5,5.),(5.2,0.)],10.,.5),lean=_Q([(0,3.),(1.80,-5.),(2.34,2.),(2.6,0.),(4.5,2.),(5.2,0.)],9.,.5),shr=_Q([(0,0.),(1.82,15.),(2.7,9.),(3.4,14.),(4.45,6.),(5.2,11.)],10.,.6),flap=_Q([(0,-6.),(1.95,9.),(2.35,-7.),(2.6,0.)],10.,.35),dip=_Q([(0,0.),(2.33,20.),(2.46,0.)],16.,.5))
def leapp(T,trem=1.):
    p={q:f_(T) for q,f_ in _lp.items()}
    for q,f_,a in(('lh',37,2.2),('rh',41,2.2),('lf',29,1.),('rf',31,1.)):p[q]+=trem*a*math.sin(T*f_)
    p['tilt']+=1.4*tk('semm',T);return p
def lipi(T):m=mo('semm',T);return 2 if m and m.endswith('open') else(1 if m else 0)
_n2=dict(ny=_Q([(0,0),(1.95,-1.)],9.,.7),nt=_Q([(0,0),(1.9,-3.5),(2.4,-1.5)],9.,.55),lk=_Q([(0,-3.),(1.8,-1.),(2.2,-3.)],8.,.6),dr=_Q([(0,-.8),(1.85,.9)],8.,.55))
def g2(t):
    """she reaches. he's across the corridor before he knows it"""
    T=t+1.75;p=ez(t,-.05,.30)*.55+ez(t,.24,.34)*.35+ez(t,.62,.40)*.10;k=ez(t,.1,2.4);cam=(.40-.05*k,.05,3.05+.05*k,1.02,960,405);d=hall(cam,.86);d=pair1b(d,T,cam,look=_n2['lk'](T),dread=_n2['dr'](T),ny=_n2['ny'](T),nt=_n2['nt'](T),bl=((2.6,),(3.1,)),away=['nursestare','annastare']);X=mx(.42,-.26,p);M,s,x,y=at(HALL,cam,X,4.55,1.13,960,330,1030);M=M.copy();b=bit(t,-.04,.13,.0,.15)+.55*bit(t,.28,.12,.0,.16);M[1,2]-=24*b
    q=LEAP.draw(np.zeros((H,W,4),np.uint8),T,M,leapp(T,.5),lipi(T));d=q_over(d,q,(x,y),s,.8-.4*b);return finish(motes(d,T,.4,18,3),t)
def q_over(d,q,f,s,k=1.):
    m=np.zeros((H,W),np.uint8);cv2.ellipse(m,(int(f[0]+40*s),int(f[1]-10*s)),(int(250*s*k),int(26*s*k)),0,0,360,int(110*k),-1,cv2.LINE_AA);m=cv2.GaussianBlur(m,(0,0),1.6);d=cv2.multiply(d,cv2.merge([255-m]*3),scale=1/255.);return over(d,q)
def g3(t):
    T=t+3.55;k=ez(t,-.4,3);s=1.62*(1+.05*k);M=sc_(s,320,330,900,610);hz=M[1,0]*0+(225*s+M[1,2])-.10*850*s;cam=(-.55,.0,3.0+.12*k,1.05,960,hz);d=hall(cam,.84);q=LEAP.draw(np.zeros((H,W,4),np.uint8),T,M,leapp(T),lipi(T));return finish(motes(wsh(d,q,60,20,.16),T,.4,16,3),t)
# ---------------------------------------------------------------- 3  door two
_c4=dict(up=_Q([(0,38.),(5.74,42.),(5.86,-3.),(6.55,5.),(6.93,-15.),(7.35,-9.),(7.95,14.)],12.,.48),el=_Q([(0,30.),(5.78,34.),(5.92,-3.),(6.55,4.),(6.98,-6.),(7.95,12.)],11.,.45),wr=_Q([(0,18.),(5.96,-5.),(6.2,0.),(7.02,-6.),(7.3,0.)],11.,.42),tilt=_Q([(0,3.),(5.8,-2.4),(6.5,.6),(6.95,-3.),(7.9,1.6)],9.,.55),lean=_Q([(0,-1.),(5.82,1.5),(6.55,.3),(6.95,1.9),(7.9,.2)],8.,.55),chest=_Q([(0,0),(5.9,3.),(6.4,0),(7.0,4.),(7.4,0)],10.,.5),br=_Q([(0,-4.),(5.8,5.),(7.9,-3.)],7.,.6))
def g4(t):
    T=t+5.65;k=ez(t,-.4,3.6);s=1.0*(1+.05*k);M=sc_(s,1420,430,690,560);hz=193*s+M[1,2]-.07*930*s;cam=(.55,.0,3.2+.15*k,1.04,1390,hz);d=hall(cam,.86);m=mo('nurse',T);p={q:f_(min(T,8.9)) for q,f_ in _c4.items()};p['tilt']+=1.3*tk('nurse',T);p['wr']+=.8*math.sin(T*19)*(T>5.9);q=CALL.draw(np.zeros((H,W,4),np.uint8),T,M,p,2 if m and m.endswith('open') else(1 if m else 0));return finish(motes(wsh(d,q,60,18,.16),T,.4,18,3),t)
# ---------------------------------------------------------------- 4  the clock
def g5(t):
    k=ez(t,-.1,1.3);d,M=eview((CKX,CKY+20,1.10+.32*k),(3,55));return finish(d,t)
_tip=lambda m:(CKX+math.sin(m*math.pi/30)*CR_*.60,CKY-math.cos(m*math.pi/30)*CR_*.60)
def mins(T):return 55+.5*ez(T,10.55,.3)+1.1*ez(T,10.95,.5)+3.4*ez(T,11.55,.30)
_bn=rd('bench').copy();_bn[:, :1100]=0;_bn[914:959,1238:1514]=_bn[914:959,1236:1237];_bn[:914]=0;_bn[917:920,1214:1536]=(28,40,56,255);BNp=pmul(grade(_bn,**CGx))   # the bench with nobody on it
_mn=BF.copy();_mn[956:]=0;_w=_mn[914:956];_x=np.arange(1920);_w[:, (_x<1240)|(_x>1512)]=0;_w[(_w[...,2].astype(int)-_w[...,0]>26)&(_w[...,2]>84)]=0;MNp=pmul(_mn);ALONE0=K.Alone(_mn);SB_=.76   # and him with no bench
_b5=Sp([(-1,.2),(.36,1.5),(.68,.75),(.95,.45)],15.,.45,T0=-.5,T1=2.)
def g5b(t):
    """the bench skids in under the clock, and he's up on it"""
    x=mx(-1250,0,min(1,1-(1-cl((t+.04)/.42))**2.4));hit=t>.70;j=math.exp(-max(0,t-.70)*11)*math.sin(max(0,t-.70)*46)*hit;d,M=eview((CKX+8*t,DY1-185,1.36),(3,56),dark=.90);d=d if abs(j)<.01 else cv2.warpAffine(d,np.float32([[1,0,0],[0,1,5*j]]),(W,H),borderMode=cv2.BORDER_REPLICATE)
    s=SB_;f=M@np.array([CKX+x,DY1+185,1.]);S_=s*M[0,0];rk=(2.2*math.sin(t*38)*(1-cl(t/.5))+1.2*j);m=np.zeros((H,W),np.uint8);cv2.ellipse(m,(int(f[0]+10),int(f[1]-4)),(int(290*S_),int(26*S_)),0,0,360,110,-1,cv2.LINE_AA);d=cv2.multiply(d,cv2.merge([255-cv2.GaussianBlur(m,(0,0),2)]*3),scale=1/255.)
    b=person(BNp,1375,1050,f[0],f[1]+4*j,S_,rk);d=over(d,b)
    if t>.36:
        u=cl((t-.36)/.34);X=mx(-760,0,u**.85);Y=mx(80,0,u)-150*4*u*(1-u)*.9;a=math.radians(-9*(1-u)-1.2*j);px,py=f[0]+X*M[0,0],f[1]+(956-1050)*S_+(Y+4*j)*M[0,0];A=S_*np.array([[math.cos(a),-math.sin(a)],[math.sin(a),math.cos(a)]]);l=ALONE0.draw(t,np.c_[A,np.array([px,py])-A@np.array([1375,956.])],dict(ho=_b5(t),drop=0 if not hit else 16*max(0,j)));d=wsh(d,l,24,8,.18)
    return finish(motes(d,t+9.4,.3,12,31),t)
SKH=K.bgrmed(BB,[(668,170),(682,170),(680,190),(664,190)]);SKHD=tuple(v*.82 for v in SKH)
GR0,GR1=10.46,12.42      # he has hold of it from .. to
_R6=Sp([(9,.0),(9.86,1.)],11.,.62,T0=9.,T1=16.5);_D6=Sp([(9,0),(12.44,1.)],7.5,.6,T0=9.,T1=16.5);_D6b=Sp([(9,0),(12.50,1.)],7.,.55,T0=9.,T1=16.5);_H6=Sp([(9,2.5),(9.9,-3.),(10.6,1.5),(11.6,-2.),(12.0,2.),(12.6,5.),(14.35,-2.)],7.,.55,T0=9.,T1=16.5);_SH6=Sp([(9,0),(12.55,1.),(14.3,.4)],5.,.6,T0=9.,T1=16.5)
def g6(t):
    """up on the bench, close: his fist is on the minute hand, and he pushes it to twelve himself"""
    T=t+9.7;k=ez(t,-.3,4.4);m=mins(T);hold=GR0<=T<GR1;r=1. if hold else _R6(T);dn=_D6(T);jolt=math.exp(-max(0,T-11.85)*6)*math.sin(max(0,T-11.85)*40)*(T>11.85)
    d,W_=eview((CKX-66+10*k,CKY+40+8*k,1.60+.06*k),(3,m) if m<60 else (4,0),dark=.92);d=d if abs(jolt)<.01 else cv2.warpAffine(d,np.float32([[1,0,2.2*jolt],[0,1,3.*jolt]]),(W,H),borderMode=cv2.BORDER_REPLICATE)
    S_=1.34;foot=(CKX-330,CKY+1200);A=np.array([[S_,0,foot[0]-S_*510],[0,S_,foot[1]-S_*1050]]);_m=m if T<GR1 else 60;tgt=(np.array([CKX+math.sin(_m*math.pi/30)*CR_*.43,CKY-math.cos(_m*math.pi/30)*CR_*.43])-A[:,2])/S_
    # on his toes while he pushes, back on his heels after
    ty_=-10*_R6(T)*(1-dn)+12*_SH6(T);strain=.35*math.sin(T*33)*ez(T,10.6,.2)*(1-ez(T,11.8,.1));lean=1.2*_R6(T)*(1-dn)+.9*ez(T,11.55,.3)*(1-dn)+.3*n_(T,1.3);r_=rot((510,920),lean);tt=(r_[0],r_[1]+np.array([0,ty_]));P=lambda c,b_:b_[0]@np.array(c,float)+b_[1]
    s0=P(REACH.S,tt);mh=_m*6-90.;turn_=mh+90.;wt_=tgt-_dir(FIST.ga+turn_)*FIST.g2;E_1,_t=ik(s0,wt_,REACH.U,FIST.F*FIST.k,1);dg=lambda v:math.degrees(math.atan2(v[1],v[0]));au,af=dg(E_1-s0),dg(_t-E_1);low=(76.,97.);st=(58.,20.)
    if T<GR0:au,af=mx(st[0],au,r),mx(st[1],af,r);ah=af+16*(1-r)+6
    elif hold:ah=FIST.th+turn_
    else:u=dn;au,af=mx(au,low[0],u),mx(af,low[1],_D6b(T));ah=af+18*(1-min(1,u))*(u>.05)
    h=rot((530,300),lean+strain+.9*n_(T,1.4)+_H6(T)+1.2*tk('semm',T),P((530,300),tt)+np.array([0,7*_SH6(T)]));oa=rot((450,350),lean-5*r*(1-dn)+2*strain+5*dn,P((450,350),tt))
    M=np.c_[W_[:,:2]@A[:,:2],W_[:,:2]@A[:,2]+W_[:,2]];q=REACH.draw(np.zeros((H,W,4),np.uint8),M,tt,BBS.draw([ID_,ID_,ID_,tt,h,tt,tt,tt,oa,oa],M,REACH.b),T,au,af,ah,FIST if hold else None)
    return finish(motes(wsh(d,q,44,20,.24),T,.35,16,31),t)
# ---------------------------------------------------------------- 5  it opens
MLp,MLq=pmul(MLa),pmul(MLb);NAp=pmul(NA)
def person(p,ax,ay,x,y,s,r=0,sy=1.):
    c,z=math.cos(math.radians(r)),math.sin(math.radians(r));A=np.array([[c*s,-z*s*sy],[z*s,c*s*sy]]);return cv2.warpAffine(p,np.c_[A,np.array([x,y])-A@np.array([ax,ay],float)],(W,H),flags=cv2.INTER_AREA if s<.7 else cv2.INTER_LINEAR)
_o7=dict(ho=Sp([(13,1.),(14.45,1.25),(15.3,.95),(18.1,.8),(19.7,.62),(20.75,.0)],4.2,.62,T0=13.,T1=27.),drop=Sp([(13,0.),(14.4,-7.),(15.2,0.),(19.7,6.),(20.75,30.)],4.5,.6,T0=13.,T1=27.),tilt=Sp([(13,0.),(14.4,4.),(15.6,-3.),(18.05,3.),(19.65,1.),(20.8,-1.5),(22.6,2.),(24.2,-3.)],5.,.6,T0=13.,T1=27.))
def onbench(d,T,M,look=0.,sh=.20):
    """him on the bench between the doors, hands held out, and then not"""
    A=np.array([[SB_,0,CKX-SB_*1375],[0,SB_,DY1+185-SB_*1050]]);p={q:f_(T) for q,f_ in _o7.items()};p['sh']=.7*(.5+.5*math.sin(T*1.3));p['tilt']+=look;f=M@np.array([CKX,DY1+185,1.]);m=np.zeros((H,W),np.uint8);cv2.ellipse(m,(int(f[0]+10),int(f[1]-5)),(int(205*M[0,0]),int(18*M[0,0])),0,0,360,105,-1,cv2.LINE_AA);d=cv2.multiply(d,cv2.merge([255-cv2.GaussianBlur(m,(0,0),1.6)]*3),scale=1/255.)
    return wsh(d,ALONE.draw(T,np.c_[M[:,:2]@A[:,:2],M[:,:2]@A[:,2]+M[:,2]],p),26,10,sh)
def feetsh(d,x,y,s,k=1.):
    m=np.zeros((H,W),np.uint8);cv2.ellipse(m,(int(x),int(y-4*s)),(int(210*s*k),int(20*s)),0,0,360,100,-1,cv2.LINE_AA);return cv2.multiply(d,cv2.merge([255-cv2.GaussianBlur(m,(0,0),1.6)]*3),scale=1/255.)
_V7=lambda t:(DXM-215+20*t,DY0+555,1.13+.04*t)
def g7(t):
    """the door flies open. they don't ask"""
    T=t+14.2;o=ez(t,.18,.20)+.05*bit(t,.36,.06,.02,.12);d,M=eview(_V7(ez(t,-.3,3)),(4,0),min(1.04,o),dark=.92);z=M[0,0];d=onbench(d,T,M);S=lambda x,y:M@np.array([x,y,1.])
    L_=[]
    for R_,ax,t0,x1,sg,ph in((MR[1],1610,.36,DXM-1180,.62,.1),(MR[0],1005,.66,DXM-760,.63,.45)):
        if t<t0:continue
        v=(t-t0)/1.9;u=min(1,v*1.02);x=mx(DX1+60,x1,u);sw=mx(.60,sg,min(1,u*1.35));y=mx(DY1+14,DY1+240,min(1,u*1.35));D=(DX1+60-x)/((.60+sw)/2);s=sw*z;sx,sy=S(x,y);q=R_.draw(np.array([[s,0,sx-ax*s],[0,s,sy-1012*s]]),D,-1,S=105,duty=.42,lift=62,bob=17,phase=ph,sway=1.8)
        if u<.30:
            x0,xx=S(DX0+6,0)[0],S(DX1-6,0)[0];a=ez(u,.13,.16);c=q.copy();c[:, :max(0,int(x0-700*a))]=0;c[:,int(xx+700*a):]=0;c[:max(0,int(S(0,DY0)[1]))]=0;q=c
        L_.append((u,q,sx,sy,s))
    for u,q,x,y,s in L_[::-1]:
        if u>.24:d=feetsh(d,x,y,s)
        d=wsh(d,q,30*u+6,10*u+3,.18)
    return finish(motes(d,T,.35,16,33),t)
def g8(t):
    """on her feet, holding on to the nurse. every step is a step"""
    T=t+16.4;s=.80;z=1300*1.05/(930*s);Z=4.7;cam=(-.75+.16*t,.0,Z-z,1.05,960,212);d=hall(cam,.86,H400);X=-.78+.30*t;x,y=HALL.P(X,1.,Z,cam);D=X*930+2000
    XB=mx(-2.05,-1.32,1-(1-min(1,t/1.35))**1.6)+.10*t;bx,by=HALL.P(XB,1.,Z+.18,cam);sb=.76;q=MR[1].draw(np.array([[-sb,0,bx+1610*sb],[0,sb,by-1012*sb]]),(XB+3)*930/.95,-1,S=88,duty=.5,lift=44,bob=11,phase=.3,sway=1.3);d=feetsh(d,bx,by,sb);d=wsh(d,q,40,12,.14)
    d=feetsh(d,x,y,s,1.5);q=PAIR.draw(np.array([[s,0,x-1390*s],[0,s,y-1012*s]]),D,1,S=66,duty=.58,lift=30,bob=10);return finish(motes(wsh(d,q,46,14,.16),T,.4,18,3),t)
def g9(t):
    """through, and shut"""
    T=t+18.;shut_=ez(t,1.72,.24);op=1-shut_
    def folk(a):person_big(a,cl((t-.95)/.85))
    d,M=eview(_V7(1.),(4,0),max(op,0),folk if .95<=t<1.9 and op>0 else None,dark=.92);z=M[0,0];d=onbench(d,T,M);S=lambda x,y:M@np.array([x,y,1.]);u=t/.95
    if t<.95:
        x=mx(DXM-122,DXM-8,u);sw=mx(.76,.70,ez(u,-.1,1.05));y=mx(DY1+200,DY1+18,ez(u,-.1,1.05));s=sw*z;sx,sy=S(x,y);q=PAIR.draw(np.array([[s,0,sx-1390*s],[0,s,sy-1012*s]]),(x-DXM+900)/.74,1,S=48,duty=.58,lift=26,bob=11,sway=1.5);a=ez(u,.62,.35)
        if a>0:c=q.copy();x0,x1=S(DX0+4,0)[0],S(DX1-4,0)[0];c[:,int(mx(W,x1,min(1,a*1.6))):]=0;c[:,:max(0,int(mx(0,x0,ez(u,.80,.2))))]=0;q=c;q[...,:3]=cv2.convertScaleAbs(q[...,:3],alpha=1-.20*a)
        else:d=feetsh(d,sx,sy,s,1.4)
        d=wsh(d,q,30*(1-a)+4,12*(1-a)+3,.22*(1-a))
    return finish(motes(d,T,.35,16,33),t)
def person_big(a,u):
    """the pair going away into the ward, painted into the wall picture"""
    s=mx(.70,.56,u);x=mx(DXM-10,DXM+40,u);y=mx(DY1+18,DY1-60,u);x0,y0,x1,y1=int(DX0),int(DY0),int(DX1),int(DY1);q=PAIR.draw(np.array([[s,0,x-1390*s-x0],[0,s,y-1012*s-y0]]),(890/.79)+u*150,1,S=60,duty=.58,lift=24,bob=8)[:y1-y0,:x1-x0].copy();q[...,:3]=cv2.convertScaleAbs(q[...,:3],alpha=.80-.22*u);R=a[y0:y1,x0:x1];R[:]=over(R,q)
# ---------------------------------------------------------------- 6  left standing on the bench
def g10(t):
    """left standing. the clock says how long"""
    T=t+20.2;k=ez(t,.2,7.);w=ez(t,2.15,1.0);cam=(CKX+20,CKY+600+16*k,.64+.045*k)
    if w<1:d,M=eview(cam,(4,0),dark=.90)
    if w>0:
        e,M=eview(cam,(4,50),dark=.70);d=e if w>=1 else cv2.addWeighted(e,w,d,1-w,0)
    d=onbench(d,T,M);return finish(motes(d,T,.3,14,35),t)
_h11=dict(upL=Sp([(24,.05),(24.98,.92),(28.6,.80)],5.5,.62,T0=24.,T1=30.5),upR=Sp([(24,-.05),(25.16,.95),(28.75,.76)],5.5,.62,T0=24.,T1=30.5),tnL=Sp([(24,.2),(25.3,1.),(27.5,.6),(28.1,1.)],6.,.6,T0=24.,T1=30.5),tnR=Sp([(24,.2),(25.45,1.),(27.7,.65),(28.3,1.)],6.,.6,T0=24.,T1=30.5),wL=Sp([(24,12.),(25.2,0.),(27.5,-6.),(28.1,3.)],6.,.5,T0=24.,T1=30.5),wR=Sp([(24,-12.),(25.35,0.),(27.7,6.),(28.3,-3.)],6.,.5,T0=24.,T1=30.5),tilt=Sp([(24,-2.),(25.1,1.5),(26.2,-1.6),(27.6,1.8),(28.7,.4)],5.5,.6,T0=24.,T1=30.5),yaw=Sp([(24,0),(25.05,-.6),(25.9,.1),(27.55,.7),(28.3,0)],7.,.7,T0=24.,T1=30.5),pitch=Sp([(24,1.),(25.6,.2),(27.3,1.2)],6.,.65,T0=24.,T1=30.5),drop=Sp([(24,22.),(25.1,12.),(27.6,26.)],4.5,.7,T0=24.,T1=30.5))
def g11(t):
    T=t+24.9;k=ez(t,.0,5.5);d,M=eview((CKX+10,CKY+690-42*k,1.10+.10*k),(4,0),dark=mx(.78,.60,k));s=1.50+.12*k;p={q:f_(T) for q,f_ in _h11.items()};p['sh']=.7;p['tilt']+=.6*tk('semm',T);d=HX.draw(d,T,sc_(s,975,400,960,520),p,[mo('semm',T),'eyeup' if 26.0<T<27.3 else('eyeL' if 25.45<T<25.9 or 27.85<T<28.5 else('decided' if T>28.62 else None)),blink('semm',T,(25.33,25.93,27.34,28.55))],1.);return finish(motes(d,T,.25,12,35),t,ez(t,4.15,.5))
slim()
S6B=[(0,1.75,g1),(1.75,1.8,g2),(3.55,2.1,g3),(5.65,3.0,g4),(8.65,.75,g5),(9.4,1.15,g5b),(10.55,5.95,g6),(16.5,2.2,g7),(18.7,1.6,g8),(20.3,2.2,g9),(22.5,5.7,g10),(28.2,4.7,g11)]
def frame(T):
    for a,n,f in S6B:
        if T<a+n-1e-6:return f(T-a)
    return g11(4.65)
