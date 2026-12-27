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
