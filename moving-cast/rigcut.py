"""Lifts whole pieces of a person straight off an approved drawing: every line as drawn, no line added where a sleeve joins the coat, no pale rim.
   p=Cut('cop');  p.take(poly): everything drawn inside this outline, lines and all;  p.hand(poly): only a hand and its own line, not the cloth behind it
   p.under(poly,colour): cloth that was hidden (goes behind);  p.line(pts,w);  p.out([colours]) -> part.   Rules: docs/rigging-rules.md"""
import lon;from lon import *
from trace import poly as _poly
class Cut:
    def __init__(s,f,up=True,th=None,mirror=False,g=None):
        s.raw=g if g is not None else cv2.imread(f if '/' in f else R2+f+'.png');s.raw=s.raw[:,::-1].copy() if mirror else s.raw;s.up=up;s.g=lift(s.raw,up);s.H,s.W=s.raw.shape[:2]
        hi,lo=s.raw.max(2).astype(int),s.raw.min(2).astype(int);w=((lo>=150)&(hi-lo<34)).astype(np.uint8);n,l,st,_=cv2.connectedComponentsWithStats(w,connectivity=4);big=(s.raw.min(2)>=246);cnt=np.bincount(l[big],minlength=n)
        # paper = pale, colourless areas that are really white inside. grown by one so the soft rim goes too
        pp=np.isin(l,[i for i in range(1,n) if st[i,4]>90 and cnt[i]>st[i,4]*.45]);s.paper=pp|((cv2.dilate(pp.astype(np.uint8),np.ones((3,3),np.uint8))>0)&(lo>95)&(hi-lo<60));s.M=np.zeros((s.H,s.W),bool);s.first=None
    def new(s):s.M[:]=False;s.g=lift(s.raw,s.up);return s
    def m(s,P,curve=False):return pm(s.M.shape,spline(P) if curve else P)
    def take(s,P):s.M|=s.m(P)&~s.paper;return s
    def trim(s,ink=40,big=700,r=5):      # cloth of the neighbour that came along outside the drawn line: off
        k=(s.M&(cv2.GaussianBlur(s.raw,(0,0),.7).max(2)>=ink)).astype(np.uint8);n,l,st,_=cv2.connectedComponentsWithStats(k,connectivity=4);e=(cv2.dilate((~s.M&~s.paper).astype(np.uint8),np.ones((3,3),np.uint8))>0);t=np.bincount(l[e],minlength=n)
        s.M&=~np.isin(l,[i for i in range(1,n) if t[i]>0 and st[i,4]<big]);o=cv2.morphologyEx(s.M.astype(np.uint8),cv2.MORPH_OPEN,cv2.getStructuringElement(2,(r,r)));s.M=o>0;return s
    def keepbig(s,mn=250):n,l,st,_=cv2.connectedComponentsWithStats(s.M.astype(np.uint8));s.M=np.isin(l,[i for i in range(1,n) if st[i,4]>mn]);return s
    def white(s,P):s.paper=s.paper&~s.m(P);return s      # white things that belong to the drawing (a shirt cuff, paper)
    def drop(s,P):s.M&=~s.m(P);return s
    def hand(s,P,lo=132,r=9,ink=46):      # skin inside P and the dark line right against it
        q=cv2.GaussianBlur(s.raw,(0,0),.8).astype(int);k=(q[...,2]>=lo)&(q[...,2]-q[...,0]>22)&(q[...,2]-q[...,1]>26)&(q[...,2]-q[...,1]<84)&(q[...,2]-q[...,0]<104)&s.m(P);k=cv2.morphologyEx(k.astype(np.uint8),cv2.MORPH_OPEN,np.ones((3,3),np.uint8));n,l,st,_=cv2.connectedComponentsWithStats(k);k=np.isin(l,[i for i in range(1,n) if st[i,4]>60]).astype(np.uint8)
        d=(cv2.dilate(k,cv2.getStructuringElement(2,(2*r+1,2*r+1)))>0)&(s.raw.max(2)<ink)&~s.paper;near=cv2.dilate(k,cv2.getStructuringElement(2,(5,5)))>0;m=(k>0)|d|(near&~s.paper);m=cv2.morphologyEx(m.astype(np.uint8),cv2.MORPH_CLOSE,np.ones((3,3),np.uint8));m=cv2.morphologyEx(m,cv2.MORPH_OPEN,cv2.getStructuringElement(2,(5,5)));s.M|=(m>0)&s.m(P);return s
    def wash(s,P,c,grow=0):      # something lay over it here (a plait, a jug): plain colour instead, nothing is added to the piece
        q=s.m(P);q=cv2.dilate(q.astype(np.uint8),cv2.getStructuringElement(2,(2*grow+1,2*grow+1)))>0 if grow else q;s.g[q]=hx(_l(c,s.up));s.raw=s.raw.copy();s.raw[q]=hx(c);s.paper=s.paper&~q;return s
    def only(s,P,keep,other=(),r=8,ink=72,mn=60,hole=0):      # only what has these colours, with the dark line right against it
        L=lambda a:cv2.cvtColor(np.array(a,np.uint8).reshape(1,-1,3),cv2.COLOR_BGR2LAB)[0].astype(np.float32);C=L([hx(INK)]+[hx(c) for c in list(keep)+list(other)]);I=cv2.cvtColor(cv2.bilateralFilter(s.raw,5,24,3),cv2.COLOR_BGR2LAB).astype(np.float32);R=s.m(P);ys,xs=np.where(R);S=(slice(ys.min(),ys.max()+1),slice(xs.min(),xs.max()+1))
        q=np.zeros(R.shape,np.uint8);q[S]=np.argmin(((I[S][:,:,None]-C[None,None])**2*np.array([.6,1.3,1.3],np.float32)).sum(3),2);k=((q>=1)&(q<=len(keep))&R&~s.paper).astype(np.uint8);k=cv2.morphologyEx(k,cv2.MORPH_OPEN,np.ones((3,3),np.uint8));n,l,st,_=cv2.connectedComponentsWithStats(k,connectivity=4);k=np.isin(l,[i for i in range(1,n) if st[i,4]>mn]).astype(np.uint8)
        d=(cv2.dilate(k,cv2.getStructuringElement(2,(2*r+1,2*r+1)))>0)&(s.raw.max(2)<ink)&~s.paper;m=(k>0)|d|((cv2.dilate(k,cv2.getStructuringElement(2,(5,5)))>0)&~s.paper);m=cv2.morphologyEx(m.astype(np.uint8),cv2.MORPH_CLOSE,np.ones((5,5),np.uint8))
        if hole:n,l,st,_=cv2.connectedComponentsWithStats(1-m,connectivity=4);m|=np.isin(l,[i for i in range(1,n) if st[i,4]<hole]).astype(np.uint8)
        m=cv2.morphologyEx(m,cv2.MORPH_OPEN,cv2.getStructuringElement(2,(5,5)));s.M|=(m>0)&R&~s.paper;return s
    def under(s,P,c,curve=False):      # cloth that was hidden: only where nothing is drawn yet in this piece
        q=s.m(P,curve)&~s.M;s.g[q]=hx(_l(c,s.up));s.M|=q;return s
    def paint(s,P,c,curve=False):q=s.m(P,curve);s.g[q]=hx(_l(c,s.up));s.M|=q;return s
    def line(s,P,w=9,c=INK,on=False,curve=True):      # on: only where this piece already is
        q=spline(P,False) if curve else np.array(P,float);k=np.zeros(s.M.shape,np.uint8);cv2.polylines(k,[np.round(q*16).astype(np.int32)],False,255,w,cv2.LINE_AA,4);k=k>127
        if on:k&=s.M
        s.g[k]=hx(c);s.M|=k;return s
    def out(s,pal,U=2,eps=.36,min_=10):
        ys,xs=np.where(s.M);S=(slice(max(ys.min()-8,0),ys.max()+9),slice(max(xs.min()-8,0),xs.max()+9));y0,x0=S[0].start,S[1].start;m=s.M[S].astype(np.uint8);g=s.g[S].copy()
        # colours run on past the edge of the piece, so its rim never goes pale or dark
        bad=(m==0).astype(np.uint8);_,lab=cv2.distanceTransformWithLabels(bad,cv2.DIST_L2,3,labelType=cv2.DIST_LABEL_PIXEL);ix=np.zeros(lab.max()+1,np.int64);z=np.where(bad.ravel()==0)[0];ix[lab.ravel()[z]]=z;g=g.reshape(-1,3)[ix[lab]].reshape(g.shape)
        G=cv2.resize(g,None,fx=U,fy=U,interpolation=cv2.INTER_CUBIC);G=cv2.bilateralFilter(G,7,26,4);C=np.array([hx(INK)]+[hx(_l(c,s.up)) for c in pal],np.uint8);LC=cv2.cvtColor(C[None],cv2.COLOR_BGR2LAB)[0].astype(np.float32);IL=cv2.cvtColor(G,cv2.COLOR_BGR2LAB).astype(np.float32)
        q=np.argmin(((IL[:,:,None]-LC[None,None])**2*np.array([.7,1.2,1.2],np.float32)).sum(3),2).astype(np.uint8);q=cv2.medianBlur(q,5);MU=cv2.resize(m*255,None,fx=U,fy=U,interpolation=cv2.INTER_CUBIC)>127
        def pol(k,mn):
            o=[]
            for a in _polyU(k,U,eps,mn):o.append([[round(x/U+x0,1),round(y/U+y0,1)] for x,y in a])
            return o
        grow=lambda k:cv2.dilate(k.astype(np.uint8),np.ones((3,3),np.uint8))>0;body=(q>0)&MU
        # where a piece is cut through cloth there is no line: the black underneath stops short of that edge, or it would show as a hair-thin seam
        rim=MU&~(cv2.erode(MU.astype(np.uint8),cv2.getStructuringElement(2,(4*U+1,4*U+1)))>0);inkn=cv2.dilate(((q==0)&MU).astype(np.uint8),cv2.getStructuringElement(2,(2*U+1,2*U+1)))>0;res=dict(sil=pol(MU&~(rim&~inkn),20),cols=[])
        res['cols'].append([pal[0],pol(body,10)])
        for j in range(2,len(pal)+1):
            k=(q==j)&MU
            if k.sum()<30*U:continue
            n,l,st,_=cv2.connectedComponentsWithStats(k.astype(np.uint8));k=np.isin(l,[i for i in range(1,n) if st[i,4]>min_*U*U]);k=grow(k)&body;P=pol(k,min_)
            if P:res['cols'].append([pal[j-1],P])
        return res
def _polyU(k,U,eps,mn):
    a=cv2.copyMakeBorder(k.astype(np.uint8)*255,4,4,4,4,cv2.BORDER_CONSTANT);a=(cv2.GaussianBlur(a,(0,0),1.15)>127).astype(np.uint8);a=cv2.resize(a*255,None,fx=2,fy=2,interpolation=cv2.INTER_CUBIC);a=(cv2.GaussianBlur(a,(0,0),1.3)>127).astype(np.uint8);c,_=cv2.findContours(a,cv2.RETR_CCOMP,cv2.CHAIN_APPROX_NONE);o=[]
    for v in c:
        if cv2.contourArea(v)<mn*U*U*4:continue
        q=v[:,0].astype(np.float32);w=7
        if len(q)>40:ker=np.hanning(w+2)[1:-1];ker/=ker.sum();pd=np.vstack([q[-w:],q,q[:w]]);q=np.stack([np.convolve(pd[:,j],ker,'same')[w:-w] for j in(0,1)],1)
        q=cv2.approxPolyDP(q.reshape(-1,1,2).astype(np.float32),eps*U*2,True)[:,0];q=(q+.5)/2-4.25;r=[]
        for i in range(len(q)):
            b,d=q[i],q[(i+1)%len(q)];n=max(1,int(np.hypot(*(d-b))/(14*U)));r+=[tuple(b+(d-b)*t/n) for t in range(n)]
        if len(r)>2:o.append(r)
    return o
from lon import _l
def shift(part,dx,dy):
    f=lambda a:[[round(x+dx,1),round(y+dy,1)] for x,y in a];return dict(sil=[f(a) for a in part['sil']],cols=[[c,[f(a) for a in q]] for c,q in part['cols']])
def recolour(part,FIX):part['cols']=[[FIX.get(c,c),q] for c,q in part['cols']];return part
