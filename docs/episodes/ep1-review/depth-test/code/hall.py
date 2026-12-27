import sys;sys.path.insert(0,'/home/claude/w/depth')
from rig import *
import functools,json
CUT='/home/claude/w/ep1d/cut/'
rd=lambda n:cv2.imread(CUT+n+'.png',-1)
def pmul(im):a=im[...,3:].astype(np.uint16);return np.dstack([(im[...,:3]*a//255).astype(np.uint8),im[...,3]])
class Room:
    """a painting of a room, folded into the room it shows: floor, two walls, ceiling, end wall. The camera can then walk in.
    units: camera height = 1. f: lens of the painting"""
    f=1300.
    def __init__(s,name,VP,xl,xr,yc,zend,step=20):
        f=s.f
        s.im=cv2.imread(CUT+'bg-'+name+'.png');s.VP=VP;s.xl,s.xr,s.yc,s.zend=xl,xr,yc,zend
        fx=[VP[0]+f*xl/zend,VP[0]+f*xr/zend];fy=[VP[1]+f/zend,VP[1]-f*yc/zend];ax=lambda n,F:np.unique(np.r_[[v for v in np.r_[np.arange(0,n,step),n] if min(abs(v-q) for q in F)>6],[q for q in F if 0<q<n]]);gx,gy=np.meshgrid(ax(W,fx),ax(H,fy));u=(gx-VP[0])/s.f;v=(gy-VP[1])/s.f
        with np.errstate(divide='ignore'):
            Z=np.minimum.reduce([np.where(v>0,1/np.maximum(v,1e-9),1e9),np.where(u>0,xr/np.maximum(u,1e-9),1e9),np.where(u<0,-xl/np.maximum(-u,1e-9),1e9),np.where(v<0,yc/np.maximum(-v,1e-9),1e9),np.full(u.shape,zend)])
        s.XYZ=np.stack([u*Z,v*Z,Z],-1).reshape(-1,3);s.src=np.c_[gx.ravel(),gy.ravel()].astype(np.float32);ny,nx=gx.shape;ii=np.arange(nx*ny).reshape(ny,nx);q=np.stack([ii[:-1,:-1],ii[:-1,1:],ii[1:,1:],ii[1:,:-1]],-1).reshape(-1,4);z=s.XYZ[q,2].max(1);q=q[np.argsort(-z)];s.q=q
    def P(s,X,Y,Z,cam):
        cx,cy,cz,zoom,px,py=cam;z=max(.05,Z-cz);return((X-cx)*s.f/z*zoom+px,(Y-cy)*s.f/z*zoom+py)
    def k(s,Z,cam):return s.f/max(.05,Z-cam[2])*cam[3]
    def draw(s,cam,b=0,dark=1.):
        cx,cy,cz,zoom,px,py=cam;z=s.XYZ[:,2]-cz;zz=np.maximum(z,.12);Q=np.c_[(s.XYZ[:,0]-cx)*s.f/zz*zoom+px,(s.XYZ[:,1]-cy)*s.f/zz*zoom+py].astype(np.float32);ok=(z[s.q]>.12).all(1);A,B=Q[s.q].min(1),Q[s.q].max(1);ok&=(B[:,0]>-5)&(A[:,0]<W+5)&(B[:,1]>-5)&(A[:,1]<H+5);q=s.q[ok];Q=np.clip(Q,-20000,20000);tri=np.ascontiguousarray(np.stack([q[:,[0,1,2]],q[:,[0,2,3]]],1).reshape(-1,3).astype(np.int32))
        half=b>=5;mx_=np.full((H,W),-999,np.float32);my_=np.full((H,W),-999,np.float32);p=lambda a,t:a.ctypes.data_as(C_.POINTER(t));LIB.raster(p(Q,C_.c_float),p(s.src,C_.c_float),p(tri,C_.c_int),len(tri),W,H,0,0,p(mx_,C_.c_float),p(my_,C_.c_float));kk=s.im.shape[1]/W
        d=cv2.remap(s.im,mx_*kk,my_*kk,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
        if dark!=1:d=cv2.convertScaleAbs(d,alpha=dark)
        return blur3(d,b)
# corridor: floor meets walls and end wall as measured on the painting
HALL=Room('corridor',(1232,662),-3.17,2.03,3.45,14.35)
STAIR=Room('stairs',(1205,650),-3.2,3.0,3.6,40)
# ------------------------------------------------ mouths
def env(fn,t0=0):
    import subprocess;x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',fn,'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,np.float32);n=16000//24;m=len(x)//n;e=np.sqrt((x[:m*n].reshape(m,n)**2).mean(1));return np.clip(e/np.percentile(e[e>e.max()*.08],82),0,1.2)
class Face:
    """the drawing with its mouth shut, half open and open; the two drawings match to the pixel"""
    def __init__(s,base,talk,box,c,ro,grade_,lids_=()):
        """box: mouth area x,y,w,h. c: centre of the lips"""
        x,y,w,h=box;m=np.zeros(base.shape[:2],np.uint8);m[y:y+h,x:x+w]=255;m=cv2.GaussianBlur(cv2.erode(m,np.ones((7,7),np.uint8)),(0,0),2.5)[...,None]/255.;s.mix=lambda q:(base*(1-m)+q*m).astype(np.uint8);op=s.mix(talk)
        yy,xx=np.mgrid[0:base.shape[0],0:base.shape[1]].astype(np.float32);yc=c[1];g=np.exp(-((xx-c[0])/(ro*1.6))**2);dy=yy-yc;k=1+.9*np.exp(-(dy/ro)**2)*g;hf=s.mix(cv2.remap(talk,xx,yc+dy*k,cv2.INTER_LINEAR));s.v=dict(shut=base,half=hf,open=op)
