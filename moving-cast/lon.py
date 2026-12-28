# tracing tools for the London cast (Episode 2). Colours are given as they look in the drawing; dark cloth is lifted while tracing so lines and cloth stay apart
from dark import *
import trace as T_
R2='/home/claude/w/masters/ep2/people/'
LUT=[[0,20,33,46,62,110,255],[0,20,62,86,98,125,255]]      # how dark cloth is lifted; change LUT[:] for a blacker coat
def lift(g,on=True):
    if not on:return g.copy()
    m=g.max(2).astype(np.float32);T=np.interp(m,*LUT);return np.clip(g*(T/np.maximum(m,1))[...,None],0,255).astype(np.uint8)
def _l(c,on=True):v=np.array([[hx(c)]],np.uint8);return '#%02x%02x%02x'%tuple(int(q) for q in lift(v,on)[0,0][::-1])
class LP(Pic):
    def __init__(s,f,th=50,split=236,up=True):s.up=up;s.raw=f if isinstance(f,np.ndarray) else cv2.imread(R2+f+'.png');super().__init__(lift(s.raw,up),th,split);s.th=th;s.PT=np.zeros(s.U.shape,bool);w=(s.raw.min(2)>=247).astype(np.uint8);n,l,st,_=cv2.connectedComponentsWithStats(w);s.paper=np.isin(l,[i for i in range(1,n) if st[i,4]>900])
    def paint(s,P,c,curve=False):s.PT|=pm(s.U.shape,spline(P) if curve else np.array(P,float));return super().paint(P,_l(c,s.up),curve)
    def inside(s,P,*Q):      # the shapes under these points, but only inside this outline
        s.U|=np.isin(s.l,[i for i in {int(s.l[int(y),int(x)]) for x,y in Q} if i])&pm(s.U.shape,P);return s
    def take(s,P):s.U|=pm(s.U.shape,P)&(s.g.max(2)>=s.th)&~s.paper;return s      # everything drawn inside this outline that isn't line or paper
    def pale(s,lo=128):v=cv2.GaussianBlur(s.raw,(0,0),1).max(2)>=lo;s.U&=cv2.morphologyEx(v.astype(np.uint8),cv2.MORPH_OPEN,np.ones((5,5),np.uint8))>0;return s      # skin and cloth, not hair
    def dim(s,hi=128):v=cv2.GaussianBlur(s.raw,(0,0),1).max(2)<hi;s.U&=cv2.morphologyEx(v.astype(np.uint8),cv2.MORPH_OPEN,np.ones((5,5),np.uint8))>0;return s      # dark hair, not skin
    def nopaper(s):s.U&=cv2.erode((s.raw.min(2)<246).astype(np.uint8),np.ones((3,3),np.uint8))>0;return s
    def _np(s):s.U&=~((cv2.dilate(s.paper.astype(np.uint8),cv2.getStructuringElement(2,(11,11)))>0)&~s.PT);return s
    def rim(s,w=8,open_=5):      # one even drawn outline right round this piece
        s._np();s.U=cv2.morphologyEx(s.U.astype(np.uint8),cv2.MORPH_OPEN,cv2.getStructuringElement(2,(open_,open_)))>0;m=(cv2.dilate(s.U.astype(np.uint8),cv2.getStructuringElement(2,(2*w+1,2*w+1)))>0)&~s.U;s.g[m]=hx(INK);s.X|=m;return s
    def join(s,q,over=True):      # lay another piece (with its outline) on this one
        m=q.U|q.X;s.g[m]=q.g[m];s.U=(s.U&~q.X)|q.U;s.X=(s.X&~q.U)|q.X;s.PT|=q.PT|q.U;return s
    def out(s,pal,th=56,**k):
        s.U&=~((cv2.dilate(s.paper.astype(np.uint8),cv2.getStructuringElement(2,(11,11)))>0)&~s.PT)      # never the soft rim of the paper
        M={_l(c,s.up):c for c in pal};p=s.trace([_l(c,s.up) for c in pal],th=th,**k);p['cols']=[[M.get(c,c),q] for c,q in p['cols']];return p
A=lambda Q:[(int(x),int(y)) for x,y in Q]
rnd=lambda S_:[[round(float(x),1),round(float(y),1)] for x,y in spline(S_)]
