"""scene 3, the office, with everybody's arms, heads and hands moving as parts. same shots, same lengths, same sound as ep1s3"""
import ep1s3 as _O3
from jaypup import *
from puppet import _dir
import ptest as _PT
from ptest import des_ as _des1
LOW['cup']=Low(LB,(1166,686),(1052,705),(985,775))
JX,DX_=-84,140
_mv=lambda M,x:M@np.array([[1,0,x],[0,1,0],[0,0,1.]])
class Trk:
    """like Act, for any list of moving things"""
    def __init__(s,rest,W_,keys,a,b):
        s.c={}
        for k,v in rest.items():s.c[k]=Spring([(a-1,v)]+[(t,d[k]) for t,d in keys if k in d],a,b,*W_.get(k,(8.,.68)))
    def __call__(s,T):return{k:v(T) for k,v in s.c.items()}
A0_,A1_=9.0,51.5
def pk(b,f=1.,w=-33):return b,b+w,f   # palm: the hand follows the forearm
F=lambda au,b,f=.95:(au,b,b-33,f)      # far arm, palm out to the left
N=lambda au,b,f=.85:(au,b,b+33,f)      # near arm, palm out to the right
RS=dict(REST);RS.update(near=(82.,93.,99.,1.),far=(98.,92.,87.,1.));_nr,_fr=RS['near'],RS['far']
CUPN=lambda k=0:(84-2*k,171+4*k,136+5*k,1.);CUPF=lambda k=0:(102+2*k,196+5*k,158+6*k,.92);PNT=lambda k=0:(103-1.5*k,212-6*k,190-9*k,.98)
_drop=lambda t,h='n':[(t,dict({'near' if h=='n' else 'far':_nr if h=='n' else _fr})),(t+.10,{h+'h':'rest'})]
def up(t,h,ang,hd='palm',**k):
    a='near' if h=='n' else 'far';w=(86,108,116,1.) if h=='n' else (95,103,110,1.);return [(t-.17,{a:w}),(t,{a:ang}),(t+.09,{h+'h':hd})]+([(t,k)] if k else [])
S_=Act(sorted([(9.1,dict(drop=9,pitch=.7,yaw=-.2)),
 (9.95,dict(yaw=1.05,tilt=3.,pitch=.1,shr=7,sx=5)),(10.3,dict(shr=0,tilt=1.5,pitch=.35)),(10.9,dict(yaw=.5,pitch=.6,drop=11)),
 (12.35,dict(yaw=1.1,pitch=-.35,shr=12,drop=-4,brow=1.,lean=-1.2,tilt=-2.)),(13.0,dict(shr=6,brow=.6)),
 *up(14.45,'n',N(86,26,.80),tilt=4.,lean=.8,shr=11,pitch=.1),(14.78,dict(near=N(84,14,.80))),(15.05,dict(near=N(87,28,.80),shr=6)),*_drop(15.62),(15.6,dict(drop=9,pitch=.8,yaw=.2,brow=.3,lean=0,tilt=-1.)),
 (19.4,dict(drop=0,yaw=-.35,pitch=.2,tilt=-1.5)),*up(20.05,'f',F(109,186),yaw=-.8,tilt=-3.,brow=.8,sx=-7,lean=-.8),(20.5,dict(far=F(112,199),drop=-3)),(20.85,dict(far=F(108,184),drop=2)),(21.35,dict(far=F(113,204),shr=9,brow=1.1)),(21.8,dict(far=F(109,189),shr=3)),*_drop(22.42,'f'),(22.4,dict(drop=14,shr=-5,pitch=1.05,tilt=2.5,yaw=-.1,brow=.4,sx=0,lean=.6)),
 (24.75,dict(yaw=-.7,pitch=.2,drop=2,shr=0,tilt=-1.,lean=0)),(25.25,dict(pitch=.7,yaw=0,shr=8,tilt=2.)),*up(25.5,'f',(101,176,140,.8),pitch=.9),(25.78,dict(far=(98,214,196,.75),shr=12,lean=-1.)),(26.1,dict(far=(98,206,186,.75))),*_drop(26.42,'f'),(26.45,dict(yaw=-.8,pitch=.3,shr=0,tilt=-2.,drop=8,lean=0,brow=.5)),
 (31.42,dict(yaw=-1.35,tilt=-3.5,lean=-1.3,sx=-6,drop=0,pitch=0,brow=.7)),(32.6,dict(yaw=-.7,tilt=-1.,lean=0,sx=0)),
 (34.0,dict(yaw=-.95,tilt=-3.,pitch=-.1,lean=-.6)),(34.6,dict(shr=13,lean=1.4,tilt=2.5,pitch=-.45,brow=1.3,drop=-6)),*up(35.28,'n',N(75,8),shr=9,yaw=-.8),(35.62,dict(near=N(72,-10),drop=-2)),(35.95,dict(near=N(75,3),drop=3,shr=4)),*_drop(36.5),
 (38.7,dict(yaw=-.1,pitch=.6,shr=0,tilt=0,lean=0,brow=.7,drop=2)),*up(39.05,'f',CUPF(0),pitch=1.05,tilt=-3.),*up(39.12,'n',CUPN(0),'cup',shr=5),(39.6,dict(far=CUPF(1.6),near=CUPN(1.4),tilt=3.,brow=1.)),(40.1,dict(far=CUPF(.6),near=CUPN(.3),pitch=.9)),
 (40.5,dict(far=(108,212,184,1.),near=(101,196,170,1.),yaw=-.8,pitch=.1,tilt=-2.5,shr=8)),(40.56,dict(nh='point')),(40.86,dict(near=PNT(0))),(40.96,dict(near=PNT(1.7),drop=4)),(41.1,dict(near=PNT(0),drop=0)),(41.27,dict(near=PNT(1.7),drop=4)),(41.42,dict(near=PNT(.2),drop=0,shr=3)),(41.9,dict(tilt=1.5,lean=-.8,pitch=0)),(42.7,dict(tilt=-2.,brow=1.)),
 *_drop(43.9),*_drop(43.95,'f'),(44.9,dict(drop=0,shr=0,yaw=-.7,pitch=.5,tilt=-1.,lean=0,brow=.4)),(45.36,dict(shr=8,tilt=2.5,brow=.8)),(45.9,dict(tilt=-1.5,shr=2)),(46.7,dict(yaw=-.8,pitch=.3,brow=.6)),(48.75,dict(yaw=-.6,pitch=-.2,shr=6)),(49.15,dict(pitch=-.55,shr=11,drop=-5,brow=1.1,tilt=2.)),(49.75,dict(pitch=.4,shr=-4,drop=10,brow=.4,tilt=-1.5))],key=lambda q:q[0]),A0_,A1_,rest=RS)
for _t in(38.9,40.40):   # both arms were let go before he lifts them again
    pass
def _hold(a,b,T):return a<=T<b
EYES=[(9.,'semmdown'),(9.98,'semmside'),(10.9,'semmdown'),(12.05,'semmside'),(15.55,'semmdown'),(19.5,'semmjay'),(21.2,None),(22.45,'semmdown'),(24.8,'semmjay'),(25.28,'semmdown'),(26.46,'semmjay'),(32.6,'semmjay'),(35.1,'semmjay'),(38.65,'semmdown'),(40.45,'semmjay'),(44.9,'semmdown'),(45.4,'semmjay'),(48.8,None),(49.2,'semmdown')]
SBL=(9.95,12.04,13.4,15.52,19.48,21.2,22.42,24.78,26.44,31.45,34.42,36.2,38.62,40.42,42.6,44.6,45.76,48.86,50.2)
def S(d,T,M):
    k='semmaway' if 0 else pick(T,EYES);a=S_(T);a['tilt']+=.7*math.sin(T*5.1)*said('semm',T);return semm2(d,T,M,a,[mo('semm',T),k,blink('semm',T,SBL)])
_jn,_jf=RESTJ['near'],RESTJ['far'];jd=lambda t:[(t,dict(near=_jn,far=_jf)),(t+.10,dict(nh='rest',fh='rest'))]
J_=Act(sorted([(9.1,dict(yaw=.9)),(22.9,dict(yaw=.6,tilt=-2.,pitch=0)),(23.0,dict(far=(82,64,60,1.),drop=4)),(23.16,dict(far=(74,-20,-34,.95),shr=9,tilt=-4.,lean=1.4,yaw=1.,drop=0)),(23.23,dict(fh='open')),(23.6,dict(far=(70,-34,-52,.95),shr=5)),(23.95,dict(far=(75,-14,-26,.95))),(24.5,dict(far=_jf,shr=0,tilt=1.)),(24.6,dict(fh='rest')),
 (25.0,dict(yaw=1.,lean=.8)),(25.8,dict(shr=8,lean=-.8,tilt=2.8)),(26.4,dict(shr=2,tilt=1.)),
 (31.38,dict(yaw=-1.1,tilt=-5.,lean=-1.6,pitch=-.2)),(32.55,dict(yaw=.8,tilt=1.,lean=.5,pitch=0)),
 (33.68,dict(near=(99,90,90,1.),far=(83,76,80,1.),drop=4)),(33.86,dict(near=(110,120,126,1.),far=(66,34,22,1.),shr=13,drop=-2,tilt=-3.5,yaw=1.)),(33.93,dict(nh='open',fh='open')),(34.25,dict(near=(108,116,119,1.),far=(68,42,34,1.),shr=7)),*jd(35.0),(35.0,dict(shr=0,tilt=2.,drop=3)),(35.7,dict(yaw=1.1,lean=.9,tilt=-1.)),
 (36.50,dict(near=(100,96,100,1.),far=(82,74,74,1.),drop=5)),(36.70,dict(near=(108,238,252,.95),far=(70,-52,-68,.95),shr=8,drop=-3,tilt=-2.,yaw=.8)),(36.76,dict(nh='open',fh='open')),(37.12,dict(near=(106,246,262,.95),far=(72,-62,-80,.95),shr=4,tilt=1.)),(37.5,dict(near=(108,240,250,.95),far=(70,-54,-66,.95))),(37.9,dict(near=(105,248,268,.95),far=(73,-64,-86,.95),pitch=.3)),(38.3,dict(near=(110,236,246,.95),far=(68,-50,-62,.95),shr=9,pitch=-.2,lean=1.)),(38.75,dict(near=(106,244,258,.95),far=(72,-60,-76,.95),shr=4)),
 *jd(40.45),(40.7,dict(yaw=1.1,tilt=-2.,shr=0,lean=.4)),(41.3,dict(pitch=.8,lean=1.2)),(41.95,dict(yaw=-.6,pitch=-.2,tilt=-3.,shr=5,far=(84,70,74,1.),lean=0)),(42.12,dict(yaw=.9,far=(74,24,8,1.),tilt=2.)),(42.18,dict(fh='open')),(42.55,dict(far=(71,14,-4,1.),shr=8)),(43.0,dict(far=(75,30,16,1.),shr=3)),(43.45,dict(far=_jf)),(43.55,dict(fh='rest'))],key=lambda q:q[0]),A0_,A1_,rest=RESTJ)
def J(d,T,M):
    a=J_(T);a['tilt']+=.8*math.sin(T*5.4)*said('jay',T);k='jayaway' if 31.42<T<32.55 else('jaymid' if 32.55<=T<32.7 else('jaylow' if 41.25<T<41.85 else None))
    if k is None and 25.9<T<26.75:k='jaysmile' if 0 else None
    return jay2(d,T,_mv(M,JX),a,[mo('jay',T),k,blink('jay',T,(12.55,24.0,26.05,31.4,32.66,35.45,37.48,39.6,41.22,42.05))])
_DW_=dict(wx=(10.,.68),wy=(10.,.66),wr=(9.,.55),lean=(6.,.75),tilt=(8.,.66),yaw=(9.,.7),pitch=(9.,.62));_D0=dict(wx=0,wy=0,wr=0,lean=0,tilt=0,yaw=-8,pitch=0)
bite=lambda t:[(t-.16,dict(wx=-12,wy=17)),(t,dict(wx=84,wy=-20,wr=20,lean=-1.8,pitch=4)),(t+.70,dict(wx=-6,wy=12,wr=-5,lean=.5,pitch=0)),(t+1.05,dict(wx=0,wy=0,wr=0,lean=0))]
D_t=Trk(_D0,_DW_,sorted([(9.1,dict(yaw=-14,tilt=-2.)),(11.6,dict(wx=8,wy=26,yaw=-17,tilt=-3.5,lean=-1.)),(12.05,dict(wx=-24,wy=6,wr=-9,tilt=2.)),(12.55,dict(wx=-8,wy=22,wr=3)),(13.0,dict(wx=-26,wy=4,wr=-11,tilt=-2.,lean=-1.8)),(13.6,dict(wx=-6,wy=34,wr=0,lean=-.6)),(14.9,dict(tilt=3.,yaw=-8,pitch=2)),(15.6,dict(tilt=0,pitch=0)),
 (24.9,dict(wx=0,wy=0,wr=0,yaw=-10)),(25.95,dict(tilt=-4.,yaw=-18,lean=-1.6,wy=20)),(26.6,dict(tilt=1.)),(31.36,dict(yaw=-21,tilt=-5.,lean=-2.,wy=24)),(32.7,dict(yaw=-12,tilt=0,lean=0,wy=0)),
 (39.05,dict(wx=0,wy=0,wr=0,yaw=-12)),*bite(39.42)[:2],(39.96,dict(wx=66,wy=6,wr=6,pitch=0,tilt=-2.,lean=-.6)),(40.12,dict(wx=2,wy=26,wr=-14,yaw=-16,pitch=9,tilt=-4.)),(40.45,dict(wx=-16,wy=40,wr=-20,lean=.8)),(41.5,dict(wx=-10,wy=62,wr=-18,yaw=-13,pitch=3,tilt=1.)),(42.3,dict(yaw=-16,tilt=-2.))],key=lambda q:q[0]),A0_,A1_)
def D(d,T,M):
    a=D_t(T);a['tilt']+=.8*math.sin(T*5.)*said('des',T);ch=(24.9<T<25.95) or (32.75<T<33.5);a['pitch']+=1.7*math.sin(T*8.4)*ch;op=39.44<T<40.0
    return des3(d,T,_mv(M,DX_),a,[mo('des',T) or('desopen' if op else('deschew' if ch and int(T*3.4)%2==0 else None)),'desaway' if 31.36<T<32.6 else None,blink('des',T,(13.9,26.2,32.62,40.02,42.9))])
def room(T,M,X=-.16,Zc=2.64,R=OFA,eye=(925.,285.),ppu=986,dark=.92):
    s=float(M[0,0]);ex,ey=M[:,:2]@np.array(eye)+M[:,2];return R.draw(fitcam(R,(ex+18,ey),ppu*s,Zc,X=X),b=0,dark=dark)
def of(t0,s0,cx,cy,dur,who,X=960,Y=540,push=.04,x=-.16):
    def f(t):
        T=t+t0;k=ez(t,-.5,dur);M=sc_(s0*(1+push*k),cx,cy,X,Y);d=room(T,M,x+.03*k)
        for w in who:d=w(d,T,M)
        return finish(motes(d,T,.4,18,8),t)
    return f
take=lambda t:_PT.shot(max(0.,t+3.6-_PT.T0))
two=of(9.65,1.36,1285,470,8.5,[D,S])
def _b2(t):
    if t>=1.75:return two(t)
    k=list(LN);LN[:]=[_O3.LX[1]];d=two(t);LN[:]=k;return d
def scope(t,z=1.,zx=960,zy=540):
    """at the microscope: he stands behind the table with his arms, Jayden bends to it as before"""
    T=t+43.7;k=ez(t,-.4,7);s=(1.02+.05*k)*z;M=sc_(s,960-20*k if z==1 else zx,540-10*k if z==1 else zy);n=lambda f,p=0:math.sin(T*f+p);d=room(T,M,.10,2.50,eye=(1433.,285.))
    d=S(d,T,_mv(M,508));im=cutm(MG.im([mo('jay',T),blink('jay',T,(48.25,))]));u=T-_O3._DIP;ov=math.exp(-u*7)*math.cos(u*15);c_=1 if z>1 and zx<1000 else 0;t2=rot((480,948),.35*n(1.7)-2.2*ov*(1-c_),(480+6*c_,948+23*c_));sq=bit(T,45.45,.35,.3,.35)-.8*bit(T,46.2,.3,.2,.3);h2=rot((640,820),.7*n(1.5)+1.8*sq-3*ov+1.1*math.sin(T*2.7)*said('jay',T),t2[0]@np.array([640,820.])+t2[1]);dk=(1-ez(t,1.32,.30)) if z>1 and zx>1000 else 0;MD=M@np.array([[1,0,-60*dk],[0,1,-330*dk],[0,0,1.]])
    d=over(d,MJ.draw([t2,h2,t2],MD,im));d=over(d,cv2.warpAffine(MTp,M,(W,H),flags=cv2.INTER_AREA if s<1 else cv2.INTER_LINEAR));return finish(motes(d,T,.4,18,9),t)
_sk=lambda x,y:np.median(_O3._S[y-3:y+4,x-3:x+4,:3].reshape(-1,3),0)
_O3.SLb=pmul(grade(shut(_O3._S,[(1280,318,22,15,1322,238),(1352,310,27,17,1322,238)]),**IN))
def slide_(t):
    T=t+43.7;k=ez(t,-.4,7);M=sc_(1.02+.05*k,960-20*k,540-10*k);b=_O3.roomB;_O3.roomB=lambda *a,**q:room(T,M,.10,2.50,eye=(1318.,312.))
    try:return _O3.slide(t)
    finally:_O3.roomB=b
NEW={43.7:(1.3,slide_),3.6:(1.9,take),5.5:(5.9,lambda t:take(t+1.9)),9.65:(6.35,_b2),19.55:(3.4,of(19.55,1.44,900,455,5,[S])),22.95:(1.95,of(22.95,1.5,470,520,3,[J],X=900)),24.9:(2.1,of(24.9,.99,965,535,4,[D,J,S])),31.4:(2.1,of(31.4,.99,965,535,4,[D,J,S])),33.5:(3.15,of(33.5,1.26,640,500,4,[J,S])),36.65:(2.55,of(36.65,1.42,380,520,3,[J],X=930)),39.2:(1.4,of(39.2,1.22,1290,500,3,[D,S])),40.6:(3.1,of(40.6,.99,965,535,4,[D,J,S])),
 45.:(1.8,lambda t:scope(t+1.3,1.62,1310,455)),46.8:(2.,lambda t:scope(t+3.1,1.95,700,690)),48.8:(1.9,lambda t:scope(t+5.1))}
S3=[(a,NEW[a][0],NEW[a][1]) if a in NEW else (a,n,f) for a,n,f in _O3.S3];_O3.S3=S3
for a,n,f in S3:
    if a in NEW:assert abs(NEW[a][0]-[q for q in ((3.6,1.9),(5.5,5.9),(9.65,6.35),(19.55,3.4),(22.95,1.95),(24.9,2.1),(31.4,2.1),(33.5,3.15),(36.65,2.55),(39.2,1.4),(40.6,3.1),(43.7,1.3),(45.,1.8),(46.8,2.),(48.8,1.9)) if q[0]==a][0][1])<1e-6
frame=_O3.frame;FEND3=_O3.FEND3
if __name__=='__main__':
    print('lid colour',_sk(1322,238),_sk(1330,270))
    n=int(sys.argv[1]);Q=[float(q) for q in sys.argv[2:]];o=[]
    for q in Q:
        f=[(a,f) for a,n_,f in S3 if a<=q<a+n_ and a<900][-1];o.append(cv2.resize(f[1](q-f[0]),(1920//n,1080//n),interpolation=cv2.INTER_AREA))
    o+=[o[-1]*0]*(-len(o)%n);cv2.imwrite('/tmp/B-s.jpg',np.vstack([np.hstack(o[i:i+n]) for i in range(0,len(o),n)]))
