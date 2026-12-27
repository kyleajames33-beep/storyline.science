"""Episode 1, scene 6 up to 'It's me.'"""
from ep1s5 import *
import ep1s5,ep1s3,wall
from p6slim import slim,only;slim()
import p6parts as K,os as _os
LN6=[('anna',*ln('anna1b',0,.7)),('nurse',*ln('nurse1b',1,2.2)),('anna',*ln('anna1b',1,8.3)),('semm',*ln('semm3b',0,9.75)),('anna',*ln('anna1b',2,11.55)),('anna',*ln('anna1b',3,14.3)),('semm',*ln('semm3b',1,28.6)),('semm',*ln('semm3b',2,32.0))]
END=34.4
LN[:]=LN6;ep1.mouth=mo
from wallclock import clock as _ck
HALL.im=cv2.imread(CUT+'bg-corridor.png');_ck(HALL.im,2360,958,96,3,54)   # nearly four
# ---- one drawing of him, warm and then with all the colour gone
def warmed(n):
    b=rd(n).copy();c=b.astype(np.float32);z=np.zeros(b.shape[:2],np.uint8);cv2.ellipse(z,(980,330),(150,215),0,0,360,255,-1);z=cv2.GaussianBlur(z,(0,0),5)/255.
    l=c[...,:3].mean(2);sk=np.clip((l-118)/40,0,1)*np.clip((c[...,2]-c[...,0]-6)/16,0,1)*z
    for x,y in((924,340),(1034,340)):q=np.zeros(b.shape[:2],np.uint8);cv2.ellipse(q,(x,y),(31,21),0,0,360,255,-1);sk*=1-cv2.GaussianBlur(q,(0,0),1.2)/255.
    c[...,:3]=c[...,:3]*(1-sk[...,None])+np.minimum(255,c[...,:3]*np.float32([.74,.885,1.04]))*sk[...,None];return np.clip(c,0,255).astype(np.uint8)
for n in('hands','hands-talk'):
    if not _os.path.exists(CUT+n.replace('hands','handsw')+'.png'):cv2.imwrite(CUT+n.replace('hands','handsw')+'.png',warmed(n))
HG=dict(fit=dict(lit=(.84,.89,.91)))
_hk=dict(semm=((872,420,216,150),(979,482),20));_he=dict(semm=[(924,335,36,27,979,360),(1031,335,36,27,979,360)])
HW,HP=Cast('handsw',HG,_hk,_he),Cast('hands',HG,_hk,_he)
HX=K.Hands(HW,HP,HG)
HS_=Skin(HP.g,[((975,1075),(975,900)),((975,860),(975,560)),((975,470),(975,110)),((620,900),(760,610)),((1330,900),(1190,610)),((560,700),(620,860)),((1390,700),(1330,860))],sig=46,step=20)
def his(T,pale,keys):
    a=HW.im(keys)
    if pale<=0:return a
    b=HP.im(keys);return b if pale>=1 else cv2.addWeighted(b,pale,a,1-pale,0)
def hands_(d,T,M,pale,up=1.,sh=0.,bl=()):
    im=his(T,pale,[mo('semm',T),blink('semm',T,bl)]);t=rot((975,960),.5*n_(T,1.5),(975,960-3*n_(T,1.9)));h=rot((975,520),.9*n_(T,1.1)+tk('semm',T),t[0]@np.array([975,520.])+t[1]);j=sh*math.sin(T*31);dy=(1-up)*85
    A=lambda c,s:rot(c,s*(3+1.2*n_(T,1.3))*(1-up)+s*.35*j,(c[0],c[1]+dy+1.2*j-3*n_(T,1.9)));L,R=A((620,860),1),A((1330,860),-1);return over(d,HS_.draw([ID_,t,h,L,R,L,R],M,im))
# ---- 1  the clock is not there yet
Sp=K.Sp
def pair1b(d,T,cam,look=0.,dread=0.,pat=0.,nt=0.,ny=0.,ay=0.,ap=0.,bl=((),()),away=()):
    """nurse and Anna on the floor: heads really turn, the nurse's hand pats her knee"""
    M,s,x,y=at(HALL,cam,1.12,4.6,.88,1000,980,1050);br=math.sin(T*2.1);I=(np.eye(2),np.zeros(2));TN=rot((600,1000),.35*n_(T,1.6,1)+nt*.4);TA=rot((1450,960),.5*br-1.2*dread,(1450,960-3*br));hn=rot((705,370),1.2*n_(T,1.3)+tk('nurse',T)+nt,TN[0]@np.array([705,370.])+TN[1]);ha=rot((1440,400),1.*n_(T,1.1,2)+tk('anna',T)+look,TA[0]@np.array([1440,400.])+TA[1])
    im=AN.im([mo('anna',T),mo('nurse',T),blink('nurse',T,bl[0]),blink('anna',T,bl[1])]+list(away));im=K.turn(im,(812,272),(66,84),(700,250),(24,34),ny*9,0,(640,150,905,400));im=K.turn(im,(1424,296),(66,78),(1545,300),(26,34),ay*9,ap*7,(1310,160,1570,420));q=ANs.draw([TN,hn,rot((790,585),-pat),TA,ha,I,hn],M,im);return settle(d,q,yf=(M@np.array([980,1046,1]))[1],wall=(120*s,26*s,1.02,.34,4*s+1),floor=None,wallx=(M@np.array([1240,500,1]))[0])
_a1=dict(ay=Sp([(0,.4),(.55,-.9),(1.9,-.3),(3.,.6)]),ap=Sp([(0,0),(2.9,.8)]),lk=Sp([(0,0),(.55,-2.),(2.1,3.),(3.05,5.)]),dr=Sp([(0,0),(3.05,.9)]),ny=Sp([(0,-.4),(1.8,.9),(3.3,.3)]),nt=Sp([(0,-1.5),(1.75,2.2),(3.1,0)]),pt=Sp([(0,0),(2.1,5.5),(2.32,-.6),(2.5,4.4),(2.72,0)],16.,.7))
def f1(t):
    k=ez(t,-.4,4.4);cam=(.96+.10*k,.32,2.95+.28*k,1.02,945,430);d=HALL.draw(cam,b=0,dark=.86);A=_a1;d=pair1b(d,t,cam,bl=((1.75,),(1.1,3.1)),look=A['lk'](t),dread=A['dr'](t),pat=A['pt'](t),ny=A['ny'](t),nt=A['nt'](t),ay=A['ay'](t),ap=A['ap'](t));d=motes(d,t,.45,22,3);return finish(d,t,(1-ez(t,0,.4))*.9)
# ---- 2  she grabs his hand
GG=dict(fit=dict(figs=((180,900),(1130,1740))));GR=grade(rd('grip'),**GG);GRb=pmul(grade(shut(rd('grip'),[(689,304,29,21,740,320),(765,305,20,20,740,320)]),**GG));GR=pmul(GR)
GRs=Skin(GR,[((430,1040),(420,540)),((590,450),(640,130)),((960,640),(1080,580)),((1560,1010),(1480,640)),((1330,460),(1400,200)),((1050,1040),(1240,900)),((1180,500),(1250,620)),((460,250),(480,140)),((760,620),(900,740))],sig=60,step=24)
# the pain comes in two waves; he is pulled in by the first, holds on through the second
_a2=dict(g=Sp([(0,-.25),(3.56,1.05),(4.9,.62),(5.45,1.15),(6.85,.8),(7.25,.1)],13.,.55),pull=Sp([(0,-.4),(3.6,1.),(4.95,.6),(5.5,1.1),(7.2,.2)],8.,.5),ht=Sp([(0,-1.),(3.7,3.4),(4.9,1.2),(5.6,3.),(7.3,.5)],9.,.55),hy=Sp([(0,0),(3.75,1.1),(4.7,.4),(5.55,1.1),(7.2,.7)],10.,.65))
def f2(t):
    T=t+3.6;A=_a2;k=ez(t,-.4,5);g=A['g'](T);pl=A['pull'](T);sq=max(0,g)*(.6*math.sin(T*23)+.5*math.sin(T*37.7));s=1.10+.16*k;cam=(1.02+.02*k,.34,3.45+.12*k,1.05,935,290);d=HALL.draw(cam,b=0,dark=.86);M=sc_(s,mx(960,1090,k),mx(540,470,k),960,540)
    ts=rot((430,1050),.4*n_(T,1.7)+1.5*pl);hs=rot((590,450),.8*n_(T,1.2)+A['ht'](T),ts[0]@np.array([590,450.])+ts[1]);ta=rot((1560,1010),-2.4*g+.25*sq+.6*n_(T,2.1));w=ta[0]@np.array([1200,540.])+ta[1]+np.array([.7*sq,1.0*sq]);ha=rot((1330,470),-4.2*g+.35*sq,ta[0]@np.array([1330,470.])+ta[1]);gr=rot((1200,540),-2.2*g+.3*sq,w);ar=(np.eye(2),(gr[0]@np.array([1080,580.])+gr[1]-np.array([1080,580.])))
    im=GRb if 4.3<=T<4.43 or 6.4<=T<6.53 else GR;im=K.turn(im,(725,338),(76,102),(556,316),(30,46),A['hy'](T)*10,A['hy'](T)*3,(510,150,880,480))
    d=settle(d,GRs.draw([ts,hs,ar,ta,ha,ID_,gr,hs,(np.eye(2),ar[1]*.35)],M,im),yf=1130,wall=(130,26,1.02,.34,5),wallx=(M@np.array([1240,500,1]))[0]);d=motes(d,T,.4,18,3);return finish(d,t)
# ---- 3  your hands.  she lets go, smells her fingers. his hand stays open in the air
SB=((8.02,10.75,13.3),(7.86,10.95,13.0,15.15,17.35,18.3))
_ks=dict(up=Sp([(0,-1.5),(7.7,.5),(9.6,-3.),(10.6,6.),(13.3,9.)],7.,.55),fs=Sp([(0,1.),(7.75,.97),(10.6,.88),(13.3,.80)],6.,.8),fo=Sp([(0,-4.),(7.72,6.),(7.98,0.),(9.62,-4.),(10.6,10.),(13.3,16.)],7.,.5),ha=Sp([(0,-6.),(7.76,9.),(8.1,0.),(8.95,-7.),(9.66,9.),(10.7,14.),(13.3,4.)],7.5,.45),tilt=Sp([(0,2.),(7.8,-1.5),(8.95,3.4),(9.6,-.6),(10.7,3.6),(13.25,5.5)],7.,.6),yaw=Sp([(0,.7),(7.8,1.2),(8.95,.3),(9.55,1.1),(10.7,.2)],9.,.7),pitch=Sp([(0,.2),(8.9,1.1),(9.55,0.),(10.65,1.),(13.25,1.3)],8.,.65),lean=Sp([(0,1.4),(7.75,-.6),(9.6,.4),(10.7,-.4)],6.,.6))
# at her nose: near 226/far 286 with the elbows up. resting: both hands held low against her chest
_ka=dict(fo=Sp([(0,222.),(7.70,230.),(8.24,219.),(9.3,216.),(10.85,230.),(11.42,218.),(12.9,216.),(16.9,213.)],11.,.62),ex=Sp([(0,0.),(7.70,30.),(8.24,-4.),(10.85,28.),(11.42,-4.),(16.9,-8.)],9.,.62),ey=Sp([(0,-30.),(7.7,-68.),(8.24,24.),(10.85,-66.),(11.42,26.),(16.9,36.)],9.,.62),ha=Sp([(0,-8.),(7.74,4.),(8.3,-8.),(9.4,3.),(9.75,-5.),(10.1,2.),(10.9,4.),(11.45,-8.),(14.9,-3.)],9.,.5),
 go=Sp([(0,268.),(7.74,275.),(8.28,269.),(9.36,266.),(10.90,275.),(11.46,268.),(12.95,266.),(16.95,264.)],10.5,.62),gx=Sp([(0,0.),(8.26,2.),(10.88,0.),(11.44,3.)],9.,.6),gy=Sp([(0,0.),(8.30,12.),(9.4,6.),(10.92,0.),(11.5,14.),(16.9,16.)],8.,.55),gh=Sp([(0,0.),(7.78,5.),(8.34,-6.),(9.42,4.),(10.94,5.),(11.5,-6.)],9.,.5),
 tilt=Sp([(0,-2.5),(7.72,-5.),(8.2,-1.),(9.4,1.),(10.85,-5.),(11.4,1.),(13.,0.),(15.1,3.6),(17.,-.8)],7.,.6),yaw=Sp([(0,-.6),(7.8,-.3),(8.2,-1.),(10.85,-.4),(11.4,-.9),(15.1,.7),(17.05,-.8)],9.,.7),pitch=Sp([(0,.5),(7.75,1.1),(8.2,-.2),(10.85,1.2),(11.4,-.1),(15.1,1.2),(17.05,-.1)],8.,.65),lean=Sp([(0,-3.6),(7.7,-2.8),(8.4,.8),(10.9,-2.4),(11.5,1.),(16.,.4)],6.,.6))
def talk6(t0,s0,cx,cy,X,Y,dur,grow=.06,SP=None,AP=None,bl=SB,shake=0.,him=True):
    SP,AP=SP or _ks,AP or _ka
    def f(t):
        T=t+t0;k=ez(t,-.4,dur);s=s0*(1+grow*k);cam=(1.02+.03*k+(cx-960)/2600,.34,3.45+.12*k+(s0-1)*.3,1.05,935,290);d=HALL.draw(cam,b=0,dark=.86);M=sc_(s,cx,cy,X,Y);a={q:f_(T) for q,f_ in AP.items()};b={q:f_(T) for q,f_ in SP.items()};a['tilt']+=tk('anna',T);b['tilt']+=tk('semm',T);a['fo']+=.6*n_(T,1.9)+shake*math.sin(T*34);a['go']+=.6*n_(T,1.9,.6)+shake*math.sin(T*33+1);b['ha']+=1.4*n_(T,1.6)
        q=K.annasit(np.zeros((H,W,4),np.uint8),T,M,a,[mo('anna',T),blink('anna',T,bl[1])]);d=settle(d,q,yf=1130,wall=(130,26,1.02,.34,5),wallx=(M@np.array([1240,500,1]))[0]);x0=M@np.array([1240,0,1.])
        if him and x0[0]>-60:q=K.kneel(np.zeros((H,W,4),np.uint8),T,M,b,[mo('semm',T),blink('semm',T,bl[0])]);d=settle(d,q,yf=1130)
        return finish(motes(d,T,.4,20,3),t)
    return f
# ---- 4  he brings them up, one and then the other, and turns them over
_h5=dict(upL=Sp([(0,.05),(19.12,1.),(20.3,.93)],6.5,.62),upR=Sp([(0,-.1),(19.46,.98),(20.35,1.03)],6.5,.62),tnL=Sp([(0,.05),(19.42,.55),(19.95,1.)],6.,.6),tnR=Sp([(0,.05),(19.8,.4),(20.5,1.)],6.,.6),wL=Sp([(0,16.),(19.2,-6.),(19.9,3.),(20.4,0.)],7.,.5),wR=Sp([(0,-16.),(19.55,7.),(20.35,-4.),(20.9,0.)],7.,.5),tilt=Sp([(0,0),(19.3,-3.2),(20.3,2.8),(21.05,.4)],6.5,.62),yaw=Sp([(0,0),(19.3,-1.),(20.3,1.),(21.05,0)],8.,.7),pitch=Sp([(0,.2),(19.25,.9)],7.,.7),drop=Sp([(0,0),(20.9,9.)],5.,.8))
def f5(t):
    T=t+19.1;k=ez(t,-.2,3.2);s=1.28+.16*k;p={q:f_(T) for q,f_ in _h5.items()};p['sh']=.25+.6*ez(T,20.2,1.2);ey=(340-410)*s+500;d=HALL.draw((.75,.38,3.4+.3*k,1.05,960,ey),b=0,dark=.84);d=HX.draw(d,T,sc_(s,975,410,960,500),p,[mo('semm',T),'suspectL' if 19.30<T<20.30 else('suspect' if 20.30<=T<21.06 else None),blink('semm',T,(19.22,20.24,21.0))],0.);return finish(motes(d,T,.4,16,3),t)
# ---- 5  and we see it with him: down and up, down and up
def board57(t,d0):
    k=ez(t,-.1,1.5);return finish(wall.view((3420-60*k,1150-90*k,1500-420*k,0,540),3420,0,1.,.92),t)
def up_stairs(t):
    k=t/.8;return finish(STAIR.draw((0,0,.1+.9*k,1.05,1205,650),b=.8,dark=.80),t)
FL=[(0,.95,lambda t:cshot(37.,2.9,1075,455,4,'k',b=8,grow=.12)(1.2+t)),(.95,.95,lambda t:wash(25.5,lambda t:.72+.28*ez(t,-.2,2.6))(1.35+t)),(1.9,.7,up_stairs),(2.6,.7,lambda t:e3(1.5+t*1.6)),(3.3,.6,lambda t:up_stairs(t+.15)),(3.9,.5,lambda t:ep1.s10(1.9+t)),(4.4,.45,lambda t:up_stairs(t+.3)),(4.85,1.65,lambda t:board57(t,0))]
def f6(t):
    for a,n,f in FL:
        if t<a+n-1e-6:
            u=t-a;LN[:]=[];im=f(u);LN[:]=LN6;w=max(0,1-u/.10)*.35;return cv2.addWeighted(im,1-w,np.full_like(im,(205,215,220)),w,0) if w>0 else im
    LN[:]=[];im=board57(1.6,0);LN[:]=LN6;return im
# ---- 6  it's me. the corridor runs away behind him
_h7=dict(upL=Sp([(0,.90),(28.35,1.02),(31.0,.96),(32.7,.84)],5.,.6),upR=Sp([(0,.92),(28.5,1.),(31.0,1.04),(32.75,.80)],5.,.6),tnL=Sp([(0,1.),(30.7,.55),(31.35,1.)],6.,.6),tnR=Sp([(0,1.),(30.95,.6),(31.55,1.)],6.,.6),wL=Sp([(0,0),(30.7,-7.),(31.35,2.),(32.75,5.)],6.,.5),wR=Sp([(0,0),(30.95,7.),(31.55,-2.),(32.75,-5.)],6.,.5),tilt=Sp([(0,.4),(28.55,-1.2),(30.4,1.8),(31.9,-.4),(32.7,2.2)],6.,.6),yaw=Sp([(0,0),(28.55,0),(30.6,-.8),(31.3,.7),(31.85,0)],8.,.7),pitch=Sp([(0,.9),(28.5,-.2),(30.4,1.1),(31.85,.1),(32.7,1.2)],7.,.65),drop=Sp([(0,9.),(28.5,2.),(30.3,8.),(32.65,24.)],5.,.7))
def f7(t):
    T=t+28.1;p_=ez(t,.05,2.2);k=ez(t,.2,5.2);z=mx(3.9,1.3,k);zm=mx(1.0,1.62,k);s=1.40+.26*k;Y=mx(505,500,k);d=HALL.draw((.10,.0,z,zm,960,(340-400)*s+Y),b=0,dark=mx(.84,.42,k));p={q:f_(T) for q,f_ in _h7.items()};p['sh']=.45+.75*p_;p['tilt']+=tk('semm',T)*.6
    d=HX.draw(d,T,sc_(s,975,400,960,Y),p,[mo('semm',T),'eyeup' if 28.55<T<30.35 or 31.86<T<32.62 else('eyeL' if 30.55<T<31.2 else('eyeR' if 31.3<T<31.8 else('guilt' if T>33.0 else None))),blink('semm',T,(28.47,30.40,31.80,32.90))],p_);return finish(motes(d,T,.3,14,3),t)
only()
S6=[(0,3.6,f1),(3.6,4.1,f2),(7.7,3.6,talk6(7.7,1.10,1010,560,960,560,5)),(11.3,1.8,talk6(11.3,1.55,1440,430,960,500,4)),(13.1,1.,talk6(13.1,1.44,585,425,960,500,4)),(14.1,5.,talk6(14.1,1.68,1455,420,960,500,5,grow=.12)),(19.1,2.5,f5),(21.6,6.5,f6),(28.1,6.3,f7)]
def frame(T):
    for a,n,f in S6:
        if T<a+n-1e-6:return f(T-a)
    return f7(6.25)
