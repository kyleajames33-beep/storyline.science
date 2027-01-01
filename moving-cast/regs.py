"""Pieces by numbered fields (31 Dec 2026). The drawn lines part a drawing into closed fields; a piece is a list of field numbers (python3 regs.py FILE OUT x0 y0 x1 y1 zoom [th] shows them), cut where a field runs on into the body.
r=Reg(file,th=56,gaps=[points of paper that the figure encloses]);  r.paint/ink/wipe as in ft.Art;  r.piece(pal, ids=[...], cut={id:polygon or [polygons]}, add=[polygons painted before], noink=[...], less=[polygons], th=)"""
import ft,cv2,numpy as np,sys
from ft import *
_pm0=ft.pm
def _pm(sh,P):return P if isinstance(P,np.ndarray) and P.dtype==bool else _pm0(sh,P)
def pm2(sh,P):
    if isinstance(P,np.ndarray) and P.dtype==bool:return P
    return _pm0(sh,P)
ft.pm=pm2
D_=(__import__('os').environ.get('MD') or '/home/claude/w/masters/ep3/people/')
def fields(g,ext,th=56,ridge=26,rv=150):
    v=g.max(2).astype(np.float32);bv=cv2.GaussianBlur(v,(0,0),.7);bh=cv2.morphologyEx(bv,cv2.MORPH_BLACKHAT,el(5));ink=((bv<th)|((bh>ridge)&(bv<rv)))&~ext;rim=cv2.dilate(ext.astype(np.uint8),el(3))>0
    non=(~ink&~ext&~rim).astype(np.uint8);non=cv2.morphologyEx(non,cv2.MORPH_OPEN,np.ones((3,3),np.uint8));n,l,st,_=cv2.connectedComponentsWithStats(non,connectivity=4);return ink,n,l,st
class Reg(Art):
    def __init__(s,f,th=56,gaps=(),paper=244,**k):
        f=f if '/' in str(f) or not isinstance(f,str) else D_+f+'.png';super().__init__(f,gaps=list(gaps),paper=paper,**k);s.th0=th;s.ink0,s.n0,s.l0,s.st0=fields(s.g,s.ext,th);s.ext0=s.ext.copy()
    def at(s,x,y):
        x,y=int(x),int(y);i=int(s.l0[y,x])
        if not i:      # on a line: the nearest field, not further than 7
            z=s.l0[max(y-7,0):y+8,max(x-7,0):x+8];q=np.argwhere(z>0)
            if len(q):k=q[((q-[min(y,7),min(x,7)])**2).sum(1).argmin()];i=int(z[k[0],k[1]])
        if not i:print('   no field at',x,y)
        return i or -1
    def within(s,P,most=.6,skip=(),big=1e9):      # all fields that lie mostly inside an outline
        m=_pm(s.g.shape,P);b=np.bincount(s.l0[m],minlength=s.n0);sk=[s.at(*q) for q in skip];return [i for i in range(1,s.n0) if b[i]>most*s.st0[i][4] and i not in sk and s.st0[i][4]<big]
    def paint(s,P,c,curve=False):
        if not hasattr(s,'own'):s.own=np.zeros(s.g.shape[:2],bool)
        s.own|=_pm(s.g.shape,spline(P,True) if curve else P);return super().paint(P,c,curve)
    def wipe(s,P):
        super().wipe(P);m=_pm(s.g.shape,P)
        if hasattr(s,'own'):s.own&=~m
        s.gone=getattr(s,'gone',np.zeros(m.shape,bool))|m;return s
    def keep(s,ids,r=5):      # what was drawn of these fields stays as drawn, its thin lines too: paint only fills what somebody hid
        I=[s.at(*q) for q in ids];m=np.isin(s.l0,I).astype(np.uint8);o=((s.l0>0)&(m==0)&~np.isin(s.l0,[i for i in range(1,s.n0) if s.st0[i][4]<200])).astype(np.uint8);return s.undo((cv2.morphologyEx(m,cv2.MORPH_CLOSE,el(r))>0)&~(cv2.dilate(o,el(12))>0))
    def undo(s,P):      # inside P the drawing is as it was before paint and ink
        m=P if isinstance(P,np.ndarray) else _pm(s.g.shape,P);s.g[m]=s.lift(s.raw)[m];s.ext[m]=s.ext0[m];s.pad&=~m;s.X&=~m
        if hasattr(s,'own'):s.own&=~m
        return s
    def core(s,P,c,r=3):      # a dark tail with no field of its own (a curl's end): its heart gets the colour, its rim stays line
        T=_pm(s.g.shape,P)&~s.ext&(s.g.max(2)<110);n=cv2.erode(cv2.morphologyEx(T.astype(np.uint8),cv2.MORPH_CLOSE,el(1)),el(r))>0;s.g[n]=s.L(c);s.pad|=n;s.own=getattr(s,'own',np.zeros(n.shape,bool))|n;return s
    def mask(s,ids=(),cut={},tiny=260):
        ids=[i if np.isscalar(i) else s.at(*i) for i in ids];M=np.isin(s.l0,[i for i in ids if i>0])
        C={}      # field -> list of outlines (or masks)
        for i,P in cut.items():C.setdefault(i if np.isscalar(i) else s.at(*i),[]).extend([P] if isinstance(P,np.ndarray) or np.isscalar(P[0][0]) else list(P))
        for i,P in C.items():
            m=s.l0==i;q=np.zeros_like(m);M&=~m
            for p in P:q|=_pm(s.g.shape,p)
            M|=m&q;ids.append(i)
        # crumbs that lie among the chosen fields come along
        if tiny:
            for i in range(1,s.n0):
                x,y,w,h,a=s.st0[i]
                if a>tiny or i in ids:continue
                z=(slice(max(y-11,0),y+h+11),slice(max(x-11,0),x+w+11));r=(cv2.dilate((s.l0[z]==i).astype(np.uint8),el(9))>0)&(s.l0[z]!=i);o=r&((s.l0[z]>0)|s.ext0[z])
                if o.sum() and (M[z]&r).sum()/o.sum()>.62:M|=s.l0==i
        return M
    def piece(s,pal,ids=(),cut={},add=(),less=(),noink=None,grow=9,th=None,tiny=260,small=60,spur=5,own=True,ridge=26,**k):
        """spur: line ends thinner than this (radius) that stick out of the piece are taken off; 0 leaves them (hair)"""
        M=s.mask(ids,cut,tiny)
        if own and hasattr(s,'own'):M|=s.own
        for p in add:M|=_pm(s.g.shape,p)
        if hasattr(s,'gone'):M&=~s.gone
        for p in less:M&=~_pm(s.g.shape,p)
        th=th or s.th0;v=s.g.max(2).astype(np.float32);bv=cv2.GaussianBlur(v,(0,0),.7);bh=cv2.morphologyEx(bv,cv2.MORPH_BLACKHAT,el(5));ink=((bv<max(th,88))|((bh>26)&(bv<150))|s.X)&~s.ext
        other=(s.l0>0)&~M&~s.pad;G=cv2.dilate(M.astype(np.uint8),el(grow))>0;U=M|(G&ink&~other)
        for p in less:U&=~_pm(s.g.shape,p)
        y,x=np.where(U);z=(slice(max(y.min()-20,0),y.max()+20),slice(max(x.min()-20,0),x.max()+20));u=U[z].astype(np.uint8);u=cv2.morphologyEx(u,cv2.MORPH_CLOSE,el(2))
        if spur:u=cv2.morphologyEx(u,cv2.MORPH_OPEN,el(spur));u=(cv2.GaussianBlur(u.astype(np.float32),(0,0),1.8)>.5).astype(np.uint8)
        PM=np.zeros_like(U);PM[z]=u>0;PM=(PM|(M&~s.gone if hasattr(s,'gone') else PM|M))&~other&~(s.ext&~s.pad)
        return s.trace(PM,M,pal,noink,small,th,ridge)
    def trace(s,PM,M,pal,noink=None,small=60,th=36,ridge=26,rv=150):
        """PM: everything the piece holds, its lines too. M: its fields. What lies in PM but outside the fields is line."""
        pal=[(p,p) if isinstance(p,str) else (p[0],p[-1]) for p in pal];y,x=np.where(PM);y0,y1,x0,x1=max(y.min()-12,0),y.max()+13,max(x.min()-12,0),x.max()+13;S=(slice(y0,y1),slice(x0,x1));g=s.g[S];PM=PM[S];M=M[S]&PM;pad=s.pad[S];n=1
        y0,x0=y0+0,x0+0;up=lambda m:cv2.resize(m.astype(np.float32),None,fx=U,fy=U,interpolation=cv2.INTER_LINEAR);g3=cv2.resize(g,None,fx=U,fy=U,interpolation=cv2.INTER_CUBIC);S3=cv2.GaussianBlur(up(PM),(0,0),2.2)>.46
        v3=cv2.GaussianBlur(g3.max(2).astype(np.float32),(0,0),1.5);b3=cv2.morphologyEx(v3,cv2.MORPH_BLACKHAT,el(15));dark=(v3<th)|((b3>ridge)&(v3<rv))|(up(s.X[S])>.5);near=up(cv2.dilate(M.astype(np.uint8),el(2)))>.5;i3=S3&((dark&(up(M|pad)<=1))|~near);
        rim=(~M)&(cv2.dilate((~PM).astype(np.uint8),el(4))>0);i3|=S3&(up(rim)>.5)&(g3.max(2)<150)
        if noink is not None:i3&=~(up(_pm(s.g.shape,noink)[S])>.5)
        C=np.array([s.L(c) for c,_ in pal],np.uint8);LC=cv2.cvtColor(C[None],cv2.COLOR_BGR2LAB)[0].astype(np.float32);IL=cv2.cvtColor(cv2.bilateralFilter(g,7,26,4),cv2.COLOR_BGR2LAB).astype(np.float32);q=np.argmin(((IL[:,:,None]-LC[None,None])**2*np.array([.7,1.3,1.3],np.float32)).sum(3),2).astype(np.uint8)
        v=cv2.GaussianBlur(g.max(2).astype(np.float32),(0,0),.7);ink=((v<th)|((cv2.morphologyEx(v,cv2.MORPH_BLACKHAT,el(5))>ridge)&(v<rv)))|s.X[S];sure=cv2.erode((M&~ink).astype(np.uint8),el(1))>0;sure|=pad&~ink&M
        def spread(q,sure):
            if not sure.any():return q
            w=np.where(sure,0,255).astype(np.uint8);_,lb=cv2.distanceTransformWithLabels(w,2,5,labelType=cv2.DIST_LABEL_PIXEL);T=np.zeros(lb.max()+1,np.uint8);T[lb[sure]]=q[sure];return T[lb]
        q=cv2.medianBlur(spread(q,sure),5);bad=np.zeros(q.shape,bool)
        for j in range(len(pal)):
            n2,l2,st,_=cv2.connectedComponentsWithStats(((q==j)&M).astype(np.uint8));k=[i for i in range(1,n2) if st[i][4]<small]
            for i in k:
                z=(slice(max(st[i][1]-4,0),st[i][1]+st[i][3]+4),slice(max(st[i][0]-4,0),st[i][0]+st[i][2]+4));r=(cv2.dilate((l2[z]==i).astype(np.uint8),el(2))>0)&(l2[z]!=i)&M[z]
                if r.sum()>.25*st[i][4]**.5:bad[z]|=l2[z]==i      # a fleck inside another colour; a small shape with lines all round it stays
        if bad.any():q=spread(q,M&~bad&sure)
        C3=(cv2.erode(S3.astype(np.uint8),el(5))>0)|(S3&~i3);cols=[[pal[0][1],poly(C3,x0,y0)]];best=np.argmax(np.stack([cv2.GaussianBlur(up(q==j),(0,0),2.2) for j in range(len(pal))]),0)
        for j in range(1,len(pal)):
            m=(cv2.dilate((best==j).astype(np.uint8),el(3))>0)&C3
            if ((best==j)&C3&~i3).sum()<120:continue
            k=poly(m,x0,y0,mn=8)
            if k:cols.append([pal[j][1],k])
        k=poly(i3,x0,y0,eps=.3,mn=3)
        if k:cols.append([INK,k])
        core=(cv2.erode(S3.astype(np.uint8),el(4))>0)|i3;return dict(sil=poly(core,x0,y0),cols=cols)
def shift(p,dx,dy=0):
    f=lambda Q:[[[round(x+dx,1),round(y+dy,1)] for x,y in q] for q in Q];return dict(sil=f(p["sil"]),cols=[[c,f(q)] for c,q in p["cols"]])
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
    if len(q)<k:return 'too small'
    _,l,c=cv2.kmeans(q,k,None,(3,40,.3),4,cv2.KMEANS_PP_CENTERS);n=np.bincount(l.ravel(),minlength=k);o=np.argsort(-n);c=cv2.cvtColor(np.clip(c,0,255).astype(np.uint8)[None],cv2.COLOR_LAB2BGR)[0];return ' '.join('#%02x%02x%02x:%d'%(c[i][2],c[i][1],c[i][0],100*n[i]/n.sum()) for i in o)
