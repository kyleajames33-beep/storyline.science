# twins onto one page: python3 alignset.py BASE y0 VAR VAR ...   -> masters/ep3/people/al/VAR.png in BASE's coordinates. only what lies below y0 in BASE (skirt, legs, feet) decides
import cv2,numpy as np,sys
D=(__import__('os').environ.get('MD') or '/home/claude/w/masters/ep3/people/');b,y0,V=sys.argv[1],int(sys.argv[2]),sys.argv[3:];a=cv2.imread(D+b+'.png');H,W=a.shape[:2];s=cv2.SIFT_create(6000);ka,da=s.detectAndCompute(cv2.cvtColor(a,6),None)
for v in V:
    g=cv2.imread(D+v+'.png');kb,db=s.detectAndCompute(cv2.cvtColor(g,6),None);m=[p for p,q in cv2.BFMatcher().knnMatch(db,da,k=2) if p.distance<.75*q.distance and ka[p.trainIdx].pt[1]>y0]
    if len(m)<8:print(v,'too few matches',len(m));continue
    P=np.float32([kb[p.queryIdx].pt for p in m]);Q=np.float32([ka[p.trainIdx].pt for p in m]);A,i=cv2.estimateAffinePartial2D(P,Q,ransacReprojThreshold=5);z=np.hypot(A[0,0],A[1,0]);r=np.degrees(np.arctan2(A[1,0],A[0,0]))
    if abs(r)<1.2 and abs(z-1)<.012:t=np.median(Q[i.ravel()>0]-P[i.ravel()>0],0);A=np.float32([[1,0,t[0]],[0,1,t[1]]]);k='moved only'
    else:k='turned/scaled'
    ex=300;A2=np.float32(A).copy();out=cv2.warpAffine(g,A2,(W+ex,H),flags=cv2.INTER_CUBIC,borderValue=(255,255,255));cv2.imwrite(D+'al/'+v+'.png',out);print(v,len(m),int(i.sum()),'scale %.3f turn %.2f'%(z,r),A[:,2].round(1),k)
