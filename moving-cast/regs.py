"""Pieces by numbered fields (31 Dec 2026). The drawn lines part a drawing into closed fields; a piece is a list of field numbers (python3 regs.py FILE OUT x0 y0 x1 y1 zoom [th] shows them), cut where a field runs on into the body.
r=Reg(file,th=56,gaps=[points of paper that the figure encloses]);  r.paint/ink/wipe as in ft.Art;  r.piece(pal, ids=[...], cut={id:polygon or [polygons]}, add=[polygons painted before], noink=[...], less=[polygons], th=)"""
import ft,cv2,numpy as np,sys
from ft import *
_pm=ft.pm
def pm2(sh,P):
    if isinstance(P,np.ndarray) and P.dtype==bool:return P
    return _pm(sh,P)
ft.pm=pm2
D_='/home/claude/w/masters/ep3/people/'
def fields(g,ext,th=56,ridge=26,rv=150):
    v=g.max(2).astype(np.float32);bv=cv2.GaussianBlur(v,(0,0),.7);bh=cv2.morphologyEx(bv,cv2.MORPH_BLACKHAT,el(5));ink=((bv<th)|((bh>ridge)&(bv<rv)))&~ext;rim=cv2.dilate(ext.astype(np.uint8),el(3))>0
    non=(~ink&~ext&~rim).astype(np.uint8);non=cv2.morphologyEx(non,cv2.MORPH_OPEN,np.ones((3,3),np.uint8));n,l,st,_=cv2.connectedComponentsWithStats(non,connectivity=4);return ink,n,l,st
class Reg(Art):
    def __init__(s,f,th=56,gaps=(),paper=244,**k):
        f=f if '/' in str(f) or not isinstance(f,str) else D_+f+'.png';super().__init__(f,gaps=list(gaps),paper=paper,**k);s.th0=th;s.ink0,s.n0,s.l0,s.st0=fields(s.g,s.ext,th);s.ext0=s.ext.copy()
    def at(s,x,y):return int(s.l0[int(y),int(x)])
    def mask(s,ids=(),cut={},tiny=260):
        ids=[i if np.isscalar(i) else s.at(*i) for i in ids];M=np.isin(s.l0,list(ids))
        for i,P in cut.items():
            i=i if np.isscalar(i) else s.at(*i);m=s.l0==i;q=np.zeros_like(m)
            for p in (P if isinstance(P[0][0],(tuple,list)) else [P]):q|=_pm(s.g.shape,p)
            M|=m&q
        # crumbs that lie among the chosen fields come along
        if tiny:
            for i in range(1,s.n0):
                x,y,w,h,a=s.st0[i]
                if a>tiny or i in ids or i in cut:continue
                z=(slice(max(y-11,0),y+h+11),slice(max(x-11,0),x+w+11));r=(cv2.dilate((s.l0[z]==i).astype(np.uint8),el(9))>0)&(s.l0[z]!=i);o=r&((s.l0[z]>0)|s.ext0[z])
                if o.sum() and (M[z]&r).sum()/o.sum()>.62:M|=s.l0==i
        return M
    def piece(s,pal,ids=(),cut={},add=(),less=(),noink=None,grow=9,th=None,tiny=260,small=30,free=False,**k):
        M=s.mask(ids,cut,tiny)
        for p in add:M|=_pm(s.g.shape,p)
        for p in less:M&=~_pm(s.g.shape,p)
        other=(s.l0>0)&~M&~s.pad;G=cv2.dilate(M.astype(np.uint8),el(grow))>0
        PM=G&~other
        for p in less:PM&=~_pm(s.g.shape,p)
        return s.part(PM,pal,allin=True,noink=noink,grow=grow,th=th or s.th0,small=small,**k)
def stroke(a,P,c,w=16):
    P=[np.array(p,float) for p in P];L=[];R=[]
    for i,p in enumerate(P):
        d=P[min(i+1,len(P)-1)]-P[max(i-1,0)];n=np.array([-d[1],d[0]])/(np.hypot(*d) or 1)*w/2;L.append(tuple(p+n));R.append(tuple(p-n))
    return a.paint(L+R[::-1],c)
def view(f,out,x0,y0,x1,y1,k,th=56,gaps=(),step=50,amin=40):
    r=Reg(f,th=th,gaps=gaps);g=r.raw[y0:y1,x0:x1];l=r.l0[y0:y1,x0:x1];rng=np.random.RandomState(3);C=rng.randint(60,255,(r.n0,3));C[0]=0;t=C[l].astype(np.uint8);c=np.where((l>0)[...,None],(g*.55+t*.45),g).astype(np.uint8);c=cv2.resize(c,None,fx=k,fy=k,interpolation=cv2.INTER_CUBIC)
    for x in range((x0//step+1)*step,x1,step):cv2.line(c,(int((x-x0)*k),0),(int((x-x0)*k),c.shape[0]),(200,120,200) if x%100==0 else (225,190,220),1);cv2.putText(c,str(x),(int((x-x0)*k)+2,11),0,.42,(255,0,0),1)
    for y in range((y0//step+1)*step,y1,step):cv2.line(c,(0,int((y-y0)*k)),(c.shape[1],int((y-y0)*k)),(200,120,200) if y%100==0 else (225,190,220),1);cv2.putText(c,str(y),(2,int((y-y0)*k)-2),0,.42,(255,0,0),1)
    for i in np.unique(l):
        if i==0:continue
        m=np.pad((l==i).astype(np.uint8),1);
        if m.sum()<amin:continue
        d=cv2.distanceTransform(m,2,3);y,x=np.unravel_index(d.argmax(),d.shape);p=(int((x-1)*k)-8,int((y-1)*k)+5);cv2.putText(c,str(i),p,0,.5,(255,255,255),4);cv2.putText(c,str(i),p,0,.5,(0,0,0),1)
    cv2.imwrite(out,c)
def grid(f,out,x0,y0,x1,y1,k,step=50):
    g=cv2.imread(f) if isinstance(f,str) else f;c=cv2.resize(g[y0:y1,x0:x1],None,fx=k,fy=k,interpolation=cv2.INTER_CUBIC)
    for x in range((x0//step+1)*step,x1,step):cv2.line(c,(int((x-x0)*k),0),(int((x-x0)*k),c.shape[0]),(255,0,200) if x%100==0 else (255,190,240),1);cv2.putText(c,str(x),(int((x-x0)*k)+2,11),0,.42,(255,0,0),1)
    for y in range((y0//step+1)*step,y1,step):cv2.line(c,(0,int((y-y0)*k)),(c.shape[1],int((y-y0)*k)),(255,0,200) if y%100==0 else (255,190,240),1);cv2.putText(c,str(y),(2,int((y-y0)*k)-2),0,.42,(255,0,0),1)
    cv2.imwrite(out,c)
if __name__=='__main__':
    a=sys.argv;view(a[1],a[2],*map(int,a[3:7]),float(a[7]),int(a[8]) if len(a)>8 else 56)
def measure(r,ids,k=3):      # the main flat colours of some fields, biggest first
    ids=[ids] if np.isscalar(ids) else ids;m=cv2.erode(np.isin(r.l0,ids).astype(np.uint8),el(2))>0;q=cv2.cvtColor(cv2.bilateralFilter(r.raw,7,26,4),cv2.COLOR_BGR2LAB)[m].astype(np.float32);q=q[::max(1,len(q)//20000)]
    _,l,c=cv2.kmeans(q,k,None,(3,40,.3),4,cv2.KMEANS_PP_CENTERS);n=np.bincount(l.ravel(),minlength=k);o=np.argsort(-n);c=cv2.cvtColor(np.clip(c,0,255).astype(np.uint8)[None],cv2.COLOR_LAB2BGR)[0];return ' '.join('#%02x%02x%02x:%d'%(c[i][2],c[i][1],c[i][0],100*n[i]/n.sum()) for i in o)
