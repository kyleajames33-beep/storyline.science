# one face of a faces sheet put on the page of the person's drawing: python3 alignface.py PERSON y1   (only the head, above y1, decides) -> masters/ep3/people/al/PERSON-face1.png ..2 ..3
import cv2,numpy as np,sys
D='/home/claude/w/masters/ep3/people/';n,y1=sys.argv[1],int(sys.argv[2]);a=cv2.imread(D+n+'.png');f=cv2.imread(D+n+'-faces.png');H,W=a.shape[:2];s=cv2.SIFT_create(8000);ka,da=s.detectAndCompute(cv2.cvtColor(a,6),None);w=f.shape[1]//3
for i in range(3):
    g=np.full((f.shape[0],w,3),255,np.uint8);g[:]=f[:,i*w:(i+1)*w];kb,db=s.detectAndCompute(cv2.cvtColor(g,6),None);m=[p for p,q in cv2.BFMatcher().knnMatch(db,da,k=2) if p.distance<.8*q.distance and ka[p.trainIdx].pt[1]<y1]
    P=np.float32([kb[p.queryIdx].pt for p in m]);Q=np.float32([ka[p.trainIdx].pt for p in m]);A,k=cv2.estimateAffinePartial2D(P,Q,ransacReprojThreshold=4);z=np.hypot(A[0,0],A[1,0]);print(n,i+1,len(m),int(k.sum()),'scale %.3f turn %.2f'%(z,np.degrees(np.arctan2(A[1,0],A[0,0]))))
    cv2.imwrite(D+'al/%s-face%d.png'%(n,i+1),cv2.warpAffine(g,A,(W,H),flags=cv2.INTER_AREA if z<1 else cv2.INTER_CUBIC,borderValue=(255,255,255)))
