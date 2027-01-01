"""Episode 4, places and things: what several build_*4.py scripts share (on top of bg3.py). from r6lib import *  (sets the folder of the drawings itself)
panes(a,box) finds the glass of a window by itself: the corners of every pane, just inside its drawn line.   nearc(a,x,y,d) whatever has the colour found at x,y.   nearfill(a,m,ok) the place of something taken away gets the nearest colour of ok"""
import os;os.environ.setdefault('SD','/home/claude/w/masters/ep4/sets/')
from bg3 import *
import bg3
S19=1920/1672
px=lambda P:[[round(x*S19,1),round(y*S19,1)] for x,y in P]
ALL=lambda a:np.ones((a.H,a.W),bool)
cls=lambda m,r:cv2.morphologyEx(m.astype(np.uint8),cv2.MORPH_CLOSE,el(r))>0
opn=lambda m,r:cv2.morphologyEx(m.astype(np.uint8),cv2.MORPH_OPEN,el(r))>0
dil=lambda m,r:cv2.dilate(m.astype(np.uint8),el(r))>0
ero=lambda m,r:cv2.erode(m.astype(np.uint8),el(r))>0
def big(m,n):k,l,st,_=cv2.connectedComponentsWithStats(m.astype(np.uint8),connectivity=4);return (st[:,4]>n)[l]&m
def fillh(m):c,_=cv2.findContours(m.astype(np.uint8),cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);f=np.zeros(m.shape,np.uint8);cv2.drawContours(f,c,-1,1,-1);return f>0
def rr(x0,y0,x1,y1,rx,ry=None,n=10):
    ry=ry or rx;o=[]
    for cx,cy,a in((x1-rx,y0+ry,-90),(x1-rx,y1-ry,0),(x0+rx,y1-ry,90),(x0+rx,y0+ry,180)):
        for i in range(n+1):t=np.radians(a+90*i/n);o.append((cx+rx*np.cos(t),cy+ry*np.sin(t)))
    return o
def nearc(a,x,y,d,r=3,g=None):g=a.g if g is None else g;c=np.median(g[int((y-r)*Z):int((y+r)*Z)+1,int((x-r)*Z):int((x+r)*Z)+1].reshape(-1,3),0);return np.abs(g.astype(int)-c).max(2)<d
def nearcol(a,h,d,g=None):g=a.g if g is None else g;return np.abs(g.astype(int)-np.array(hx(h))).max(2)<d
def brownish(g):v=g.astype(int);return (v[...,2]-v[...,0]>70)&(v[...,2]-v[...,1]>32)&(v[...,2]>70)
def _fit(t,v):      # a straight line through most of the points
    t=np.array(t,float);v=np.array(v,float);ok=np.ones(len(t),bool);p=np.array([0,np.median(v)])
    for k in(6,3.5,2,1.5):
        if ok.sum()<8:break
        p=np.polyfit(t[ok],v[ok],1) if k<6 else np.array([np.median([(v[j]-v[i])/(t[j]-t[i]) for i in range(0,len(t)//2,max(1,len(t)//40)) for j in range(len(t)//2,len(t),max(1,len(t)//40))]),0])
        if k==6:p[1]=np.median(v-p[0]*t)
        ok=np.abs(v-np.polyval(p,t))<k
    return p
def panes(a,box,frame=None,mn=900,ins=.5,er=4,out=None):
    """box: the whole window, rough, in drawing points. -> list of four corners each, in reading order"""
    fr=brownish(a.g) if frame is None else frame;x0,y0,x1,y1=[int(v*Z) for v in box];F=fr[y0:y1,x0:x1];F=opn(F,1);n,l,st,_=cv2.connectedComponentsWithStats(ero(~F,er).astype(np.uint8),connectivity=4);dk=a.g[y0:y1,x0:x1].max(2)<92;O=[]
    for i in range(1,n):
        X,Y,W,H,A=st[i]
        if A<mn or X==0 or Y==0 or X+W>=x1-x0 or Y+H>=y1-y0 or W<14 or H<14:continue
        q=dil(l==i,er)&~F;S=[]
        cx=range(X+int(W*.12),X+int(W*.88),1);cy=range(Y+int(H*.12),Y+int(H*.88),1);T=[];B=[];L=[];R=[];wT=[];wB=[];wL=[];wR=[]
        def run(s):      # how many dark points from the edge inwards
            k=0
            while k<len(s) and (s[k] or k<2):k+=1
            return k
        for x in cx:
            c=np.where(q[:,x])[0]
            if len(c)<8:continue
            T.append((x,c[0]));B.append((x,c[-1]+1));wT.append(run(dk[c[0]:c[0]+18,x]));wB.append(run(dk[max(0,c[-1]-17):c[-1]+1,x][::-1]))
        for y in cy:
            c=np.where(q[y])[0]
            if len(c)<8:continue
            L.append((y,c[0]));R.append((y,c[-1]+1));wL.append(run(dk[y,c[0]:c[0]+18]));wR.append(run(dk[y,max(0,c[-1]-17):c[-1]+1][::-1]))
        if min(map(len,(T,B,L,R)))<8:continue
        md=lambda w:min(np.median(w),11)+ins
        pT=_fit(*zip(*T))+[0,md(wT)];pB=_fit(*zip(*B))-[0,md(wB)];pL=_fit(*zip(*L))+[0,md(wL)];pR=_fit(*zip(*R))-[0,md(wR)]
        def X_(h,v):y=(h[0]*v[1]+h[1])/(1-h[0]*v[0]);return ((v[0]*y+v[1]+x0)/Z,(y+y0)/Z)
        O.append([X_(pT,pL),X_(pT,pR),X_(pB,pR),X_(pB,pL)])
    O=[p for p in O if min(np.hypot(p[i][0]-p[(i+1)%4][0],p[i][1]-p[(i+1)%4][1]) for i in range(4))>9 and all(box[0]<x<box[2] and box[1]<y<box[3] for x,y in p)]
    O.sort(key=lambda p:(round(p[0][1]/(24)),p[0][0]));return [[(round(float(x),2),round(float(y),2)) for x,y in p] for p in O]
def shr(P,k):cx=sum(p[0] for p in P)/len(P);cy=sum(p[1] for p in P)/len(P);return [(x+(k if x<cx else -k),y+(k if y<cy else -k)) for x,y in P]
def through(a,P,k=1.6,out=9):      # what is seen through the panes P, on a sheet of its own: goes on behind the bars
    return a.view(a.any(*[shr(p,k) for p in P]),out=out)
def nearfill(a,m,ok=None,g=None):      # the place of something taken away gets the nearest colour
    m=a._m(m);a.g=a.lift(m,g=g,ok=ok);return a
def show(a,P=(),box=(0,0,1672,941),k=1.,out='/tmp/r6/a.png',masks=()):      # look at outlines on the drawing
    g=a.raw.copy()
    for m,c in masks:g[m]=(g[m]*.45+np.array(c)*.55).astype(np.uint8)
    for q in P:cv2.polylines(g,[np.round(np.array(q,float)*Z*16).astype(np.int32)],True,(255,0,255),1,cv2.LINE_AA,4)
    x0,y0,x1,y1=[int(v*Z) for v in box];cv2.imwrite(out,cv2.resize(g[y0:y1,x0:x1],None,fx=k/Z,fy=k/Z,interpolation=cv2.INTER_AREA if k<Z else cv2.INTER_CUBIC))
def flines(a,P,tt=15,mn=90,g=None):      # thin dark lines (floor boards) inside P, as a mask of their own: sunlight is laid on the floor, the lines go over it again
    g=a.g if g is None else g;v=cv2.GaussianBlur(g.max(2),(0,0),.7).astype(np.float32);bh=cv2.morphologyEx(v,cv2.MORPH_CLOSE,el(8))-v;return big(dil(bh>tt*1.6,1)&(bh>tt)&a._m(P),mn)
def unsun(a,P,at,lo=None,grow=3):      # the drawn patches of sunlight inside P go back to the plain floor (colour found at `at`); the lines stay
    c=np.array(hx(a.col(*at)));m=a._m(P);g=a.g.astype(int);lum=g.sum(2);lim=c.sum()+45 if lo is None else lo;y=(lum>lim)&m;y=dil(y,grow)&m;ln=flines(a,P,10);ed=y&~ln;a.g[ed]=c;return a
unspur=lambda m,r=3:opn(cv2.copyMakeBorder(m.astype(np.uint8),9,9,9,9,cv2.BORDER_REPLICATE),r)[9:-9,9:-9]
def oneline(a,name,col):a.L[name]=[[col,a.L[name][0][1]]]      # a layer that is only lines: all in one colour
def under(a,m,over,n=7,ok=None):      # a layer goes on a little behind the one in front of it: no gap when something moves. -> mask, picture
    ext=dil(m,n)&over&~m;g=a.lift(ext,ok=(m&~a.black()[0]) if ok is None else ok);return m|ext,g
def taken(a,P,name,r=2,keep=None,sky=None,grow=3,ok=None,holes=(),mn=40,fill=True,**k):      # something that will move: cut out, laid, and its place filled with what is round it
    m=a.cut(P,r=r,keep=keep,holes=holes)
    if sky is not None:m&=~sky
    a.lay(name,m,mn=mn,**k)
    if fill:nearfill(a,dil(m,grow),ok)
    return m
def skyof(a,cols,d=30):r=nearcol(a,cols[0],d);[r.__ior__(nearcol(a,c,d)) for c in cols[1:]];return r
def colcut(a,P,col,near=8,keep=None,hole=900,mn=600,sky=None):      # one thing by its colours: what has the colour inside P, and the drawn lines round it
    P=a._m(P);c=big(opn(col&P,1),150);m=c|(a.black()[0]&dil(c,near)&P);m=cls(m,3)&P
    if sky is not None:m&=~sky
    inv=(~m&P).astype(np.uint8);n,l,st,_=cv2.connectedComponentsWithStats(inv,connectivity=4);sm=(st[:,4]<hole)[l]&(inv>0)
    if sky is not None:sm&=~sky
    m=big(m|sm,mn)
    if keep is not None:m|=a._m(keep)
    return m
def greens(g):v=g.astype(int);return (v[...,1]-v[...,0]>20)&(v[...,1]>v[...,2]*.96)
def browns(g):v=g.astype(int);return (v[...,2]-v[...,1]>18)&(v[...,2]-v[...,0]>18)
def moved(a,m,name,ok=None,grow=3,**k):a.lay(name,m,**{**dict(mn=40),**k});nearfill(a,dil(m,grow),ok);return m
circ=lambda x,y,r,r2=None:[(x+r*np.cos(t),y+(r2 or r)*np.sin(t)) for t in np.linspace(0,6.28,40)]
def holeof(a,at,d=22,P=None,ins=1.2,n=64):      # the outline of a dark flat opening, found from the drawing itself. at: a point in it
    m=nearc(a,at[0],at[1],d)|a.black()[0]&False
    if P is not None:m&=a.m(P)
    m=cls(m,2);k,l,st,_=cv2.connectedComponentsWithStats(m.astype(np.uint8),connectivity=4);m=l==l[int(at[1]*Z),int(at[0]*Z)];m=ero(fillh(m),int(ins*Z));c,_=cv2.findContours(m.astype(np.uint8),cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);q=max(c,key=len)[:,0].astype(np.float32);q=cv2.approxPolyDP(q.reshape(-1,1,2),1.0,True)[:,0];return [(float(x)/Z,float(y)/Z) for x,y in q]
def topline(a,x0,x1,y0,y1,yb,tb=None,sm=0):      # everything from the first dark line between y0 and y1 down to yb, column by column (the top of a hedge)
    b=a.black(tb=tb)[0];m=np.zeros((a.H,a.W),bool);X=np.arange(max(0,int(x0*Z)),min(a.W,int(x1*Z)+1));s=b[int(y0*Z):int(y1*Z)][:,X];has=s.any(0);t=np.where(has,s.argmax(0),0).astype(float);t=np.interp(np.arange(len(X)),np.where(has)[0],t[has]);t=cv2.medianBlur(t.astype(np.float32).reshape(1,-1),5)[0];yy=np.arange(a.H)[:,None];m[:,X]=(yy>=(t+int(y0*Z))[None])&(yy<yb*Z);return m
