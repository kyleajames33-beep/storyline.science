# camhop.py FILE: finds the whole picture hopping sideways, or growing, in one frame inside a shot (a cut that nobody meant). compares each frame with the next; a real cut doesn't line up, a hop does
import cv2,sys,numpy as np
f=sys.argv[1];v=cv2.VideoCapture(f);W,H=480,270;orb=cv2.ORB_create(900,fastThreshold=8);P=None;R=[];i=0
while True:
    ok,g=v.read()
    if not ok:break
    g=cv2.cvtColor(cv2.resize(g,(W,H),interpolation=cv2.INTER_AREA),cv2.COLOR_BGR2GRAY);r=(0,0,1,1,0)
    if P is not None:
        d=float(np.mean(cv2.absdiff(g,P[0])))
        if d<2.2:r=(0,0,1,1,d)
        else:
            k,q=orb.detectAndCompute(g,None);k0,q0=orb.detectAndCompute(P[0],None);r=(0,0,1,0,d)
            if q is not None and q0 is not None and len(k)>30 and len(k0)>30:
                m=cv2.BFMatcher(cv2.NORM_HAMMING,crossCheck=True).match(q0,q);a=np.float32([k0[x.queryIdx].pt for x in m]);b=np.float32([k[x.trainIdx].pt for x in m])
                if len(m)>25:
                    M,inl=cv2.estimateAffinePartial2D(a,b,ransacReprojThreshold=1.2)
                    if M is not None:
                        s=float(np.hypot(M[0,0],M[1,0]));c=M@np.array([W/2,H/2,1]);r=(float(c[0]-W/2),float(c[1]-H/2),s,float(inl.mean()),d)
    R.append(r);P=(g,);i+=1
R=np.array(R);n=0
for i in range(3,len(R)-3):
    dx,dy,s,q,d=R[i]
    if q<.45 or d<2.2:continue
    nb=np.median(R[[i-3,i-2,i-1,i+1,i+2,i+3]],0);j=np.hypot(dx-nb[0],dy-nb[1])*4
    if j>14 or abs(s-nb[2])>.02:print(f'{i/24:8.2f}  hop {dx*4:+.0f},{dy*4:+.0f} px  size x{s:.3f}  sure {q:.2f}');n+=1
print(f,n,'hops in',len(R),'frames')
