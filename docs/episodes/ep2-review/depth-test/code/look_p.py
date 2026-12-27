"""flat look for the Episode 2 opening: import this BEFORE shots, man, rig. nothing on disk changes, only what those files pick up from eng"""
import sys;sys.path.insert(0,'/home/claude/w/depth');sys.path.append('/home/claude/w/ep1d')
import eng,cv2,numpy as np,math
_b4=eng.blur4;_b3=eng.blur3;_fog=eng.fog;_ggrade=eng.grade
eng.S='/home/claude/w/depth/flat_p/'
eng.blur4=lambda q,b:q
eng.blur3=lambda d,b:d
def fog(d,t,a,*k,**w):return _fog(d,t,a*.55,*k,**w)
eng.fog=fog
_L=None
def grade(im,amb=(.72,.52,.42),keyc=(.45,.78,1.12),side=1,k=.75,rim=1.,spread=.8,y0=None,rimc=(70,150,235)):
    """one night tone, one flat shadow down the side away from the lamp. no ramps, no bright rim"""
    from lit import relit
    lit_=tuple(min(1.02,amb[i]+keyc[i]*k*.42+.03) for i in range(3));sh=tuple(v*m for v,m in zip(lit_,(.80,.72,.68)));return relit(im,L=(1. if side>0 else -1.,-.35),lit=lit_,shade=sh,width=max(16,int(30*im.shape[0]/1080)) if im.shape[0]<1200 else 34,sat=.97,thick=300 if im.shape[0]>1200 else 104)
eng.grade=grade
_q=[None]
def glow(d,x,y,r,a,col=(90,170,255)):
    """a lamp's pool: two flat discs, not a haze"""
    if _q[0] is None:
        v=np.linspace(-1,1,512);R=np.hypot(*np.meshgrid(v,v));_q[0]=((np.clip((.84-R)*70,0,1)*.16+np.clip((.50-R)*70,0,1)*.20)*255).astype(np.uint8)
    n=int(r*2)
    if n<4:return d
    x0,y0=int(x-r),int(y-r);a0,b0,a1,b1=max(0,x0),max(0,y0),min(eng.W,x0+n),min(eng.H,y0+n)
    if a1<=a0 or b1<=b0:return d
    g=cv2.resize(_q[0],(n,n),interpolation=cv2.INTER_AREA if n<512 else cv2.INTER_LINEAR)[b0-y0:b1-y0,a0-x0:a1-x0];c=cv2.merge([cv2.convertScaleAbs(g,alpha=min(1.6,a*1.7)*v/255) for v in col]);R_=d[b0:b1,a0:a1];d[b0:b1,a0:a1]=cv2.add(R_,cv2.multiply(255-R_,c,scale=1/255.));return d
eng.glow=glow
class Spring:
    """a target it follows like a body: starts late, swings past, settles. K: [(time,value)], w how quick, z how much it swings past"""
    def __init__(s,K,T0,T1,w=9.,z=.6,f=96):
        n=int((T1-T0)*f)+2;x=np.zeros(n);X=K[0][1];v=0.;j=0;s.T0,s.f=T0,f;g=X
        for i in range(n):
            t=T0+i/f
            while j<len(K) and K[j][0]<=t:g=K[j][1];j+=1
            v+=(w*w*(g-X)-2*z*w*v)/f;X+=v/f;x[i]=X
        s.x=x
    def __call__(s,T):u=max(0.,min(len(s.x)-1.001,(T-s.T0)*s.f));i=int(u);return s.x[i]+(s.x[i+1]-s.x[i])*(u-i)
def turn(im,c,r,e,re,yaw,pitch,box):
    """slide the features of a face round the head"""
    if abs(yaw)+abs(pitch)<.2:return im
    x0,y0,x1,y1=box;yy,xx=np.mgrid[y0:y1,x0:x1].astype(np.float32);B=np.exp(-((xx-c[0])/r[0])**2-((yy-c[1])/r[1])**2);E=np.exp(-((xx-e[0])/re[0])**2-((yy-e[1])/re[1])**2);wn=np.clip(np.minimum(np.minimum(xx-x0,x1-xx),np.minimum(yy-y0,y1-yy))/26.,0,1);dx=yaw*(B-.35*E)*wn;dy=pitch*(B-.3*E)*wn;o=im.copy();o[y0:y1,x0:x1]=cv2.remap(im[y0:y1,x0:x1],(xx-x0-dx).astype(np.float32),(yy-y0-dy).astype(np.float32),cv2.INTER_LINEAR);return o
