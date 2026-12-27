"""Episode 1, scene 6 up to 'It's me.'"""
from ep1s5 import *
import ep1s5,ep1s3,wall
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
for n in('hands','hands-talk'):cv2.imwrite(CUT+n.replace('hands','handsw')+'.png',warmed(n))
HG=dict(fit=dict(lit=(.84,.89,.91)))
_hk=dict(semm=((872,420,216,150),(979,482),20));_he=dict(semm=[(924,340,31,21,979,360),(1034,340,31,21,979,360)])
HW,HP=Cast('handsw',HG,_hk,_he),Cast('hands',HG,_hk,_he)
HS_=Skin(HP.g,[((975,1075),(975,900)),((975,860),(975,560)),((975,470),(975,110)),((620,900),(760,610)),((1330,900),(1190,610)),((560,700),(620,860)),((1390,700),(1330,860))],sig=46,step=20)
def his(T,pale,keys):
    a=HW.im(keys)
    if pale<=0:return a
    b=HP.im(keys);return b if pale>=1 else cv2.addWeighted(b,pale,a,1-pale,0)
def hands_(d,T,M,pale,up=1.,sh=0.,bl=()):
    im=his(T,pale,[mo('semm',T),blink('semm',T,bl)]);t=rot((975,960),.5*n_(T,1.5),(975,960-3*n_(T,1.9)));h=rot((975,520),.9*n_(T,1.1)+tk('semm',T),t[0]@np.array([975,520.])+t[1]);j=sh*math.sin(T*31);dy=(1-up)*85
    A=lambda c,s:rot(c,s*(3+1.2*n_(T,1.3))*(1-up)+s*.35*j,(c[0],c[1]+dy+1.2*j-3*n_(T,1.9)));L,R=A((620,860),1),A((1330,860),-1);return over(d,HS_.draw([ID_,t,h,L,R,L,R],M,im))
# ---- 1  the clock is not there yet
def f1(t):
    k=ez(t,-.4,4.4);cam=(.96+.10*k,.32,2.95+.28*k,1.02,945,430);d=HALL.draw(cam,b=0,dark=.86);d=pair1(d,t,cam,bl=((1.9,),(1.1,3.2)),look=3*ez(t,2.1,.4));d=motes(d,t,.45,22,3);return finish(d,t,(1-ez(t,0,.4))*.9)
# ---- 2  she grabs his hand
GG=dict(fit=dict(figs=((180,900),(1130,1740))));GR=grade(rd('grip'),**GG);GRb=pmul(grade(shut(rd('grip'),[(689,304,29,21,740,320),(765,305,20,20,740,320)]),**GG));GR=pmul(GR)
GRs=Skin(GR,[((430,1040),(420,540)),((590,450),(640,130)),((960,640),(1080,580)),((1560,1010),(1480,640)),((1330,460),(1400,200)),((1050,1040),(1240,900)),((1180,500),(1250,620)),((460,250),(480,140)),((760,620),(900,740))],sig=60,step=24)
def f2(t):
    T=t+3.6;k=ez(t,-.4,5);g=math.sin(min(1,t/3.6)*math.pi)**.6;sq=g*(.6*math.sin(T*23)+.5*math.sin(T*37.7));s=1.10+.16*k;cam=(1.02+.02*k,.34,3.45+.12*k,1.05,935,290);d=HALL.draw(cam,b=0,dark=.86);M=sc_(s,mx(960,1090,k),mx(540,470,k),960,540)
    ts=rot((430,1050),.4*n_(T,1.7)+.8*g);hs=rot((590,450),1.0*n_(T,1.2)+2.5*ez(t,.3,.5),ts[0]@np.array([590,450.])+ts[1]);ta=rot((1560,1010),-1.6*g+.25*sq+.6*n_(T,2.1));w=ta[0]@np.array([1200,540.])+ta[1]+np.array([.7*sq,1.0*sq]);ha=rot((1330,470),-3.0*g+.35*sq,ta[0]@np.array([1330,470.])+ta[1]);gr=rot((1200,540),-1.2*g+.3*sq,w);ar=(np.eye(2),(gr[0]@np.array([1080,580.])+gr[1]-np.array([1080,580.])))
    d=settle(d,GRs.draw([ts,hs,ar,ta,ha,ID_,gr,hs,(np.eye(2),ar[1]*.35)],M,GRb if 4.3<=T<4.43 or 6.4<=T<6.53 else GR),yf=1130,wall=(130,26,1.02,.34,5),wallx=(M@np.array([1240,500,1]))[0]);d=motes(d,T,.4,18,3);return finish(d,t)
# ---- 3  your hands
SB=((8.0,10.9,13.1,16.9,18.7),(9.4,11.3,13.9,16.0,18.4))
def talk6(t0,s0,cx,cy,X,Y,dur,grow=.06,hs=lambda T:0,ha=lambda T:0,b=7):
    def f(t):
        T=t+t0;k=ez(t,-.4,dur);s=s0*(1+grow*k);cam=(1.02+.03*k+(cx-960)/2600,.34,3.45+.12*k+(s0-1)*.3,1.05,935,290);d=HALL.draw(cam,b=0,dark=.86);im=SA.im([mo('anna',T),mo('semm',T),blink('semm',T,SB[0]),blink('anna',T,SB[1])]);TS=rot((430,1050),.5*n_(T,1.7));HS=rot((590,450),1.*n_(T,1.2)+tk('semm',T)+hs(T),TS[0]@np.array([590,450.])+TS[1]);TA=rot((1560,1010),.5*n_(T,2.1,1));HA=rot((1490,510),1.*n_(T,1.3,2)+tk('anna',T)+ha(T),TA[0]@np.array([1490,510.])+TA[1]);d=settle(d,SAs.draw([TS,HS,ID_,TA,HA,ID_,HS],sc_(s,cx,cy,X,Y),im),yf=1130,wall=(130,26,1.02,.34,5),wallx=(sc_(s,cx,cy,X,Y)@np.array([1240,500,1]))[0]);return finish(motes(d,T,.4,20,3),t)
    return f
# ---- 4  he lifts them to his face
def f5(t):
    T=t+19.1;k=ez(t,-.2,3.2);d=HALL.draw((.75,.12,3.4+.3*k,1.05,960,430),b=0,dark=.84);s=1.28+.16*k;d=hands_(d,T,sc_(s,975,410,960,500),0.,up=ez(t,.05,1.0),bl=(19.7,21.2));return finish(motes(d,T,.4,16,3),t)
# ---- 5  and we see it with him: down and up, down and up
def board57(t,d0):
    k=ez(t,-.1,1.5);return finish(wall.view((3420-60*k,1150-90*k,1500-420*k,0,540),3420,0,1.,.92),t)
def up_stairs(t):
    k=t/.8;return finish(STAIR.draw((0,0,.1+.9*k,1.05,1205,650),b=.8,dark=.80),t)
FL=[(0,.95,lambda t:cshot(37.,2.9,1075,455,4,'k',b=8,grow=.12)(1.2+t)),(.95,.95,lambda t:wash(25.5,lambda t:.72+.28*ez(t,-.2,2.6))(1.35+t)),(1.9,.7,up_stairs),(2.6,.7,lambda t:e3(1.5+t*1.6)),(3.3,.6,lambda t:up_stairs(t+.15)),(3.9,.5,lambda t:wash(25.5,lambda t:1.)(2.2+t)),(4.4,.45,lambda t:up_stairs(t+.3)),(4.85,1.65,lambda t:board57(t,0))]
def f6(t):
    for a,n,f in FL:
        if t<a+n-1e-6:
            u=t-a;LN[:]=[];im=f(u);LN[:]=LN6;w=max(0,1-u/.10)*.35;return cv2.addWeighted(im,1-w,np.full_like(im,(205,215,220)),w,0) if w>0 else im
    LN[:]=[];im=board57(1.6,0);LN[:]=LN6;return im
# ---- 6  it's me. the corridor runs away behind him
def f7(t):
    T=t+28.1;p=ez(t,.05,2.2);k=ez(t,.2,5.2);z=mx(3.9,1.3,k);zm=mx(1.0,1.62,k);d=HALL.draw((.10,.05,z,zm,960,500),b=0,dark=mx(.84,.42,k));s=1.40+.26*k;d=hands_(d,T,sc_(s,975,400,960,mx(505,500,k)),p,bl=(28.45,31.2,33.35),sh=.35+.65*p);return finish(motes(d,T,.3,14,3),t)
S6=[(0,3.6,f1),(3.6,4.1,f2),(7.7,3.6,talk6(7.7,1.10,1010,560,960,560,5)),(11.3,1.8,talk6(11.3,1.62,1470,440,960,500,4)),(13.1,1.,talk6(13.1,1.55,650,390,960,480,4,hs=lambda T:3*ez(T,13.2,.5))),(14.1,5.,talk6(14.1,1.78,1470,430,960,500,5,grow=.12,ha=lambda T:3*ez(T,15.2,.5)-3*ez(T,17.1,.4))),(19.1,2.5,f5),(21.6,6.5,f6),(28.1,6.3,f7)]
def frame(T):
    for a,n,f in S6:
        if T<a+n-1e-6:return f(T-a)
    return f7(6.25)
