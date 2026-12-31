"""More for ft.py (31 Dec, Episode 3: Des, Mate, Bev, Kevin). Twin drawings: A3('des-tub',(34,20)) = the aligned drawing moved so that its shoulders lie on the base's.
keep(a,seeds,like=[colours],small=1e6): only the closed shapes at these points / of these colours stay, the rest of the drawing turns into paper (the lines of the kept shapes stay, no thicker than lw): no fringe of a neighbour's colour, no stubs of its lines. gone(a,seeds,clip): the other way round, these shapes turn into paper."""
from ft import *
AL_='/home/claude/w/masters/ep3/people/al/';PE_='/home/claude/w/masters/ep3/people/'
class Art_(Art):
    sh=None      # (near, far): how far the shoulders of this drawing are moved down to meet the base's; fades out towards the hands. every point given later is moved the same way
    def m(s,P):
        if s.sh is None or P is None:return P
        return [(x,y+s._d(x,y)) for x,y in P]
    def _d(s,x,y):
        f=lambda v,a,b:(lambda t:t*t*(3-2*t))(np.clip((v-a)/(b-a),0,1));k=f(x,390,500);return (s.sh[0]*(1-k)+s.sh[1]*k)*(1-f(y,560,720))
    def shift(s,sh):
        if not sh:return s
        h,w=s.g.shape[:2];s.sh=sh;X,Y=np.meshgrid(np.arange(w,dtype=np.float32),np.arange(h,dtype=np.float32));Z=Y.copy()
        for _ in range(4):Z=Y-s._d(X,Z).astype(np.float32)
        q=lambda i:cv2.remap(i,X,Z,cv2.INTER_CUBIC,borderValue=(255,255,255));s.g=q(s.g);s.raw=q(s.raw);s.ext=cv2.remap(s.ext.astype(np.uint8),X,Z,cv2.INTER_NEAREST,borderValue=1)>0;return s
    def paint(s,P,c,curve=False):return Art.paint(s,s.m(P),c,curve)
    def wipe(s,P):return Art.wipe(s,s.m(P))
    def part(s,P,pal,**k):
        for q in('seeds','noink'):
            if k.get(q):k[q]=s.m(k[q])
        if k.get('drop'):k['drop']=[s.m(q) for q in k['drop']]
        return Art.part(s,s.m(P),pal,**k)
    # a drawn line's soft edge is neither line nor paint: its colour is never asked (it made a dark fringe)
    def ink(s,P,w=8,curve=True):
        P=s.m(P);Art.ink(s,P,w,curve);q=np.round(np.array(spline(P) if curve else P,float)*16).astype(np.int32);k=np.zeros(s.g.shape[:2],np.uint8);cv2.polylines(k,[q],False,1,int(w)+4,cv2.LINE_8,4);k=k>0
        s.pad[k&~s.X]=False;return s
def A3(n,mv=None,al=True,sh=None,**k):
    if mv:k['warp']=[[1,0,mv[0]],[0,1,mv[1]]]
    return Art_((AL_ if al else PE_)+n+'.png',**k).shift(sh)
blank=lambda h=1672,w=1241:Art_(np.full((h,w,3),255,np.uint8))
def stroke(a,P,c,w=16):
    P=[np.array(p,float) for p in P];L=[];R=[]
    for i,p in enumerate(P):
        d=P[min(i+1,len(P)-1)]-P[max(i-1,0)];n=np.array([-d[1],d[0]])/(np.hypot(*d) or 1)*w/2;L.append(tuple(p+n));R.append(tuple(p-n))
    return a.paint(L+R[::-1],c)
ell=lambda x,y,rx,ry,n=64,a0=0,a1=360,rot=0:[(x+rx*np.cos(t)*np.cos(np.radians(rot))-ry*np.sin(t)*np.sin(np.radians(rot)),y+rx*np.cos(t)*np.sin(np.radians(rot))+ry*np.sin(t)*np.cos(np.radians(rot))) for t in np.linspace(np.radians(a0),np.radians(a1),n)]
def shapes(a,th=56,ridge=26,rv=150):
    v=a.g.max(2).astype(np.float32);bv=cv2.GaussianBlur(v,(0,0),.7);bh=cv2.morphologyEx(bv,cv2.MORPH_BLACKHAT,el(5));ink=((bv<th)|((bh>ridge)&(bv<rv)))&~a.ext;non=(~ink&~a.ext).astype(np.uint8);non=cv2.morphologyEx(non,cv2.MORPH_OPEN,np.ones((3,3),np.uint8));n,l,st,_=cv2.connectedComponentsWithStats(non,connectivity=4);return n,l,st,ink
def at(l,pts):
    o=set()
    for x,y in pts:
        q=l[int(y)-2:int(y)+3,int(x)-2:int(x)+3].ravel();q=q[q>0]
        if len(q):o.add(int(np.bincount(q).argmax()))
        else:print('  no shape at',x,y)
    return o
def _wipe(a,m,kept,lw):
    rim=cv2.dilate(a.ext.astype(np.uint8),el(3))>0;m=m&~rim;W=cv2.dilate(m.astype(np.uint8),el(1))>0
    a.g[W]=255;a.ext|=W;a.pad&=~W;a.X&=~W
    d=cv2.distanceTransform((~kept).astype(np.uint8),cv2.DIST_L2,5);R=(cv2.dilate(W.astype(np.uint8),el(13))>0)&(d>1.5);k=R&(d>lw)&~a.ext;n_,l_,s_,_=cv2.connectedComponentsWithStats(k.astype(np.uint8));k&=~np.isin(l_,[i for i in range(1,n_) if s_[i,4]<60])
    a.g[k]=255;a.pad[k]=False;a.X[k]=False
    # the edge that is left is made smooth
    z=(cv2.GaussianBlur(a.g.astype(np.float32),(0,0),1.5)-88)*255/80;Z=R&(d>3.2)&(cv2.dilate((W|k).astype(np.uint8),el(5))>0);a.g[Z]=np.clip(z,0,255).astype(np.uint8)[Z];e=Z&(a.g.min(2)>=244);a.ext|=e|k;a.pad[e]=False;return a
def keep(a,seeds=(),like=(),small=1e6,tol=34,th=56,lw=9):
    n,l,st,ink=shapes(a,th);k=at(l,a.m(seeds));Q=[np.array(hx(c),float) for c in like]
    if Q:
        for i in range(1,n):
            if i in k or st[i,4]>small or st[i,4]<14:continue
            x,y,w,h=st[i,:4];m=l[y:y+h,x:x+w]==i;c=np.median(a.g[y:y+h,x:x+w][m],0)
            if min(np.abs(c-q).max() for q in Q)<tol:k.add(i)
    K=np.isin(l,list(k));return _wipe(a,(l>0)&~K,K,lw)
def gone(a,seeds,clip=None,th=56,lw=9):
    n,l,st,ink=shapes(a,th);m=np.isin(l,list(at(l,a.m(seeds))));K=(l>0)&~m
    if clip is not None:c=pm(l.shape,a.m(clip));K|=m&~c;m&=c
    return _wipe(a,m,K,lw)
def tint(a,seeds,c):      # the shapes at these points get this colour
    n,l,st,ink=shapes(a);m=np.isin(l,list(at(l,a.m(seeds))));a.g[m]=a.L(c);return a
