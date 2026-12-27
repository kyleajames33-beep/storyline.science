"""small changes of expression, made by bending the drawn face. every bend fades out at its edge."""
import cv2,numpy as np
def bend(im,F):
    """F: (kind,cx,cy,rx,ry,amt). kinds: up (whole patch, + is up), ends (the two ends of a mouth, + is down), tilt (+ lifts the right side), open (eye opens, + is wider), narrow"""
    h,w=im.shape[:2];yy,xx=np.mgrid[0:h,0:w].astype(np.float32);dx=np.zeros((h,w),np.float32);dy=dx.copy()
    for k,cx,cy,rx,ry,a in F:
        u=(xx-cx)/rx;v=(yy-cy)/ry;f=np.clip(1-(u*u+v*v),0,1)**.8;f=f*f*(3-2*f)
        if k=='up':dy+=a*f
        elif k=='ends':g=np.clip(1-np.maximum(np.abs(u)**6,v*v),0,1);g=g*g*(3-2*g);dy-=a*(np.clip(np.abs(u)*1.35,0,1.2)**2-.35)*g
        elif k=='tilt':dy+=a*u*1.8*f
        elif k=='open':dy-=(yy-cy)*(1-1/(1+a))*f
    return cv2.remap(im,xx+dx,yy+dy,cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
def slide(im,P,dx,dy):
    """move the drawn pupils inside the drawn eyes. P: (cx,cy,rx,ry) of each pupil; dx,dy one number or one per eye"""
    o=im.copy()
    for i,(x,y,rx,ry) in enumerate(P):
        a=dx[i] if isinstance(dx,(tuple,list)) else dx;b=dy[i] if isinstance(dy,(tuple,list)) else dy
        x0,y0,n=int(x-46),int(y-46),92;c=im[y0:y0+n,x0:x0+n,:3];k=6;C=cv2.resize(c,None,fx=k,fy=k,interpolation=cv2.INTER_CUBIC);m=np.zeros(C.shape[:2],np.uint8);ct=(int((x-x0)*k),int((y-y0)*k));cv2.ellipse(m,ct,(int((rx+.9)*k),int((ry+.9)*k)),0,0,360,255,-1)
        w=(C.min(2)>170).astype(np.uint8)*255;w=cv2.bitwise_or(w,m);_,l=cv2.connectedComponents(w);w=(l==l[ct[1],ct[0]]).astype(np.uint8)*255;w=cv2.morphologyEx(w,cv2.MORPH_CLOSE,np.ones((9,9),np.uint8))
        e=C.copy();e[m>0]=(250,251,252);p=np.zeros_like(m);cv2.ellipse(p,ct,(int(rx*k),int(ry*k)),0,0,360,255,-1);A=np.float32([[1,0,a*k],[0,1,b*k]]);q=cv2.warpAffine(C,A,(n*k,n*k));pm=cv2.bitwise_and(cv2.warpAffine(p,A,(n*k,n*k)),w);f=cv2.GaussianBlur(pm,(0,0),2)[...,None]/255.;f=f*(w[...,None]>0);e=(e*(1-f)+q*f).astype(np.uint8)
        o[y0:y0+n,x0:x0+n,:3]=cv2.resize(e,(n,n),interpolation=cv2.INTER_AREA)
    return o
def wide(im,LIDS,h):
    """lift the upper lids. LIDS: ((x0,y0),(x1,y1)) ends of each drawn lid line. h: how far, in drawing pixels. do this before moving the pupils"""
    o=im.copy();k=6
    for (a,b) in LIDS:
        a=np.array(a,float);b=np.array(b,float);x0,y0=int(a[0]-12),int(min(a[1],b[1])-h-14);n,m=int(b[0]-a[0]+24),int(abs(b[1]-a[1])+h+34);c=o[y0:y0+m,x0:x0+n,:3];C=cv2.resize(c,None,fx=k,fy=k,interpolation=cv2.INTER_CUBIC);u=np.linspace(0,1,40)[:,None];L=a+(b-a)*u
        T=L-np.c_[np.zeros(40),h*np.sin(np.pi*u[:,0])**.62];q=lambda P:np.round((P-np.array([x0,y0]))*k).astype(np.int32);lo=L+np.c_[np.zeros(40),3.2*np.sin(np.pi*u[:,0])**.5]
        cv2.fillPoly(C,[np.vstack([q(T),q(lo)[::-1]])],(250,251,252),cv2.LINE_AA);cv2.polylines(C,[q(T)],False,(16,10,20),int(3.6*k),cv2.LINE_AA)
        o[y0:y0+m,x0:x0+n,:3]=cv2.resize(C,(n,m),interpolation=cv2.INTER_AREA)
    return o
