"""Klein's office, the room in Pest and the Paris lecture hall as flat shapes, with the window glass kept apart so weather can move behind it"""
from bg import *
R=lambda n:cv2.imread('/home/claude/w/masters/ep1/depth/'+n+'.png')[:,:,:3]
H,W=1080,1920;ALL=np.ones((H,W),bool)
def glass(g,P,f):
    m=(pm((H,W),P)&f(g.astype(int))).astype(np.uint8);m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((7,7),np.uint8));m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((5,5),np.uint8));n,l,s,_=cv2.connectedComponentsWithStats(m);m=(s[:,4]>250)[l]&(m>0);return [['#8fa6b8',bpoly(m.astype(np.uint8),2,.8)]]
def room(g,k=22,mn=90,ink='#1f1613',bh=9,th=26):
    """flat colour with the drawn lines lifted off, then the lines on top as their own unbroken shapes"""
    gr=g.max(2);up=cv2.resize(gr,None,fx=3,fy=3,interpolation=cv2.INTER_CUBIC);kr=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(bh*3+1,)*2);cl=cv2.morphologyEx(up,cv2.MORPH_CLOSE,kr);bl=cv2.GaussianBlur(cl.astype(np.int16)-up.astype(np.int16)+0.,(0,0),1.6);need=np.clip(cl*.26,th*.55,60)
    m=(bl>need).astype(np.uint8);m|=(cv2.GaussianBlur(up,(0,0),1.6)<44).astype(np.uint8)
    n,l,s,_=cv2.connectedComponentsWithStats(m);m=(s[:,4]>110)[l]&(m>0);P=[]
    cs,_=cv2.findContours(m.astype(np.uint8),cv2.RETR_CCOMP,cv2.CHAIN_APPROX_NONE)
    for c in cs:
        if cv2.contourArea(c)<40:continue
        q=c[:,0].astype(np.float32);w=7
        if len(q)>30:kx=np.hanning(w+2)[1:-1];kx/=kx.sum();pd=np.vstack([q[-w:],q,q[:w]]);q=np.stack([np.convolve(pd[:,j],kx,'same')[w:-w] for j in(0,1)],1)
        q=cv2.approxPolyDP(q.reshape(-1,1,2).astype(np.float32),.8,True)[:,0];q=((q+.5)/3-.5).round(2).tolist()
        if len(q)>2:P.append(q)
    kk=np.ones((7,7),np.uint8);b=np.dstack([cv2.morphologyEx(g[...,i],cv2.MORPH_CLOSE,kk) for i in range(3)]);small=cv2.resize(m.astype(np.uint8)*255,(g.shape[1],g.shape[0]),interpolation=cv2.INTER_AREA)>60;f=g.copy();sm=cv2.dilate(small.astype(np.uint8),np.ones((3,3),np.uint8))>0;f[sm]=b[sm];f=cv2.medianBlur(f,9)
    C=shapes(f,ALL,k,mn,.6,3);C.append([ink,P]);return C
g=R('kleinroom');bgsave('kleinroom',dict(room=room(g,26,60),glass=glass(g,[(128,120),(200,108),(262,150),(292,215),(292,655),(128,672)],lambda a:(a.min(2)>150)&(a[...,0]>=a[...,2]-4))))
g=R('pestroom');bgsave('pestroom',dict(room=room(g,22,90),glass=glass(g,[(780,318),(1108,318),(1108,680),(780,680)],lambda a:(a[...,0]>a[...,2]+10)&(a.max(2)<135))))
g=R('parishall');bgsave('parishall',dict(room=room(g,22,160),glass=glass(g,[(126,240),(150,190),(190,172),(226,196),(240,260),(238,725),(126,740)],lambda a:a.min(2)>150)))
