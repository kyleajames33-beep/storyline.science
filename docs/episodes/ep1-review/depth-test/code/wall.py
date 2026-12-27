"""look along a painted wall at an angle. far and near parts of it go soft."""
import cv2,numpy as np,math
CUT='/home/claude/w/ep1d/cut/';BX,BY=759,335
from board import PX,PY,BW,BH,FR,CW
W0=cv2.imread(CUT+'wallboard.png');SH=cv2.imread(CUT+'sheet.png',-1);F=1500.
def comp(lift=0.):
    """the wall with the sheet down (0), its bottom edge being folded up over itself (0..1), or gone (2)"""
    o=W0.copy();h,w=SH.shape[:2];x0,y0=BX+PX,BY+PY
    if lift>=1.5:return o
    def lay(p,x,y):
        a,b=max(0,y),min(o.shape[0],y+p.shape[0])
        if b<=a:return
        p=p[a-y:b-y];r=o[a:b,x:x+p.shape[1]];al=p[...,3:]/255.;r[:]=(r*(1-al)+p[...,:3]*al).astype(np.uint8)
    f=int(round(h*(1-lift)))      # the fold, down from the top of the sheet
    lay(SH[:f],x0,y0)
    if lift>0:
        b=SH[f:][::-1].copy();b[...,:3]=(b[...,:3]*.84).astype(np.uint8);t=y0+f-b.shape[0];q=np.zeros((b.shape[0]+26,w+26),np.uint8);q[26:,26:]=b[...,3];a0=max(0,t);r=o[a0:t+q.shape[0],x0:x0+q.shape[1]];r[:]=(r*(1-.30*(q[a0-t:]/255.)[...,None])).astype(np.uint8);lay(b,x0,t);cv2.line(o,(x0+14,y0+f),(x0+w-14,y0+f),(24,30,42),8,cv2.LINE_AA)
    return o
_c={}
def plane(l):
    l=round(l*400)/400
    if l not in _c:
        if len(_c)>3:_c.pop(next(iter(_c)))
        w=comp(l);_c[l]=(w,cv2.resize(w,None,fx=.5,fy=.5,interpolation=cv2.INTER_AREA))
    return _c[l]
def H(cam):
    """cam: x,y on the wall we stand in front of, distance, yaw degrees (+ looks right), screen y of the horizon"""
    x,y,d,a,sy=cam;a=math.radians(a);c,s=math.cos(a),math.sin(a);K=np.array([[F,0,960],[0,F,sy],[0,0,1]]);R=np.array([[c,0,-s*d-x*c],[0,1,-y],[s,0,c*d-x*s]]);return K@R
def view(cam,focus,dof=1.,lift=0.,dark=.86):
    """focus: x on the wall that is sharp"""
    big,half=plane(lift);h=H(cam);p=cv2.perspectiveTransform(np.float32([[[focus,1200.]]]),h)[0,0];z=h[2]@np.array([focus,1200.,1]);use=(big,h) if F/z>.42 else (half,h@np.diag([2.,2.,1.]))
    d=cv2.warpPerspective(use[0],use[1],(1920,1080),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_REFLECT)
    if dof:
        a=math.radians(cam[3]);xs=(np.arange(1920)-960)/F;zz=cam[2]/np.maximum(.05,math.cos(a)-xs*math.sin(a)*1.) if False else cam[2]/np.maximum(.08,(math.cos(a)-math.sin(a)*xs));r=np.abs(1/zz-1/z)*z*dof
        q=cv2.resize(d,(960,540),interpolation=cv2.INTER_AREA);b1=cv2.resize(cv2.GaussianBlur(q,(0,0),2.2),(1920,1080));b2=cv2.resize(cv2.GaussianBlur(q,(0,0),6),(1920,1080));w1=np.clip(r*5-.5,0,1);w2=np.clip(r*4-1.2,0,1)
        W=lambda w:cv2.merge([np.tile(np.uint8(w*255)[None],(1080,1))]*3)
        for b,w in((b1,w1),(b2,w2)):m=W(w);d=cv2.add(cv2.multiply(d,255-m,scale=1/255.),cv2.multiply(b,m,scale=1/255.))
    return cv2.convertScaleAbs(d,alpha=dark)
if __name__=='__main__':
    T=[((1500,1250,2300,0,540),1500,0,0),((900,1100,1500,38,520),1500,1,0),((2300,1100,1700,-34,520),1700,1,0),((2900,900,1500,22,480),3400,1,0),((3000,1150,1700,18,540),3420,1,.35),((3000,1150,1700,18,540),3420,1,.75),((3000,1150,1700,18,540),3420,1,1.),((3420,1250,2100,0,540),3420,0,1.)]
    I=[cv2.resize(view(c,f,g,l),(960,540)) for c,f,g,l in T];cv2.imwrite('/tmp/v.jpg',np.vstack([np.hstack(I[i:i+2]) for i in range(0,8,2)]))
