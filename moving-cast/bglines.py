"""for painted places with drawn ink lines: colours from the picture with its lines closed up, then the lines on top as their own shapes"""
from bg import *
def gpoly(f,thr,U=3,eps=.45,mn=10):
    a=cv2.resize(cv2.copyMakeBorder(f.astype(np.float32),2,2,2,2,cv2.BORDER_REPLICATE),None,fx=U,fy=U,interpolation=cv2.INTER_CUBIC);a=(cv2.GaussianBlur(a,(0,0),1.3)>thr).astype(np.uint8);c,_=cv2.findContours(a,cv2.RETR_CCOMP,cv2.CHAIN_APPROX_NONE);o=[]
    for k in c:
        if cv2.contourArea(k)<mn*U*U:continue
        q=cv2.approxPolyDP(k,eps*U,True)[:,0].astype(float);q=((q+.5)/U-2.5).round(1).tolist()
        if len(q)>2:o.append(q)
    return o
def lined(g,mask,k=14,mn=40,w=11,lo=17,hi=37,ink='#221b18',soft=None,eps=.55):
    K=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(w,w));base=cv2.morphologyEx(g,cv2.MORPH_CLOSE,K);o=shapes(base,mask,k,mn,eps,2);Y=cv2.cvtColor(g,cv2.COLOR_BGR2GRAY).astype(np.float32);bY=cv2.cvtColor(base,cv2.COLOR_BGR2GRAY).astype(np.float32);bh=(bY-Y)/np.maximum(bY,24)*100;bh[~mask]=0
    m=mask.astype(np.float32);
    if soft:o.append([soft,gpoly(bh,lo)])
    o.append([ink,gpoly(bh,hi)]);return o
