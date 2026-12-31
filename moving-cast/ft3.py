"""More for ft.py (31 Dec, Episode 3: Des, Mate, Bev, Kevin). Twin drawings: A3('des-tub',(34,20)) = the aligned drawing moved so that its shoulders lie on the base's.
keep(a,seeds): only the closed shapes at these points stay, the rest of the drawing turns into paper (the lines of the kept shapes stay): no fringe of a neighbour's colour any more. gone(a,seeds,clip): the other way round, these shapes turn into paper."""
from ft import *
AL_='/home/claude/w/masters/ep3/people/al/';PE_='/home/claude/w/masters/ep3/people/'
def A3(n,mv=None,al=True,**k):
    if mv:k['warp']=[[1,0,mv[0]],[0,1,mv[1]]]
    return Art((AL_ if al else PE_)+n+'.png',**k)
def stroke(a,P,c,w=16):
    P=[np.array(p,float) for p in P];L=[];R=[]
    for i,p in enumerate(P):
        d=P[min(i+1,len(P)-1)]-P[max(i-1,0)];n=np.array([-d[1],d[0]])/(np.hypot(*d) or 1)*w/2;L.append(tuple(p+n));R.append(tuple(p-n))
    return a.paint(L+R[::-1],c)
def shapes(a,th=56,ridge=26,rv=150):
    v=a.g.max(2).astype(np.float32);bv=cv2.GaussianBlur(v,(0,0),.7);bh=cv2.morphologyEx(bv,cv2.MORPH_BLACKHAT,el(5));ink=((bv<th)|((bh>ridge)&(bv<rv)))&~a.ext;non=(~ink&~a.ext).astype(np.uint8);non=cv2.morphologyEx(non,cv2.MORPH_OPEN,np.ones((3,3),np.uint8));n,l,st,_=cv2.connectedComponentsWithStats(non,connectivity=4);return n,l,st,ink
def at(l,pts):
    o=set()
    for x,y in pts:
        q=l[int(y)-2:int(y)+3,int(x)-2:int(x)+3].ravel();q=q[q>0]
        if len(q):o.add(int(np.bincount(q).argmax()))
        else:print('  no shape at',x,y)
    return o
def _wipe(a,m):
    m=m&(cv2.dilate(a.ext.astype(np.uint8),el(3))==0)      # the soft outer half of a line next to paper is left alone
    m=cv2.dilate(m.astype(np.uint8),el(1))>0;a.g[m]=255;a.ext|=m;a.pad&=~m;a.X&=~m;return a
def keep(a,seeds,like=(),small=500,tol=34,box=None,th=56):
    n,l,st,ink=shapes(a,th);k=at(l,seeds);H,W=l.shape;Q=[np.array(hx(c),float) for c in like]
    if Q:
        for i in range(1,n):
            if i in k or st[i,4]>small or st[i,4]<8:continue
            x,y,w,h=st[i,:4];m=l[y:y+h,x:x+w]==i;c=np.median(a.g[y:y+h,x:x+w][m],0)
            if min(np.abs(c-q).max() for q in Q)<tol:k.add(i)
    m=(l>0)&~np.isin(l,list(k))
    return _wipe(a,m)
def gone(a,seeds,clip=None,th=56):
    n,l,st,ink=shapes(a,th);m=np.isin(l,list(at(l,seeds)))
    if clip is not None:m&=pm(l.shape,clip)
    return _wipe(a,m)
