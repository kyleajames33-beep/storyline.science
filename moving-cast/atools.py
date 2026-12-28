# extra tools for drawings whose outlines have gaps: take a body part by its place AND its colours
from trace import *
class PP(Pic):
    def __init__(s,g,th=55):super().__init__(g,th,232);s.th=th;s.lab=None
    def pick(s,poly_,keep,other=(),open_=3,mn=60,hole=80):
        if s.lab is None:s.lab=cv2.cvtColor(cv2.bilateralFilter(s.g,7,30,5),cv2.COLOR_BGR2LAB).astype(np.float32)
        C=np.array([hx(c) for c in list(keep)+list(other)],np.uint8);C=cv2.cvtColor(C[None],cv2.COLOR_BGR2LAB)[0].astype(np.float32);q=np.argmin(((s.lab[:,:,None]-C[None,None])**2*np.array([.6,1.3,1.3],np.float32)).sum(3),2)
        z=pm(s.U.shape,poly_);m=z&(q<len(keep))&(s.g.max(2)>=s.th)&(s.g.min(2)<240);m=cv2.morphologyEx(m.astype(np.uint8),cv2.MORPH_OPEN,np.ones((open_,open_),np.uint8));n,l,st,_=cv2.connectedComponentsWithStats(m);m=np.isin(l,np.where(st[:,4]>mn)[0])&(l>0)
        h=(~m).astype(np.uint8);n,l,st,_=cv2.connectedComponentsWithStats(h,connectivity=4);small=np.isin(l,np.where(st[:,4]<hole)[0])&(l>0)&(s.g.max(2)>=s.th);s.U|=m|small;return s
    def ats(s,*Q):return s.at(*Q)
def warp(g,s,to,frm,W,H):M=np.float32([[s,0,to[0]-s*frm[0]],[0,s,to[1]-s*frm[1]]]);return cv2.warpAffine(g,M,(W,H),flags=cv2.INTER_CUBIC,borderValue=(255,255,255))
def rnd(P):return [[round(float(x),1),round(float(y),1)] for x,y in spline(P)]
def look(g,*Q):
    for x,y in Q:print((x,y),'#%02x%02x%02x'%tuple(int(v) for v in np.median(g[y-3:y+4,x-3:x+4].reshape(-1,3),0)[::-1]),end='  ')
    print()
def ink_up(g):
    m=g.max(2).astype(np.float32);k=np.clip((m-56)/26,.0,1);return (g*(.45+.55*k)[...,None]).astype(np.uint8)

def _tr(s,*a,**k):      # join the soft edge of a line to the colour beside it, so thin outlines stay whole
    v=s.g.max(2);k2=np.ones((3,3),np.uint8);dk=(v<84);nd=cv2.dilate(dk.astype(np.uint8),np.ones((5,5),np.uint8))>0;ni=k.get('noink');no=pm(s.U.shape,ni) if ni is not None else np.zeros(s.U.shape,bool)
    n_,l_,st_,_c=cv2.connectedComponentsWithStats((v>=60).astype(np.uint8),connectivity=4);o_=[o for o in np.unique(l_[s.g.min(2)>240]) if o>0 and st_[o,4]>4000];no|=(np.isin(l_,o_)&~s.U) if getattr(s,'hz',0) else False
    for _ in range(2):s.U|=(cv2.dilate(s.U.astype(np.uint8),k2)>0)&(v>=62)&(s.g.min(2)<215)&nd&~no
    s.X|=(cv2.dilate(s.U.astype(np.uint8),cv2.getStructuringElement(2,(13,13)))>0)&dk&~no
    return Pic.trace(s,*a,**k)
PP.trace=_tr

def _area(q):
    q=np.array(q);x,y=q[:,0],q[:,1];return abs(np.dot(x,np.roll(y,1))-np.dot(y,np.roll(x,1)))/2
def tidy(P,big=260,small=26,skip=()):      # drop loose crumbs: bits of outline that belong to a neighbour, specks of colour
    for k,v in P.items():
        if k in skip:continue
        import cv2 as c_
        S=[q for q in v['sil'] if len(q)>2];outer=[q for q in S if _area(q)>=big]
        keep=[q for q in S if _area(q)>=big or any(c_.pointPolygonTest(np.array(o,np.float32),tuple(q[0]),False)>0 for o in outer)];v['sil']=keep if outer else S
        def ok(q):
            if _area(q)<small:return False
            return not outer or any(c_.pointPolygonTest(np.array(o,np.float32),tuple(float(z) for z in np.mean(q,0)),True)>-3 or c_.pointPolygonTest(np.array(o,np.float32),tuple(q[0]),True)>-3 for o in outer)
        v['cols']=[[c,[q for q in Q if ok(q)]] for c,Q in v['cols']];v['cols']=[z for z in v['cols'] if z[1]]
    return P
def soft(g,box=None,a=64,b=46):      # brown pen lines on skin made ink again
    m=g.max(2).astype(np.float32);k=np.clip((m-a)/b,0,1);o=(g*(.45+.55*k)[...,None]).astype(np.uint8)
    if box is None:return o
    x0,y0,x1,y1=box;r=g.copy();r[y0:y1,x0:x1]=o[y0:y1,x0:x1];return r

def recol(v,x0,y0,x1,y1,frm,to,big=900):      # small flecks of one colour lying in another: give them the other's colour
    mv=[]
    for z in v['cols']:
        if z[0] in frm:
            k=[]
            for q in z[1]:
                X=[p[0] for p in q];Y=[p[1] for p in q];(mv if min(X)>x0 and max(X)<x1 and min(Y)>y0 and max(Y)<y1 and _area(q)<big else k).append(q)
            z[1]=k
    if mv:v['cols'].append([to,mv])

def unrim(p,th=60,cut=True):      # the coloured haze outside a closed outline is not part of the thing
    v=p.g.max(2)>=th;n,l,st,_=cv2.connectedComponentsWithStats(v.astype(np.uint8),connectivity=4);out=np.unique(l[(p.g.min(2)>240)]);out=[o for o in out if st[o,4]>4000 and o>0];p.U&=~np.isin(l,out);p.hz=1
