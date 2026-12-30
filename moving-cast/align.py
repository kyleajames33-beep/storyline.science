"""Lay a new drawing exactly over the drawing a person was traced from, so its pieces come out in that person's own coordinates.
align(new, base, box=None(x0,y0,x1,y1 in the BASE: only match there), flip=False) -> warped picture, 2x3 matrix. python3 align.py runs the list and writes masters/al/<name>.png + an overlay"""
import cv2,numpy as np,sys
M='/home/claude/w/masters/'
def rd(p):
    g=cv2.imread(p if p.startswith('/') else M+p,cv2.IMREAD_UNCHANGED)
    if g.ndim==3 and g.shape[2]==4:a=g[...,3:]/255.;g=(g[...,:3]*a+255*(1-a)).astype(np.uint8)
    return g
def align(new,base,box=None,nbox=None,flip=False,size=None):
    a=rd(new);b=rd(base)
    if flip:a=a[:,::-1].copy()
    S=cv2.SIFT_create(9000);ma=np.full(a.shape[:2],255,np.uint8);mb=ma*0 if box else np.full(b.shape[:2],255,np.uint8)
    if box:mb=np.zeros(b.shape[:2],np.uint8);mb[box[1]:box[3],box[0]:box[2]]=255
    if nbox:ma[:]=0;ma[nbox[1]:nbox[3],nbox[0]:nbox[2]]=255
    ka,da=S.detectAndCompute(cv2.cvtColor(a,cv2.COLOR_BGR2GRAY),ma);kb,db=S.detectAndCompute(cv2.cvtColor(b,cv2.COLOR_BGR2GRAY),mb)
    back={x.queryIdx:x.trainIdx for x in cv2.BFMatcher().match(db,da)};m=[x for x,y in cv2.BFMatcher().knnMatch(da,db,k=2) if x.distance<.85*y.distance and back.get(x.trainIdx)==x.queryIdx]
    P=np.float32([ka[x.queryIdx].pt for x in m]);Q=np.float32([kb[x.trainIdx].pt for x in m]);T=None;inl=None;best=0;rg=np.random.default_rng(1);n=len(P)      # own RANSAC: a sensible size (.4 to 3) only
    if n<4:return None,None,0,0
    z=P[:,0]+1j*P[:,1];w=Q[:,0]+1j*Q[:,1]
    for _ in range(20000):
        i,j=rg.integers(0,n,2)
        if i==j or abs(z[i]-z[j])<25:continue
        k=(w[i]-w[j])/(z[i]-z[j]);
        if not .4<abs(k)<3 or abs(np.angle(k))>.7:continue
        t=w[i]-k*z[i];e=np.abs(k*z+t-w)<7;c=e.sum()
        if c>best:best=c;inl=e;bk=k
    if best<5:return None,None,int(best),0
    for _ in range(4):A=np.stack([z[inl],np.ones(inl.sum())],1);k,t=np.linalg.lstsq(A,w[inl],rcond=None)[0];inl=np.abs(k*z+t-w)<7
    T=np.array([[k.real,-k.imag,t.real],[k.imag,k.real,t.imag]])
    if T is None:return None,None,0,0
    W=cv2.warpAffine(a,T,size or (max(b.shape[1],1560 if b.shape[0]<1900 else 0),b.shape[0]),flags=cv2.INTER_CUBIC if abs(T[0,0])>.8 else cv2.INTER_AREA,borderValue=(255,255,255))
    r=np.hypot(*((np.c_[P,np.ones(len(P))]@T.T-Q)[inl].T));return W,T,int(inl.sum()),float(np.median(r))
if __name__=='__main__':
    J=[('des-stand','ep1/crew/des-stand.png','ep1/crew/des-day.png',{}),('des-thumb','ep1/crew/des-thumb.png','ep1/crew/des-day.png',{}),('des-hatoff','ep1/crew/des-hatoff.png','ep1/crew/des-day.png',{}),('des-pour','ep2/people/des-pour.png','ep1/crew/des-day.png',{}),('des-sit','ep1/crew/des-sit.png','ep1/crew/des-day.png',{}),
     ('jay-scope','ep1/crew/jayden-scope.png','ep1/crew/jayden.png',{}),('jay-pinch','ep1/crew/jayden-pinch.png','ep1/crew/jayden.png',{}),('jay-sit','ep1/crew/jayden-sit.png','ep1/crew/jayden.png',{}),
     ('mate-stand','ep1/crew/mate-stand.png','ep1/crew/mate.png',{}),('mate-sit','ep1/crew/mate-sit.png','ep1/crew/mate.png',{}),
     ('snow-map','ep2/people/snow-map.png','ep2/people/snow.png',{}),('snow-lower','ep2/people/snow-lower.png','ep2/people/snow.png',{}),('white-count','ep2/people/white-count.png','ep2/people/white.png',{}),('white-lower','ep2/people/white-lower.png','ep2/people/white.png',{}),('white-portrait','ep2/people/white-portrait.png','ep2/people/white.png',{}),
     ('cop-crowd','ep2/people/cop-crowd.png','ep2/people/cop.png',{}),('cop-lean','ep2/people/cop-lean.png','ep2/people/cop.png',{}),('sniff','ep1/vienna/student1-sniff.png','ep1/vienna/student1.png',{}),('sniff2','ep1/vienna/student1-sniff2.png','ep1/vienna/student1.png',{}),('nurse-folded','ep1/vienna/nurse-folded.png','ep1/vienna/nurse.png',{})]
    o=[]
    for n,a,b,k in J:
        W,T,c,r=align(a,b,**k)
        if W is None:print(n,'NO MATCH');continue
        cv2.imwrite(M+f'al/{n}.png',W);B=rd(b);W=W[:,:B.shape[1]];ov=B.copy();ov[...,2]=W[...,1];ov[...,1]=B[...,1];ov[...,0]=B[...,1];h=700;ov=cv2.resize(ov,(int(ov.shape[1]*h/ov.shape[0]),h),interpolation=cv2.INTER_AREA);cv2.putText(ov,n,(8,24),0,.7,(0,0,200),2);o.append(ov);print(n,'scale %.4f rot %.2f'%(np.hypot(T[0,0],T[1,0]),np.degrees(np.arctan2(T[1,0],T[0,0]))),'matches',c,'err %.1f'%r)
    n=10;R=[np.hstack(o[i:i+n]) for i in range(0,len(o),n)];w=max(x.shape[1] for x in R);cv2.imwrite('/tmp/main/d30/al.jpg',np.vstack([cv2.copyMakeBorder(x,0,0,0,w-x.shape[1],cv2.BORDER_CONSTANT,value=(255,255,255)) for x in R]))
