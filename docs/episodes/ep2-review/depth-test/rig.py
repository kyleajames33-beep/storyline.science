# joints: a drawing bends smoothly along bones. Bones are given as where they are in the drawing -> where they should be now.
from eng import *
import ctypes as C_
LIB=C_.CDLL('/home/claude/w/depth/tri.so')
from cut import cut
def aff(a,b,c,d,w=1.):
    """drawing segment a-b lands on c-d; stretched along its length, w = thickness"""
    a,b,c,d=[np.array(q,float) for q in(a,b,c,d)];u=b-a;L=np.hypot(*u);u/=L;v=d-c;M=np.hypot(*v);v=v/M;U=np.array([u,[-u[1],u[0]]]);V=np.array([v,[-v[1],v[0]]]).T;A=V@np.diag([M/L,w])@U;return A,c-A@a
def rot(p,deg,to=None,s=1.,sy=None):
    r=math.radians(deg);A=np.array([[math.cos(r)*s,-math.sin(r)*(sy or s)],[math.sin(r)*s,math.cos(r)*(sy or s)]]);p=np.array(p,float);return A,np.array(to if to is not None else p,float)-A@p
def ik(S,T,l1,l2,side):
    S,T=np.array(S,float),np.array(T,float);d=T-S;D=min(np.hypot(*d),(l1+l2)*.999);D=max(D,abs(l1-l2)+1);d/=np.hypot(*(T-S))+1e-9;a=(l1*l1-l2*l2+D*D)/(2*D);h=math.sqrt(max(0,l1*l1-a*a));E=S+d*a+np.array([-d[1],d[0]])*h*side;return E,S+d*D
def seg(P,a,b):
    a,b=np.array(a,float),np.array(b,float);u=b-a;t=np.clip(((P-a)@u)/(u@u+1e-9),0,1);return np.hypot(*(P-a-t[:,None]*u).T)
class Skin:
    def __init__(s,im,bones,sig=38,step=26,off=()):
        """bones: list of (a,b) segments in the drawing"""
        s.im=im;al=im[...,3];ys,xs=np.where(al>4);x0,x1,y0,y1=xs.min()-30,xs.max()+30,ys.min()-30,ys.max()+30;gx,gy=np.meshgrid(np.arange(x0,x1+step,step),np.arange(y0,y1+step,step));s.P=np.c_[gx.ravel(),gy.ravel()].astype(float)
        D=np.stack([seg(s.P,*b) for b in bones],1);s.B=bones;s.sig=sig;s.off=off;D[:,list(off)]=1e4;D-=D.min(1,keepdims=True);w=np.exp(-(D/sig)**2);s.w=w/w.sum(1,keepdims=True);a=im[...,3:].astype(np.uint16);s.pm=np.dstack([(im[...,:3]*a//255).astype(np.uint8),im[...,3]])
        s.Pf=s.P.astype(np.float32);ny,nx=gx.shape;ii=np.arange(nx*ny).reshape(ny,nx);q=np.stack([ii[:-1,:-1],ii[:-1,1:],ii[1:,1:],ii[1:,:-1]],-1).reshape(-1,4);big=cv2.dilate(al,np.ones((9,9),np.uint8));keep=[]
        for t in q:
            (xa,ya),(xb,yb)=s.P[t[0]],s.P[t[2]];keep.append(big[max(0,int(ya)):max(0,int(yb)+1),max(0,int(xa)):max(0,int(xb)+1)].max(initial=0)>3)
        q=q[np.array(keep)];q=q[np.argsort(s.w[q].mean(1).argmax(1),kind='stable')];s.tri=np.ascontiguousarray(np.r_[q[:,[0,1,2]],q[:,[0,2,3]]][np.argsort(np.r_[np.arange(len(q)),np.arange(len(q))],kind='stable')].astype(np.int32));s.use=np.unique(s.tri)
        s.small=cv2.resize(s.pm,None,fx=.5,fy=.5,interpolation=cv2.INTER_AREA)
    def at(s,p,T):
        D=np.array([[seg(np.array([p],float),*b)[0] for b in s.B]]);D[:,list(s.off)]=1e4;D-=D.min();w=np.exp(-(D/s.sig)**2)[0];w/=w.sum();return tuple(sum(k*(A@np.array(p,float)+b) for k,(A,b) in zip(w,T)))
    def pts(s,T):return sum(s.w[:,i:i+1]*(s.P@A.T+b) for i,(A,b) in enumerate(T))
    def draw(s,T,place,im=None):
        """T: one (A,b) per bone. place: 2x3 drawing -> screen. gives a full-screen premultiplied layer"""
        Q=s.pts(T);M=np.array(place,float);Q=(Q@M[:,:2].T+M[:,2]).astype(np.float32);u=s.use;out=np.zeros((H,W,4),np.uint8);lo=np.maximum(np.floor(Q[u].min(0)).astype(int)-1,0);hi=np.minimum(np.ceil(Q[u].max(0)).astype(int)+2,[W,H]);X,Y=int(lo[0]),int(lo[1]);w,h=int(hi[0])-X,int(hi[1])-Y
        if w<2 or h<2:return out
        mx_=np.full((h,w),-999,np.float32);my_=np.full((h,w),-999,np.float32);p=lambda a,t:a.ctypes.data_as(C_.POINTER(t));LIB.raster(p(Q,C_.c_float),p(s.Pf,C_.c_float),p(s.tri,C_.c_int),len(s.tri),w,h,X,Y,p(mx_,C_.c_float),p(my_,C_.c_float))
        sc=abs(np.linalg.det(M[:,:2]))**.5;src=s.pm if im is None else im
        if sc<.62 and im is None:src=s.small;mx_=mx_/2-.25;my_=my_/2-.25
        out[Y:Y+h,X:X+w]=cv2.remap(src,mx_,my_,cv2.INTER_LINEAR,borderValue=(0,0,0,0));return out
def poly(im,P,k=1.):
    m=np.zeros(im.shape[:2],np.uint8);cv2.fillPoly(m,[np.round(np.array(P,float)*k).astype(np.int32)],255,cv2.LINE_AA);o=im.copy();o[...,3]=cv2.min(o[...,3],m);return o
def eyes(im,E,gx=0,gy=0,lid=0,skin=(150,190,238),ink=(28,28,36),pr=.60):
    """repaint both eyes: look (gx,gy in -1..1), lid 0 open .. 1 shut. E=[(cx,cy,rx,ry)]"""
    o=im.copy()
    for x,y,rx,ry in E:
        x0,y0=int(x-rx-6),int(y-ry-8);n,h=int(2*rx+12),int(2*ry+16);k=4;c=cv2.resize(o[y0:y0+h,x0:x0+n,:3],None,fx=k,fy=k);cx,cy=(x-x0)*k,(y-y0)*k;R=(int(rx*k),int(ry*k));m=np.zeros(c.shape[:2],np.uint8);cv2.ellipse(m,(int(cx),int(cy)),R,0,0,360,255,-1);e=np.full_like(c,(236,240,244));cv2.ellipse(e,(int(cx),int(cy-R[1]*.75)),(R[0],int(R[1]*.62)),0,0,360,(206,212,222),-1)
        r=int(rx*pr*k);cv2.circle(e,(int(cx+gx*(rx-rx*pr)*k),int(cy+gy*(ry-rx*pr*.8)*k)),r,ink,-1);cv2.circle(e,(int(cx+gx*(rx-rx*pr)*k+r*.35),int(cy+gy*(ry-rx*pr*.8)*k-r*.4)),max(2,int(r*.26)),(255,255,255),-1)
        if lid>0:
            yl=int(cy-ry*k+2*ry*k*lid);e[:max(0,yl)]=skin;cv2.ellipse(e,(int(cx),yl),(int(rx*k*1.05),int(ry*k*.18*(1 if lid>.6 else -1)) if False else max(1,int(ry*k*.16))),0,0 if lid>.6 else 180,180 if lid>.6 else 360,ink,int(3.2*k/2),cv2.LINE_AA)
        c=np.where(m[...,None]>0,e,c);cv2.ellipse(c,(int(cx),int(cy)),R,0,0,360,ink if lid<.9 else tuple(int(v*.82) for v in skin),int(2.0*k*.75),cv2.LINE_AA)
        o[y0:y0+h,x0:x0+n,:3]=cv2.resize(c,(n,h),interpolation=cv2.INTER_AREA)
    return o
