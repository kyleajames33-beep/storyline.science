"""Places of Episode 3 turned into flat shapes, layer by layer (31 Dec 2026). Every point you give is a point of the DRAWING (1672x941). Every point that comes out is a point of the picture (1920x1080).
a=Set('des-kitchen');  a.across(P,x0) floor boards go on behind something (colours of column x0);  a.down(P,y0) wall boards go on (colours of row y0);  a.paint(P,'#c');  a.ink(P,w);  a.clone(P,dx,dy)
m=a.cut(rough outline, holes=[(x,y)]) one thing with its whole outline;  m=a.area(P) everything inside;  a.lay('table',m);  a.save('name',spots={...})"""
import cv2,numpy as np,json,sys
SRC=__import__('os').environ.get('SD','/home/claude/w/masters/ep3/sets/');OUT='/home/claude/w/kit/art/';Z=3840/1672;INK='#1a1512'
hx=lambda h:[int(h[i:i+2],16) for i in(5,3,1)]
el=lambda r:cv2.getStructuringElement(2,(2*r+1,2*r+1))
def spline(P,closed=False,n=12):
    P=np.array(P,float);N=len(P);o=[]
    for i in range(N if closed else N-1):
        a,b,c,d=(P[(i+k)%N] if closed else P[min(max(i+k,0),N-1)] for k in(-1,0,1,2))
        for t in np.linspace(0,1,n,endpoint=False):o.append(.5*((2*b)+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3))
    if not closed:o.append(P[-1])
    return [tuple(q) for q in np.array(o)]
def rect(x0,y0,x1,y1):return [(x0,y0),(x1,y0),(x1,y1),(x0,y1)]
def lab(g):return cv2.cvtColor(g,cv2.COLOR_BGR2LAB).astype(np.float32)
def near(q,sure):      # every pixel takes the number of the nearest sure one
    w=np.where(sure,0,255).astype(np.uint8);_,lb=cv2.distanceTransformWithLabels(w,2,5,labelType=cv2.DIST_LABEL_PIXEL);T=np.zeros(lb.max()+1,q.dtype);T[lb[sure]]=q[sure];return T[lb]
def poly(m,eps=.42,mn=14,w=7,grow=.5):      # m: 0/1 at 2x with a margin of 6. smooth, and as wide as the mask really is
    c,_=cv2.findContours(m,cv2.RETR_CCOMP,cv2.CHAIN_APPROX_NONE);o=[];ker=np.hanning(w+2)[1:-1];ker/=ker.sum()
    for k in c:
        if len(k)<8 or cv2.contourArea(k)<mn:continue
        q=k[:,0].astype(np.float64)
        if len(q)>30:
            pd=np.vstack([q[-w:],q,q[:w]]);q=np.stack([np.convolve(pd[:,j],ker,'same')[w:-w] for j in(0,1)],1)
        d=np.roll(q,-2,0)-np.roll(q,2,0);l=np.hypot(d[:,0],d[:,1]);l[l==0]=1;q=q+np.stack([-d[:,1],d[:,0]],1)/l[:,None]*grow      # half a pixel outward (holes turn the other way, so they shrink)
        q=cv2.approxPolyDP(q.reshape(-1,1,2).astype(np.float32),eps,True)[:,0];q=((q-6+.5)/2).round(2)
        if len(q)>2:o.append(q.tolist())
    return o
class Set:
    def __init__(s,f,tb=52,tt=13,**k):
        g=cv2.imread(f if '/' in f else SRC+f+'.png')[:,:,:3];s.name=f;s.g=cv2.resize(g,(3840,round(g.shape[0]*Z)),interpolation=cv2.INTER_CUBIC)[:2160];s.raw=s.g.copy();s.tb=tb;s.tt=tt;s.L={};s.H,s.W=s.g.shape[:2];s.o=k
    def m(s,P,curve=False):
        q=spline(P,True) if curve else P;m=np.zeros((s.H,s.W),np.uint8);cv2.fillPoly(m,[np.round(np.array(q,float)*Z*16).astype(np.int32)],1,cv2.LINE_8,4);return m>0
    def any(s,*Q):r=np.zeros((s.H,s.W),bool);[r.__ior__(s.m(q) if not isinstance(q,np.ndarray) else q) for q in Q];return r
    def _m(s,P,curve=False):return P if isinstance(P,np.ndarray) else s.m(P,curve)
    # ---- painting in what was hidden
    def paint(s,P,c,curve=False):s.g[s._m(P,curve)]=hx(c);return s
    def ink(s,P,w=4.2,c='#0c0a0a',curve=False):q=np.round(np.array(spline(P) if curve else P,float)*Z*16).astype(np.int32);cv2.polylines(s.g,[q],False,hx(c),max(1,round(w*Z)),cv2.LINE_AA,4);return s
    def across(s,P,x0,src=None):m=s._m(P);col=(s.g if src is None else src)[:,int(x0*Z)][:,None];s.g=np.where(m[...,None],np.broadcast_to(col,s.g.shape),s.g).astype(np.uint8);return s
    def down(s,P,y0,src=None):m=s._m(P);row=(s.g if src is None else src)[int(y0*Z)][None];s.g=np.where(m[...,None],np.broadcast_to(row,s.g.shape),s.g).astype(np.uint8);return s
    def clone(s,P,dx,dy=0,mir=None,src=None):      # P is filled with what lies dx,dy further on (mir: mirrored about this x)
        m=s._m(P);G=s.g if src is None else src
        if mir is not None:G=cv2.warpAffine(G,np.float32([[-1,0,2*mir*Z],[0,1,0]]),(s.W,s.H))
        else:G=cv2.warpAffine(G,np.float32([[1,0,-dx*Z],[0,1,-dy*Z]]),(s.W,s.H),borderMode=cv2.BORDER_REPLICATE)
        s.g[m]=G[m];return s
    def col(s,x,y,r=3):x,y,r=int(x*Z),int(y*Z),int(r*Z);return '#%02x%02x%02x'%tuple(int(v) for v in np.median(s.g[y-r:y+r+1,x-r:x+r+1].reshape(-1,3),0)[::-1])
    def smooth(s,P):m=s._m(P).astype(np.uint8);ys,xs=np.where(m);y0,y1,x0,x1=max(ys.min()-30,0),ys.max()+31,max(xs.min()-30,0),xs.max()+31;S_=(slice(y0,y1),slice(x0,x1));q=cv2.resize(cv2.inpaint(cv2.resize(s.g[S_],None,fx=.5,fy=.5,interpolation=cv2.INTER_AREA),cv2.dilate(cv2.resize(m[S_],None,fx=.5,fy=.5,interpolation=cv2.INTER_NEAREST),el(1)),4,cv2.INPAINT_TELEA),(x1-x0 if x1<=s.W else s.W-x0,y1-y0 if y1<=s.H else s.H-y0),interpolation=cv2.INTER_CUBIC);s.g[S_]=np.where(m[S_][...,None]>0,q,s.g[S_]);return s      # close a small gap from what is round it
    def copy(s):import copy as C;o=C.copy(s);o.g=s.g.copy();return o
    def view(s,hole,out=14):      # what is seen through a window, on a sheet of its own: it goes on a little behind the frame
        o=s.copy();m=s._m(hole);big=cv2.dilate(m.astype(np.uint8),el(int(out*Z)))>0;ys,xs=np.where(big);S_=(slice(ys.min(),ys.max()+1),slice(xs.min(),xs.max()+1));w=np.where(m[S_],0,255).astype(np.uint8);_,lb=cv2.distanceTransformWithLabels(w,2,5,labelType=cv2.DIST_LABEL_PIXEL);T=np.zeros((lb.max()+1,3),np.uint8);T[lb[m[S_]]]=s.g[S_][m[S_]];o.g[S_]=T[lb];o.g[~big]=0;o.hole=m;o.full=big;o.L=s.L;return o
    def sky(s,m,near=26,base=None,hor=941):      # the open sky inside m: whatever has the sky's colour in its row
        v=s.g.astype(np.float32);b=(v[...,0]-v[...,2]>25)&(v[...,0]>v[...,1]-2) if base is None else base;b=b&m;col=np.zeros((s.H,3),np.float32);last=None
        for y in np.where(m.any(1))[0]:
            q=v[y][b[y]]
            if len(q)>30 and y<hor*Z:last=np.median(q,0)
            col[y]=last if last is not None else 0
        k=np.where(col.sum(1)>0)[0];col[:k[0]]=col[k[0]];col[k[-1]:]=col[k[-1]];f=np.abs(v-col[:,None]).max(2)<near;o=(f&m).astype(np.uint8);o=cv2.morphologyEx(o,cv2.MORPH_OPEN,el(1));n,l,st,_=cv2.connectedComponentsWithStats(o,connectivity=4);o=(st[:,4]>60)[l]&(o>0);s.skycol=col;return o
    def grad(s,y0,y1,n=8):return [[round(i/(n-1),3),'rgb(%d,%d,%d)'%tuple(int(v) for v in np.median(s.skycol[int((y0+(y1-y0)*i/(n-1))*Z):int((y0+(y1-y0)*i/(n-1))*Z)+12],0)[::-1])] for i in range(n)]
    def tree(s,crown,sky,wood=(),green=None,join=22,tb=None,blue=True):      # leaves and everything else of what is seen, apart. crown: where leaves hang. wood: what is trunk for sure
        C_=s._m(crown)&s.full;a=s.g.astype(int);B_,G_,R_=a[...,0],a[...,1],a[...,2];gr=(G_-B_>18)&(G_>R_*.93)&(a.max(2)>60) if green is None else green;gr=gr&C_;core=cv2.morphologyEx(gr.astype(np.uint8),cv2.MORPH_OPEN,el(2))>0;b,_=s.black(tb=tb);b=(b|(a.max(2)<70 if tb is None else b))&C_
        w=C_&~gr&~b&~sky;w=cv2.morphologyEx(w.astype(np.uint8),cv2.MORPH_OPEN,el(2));n,l,st,_=cv2.connectedComponentsWithStats(w);w=(st[:,4]>220)[l]&(w>0)
        for q in wood:q=s._m(q)&C_;w|=q&~b;gr&=~q
        core&=gr
        nl=cv2.dilate(core.astype(np.uint8),el(6))>0;nw=cv2.dilate(w.astype(np.uint8),el(5))>0;lf=(core|gr|(b&nl)|(nl&~sky&~w))&C_;lf=cv2.morphologyEx(lf.astype(np.uint8),cv2.MORPH_CLOSE,el(1));n,l,st,_=cv2.connectedComponentsWithStats(lf);gc=np.bincount(l[core],minlength=n);lf=((st[:,4]>250)&(gc>60))[l]&(lf>0)&~w
        n,l,st,_=cv2.connectedComponentsWithStats(cv2.dilate(w.astype(np.uint8),el(3)));lone=(st[:,4]<3200)[l]&w;w&=~lone;lf|=lone
        if blue:bl=(B_-R_>28)&(B_>G_-4)&C_;bl=cv2.dilate(bl.astype(np.uint8),el(1))>0;lf&=~bl;w&=~bl
        wd=w|(b&nw);jn=cv2.morphologyEx(cv2.copyMakeBorder(w.astype(np.uint8),60,60,60,60,cv2.BORDER_CONSTANT),cv2.MORPH_CLOSE,el(join))[60:-60,60:-60]>0;jn&=lf;solid=(s.full&~sky&~C_)|wd|jn;n,l,st,_=cv2.connectedComponentsWithStats(solid.astype(np.uint8));solid=(st[:,4]>900)[l]&solid
        fr=(cv2.dilate(sky.astype(np.uint8),el(3))>0)&~s.black(tb=tb)[0];fr&=cv2.dilate(s.black(tb=tb)[0].astype(np.uint8),el(4))>0;solid&=~fr;lf&=~fr
        G=s.g.copy();fix=(lf&solid&~w);
        if fix.any():
            src=w;ww=np.where(src,0,255).astype(np.uint8);_,lb=cv2.distanceTransformWithLabels(ww,2,5,labelType=cv2.DIST_LABEL_PIXEL);T=np.zeros((lb.max()+1,3),np.uint8);T[lb[src]]=s.g[src];G[fix&jn]=T[lb][fix&jn]
        return lf,solid,G
    def lift(s,m,g=None,ok=None):      # take something away: its place gets the colour of whatever is nearest. good for things that only swing a little
        g=s.g if g is None else g;m=s._m(m);src=~m if ok is None else (~m&ok);big=cv2.dilate(m.astype(np.uint8),el(30))>0;ys,xs=np.where(big);S_=(slice(ys.min(),ys.max()+1),slice(xs.min(),xs.max()+1));w=np.where(src[S_],0,255).astype(np.uint8);_,lb=cv2.distanceTransformWithLabels(w,2,5,labelType=cv2.DIST_LABEL_PIXEL);T=np.zeros((lb.max()+1,3),np.uint8);T[lb[src[S_]]]=g[S_][src[S_]];o=g.copy();o[S_]=np.where(m[S_][...,None],T[lb],g[S_]);return o
    def crown(s,polys,sky,wood=(),band=14):      # round tree crowns that may rock a little: the crown whole (it goes on behind the branches), the branches, and what is behind it. -> crown mask, its picture, branch mask, view mask, its picture
        C_=s.any(*polys)&s.full;a=s.g.astype(int);B_,G_,R_=a[...,0],a[...,1],a[...,2];b,_=s.black();gr=(G_-B_>24)&(G_>R_*.98)&~b&C_;w=C_&~gr&~b&~sky&(R_>G_);w=cv2.morphologyEx(w.astype(np.uint8),cv2.MORPH_OPEN,el(1));n,l,st,_=cv2.connectedComponentsWithStats(w);w=(st[:,4]>160)[l]&(w>0)
        for q in wood:w|=s._m(q)&C_&~gr
        nw=cv2.dilate(w.astype(np.uint8),el(5))>0;wd=(w|(b&nw))&C_;wd=cv2.morphologyEx(wd.astype(np.uint8),cv2.MORPH_CLOSE,el(2))>0;wd&=C_
        core=cv2.morphologyEx(gr.astype(np.uint8),cv2.MORPH_OPEN,el(3))>0;cr=(gr|(b&(cv2.dilate(core.astype(np.uint8),el(7))>0)&~(nw&~(cv2.dilate(core.astype(np.uint8),el(3))>0))))&C_&~w;n,l,st,_=cv2.connectedComponentsWithStats(cr.astype(np.uint8));cr=(st[:,4]>900)[l]&cr
        full=cv2.morphologyEx(cv2.copyMakeBorder((cr).astype(np.uint8),50,50,50,50,cv2.BORDER_CONSTANT),cv2.MORPH_CLOSE,el(9))[50:-50,50:-50]>0;full=(full&(wd|cr))|cr
        Gc=s.lift(full&~(gr&core),ok=core|(b&cr&~wd)) if (full&~cr).any() else s.g.copy();Gc[cr&~wd]=s.g[cr&~wd]
        rest=s.full&~((cv2.dilate((cr|wd).astype(np.uint8),el(8))>0)&C_)&~cr&~wd;lab_=np.where(sky,1,2).astype(np.uint8);ww=np.where(rest,0,255).astype(np.uint8);_,lb=cv2.distanceTransformWithLabels(ww,2,5,labelType=cv2.DIST_LABEL_PIXEL);T=np.zeros(lb.max()+1,np.uint8);T[lb[rest]]=lab_[rest];lab_=T[lb];T=np.zeros((lb.max()+1,3),np.uint8);T[lb[rest]]=s.g[rest];Gv=T[lb];nearrest=cv2.dilate(rest.astype(np.uint8),el(band))>0;vm=s.full&(lab_==2)&(rest|nearrest)&~(sky&rest)
        fr=(cv2.dilate(sky.astype(np.uint8),el(3))>0)&~b&(cv2.dilate(b.astype(np.uint8),el(4))>0);vm&=~(fr&rest);full&=~fr;return full,Gc,wd&~fr,vm,Gv
    def flags(s,area,name='flags',plain=None,string=2.8,clear=None):      # paper flags on a string: one layer with all of them, and where each one hangs
        A=s._m(area);a=s.g.astype(int);B_,G_,R_=a[...,0],a[...,1],a[...,2];b,_=s.black();sat=(a.max(2)-a.min(2)>82)&~((R_>150)&(R_<232)&(G_>70)&(G_<140));m=(A&sat&~b).astype(np.uint8);m=cv2.morphologyEx(m,cv2.MORPH_OPEN,el(3));n,l,st,_=cv2.connectedComponentsWithStats(m);F=[];M=np.zeros_like(A)
        for i in range(1,n):
            if st[i,4]<2500:continue
            q=(l==i);c,_=cv2.findContours(q.astype(np.uint8),cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);t=cv2.minEnclosingTriangle(c[0])[1].reshape(-1,2);cp=c[0][:,0].astype(float);t=[cp[int(np.hypot(cp[:,0]-p[0],cp[:,1]-p[1]).argmin())].tolist() for p in t];t=sorted(t,key=lambda p:p[1]);tip=t[2];tl,tr=sorted(t[:2]);F.append([round(v/2,1) for p in(tl,tr,tip) for v in p]);d=cv2.dilate(q.astype(np.uint8),el(13))>0;M|=q|(d&b)|(cv2.dilate(q.astype(np.uint8),el(4))>0)
        M=cv2.morphologyEx(M.astype(np.uint8),cv2.MORPH_OPEN,el(4))>0;M&=A;s.lay(name,M);wide=cv2.dilate(M.astype(np.uint8),el(6))>0
        if plain:
            s.paint(wide,plain)
            if clear is not None:s.paint(clear,plain)
        else:s.g=s.lift(wide,ok=~(cv2.dilate(b.astype(np.uint8),el(4))>0)|(a.max(2)<200))
        q=[[v*2/Z for v in f] for f in F];lines=[]      # the string between two flags
        for f in q:
            nx=[g for g in q if g is not f and 0<=g[0]-f[2]+6<62 and abs(g[1]-f[3])<26]
            if nx:g=min(nx,key=lambda g:abs(g[0]-f[2])+abs(g[1]-f[3]));s.ink([(f[2]-9,f[3]-1-9*(f[3]-f[1])/max(1,f[2]-f[0])),(f[2]+1,f[3]-1),(g[0]-1,g[1]-1),(g[0]+9,g[1]-1+9*(g[3]-g[1])/max(1,g[2]-g[0]))],string)
        return F
    # ---- lines
    def black(s,g=None,tb=None):
        g=s.g if g is None else g;tb=tb or s.tb;v=cv2.GaussianBlur(g.max(2),(0,0),.9).astype(np.float32);M=cv2.dilate(v,el(5));core=v<tb;m=cv2.erode(v,el(5));nc=cv2.dilate(core.astype(np.uint8),el(5))>0
        return (core&(v<np.maximum(M*.62,(M+m)/2)))|(core&(v<tb*.55))|(nc&(v<(M+m)/2)&(M-m>24)&(m<tb)),v
    # ---- masks
    def area(s,P,curve=False):return s._m(P,curve)
    def cut(s,P,holes=(),r=6,curve=False,tb=None,keep=None):      # one thing: rough outline just outside its drawn line. what can be reached from there without crossing the line is not it
        R=s._m(P,curve);ys,xs=np.where(R);y0,y1,x0,x1=max(ys.min()-8,0),min(ys.max()+9,s.H),max(xs.min()-8,0),min(xs.max()+9,s.W);S_=(slice(y0,y1),slice(x0,x1));b,_=s.black(s.g[S_],tb);r_=R[S_];free=(r_&~b).astype(np.uint8);n,l=cv2.connectedComponents(free,connectivity=4)
        rim=r_&(cv2.erode(cv2.copyMakeBorder(r_.astype(np.uint8),1,1,1,1,cv2.BORDER_CONSTANT,value=1 if False else 0),np.ones((3,3),np.uint8))[1:-1,1:-1]==0)
        e=np.zeros(r_.shape,bool)      # where the rough outline runs along the edge of the picture the thing is simply cut off there
        if x0==0:e[:,:3]=1
        if y0==0:e[:3]=1
        if x1==s.W:e[:,-3:]=1
        if y1==s.H:e[-3:]=1
        out=set(np.unique(l[rim&~e]))|{int(l[int(y*Z)-y0,int(x*Z)-x0]) for x,y in holes};out-={0};m=r_&~np.isin(l,list(out))
        k=cv2.copyMakeBorder(m.astype(np.uint8),r+2,r+2,r+2,r+2,cv2.BORDER_REPLICATE);o=cv2.dilate(cv2.morphologyEx(k,cv2.MORPH_OPEN,el(r)),el(4))[r+2:-r-2,r+2:-r-2]>0;m&=o
        n,l,st,_=cv2.connectedComponentsWithStats(m.astype(np.uint8));m=(st[:,4]>400)[l]&m;q=np.zeros((s.H,s.W),bool);q[S_]=m
        if keep is not None:q|=s._m(keep)
        return q
    def lay(s,name,mask,g=None,trim=False,**k):
        mask=s._m(mask)
        if trim:mask=s.trim(mask,s.g if g is None else g)
        s.L[name]=trace(s.g if g is None else g,mask,**{**dict(tb=s.tb,tt=s.tt),**s.o,**k});return s
    def trim(s,m,g,r=7,tb=None):      # a mask drawn by hand a hair too wide: what lies outside the drawn line goes
        b=s.black(g,tb)[0];f=(m&~b).astype(np.uint8);o=cv2.copyMakeBorder((~m).astype(np.uint8),1,1,1,1,cv2.BORDER_CONSTANT)[1:-1,1:-1]>0;nr=(cv2.dilate(o.astype(np.uint8),el(r))>0)&(cv2.dilate(b.astype(np.uint8),el(4))>0)&(f>0);n,l=cv2.connectedComponents(nr.astype(np.uint8),connectivity=4);t=set(np.unique(l[cv2.dilate(o.astype(np.uint8),el(1))>0]))-{0};return m&~np.isin(l,list(t))
    def recol(s,name,f,o=None):      # the same shapes in another light: f(r,g,b) -> r,g,b
        s.L[name]=[[c if c==INK else '#%02x%02x%02x'%tuple(int(min(255,max(0,round(v)))) for v in f(*[int(c[i:i+2],16) for i in(1,3,5)])),P] for c,P in (o or s).L[name]];return s
    def save(s,name,**k):
        json.dump(dict(layers=s.L,**k),open(OUT+name+'.json','w'),separators=(',',':'));print(name,{n:(len(v),sum(len(q) for c in v for q in c[1])) for n,v in s.L.items()},round(len(open(OUT+name+'.json').read())/1e6,2),'MB')
def trace(g,mask,tb=52,tt=13,mn=70,merge=8,snap=3.2,ink=INK,thin=True,tmin=60,mk=1,soft=5,kt=5,lines=True,lm=26,inkL=54):
    """mn: smallest patch of colour (pixels at 2x). merge: colours nearer than this inside one shape are one. tt: how much darker a thin line must be than what is round it"""
    ys,xs=np.where(mask);H,W=mask.shape;y0,y1,x0,x1=max(ys.min()-12,0),min(ys.max()+13,H),max(xs.min()-12,0),min(xs.max()+13,W);g=g[y0:y1,x0:x1];M=mask[y0:y1,x0:x1]
    v=cv2.GaussianBlur(g.max(2),(0,0),.9).astype(np.float32);gm=np.where(M,v,0).astype(np.float32);Mx=cv2.dilate(v,el(5));Mi=cv2.erode(v,el(5));core=v<tb;nc=cv2.dilate(core.astype(np.uint8),el(5))>0;half=(Mx+Mi)/2
    B=((v<tb*.62)|(core&(v<Mx*.7))|(nc&(v<half)&(Mx-Mi>24)&(Mi<tb)))
    # big dark shapes are colour, not line
    big=cv2.morphologyEx(B.astype(np.uint8),cv2.MORPH_OPEN,el(11));big=cv2.dilate(big,el(3))>0
    if not lines:B[:]=False
    big&=B;n,l,st,_=cv2.connectedComponentsWithStats(big.astype(np.uint8));big=(st[:,4]>1200)[l]&big;IB=B&~big
    T=np.zeros(B.shape,bool)
    if thin:      # thin drawn lines: darker than what lies on BOTH sides, so the edge of a shadow or the soft rim of a thick line is never one
        fat=cv2.morphologyEx(IB.astype(np.uint8),cv2.MORPH_OPEN,el(2));fat=IB&(cv2.dilate(fat,el(3))>0);n,l,st,_=cv2.connectedComponentsWithStats(fat.astype(np.uint8));sht=(np.maximum(st[:,2],st[:,3])<44)&(np.minimum(st[:,2],st[:,3])<9);fat&=~sht[l];tn=IB&~fat
        cl=cv2.morphologyEx(v,cv2.MORPH_CLOSE,el(6));bh=cl-v;rd=np.zeros(B.shape,bool);h_,w_=v.shape
        for d in(4,6):
            for dx,dy in((d,0),(0,d),(round(d*.7),round(d*.7)),(round(d*.7),-round(d*.7))):
                p1=cv2.warpAffine(v,np.float32([[1,0,dx],[0,1,dy]]),(w_,h_),borderMode=cv2.BORDER_REPLICATE);p2=cv2.warpAffine(v,np.float32([[1,0,-dx],[0,1,-dy]]),(w_,h_),borderMode=cv2.BORDER_REPLICATE);rd|=np.minimum(p1,p2)-v>tt
        nb=cv2.dilate(fat.astype(np.uint8),el(2))>0;pk=cv2.dilate(np.where(nb,0,bh),el(4));hal=cv2.dilate(fat.astype(np.uint8),el(1))>0;T=(bh>tt)&(bh>pk*.5)&(cv2.dilate((rd&(bh>tt)).astype(np.uint8),el(2))>0)&~(hal&~rd)|tn
        T&=~fat;LN=T|fat;LN|=(cv2.morphologyEx(LN.astype(np.uint8),cv2.MORPH_CLOSE,el(3))>0)&(bh>tt*.8)&(bh>cv2.dilate(bh,el(4))*.46)
        T=LN&~fat;n,l,st,_=cv2.connectedComponentsWithStats(T.astype(np.uint8),connectivity=8);lng=np.maximum(st[:,2],st[:,3]);tch=np.bincount(l[(cv2.dilate(fat.astype(np.uint8),el(1))>0)&T],minlength=n)>0;far=cv2.dilate(fat.astype(np.uint8),el(3))==0;fr=np.bincount(l[far&T],minlength=n)/np.maximum(st[:,4],1);T=(((st[:,4]>tmin)&(lng>12)&((fr>.12)|~tch))|(tch&(st[:,4]>5)&(fr>.12)))[l]&T;IB=fat
    out=[]
    f=cv2.bilateralFilter(g,7,22,5);f=cv2.bilateralFilter(f,7,18,5);L=lab(f);LN=IB|T;free=M&~LN;sure=cv2.erode((~LN).astype(np.uint8),el(2))>0;sure&=M;n,l,st,_=cv2.connectedComponentsWithStats(free.astype(np.uint8),connectivity=4);got=np.bincount(l[sure],minlength=n)
    lost=np.where((got<12)&(st[:,4]>16))[0];lost=lost[lost>0]
    if len(lost):
        dt=cv2.distanceTransform(free.astype(np.uint8),2,3);mxd=np.zeros(n,np.float32);np.maximum.at(mxd,l.ravel(),dt.ravel());lost=lost[mxd[lost]>=2.1];sure|=np.isin(l,lost)&(dt>=mxd[l]*.75)&free
    pal=[];cnt=[];q=np.zeros(M.shape,np.int32);rng=np.random.default_rng(2);order=np.argsort(-st[1:,4])+1
    def glob(c,w):      # snap to a colour that is there already
        if pal:
            d=np.sqrt(((np.array(pal)-c)**2).sum(1));i=int(d.argmin())
            if d[i]<snap:cnt[i]+=w;return i+1
        pal.append(np.array(c,np.float32));cnt.append(w);return len(pal)
    for i in order:
        a=st[i,4]
        if a<16:continue
        sx,sy,sw,sh=st[i,:4];S_=(slice(sy,sy+sh),slice(sx,sx+sw));ok=(l[S_]==i)&sure[S_];X=L[S_][ok]
        if len(X)<4:continue
        if len(X)<60 or X.std(0).max()<1.6:q[S_][ok]=glob(np.median(X,0),a);continue
        Y=X[rng.integers(0,len(X),min(len(X),6000))];k=min(kt+(a>60000)*3+(a>40000 and X.std(0).max()>14)*8,max(2,len(Y)//25));cv2.setRNGSeed(5);_,lb,c=cv2.kmeans(Y,k,None,(3,40,.2),2,cv2.KMEANS_PP_CENTERS);c=np.reshape(c,(-1,3));w=np.bincount(lb.ravel(),minlength=k).astype(float)
        while len(c)>1:
            D=np.sqrt(((c[:,None]-c[None])**2).sum(2));D[np.arange(len(c)),np.arange(len(c))]=1e9;u,j=np.unravel_index(D.argmin(),D.shape)
            if D[u,j]>merge:break
            c[u]=(c[u]*w[u]+c[j]*w[j])/max(1,w[u]+w[j]);w[u]+=w[j];c=np.delete(c,j,0);w=np.delete(w,j)
        k_=w/w.sum()*len(X)>mn*.6;c=c[k_] if k_.any() else c[[int(w.argmax())]]
        if len(c)==1:q[S_][ok]=glob(np.median(X,0),a);continue
        P_=L[S_];d=np.stack([((P_-x)**2).sum(2) for x in c],0).astype(np.float32);d=np.stack([cv2.GaussianBlur(x,(0,0),1.2) for x in d],0);b=d.argmin(0);ids=[]
        for j in range(len(c)):
            Xj=P_[(b==j)&ok];ids.append(glob(np.median(Xj,0) if len(Xj) else c[j],len(Xj)))
        q[S_][ok]=np.array(ids)[b[ok]]
    # thin slivers between two colours and crumbs join their neighbour
    bad=np.zeros(M.shape,bool);dn=(~free).astype(np.uint8)
    for i in range(1,len(pal)+1):
        z=(q==i)
        if not z.any():continue
        yy=np.where(z.any(1))[0];xx=np.where(z.any(0))[0];S_=(slice(max(yy[0]-6,0),yy[-1]+7),slice(max(xx[0]-6,0),xx[-1]+7));zz=z[S_].astype(np.uint8);o=cv2.morphologyEx((zz|(dn[S_]&cv2.dilate(zz,el(4)))),cv2.MORPH_OPEN,el(int(mk)))>0;b_=z[S_]&~o;n2,l2,s2,_=cv2.connectedComponentsWithStats((z[S_]&o).astype(np.uint8),connectivity=4);b_|=(s2[:,4]<mn)[l2]&(l2>0);dz=cv2.distanceTransform((z[S_]&o).astype(np.uint8)|dn[S_],2,3);mz=np.zeros(n2,np.float32);np.maximum.at(mz,l2.ravel(),dz.ravel());b_|=(mz<2.3)[l2]&(l2>0);bad[S_]|=b_
    # but a shape that would vanish altogether keeps its colour
    left=np.bincount(l[(q>0)&~bad],minlength=n);dt_=cv2.distanceTransform(free.astype(np.uint8),2,3);mx_=np.zeros(n,np.float32);np.maximum.at(mx_,l.ravel(),dt_.ravel());keep=((left==0)&(mx_>=2.6)&(st[:,4]>50))[l]&(q>0);bad&=~keep
    q[bad]=0;s2=q>0
    if not s2.any():q[M]=glob(np.median(L[M],0),1);s2=q>0
    q=near(q,s2);cv=np.array(pal,np.float32)
    # soft edge between colours
    pad=lambda m:cv2.copyMakeBorder(m.astype(np.uint8),18,18,18,18,cv2.BORDER_REPLICATE)
    offx,offy=x0-12,y0-12
    at_edge=(x0==0,y0==0,x1==W,y1==H)
    def shp(m,smooth=1.4,**k):
        a=pad(m)
        if not at_edge[0]:a[:,:18]=0
        if not at_edge[1]:a[:18]=0
        if not at_edge[2]:a[:,-18:]=0
        if not at_edge[3]:a[-18:]=0
        if smooth:a=(cv2.GaussianBlur(a*255,(0,0),smooth)>127).astype(np.uint8)
        a=cv2.copyMakeBorder(a,6,6,6,6,cv2.BORDER_CONSTANT);P=poly(a,**k);return [[[round(x+(x0-18)/2,2),round(y+(y0-18)/2,2)] for x,y in p] for p in P]
    hexs=['#%02x%02x%02x'%tuple(int(t) for t in cv2.cvtColor(np.clip(c,0,255)[None,None].astype(np.uint8),cv2.COLOR_LAB2BGR)[0,0][::-1]) for c in cv]
    use=np.bincount(q[M],minlength=len(pal)+1);ids=sorted([i for i in range(1,len(pal)+1) if use[i]],key=lambda i:-use[i]);out.append([hexs[ids[0]-1],shp(M,1.0)])
    for i in ids[1:]:
        m=cv2.dilate(((q==i)&M).astype(np.uint8),np.ones((3,3),np.uint8))&M.astype(np.uint8);P=shp(m,1.4,mn=10)
        if P:out.append([hexs[i-1],P])
    # thin lines, each in its own colour
    T&=M
    if T.sum()>8:
        # one line, one colour: every line takes the middle colour of its own dark core, and lines of nearly the same colour share it
        rg=T&(v<=cv2.erode(v,el(2))+3);rg=rg if rg.sum()>7 else T;Y=lab(cv2.GaussianBlur(g,(0,0),.8));n,l,st,_=cv2.connectedComponentsWithStats(T.astype(np.uint8),connectivity=8);ys_,xs_=np.where(rg);lb=l[ys_,xs_];o_=np.argsort(lb,kind='stable');lb=lb[o_];V_=Y[ys_[o_],xs_[o_]];cut_=np.searchsorted(lb,np.arange(n+1));cc=np.zeros((n,3),np.float32);have=np.zeros(n,bool)
        for i in range(1,n):
            if cut_[i+1]>cut_[i]:cc[i]=np.median(V_[cut_[i]:cut_[i+1]],0);have[i]=True
        ids_=[i for i in np.argsort(-st[:,4]) if i and have[i]];c=[];w=[];S=np.zeros(T.shape,np.int32);m_=np.zeros(n,np.int32)
        for i in ids_:
            if c:
                D=np.sqrt(((np.array(c)-cc[i])**2).sum(1));j=int(D.argmin())
                if D[j]<lm:c[j]=(c[j]*w[j]+cc[i]*st[i,4])/(w[j]+st[i,4]);w[j]+=st[i,4];m_[i]=j;continue
            c.append(cc[i].copy());w.append(float(st[i,4]));m_[i]=len(c)-1
        S=m_[l];c=np.array(c,np.float32).reshape(-1,3)
        hc=[ink if x[0]<inkL else '#%02x%02x%02x'%tuple(int(t) for t in cv2.cvtColor(np.clip(x,0,255)[None,None].astype(np.uint8),cv2.COLOR_LAB2BGR)[0,0][::-1]) for x in c]
        for j in range(len(c)):
            if hc[j]==ink:IB=IB|(T&(S==j))
        T&=~IB
        for j in np.argsort(-c[:,0]):
            if hc[j]==ink:continue
            P=shp(((cv2.dilate((T&(S==j)).astype(np.uint8),el(3))>0)&(T|IB))&M,.8,mn=8,w=9)
            if P:out.append([hc[j],P])
    IB|=(cv2.morphologyEx(IB.astype(np.uint8),cv2.MORPH_CLOSE,el(3))>0)&(v<Mx*.62)
    IB&=M
    if IB.any():
        P=shp(IB,.8,mn=8)
        if P:out.append([ink,P])
    return out
