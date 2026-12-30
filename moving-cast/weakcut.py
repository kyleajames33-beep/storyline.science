# finds cuts where the framing hardly changes (they read as a jump): compares camera scale+shift across each detected cut
import cv2,sys,numpy as np
for f in sys.argv[1:]:
    v=cv2.VideoCapture(f);fps=v.get(5);prev=None;i=0;out=[];orb=cv2.ORB_create(900);W=640
    while True:
        ok,a=v.read()
        if not ok:break
        g=cv2.cvtColor(cv2.resize(a,(W,360)),cv2.COLOR_BGR2GRAY)
        if prev is not None:
            d=np.abs(g.astype(int)-prev).mean()
            if d>9:
                k1,d1=orb.detectAndCompute(prev.astype(np.uint8),None);k2,d2=orb.detectAndCompute(g,None)
                if d1 is not None and d2 is not None and len(k1)>20 and len(k2)>20:
                    m=cv2.BFMatcher(cv2.NORM_HAMMING,crossCheck=True).match(d1,d2);m=[x for x in m if x.distance<44]
                    if len(m)>14:
                        A,inl=cv2.estimateAffinePartial2D(np.float32([k1[x.queryIdx].pt for x in m]),np.float32([k2[x.trainIdx].pt for x in m]),ransacReprojThreshold=4)
                        if A is not None and inl.sum()>14:
                            s=float(np.hypot(A[0,0],A[1,0]));c=A@np.array([W/2,180,1]);sh=np.hypot(c[0]-W/2,c[1]-180)/W
                            out.append((i/fps,round(s,2),round(sh,2),int(inl.sum()),round(d,1)))
        prev=g.astype(int);i+=1
    print(f);[print('   %.2f size x%.2f shift %.2f of frame  (%d pts, diff %.1f)%s'%(*o,'   <-- WEAK' if .84<o[1]<1.19 and o[2]<.22 else '')) for o in out]
